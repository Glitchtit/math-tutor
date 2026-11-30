// Static file server + Anthropic API proxy for Calculus Studio.
//
//   ANTHROPIC_API_KEY=sk-ant-... node server.mjs        # http://localhost:8080
//
// The browser talks to /api/anthropic/v1/messages; this server adds the API key so it never
// reaches the browser. Without a key the app still works, and learners can paste their own key.

import http from 'node:http';
import { readFile, stat, writeFile, rename, mkdir } from 'node:fs/promises';
import { createSign } from 'node:crypto';
import { extname, join, normalize, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { MODULES } from './js/content/index.js';
import { ttsId, lectureLines, spoken, alignWords } from './js/lecture-core.js';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '127.0.0.1';
const API_KEY = process.env.ANTHROPIC_API_KEY || '';
const UPSTREAM = process.env.ANTHROPIC_UPSTREAM || 'https://api.anthropic.com';
const ALLOWED = [/^\/v1\/messages$/, /^\/v1\/messages\/count_tokens$/, /^\/v1\/models(\/[\w.-]+)?$/];

// Lecture narration: Google Cloud Text-to-Speech, called directly; MP3s cached on disk by line id.
const TTS_KEY = process.env.GOOGLE_TTS_API_KEY || '';
const TTS_CREDS = process.env.GOOGLE_TTS_CREDENTIALS || '';
const TTS_VOICE = process.env.TTS_VOICE || 'en-GB-Chirp3-HD-Algenib';
const TTS_UPSTREAM = process.env.TTS_UPSTREAM || 'https://texttospeech.googleapis.com';
// word timings for highlighting what the voice says: Google Speech-to-Text listens to each MP3 once
const STT_UPSTREAM = process.env.STT_UPSTREAM || 'https://speech.googleapis.com';
const TTS_RATE = 24000; // asked of TTS and told to STT (MP3 timings come out stretched without it)
const TTS_DIR = resolve(process.env.TTS_CACHE_DIR || join(ROOT, 'tts-cache'));
const TTS_ON = !!(TTS_KEY || TTS_CREDS);
const TTS_TIMEOUT = Number(process.env.TTS_TIMEOUT_MS || 15000);
// a key file inside the app folder would otherwise be downloadable by the static server
const TTS_CREDS_PATH = TTS_CREDS ? resolve(TTS_CREDS) : '';
// only lines that exist in lecture content can be spoken, so the open port cannot run up the bill
const TTS_LINES = new Map(await Promise.all(lectureLines(Object.values(MODULES)).map(async (t) => [await ttsId(TTS_VOICE, t), t])));
const ttsInflight = new Map();
// slower tempos: the same natural voice with longer pauses at commas and full stops (Chirp 3 HD pause
// markup), never a stretched voice (speakingRate sounds slow-motion). Only these, so the open port cannot
// ask for unlimited variants. Tempo 1 keeps the original file names; "p" names the paused variants.
const TTS_RATES = new Set([0.5, 0.6, 0.7, 0.8, 0.9]);
const rateOf = (url) => { const r = url.searchParams.get('r'); return r === null ? 1 : TTS_RATES.has(Number(r)) ? Number(r) : null; };
const keyOf = (id, rate) => (rate === 1 ? id : `${id}-p${Math.round(rate * 100)}`);
// pauses per tempo: after a comma/semicolon/colon, and after a sentence
const PAUSES = { 0.9: ['', '[pause short]'], 0.8: ['[pause short]', '[pause]'], 0.7: ['[pause]', '[pause long]'], 0.6: ['[pause]', '[pause long] [pause]'], 0.5: ['[pause long]', '[pause long] [pause long]'] };
export const pausedMarkup = (text, rate) => {
  const [comma, stop] = PAUSES[rate];
  return text.replace(/([,;:])(\s+)/g, (m, p, sp) => (comma ? `${p} ${comma}${sp}` : m)).replace(/([.?!])(\s+)(?=\S)/g, `$1 ${stop}$2`);
};
const wordsInflight = new Map();
let gToken = null; // { token, exp }

async function googleAuth() {
  if (TTS_KEY) return { query: `?key=${encodeURIComponent(TTS_KEY)}`, headers: {} };
  if (!gToken || Date.now() > gToken.exp - 60_000) {
    const sa = JSON.parse(await readFile(TTS_CREDS, 'utf8'));
    const now = Math.floor(Date.now() / 1000);
    const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/cloud-platform', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`;
    const jwt = `${unsigned}.${createSign('RSA-SHA256').update(unsigned).sign(sa.private_key, 'base64url')}`;
    const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }), signal: AbortSignal.timeout(TTS_TIMEOUT) });
    if (!r.ok) throw new Error(`Google token exchange failed: ${r.status} ${await r.text()}`);
    const j = await r.json();
    gToken = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  }
  return { query: '', headers: { authorization: `Bearer ${gToken.token}` } };
}

