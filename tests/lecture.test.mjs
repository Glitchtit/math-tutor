import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { ttsId, spoken, lectureLines, readingMs, boardBlock, alignWords, estimateTimes } from '../js/lecture-core.js';

test('ttsId matches node sha256 of voice + newline + text', async () => {
  assert.equal(await ttsId('v', 'a'), createHash('sha256').update('v\na').digest('hex'));
});

test('a lone v before a full stop is spelled out (TTS reads "v." as versus), and the id follows the speech', async () => {
  assert.equal(spoken('arrives as plus v. Then V. And d v.'), 'arrives as plus vee. Then vee. And d vee.');
  assert.equal(spoken('v_C stays, 5 V/m, dv. and over. stay'), 'v_C stays, 5 V/m, dv. and over. stay');
  assert.equal(spoken('slides right by c. Now c, C. and etc. stay'), 'slides right by cee. Now c, C. and etc. stay');
  assert.equal(await ttsId('x', 'plus v.'), await ttsId('x', 'plus vee.'));
});

test('alignWords: heard words give their times, misheard and missing ones are spread between neighbours', () => {
  const heard = [['the', 1.6], ['integral', 1.9], ['of', 2.4], ['1', 2.6], ['over', 2.7], ['e', 3.0], ['minus', 3.4], ['vs', 3.7], ['plus', 4.4], ['RC', 4.8]].map(([word, start]) => ({ word, start }));
  const t = alignWords('The integral of 1 over E minus vee. plus R C', heard, 5.5);
  assert.equal(t.length, 11);
  assert.deepEqual([t[0], t[3], t[5], t[6], t[8], t[9], t[10]], [1.6, 2.6, 3.0, 3.4, 4.4, 4.8, 4.8]);
  assert.ok(t[7] > 3.4 && t[7] < 4.4, 'misheard "vee" lands between its neighbours');
  for (let i = 1; i < t.length; i++) assert.ok(t[i] >= t[i - 1], 'times never go backwards');
  const lead = alignWords('Well then the end', [{ word: 'the', start: 1 }, { word: 'end', start: 1.5 }], 2);
  assert.ok(lead[0] === 0 && lead[1] > 0 && lead[1] < 1);
  assert.deepEqual(alignWords('nothing heard', [], 2), [0, 1.13]); // by length: 9 of 16 weight units
});

test('estimateTimes spreads a line over its duration by word length', () => {
  const t = estimateTimes('a bb. ccc', 3);
  assert.equal(t[0], 0); assert.ok(t[1] > 0 && t[2] > t[1] && t[2] < 3);
});

test('lectureLines collects every say once', () => {
  const mods = [{ lessons: [{ lecture: [{ say: 'a' }, { say: 'b' }] }, { blocks: [] }] }, { lessons: [{ lecture: [{ say: 'a' }] }] }];
  assert.deepEqual(lectureLines(mods), ['a', 'b']);
});

test('readingMs: 350 ms per word, at least 2 s', () => {
  assert.equal(readingMs('one two'), 2000);
  assert.equal(readingMs('a b c d e f g h i j'), 3500);
});

test('boardBlock resolves an index or an inline block', () => {
  const lesson = { blocks: [{ type: 'x' }] };
  assert.equal(boardBlock(lesson, { show: 0 }).type, 'x');
  assert.equal(boardBlock(lesson, { show: { type: 'board', tex: 'x' } }).type, 'board');
  assert.equal(boardBlock(lesson, { say: 'hi' }), null);
});

// ---- validator rules
import { validateLecture } from './validate-content.mjs';

