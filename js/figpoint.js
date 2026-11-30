// Pointing at a drawing while the voice talks about it: a spoken label ("Z 1", "I g", "V g 2") lights up
// that label in the figure and the drawn part next to it; "capacitor", "inductor", "resistor" and
// "source" light up those components. Works on any SVG figure: labels are its <text>, parts are its
// shapes, and a schematic path is split into its pieces (components, not the plain wires).

const SVG = 'http://www.w3.org/2000/svg';
const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', phi: 'φ', omega: 'ω', tau: 'τ', mu: 'μ', pi: 'π', lambda: 'λ', psi: 'ψ' };
const norm = (s) => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/[\s_{}°'’]/g, '').replace(/[.,;:!?)]+$/, '').replace(/^\(/, '');
const spokenTok = (w) => { const n = norm(w); return GREEK[n] || n; };
const UNIT = /^(ω|kω|v|kv|a|ka|w|kw|mw|var|kvar|va|kva|mva|hz|h|mh|f|µf|uf|s|ms|pu|%)$/;
const SKIP = new Set(['a', 'the', 'is', 'in', 'of', 'to', 'and', 'it', 'at', 'on', 'by', 'or', 'as']);

// what kind of component a label names (from its own text)
export function kindOf(tok) {
  if (/^-j\d|xc$|^c\d*$|[µu]f$/.test(tok)) return 'capacitor';
  if (/^j\d|^jx|xl$|^l\d*$|mh$/.test(tok)) return 'inductor';
  if (/^r\d*$|^\d+(\.\d+)?ω$/.test(tok)) return 'resistor';
  return null;
}

// labels and drawable parts of a figure, measured once per figure
function indexOf(svg) {
  if (svg.__fp) return svg.__fp;
  const labels = [...svg.querySelectorAll('text')].map((el) => {
    // each term of the label with its characters, so a formula label lights only the term spoken
    const runs = [...el.textContent.matchAll(/[^\s=,/|()+⇒⇔→∥‖]+/g)].map((m) => ({ tok: norm(m[0]), start: m.index, end: m.index + m[0].length })).filter((r) => r.tok);
    const toks = runs.map((r) => r.tok);
    return { el, runs, toks, kinds: new Set(toks.map(kindOf).filter(Boolean)) };
  }).filter((l) => l.toks.length);
  const parts = [];
  for (const el of svg.querySelectorAll('rect, circle, ellipse, polygon')) if (!el.closest('defs, marker, clipPath, mask') && !el.matches('.fig-hl, .fig-mark')) parts.push({ el, kind: el.tagName === 'circle' && +el.getAttribute('r') >= 10 ? 'source' : 'shape' });
  const bars = []; // grouping bars (a dim line under a group of parts, named by the label beside it)
  for (const p of svg.querySelectorAll('path.dim')) for (const sub of (p.getAttribute('d') || '').split(/(?=M)/)) {
    const m = /^M\s*-?[\d.]+[\s,]+-?[\d.]+\s*[hH]\s*(-?[\d.]+)\s*$/.exec(sub.trim());
    if (m && Math.abs(+m[1]) >= 40) bars.push({ d: sub, src: p, kind: 'bar' });
  }
  for (const p of svg.querySelectorAll('path')) {
    if (p.closest('defs, marker, clipPath, mask') || p.classList.contains('dim')) continue;
    const d = p.getAttribute('d') || '';
    for (const sub of d.split(/(?=M)/)) {
      const cmds = sub.match(/[a-zA-Z]/g) || [];
      // a capacitor plate: one short straight stroke
      const plate = /^M\s*-?[\d.]+[\s,]+-?[\d.]+\s*[hvHV]\s*(-?[\d.]+)\s*$/.exec(sub.trim());
      if (plate && Math.abs(+plate[1]) <= 30) { parts.push({ d: sub, src: p, kind: 'plate' }); continue; }
      if (cmds.length < 4 && !/[aAcCqQsS]/.test(sub)) continue; // a plain wire
      parts.push({ d: sub, src: p, kind: /a/.test(sub) ? 'inductor' : /l\s*-?\d+\s+-?\d+\s*l/.test(sub) ? 'resistor' : 'shape' });
    }
  }
  return (svg.__fp = { labels, parts, bars });
}

function rectOf(svg, part) {
  if (part.el) return part.el.getBoundingClientRect();
  const t = document.createElementNS(SVG, 'path');
  t.setAttribute('d', part.d);
  t.setAttribute('transform', part.src.getAttribute('transform') || '');
  t.style.cssText = 'fill:none;stroke:none';
  part.src.parentNode.insertBefore(t, part.src);
  const r = t.getBoundingClientRect();
  t.remove();
  return r;
}
const gap = (a, b) => Math.hypot(Math.max(0, a.left - b.right, b.left - a.right), Math.max(0, a.top - b.bottom, b.top - a.bottom));

// the drawn part(s) next to a label (within a few label heights): a capacitor is its two plates
function partsNear(svg, label, kind = null) {
  const lr = label.el.getBoundingClientRect(), reach = Math.max(28, 2.6 * lr.height);
  // a label right at a grouping bar names the whole group: the bar and every part it spans
  for (const bar of indexOf(svg).bars) {
    const br = rectOf(svg, bar);
    if (gap(lr, br) > lr.height) continue;
    const above = (lr.top + lr.bottom) / 2 > br.top; // the label sits under the bar: the group is above it
    const group = indexOf(svg).parts.filter((part) => {
      const r = rectOf(svg, part), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      return cx >= br.left - 4 && cx <= br.right + 4 && (above ? cy < br.top && cy > br.top - 3 * reach : cy > br.bottom && cy < br.bottom + 3 * reach);
    });
    if (group.length) return [bar, ...group];
  }
  const cap = kind === 'capacitor' || label.kinds.has('capacitor');
  const near = [];
  for (const part of indexOf(svg).parts) {
    if ((part.kind === 'plate') !== cap) continue;
    const r = rectOf(svg, part);
    if (!r.width && !r.height) continue;
    const d = gap(lr, r);
    if (d <= reach) near.push({ part, d, a: r.width * r.height });
  }
  near.sort((x, y) => x.d - y.d || x.a - y.a);
  return near.slice(0, cap ? 2 : 1).map((x) => x.part);
}

// what words[j] (with its neighbours: "Z 1" is spoken as two words) points at in the figures on the board
export function figureTargets(svgs, words, j) {
  const w = spokenTok(words[j] || ''), prev = spokenTok(words[j - 1] || ''), next = spokenTok(words[j + 1] || '');
  const out = [];
  if (!w || SKIP.has(w)) return out;
  const kindWord = /^capacitors?$/.test(w) ? 'capacitor' : /^inductors?$/.test(w) ? 'inductor' : /^resistors?$/.test(w) ? 'resistor' : /^sources?$/.test(w) ? 'source' : null;
  for (const svg of svgs) {
    const { labels, parts } = indexOf(svg);
    if (kindWord === 'source') { out.push({ svg, parts: parts.filter((p) => p.kind === 'source') }); continue; }
    for (const l of labels) {
      const said = (t) => (kindWord ? kindOf(t) === kindWord : t === prev + w || t === w + next || (t === w && (w.length > 1 || !/\d/.test(next))));
      const runs = l.runs.filter((r) => said(r.tok));
      if (!runs.length) continue;
      // a one-name label (Z1, −j20 Ω) belongs to a drawn part; a formula label only lights the term
      const named = l.runs.filter((r) => !UNIT.test(r.tok)).length === 1; // "−j20 Ω" is one name and its unit
      out.push({ svg, label: l, runs: named ? null : runs, parts: named ? partsNear(svg, l, kindWord) : [] });
    }
  }
  return out;
}

// light the targets up; returns a function that puts them out
export function lightFigure(targets) {
  const undo = [];
  for (const t of targets) {
    if (t.label && !t.runs) { t.label.el.classList.add('fig-lit'); undo.push(() => t.label.el.classList.remove('fig-lit')); }
    for (const r of t.runs || []) {
      // the term inside a formula label: a glowing marker behind its characters
      const el = t.label.el;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = r.start; i < r.end && i < el.getNumberOfChars(); i++) {
        try { const b = el.getExtentOfChar(i); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); } catch { /* not laid out */ }
      }
      if (x0 === Infinity) continue;
      const m = document.createElementNS(SVG, 'rect');
      Object.entries({ x: x0 - 2, y: y0, width: x1 - x0 + 4, height: y1 - y0, rx: 3, class: 'fig-mark' }).forEach(([k, v]) => m.setAttribute(k, v));
      const tr = el.getAttribute('transform'); if (tr) m.setAttribute('transform', tr);
      el.before(m);
      undo.push(() => { m.style.opacity = 0; setTimeout(() => m.remove(), 300); });
    }
    for (const part of t.parts || []) {
      const hl = part.el ? part.el.cloneNode(false) : document.createElementNS(SVG, 'path');
      if (!part.el) { hl.setAttribute('d', part.d); const tr = part.src.getAttribute('transform'); if (tr) hl.setAttribute('transform', tr); }
      hl.setAttribute('class', 'fig-hl');
      (part.el || part.src).after(hl);
      undo.push(() => { hl.style.opacity = 0; setTimeout(() => hl.remove(), 300); });
    }
  }
  return () => undo.forEach((f) => f());
}