async function synthesize(id, text, rate = 1) {
  const file = join(TTS_DIR, `${keyOf(id, rate)}.mp3`);
  try { return await readFile(file); } catch {}
  const auth = await googleAuth();
  const r = await fetch(`${TTS_UPSTREAM}/v1/text:synthesize${auth.query}`, {
    method: 'POST', headers: { 'content-type': 'application/json', ...auth.headers },
    body: JSON.stringify({ input: rate === 1 ? { text: spoken(text) } : { markup: pausedMarkup(spoken(text), rate) }, voice: { languageCode: TTS_VOICE.slice(0, 5), name: TTS_VOICE }, audioConfig: { audioEncoding: 'MP3', sampleRateHertz: TTS_RATE } }),
    signal: AbortSignal.timeout(TTS_TIMEOUT),
  });
  if (!r.ok) throw new Error(`Google TTS ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const mp3 = Buffer.from((await r.json()).audioContent, 'base64');
  try {
    await mkdir(TTS_DIR, { recursive: true });
    await writeFile(`${file}.tmp`, mp3);
    await rename(`${file}.tmp`, file); // never serve a half-written file
  } catch (e) { console.error(`TTS cache not writable (${TTS_DIR}): every play will call Google again. ${e.message}`); }
  return mp3;
}

function audioOf(id, text, rate = 1) {
  const key = keyOf(id, rate);
  if (!ttsInflight.has(key)) ttsInflight.set(key, synthesize(id, text, rate).finally(() => ttsInflight.delete(key)));
  return ttsInflight.get(key);
}

// { times: [start s of each word of the spoken line] }, cached as <id>.json beside the MP3
async function wordTimes(id, text, rate = 1) {
  const file = join(TTS_DIR, `${keyOf(id, rate)}.json`);
  try { return JSON.parse(await readFile(file, 'utf8')); } catch {}
  const mp3 = await audioOf(id, text, rate);
  const auth = await googleAuth();
  const r = await fetch(`${STT_UPSTREAM}/v1p1beta1/speech:recognize${auth.query}`, {
    method: 'POST', headers: { 'content-type': 'application/json', ...auth.headers },
    body: JSON.stringify({ config: { encoding: 'MP3', sampleRateHertz: TTS_RATE, languageCode: TTS_VOICE.slice(0, 5), enableWordTimeOffsets: true }, audio: { content: mp3.toString('base64') } }),
    signal: AbortSignal.timeout(TTS_TIMEOUT),
  });
  if (!r.ok) throw new Error(`Google STT ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const heard = ((await r.json()).results || []).flatMap((x) => x.alternatives?.[0]?.words || []);
  const words = heard.map((w) => ({ word: w.word, start: parseFloat(w.startTime) || 0 }));
  const end = heard.length ? parseFloat(heard.at(-1).endTime) || 0 : 0;
  const out = { times: alignWords(spoken(text), words, end) };
  try { await writeFile(`${file}.tmp`, JSON.stringify(out)); await rename(`${file}.tmp`, file); } catch {}
  return out;
}

async function ttsWords(res, id, rate = 1) {
  const text = TTS_LINES.get(id);
  if (!text || rate === null) { res.writeHead(404); res.end('Unknown line'); return; }
  if (!TTS_ON) { res.writeHead(503); res.end('Text-to-speech is not configured'); return; }
  const key = keyOf(id, rate);
  if (!wordsInflight.has(key)) wordsInflight.set(key, wordTimes(id, text, rate).finally(() => wordsInflight.delete(key)));
  try {
    const body = JSON.stringify(await wordsInflight.get(key));
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'public, max-age=31536000, immutable' });
    res.end(body);
  } catch (e) {
    console.error(e.message);
    res.writeHead(502); res.end('Word timing failed');
  }
}