const lesson = () => ({
  id: 'l',
  blocks: [
    { type: 'widget', name: 'plot', config: { functions: [{ expr: 'a*x' }], params: { a: { min: 0, max: 2, value: 1 } }, xlim: [-1, 1], ylim: [-1, 1] } },
    { type: 'derive', steps: [
      { kind: 'start', label: 's', from: 'x = 1', to: 'x = 1', why: 'w' },
      { kind: 'calc', label: 'c', to: 'x = 1', why: 'w' },
    ] },
    { type: 'guided', problem: 'p', steps: [] },
    { type: 'quiz', question: 'q', choices: ['a', 'b'], answer: 0 },
  ],
  lecture: [
    { say: 'Hello.', show: { type: 'board', tex: 'x^2', html: 'a few words' } },
    { say: 'A graph.', show: 0 },
    { say: 'Make a bigger.', set: { a: 2 } },
    { say: 'Start.', show: 1, step: 0 },
    { say: 'Next.', step: 1 },
    { say: 'Your turn.', show: 2 },
    { say: 'Check.', show: 3 },
  ],
});
const issuesOf = (mut) => { const l = lesson(); mut(l); const out = []; validateLecture(l, 'L', out); return out; };

test('validateLecture: a valid lecture has no issues', () => assert.deepEqual(issuesOf(() => {}), []));
test('validateLecture: say with LaTeX', () => assert.equal(issuesOf((l) => { l.lecture[0].say = 'x is $x$'; }).length, 1));
test('validateLecture: show out of range', () => assert.equal(issuesOf((l) => { l.lecture[1].show = 9; }).length, 2)); // also: widget gone → set has no widget
test('validateLecture: step going backwards', () => assert.equal(issuesOf((l) => { l.lecture[4].step = 0; l.lecture.splice(4, 0, { say: 'x', step: 1 }); }).length, 1));
test('validateLecture: step beyond the derivation', () => assert.equal(issuesOf((l) => { l.lecture[4].step = 5; }).length, 1));
test('validateLecture: set with an unknown param', () => assert.equal(issuesOf((l) => { l.lecture[2].set = { z: 1 }; }).length, 1));
test('validateLecture: set outside the slider range', () => assert.equal(issuesOf((l) => { l.lecture[2].set = { a: 5 }; }).length, 1));
test('validateLecture: long board text', () => assert.equal(issuesOf((l) => { l.lecture[0].show.html = 'word '.repeat(60); }).length, 1));
test('validateLecture: an exercise left out', () => assert.equal(issuesOf((l) => { l.lecture.splice(5, 1); }).length, 1));
test('validateLecture: bad board tex', () => assert.equal(issuesOf((l) => { l.lecture[0].show.tex = '\\frac{'; }).length, 1));

// ---- per-term narration of derive moves
test('lectureLines includes move narration', () => {
  const mods = [{ lessons: [{ lecture: [{ say: 'a', moves: { 't-1': 'b' } }] }] }];
  assert.deepEqual(lectureLines(mods), ['a', 'b']);
});

const moving = () => {
  const l = lesson();
  l.blocks[1] = { type: 'derive', steps: [
    { kind: 'start', label: 's', from: String.raw`x + \T{t-1}{3} = 5`, to: String.raw`x + \T{t-1}{3} = 5`, why: 'w' },
    { kind: 'both', label: 'b', to: String.raw`x = 5 - \T{t-1}{3}`, arrows: { 't-1': '−3 on both sides' }, why: 'w' },
  ] };
  return l;
};
const movingIssues = (mut) => { const l = moving(); mut(l); const out = []; validateLecture(l, 'L', out); return out; };

test('validateLecture: an arrowed move without narration', () => assert.equal(movingIssues(() => {}).length, 1));
test('validateLecture: narrated arrowed move passes', () => assert.deepEqual(movingIssues((l) => { l.lecture[4].moves = { 't-1': 'The 3 crosses over and becomes minus 3.' }; }), []));
test('validateLecture: moves naming a term that does not move', () => assert.equal(movingIssues((l) => { l.lecture[4].moves = { 't-1': 'ok', 'q-9': 'nope' }; }).length, 1));
test('validateLecture: moves without a step', () => assert.equal(movingIssues((l) => { l.lecture[4].moves = { 't-1': 'ok' }; l.lecture[2].moves = { 't-1': 'x' }; }).length, 1));
test('validateLecture: moves with LaTeX', () => assert.equal(movingIssues((l) => { l.lecture[4].moves = { 't-1': '$3$ crosses' }; }).length, 1));

