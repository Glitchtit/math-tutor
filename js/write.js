// Hand-writing effects for the lecture board: formulas and board text are written glyph by glyph
// (the outline is traced with a pen, then the glyph fills in), figures draw their lines on, and terms
// get circled by hand. Works on KaTeX output as it is: each glyph is traced by an SVG <text> in the
// same KaTeX font laid over it, so colours, derive tags and arrows keep working.

const SVG = 'http://www.w3.org/2000/svg';
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let speed = 1;
export const setWriteSpeed = (s) => { speed = s || 1; };

// a positioned box to draw in: el itself, made relative if it is static
function host(el) {
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  let svg = [...el.children].find((c) => c.classList?.contains('w-ink'));
  if (!svg) {
    svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', 'w-ink');
    svg.setAttribute('aria-hidden', 'true');
    el.appendChild(svg);
  }
  return svg;
}

// board prose: wrap every word in a span so it can be written like a glyph
function wrapWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest('.katex, .w-word, svg, button, .derive-controls, .derive-head, .derive-why') || !n.textContent.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const frag = document.createDocumentFragment();
    for (const part of n.textContent.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
      else { const s = document.createElement('span'); s.className = 'w-word'; s.textContent = part; frag.appendChild(s); }
    }
    n.replaceWith(frag);
  }
}

const LINES = ['frac-line', 'overline-line', 'underline-line', 'rule', 'hline', 'hdashline'];
// what to write, in writing order: glyphs (traced) and lines/svg parts (wiped left to right)
function collect(root, skip) {
  const out = [];
  const walk = (el) => {
    if (el.nodeType !== 1 || el.classList.contains('katex-mathml') || el.classList.contains('w-ink') || el.classList.contains('derive-svg')) return;
    if (skip && el.matches(skip)) return;
    if (el.tagName.toLowerCase() === 'svg') { if (el.closest('.katex-html')) out.push({ el: el.parentElement, wipe: true }); return; }
    if (LINES.some((c) => el.classList.contains(c))) { out.push({ el, wipe: true }); return; }
    const kids = [...el.children];
    if (!kids.length) {
      if ((el.closest('.katex-html') || el.classList.contains('w-word')) && el.textContent.replace(/​/g, '').trim()) out.push({ el, glyph: true });
      return;
    }
    // KaTeX stacks (fractions, limits, sub/superscripts) list their rows bottom-up: write them top-down
    if (el.classList.contains('vlist')) kids.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    kids.forEach(walk);
  };
  walk(root);
  // nothing visible to write (hidden or display:none): skip
  return out.filter((it) => it.el.getClientRects().length);
}