async function tts(req, res, id, rate = 1) {
  const text = TTS_LINES.get(id);
  if (!text || rate === null) { res.writeHead(404); res.end('Unknown line'); return; }
  if (!TTS_ON) { res.writeHead(503); res.end('Text-to-speech is not configured'); return; }
  try {
    const mp3 = await audioOf(id, text, rate);
    const head = { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=31536000, immutable' };
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''); // Safari insists on ranges for media
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, mp3.length - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), mp3.length - 1) : mp3.length - 1;
      if (start > end || start >= mp3.length) { res.writeHead(416, { 'content-range': `bytes */${mp3.length}` }); res.end(); return; }
      res.writeHead(206, { ...head, 'content-range': `bytes ${start}-${end}/${mp3.length}`, 'content-length': end - start + 1 });
      res.end(mp3.subarray(start, end + 1));
      return;
    }
    res.writeHead(200, { ...head, 'content-length': mp3.length });
    res.end(mp3);
  } catch (e) {
    console.error(e.message);
    res.writeHead(502); res.end('Text-to-speech failed');
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 5 * 1024 * 1024) throw new Error('Request body too large');
    chunks.push(c);
  }
  return Buffer.concat(chunks);
}

async function proxy(req, res, path) {
  if (!API_KEY) {
    res.writeHead(503, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ type: 'error', error: { type: 'proxy_error', message: 'ANTHROPIC_API_KEY is not set on the server.' } }));
    return;
  }
  if (!ALLOWED.some((re) => re.test(path))) {
    res.writeHead(403, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ type: 'error', error: { type: 'proxy_error', message: `Path ${path} is not proxied.` } }));
    return;
  }
  const headers = {
    'x-api-key': API_KEY,
    'anthropic-version': req.headers['anthropic-version'] || '2023-06-01',
    'content-type': req.headers['content-type'] || 'application/json',
    accept: req.headers.accept || 'application/json',
  };
  if (req.headers['anthropic-beta']) headers['anthropic-beta'] = req.headers['anthropic-beta'];
  const body = req.method === 'POST' ? await readBody(req) : undefined;
  const upstream = await fetch(UPSTREAM + path + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''), { method: req.method, headers, body });
  const out = {};
  upstream.headers.forEach((v, k) => {
    if (['content-type', 'request-id', 'retry-after', 'anthropic-ratelimit-requests-remaining'].includes(k) || k.startsWith('x-')) out[k] = v;
  });
  out['cache-control'] = 'no-store';
  res.writeHead(upstream.status, out);
  if (upstream.body) Readable.fromWeb(upstream.body).pipe(res);
  else res.end();
}

async function serveStatic(req, res, path) {
  let p = decodeURIComponent(path);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(ROOT, p));
  if (!file.startsWith(ROOT) || /(^|[\\/])\.(?!well-known)/.test(file.slice(ROOT.length)) || file.includes('node_modules') || file === TTS_CREDS_PATH || file.startsWith(TTS_DIR)) {
    res.writeHead(404); res.end('Not found'); return;
  }
  try {
    const st = await stat(file);
    if (!st.isFile()) throw new Error('not a file');
    const data = await readFile(file);
    // no-store: ES modules must never mix versions after a deploy (an old cached check.js broke the app once); it is a small SPA, reloads are rare
    res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/health') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      res.end(JSON.stringify({ proxy: true, keyConfigured: !!API_KEY, tts: TTS_ON, ttsVoice: TTS_VOICE }));
      return;
    }
    const ttsMatch = /^\/api\/tts\/([0-9a-f]{64})$/.exec(url.pathname);
    if (ttsMatch) { await tts(req, res, ttsMatch[1], rateOf(url)); return; }
    const wordsMatch = /^\/api\/tts\/([0-9a-f]{64})\.json$/.exec(url.pathname);
    if (wordsMatch) { await ttsWords(res, wordsMatch[1], rateOf(url)); return; }
    if (url.pathname.startsWith('/api/anthropic/')) {
      await proxy(req, res, url.pathname.slice('/api/anthropic'.length));
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    await serveStatic(req, res, url.pathname);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('Server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Calculus Studio on http://${HOST}:${PORT}  (AI proxy: ${API_KEY ? 'enabled' : 'disabled — set ANTHROPIC_API_KEY'}; TTS: ${TTS_ON ? `${TTS_VOICE}, ${TTS_LINES.size} lines` : 'disabled — set GOOGLE_TTS_API_KEY or GOOGLE_TTS_CREDENTIALS'})`);
});
