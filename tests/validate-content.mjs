// Content validator: renders every formula with KaTeX, compiles every widget expression,
// runs every MATLAB snippet and verifies every answer key.
//
//   node tests/validate-content.mjs            # all modules
//   node tests/validate-content.mjs 07-ftc ftc # only modules whose id matches

import katex from '../vendor/katex/katex.mjs';
import { MODULES, PARTS, COURSES } from '../js/content/index.js';
import { REFERENCE } from '../js/content/reference.js';
import CUES from '../js/content/cues.js';
import { WIDGET_NAMES, PE_FIGURES } from '../js/widgets.js';
import { compile } from '../js/matlab/compile.js';
import { Matlab } from '../js/matlab/interp.js';
import { runMatlabChecks } from '../js/matlab/checks.js';
import { checkPart, checkText } from '../js/check.js';
import { parse } from '../js/matlab/parser.js';
import { TAG_MACROS, KATEX_TRUST, KINDS, TAG_ID, tagIds, tagParents, resolveSteps, plan } from '../js/derive-core.js';
import { resolveCues, parseTarget } from '../js/lecture-core.js';

// expression-valued widget config keys and the variables they use
const EXPR_KEYS = {
  f: ['x'], F: ['x'], df: ['x'], d2f: ['x'], g: ['x'], u: ['x'], fu: ['u'], exact: ['x'], integralTest: ['x'],
  term: ['n'], coef: ['k'], force: ['t'], solution: ['x', 'C'],
};

const LOST_BACKSLASH = /(^|[^\\a-zA-Z])(d?frac|sqrt|infty|cdot|mathrm|mathbb|lim|sum|int|left|right|alpha|beta|gamma|theta|varepsilon|epsilon|omega|sin|cos|tan|exp|ln|quad|text|approx|times|pm|Big|begin|end)(?![a-zA-Z])/;

function texErrors(src, where, issues) {
  const lost = LOST_BACKSLASH.exec(String(src).replace(/\\(text|mathrm|operatorname|textrm|mathit)\{[^}]*\}/g, ' '));
  if (lost) issues.push(`${where}: "${lost[2]}" without a backslash in "${src.slice(0, 80)}" — a non-raw JS string ate the backslash? Use String.raw.`);
  try { katex.renderToString(src, { throwOnError: true, strict: 'ignore', displayMode: true }); } catch (e) {
    issues.push(`${where}: LaTeX error in "${src.slice(0, 80)}": ${e.message.replace(/^KaTeX parse error: /, '')}`);
  }
}

function mathIn(html, where, issues) {
  if (html === undefined || html === null) return;
  const s = String(html);
  if (s.includes('${')) issues.push(`${where}: contains "\${" — template literal interpolation leaked into content?`);
  let rest = s;
  rest = rest.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { texErrors(m, where, issues); return ' '; });
  rest = rest.replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => { texErrors(m, where, issues); return ' '; });
  rest = rest.replace(/\$([^$]+?)\$/g, (_, m) => { texErrors(m, where, issues); return ' '; });
  if (rest.includes('$')) issues.push(`${where}: unbalanced "$" in text`);
}

function checkExprString(expr, params, where, issues, samples) {
  if (typeof expr !== 'string') return;
  let fn;
  try { fn = compile(expr, params); } catch (e) { issues.push(`${where}: expression "${expr}" does not parse: ${e.message}`); return; }
  const pts = samples || [0.3, 0.7, 1.3, 2.1, -0.6];
  let finite = 0;
  for (const x of pts) {
    try { const v = fn(...params.map((p, i) => (i === 0 ? x : 1))); if (Number.isFinite(v)) finite++; } catch { /* ignore */ }
  }
  if (!finite) issues.push(`${where}: expression "${expr}" is not finite at any test point (check syntax / variable names ${params.join(',')})`);
}

