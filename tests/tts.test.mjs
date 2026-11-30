import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MODULES } from '../js/content/index.js';
import { ttsId, lectureLines } from '../js/lecture-core.js';

const VOICE = 'en-GB-Chirp3-HD-Algenib';
const MP3 = Buffer.from('fake-mp3-bytes');
let HEARD = [];

function listen(server) { return new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port))); }

async function startUpstream({ hang = false } = {}) {
  const state = { calls: 0, bodies: [] };
  const srv = http.createServer(async (req, res) => {
    let body = ''; for await (const c of req) body += c;
    state.calls++; state.bodies.push({ url: req.url, body: JSON.parse(body) });
    if (hang) return; // never answers
    await new Promise((r) => setTimeout(r, 150)); // slow enough for requests to overlap
    res.writeHead(200, { 'content-type': 'application/json' });
    if (req.url.includes('speech:recognize')) { res.end(JSON.stringify({ results: [{ alternatives: [{ words: HEARD }] }] })); return; }
    res.end(JSON.stringify({ audioContent: MP3.toString('base64') }));
  });
  state.port = await listen(srv);
  state.close = () => { srv.closeAllConnections(); srv.close(); };
  return state;
}

async function startApp(env) {
  const probe = http.createServer();
  const port = await listen(probe); // grab a free port number, then release it for the app
  await new Promise((r) => probe.close(r));
  const child = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', ...env }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => child.stdout.once('data', r));
  return { base: `http://127.0.0.1:${port}`, stop: () => child.kill() };
}

const line = lectureLines(Object.values(MODULES))[0];

test('TTS route: allow-list, upstream call, disk cache, dedupe', { skip: !line && 'no lecture lines yet' }, async (t) => {
  const up = await startUpstream();
  const dir = mkdtempSync(join(tmpdir(), 'tts-'));
  const app = await startApp({ GOOGLE_TTS_API_KEY: 'k', TTS_UPSTREAM: `http://127.0.0.1:${up.port}`, STT_UPSTREAM: `http://127.0.0.1:${up.port}`, TTS_CACHE_DIR: dir, GOOGLE_TTS_CREDENTIALS: '' });
  t.after(() => { app.stop(); up.close(); rmSync(dir, { recursive: true, force: true }); });
  const id = await ttsId(VOICE, line);

  await t.test('unknown id → 404', async () => {
    assert.equal((await fetch(`${app.base}/api/tts/${'0'.repeat(64)}`)).status, 404);
  });
  await t.test('concurrent requests share one upstream call', async () => {
    const [a, b] = await Promise.all([fetch(`${app.base}/api/tts/${id}`), fetch(`${app.base}/api/tts/${id}`)]);
    assert.equal(a.status, 200); assert.equal(b.status, 200);
    assert.equal(a.headers.get('content-type'), 'audio/mpeg');
    assert.deepEqual(Buffer.from(await a.arrayBuffer()), MP3);
    assert.deepEqual(Buffer.from(await b.arrayBuffer()), MP3);
    assert.equal(up.calls, 1);
    assert.equal(up.bodies[0].body.voice.name, VOICE);
    assert.equal(up.bodies[0].body.input.text, line);
    assert.match(up.bodies[0].url, /key=k/);
  });
  await t.test('second request is served from disk', async () => {
    const r = await fetch(`${app.base}/api/tts/${id}`);
    assert.equal(r.status, 200); await r.arrayBuffer();
    assert.equal(up.calls, 1);
  });
  await t.test('word timings: speech-to-text on the cached audio, aligned to the line, then served from disk', async () => {
    const ws = line.split(/\s+/).filter(Boolean);
    HEARD = ws.map((w, i) => ({ word: w, startTime: `${i * 0.5}s`, endTime: `${i * 0.5 + 0.4}s` }));
    const before = up.calls;
    const j = await (await fetch(`${app.base}/api/tts/${id}.json`)).json();
    assert.equal(j.times.length, ws.length);
    assert.equal(j.times[1], 0.5);
    assert.equal(up.calls, before + 1, 'audio came from the disk cache, only STT was called');
    const stt = up.bodies.at(-1);
    assert.match(stt.url, /speech:recognize\?key=k/);
    assert.equal(stt.body.config.sampleRateHertz, 24000);
    assert.equal(stt.body.audio.content, MP3.toString('base64'));
    await (await fetch(`${app.base}/api/tts/${id}.json`)).json();
    assert.equal(up.calls, before + 1, 'second request read the cached timings');
    assert.equal((await fetch(`${app.base}/api/tts/${'0'.repeat(64)}.json`)).status, 404);
  });
  await t.test('health reports tts', async () => {
    const h = await (await fetch(`${app.base}/api/health`)).json();
    assert.equal(h.tts, true); assert.equal(h.ttsVoice, VOICE);
  });
  await t.test('a slower tempo is its own synthesis (the natural voice with pause markup, never speakingRate), cached apart; unlisted rates are refused', async () => {
    const before = up.bodies.length;
    const r = await fetch(`${app.base}/api/tts/${id}?r=0.7`);
    assert.equal(r.status, 200);
    const sent = up.bodies.slice(before).find((b) => b.body.audioConfig);
    assert.equal(sent.body.audioConfig.speakingRate, undefined);
    assert.ok(sent.body.input.markup && !sent.body.input.text);
    assert.equal((await fetch(`${app.base}/api/tts/${id}?r=0.33`)).status, 404);
    assert.equal((await fetch(`${app.base}/api/tts/${id}?r=0.7`)).status, 200);
    assert.equal(up.bodies.slice(before).filter((b) => b.body.audioConfig).length, 1); // second request from the cache
  });
});