test('alignGlyphs: each glyph of a formula is written when the voice names it', async () => {
  const { alignGlyphs } = await import('../js/lecture-core.js');
  const words = 'The frequency f is 1 over T and omega is 2 pi f'.split(' ');
  const want = { f: ['f'], 1: ['1'], T: ['T'], omega: ['ω'], 2: ['2'], pi: ['π'] };
  const at = alignGlyphs(['f', '=', '1', 'T', ',', 'ω', '=', '2', 'π', 'f'], words.map((w) => want[w] || null));
  assert.deepEqual(at, [2, -1, 4, 6, -1, 8, -1, 10, 11, 12]);
  // a number word names its first digit; unnamed glyphs stay -1
  assert.deepEqual(alignGlyphs(['3', '1', '4', 'x'], [['314.16'], null]), [0, -1, -1, -1]);
});

// ---- hand-written board: write, mark, and the strict video-lecture standard (EE)
const strictIssues = (mut) => { const l = lesson(); mut(l); const out = []; validateLecture(l, 'L', out, true); return out; };
test('validateLecture: write adds a line, mark must find its glyphs on the board of the section', () => {
  assert.deepEqual(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'So.', write: String.raw`V_m = 325\text{ V}` }, { say: 'This one.', mark: ['Vm', '325'] }); }), []);
  assert.equal(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'This one.', mark: 'Vm' }); }).length, 1); // not on the board
  assert.equal(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'x', write: { html: '' } }); }).length, 1);
  assert.equal(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'x', write: '\\frac{' }); }).length, 1);
  // a new section wipes what mark can point at
  assert.equal(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'New.', clear: true, show: { type: 'board', tex: 'y' } }, { say: 'x', mark: 'x2' }); }).length, 1);
  assert.equal(issuesOf((l) => { l.lecture[4].mark = 'x'; }).length, 1); // not with step
});
test('validateLecture strict: no prose on the board, and every beat changes it (except an exercise debrief)', () => {
  assert.deepEqual(strictIssues(() => {}), []);
  assert.equal(strictIssues((l) => { l.lecture.splice(1, 0, { say: 'Just talk.' }); }).length, 1);
  assert.deepEqual(strictIssues((l) => { l.lecture.splice(6, 0, { say: 'Well done.' }); }), []); // debrief after the guided
  assert.equal(strictIssues((l) => { l.lecture.splice(1, 0, { say: 'Read this.', show: { type: 'callout', kind: 'key', title: 't', html: '<p>long</p>' } }); }).length, 1);
  assert.deepEqual(issuesOf((l) => { l.lecture.splice(1, 0, { say: 'Just talk.' }); }), []); // other courses: not enforced
});

test('writeSchedule: glyphs are written as the voice names them, board words as they are said', async () => {
  const { alignGlyphs, writeSchedule } = await import('../js/lecture-core.js');
  const words = 'First the time scale. The frequency f is 1 over T.'.split(' ');
  const want = { f: ['f'], 1: ['1'], 'T.': ['T'] };
  const chars = ['Time', 'scale', 'f', '=', '1', 'T'];
  const at = alignGlyphs(chars, words.map((w) => want[w] || null), words);
  assert.deepEqual(at, [2, 3, 6, -1, 8, 10]);
  const ts = words.map((_, i) => i); // word k starts at k s
  const T = writeSchedule(at, ts, 12);
  // "Time scale" as it is said; nothing later than a steady hand (all up by 0.75 × 12 s); never later than its word
  assert.deepEqual(T.map((x) => Math.round(x * 10) / 10), [0, 1.5, 3, 4.5, 6, 7.5]);
  at.forEach((w, g) => { if (w >= 0) assert.ok(T[g] <= ts[w]); });
  // a word named at the very end does not hold the board back
  const late = writeSchedule([-1, -1, -1, -1, 9], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 10);
  assert.ok(late[3] < 5 && late[4] <= 7.5);
  // nothing named: a steady hand, done by three quarters of the line
  const S = writeSchedule([-1, -1, -1, -1], [0, 1, 2], 4);
  assert.ok(S.every((x, k) => k === 0 || x > S[k - 1]) && S[3] <= 3);
});