function checkWidget(b, where, issues) {
  if (!WIDGET_NAMES.includes(b.name)) { issues.push(`${where}: unknown widget "${b.name}"`); return; }
  const cfg = b.config || {};
  if (b.name === 'pefig' && !(cfg.fig in PE_FIGURES)) issues.push(`${where}: unknown pefig "${cfg.fig}" (one of ${Object.keys(PE_FIGURES).join(', ')})`);
  if (b.name === 'pefig') mathIn(cfg.caption, where, issues);
  if (b.name === 'converter' && cfg.topology && !['buck', 'boost'].includes(cfg.topology)) issues.push(`${where}: converter topology must be buck or boost`);
  const params = Object.keys(cfg.params || {});
  for (const [k, vars] of Object.entries(EXPR_KEYS)) {
    if (k in cfg && typeof cfg[k] === 'string') {
      let v = vars;
      if (b.name === 'ode' && k === 'exact') v = ['t'];
      if (b.name === 'parts') continue;
      if (k === 'F' && ['ode', 'slopefield', 'euler'].includes(b.name)) continue;
      checkExprString(cfg[k], [...v, ...params], `${where} widget ${b.name}.${k}`, issues);
    }
  }
  if (b.name === 'sequence' && typeof cfg.a === 'string') checkExprString(cfg.a, ['n'], `${where} widget sequence.a`, issues, [1, 2, 5, 10]);
  if (b.name === 'sequence' && cfg.recursive) checkExprString(cfg.recursive.next, ['a', 'n'], `${where} widget sequence.next`, issues, [1, 2]);
  if (b.name === 'parts') { checkExprString(cfg.u, ['t'], `${where} widget parts.u`, issues); checkExprString(cfg.v, ['t'], `${where} widget parts.v`, issues); }
  if (b.name === 'slopefield' || b.name === 'euler') checkExprString(cfg.F, ['x', 'y', ...params], `${where} widget ${b.name}.F`, issues);
  if (b.name === 'ode') {
    if (cfg.F) checkExprString(cfg.F, ['t', 'y', ...params], `${where} widget ode.F`, issues);
    if (cfg.F2) checkExprString(cfg.F2, ['t', 'y', 'v', ...params], `${where} widget ode.F2`, issues);
  }
  if (b.name === 'plot') {
    (cfg.functions || []).forEach((f, i) => { checkExprString(f.expr, ['x', ...params], `${where} widget plot.functions[${i}]`, issues); mathIn(f.label, `${where} label`, issues); });
    if (cfg.shade) checkExprString(cfg.shade.expr, ['x', ...params], `${where} widget plot.shade`, issues);
    if (cfg.slopeField) checkExprString(cfg.slopeField, ['x', 'y', ...params], `${where} widget plot.slopeField`, issues);
    if (cfg.animate && !params.includes(cfg.animate.param)) issues.push(`${where}: animate.param "${cfg.animate.param}" is not a param`);
  }
  if (b.name === 'partialFractions') (cfg.terms || []).forEach((t, i) => checkExprString(t.expr, ['x'], `${where} widget terms[${i}]`, issues));
  if (b.name === 'phasor') (cfg.phasors || []).forEach((p, i) => { if (typeof p.amp !== 'number' || typeof p.phase !== 'number') issues.push(`${where}: phasor[${i}] needs numeric amp and phase`); });
  for (const key of ['caption', 'readout', 'title']) if (typeof cfg[key] === 'string' && key !== 'readout') mathIn(cfg[key], `${where} widget ${key}`, issues);
}

function runCode(code, where, issues, interp) {
  const m = interp || new Matlab();
  const r = m.run(code, { keepFigures: false });
  r.outputs.filter((o) => o.type === 'error').forEach((o) => issues.push(`${where}: MATLAB error${o.line ? ` (line ${o.line})` : ''}: ${o.text}`));
  return r;
}

function checkLiveBlocks(blocks, where, issues) {
  const m = new Matlab();
  for (const b of blocks) {
    if (b.type === 'code' && /\bfunction\b/.test(b.content)) {
      try { Object.assign(m.functions, parse(b.content).functions); } catch { /* reported when run */ }
    }
  }
  blocks.forEach((b, i) => {
    const w = `${where} livescript[${i}]`;
    if (b.type === 'equation') texErrors(b.content, w, issues);
    else if (b.type === 'text') mathIn(b.content, w, issues);
    else if (b.type === 'code' && !b.expectError) runCode(b.content, w, issues, m);
  });
}

function deriveTex(src, where, issues) {
  // tag ids (e.g. "sin-1") are names, not LaTeX commands: drop them before the lost-backslash check
  const lost = LOST_BACKSLASH.exec(String(src).replace(/\\T\{[^}]*\}/g, '\\T{}').replace(/\\(text|mathrm|operatorname|textrm|mathit)\{[^}]*\}/g, ' '));
  if (lost) issues.push(`${where}: "${lost[2]}" without a backslash in "${String(src).slice(0, 80)}" — use String.raw.`);
  try { katex.renderToString(String(src), { throwOnError: true, strict: 'ignore', displayMode: true, trust: KATEX_TRUST, macros: { ...TAG_MACROS } }); } catch (e) {
    issues.push(`${where}: LaTeX error in "${String(src).slice(0, 80)}": ${e.message.replace(/^KaTeX parse error: /, '')}`);
  }
}