// Prepare the ink of `roots` (elements; skip = selector of parts left alone) for writing.
// Returns { n, chars, play(i), playAll(seconds), finish() }. Everything is hidden until played.
export function prepareWrite(roots, { skip = null, words = false } = {}) {
  roots = (Array.isArray(roots) ? roots : [roots]).filter(Boolean);
  if (words) roots.forEach(wrapWords);
  const items = roots.flatMap((r) => collect(r, skip).map((it) => ({ ...it, root: r })));
  const parts = roots.map((r) => items.filter((it) => it.root === r).length); // glyphs per root (title, formula, note…)
  const noop = { n: 0, parts: [], chars: [], play: () => Promise.resolve(), playAll: () => Promise.resolve(), finish() {} };
  if (!items.length || reducedMotion()) return { ...noop, n: items.length, chars: items.map((it) => (it.glyph ? it.el.textContent : '')) };
  // baselines: a zero-height inline-block sits on the baseline of its line (one layout pass for all)
  const marks = items.map((it) => {
    if (!it.glyph) return null;
    const m = document.createElement('span');
    m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    it.el.appendChild(m);
    return m;
  });
  items.forEach((it, i) => { if (marks[i]) it.base = marks[i].getBoundingClientRect().top - it.el.getBoundingClientRect().top; });
  marks.forEach((m) => m?.remove());
  items.forEach((it) => it.el.classList.add(it.glyph ? 'w-hide' : 'w-clip'));
  const started = new Set(), runs = new Map();
  let pen = null;

  function play(i, dur = 0.55) {
    const it = items[i];
    if (!it || started.has(i)) return runs.get(i) || Promise.resolve();
    started.add(i);
    const len = it.glyph ? it.el.textContent.length : 1;
    const ms = ((dur * 1000) / speed) * Math.min(2, 1 + (len - 1) * 0.2); // a run like "143.13" takes a little longer than one glyph
    let run;
    if (it.glyph && it.el.isConnected) {
      const ink = host(it.root);
      const cs = getComputedStyle(it.el), box = it.root.getBoundingClientRect(), r = it.el.getBoundingClientRect();
      const fs = parseFloat(cs.fontSize);
      const t = document.createElementNS(SVG, 'text');
      t.textContent = it.el.textContent;
      t.setAttribute('x', r.left - box.left);
      t.setAttribute('y', r.top + it.base - box.top);
      t.setAttribute('style', `font-family:${cs.fontFamily};font-size:${fs}px;font-style:${cs.fontStyle};font-weight:${cs.fontWeight};fill:${cs.color};stroke:${cs.color};stroke-width:${Math.max(0.8, fs * 0.05)}px`);
      const L = fs * 3.2 * Math.max(1, it.el.textContent.length);
      t.style.strokeDasharray = `${L} ${L}`;
      ink.appendChild(t);
      movePen(ink, r.left - box.left + r.width * 0.5, r.top + it.base - box.top - fs * 0.35, ms);
      // the outline fades as the fill lands (else the glyph flashes bold until the real one takes over);
      // a run of several characters (KaTeX keeps "143.13" in one span) is also uncovered left to right, not popped in whole
      const wipe = len > 1 ? [{ clipPath: 'inset(-30% 100% -30% -10%)' }, { clipPath: 'inset(-30% -10% -30% -10%)' }] : [{}, {}];
      const a = t.animate([
        { strokeDashoffset: L, fillOpacity: 0, strokeOpacity: 1, ...wipe[0] },
        { strokeDashoffset: 0, fillOpacity: 0, strokeOpacity: 1, offset: 0.55 },
        { strokeDashoffset: 0, fillOpacity: 1, strokeOpacity: 0, ...wipe[1] },
      ], { duration: ms, easing: 'ease-in-out', fill: 'forwards' });
      run = a.finished.catch(() => {}).then(() => { it.el.classList.remove('w-hide'); t.remove(); });
    } else {
      const a = it.el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: ms * 0.8, easing: 'ease-out' });
      run = a.finished.catch(() => {}).then(() => it.el.classList.remove('w-clip'));
    }
    runs.set(i, run);
    return run;
  }

  // a small chalk tip that follows the writing
  function movePen(ink, x, y, ms) {
    if (!pen || !pen.isConnected || pen.ownerSVGElement !== ink) {
      pen?.remove();
      pen = document.createElementNS(SVG, 'circle');
      pen.setAttribute('class', 'w-pen');
      pen.setAttribute('r', 4);
      ink.appendChild(pen);
      pen.style.cx = `${x}px`; pen.style.cy = `${y}px`;
    }
    pen.style.transition = `cx ${Math.min(ms, 200)}ms ease-out, cy ${Math.min(ms, 200)}ms ease-out, opacity .3s`;
    pen.style.opacity = 1;
    pen.style.cx = `${x}px`; pen.style.cy = `${y}px`;
    clearTimeout(pen.hideT);
    pen.hideT = setTimeout(() => { if (pen) pen.style.opacity = 0; }, ms + 250);
  }

  // write everything, evenly spread over about `seconds` (glyphs overlap like a fast hand)
  async function playAll(seconds = null) {
    const total = (seconds ?? Math.min(3.2, Math.max(0.7, items.length * 0.08))) * 1000 / speed;
    const gap = items.length > 1 ? total / items.length : 0;
    const runs = [];
    for (let i = 0; i < items.length; i++) {
      while (roots[0]?.closest?.('.lec-paused')) await new Promise((r) => setTimeout(r, 100)); // the lecture is paused
      runs.push(play(i));
      if (gap && i < items.length - 1) await new Promise((r) => setTimeout(r, gap));
    }
    await Promise.all(runs);
    cleanup();
  }

  // drop ink layers that hold nothing any more (the pen fades first)
  function cleanup() {
    setTimeout(() => roots.forEach((r) => [...r.children].forEach((c) => {
      if (c.classList?.contains('w-ink') && !c.querySelector('text, .w-circle')) c.remove();
    })), 600);
  }

  function finish() {
    items.forEach((it, i) => { if (!started.has(i)) { started.add(i); it.el.classList.remove('w-hide', 'w-clip'); } });
  }
  const settled = () => Promise.all(runs.values()); // every glyph started so far has finished
  return { n: items.length, parts, chars: items.map((it) => (it.glyph ? it.el.textContent : '')), play, playAll, finish, cleanup, settled };
}