test('figpoint: a label names its component kind (so "the capacitor" finds −jX_C, −j20 Ω, C)', async () => {
  const { kindOf } = await import('../js/figpoint.js');
  for (const t of ['-j20', '-jxc', 'xc', 'c', 'c1', '50µf']) assert.equal(kindOf(t), 'capacitor', t);
  for (const t of ['j20', 'jxl', 'xl', 'l', 'l2', '20mh']) assert.equal(kindOf(t), 'inductor', t);
  for (const t of ['r', 'r1', '20ω', '5.5ω']) assert.equal(kindOf(t), 'resistor', t);
  for (const t of ['z1', 'vg', 'a', '100∠0v']) assert.equal(kindOf(t), null, t);
});

test('figpoint: a figure term is named by its label, its value, or what it is', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j) => spokenMatches(t, line.split(' '), j);
  assert.ok(said('z1', 'Then Z 1 and the capacitor', 2)); // "Z 1" spoken as two words
  assert.ok(said('j0.60', 'Generator 2: 0.6 per unit.', 2)); // a value on the diagram
  assert.ok(said('20ω', 'the 20 ohm resistor', 1));
  assert.ok(said('x', 'Its reactance is 0.8 ohms', 1)); // what it is
  assert.ok(said('t1', 'Transformer 1 is already', 0));
  assert.ok(!said('a', 'a resistor', 0)); // the article is not terminal a
  assert.ok(!said('j0.60', 'one 6 here', 1)); // a small integer is not a diagram value
});

test('figpoint: multi-word labels and names that cover their subscripted forms', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j) => spokenMatches(t, line.split(' '), j);
  assert.ok(said('3zf', 'in series with 3 Z f, one', 5));
  assert.ok(said('xm', 'resistance and reactance are', 2));
  assert.ok(said('ia', 'the current now flows', 1));
  assert.ok(said('pf1', 'and its power factor.', 3));
  assert.ok(said('p1', 'its active power and', 1));
  assert.ok(!said('pf1', 'its active power and', 1)); // pf belongs to "power factor", not to P
});

test('figpoint: a spoken number names the plain value, not a j or minus-j value', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j) => spokenMatches(t, line.split(' '), j);
  assert.ok(said('20ω', 'the 20 ohm resistor', 1));
  assert.ok(!said('j20ω', 'the 20 ohm resistor', 1));
  assert.ok(!said('-j20ω', 'the 20 ohm resistor', 1));
  assert.ok(said('j20ω', 'the j 20 inductor', 2));
  assert.ok(said('-j20ω', 'a minus j 20 capacitor', 3));
  assert.ok(said('j0.60', 'Generator 2: 0.6 per unit.', 2)); // per unit: said without the j
});


test('letterRun: letters spoken one by one form one name', async () => {
  const { letterRun } = await import('../js/lecture-core.js');
  const ws = 'The phasor keeps exactly two numbers: the r m s value'.split(' ');
  assert.equal(letterRun(ws, 7), 'rms'); assert.equal(letterRun(ws, 9), 'rms');
  assert.equal(letterRun('Insert V m over root 2'.split(' '), 1), 'Vm');
  assert.equal(letterRun('the angle, theta'.split(' '), 0), null);
  assert.equal(letterRun('a b'.split(' '), 1), null); // never starts from the article
  const va = 'V b is a squared times V a, V c is a times V a'.split(' ');
  assert.equal(letterRun(va, 6), 'Va'); assert.equal(letterRun(va, 7), 'Va'); // "V a": a subscript a
  assert.equal(letterRun(va, 0), 'Vb');
  assert.equal(letterRun(va, 3), null); // "is a squared": the operator, said alone
  assert.equal(letterRun('Z 1, and Z 2'.split(' '), 0), 'Z1'); // stops at the comma
});