function validateDerive(b, next, w, issues) {
  mathIn(b.title, w, issues);
  if (b.given) deriveTex(b.given, `${w} given`, issues);
  let steps;
  try { steps = resolveSteps(b); } catch (e) { issues.push(`${w}: ${e.message}`); return; }
  if (!steps.length) issues.push(`${w}: derive block has no steps`);
  steps.forEach((st, i) => {
    const sw = `${w} step ${i + 1}`;
    if (!KINDS.includes(st.kind)) issues.push(`${sw}: unknown step kind "${st.kind}"`);
    mathIn(st.label, sw, issues); mathIn(st.why, sw, issues);
    deriveTex(st.from, `${sw} from`, issues); deriveTex(st.to, `${sw} to`, issues);
    const ids = { from: tagIds(st.from), to: tagIds(st.to) };
    for (const [line, list] of Object.entries(ids)) {
      const dup = list.find((id, j) => list.indexOf(id) !== j);
      if (dup) issues.push(`${sw}: duplicate tag "${dup}" in ${line} line`);
      const bad = list.find((id) => !TAG_ID.test(id));
      if (bad) issues.push(`${sw}: tag id "${bad}" should look like prefix-n`);
    }
    for (const k of Object.keys(st.arrows || {})) {
      if (!ids.from.includes(k)) issues.push(`${w}: arrows key "${k}" not in step ${i + 1} from line`);
      else if (![].concat((st.map || {})[k] ?? k).some((t) => ids.to.includes(t))) issues.push(`${w}: arrows key "${k}" has no destination in step ${i + 1} (no arrow would be drawn)`);
    }
    for (const [k, ts] of Object.entries(st.map || {})) {
      if (!ids.from.includes(k)) issues.push(`${sw}: map key "${k}" not in from line`);
      for (const t of [].concat(ts)) if (!ids.to.includes(t)) issues.push(`${sw}: map target "${t}" not in to line`);
    }
  });
  if (b.symbolic && !(next && next.type === 'derive' && next.given)) issues.push(`${w}: symbolic derivation needs a numbers companion (a derive block with "given") right after it`);
}

export function validateBlocks(blocks, where, issues) {
  (blocks || []).forEach((b, i) => {
    const w = `${where} block[${i}](${b.type})`;
    switch (b.type) {
      case 'text': mathIn(b.html, w, issues); break;
      case 'md': mathIn(b.md, w, issues); break;
      case 'callout': mathIn(b.html, w, issues); mathIn(b.title, w, issues); break;
      case 'widget': checkWidget(b, w, issues); break;
      case 'table': (b.head || []).forEach((c) => mathIn(c, w, issues)); (b.rows || []).flat().forEach((c) => mathIn(c, w, issues)); break;
      case 'steps':
        mathIn(b.title, w, issues); mathIn(b.problem, w, issues);
        checkStepList(b.steps, w, issues, 3);
        break;
      case 'refresher':
        mathIn(b.title, w, issues); mathIn(b.html, w, issues);
        if (b.steps) checkStepList(b.steps, w, issues, 1);
        break;
      case 'guided': {
        mathIn(b.title, w, issues); mathIn(b.problem, w, issues); mathIn(b.finale, w, issues);
        if (!b.problem) issues.push(`${w}: guided exercise needs a problem`);
        const st = b.steps || [];
        if (st.length < 3) issues.push(`${w}: guided exercise needs at least 3 small steps`);
        if (st.filter((x) => x.ask).length < 2) issues.push(`${w}: guided exercise needs at least 2 steps where the student answers (ask)`);
        st.forEach((x, k) => {
          const sw = `${w} step[${k}]`;
          if (!x.prompt) issues.push(`${sw}: missing prompt`);
          mathIn(x.prompt, sw, issues); mathIn(x.show, sw, issues); mathIn(x.why, sw, issues); mathIn(x.hint, sw, issues); mathIn(x.reveal, sw, issues);
          if (x.ask) {
            validatePart({ ...x.ask, prompt: '' }, sw, issues, { lenient: true });
            if (!x.reveal) issues.push(`${sw}: an ask step needs "reveal" (the worked line shown after answering)`);
            if (!x.hint) issues.push(`${sw}: an ask step needs a hint`);
          }
        });
        break;
      }
      case 'quiz':
        mathIn(b.question, w, issues); (b.choices || []).forEach((c) => mathIn(c, w, issues)); mathIn(b.explain, w, issues);
        if (!Array.isArray(b.choices) || b.choices.length < 2) issues.push(`${w}: quiz needs at least 2 choices`);
        for (const a of [].concat(b.answer)) if (!(Number.isInteger(a) && a >= 0 && a < (b.choices || []).length)) issues.push(`${w}: quiz answer index ${a} out of range`);
        break;
      case 'latex':
        mathIn(b.prompt, w, issues); texErrors(b.target, w, issues); (b.accept || []).forEach((t) => texErrors(t, w, issues));
        break;
      case 'code': if (!b.expectError) runCode(b.code, w, issues); mathIn(b.caption, w, issues); break;
      case 'matlab': {
        mathIn(b.prompt, w, issues);
        if (!b.solution) { issues.push(`${w}: matlab exercise has no solution`); break; }
        if (/\.\.\.\s*;?\s*($|%)/m.test(b.starter || '')) issues.push(`${w}: starter uses "..." as a placeholder, but "..." is MATLAB line continuation — use e.g. "f = @(x) 0;  % replace 0 by the formula"`);
        const { problems } = runMatlabChecks(b.solution, b.checks || []);
        problems.forEach((p) => issues.push(`${w}: model solution fails its own check: ${p}`));
        break;
      }
      case 'livescript': checkLiveBlocks(b.blocks || [], w, issues); break;
      case 'answer': validatePart(b.part, w, issues); break;
      case 'derive': validateDerive(b, blocks[i + 1], w, issues); break;
      case 'board':
        if (!b.tex && !b.html) issues.push(`${w}: board needs tex or html`);
        if (b.tex) texErrors(b.tex, w, issues);
        mathIn(b.html, w, issues); mathIn(b.title, w, issues);
        break;
      case 'figure':
        if (!/^\s*<svg[\s>]/.test(b.svg || '')) issues.push(`${w}: figure needs an <svg> element`);
        mathIn(b.caption, w, issues);
        break;
      case 'reveal':
        mathIn(b.prompt, w, issues); (b.checklist || []).forEach((c) => mathIn(c, w, issues));
        validateBlocks(b.blocks || [], `${w} reference`, issues);
        break;
      case 'blanks':
        (b.items || []).forEach((it, j) => {
          mathIn(it.html, `${w} item ${j + 1}`, issues);
          const gaps = (String(it.html).match(/\[\[\]\]/g) || []).length;
          const n = (it.answers || []).length;
          if (!gaps || gaps !== n) issues.push(`${w} item ${j + 1}: ${gaps} gaps but ${n} answers`);
          (it.answers || []).forEach((a) => {
            const spec = typeof a === 'string' ? { answers: a.split('|') } : a;
            if (!checkText(spec, typeof a === 'string' ? a.split('|')[0] : String(a.num)).ok) issues.push(`${w} item ${j + 1}: answer ${JSON.stringify(a)} does not check against itself`);
          });
        });
        break;
      case 'examquiz':
        (b.questions || []).forEach((q, j) => {
          const qw = `${w} Q${j + 1}`;
          mathIn(q.q, qw, issues); (q.choices || []).forEach((c) => mathIn(c, qw, issues)); mathIn(q.explain, qw, issues);
          if (!Array.isArray(q.choices) || q.choices.length < 2) issues.push(`${qw}: needs at least 2 choices`);
          if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < (q.choices || []).length)) issues.push(`${qw}: answer index ${q.answer} out of range`);
        });
        break;
      default: issues.push(`${w}: unknown block type`);
    }
  });
}

