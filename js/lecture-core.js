// Pure lecture helpers shared by the browser player, the server (TTS allow-list) and the validator.

// What is sent to the voice for a caption: Google reads a lone "v." as "versus" and "c." as "circa", so the letter is spelled out.
export const spoken = (text) => text.replace(/\b([vV])\.(?=\s|$)/g, 'vee.').replace(/\bc\.(?=\s|$)/g, 'cee.');

// Content-addressed id of one spoken line: the server only synthesizes ids it finds in the content.
// (hashes the spoken form, so a line whose speech changes gets a new URL past the immutable browser cache)
export async function ttsId(voice, text) {
  const buf = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${voice}\n${spoken(text)}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// The sentences of a spoken line (a slow tempo plays them one by one with silence between, so the voice
// itself is never stretched or cut). A full stop only ends a sentence before a space and a capital or digit,
// so "0.5" and "314.16" stay whole.
export const sentencesOf = (text) => String(text).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).map((x) => x.trim()).filter(Boolean);

export function lectureLines(modules) {
  const lines = new Set();
  const add = (t) => { lines.add(t); const ss = sentencesOf(t); if (ss.length > 1) ss.forEach((x) => lines.add(x)); };
  for (const m of modules) for (const l of m.lessons || []) for (const b of l.lecture || []) { if (b.say) add(b.say); for (const m of Object.values(b.moves || {})) add(m); }
  return [...lines];
}

// How long a caption stays up when there is no audio.
export const readingMs = (text) => Math.max(2000, String(text).trim().split(/\s+/).length * 350);

export function boardBlock(lesson, beat) {
  if (typeof beat.show === 'number') return lesson.blocks?.[beat.show] || null;
  return beat.show && typeof beat.show === 'object' ? beat.show : null;
}

const words = (text) => String(text).split(/\s+/).filter(Boolean);
const weight = (w) => w.replace(/[.,;:!?]+$/, '').length + 2 + (/[.!?]$/.test(w) ? 6 : /[,;:]$/.test(w) ? 3 : 0);

// Start time (s) of every word of a line, guessed from its length when no measured timing exists.
export function estimateTimes(text, duration) {
  const ws = words(text), wt = ws.map(weight), total = wt.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return wt.map((x) => { const t = (acc / total) * duration; acc += x; return Math.round(t * 100) / 100; });
}

// Start time (s) of every word of `text`, from speech-to-text words [{ word, start }] heard in its audio.
// Words are matched in order (longest common subsequence), so mishearings only cost those words;
// unmatched words are spread between their matched neighbours by length.
export function alignWords(text, heard, duration) {
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.+$/, '');
  const ws = words(text);
  // "RC" heard as one word is the spoken "R C"
  const hs = heard.flatMap((h) => (/^[A-Z]{2,3}$/.test(h.word) ? [...h.word].map((c) => ({ word: c, start: h.start })) : [h]));
  const a = ws.map(norm), b = hs.map((h) => norm(h.word)), n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] && a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const t = new Array(n).fill(null);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[i] && a[i] === b[j]) { t[i++] = hs[j++].start; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  for (let i = 0; i < n;) {
    if (t[i] !== null) { i++; continue; }
    let k = i; while (k < n && t[k] === null) k++;
    const t0 = i ? t[i - 1] : 0, t1 = k < n ? t[k] : Math.max(duration, t0);
    const wt = ws.slice(i ? i - 1 : i, k).map(weight), total = wt.reduce((x, y) => x + y, 0) || 1;
    let acc = i ? wt.shift() : 0;
    for (let q = i; q < k; q++) { t[q] = t0 + ((t1 - t0) * acc) / total; acc += wt[q - i]; }
    i = k;
  }
  return t.map((x) => Math.round(x * 100) / 100);
}

