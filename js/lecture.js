// Lecture player: plays a lesson's `lecture` beats. Each beat speaks one line (Google TTS via
// /api/tts/<id>, or a timed caption without audio) while its block lands on the board; guided and
// quiz beats wait for the student. See CONTENT.md "Lectures".

import { h, store } from './util.js';
import { renderBlock } from './blocks.js';
import { ttsId, readingMs, boardBlock, estimateTimes, alignGlyphs, writeSchedule, letterRun, namesSymbol, primesSaid, sentencesOf, resolveCues, parseTarget, inkSchedule } from './lecture-core.js';
import { prepareWrite, setWriteSpeed, drawSvg, circle } from './write.js';
import { figureTargets, lightFigure, figureByLabel } from './figpoint.js';
import CUES from './content/cues.js';

let healthP = null;
const health = () => (healthP ||= fetch('/api/health').then((r) => r.json()).catch(() => { healthP = null; return {}; }));
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const EXERCISE = new Set(['guided', 'quiz', 'blanks', 'reveal', 'examquiz', 'answer']);
const OPEN_ENDED = new Set(['blanks', 'reveal', 'examquiz', 'answer']); // no natural end: the student says when to go on

export function mountLecture(container, lesson, ctx) {
  const beats = lesson.lecture;
  const resumeKey = `lecture:${ctx.key}`;
  let pos = 0;          // current beat
  let applied = 0;      // beats whose board effects are on the board
  let playing = false;
  let token = 0;        // bumped on every pause/jump; stale async work checks it and stops
  const audio = new Audio(); // one element reused for every line: iOS only lets a gesture-started element play
  let audioOn = false;
  let resumeAt = null;  // { src, t }: where a pause cut a line off, so play continues mid-sentence
  const ids = new Map(); // spoken text → tts id, filled at mount so a click can start audio synchronously
  const idOf = async (text) => { if (!ids.has(text)) { const { tts, ttsVoice } = await health(); if (tts && ttsVoice) ids.set(text, await ttsId(ttsVoice, text)); } return ids.get(text); };
  (async () => { for (const b of beats) { await idOf(b.say); for (const m of Object.values(b.moves || {})) await idOf(m); } })();
  let speed = Math.min(2, Math.max(0.5, +store.get('lecture:speed', 1) || 1));
  let sound = store.get('lecture:sound', true);
  let lastSteps = null; // latest derive/steps element on the board
  let lastWidget = null;
  const items = [];     // board element per beat (or null)
  const writers = [];   // hand-writing per beat (what it puts on the board), driven by its spoken line

  const board = h('div', { class: 'lec-board' });
  const caption = h('div', { class: 'lec-caption', 'aria-live': 'polite' });
  const count = h('span', { class: 'lec-count muted small' });
  const bar = h('div', { class: 'lec-progress', title: 'Jump to a point in the lecture', role: 'slider', 'aria-label': 'Lecture position', tabindex: '-1' }, h('i'));
  // section marks: every new board (clear) is a chapter on the timeline
  beats.forEach((b, k) => { if (k && b.clear) bar.appendChild(h('b', { style: `left:${(100 * k) / beats.length}%` })); });
  bar.addEventListener('click', (e) => { const r = bar.getBoundingClientRect(); unlockAudio(Math.floor(((e.clientX - r.left) / r.width) * beats.length)); go(Math.min(beats.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * beats.length))), true); });
  const btn = (label, title, onclick) => h('button', { class: 'btn btn-small btn-ghost', type: 'button', title, 'aria-label': title, onclick }, label);
  const playBtn = h('button', { class: 'btn btn-small btn-primary lec-play', type: 'button', onclick: () => (playing ? pause() : play()) }, '▶ Start lecture');
  const speedVal = h('span', { class: 'lec-speed-val' });
  const speedIn = h('input', { type: 'range', min: 0.5, max: 2, step: 0.05, value: speed, 'aria-label': 'Narration speed' });
  // speed changes the tempo, never the voice: below 1× the voice keeps its natural rate and the lecture
  // pauses between sentences and lines (each sentence its own clip); above 1× it plays faster, pitch kept
  const voiceRate = () => Math.max(1, speed);
  audio.preservesPitch = audio.mozPreservesPitch = audio.webkitPreservesPitch = true;
  speedIn.addEventListener('input', () => { speed = +speedIn.value; store.set('lecture:speed', speed); audio.playbackRate = voiceRate(); setWriteSpeed(speed); ui(); });
  setWriteSpeed(speed);
  document.fonts?.load?.('700 24px Caveat').catch(() => {}); // the board hand: loaded before the first word is written
  const speedBtn = h('label', { class: 'lec-speed', title: 'Narration speed' }, h('span', { class: 'muted small' }, 'Speed'), speedIn, speedVal);
  const soundBtn = btn('', 'Sound on/off', () => { sound = !sound; store.set('lecture:sound', sound); if (!sound) audio.pause(); if (playing) playFrom(pos); ui(); });
  const prevBtn = btn('⏮', 'Previous beat (←)', () => go(Math.max(0, pos - 1)));
  const nextBtn = btn('⏭', 'Next beat (→)', () => { if (pos < beats.length - 1) go(pos + 1); });
  // full screen: the board and the caption fill the screen, like a video
  // (where the browser has no element full screen, e.g. iPhone, the lecture fills the window instead)
  const theater = (on) => { root.classList.toggle('is-full', on); document.body.classList.toggle('lec-theater', on); };
  const fullBtn = btn('⛶', 'Full screen (F)', () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (root.classList.contains('is-full')) { theater(false); return; }
    if (root.requestFullscreen) root.requestFullscreen().catch(() => theater(true)); else theater(true);
  });
  const dock = h('div', { class: 'lec-dock' }, caption, h('div', { class: 'lec-controls' }, prevBtn, playBtn, nextBtn, speedBtn, soundBtn, fullBtn, count), bar);
  const root = h('div', { class: 'lecture' }, board, dock);
  container.appendChild(root);

  const saved = store.get(resumeKey, 0);
  caption.textContent = saved > 0 && saved < beats.length ? `You stopped at step ${saved + 1} of ${beats.length}.` : 'Press play: the lecture talks you through this lesson step by step and stops for exercises.';
  if (saved > 0 && saved < beats.length) {
    dock.querySelector('.lec-controls').insertBefore(h('button', { class: 'btn btn-small lec-resume', type: 'button', onclick: (e) => { e.target.remove(); unlockAudio(saved); go(saved, true); } }, `Resume from step ${saved + 1}`), playBtn);
  }

  function ui() {
    playBtn.textContent = playing ? '⏸ Pause' : applied === 0 ? '▶ Start lecture' : pos >= beats.length - 1 && applied >= beats.length && !playing ? '↺ Replay' : '▶ Play';
    speedVal.textContent = `${+speed.toFixed(2)}×`;
    soundBtn.textContent = sound ? '🔊' : '🔇';
    count.textContent = `${Math.min(pos + 1, beats.length)} / ${beats.length}`;
    bar.firstChild.style.width = `${(100 * Math.min(pos + 1, beats.length)) / beats.length}%`;
  }

  const blockCtx = (beat, i) => (typeof beat.show === 'number'
    ? { key: ctx.key, module: ctx.module, index: beat.show }
    : { key: `${ctx.key}/lecture`, module: ctx.module, index: i });

  // put beat i's effects on the board; silent = no animation (used when rebuilding)
  async function apply(i, silent, narrate = null) {
    const beat = beats[i];
    writers[i] = null; // a replayed beat must never drive the writer of an earlier, discarded board
    if (beat.clear) { if (silent) wipeBoard(); else await eraseBoard(); } // a rebuild stays synchronous, in beat order
    const block = boardBlock(lesson, beat);
    items[i] = null;
    const ink = [];
    if (i === 0) { // the title card, written as the lecture opens
      const t = h('div', { class: 'lec-item lec-titlecard' }, h('div', { class: 'lec-title' }, lesson.title));
      t.dataset.kind = 'title';
      board.appendChild(t);
      if (!silent) prepareWrite(t.firstChild, { words: true }).playAll(1.4); // at once, not paced by the voice
    }
    if (block) {
      const el = h('div', { class: `lec-item${silent ? '' : ' lec-new'}` }, renderBlock(block, blockCtx(beat, i)));
      el.dataset.kind = block.type;
      board.appendChild(el);
      items[i] = el;
      if (block.type === 'derive' || block.type === 'steps') lastSteps = el;
      if (block.type === 'derive' && beat.step === undefined) el.firstChild.dataset.firstPlayed = '1'; // shown without narration: step 0 stays still
      if (block.type === 'widget') lastWidget = el;
      if (!silent) ink.push(...prepareInk(el, block, beat));
      if (EXERCISE.has(block.type)) el.addEventListener('block:done', () => { el.dataset.done = '1'; }, { once: true });
      if (OPEN_ENDED.has(block.type)) el.appendChild(h('div', { class: 'row lec-continue' }, h('button', { class: 'btn btn-small', type: 'button', onclick: (e) => { e.currentTarget.disabled = true; el.dispatchEvent(new CustomEvent('block:done', { bubbles: true })); } }, 'Continue the lecture ▶')));
    }
    if (beat.write) { const parts = writeOnBoard(beat, i, silent); if (!silent) ink.push(...parts); }
    fitWide(items[i]);
    writers[i] = ink.length ? prepareWrite(ink, { words: true }) : null;
    if (!silent && items[i]) focusBeat(i); // after a wipe the item exists only now: mark it current here
    if (beat.step !== undefined && lastSteps) { if (narrate) { await new Promise((r) => requestAnimationFrame(r)); focusBeat(i); } await advance(lastSteps, beat.step, silent, narrate?.onMove, narrate?.beforeStep); }
    else if (narrate) await narrate.beforeStep();
    if (beat.set && lastWidget) await setSliders(lastWidget, beat.set, silent);
    else if (!silent && block?.type === 'widget') await autoAnimate(items[i]);
  }

  // a formula wider than the board is scaled down to fit (no scrollbar); before writing, which measures the glyphs
  function fitWide(item) {
    for (const d of item?.querySelectorAll('.katex-display') || []) {
      const k = d.firstElementChild, over = d.scrollWidth / d.clientWidth;
      if (k && over > 1) k.style.fontSize = `${parseFloat(getComputedStyle(k).fontSize) / over * 0.97}px`;
    }
  }

  // a new section: the old board is wiped away (it stays reachable under "Earlier boards")
  async function eraseBoard() {
    const old = [...board.querySelectorAll('.lec-item:not(.lec-old)')];
    // a breath first: the finished board stays up a moment before it is wiped
    if (old.length) await new Promise((r) => setTimeout(r, 900 / Math.max(1, speed)));
    if (old.length && !reducedMotion()) {
      old.forEach((el) => el.classList.add('lec-erase'));
      await new Promise((r) => setTimeout(r, 450 / speed));
    }
    wipeBoard();
  }
  function wipeBoard() {
    const old = [...board.querySelectorAll('.lec-item:not(.lec-old)')];
    old.forEach((el) => el.classList.remove('lec-erase', 'lec-current'));
    old.forEach((el) => el.classList.add('lec-old'));
    if (old.length && !board.querySelector('.lec-earlier')) {
      board.prepend(h('button', { class: 'lec-earlier', type: 'button', onclick: (e) => { const on = board.classList.toggle('show-old'); e.currentTarget.textContent = on ? 'hide earlier boards ▴' : 'earlier boards ▾'; } }, 'earlier boards ▾'));
    }
  }

  // how a freshly landed block draws itself: formulas and notes are hand-written along with the voice
  // (el.writer, driven by speakText), figures draw their lines on, graphs are traced left to right
  // returns the parts to hand-write
  function prepareInk(el, block, beat) {
    if (block.type === 'board') return [...el.querySelector('.blk-board').children]; // title, formula, note: timed one by one
    if (block.type === 'derive') {
      const d = el.querySelector('.blk-derive'), first = d.querySelector('.derive-step');
      const lines = [...first.querySelectorAll('.derive-line')].filter((l) => !l.hidden);
      // with a step to play, the first line is written now and the step's own animation writes the rest
      const write = beat.step !== undefined && lines.length > 1 ? [lines[0]] : lines;
      if (beat.step !== undefined && lines.length > 1) { lines[1].style.opacity = 0; first.querySelector('.derive-inner').classList.add('await-play'); }
      return [d.querySelector('.derive-title'), d.querySelector('.derive-given'), ...write].filter(Boolean);
    }
    if (block.type === 'figure') {
      const svg = el.querySelector('svg');
      // a scripted '@draw' starts the drawing at its phrase; until then the figure is not there yet
      if (cueList(beat.say).some(([, t]) => [].concat(t).includes('@draw')) && svg) { svg.style.visibility = 'hidden'; svg.dataset.waitDraw = '1'; } else drawSvg(svg);
    }
    else if (block.type === 'widget') traceWidget(el);
    return [];
  }

  const cueList = (text) => CUES[`${ctx.module}/${lesson.id}`]?.[text] || [];
  // reveal a figure waiting for its '@draw' cue (animate = draw it on; else just show it: the line ended first)
  function releaseDraw(animate) {
    for (const svg of board.querySelectorAll('svg[data-wait-draw]')) { delete svg.dataset.waitDraw; svg.style.visibility = ''; if (animate) drawSvg(svg); }
  }

  // `write`: one more line on the newest board of this section (a new board if there is none)
  function writeOnBoard(beat, i, silent) {
    const w = typeof beat.write === 'string' ? { tex: beat.write } : beat.write;
    const add = renderBlock({ type: 'board', ...w }, blockCtx(beat, i));
    let el = [...board.querySelectorAll('.lec-item:not(.lec-old)')].reverse().find((x) => x.dataset.kind === 'board');
    if (!el) {
      el = h('div', { class: `lec-item${silent ? '' : ' lec-new'}` }, add);
      el.dataset.kind = 'board';
      board.appendChild(el);
      items[i] = el;
      return [add];
    }
    const parts = [...add.children];
    parts.forEach((p) => p.classList.add('board-added'));
    el.querySelector('.blk-board').append(...parts);
    items[i] ||= el;
    return parts;
  }

  // `mark`: circle what the line is about on the board, from the word that names it until the beat ends
  const leafText = (e) => e.textContent.replace(/[\s\u200b]/g, '');
  function findMark(text) {
    const want = text.replace(/\s/g, '');
    for (const item of [...board.querySelectorAll('.lec-item:not(.lec-old)')].reverse()) {
      const leaves = [...item.querySelectorAll('.katex-html *, .w-word')].filter((e) => !e.firstElementChild && leafText(e) && !e.closest('.derive-clone, .w-ink, .katex-mathml'));
      const texts = leaves.map(leafText);
      for (let a = leaves.length - 1; a >= 0; a--) { // the newest match: what was just written
        let acc = '';
        for (let b = a; b < leaves.length && acc.length < want.length; b++) {
          acc += texts[b];
          if (acc === want) return { item, els: leaves.slice(a, b + 1) };
          if (!want.startsWith(acc)) break;
        }
      }
    }
    return null;
  }
  function markWord(text, said) {
    const glyphs = new Set([...text.replace(/\s/g, '')]);
    const ws = said.split(/\s+/).filter(Boolean);
    const k = ws.findIndex((w) => wantOf(w)?.some((g) => glyphs.has(g) || glyphs.has(g[0])));
    return k >= 0 ? k : Math.floor(ws.length * 0.3);
  }
  async function traceWidget(el) {
    let c = null;
    for (let n = 0; n < 60 && !(c = el.querySelector('.plot-canvas, svg')); n++) await new Promise((r) => requestAnimationFrame(r));
    if (!c || reducedMotion()) return;
    if (c.tagName.toLowerCase() === 'svg') { drawSvg(c); return; }
    c.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1600 / speed, easing: 'ease-in-out' });
  }

  // line = the beat's narration: spoken once the step it describes is on screen, before it animates
  async function advance(el, step, silent, onMove = null, line = null) {
    let said = false;
    const speak = async () => { if (!said) { said = true; await line?.(); } };
    const d = el.querySelector('.blk-derive');
    if (d?.lecture) {
      // step 0 is on screen as soon as the block lands; in a live beat play its animation once too
      if (!silent && !d.dataset.firstPlayed) { d.dataset.firstPlayed = '1'; await speak(); await d.lecture.playFirst(onMove, scrollTo); }
      if (silent) { d.dataset.firstPlayed = '1'; d.lecture.revealTo(step); }
      else while (d.lecture.shown() <= step) { const before = d.lecture.shown(); await d.lecture.next(onMove, scrollTo, speak); if (d.lecture.shown() === before) break; }
      await speak(); // nothing new was revealed: still say the line
      return;
    }
    await speak();
    const list = el.querySelector('.steps-list');
    while (list && list.children.length <= step) { const b = el.querySelector('.steps-controls .btn'); if (!b) break; b.click(); }
    if (!silent && list?.lastElementChild) scrollTo(list.lastElementChild);
  }

  // a widget's own animation ("Approach a", "Sweep", …) plays once when it lands; the beat waits for it
  async function autoAnimate(el) {
    let btn = null;
    for (let n = 0; n < 60 && !(btn = el.querySelector('.widget-anim')); n++) await new Promise((r) => requestAnimationFrame(r));
    if (!btn || reducedMotion()) return;
    await new Promise((r) => setTimeout(r, 600)); // let the student see the start first
    btn.click();
    if (btn.dataset.loop) return; // an endless animation keeps running under the next lines
    const t0 = Date.now();
    while (btn.isConnected && !btn.textContent.startsWith('▶') && Date.now() - t0 < 15000) await new Promise((r) => setTimeout(r, 150));
  }

  async function setSliders(el, set, silent) {
    // widgets mount on the next animation frame, so wait for the sliders to exist
    for (let n = 0; n < 60 && !el.querySelector('[data-param]'); n++) await new Promise((r) => requestAnimationFrame(r));
    const jobs = Object.entries(set).map(([k, to]) => {
      const inp = el.querySelector(`[data-param="${k}"] input[type=range]`);
      if (!inp) return null;
      const from = +inp.value, t0 = performance.now(), dur = silent || reducedMotion() ? 0 : 1200;
      return new Promise((done) => {
        const frame = (now) => {
          const u = dur ? Math.min(1, (now - t0) / dur) : 1;
          inp.value = from + (to - from) * (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);
          inp.dispatchEvent(new Event('input'));
          if (u < 1) requestAnimationFrame(frame); else done();
        };
        requestAnimationFrame(frame);
      });
    });
    await Promise.all(jobs);
  }

  const sleep = (ms, my) => new Promise((r) => { const t0 = Date.now(); const tick = () => (my !== token || Date.now() - t0 >= ms ? r() : setTimeout(tick, 100)); tick(); });

  function stopAudio() { audioOn = false; audio.pause(); }
  // called synchronously from a click so the browser counts the element as user-started
  // (re-setting the same src would rewind it, so a paused line is left where it stopped)
  // (muted and stopped at once: the line itself starts when its beat is ready, otherwise its first words
  // play under the board change and are then cut off by the restart)
  let unlockPending = false;
  function unlockAudio(i) {
    const id = ids.get(beats[i]?.say);
    if (!sound || !id) return;
    const url = `/api/tts/${id}`;
    if (!audio.src.endsWith(url)) audio.src = url;
    unlockPending = true; audio.muted = true;
    audio.play().then(() => { if (unlockPending) audio.pause(); }).catch(() => {}).finally(() => { unlockPending = false; audio.muted = false; });
  }

  // the figure(s) of the newest item on the board: what the voice is about right now
  const focusFigures = () => { const items = [...board.querySelectorAll('.lec-item:not(.lec-old)')]; const last = items.at(-1); return last ? [...last.querySelectorAll('figure > svg, .pefig svg')].filter((x) => !x.closest('.katex')) : []; };
  const figuresOnBoard = () => [...board.querySelectorAll('.lec-item:not(.lec-old) figure > svg, .lec-item:not(.lec-old) .pefig svg')].filter((s) => !s.closest('.katex'));

  // the formula being talked about: the newest step of a derivation, else the current board item
  function mathScope() {
    // (no item marked current: the newest item on the board is what is being talked about)
    const el = board.querySelector('.lec-current') || [...board.querySelectorAll('.lec-item:not(.lec-old)')].pop();
    return el?.querySelector('.derive-step:last-child') || el;
  }
  // a spoken Greek name, capitalised at a sentence start or not: "Omega is 1000" is ω, never the ohm sign Ω
  const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δΔ', epsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'ϕφ', psi: 'ψ', omega: 'ω' };
  // the glyphs a spoken word names: a single letter, a Greek letter or a number (else null)
  function wantOf(word) {
    const w = word.replace(/[,;:!?)]+$/, '').replace(/\.$/, '');
    if (w === 'a') return null; // the article, far more often than the variable
    const g = GREEK[w.toLowerCase()];
    return g ? [...g] : /^[A-Za-z]$|^\d+(\.\d+)?$/.test(w) ? [w] : null;
  }
  const leaves = (root) => [...root.querySelectorAll('.katex-html .mord')].filter((e) => !e.firstElementChild);
  // glyphs in the formula that a spoken word names
  // what words[j] names in the formula: whole symbols only ("V a" is V_a; letters spoken one by one belong
  // together: "r m s" is V_rms, "Z 1" is Z_1; a bare "V" is a plain V, never V_a)
  function glyphsAt(ws, j, seen = {}) {
    const named = letterRun(ws, j), wants = named ? null : wantOf(ws[j]);
    const run = named && named + primesSaid(ws, j); // "X d dash" is X_d′, "X d double dash" X_d″
    if (!run && !wants) return [];
    const scope = mathScope();
    if (!scope) return [];
    const syms = symbolsIn(scope), w = ws[j].replace(/[,.;:!?]$/, ''), prev = ws[j - 1] || '', next = (ws[j + 1] || '').replace(/[,.;:!?]$/, '');
    // "j 30" is the j standing right before the 30, not every j in the formula
    const num = w === 'j' && /^\d/.test(next) ? next : /^\d/.test(w) && prev === 'j' ? w : null;
    if (num) {
      const pairs = syms.flatMap((sym, k) => (sym.name === 'j' && syms[k + 1]?.name === num ? [[...sym.els, ...syms[k + 1].els]] : []));
      if (pairs.length < 2) return pairs.flat();
      // "j 20" said twice: the first, then the next (both words of one mention light the same pair)
      const key = `#j${num}`, k = w === 'j' || !seen[`${key}@${j - 1}`] ? (seen[key] = (seen[key] ?? -1) + 1) : seen[key];
      seen[`${key}@${j}`] = true;
      return pairs[k % pairs.length];
    }
    const hit = syms.filter((sym) => namesSymbol(sym, run, wants));
    // a number said again and again walks through its copies left to right ("20 ohms, j 20 and 20 ohms");
    // a named symbol lights everywhere ("take V 2 out of every term")
    if (/^\d/.test(w) && hit.length > 1) { const k = (seen[`#${w}`] = (seen[`#${w}`] ?? -1) + 1); return hit[k % hit.length].els; }
    return hit.flatMap((sym) => sym.els);
  }
  // the glyphs of a scripted formula target: every copy of the named symbol (or of a run of consecutive
  // symbols, 'j 20') in the formula being talked about; nth: only that copy, in reading order
  function symbolEls({ names, nth }) {
    const scope = mathScope();
    if (!scope) return [];
    const syms = symbolsIn(scope), same = (sym, n) => sym.name === n; // a scripted name matches exactly (Y23 is not y23)
    const hits = [];
    for (let i = 0; i + names.length <= syms.length; i++) if (names.every((n, q) => same(syms[i + q], n))) hits.push(names.flatMap((_, q) => syms[i + q].els));
    return (nth ? hits.slice(nth - 1, nth) : hits).flat();
  }
  // the symbols of a formula: each base glyph with the subscript attached to it (read from the layout:
  // KaTeX hangs sub/superscripts in an .msupsub next to the base; a subscript sits lower than its base)
  function symbolsIn(scope) {
    const ls = leaves(scope).filter((e) => !e.closest('.derive-clone, .derive-why, .derive-head'));
    const out = [];
    for (const base of ls) {
      if (base.closest('.msupsub')) continue; // part of the symbol it hangs on
      let host = base;
      while (!host.nextElementSibling?.classList.contains('msupsub') && host.parentElement && host.parentElement.children.length === 1 && !host.parentElement.matches('.base, .katex-html')) host = host.parentElement;
      const hang = host.nextElementSibling?.classList.contains('msupsub') ? host.nextElementSibling : null;
      const b = base.getBoundingClientRect(), mid = (b.top + b.bottom) / 2;
      const hung = hang ? leaves(hang) : [];
      const sub = hung.filter((e) => { const r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2 > mid; });
      // primes are part of the name: X_d, X_d′ and X_d″ are three different symbols
      const primes = hung.filter((e) => !sub.includes(e) && /^[′″‴']+$/.test(e.textContent)).map((e) => e.textContent).join('').replace(/″/g, '′′').replace(/'/g, '′');
      const subText = sub.map((e) => e.textContent).join('');
      out.push({ name: base.textContent + subText + primes, sub: subText, els: [base, ...sub] });
    }
    return out;
  }
  // index of the first word of a move's line that names its term (the slide starts there), else 0
  function namingWord(text, id) {
    const term = mathScope()?.querySelector(`.derive-line.old [data-t="${CSS.escape(id)}"]`);
    const has = new Set(term ? leaves(term).map((e) => e.textContent) : []);
    const k = text.split(/\s+/).filter(Boolean).findIndex((w) => wantOf(w)?.some((g) => has.has(g)));
    return Math.max(0, k);
  }
  // word index after which a step without narrated moves plays: the end of the line's first phrase, else the end
  function phraseEnd(text) {
    const ws = text.split(/\s+/).filter(Boolean);
    return ws.findIndex((w, k) => k >= 2 && k < ws.length - 1 && /[.,;:]$/.test(w));
  }
  // speak a line and also resolve `reached` once word `at` is spoken (or the line ends, whichever is first)
  function speakUntil(text, my, at, prefetch = [], writer = null) {
    let go;
    const reached = new Promise((r) => { go = r; });
    if (at === 0) go();
    const done = speakText(text, my, prefetch, (j) => { if (at >= 0 && j >= at) go(); }, writer);
    done.then(go);
    return { reached, done };
  }
  // light up what the voice names while it says it; times(): start of each word, now(): seconds into the line
  // what is lit up, held steadily: each lit thing stays at least HOLD_MS (naming it again extends it, it is
  // never re-drawn), and when the voice moves on to something else it fades out shortly after, across line breaks
  const holds = new Map(); // key → { until, off }
  const HOLD_MS = 1200, FADE_MS = 350;
  function hold(key, on) {
    const now = performance.now(), ms = HOLD_MS / Math.min(1, speed), h = holds.get(key);
    if (h) h.until = Math.max(h.until, now + ms); else holds.set(key, { until: now + ms, off: on() });
  }
  function releaseExcept(keep) { const end = performance.now() + FADE_MS; for (const [k, h] of holds) if (!keep.has(k)) h.until = Math.min(h.until, end); }
  let frozenAt = null; // while paused, highlights keep their place: their clocks resume where they stopped
  function sweepHolds() { if (frozenAt !== null) return; const now = performance.now(); for (const [k, h] of holds) if (h.until <= now) { h.off?.(); holds.delete(k); } }
  function clearHolds() { for (const h of holds.values()) h.off?.(); holds.clear(); }
  const holdTimer = setInterval(sweepHolds, 80);

  function followWords(text, now, times, onWord = null, writer = null) {
    const ws = text.split(/\s+/).filter(Boolean);
    let k = -1, raf = 0;
    // what lights up is pre-scripted (js/content/cues.js): each cue fires at its phrase
    const cues = resolveCues(text, cueList(text));
    // writer: a prepared hand-writing (or a function returning it once its block has landed)
    let drive = null, driving = null;
    const driveOf = () => {
      const W = typeof writer === 'function' ? writer() : writer;
      if (W !== driving) { driving = W; drive = W ? driveWriter(W, ws, cues) : null; }
      return drive;
    };
    const tick = () => {
      const t = now(), ts = times();
      let j = -1; while (j + 1 < ts.length && ts[j + 1] <= t) j++;
      if (j !== k && j >= 0) {
        const from = k; // cues of every word since the last one handled fire (measured word times can jump ahead)
        k = j;
        onWord?.(j);
        karaoke(text, j);
        const fire = cues.filter((c) => c.at > from && c.at <= j);
        if (fire.length) {
          const keep = new Set();
          for (const spec of fire.flatMap((c) => c.targets)) {
            if (spec === '@draw') { releaseDraw(true); continue; }
            if (spec.startsWith('@')) continue; // writing times: the writer reads them
            const tg = parseTarget(spec);
            if (tg.fig) for (const f of figureByLabel(figuresOnBoard(), tg.label, tg.nth, focusFigures())) { const key = f.label?.el || f.parts?.[0]?.el || f.parts?.[0] || f; keep.add(key); hold(key, () => lightFigure([f])); }
            else for (const e of symbolEls(tg)) { keep.add(e); hold(e, () => { e.classList.add('lec-hl'); return () => { e.classList.replace('lec-hl', 'lec-hl-out'); setTimeout(() => e.classList.remove('lec-hl-out'), 220); }; }); } // eases back instead of snapping
          }
          releaseExcept(keep);
        }
      }
      driveOf()?.(t, ts);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); }; // what is lit fades on its own (holds), also across the line break
  }

  // the caption follows the voice word by word: said words stay, the current one lights up, the rest wait
  function karaoke(text, j) {
    if (caption.dataset.text !== text || !caption.querySelector('.kw')) {
      caption.dataset.text = text;
      caption.replaceChildren(...text.split(/(\s+)/).filter(Boolean).map((w) => (/^\s+$/.test(w) ? document.createTextNode(w) : h('span', { class: 'kw' }, w))));
    }
    caption.querySelectorAll('.kw').forEach((e, n) => { e.className = n < j ? 'kw said' : n === j ? 'kw now' : 'kw'; });
  }

  // speak one line (TTS, or a timed caption without audio); prefetch = lines likely needed next
  async function speakText(text, my, prefetch = [], onWord = null, writer = null) {
    const { tts } = await health();
    if (sound && tts) {
      try {
        // a slow tempo plays a line sentence by sentence with silence between and after: the voice itself is
        // never stretched, cut or given markup to misread (Google's slower voices sound slow-motion or ramble)
        const parts = speed < 1 ? sentencesOf(text) : [text];
        const pids = await Promise.all(parts.map(idOf));
        if (my !== token) return;
        const words = (t) => t.split(/\s+/).filter(Boolean).length;
        const durs = parts.map((p) => readingMs(p) / 1000); // each becomes the real length once loaded
        const measured = parts.map(() => null);
        // measured word times arrive a moment later (or never): estimate until then
        pids.forEach((pid, i) => fetch(`/api/tts/${pid}.json`).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j?.times?.length === words(parts[i])) measured[i] = j.times; }).catch(() => {}));
        // a paused line goes on in the sentence and at the point where it stopped
        const from = resumeAt ? pids.findIndex((pid) => resumeAt.src.endsWith(`/api/tts/${pid}`)) : -1;
        const fromT = from >= 0 ? resumeAt.t : 0;
        resumeAt = null;
        let k = Math.max(0, from), base = 0, clipOn = false; // clip playing; voice time of the clips before it
        const offsets = () => durs.map((_, i) => durs.slice(0, i).reduce((a, b) => a + b, 0));
        base = offsets()[k];
        const times = () => { const o = offsets(); return parts.flatMap((p, i) => (measured[i] || estimateTimes(p, durs[i])).map((t) => t + o[i])); };
        // the voice clock: it stands still in the silences, so the writing and the highlights wait too
        const now = () => base + (clipOn ? audio.currentTime : 0);
        let unfollow = null;
        try {
          for (; k < parts.length; k++) {
            const url = `/api/tts/${pids[k]}`;
            if (!audio.src.endsWith(url)) audio.src = url;
            audio.currentTime = k === from ? fromT : 0;
            audio.playbackRate = voiceRate();
            unlockPending = false; audio.muted = false; // the real line: never cut by the unlock
            audioOn = true;
            const ended = new Promise((r) => { audio.onended = () => r(true); audio.onerror = () => r(false); });
            // a stalled server never blocks the lecture: give up after 20 s and use the caption timing
            const started = await Promise.race([audio.play().then(() => true), new Promise((r) => setTimeout(() => r(false), 20000))]);
            if (!started) throw new Error('audio did not start');
            if (audio.duration) durs[k] = audio.duration;
            clipOn = true;
            if (!unfollow) {
              prefetch.forEach(async (t) => fetch(`/api/tts/${await idOf(t)}`).catch(() => {}));
              unfollow = followWords(text, now, times, onWord, writer);
            }
            const ok = await Promise.race([ended, new Promise((r) => { const t = setInterval(() => { if (my !== token) { clearInterval(t); r(true); } }, 150); ended.then(() => clearInterval(t)); })]);
            if (my !== token) return;
            if (!ok) throw new Error('audio failed');
            clipOn = false;
            base += durs[k] = audio.duration || durs[k];
            // the voice has finished the line: whatever is still unwritten is written now, not after the silence
            if (k === parts.length - 1) { unfollow?.(); unfollow = null; await flushOf(writer); }
            // silence after the sentence (and after the line): together the line takes its length divided by the speed
            if (speed < 1) await sleep(durs[k] * (1 / speed - 1) * 1000, my);
            if (my !== token) return;
          }
        } finally { unfollow?.(); }
        await flushOf(writer);
        return;
      } catch (e) { console.warn('lecture audio failed, using captions', e); }
      if (my !== token) return;
    }
    const t0 = Date.now(), times = estimateTimes(text, readingMs(text) / 1000);
    const unfollow = followWords(text, () => ((Date.now() - t0) / 1000) * speed, () => times, onWord, writer);
    await sleep(readingMs(text) / speed, my);
    unfollow();
    await flushOf(writer);
  }
  // the line is over: whatever is still unwritten is written now (also a writer the voice never got to)
  const flushOf = (writer) => { releaseDraw(false); const W = typeof writer === 'function' ? writer() : writer; return W?.flush ? W.flush() : W?.playAll?.(0.6); };

  // pace a writer by the voice: a glyph is written when the voice names it (f, omega, 2, …), and the
  // rest keeps a steady hand so that everything is on the board by three quarters of the line
  // the writing follows the script: '@write[:k]' / '@done[:k]' cues give the times, else a natural hand (inkSchedule)
  function driveWriter(W, ws, cues = []) {
    if (!W.n) return null;
    const parts = W.parts?.length ? W.parts : [W.n];
    let last = 0;
    W.next ||= 0; // a paused line goes on writing where it stopped
    W.flush = async () => { const runs = []; while (W.next < W.n) { runs.push(W.play(W.next++)); await new Promise((r) => setTimeout(r, 25)); } await Promise.all(runs); await W.settled?.(); W.cleanup?.(); };
    return (t, ts) => {
      const dur = (ts[ts.length - 1] || 1) + 0.5;
      const timing = { write: {}, done: {} };
      for (const c of cues) if (c.at >= 0) for (const spec of c.targets) {
        const m = /^@(write|done)(?::(\d+))?$/.exec(spec);
        if (m) timing[m[1]][m[2] ? Number(m[2]) : m[1] === 'write' ? 1 : 0] = ts[c.at] ?? 0;
      }
      const T = inkSchedule(parts, timing, dur);
      let target = 0;
      while (target < W.n && T[target] <= t) target++;
      // one glyph per ~45 ms at most, so a jump forward still looks written
      const now = performance.now();
      if (W.next < Math.min(target, W.n) && now - last > 45 / speed) { W.play(W.next++); last = now; }
    };
  }

  const upcoming = (i) => [...Object.values(beats[i].moves || {}), ...(beats[i + 1] ? [beats[i + 1].say] : [])];

  function waitExercise(el, my) {
    return new Promise((r) => { const tick = () => (my !== token || el.dataset.done ? r() : setTimeout(tick, 200)); tick(); });
  }

  function focusBeat(i, scroll = true) {
    board.querySelectorAll('.lec-current').forEach((el) => el.classList.remove('lec-current'));
    const el = items[i] || items.slice(0, i + 1).reverse().find(Boolean);
    if (!el) return;
    el.classList.add('lec-current');
    // a beat that put nothing new on the board keeps the view (re-aiming at a tall derivation jumps to its top)
    if (scroll && items[i]) scrollTo(el);
  }

  // keep what is being talked about between the sticky top bar and the sticky dock;
  // too tall to fit → show its top (a derivation's newest step is scrolled to on its own)
  let follow = null;
  function scrollTo(el) {
    const place = () => {
      const top = 56 + 12, bottom = dock.offsetHeight + 16;
      el.style.scrollMarginTop = `${top}px`;
      el.style.scrollMarginBottom = `${bottom}px`;
      const tall = el.getBoundingClientRect().height > window.innerHeight - top - bottom;
      el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: tall ? 'start' : 'nearest' });
    };
    // graphs mount a frame later and derivation lines grow as fonts load: re-place while the element settles
    follow?.disconnect();
    if (typeof ResizeObserver === 'undefined') { place(); return; }
    follow = new ResizeObserver(place);
    follow.observe(el);
    const f = follow;
    setTimeout(() => f.disconnect(), 1500);
  }

  async function runBeat(i, my) {
    pos = i;
    store.set(resumeKey, i);
    caption.textContent = beats[i].say;
    ui();
    const beat = beats[i];
    const fresh = applied <= i;
    if (fresh) applied = i + 1;
    if (fresh && beat.step !== undefined) {
      // say what the step does, then play it. Narrated moves wait for the line (one voice at a time) and each
      // term slides when its own line names it; a step without narrated moves plays after the line's first phrase.
      let line = null;
      const narrate = {
        beforeStep: async () => {
          const s = speakUntil(beat.say, my, beat.moves ? -1 : phraseEnd(beat.say), upcoming(i), () => writers[i]);
          line = s.done;
          await s.reached;
        },
        onMove: (id) => {
          if (!beat.moves?.[id] || my !== token) return null;
          caption.textContent = beat.moves[id];
          const s = speakUntil(beat.moves[id], my, namingWord(beat.moves[id], id));
          return { start: s.reached, done: s.done };
        },
      };
      await apply(i, false, narrate);
      await line;
      if (my === token) caption.textContent = beat.say;
    } else {
      const effects = fresh ? apply(i, false) : null;
      focusBeat(i);
      const marks = [].concat(beat.mark || []), unmark = [];
      const onWord = marks.length ? (j) => {
        for (let k = 0; k < marks.length; k++) {
          if (marks[k] === null || j < markWord(marks[k], beat.say)) continue;
          const f = findMark(marks[k]);
          marks[k] = null;
          if (f) { scrollTo(f.els[0].closest(".derive-step, .lec-item")); unmark.push(circle(f.els, f.item)); }
        }
      } : null;
      await Promise.all([speakText(beat.say, my, upcoming(i), onWord, () => writers[i]), effects]);
      unmark.forEach((u) => u());
    }
    if (my !== token) return;
    const el = items[i];
    if (el && EXERCISE.has(el.dataset.kind) && !el.dataset.done) {
      caption.textContent = `${beats[i].say}  (Your turn: the lecture continues when you finish.)`;
      await waitExercise(el, my);
    }
  }

  async function playFrom(i) {
    const my = ++token;
    stopAudio();
    playing = true;
    ui();
    for (let k = i; k < beats.length; k++) {
      await runBeat(k, my);
      if (my !== token) return;
    }
    playing = false;
    store.set(resumeKey, 0);
    caption.textContent = 'End of the lecture. Scroll up to review the board, or mark the lesson complete below.';
    ui();
  }

  function play() {
    root.querySelector('.lec-resume')?.remove();
    thawBoard();
    unlockAudio(applied >= beats.length && !playing ? 0 : pos);
    if (applied >= beats.length && pos >= beats.length - 1 && !playing) { go(0, true); return; }
    playFrom(pos);
  }
  // pause freezes the whole board with the voice: every running animation (hand-writing strokes, figures
  // drawing, terms sliding, circles, fades) and the highlight clocks; play resumes them where they stopped
  let frozen = [];
  function freezeBoard() {
    frozen = root.getAnimations({ subtree: true }).filter((a) => a.playState === 'running');
    frozen.forEach((a) => a.pause());
    root.classList.add('lec-paused'); // derivation steps and hand-writing wait at this gate before starting anything new
    if (frozenAt === null) frozenAt = performance.now();
  }
  function thawBoard() {
    frozen.forEach((a) => { try { a.play(); } catch { /* element gone */ } });
    frozen = [];
    root.classList.remove('lec-paused');
    if (frozenAt !== null) { const d = performance.now() - frozenAt; for (const h of holds.values()) h.until += d; frozenAt = null; }
  }
  function pause() { token++; playing = false; if (audioOn && !audio.ended) resumeAt = { src: audio.src, t: audio.currentTime }; stopAudio(); freezeBoard(); ui(); }

  // jump to beat i: rebuild the board up to it without sound, then play (or show) it
  function go(i, autoplay = playing) {
    token++;
    frozen = []; frozenAt = null; root.classList.remove('lec-paused'); // a jump rebuilds the board: nothing to resume
    clearHolds();
    root.querySelector('.lec-resume')?.remove();
    resumeAt = null;
    stopAudio();
    if (i < applied) {
      board.innerHTML = ''; applied = 0; lastSteps = lastWidget = null; items.length = 0;
    }
    for (let k = applied; k < i; k++) apply(k, true);
    applied = Math.max(applied, i);
    pos = i;
    if (autoplay) { playFrom(i); return; }
    apply(i, true); applied = i + 1;
    caption.textContent = beats[i].say;
    focusBeat(i);
    ui();
  }

  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select, button, a, [role="button"], [contenteditable="true"]')) return;
    if (e.key === 'Escape' && root.classList.contains('is-full')) { theater(false); return; }
    if (e.key === ' ') { e.preventDefault(); playing ? pause() : play(); } else if (e.key === 'ArrowRight') nextBtn.click(); else if (e.key === 'ArrowLeft') prevBtn.click(); else if (e.key === 'f' || e.key === 'F') fullBtn.click();
  };
  window.addEventListener('keydown', onKey);
  function destroy() { theater(false); clearHolds(); clearInterval(holdTimer); follow?.disconnect(); token++; playing = false; stopAudio(); window.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', destroy); }
  window.addEventListener('hashchange', destroy);
  ui();
  // for checks: the scripted cues of a line that find nothing on the board as it stands now
  root.checkCues = (text) => resolveCues(text, CUES[`${ctx.module}/${lesson.id}`]?.[text] || []).flatMap((c) => c.targets.filter((spec) => {
    if (spec.startsWith('@')) return false;
    const tg = parseTarget(spec);
    return !(tg.fig ? figureByLabel(figuresOnBoard(), tg.label, tg.nth, focusFigures()).length : symbolEls(tg).length);
  }));
  // for drafting cue scripts: what is on the board now (symbol names, figure labels), and a first-draft cue list
  // from the word matcher (a draft to be checked by hand: it guesses)
  root.boardState = () => {
    const scope = mathScope();
    return {
      symbols: scope ? [...new Set(symbolsIn(scope).map((sym) => sym.name))] : [],
      figures: figuresOnBoard().map((svg) => [...svg.querySelectorAll('text')].map((t) => t.textContent.replace(/\s+/g, '')).filter(Boolean)),
    };
  };
  root.planDraft = (text) => {
    const ws = text.split(/\s+/).filter(Boolean), seen = {}, out = [];
    let lastKey = '';
    ws.forEach((w, j) => {
      const run = letterRun(ws, j);
      let a = j; if (run) while (a > 0 && letterRun(ws, a - 1) === run && j - a < run.length - 1) a--;
      const phrase = run ? ws.slice(a, a + run.length).join(' ').replace(/[,.;:!?]/g, '') : w.replace(/[,.;:!?]$/, '');
      const scope = mathScope(), syms = scope ? symbolsIn(scope) : [];
      const lit = new Set(glyphsAt(ws, j, seen));
      const names = [...new Set(syms.filter((sym) => sym.els.some((e) => lit.has(e))).map((sym) => sym.name))];
      const figs = figureTargets(figuresOnBoard(), ws, j, seen, focusFigures()).map((t) => (t.label ? `fig:${t.label.el.textContent.replace(/\s+/g, '')}` : 'fig:source'));
      const targets = [...names, ...new Set(figs)];
      const key = phrase + targets.join();
      if (targets.length && key !== lastKey && (!run || j === a)) out.push([phrase, targets.length === 1 ? targets[0] : targets]);
      lastKey = key;
    });
    return out;
  };

  // for checks (tests and sweeps): what each word of a line would light on the board as it stands
  root.highlightsFor = (text) => {
    const ws = text.split(/\s+/).filter(Boolean), seen = {};
    return ws.map((w, j) => [w, glyphsAt(ws, j, seen).map((e) => e.textContent).join(''), figureTargets(figuresOnBoard(), ws, j, seen, focusFigures()).map((t) => (t.label ? t.label.el.textContent : t.parts?.length ? `${t.parts.length} part(s)` : '')).join('|')]);
  };
  return { destroy };
}