function checkStepList(steps, w, issues, min) {
  if (!Array.isArray(steps) || steps.length < min) { issues.push(`${w}: needs at least ${min} steps`); return; }
  // block form (e.g. a walkthrough written as text + derive): validate as blocks and require a derivation
  if (steps[0] && steps[0].type) {
    validateBlocks(steps, w, issues);
    if (!steps.some((b) => b.type === 'derive')) issues.push(`${w}: a walkthrough written as blocks needs a derive block`);
    return;
  }
  steps.forEach((st, k) => {
    if (typeof st === 'string' || !st.do || !st.why) issues.push(`${w} step[${k}]: every worked step must be { do, why } — the line of maths and the reason in plain words`);
    if (typeof st === 'string') mathIn(st, w, issues); else { mathIn(st.do, w, issues); mathIn(st.why, w, issues); }
  });
}

function validatePart(p, w, issues, { lenient = false } = {}) {
  if (!lenient) {
    (p.hints || []).forEach((x) => mathIn(x, w, issues));
    if (p.kind !== 'writeup' && (!p.hints || p.hints.length < 2)) issues.push(`${w}: needs a hint ladder "hints" with at least 2 levels (nudge, then method/first step)`);
    if ((p.kind === 'numeric' || p.kind === 'expression') && !p.walkthrough) issues.push(`${w}: needs a step-by-step "walkthrough"`);
    if (p.walkthrough) checkStepList(p.walkthrough, `${w} walkthrough`, issues, p.walkthrough[0]?.type ? 1 : 3);
  }
  mathIn(p.prompt, w, issues); mathIn(p.hint, w, issues); mathIn(p.feedback, w, issues);
  if (Array.isArray(p.solution)) validateBlocks(p.solution, `${w} solution`, issues); else mathIn(p.solution, w, issues);
  (p.choices || []).forEach((c) => mathIn(c, w, issues));
  if (p.kind === 'numeric') {
    const r = checkPart(p, typeof p.answer === 'number' ? String(p.answer) : String(p.answer));
    if (!r.ok) issues.push(`${w}: numeric answer key "${p.answer}" does not check against itself (${r.error || 'mismatch'})`);
  } else if (p.kind === 'expression') {
    const r = checkPart(p, String(p.answer));
    if (!r.ok) issues.push(`${w}: expression answer key "${p.answer}" does not check against itself (${r.error || 'mismatch'})`);
    if (p.alt) for (const alt of [].concat(p.alt)) { const r2 = checkPart(p, alt); if (!r2.ok) issues.push(`${w}: alternative form "${alt}" is not accepted (${r2.error || 'mismatch'})`); }
  } else if (p.kind === 'choice') {
    if (!(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < (p.choices || []).length)) issues.push(`${w}: choice answer index invalid`);
  } else if (p.kind !== 'writeup') issues.push(`${w}: unknown part kind "${p.kind}"`);
}