test('figpoint: a number with another unit is another quantity', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j) => spokenMatches(t, line.split(' '), j);
  assert.ok(!said('20ω', 'one cycle lasts 20 milliseconds', 3));
  assert.ok(said('20ω', 'the 20 ohms in series', 1));
  assert.ok(said('20ω', 'the 20 in series', 1)); // no unit said: still the label
  assert.ok(!said('230v', 'a peak of 230 ohms', 3));
  assert.ok(said('j0.60', 'it is 0.6 per unit', 2));
  assert.ok(!said('j0.60', 'it is 0.6 seconds', 2));
});

test('namesSymbol: a formula symbol is named by its whole name, never by a single letter of it', async () => {
  const { namesSymbol, letterRun } = await import('../js/lecture-core.js');
  const Va = { name: 'Va', sub: 'a' }, Vrms = { name: 'Vrms', sub: 'rms' }, V = { name: 'V', sub: '' }, Z2 = { name: 'Z2', sub: '2' }, two = { name: '2', sub: '' };
  const ws = 'V b is a squared times V a'.split(' ');
  assert.ok(namesSymbol(Va, letterRun(ws, 6), null)); // "V a"
  assert.ok(!namesSymbol(Va, null, ['V'])); // a bare V is not V_a
  assert.ok(namesSymbol(V, null, ['V']));
  assert.ok(namesSymbol(Vrms, 'rms', null)); // "the r m s"
  assert.ok(!namesSymbol(Vrms, null, ['s']));
  assert.ok(namesSymbol(two, null, ['2']) && !namesSymbol(Z2, null, ['2'])); // "2" is not the 2 of Z_2
});

test('figpoint: letters spoken one by one match a label whole', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j) => spokenMatches(t, line.split(' '), j);
  assert.ok(said('va', 'times V a, and', 1) && said('va', 'times V a, and', 2));
  assert.ok(!said('v', 'times V a, and', 1)); // "V a" is not the plain V
  assert.ok(said('v', 'the voltage V across it', 2)); // a V said on its own is
  assert.ok(said('vg2', 'source V g 2 behind', 2));
});

test('figpoint: plain words on a label are not names, and a said unit must be the label unit', async () => {
  const { spokenMatches } = await import('../js/figpoint.js');
  const said = (t, line, j, u) => spokenMatches(t, line.split(' '), j, u);
  assert.ok(!said('in', 'the fault current is', 2)); // "all in pu": current → I must not light "in"
  assert.ok(said('1', 'A 1 amp source', 1, 'a')); // the 1 A label
  assert.ok(!said('1', 'A 1 amp source', 1, 'ω') && !said('1', 'A 1 amp source', 1, null)); // not 1 Ω, not node 1
  assert.ok(said('1', 'holds node 1. A', 2, null)); // node 1, no unit said
});

test('primesSaid: "X d dash" names X_d′, a separate symbol from X_d', async () => {
  const { primesSaid, letterRun, namesSymbol } = await import('../js/lecture-core.js');
  const ws = 'X d for steady state, X d dash transient, X d double dash subtransient'.split(' ');
  assert.equal(primesSaid(ws, 0), ''); assert.equal(primesSaid(ws, 5), '′'); assert.equal(primesSaid(ws, 9), '′′');
  const Xd = { name: 'Xd', sub: 'd' }, Xd1 = { name: 'Xd′', sub: 'd' };
  assert.ok(namesSymbol(Xd, letterRun(ws, 0) + primesSaid(ws, 0), null) && !namesSymbol(Xd1, letterRun(ws, 0) + primesSaid(ws, 0), null));
  assert.ok(namesSymbol(Xd1, letterRun(ws, 5) + primesSaid(ws, 5), null));
});

test('sentencesOf: a slow tempo speaks a line sentence by sentence; decimals stay whole', async () => {
  const { sentencesOf, lectureLines } = await import('../js/lecture-core.js');
  assert.deepEqual(sentencesOf('The good news: in the frequency domain, all the D C rules still hold. You just use complex impedances instead of resistances.'),
    ['The good news: in the frequency domain, all the D C rules still hold.', 'You just use complex impedances instead of resistances.']);
  assert.deepEqual(sentencesOf('So V is 110 plus j 190.5 volts. 311 divided by 1.414 is 219.9.'), ['So V is 110 plus j 190.5 volts.', '311 divided by 1.414 is 219.9.']);
  assert.deepEqual(sentencesOf('One sentence only.'), ['One sentence only.']);
  // the sentences of a line are speakable lines too (the server only synthesizes lecture text)
  assert.deepEqual(lectureLines([{ lessons: [{ lecture: [{ say: 'A b. C d.' }] }] }]), ['A b. C d.', 'A b.', 'C d.']);
});