// Which spoken word names each glyph of a formula being written: glyphs (their text) and, per word,
// the glyphs it names (or null) are matched in order (longest common subsequence). A number word
// ("314.16") names its first digit; a written word ("scale", "cos") is named by the same spoken word
// (words, optional). Returns, per glyph, the index of its word or -1.
const STOP = new Set(['and', 'the', 'of', 'to', 'in', 'is', 'at', 'by', 'on', 'for', 'with', 'from', 'into', 'over', 'or', 'an', 'as', 'it', 'its']);
const plainWord = (w) => String(w || '').toLowerCase().replace(/[^a-z0-9]/g, '');
export function alignGlyphs(chars, wants, words = []) {
  const n = chars.length, m = wants.length;
  const hitAt = (g, j) => {
    const c = chars[g], w = wants[j];
    if (!c) return false;
    if (w && w.some((x) => x === c || (/^\d/.test(x) && x[0] === c))) return true;
    return plainWord(c).length > 1 && !STOP.has(plainWord(c)) && plainWord(c) === plainWord(words[j]);
  };

  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = hitAt(i, j) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const at = new Array(n).fill(-1);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (hitAt(i, j)) at[i++] = j++; else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  return at;
}

// When (s into the line) each glyph is written: a named glyph as its word is spoken, the glyphs before the
// first named one just ahead of it, the others right after the glyph before them (step s apart) — but never
// later than a steady hand that has the whole board up by three quarters of the line, so a word named late
// ("…connect a load here?") never holds the board back.
// at: alignGlyphs result, ts: word start times, dur: line length (s).
export function writeSchedule(at, ts, dur, step = 0.1) {
  const n = at.length, T = new Array(n);
  const steady = (g) => (g / Math.max(1, n)) * 0.75 * dur;
  const named = [];
  for (let g = 0; g < n; g++) if (at[g] >= 0 && ts[at[g]] !== undefined) named.push(g);
  if (!named.length) {
    const span = Math.min(0.75 * dur, 1 + n * 0.2);
    for (let g = 0; g < n; g++) T[g] = (g * span) / Math.max(1, n);
    return T;
  }
  let prev = -Infinity;
  for (const g of named) { T[g] = Math.max(prev, ts[at[g]] - 0.1); prev = T[g]; }
  const first = named[0];
  for (let g = 0; g < first; g++) T[g] = Math.max(0, T[first] - (first - g) * step);
  for (let k = 0; k < named.length; k++) {
    const a = named[k], b = named[k + 1] ?? n;
    for (let g = a + 1; g < b; g++) T[g] = b < n ? Math.min(T[a] + (g - a) * step, T[b]) : T[a] + (g - a) * step;
  }
  return T.map((x, g) => Math.min(x, steady(g), 0.92 * dur));
}


// Letters (and digits) spoken one by one form one name: the run of single-character words around
// word j, run together ("r m s" → "rms", "V m" → "Vm", "Z 1" → "Z1", "V a" → "Va"); null for a word on
// its own. A run ends at punctuation, and "a" may continue a run (a subscript) but never start one (the article).
export function letterRun(words, j) {
  const one = (k) => words[k] !== undefined && /^[A-Za-z0-9][,.;:!?]?$/.test(words[k]);
  const ends = (k) => /[,.;:!?]$/.test(words[k] || '');
  if (!one(j)) return null;
  let a = j, b = j;
  while (one(a - 1) && !ends(a - 1)) a--;
  while (!ends(b) && one(b + 1)) b++;
  while (a < b && /^a$/i.test(words[a].replace(/[,.;:!?]$/, ''))) a++; // "is a squared", "A 1 amp": the article, not the start of a name
  return b > a && j >= a ? words.slice(a, b + 1).map((w) => w[0]).join('') : null;
}
// The primes said after a run of letters: "X d dash" → ′, "X d double dash" → ′′ ('' if none).
export function primesSaid(words, j) {
  const one = (k) => words[k] !== undefined && /^[A-Za-z0-9]$/.test(words[k]);
  let b = j;
  while (one(b + 1)) b++;
  const w1 = (words[b + 1] || '').replace(/[,.;:!?]$/, ''), w2 = (words[b + 2] || '').replace(/[,.;:!?]$/, '');
  return w1 === 'dash' ? '′' : w1 === 'double' && w2 === 'dash' ? '′′' : '';
}
// Does a spoken name name this symbol of a formula? A symbol is a base glyph with its subscript
// ({ name: 'Va', sub: 'a' }); the voice names it by its whole name ("V a", "omega", "50"), or by its
// subscript when that is spelt out ("r m s" is V_rms). A bare "V" never names V_a, V_b or V_c, and "2"
// never names the 2 of Z_2 or of an exponent: matching is by whole names, never by single letters.
// (case is folded for Latin letters only: speech cannot tell V from v, but ω and the ohm sign Ω are different symbols)
const fold = (x) => String(x).replace(/[A-Z]/g, (c) => c.toLowerCase());
export function namesSymbol(sym, run, wants) {
  const n = fold(sym.name);
  if (run) return n === fold(run) || (sym.sub && sym.sub.length > 1 && fold(sym.sub) === fold(run));
  return !!wants && !sym.sub && wants.some((w) => fold(w) === n);
}