function findLesson(ref, m) {
  const [modId, id] = ref.includes('/') ? ref.split('/') : [m.id, ref];
  const mod = MODULES.find((x) => x.id === modId);
  return mod && [...(mod.lessons || []), ...(mod.matlab || [])].find((l) => l.id === id);
}

const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Lecture beats (CONTENT.md "Lectures"): spoken lines, what lands on the board, derive steps, slider moves.
// the glyphs a formula shows, run together (what the lecture's `mark` is matched against)
const DE = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&nbsp;': '' };
function glyphText(tex) {
  try {
    const html = katex.renderToString(String(tex), { throwOnError: false, strict: 'ignore', displayMode: true, trust: KATEX_TRUST, macros: { ...TAG_MACROS } });
    return html.slice(html.indexOf('katex-html')).replace(/<[^>]+>/g, '').replace(/&[#\w]+;/g, (e) => DE[e] ?? '').replace(/[\s​]/g, '');
  } catch { return ''; }
}
const htmlText = (html) => String(html || '').split(/(\$[^$]+\$)/).map((p) => (p.startsWith('$') ? glyphText(p.slice(1, -1)) : plain(p).replace(/\s/g, ''))).join('');
function boardText(b) {
  if (!b) return '';
  if (b.type === 'board') return glyphText(b.tex || '') + htmlText(b.title) + htmlText(b.html);
  if (b.type === 'derive') return [b.given, ...resolveSteps(b).flatMap((st) => [st.from, st.to])].filter(Boolean).map(glyphText).join('') + htmlText(b.title);
  return '';
}
const STAGE_PROSE = new Set(['callout', 'text', 'refresher']);
const EXERCISES = new Set(['guided', 'quiz', 'blanks', 'reveal', 'examquiz', 'answer']);

// strict (the video-lecture standard, EE course): prose blocks never go on the board, and every
// beat puts something new in front of the student, except the debrief right after an exercise
export function validateLecture(l, where, issues, strict = false) {
  const blocks = l.blocks || [];
  const shown = new Set();
  let steps = null, stepAt = -1, widget = null, scene = '', prevExercise = false;
  l.lecture.forEach((beat, i) => {
    const w = `${where} lecture[${i}]`;
    if (typeof beat.say !== 'string' || !beat.say.trim()) issues.push(`${w}: needs "say" (the spoken line)`);
    else if (/[$\\{}]/.test(beat.say)) issues.push(`${w}: "say" is spoken aloud — write maths in words, no $, \\, { or }: "${beat.say.slice(0, 60)}"`);
    if (/\b(imagine|picture (a|an|this|it|the))\b/i.test(beat.say || '')) issues.push(`${w}: "say" asks the student to picture something — show it on the board (and animate motion) instead: "${beat.say.slice(0, 60)}"`);
    { // the voice must name the Greek letter the board shows (φ is "phi", not "theta")
      const shownHere = typeof beat.show === 'object' ? JSON.stringify(beat.show) : '';
      const has = (g) => new RegExp(`\\\\(var)?${g}(?![a-z])`).test(shownHere) || (g === 'phi' && /[φϕ]/.test(shownHere)) || (g === 'theta' && /θ/.test(shownHere));
      const VARS = ['alpha', 'beta', 'gamma', 'theta', 'lambda', 'tau', 'phi', 'psi'];
      const said = VARS.filter((g) => new RegExp(`\\b${g}\\b`, 'i').test(beat.say || ''));
      if (shownHere && VARS.some(has)) for (const g of said) if (!has(g)) issues.push(`${w}: "say" names ${g}, but the board shows ${VARS.filter(has).join(', ')}`);
    }
    let b = null;
    if (typeof beat.show === 'number') {
      b = blocks[beat.show];
      if (!b) issues.push(`${w}: show ${beat.show} is not a block index of this lesson`);
      else shown.add(beat.show);
    } else if (beat.show !== undefined) {
      b = beat.show;
      validateBlocks([b], `${w} show`, issues);
      if (['board', 'text'].includes(b.type) && plain(b.html).length > 200) issues.push(`${w}: board text is ${plain(b.html).length} characters — keep the board short (≤ 200), say the rest`);
    }
    if (beat.clear) scene = '';
    scene += boardText(b);
    if (beat.write !== undefined) {
      const wr = typeof beat.write === 'string' ? { tex: beat.write } : beat.write;
      if (!wr || typeof wr !== 'object' || !(wr.tex || wr.html)) issues.push(`${w}: write is a formula (string) or { tex, html }`);
      else {
        if (wr.tex) mathIn(`$$${wr.tex}$$`, `${w} write`, issues);
        if (plain(wr.html).length > 200) issues.push(`${w}: write text is ${plain(wr.html).length} characters — keep the board short (≤ 200)`);
        scene += boardText({ type: 'board', ...wr });
      }
    }
    for (const m of [].concat(beat.mark ?? [])) {
      if (typeof m !== 'string' || !m.trim()) issues.push(`${w}: mark is the text of something on the board (or a list of them)`);
      else if (!scene.includes(m.replace(/\s/g, ''))) issues.push(`${w}: mark "${m}" is not on the board of this section (glyphs run together, e.g. "Vm" for V_m)`);
    }
    if (beat.mark !== undefined && beat.step !== undefined) issues.push(`${w}: mark cannot go with step (the derivation circles its own moving terms)`);
    if (strict) {
      if (b && STAGE_PROSE.has(b.type)) issues.push(`${w}: a ${b.type} is prose — on the lecture board put the key formula or two or three words on a board (show/write) and say the rest`);
      const acts = b || beat.step !== undefined || beat.set || beat.write !== undefined || beat.mark !== undefined;
      if (!acts && !prevExercise) issues.push(`${w}: nothing changes on the board while this line is spoken — write the number or formula it talks about (write), circle what it points at (mark), or show something`);
    }
    prevExercise = !!(b && EXERCISES.has(b.type));
    if (b && (b.type === 'derive' || b.type === 'steps')) { steps = b; stepAt = -1; }
    if (b && b.type === 'widget') widget = b;
    for (const m of Object.values(beat.moves || {})) if (typeof m !== 'string' || !m.trim() || /[$\\{}]/.test(m)) issues.push(`${w}: moves lines are spoken aloud — plain words, no $, \\, { or }: "${String(m).slice(0, 60)}"`);
    if (beat.moves && beat.step === undefined) issues.push(`${w}: moves needs a step (it narrates that derive step's moving terms)`);
    const before = stepAt;
    if (beat.step !== undefined) {
      const n = steps ? (steps.type === 'derive' ? resolveSteps(steps).length : steps.steps.length) : 0;
      if (!steps) issues.push(`${w}: step without a derive/steps block on the board`);
      else if (!Number.isInteger(beat.step) || beat.step < 0 || beat.step >= n) issues.push(`${w}: step ${beat.step} out of range (0..${n - 1})`);
      else if (beat.step < stepAt) issues.push(`${w}: step ${beat.step} goes back (was ${stepAt})`);
      else stepAt = beat.step;
    }
    // every step this beat animates: its arrowed terms must be narrated in moves, and moves may only name moving terms
    if (steps?.type === 'derive' && beat.step !== undefined && Number.isInteger(beat.step)) {
      const all = resolveSteps(steps);
      const first = typeof beat.show === 'number' || (beat.show && typeof beat.show === 'object') ? 0 : Math.max(before + 1, 1); // a freshly shown derive plays step 0 too
      const moving = new Set(), arrowed = new Set();
      for (let k = first; k <= beat.step && k < all.length; k++) {
        const st = all[k];
        if (st.from === st.to) continue;
        const ids = plan(tagIds(st.from), tagIds(st.to), st.map || {}, tagParents(st.from)).moves.map((mv) => mv.id);
        ids.forEach((id) => moving.add(id));
        Object.keys(st.arrows || {}).filter((id) => ids.includes(id)).forEach((id) => arrowed.add(id));
      }
      for (const id of arrowed) if (!beat.moves?.[id]) issues.push(`${w}: the term "${id}" moves along an arrow in this step — add moves: { '${id}': 'what happens to it, in words' }`);
      for (const id of Object.keys(beat.moves || {})) if (!moving.has(id)) issues.push(`${w}: moves names "${id}", which does not move in the step(s) this beat plays`);
    }
    if (beat.set) {
      const SPRING = { m: { min: 0.1, max: 10 }, c: { min: 0, max: 10 }, k: { min: 0.1, max: 20 } }; // the spring widget's sliders
      const params = widget?.name === 'plot' ? widget.config?.params || {} : widget?.name === 'spring' ? SPRING : null;
      if (!params) issues.push(`${w}: set without a plot or spring widget on the board`);
      else for (const [k, v] of Object.entries(beat.set)) {
        if (!params[k]) issues.push(`${w}: set "${k}" is not a slider of the widget`);
        else if (!(v >= params[k].min && v <= params[k].max)) issues.push(`${w}: set ${k} = ${v} is outside the slider range ${params[k].min}..${params[k].max}`);
      }
    }
  });
  blocks.forEach((b, k) => {
    if ((b.type === 'guided' || b.type === 'quiz') && !shown.has(k)) issues.push(`${where} lecture: the lesson's ${b.type} (block ${k}) never appears — every exercise must be in the lecture`);
  });
}

// what is on the board (glyphs run together) and which figure labels, while each line of a lecture is spoken
const FIG_KINDS = new Set(['source', 'capacitor', 'inductor', 'resistor']);
const figNorm = (s) => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/[\s_{}°'’]/g, '');
const symNorm = (s) => String(s).replace(/[^\p{L}\p{N}′″]/gu, '');
// every formula and word in any other block (guided, steps, table, widget…)
const anyText = (b) => (typeof b === 'string' ? (b.includes('$') || /<\w/.test(b) ? htmlText(b) : /[\\^_]/.test(b) ? glyphText(b) : b) : b && typeof b === 'object' ? Object.values(b).map(anyText).join('') : '');
function scenesOf(l) {
  const out = new Map();
  let text = '', figs = '', unknownFigs = false;
  for (const beat of l.lecture) {
    const b = typeof beat.show === 'number' ? (l.blocks || [])[beat.show] : beat.show;
    if (beat.clear) { text = ''; figs = ''; unknownFigs = false; }
    text += b && !['board', 'derive'].includes(b.type) ? anyText(b) : boardText(b);
    if (b?.type === 'figure') figs += figNorm(String(b.svg).replace(/<[^>]*>/g, ' ').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&'));
    if (b && (b.type === 'widget' || (b.type === 'figure' && !b.svg))) unknownFigs = true;
    if (beat.write !== undefined) text += boardText({ type: 'board', ...(typeof beat.write === 'string' ? { tex: beat.write } : beat.write) });
    for (const line of [beat.say, ...Object.values(beat.moves || {})]) out.set(line, { text: symNorm(text), figs, unknownFigs });
  }
  return out;
}

// pre-scripted lecture highlights (js/content/cues.js): every scripted line is a line of that lecture, and
// every cue's phrase is in it, in order, and every target is on the board (roughly: its glyphs are in the section so far)
export function validateCues(cues, modules) {
  const issues = [];
  const lessons = new Map();
  for (const m of modules) for (const l of m.lessons || []) if (l.lecture) lessons.set(`${m.id}/${l.id}`, l);
  for (const [key, lines] of Object.entries(cues)) {
    const l = lessons.get(key);
    if (!l) { issues.push(`cues: "${key}" is not a lesson with a lecture`); continue; }
    const spoken = new Set(l.lecture.flatMap((b) => [b.say, ...Object.values(b.moves || {})]));
    const scenes = scenesOf(l);
    for (const [text, list] of Object.entries(lines)) {
      if (!spoken.has(text)) { issues.push(`cues ${key}: not a line of this lecture: "${text.slice(0, 70)}"`); continue; }
      if (!Array.isArray(list)) { issues.push(`cues ${key}: cues of "${text.slice(0, 40)}" must be a list of [phrase, target]`); continue; }
      resolveCues(text, list).forEach((c, k) => {
        if (c.at < 0) issues.push(`cues ${key}: phrase "${list[k][0]}" is not in the line (in order): "${text.slice(0, 70)}"`);
        if (!c.targets.length || c.targets.some((t) => typeof t !== 'string' || !t.trim())) issues.push(`cues ${key}: cue "${list[k][0]}" needs a target`);
        for (const t of c.targets) if (typeof t === 'string' && t.startsWith('@') && !/^@(write|done)(:\d+)?$|^@draw$/.test(t)) issues.push(`cues ${key}: unknown timing cue "${t}" (use @write, @write:2, @done, @done:2, @draw)`);
        const sc = scenes.get(text);
        for (const t of c.targets) if (sc && typeof t === 'string' && !t.startsWith('@')) {
          const p = parseTarget(t);
          if (p.fig) { if (!sc.unknownFigs && !FIG_KINDS.has(p.label) && !sc.figs.includes(figNorm(p.label))) issues.push(`cues ${key}: "${t}" is not a label of a figure on the board at "${text.slice(0, 50)}"`); }
          else if (!sc.unknownFigs && !p.names.every((n) => sc.text.includes(symNorm(n)))) issues.push(`cues ${key}: "${t}" is not on the board at "${text.slice(0, 50)}" (glyphs run together, e.g. "Vs" for V_s)`);
        }
      });
    }
  }
  return issues;
}

export function validateModule(m) {
  const issues = [];
  const w = `[${m.id}]`;
  for (const f of ['id', 'number', 'part', 'title', 'summary']) if (m[f] === undefined) issues.push(`${w}: missing field ${f}`);
  if (!PARTS.some((p) => p.id === m.part && p.course === m.course)) issues.push(`${w}: part "${m.part}" not defined for course ${m.course}`);
  mathIn(m.intro, `${w} intro`, issues);
  const seen = new Set();
  for (const [kind, list] of [['learn', m.lessons], ['matlab', m.matlab]]) {
    for (const l of list || []) {
      if (seen.has(kind + l.id)) issues.push(`${w}: duplicate ${kind} id ${l.id}`);
      seen.add(kind + l.id);
      if (!/^[a-z0-9-]+$/.test(l.id)) issues.push(`${w}: id "${l.id}" should be lowercase-kebab`);
      validateBlocks(l.blocks, `${w} ${kind}/${l.id}`, issues);
      const strict = ['ee', 'pe'].includes(m.course); // the video-lecture standard: every Learn lesson is a lecture
      if (l.lecture) validateLecture(l, `${w} ${kind}/${l.id}`, issues, strict);
      else if (strict && kind === 'learn') issues.push(`${w} learn/${l.id}: needs a lecture (every lesson of this course is a hand-drawn lecture)`);
    }
  }
  for (const a of m.assignments || []) {
    const aw = `${w} assign/${a.id}`;
    if (seen.has('a' + a.id)) issues.push(`${w}: duplicate assignment id ${a.id}`);
    seen.add('a' + a.id);
    mathIn(a.statement, aw, issues);
    if (a.blocks) validateBlocks(a.blocks, aw, issues);
    (a.parts || []).forEach((p, i) => validatePart(p, `${aw} part[${i}]`, issues));
    if (a.solution) checkLiveBlocks(a.solution, `${aw} solution`, issues);
    if (a.writeupTemplate) checkLiveBlocks(a.writeupTemplate.filter((b) => b.type !== 'code'), `${aw} template`, issues);
    // every problem type must have been shown worked and practised with support before
    if (!a.examples || !a.examples.length) issues.push(`${aw}: needs "examples": the lesson ids that contain a worked example and a guided exercise of this exact problem type`);
    else {
      const refs = a.examples.map((r) => findLesson(r, m));
      a.examples.forEach((r, k) => { if (!refs[k]) issues.push(`${aw}: example "${r}" is not a lesson id`); });
      const blocks = refs.filter(Boolean).flatMap((l) => l.blocks || []);
      if (!blocks.some((b) => b.type === 'steps' || b.type === 'derive')) issues.push(`${aw}: none of its example lessons contains a worked example (steps or derive block)`);
      if (!blocks.some((b) => b.type === 'guided')) issues.push(`${aw}: none of its example lessons contains a guided exercise`);
    }
    // a writeup part's model answer may live on the part itself or in the assignment's Live Script solution
    if ((a.parts || []).some((p) => p.kind === 'writeup' && !p.solution) && !a.solution) issues.push(`${aw}: a writeup part needs a model "solution"`);
  }
  const guided = [...(m.lessons || []), ...(m.matlab || [])].flatMap((l) => l.blocks || []).filter((b) => b.type === 'guided').length;
  if ((m.assignments || []).length && guided < 2) issues.push(`${w}: needs at least 2 guided exercises before its assignments`);
  return issues;
}

export function validateAll(filter = []) {
  const issues = [];
  const ids = new Set();
  for (const m of MODULES) {
    if (ids.has(m.id)) issues.push(`duplicate module id ${m.id}`);
    ids.add(m.id);
    if (!COURSES.some((c) => c.id === m.course)) issues.push(`[${m.id}] unknown course ${m.course}`);
    if (filter.length && !filter.some((f) => m.id.includes(f))) continue;
    issues.push(...validateModule(m));
  }
  if (!filter.length) validateBlocks(REFERENCE, '[reference]', issues);
  issues.push(...validateCues(filter.length ? Object.fromEntries(Object.entries(CUES).filter(([k]) => filter.some((f) => k.split('/')[0].includes(f)))) : CUES, MODULES));
  return issues;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const issues = validateAll(process.argv.slice(2));
  if (issues.length) {
    console.log(issues.join('\n'));
    console.log(`\n${issues.length} issue(s).`);
    process.exit(1);
  }
  console.log('Content OK.');
}
