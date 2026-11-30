// Pure lecture helpers shared by the browser player, the server (TTS allow-list) and the validator.

// What is sent to the voice for a caption: Google reads a lone "v." as "versus", so the letter is spelled out.
export const spoken = (text) => text.replace(/\b([vV])\.(?=\s|$)/g, 'vee.');

// Content-addressed id of one spoken line: the server only synthesizes ids it finds in the content.
// (hashes the spoken form, so a line whose speech changes gets a new URL past the immutable browser cache)
export async function ttsId(voice, text) {
  const buf = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${voice}\n${spoken(text)}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function lectureLines(modules) {
  const lines = new Set();
  for (const m of modules) for (const l of m.lessons || []) for (const b of l.lecture || []) { if (b.say) lines.add(b.say); for (const m of Object.values(b.moves || {})) lines.add(m); }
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