// Where each pre-scripted cue fires: its phrase (a run of words of the line, compared without case and
// punctuation) found in order, each after the previous one. Returns [{ at: word index, targets: [...] }];
// a phrase that is not in the line is returned with at: -1 (the validator reports it).
const bare = (w) => String(w).toLowerCase().replace(/[^a-z0-9α-ωάέήίόύώϕ′'.-]/gi, '').replace(/[.]+$/, '');
// Timing cues ('@write', '@done', '@draw', …) form their own chain, so they need not be ordered among the highlights.
export function resolveCues(text, cues = []) {
  const ws = String(text).split(/\s+/).filter(Boolean).map(bare);
  const from = { hl: 0, at: 0 };
  return cues.map(([phrase, target]) => {
    const chain = [].concat(target).every((t) => String(t).startsWith('@')) ? 'at' : 'hl';
    const ps = String(phrase).split(/\s+/).filter(Boolean).map(bare);
    let at = -1;
    for (let i = from[chain]; i + ps.length <= ws.length; i++) if (ps.every((p, k) => ws[i + k] === p)) { at = i; break; }
    if (at >= 0) from[chain] = at + 1;
    return { at, targets: [].concat(target) };
  });
}

// When each glyph of the ink a beat writes is put down: the ink comes in parts (a board's title, formula and
// note; a derivation's title, given and first line) of sizes `parts`. Scripted cue times (s into the line):
// write[k] / done[k] start / finish part k (1-based; write[1] also covers an unnumbered '@write', done[0] an
// unnumbered '@done' = all ink done by then). Unscripted, each part is written at a natural hand (~8 glyphs a
// second) right after the one before, from the start of the line; nothing later than 92 % of the line.
export function inkSchedule(parts, { write = {}, done = {} } = {}, dur = 10, hand = 0.12) {
  const total = parts.reduce((a, b) => a + b, 0), T = [];
  let t = write[1] ?? 0;
  const spans = parts.map((n, i) => {
    const k = i + 1, start = write[k] ?? t, end = done[k] ?? start + n * hand;
    t = end;
    return [start, end];
  });
  // an overall deadline squeezes the unscripted parts so the ink is up by then
  const last = done[0];
  if (last !== undefined && t > last) {
    const s0 = spans[0][0], k = (last - s0) / Math.max(1e-6, t - s0);
    for (const sp of spans) { sp[0] = s0 + (sp[0] - s0) * k; sp[1] = s0 + (sp[1] - s0) * k; }
  }
  parts.forEach((n, i) => { const [a, b] = spans[i]; for (let g = 0; g < n; g++) T.push(Math.min(a + (n > 1 ? (g / n) * (b - a) : 0), 0.92 * dur)); });
  return total ? T : [];
}

// A cue target: { fig: true, label, nth } for 'fig:Z1#2', or { names: ['j', '20'], nth } for 'j 20#1'.
export function parseTarget(spec) {
  const m = /^(fig:)?(.*?)(?:#(\d+))?$/.exec(String(spec).trim());
  const nth = m[3] ? Number(m[3]) : null;
  return m[1] ? { fig: true, label: m[2], nth } : { names: m[2].split(/\s+/).filter(Boolean), nth };
}