test('TTS route without credentials → 503', { skip: !line && 'no lecture lines yet' }, async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'tts-'));
  const app = await startApp({ GOOGLE_TTS_API_KEY: '', GOOGLE_TTS_CREDENTIALS: '', TTS_CACHE_DIR: dir });
  t.after(() => { app.stop(); rmSync(dir, { recursive: true, force: true }); });
  assert.equal((await fetch(`${app.base}/api/tts/${await ttsId(VOICE, line)}`)).status, 503);
});

test('TTS hardening', { skip: !line && 'no lecture lines yet', timeout: 20000 }, async (t) => {
  const id = await ttsId(VOICE, line);

  await t.test('an unwritable cache still serves the audio', async () => {
    const up = await startUpstream();
    const app = await startApp({ GOOGLE_TTS_API_KEY: 'k', TTS_UPSTREAM: `http://127.0.0.1:${up.port}`, TTS_CACHE_DIR: join(process.cwd(), 'package.json', 'tts'), GOOGLE_TTS_CREDENTIALS: '' }); // cache dir below a file: mkdir fails with ENOTDIR
    try {
      const r = await fetch(`${app.base}/api/tts/${id}`);
      assert.equal(r.status, 200);
      assert.deepEqual(Buffer.from(await r.arrayBuffer()), MP3);
    } finally { app.stop(); up.close(); }
  });

  await t.test('a hanging Google call fails fast with 502', async () => {
    const up = await startUpstream({ hang: true });
    const dir = mkdtempSync(join(tmpdir(), 'tts-'));
    const app = await startApp({ GOOGLE_TTS_API_KEY: 'k', TTS_UPSTREAM: `http://127.0.0.1:${up.port}`, TTS_CACHE_DIR: dir, TTS_TIMEOUT_MS: '500', GOOGLE_TTS_CREDENTIALS: '' });
    try {
      const t0 = Date.now();
      const r = await fetch(`${app.base}/api/tts/${id}`);
      assert.equal(r.status, 502);
      assert.ok(Date.now() - t0 < 3000);
    } finally { app.stop(); up.close(); rmSync(dir, { recursive: true, force: true }); }
  });

  await t.test('Range requests get 206 partial content', async () => {
    const up = await startUpstream();
    const dir = mkdtempSync(join(tmpdir(), 'tts-'));
    const app = await startApp({ GOOGLE_TTS_API_KEY: 'k', TTS_UPSTREAM: `http://127.0.0.1:${up.port}`, TTS_CACHE_DIR: dir, GOOGLE_TTS_CREDENTIALS: '' });
    try {
      const r = await fetch(`${app.base}/api/tts/${id}`, { headers: { range: 'bytes=0-3' } });
      assert.equal(r.status, 206);
      assert.equal(r.headers.get('content-range'), `bytes 0-3/${MP3.length}`);
      assert.deepEqual(Buffer.from(await r.arrayBuffer()), MP3.subarray(0, 4));
      assert.equal(r.headers.get('accept-ranges'), 'bytes');
    } finally { app.stop(); up.close(); rmSync(dir, { recursive: true, force: true }); }
  });

  await t.test('a credentials file inside the app folder is never served', async () => {
    const app = await startApp({ GOOGLE_TTS_API_KEY: '', GOOGLE_TTS_CREDENTIALS: './package.json' });
    try {
      assert.equal((await fetch(`${app.base}/package.json`)).status, 404);
    } finally { app.stop(); }
  });
});