// Write `roots` now and resolve when done.
export const writeIn = (roots, opts = {}) => prepareWrite(roots, opts).playAll(opts.seconds);

// Draw an SVG figure on: strokes trace along their length, fills and text fade in after, in document order.
export async function drawSvg(svg, seconds = 2.4) {
  if (reducedMotion() || !svg) return;
  const parts = [...svg.querySelectorAll('path, line, polyline, polygon, circle, ellipse, rect, text')].filter((e) => !e.closest('defs, marker, clipPath, mask'));
  if (!parts.length) return;
  const total = (seconds * 1000) / speed, gap = total / parts.length;
  const anims = parts.map((e, i) => {
    const cs = getComputedStyle(e);
    const stroked = cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 && e.tagName !== 'text' && typeof e.getTotalLength === 'function';
    const filled = cs.fill !== 'none' && cs.fillOpacity !== '0';
    const delay = i * gap;
    if (stroked) {
      let L = 0;
      try { L = e.getTotalLength(); } catch { /* not rendered */ }
      if (L > 0) {
        // invisible until its turn: a round line cap would otherwise leave a dot where the stroke starts
        const kf = filled ? [{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L, fillOpacity: 0, opacity: 0 }, { opacity: 1, offset: 0.02 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0, fillOpacity: 0, offset: 0.7 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0, fillOpacity: cs.fillOpacity, opacity: 1 }]
          : [{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L, opacity: 0 }, { opacity: 1, offset: 0.02 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0, opacity: 1 }];
        return e.animate(kf, { duration: Math.min(900, Math.max(250, L * 3)) / speed, delay, easing: 'ease-in-out', fill: 'backwards' });
      }
    }
    return e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 / speed, delay, fill: 'backwards' });
  });
  await Promise.all(anims.map((a) => a.finished.catch(() => {})));
}

// A hand-drawn loop around `el` (drawn on in ~0.4 s), placed in `within` (a positioned ancestor).
// Returns a function that fades it out.
export function circle(el, within, cls = '') {
  const els = (Array.isArray(el) ? el : [el]).filter((e) => e?.isConnected);
  if (!els.length || !within) return () => {};
  const ink = host(within);
  const rs = els.map((e) => e.getBoundingClientRect()).filter((q) => q.width);
  if (!rs.length) return () => {};
  const b = within.getBoundingClientRect();
  const left = Math.min(...rs.map((q) => q.left)), top = Math.min(...rs.map((q) => q.top));
  const r = { left, top, width: Math.max(...rs.map((q) => q.right)) - left, height: Math.max(...rs.map((q) => q.bottom)) - top };
  const cx = r.left - b.left + r.width / 2, cy = r.top - b.top + r.height / 2;
  const rx = r.width / 2 + 7, ry = r.height / 2 + 5;
  // one and a bit turns with a wobble, starting top-left, overshooting where it started, like a pen loop
  const pts = [];
  const wob = (k) => 1 + 0.045 * Math.sin(k * 0.21 + rx) + 0.025 * Math.cos(k * 0.47); // slow wobble: a hand, not a zigzag
  for (let k = 0; k <= 66; k++) {
    const a = -2.3 + (k / 60) * Math.PI * 2;
    const grow = 1 + (k / 66) * 0.08;
    pts.push([cx + rx * wob(k) * grow * Math.cos(a), cy + ry * wob(k) * grow * Math.sin(a)]);
  }
  const p = document.createElementNS(SVG, 'path');
  p.setAttribute('d', `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')}`);
  p.setAttribute('class', `w-circle ${cls}`);
  ink.appendChild(p);
  if (!reducedMotion()) {
    const L = p.getTotalLength();
    p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 420 / speed, easing: 'ease-out' });
  }
  return () => { p.style.transition = 'opacity .4s'; p.style.opacity = 0; setTimeout(() => p.remove(), 450); };
}

// Draw an arrow path on (and its head after), used for derive arrows when their term moves.
export function drawOn(path, ms = 450) {
  if (reducedMotion() || typeof path?.getTotalLength !== 'function') return Promise.resolve();
  const L = path.getTotalLength();
  return path.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: ms / speed, easing: 'ease-in-out' }).finished.catch(() => {});
}