test('namesSymbol: "omega" names ω, never the ohm sign Ω', async () => {
  const { namesSymbol } = await import('../js/lecture-core.js');
  assert.ok(namesSymbol({ name: 'ω', sub: '' }, null, ['ω']));
  assert.ok(!namesSymbol({ name: 'Ω', sub: '' }, null, ['ω']));
  assert.ok(namesSymbol({ name: 'V', sub: '' }, null, ['v'])); // Latin letters: case folded
});

test('resolveCues/parseTarget: pre-scripted highlights fire at their phrase, in order', async () => {
  const { resolveCues, parseTarget } = await import('../js/lecture-core.js');
  const line = 'V b is a squared times V a, V c is a times V a, and the three sum to zero.';
  const r = resolveCues(line, [['V b', 'Vb'], ['V a', 'Va'], ['V c', 'Vc'], ['V a', 'Va'], ['nowhere', 'x']]);
  assert.deepEqual(r.map((c) => c.at), [0, 6, 8, 13, -1]); // the second "V a" is the later one
  assert.deepEqual(parseTarget('fig:−j20Ω#2'), { fig: true, label: '−j20Ω', nth: 2 });
  assert.deepEqual(parseTarget('j 20'), { names: ['j', '20'], nth: null });
  assert.deepEqual(parseTarget('Vrms'), { names: ['Vrms'], nth: null });
});

test('validateCues: scripted lines must be lecture lines, and phrases must be in them in order', async () => {
  const { validateCues } = await import('./validate-content.mjs');
  const mods = [{ id: 'm', lessons: [{ id: 'l', lecture: [{ say: 'V b is a squared times V a.', show: { type: 'board', tex: 'V_b = a^2 V_a' } }] }] }];
  assert.deepEqual(validateCues({ 'm/l': { 'V b is a squared times V a.': [['V b', 'Vb'], ['V a', 'Va']] } }, mods), []);
  assert.equal(validateCues({ 'm/l': { 'V b is a squared times V a.': [['V a', 'Va'], ['V b', 'Vb']] } }, mods).length, 1); // out of order
  assert.equal(validateCues({ 'm/l': { 'Not a line.': [] } }, mods).length, 1);
  assert.equal(validateCues({ 'x/y': {} }, mods).length, 1);
  assert.equal(validateCues({ 'm/l': { 'V b is a squared times V a.': [['V b', 'Vc']] } }, mods).length, 1); // not on the board
});

test('inkSchedule: board parts are written when the script says, else at a natural hand one after another', async () => {
  const { inkSchedule, resolveCues } = await import('../js/lecture-core.js');
  // unscripted: title (5 glyphs) then formula (10) at 0.12 s a glyph from the start
  const T = inkSchedule([5, 10], {}, 20);
  assert.equal(T.length, 15); assert.equal(T[0], 0); assert.ok(Math.abs(T[5] - 0.6) < 1e-9);
  // scripted: the formula starts at 4 s and is done by 6 s
  const S = inkSchedule([5, 10], { write: { 2: 4 }, done: { 2: 6 } }, 20);
  assert.ok(Math.abs(S[5] - 4) < 1e-9 && S[14] < 6);
  // an overall deadline squeezes everything to fit
  const D = inkSchedule([5, 10], { done: { 0: 1 } }, 20);
  assert.ok(D[14] < 1);
  // timing cues are their own chain: their order does not depend on the highlights
  const r = resolveCues('First the time scale. The frequency f is 1 over T.', [['frequency', 'f'], ['First', '@write'], ['over T', '@done']]);
  assert.deepEqual(r.map((c) => c.at), [5, 0, 9]);
});
