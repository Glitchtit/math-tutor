// Pointing at a drawing while the voice talks about it: a spoken label ("Z 1", "I g", "V g 2") lights up
// that label in the figure and the drawn part next to it; "capacitor", "inductor", "resistor" and
// "source" light up those components. Works on any SVG figure: labels are its <text>, parts are its
// shapes, and a schematic path is split into its pieces (components, not the plain wires).

import { letterRun } from './lecture-core.js';

const SVG = 'http://www.w3.org/2000/svg';
const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', phi: 'φ', omega: 'ω', tau: 'τ', mu: 'μ', pi: 'π', lambda: 'λ', psi: 'ψ' };
const norm = (s) => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/[\s_{}°'’]/g, '').replace(/[.,;:!?)]+$/, '').replace(/^\(/, '');
const spokenTok = (w) => { const n = norm(w); return GREEK[n] || n; };
const UNIT = /^(ω|kω|v|kv|a|ka|w|kw|mw|var|kvar|va|kva|mva|hz|h|mh|f|µf|uf|s|ms|pu|%)$/;
const LABEL_WORDS = new Set(['all', 'in', 'is', 'pu', 'per', 'unit', 'not', 'no', 'has', 'become', 'becomes', 'with', 'from', 'to', 'then', 'only', 'same']);
const QUALIFIER = { wye: 'y', star: 'y', delta: 'δ' };
const GENERIC = new Set(['current', 'voltage', 'impedance', 'admittance', 'resistance', 'reactance']); // too common to point on their own // spoken qualifier → the label that marks its group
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
    // its kind from each term and from the whole label ("20 Ω" is a resistor though neither "20" nor "Ω" is)
    return { el, runs, toks, kinds: new Set([...toks, norm(el.textContent)].map(kindOf).filter(Boolean)) };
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
    if (label.kinds.size) break; // a component value (−j20 Ω) beside a bar is not the group's name
    const br = rectOf(svg, bar), cx = (lr.left + lr.right) / 2;
    if (gap(lr, br) > lr.height || cx < br.left || cx > br.right) continue;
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

// words that name a drawn quantity or part by what it is ("its reactance" → X, "transformer 1" → T1)
// (a name also covers its subscripted forms: impedance → Z, Zm, Z_Th; current → I, Ia, I_L)
const ALIAS = { generator: 'g', transformer: 't', motor: 'm', resistance: 'r', reactance: 'x', impedance: 'z', admittance: 'y', active: 'p', reactive: 'q', apparent: 's',
  current: 'i', voltage: 'v', factor: 'pf', output: 'y', reference: 'yref', error: 'e' };
const ALIAS_TOKS = new Set(Object.values(ALIAS).filter((a) => a.length > 1)); // "pf" is not a subscripted "p"
const value = (t) => { const m = /^(-?)(j?)(\d+(?:\.\d+)?)(ω|kω|kv|v|a|ka|mva|kva|w|kw|mw|pu|%)?$/.exec(t); return m ? { v: +m[3], neg: !!m[1], j: !!m[2], unit: m[4] || null } : null; };
// the unit word said after a number ("20 ohms", "20 milliseconds"): its symbol, or 'other' for a unit no label carries
const UNIT_WORD = { ohm: 'ω', ohms: 'ω', kiloohm: 'kω', kiloohms: 'kω', volt: 'v', volts: 'v', kilovolt: 'kv', kilovolts: 'kv', amp: 'a', amps: 'a', ampere: 'a', amperes: 'a', kiloamperes: 'ka',
  watt: 'w', watts: 'w', kilowatt: 'kw', kilowatts: 'kw', megawatt: 'mw', megawatts: 'mw', percent: '%', per: 'pu',
  second: 'other', seconds: 'other', milliseconds: 'other', millisecond: 'other', hertz: 'other', degrees: 'other', degree: 'other', radians: 'other', henry: 'other', henries: 'other', millihenries: 'other', microfarads: 'other', farad: 'other', joules: 'other', kilometres: 'other', kilometers: 'other', metres: 'other', volt_amperes: 'other' };

// does the label term t get named by words[j] (with its neighbours: "Z 1" is spoken as two words)?
export function spokenMatches(t, words, j, labelUnit = null) {
  if (SKIP.has(t) || LABEL_WORDS.has(t)) return false; // plain words on a label ("all in pu") are not names
  const at = (k) => spokenTok(words[j + k] || '');
  const w = at(0), prev = at(-1), next = at(1);
  // letters spoken one by one are one name, matched whole: "V a" is V_a (never a plain V), "Z 1" is Z1
  const run = letterRun(words, j);
  if (run) return t === norm(run);
  if (!w || SKIP.has(w)) return false;
  // a label spoken as two or three words: "Z 1", "3 Z f"
  if (t === prev + w || t === w + next || t === at(-2) + prev + w || t === prev + w + next || t === w + next + at(2)) return true;
  if (t === w && (w.length > 1 || !/\d/.test(next))) {
    // "a 1 amp source" is the 1 A, not the node label 1 or a 1 Ω: a said unit must be the label's unit
    const u = /^\d/.test(w) ? UNIT_WORD[next.replace(/-.*/, '')] : null;
    return !u || u === labelUnit;
  }
  const a = ALIAS[w.replace(/s$/, '')];
  if (a && (t === a || t === a + next || (t.startsWith(a) && t.length <= a.length + 2 && /^[a-z]+[a-z0-9]{0,2}$/.test(t) && ![...ALIAS_TOKS].some((x) => x !== a && x.startsWith(a) && t.startsWith(x))))) return true;
  // a value said aloud: "0.6 per unit" is the j0.60 on the diagram, "20 ohms" the 20 Ω
  const lv = value(t);
  if (lv && /^\d+(\.\d+)?$/.test(w) && (w.includes('.') || +w >= 10) && Math.abs(lv.v - +w) < 1e-9) {
    // "20 ohms" is the 20 Ω, not j20 Ω or −j20 Ω: those need "j 20" / "minus j 20" (a per-unit j0.60 is said "0.6")
    // a different unit is a different quantity: "20 milliseconds" is not the 20 Ω
    const said = UNIT_WORD[next.replace(/-.*/, '')] || (/^megavolt|^kilovolt-?amp/.test(next) ? 'other' : null);
    if (said && (said === 'other' || (lv.unit && said !== lv.unit) || (!lv.unit && said !== 'pu'))) return false;
    const saidJ = prev === 'j', saidMinus = at(saidJ ? -2 : -1) === 'minus';
    if (lv.neg !== saidMinus && !(lv.j && t.includes('.'))) return false;
    if (lv.j && !saidJ && !t.includes('.')) return false;
    return true;
  }
  return false;
}

// what words[j] points at in the figures on the board
// svgs: the figures on the board; focus: those that are the newest thing on it (what the voice is about now).
// Exact label names ("Z 1") light in every figure; a word that only classifies ("the sources", "an inductor",
// "the generator") points only into the focus figure, and an everyday word (voltage, current, impedance, …)
// only when a drawn qualifier says which ("the wye impedance").
export function figureTargets(svgs, words, j, seen = {}, focus = svgs) {
  const w = spokenTok(words[j] || ''), prev = spokenTok(words[j - 1] || ''), next = spokenTok(words[j + 1] || '');
  const out = [];
  if (!w || SKIP.has(w)) return out;
  const kindWord = /^capacit(ors?|ances?)$/.test(w) ? 'capacitor' : /^induct(ors?|ances?)$/.test(w) ? 'inductor' : /^resist(ors?|ances?)$/.test(w) ? 'resistor' : /^sources?$/.test(w) ? 'source' : null;
  const generic = GENERIC.has(w.replace(/s$/, ''));
  for (const svg of svgs) {
    const { labels, parts } = indexOf(svg);
    if ((kindWord || ALIAS[w.replace(/s$/, '')]) && !focus.includes(svg)) continue;
    const plural = /s$/.test(w) && !/ss$/.test(w);
    // "a source, an inductor … another inductor": one at a time, left to right
    const nth = (list, key = kindWord) => { if (plural || list.length < 2) return list; const k = (seen[key] = (seen[key] ?? -1) + 1); return [list[k % list.length]]; };
    const order = (list, box) => list.map((x) => ({ x, r: box(x) })).sort((a, b) => a.r.left - b.r.left || a.r.top - b.r.top).map((e) => e.x);
    if (kindWord === 'source') { out.push({ svg, parts: nth(order(parts.filter((p) => p.kind === 'source'), (p) => p.el.getBoundingClientRect())) }); continue; }
    if (kindWord) {
      for (const l of nth(order(labels.filter((l) => l.kinds.has(kindWord)), (l) => l.el.getBoundingClientRect()))) out.push({ svg, label: l, runs: null, parts: partsNear(svg, l, kindWord) });
      continue;
    }
    for (const l of labels) {
      const unit = l.runs.map((r) => r.tok).find((x) => UNIT.test(x)) || null;
      const said = (t) => spokenMatches(t, words, j, unit);
      const runs = l.runs.filter((r) => said(r.tok));
      if (!runs.length) continue;
      // a one-name label (Z1, −j20 Ω) belongs to a drawn part; a formula label only lights the term
      const named = l.runs.filter((r) => !UNIT.test(r.tok)).length === 1; // "−j20 Ω" is one name and its unit
      out.push({ svg, label: l, unit, runs: named ? null : runs, parts: named ? partsNear(svg, l, kindWord) : [] });
    }
    // a name with a qualifier that is drawn ("the wye impedance": the Y label) is the group around that label
    const alias = ALIAS[w.replace(/s$/, '')];
    const mineAll = out.filter((t) => t.svg === svg && t.label);
    const qual = alias && mineAll.length > 1 && QUALIFIER[prev] && labels.find((l) => !mineAll.some((t) => t.label === l) && l.toks.includes(QUALIFIER[prev]));
    if (qual) {
      const qr = qual.el.getBoundingClientRect(), dist = (t) => gap(qr, t.label.el.getBoundingClientRect());
      const near = Math.min(...mineAll.map(dist));
      for (let k = out.length - 1; k >= 0; k--) if (out[k].svg === svg && out[k].label && dist(out[k]) > 1.6 * near + 8) out.splice(k, 1);
    }
    else if (generic) { for (let k = out.length - 1; k >= 0; k--) if (out[k].svg === svg) out.splice(k, 1); }
    // a singular name ("the generator") is one of them at a time, left to right; plurals light all
    else if (alias && !plural) {
      const mine = out.filter((t) => t.svg === svg && t.label);
      if (mine.length > 1) {
        const keep = nth(order(mine, (t) => t.label.el.getBoundingClientRect()), `alias:${alias}`);
        for (let k = out.length - 1; k >= 0; k--) if (out[k].svg === svg && out[k].label && !keep.includes(out[k])) out.splice(k, 1);
      }
    }
    // a number said without a unit ("node 1") is the bare label 1, not the 1 Ω beside it
    if (/^\d/.test(w) && !UNIT_WORD[next.replace(/-.*/, '')] && out.some((t) => t.svg === svg && t.label && !t.unit)) for (let k = out.length - 1; k >= 0; k--) if (out[k].svg === svg && out[k].unit) out.splice(k, 1);
    // a spoken number names one thing: if a stand-alone label carries it, the same value inside another label is a coincidence
    if (/^\d/.test(w) && out.some((t) => t.svg === svg && !t.runs)) for (let k = out.length - 1; k >= 0; k--) if (out[k].svg === svg && out[k].runs) out.splice(k, 1);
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

// A pre-scripted figure target ('fig:Z1', 'fig:−j20Ω', 'fig:source#1'): the label(s) with that name in the
// figures on the board with the part drawn next to each, and the term marked inside formula labels;
// 'source' is a source circle of the newest figure. nth: only the nth match in reading order.
export function figureByLabel(svgs, label, nth = null, focus = svgs) {
  // scripted labels match exactly, spaces aside (a hand-written cue says which: I1 is not i1)
  const exact = (x) => String(x).replace(/\s+/g, '').replace(/[−–]/g, '-');
  const want = norm(label), wantExact = exact(label), out = [];
  const byPos = (a, b) => a.r.top - b.r.top || a.r.left - b.r.left;
  if (want === 'source' || want === 'sources') {
    for (const svg of focus) {
      const circles = indexOf(svg).parts.filter((p) => p.kind === 'source').map((p) => ({ p, r: p.el.getBoundingClientRect() })).sort(byPos);
      circles.forEach(({ p }) => out.push({ svg, parts: [p] }));
    }
  } else {
    for (const svg of svgs) {
      const found = [];
      for (const l of indexOf(svg).labels) {
        if (exact(l.el.textContent) === wantExact) found.push({ t: { svg, label: l, runs: null, parts: partsNear(svg, l) }, r: l.el.getBoundingClientRect() });
        else {
          const runs = l.runs.filter((x) => exact(l.el.textContent.slice(x.start, x.end)) === wantExact);
          if (runs.length && l.runs.length > 1) found.push({ t: { svg, label: l, runs, parts: [] }, r: l.el.getBoundingClientRect() });
        }
      }
      found.sort(byPos).forEach((f) => out.push(f.t));
    }
  }
  return nth ? out.slice(nth - 1, nth) : out;
}
