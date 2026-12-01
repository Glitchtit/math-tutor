# Writing course content

Courses, parts and modules are registered in `js/content/index.js`. Each module is one file,
for example `js/content/calculus/07-ftc.js`, that default-exports a plain data object. Content files
must not touch the DOM; they are imported by the app and by the Node validator.

Validate after every edit:

```bash
node tests/validate-content.mjs ftc     # only modules whose id contains "ftc"
npm test                                 # interpreter, LaTeX and full content validation
```

The validator renders every formula with KaTeX, compiles every widget expression, runs every MATLAB
snippet in the sandbox interpreter, runs every coding exercise's model solution against its own checks,
and verifies every answer key against itself.

## Module object

```js
export default {
  id: 'ftc',                 // unique across all courses, lowercase-kebab
  number: 7,                 // display number within the course
  part: 'integration',       // a part id from PARTS in js/content/index.js
  hw: 'HW0',                 // optional: homework this module prepares for
  title: 'The Fundamental Theorem of Calculus',
  summary: 'One or two sentences shown on the course map and given to the AI tutor.',
  intro: String.raw`<p>HTML shown on the module page.</p>`,
  lessons: [ { id: 'accumulation', title: '...', blocks: [ ... ] } ],    // 1 · Learn (visual first)
  matlab:  [ { id: 'live-editor', title: '...', blocks: [ ... ] } ],     // 2 · MATLAB Live Editor
  assignments: [ { ... } ],                                              // 3 · Assignments
};
```

## Strings, HTML and math

* Write HTML-with-LaTeX in `String.raw` template literals so backslashes need no escaping:
  ``String.raw`<p>The integral $\int_a^b f(x)\,\mathrm d x$ ...</p>` ``.
* Never write the two characters `$` followed by `{` inside a template literal (that starts JS
  interpolation). Write `$ {` or restructure, e.g. `$\left\{ ... \right\}$` is fine, `${x}$` is not.
* Inline math `$...$`, display math `$$...$$`. Every `$` must be paired.
* LaTeX targets for exercises (`target`, `accept`, `equation` blocks) are plain strings; use
  `String.raw` there too.
* In plain (non-raw) JS strings, every backslash must be doubled.

## Block types (lessons and MATLAB pages)

| type | fields | purpose |
|---|---|---|
| `text` | `html` | Explanation. Short paragraphs. |
| `callout` | `kind` (`note`, `key`, `warn`, `matlab`, `exam`, `def`, `thm`), `title?`, `html` | Definitions, theorems, warnings, exam tips. |
| `widget` | `name`, `config` | Interactive graph or animation (see below). |
| `steps` | `title?`, `problem?`, `kicker?`, `steps: [{do, why}]` | Worked example revealed one step at a time. `do` is one line of maths (one transformation), `why` the plain-words reason. Every step gets an "I don't follow this step" button that asks the tutor. |
| `guided` | `title?`, `problem`, `steps: [{prompt, show?, why?} \| {prompt, ask, hint, reveal, why?}]`, `finale?` | "Your turn — step by step": the same type as the worked example, with new numbers. The student does one small step at a time; `ask` is a part object (`kind`, `answer`, …) checked like an assignment part; `reveal` is the worked line shown after a correct answer or "Show me this step". |
| `refresher` | `title`, `html`, `steps?` | Collapsible reminder of a prerequisite skill (exponent rules, completing the square, …) placed right where it is needed. |
| `quiz` | `question`, `choices: [html]`, `answer` (index or array of indices), `explain` | Concept check. |
| `table` | `head: [html]`, `rows: [[html]]` | Reference tables (LaTeX command ↔ result, etc.). |
| `latex` | `prompt`, `target`, `accept?: []`, `hint?` | Student retypes a formula in LaTeX; compared up to spacing, optional braces, `\left/\right`, `\mathrm d` vs `d`. |
| `code` | `code`, `caption?`, `editable?`, `autorun?`, `run?` | Runnable MATLAB example in a mini Live Editor. |
| `matlab` | `prompt`, `starter`, `solution`, `checks`, `hint?`, `success?` | Coding exercise with automatic checks. |
| `livescript` | `blocks`, `caption?`, `editable?` | A Live Script (text/equation/code) — model write-ups or an editable practice sheet. |
| `answer` | `part` | A single auto-checked answer box (same format as an assignment part). |
| `derive` | see below | **Step-by-step derivation with traced terms.** The default for any worked algebra. |
| `figure` | `svg`, `caption?` | Static inline SVG (circuits, symbols). Use the `.pefig` classes listed below. |
| `reveal` | `prompt`, `blocks`, `checklist?: [html]` | Draw/answer on paper first, then reveal a reference and a marking checklist. |
| `blanks` | `items: [{ html, answers }]` | Fill-in-the-blank sentences; `[[]]` marks each gap. |
| `examquiz` | `questions: [{ q, choices, answer, explain }]`, `penaltyDefault?` | Multiple choice with negative marking, Skip and a net score. |

`matlab` checks: `{ var: 'I', value: 1.8, tol?: 1e-6 }` (value may be a MATLAB expression string),
`{ var: 'f', isFunction: true }`, `{ var: 'v', size: 10 }`, `{ figure: true }`, `{ uses: 'integral' }`,
`{ notUses: 'syms' }`, `{ output: 'text' }`, `{ noWarning: true }`; each may carry a `message`.
`value` checks compare the first element, so for vectors check `size` plus a scalar the student stores
(e.g. `last = a(end)`). Starter code must not use `...` as a placeholder (it is MATLAB line continuation);
write `f = @(x) 0;  % replace 0 by the formula`.

Live Script blocks (`livescript.blocks`, assignment `solution`, `writeupTemplate`):
`{ type: 'title'|'heading'|'heading2'|'text'|'equation'|'code', content }`. Text blocks support
`$...$`, `**bold**`, `` `mono` `` and `- ` bullet lines. Equation blocks hold display LaTeX only.

## Widgets

All function expressions are MATLAB expression strings (element-wise operators recommended), in `x`
unless stated. Parameters declared in `params` can be used in expressions and become sliders.

| name | config |
|---|---|
| `plot` | `functions: [{expr, label?, color?, dash?}]`, `params: {a: {min, max, value, step?, label?}}`, `xlim`, `ylim`, `shade?: {expr, lower?, from, to, signed?}` (from/to may be param expressions), `points?: [{x, y, label?, hollow?}]`, `vlines?`, `hlines?`, `slopeField?` (expr in x,y), `animate?: {param, from, to, duration}`, `readout?` (`{{expr}}` placeholders), `caption?` |
| `unitcircle` | `{}` |
| `limit` | `f`, `a`, `L?`, `Ltex?`, `valueAt?`, `xlim`, `ylim` |
| `secant` | `f`, `a`, `xlim`, `ylim`, `showTangent?` |
| `derivative` | `f`, `df?`, `x0?`, `xlim`, `ylim`, `dylim?` |
| `extrema` | `f`, `df?`, `d2f?`, `xlim`, `ylim` |
| `antiderivative` | `f`, `F`, `xlim`, `ylim` |
| `riemann` | `f`, `a`, `b`, `n`, `method` (`left/right/mid/trap/simpson`), `nmax?`, `exact?`, `exactTex?`, `xlim`, `ylim` |
| `convergence` | `f`, `a`, `b`, `exact?`, `methods?` |
| `accumulate` | `f`, `a`, `xlim`, `ylim`, `x0?`, `Alim?` |
| `substitution` | `f` (in x), `u` (in x), `fu` (in u), `a`, `b`, `uTex?`, `fLabel?`, `fuLabel?`, `xlim?`, `ulim?`, `ylim?` |
| `areaBetween` | `f`, `g`, `a`, `b`, `xlim`, `ylim`, `areaTex?` |
| `solid` | `f` (outer radius), `g?` (inner), `a`, `b`, `method` (`disk/washer/shell`), `volumeTex?` |
| `arclength` | `f`, `a`, `b`, `xlim`, `ylim`, `exactTex?` |
| `parts` | `u`, `v` (in t), `t0`, `t1`, `ulim?`, `vlim?` |
| `trigsub` | `a`, `kind` (`sin/tan/sec`) |
| `partialFractions` | `f`, `terms: [{expr, label}]`, `asymptotes?`, `xlim`, `ylim`, `readout?` |
| `improper` | `f`, `a`, `b?`, `singular` (`infinite/lower/upper`), `value?`, `valueTex?`, `diverges?`, `tmax?`, `xlim`, `ylim` |
| `slopefield` | `F` (in x,y), `params?`, `initial?: [[x0,y0]]`, `hlines?`, `xlim`, `ylim`, `hint?` |
| `euler` | `F` (in x,y), `x0`, `y0`, `xEnd`, `exact?` (in x), `xlim`, `ylim` |
| `ode` | `F` (in t,y) or `F2` (y'' in t,y,v), `params?`, `y0`, `v0?`, `tspan`, `ylim`, `exact?` (in t), `hlines?`, `slopeField?`, `readout?` (`{{yEnd}}`, `{{yMax}}`, `{{expr}}`) |
| `spring` | `m`, `c`, `k`, `x0`, `v0`, `force?` (in t), `forceTex?`, `T` |
| `sequence` | `a` (in n) or `recursive: {a1, next (in a,n)}`, `nmax`, `L?`, `Ltex?`, `ylim?` |
| `series` | `term` (in n), `n0`, `nmax`, `N?`, `sum?`, `sumTex?`, `integralTest?` (in x), `alternating?`, `view?` |
| `taylor` | `f`, `coef` (Taylor coefficient c_k, in k), `a`, `nmax`, `n?`, `R?`, `Rtex?`, `at?`, `xlim`, `ylim` |
| `phasor` | `phasors: [{amp, phase (deg), label, color?, inSum?}]`, `omega?`, `showSum?`, `T?` — with `showSum` the phasors are chained tip-to-tail; `inSum: false` draws one (e.g. a current) from the origin and leaves it out of the sum |

## Derivations: the `derive` block

Every worked derivation is a `derive` block. It shows one change per step: the old line on top,
the new line below, a coloured curved arrow from every moving term to where it lands, cancelled
terms crossed out, a chip naming the kind of move, and a plain-language "why". Steps appear one at a
time (Next step reveals and animates); Play slides the terms along the arrows.

```js
{ type: 'derive',
  symbolic: true,                        // derives a formula with parameters → must be followed by a numbers block
  title: 'Boost converter: the gain',    // optional
  colors: { Vs: 1, Vo: 2, D: 3 },        // optional: tag prefix → colour slot 1..8 (else order of appearance)
  steps: [
    { kind: 'both', label: String.raw`Both sides $\div T_s$`,
      from: String.raw`\T{Vs-1}{V_s}\,\T{D-1}{D}\,\T{Ts-1}{T_s} = 0`,   // only the first step needs from
      to:   String.raw`\T{Vs-1}{V_s}\,\T{D-1}{D} = 0`,
      why:  String.raw`Every term has a factor $T_s$; dividing both sides by it leaves $1$.` },
    { kind: 'expand', label: 'Multiply into the bracket',
      to: String.raw`…`,                                   // from = previous to
      map: { 'omd-1': ['omd-1', 'omd-2'] },                // one old term lands in two places
      arrows: { 'omd-1': '× each term' },                  // which moving terms get an arrow + its label
      why: String.raw`…` },
  ] }
```

* **Tags.** `\T{id}{tex}` marks a term. Ids are `prefix-n` (`Vs-1`, `Vs-2`, `omd-1`); the prefix
  picks the colour, so all `Vs-*` share one colour through the whole block. Tag every term that moves,
  is cancelled, or is substituted. Untagged parts (`=`, `+`, constants) simply fade between lines.
* **Moves and cancels** are computed: a tag in `from` moves to every tag with the same id in `to`
  (or to the ids listed in `map`). A tag with no destination is drawn crossed out (in `sub`, `check`, `calc` and `calculus` steps it is faded instead, because it was replaced or evaluated, not cancelled), unless a tagged
  term *inside* it moves (a bracket that dissolves). A step may set its own `from` to re-tag the same
  expression, e.g. to tag the inside of a bracket before expanding it.
* **Arrows** are drawn only for keys in `arrows` (value = label, `''` = no label). Draw them for
  terms that change place (across `=`, into/out of a fraction, fan-out on expanding, substitution);
  leave them off for terms that only shift a little. Arrow routing is automatic.
* **Kinds**: `start`, `sub` (substitute), `both` (same operation on both sides), `expand`, `factor`,
  `cancel`, `calc` (arithmetic), `calculus` (differentiate/integrate), `check`, `result`.
  `label` says the concrete operation ("Both sides $\div U$", "$30\div 12$").
* **One change per step.** Never "move across"; write the operation that makes it true
  ("Both sides $+V_o(1-D)$") and say in `why` that this is why the sign flips.
* **Pairing rule.** A block that derives a formula with parameters (letters standing for quantities,
  e.g. $V_o/V_s = 1/(1-D)$, $\tau = RC$, $I = P/U$) sets `symbolic: true` and is immediately followed
  by a numbers block: `given` (the known values, tagged with the same prefixes so numbers keep the
  colour of the symbol they replace), first step `kind: 'sub'` with arrows from the given values into
  the formula, then solve, then a final `kind: 'check'` step that substitutes the answer back.
  Results only in the independent variable (antiderivatives in $x$, general ODE solutions with $C$,
  closed-form sums) and examples that already use numbers need no companion. The validator enforces
  that every `symbolic: true` block is followed by a `derive` block with `given`.
* Pick clean numbers for numeric examples (results like 0.6, 2.5, 30 V).
* `docs/superpowers/derive-demo.js` holds a complete symbolic + numbers pair (boost converter).

### Solutions as blocks

An assignment part's `solution` may be an HTML string or an **array of lesson blocks**, typically
`[{ type: 'text', html }, { type: 'derive', steps: [...] }]`. Use the block form whenever the
solution restructures a formula over two or more lines; keep a string for one-line or purely verbal
solutions. (The assignment-level Live Script `solution` and `writeupTemplate` stay Live Script.)

### Train drills (automatic)

The module's **Train** page (`#/module/<id>/train`, between Learn and Assignments) turns every `derive` block in the module's lessons into a typing drill (`js/train-core.js`). The student types each line one chunk at a time: a tagged `\T{}` term together with the operator in front of it, or a relation together with its right-hand side. They type plain text (`(x+1)/(x-1)`, `x^(n+1)`, `int_a^b f dx`, `lim_(x->0)`, polar form `230 angle 30deg` or `230∠30°`). Drills have three rounds: Copy, Cover and Recall.

You don't author drills: good tags and clear step labels make good drills. A line is skipped if it uses `\underbrace`, `\begin`, `\binom`, `\overset`, `\xrightarrow`, `\lceil`, `\overline`, `\not` or `\bar`. `npm test` checks that at least 85% of derive lines convert.

## Lectures (Learn lessons)

A Learn lesson may carry `lecture: [beat, ...]` next to `blocks`. A lesson with a lecture opens in
**lecture mode**: a narrator (Google TTS, voice `en-GB-Chirp3-HD-Algenib`) speaks one beat at a time
while the board builds up; the classic page stays one click away ("Read"). The validator checks every
lecture (`validateLecture` in `tests/validate-content.mjs`).

```js
lecture: [
  { say: 'A function is a rule: give it a number x, and it gives back exactly one number, f of x.',
    show: { type: 'board', tex: String.raw`x \;\longmapsto\; f(x)` } },
  { say: 'Watch what each number does to the sine curve.', show: 1 },     // lesson block 1 (a plot)
  { say: 'Make a bigger, and the wave gets taller.', set: { a: 3 } },      // animate its slider a to 3
  { say: 'First, the square-root condition.', show: 5, step: 0 },        // derive block 5, step 0
  { say: 'Subtract three from both sides.', step: 1 },                   // play derive step 1
  { say: 'Your turn. Same recipe, new numbers.', show: 6 },              // guided: the lecture waits
  { say: 'New idea: the logarithm.', clear: true, show: { type: 'board', tex: String.raw`\ln x` } },
]
```

| field | meaning |
|---|---|
| `say` | **required.** The spoken line, also the caption. Plain words: no `$`, `\`, `{`, `}`. |
| `show` | What lands on the board: a block **index** of this lesson (reuse its derive, steps, guided, quiz, widget, table, callout) or an **inline block** (any type, usually `board`). |
| `step` | Reveal and animate the latest `derive`/`steps` block on the board up to this 0-based step while speaking. Non-decreasing. Step 0 is visible as soon as the block appears. |
| `moves` | With `step` on a derive: `{ termId: 'spoken line' }`. The beat's `say` is spoken first (what the step does), then the step animates and each listed term slides **while its line is spoken**: it starts at the first word that names one of the term's symbols ("The plus **v** leaves…"), else with the line, and the next waits for the line. A step beat without `moves` plays after the first phrase of `say` (up to the first `,` `.` `;` `:` after the second word) while the rest is spoken. While any line plays, every symbol it names (single letter, Greek name, number) lights up in the current formula. **Required for every term that has an arrow** (`arrows`) in the step(s) the beat plays; may also narrate other moving terms. Say what visibly happens: "The plus 3 crosses the equals sign and arrives as minus 3." |
| `set` | `{ param: value }`: animate sliders of the latest `plot` widget, or `m`/`c`/`k` of a `spring` (values within the slider range). |
| `clear` | `true`: wipe the board for a new section (the old boards fold away under "earlier boards"). |
| `write` | One more line on the newest `board` of this section, hand-written while the line is spoken: a formula string, or `{ tex, html }`. With no board in the section it starts one. Use it to build a board up beat by beat and for the follow-up number ("At 50 Hz: T = 20 ms"). |
| `mark` | Circle something already on the board of this section while the line is spoken (it is drawn when the voice first names one of its symbols, around the newest place it appears, and fades at the end of the beat): the glyphs run together, without spaces or TeX, e.g. `'Vm'` for $V_m$, `'cosφ'`, `'230'`, or a list of them (KaTeX lists a fraction's denominator first: `'(N2N1)2'` for $(N_1/N_2)^2$ written as a fraction). The validator checks that the text is on the board. Not with `step`. |

`board` block (inline): `tex` (one display formula) and/or `html` (a few words), optional `title`.

**How the board plays (js/write.js).** The lecture is a hand-written video: board formulas and notes are
written glyph by glyph at a steady, pre-planned pace (the board is up by three quarters of the line),
titles and notes are in the lecturer's handwriting, derivation lines are written by hand around the gaps
their moving terms slide into, each moving term is circled and its arrow drawn on while `moves` narrates
it, SVG figures draw their lines on, graphs are traced left to right, and a `clear` wipes the board (after a
short breath). Let every beat put something new in front of the student.

### Lecture cues (pre-scripted highlights)

What lights up while the voice speaks is pre-scripted, never guessed from the words: `js/content/cues.js`
(one file per module in `js/content/cues/`) maps `'module/lesson'` → spoken line → `[[phrase, target], …]`.
When the voice reaches the phrase (words of the line, in order), the target lights: a formula symbol by its
whole name (`'Va'`, `'Vrms'`, `'ω'`, `'Va#2'` for one copy, `'j 20'` for consecutive symbols), or a drawing
label `'fig:Z1'` with the part drawn beside it (`'fig:source#1'` for a source circle). Point only at what the
voice is talking about, by meaning: most lines need 0–4 cues, many none. `npm test` checks that every
scripted line exists, every phrase is in it, and every target is on the board at that line (a symbol's glyphs are in the section so far, a `fig:` label is the text of a figure on the board; skipped while a widget is on the board); a changed line loses its cues until they are rewritten.
Board text (`board.html`, inline `text.html`) must stay under 200 characters.

The same lists also pre-time the board (timing cues form their own chain, in order among themselves; only on
a beat's `say` line): `['phrase', '@write']` starts writing the beat's ink, `'@write:2'` starts its 2nd part
(parts in order: a board's title, formula, note; a derivation's title, given, first line; a `write` line),
`'@done:2'` has part 2 finished by the phrase (`'@done'` alone is a deadline for all the ink), and `'@draw'`
starts drawing the beat's figure (hidden until then). Unscripted parts are written at a natural hand
(~8 glyphs a second) one after another from the start of the line. Write each thing while the voice says
it, and never light a symbol before it is written. Pausing freezes the whole board (strokes, figures,
sliding terms, highlight clocks) and play resumes it where it stopped.

The beat ends when the line has been spoken (and its derive step animated), then the next starts.
A beat that shows a `guided` or `quiz` waits until the student has finished it; `blanks`, `reveal`,
`examquiz` and `answer` have no natural end, so they get a "Continue the lecture" button and the lecture waits for it. **Every `guided` and
`quiz` of the lesson must appear in its lecture.** Inline `guided`/`quiz` blocks are allowed where
the lesson has no exercise to stop on (they keep their own progress).

### Lecture style guide

* **It is a lecture, not the page read aloud.** Talk like a good lecturer at a whiteboard: warm,
  direct, second person ("you"), short sentences. One idea per beat, one or two sentences per `say`.
* **The board holds only what is being talked about:** the formula, two or three words, the graph,
  the derivation. Explanations go into `say`. Never put a paragraph on the board.
* **Show it, never ask the student to picture it.** When a line talks about something visual (a graph
  or curve, a shape, triangle or circle, a circuit, a phasor or impedance diagram, a region or solid,
  an area), that thing is on the board while the line plays (shown in this beat or earlier in the
  same section). When the line describes motion (spinning, sweeping, rotating, a point sliding
  along), it moves: a widget whose own animation plays when it lands, or `set`. Never "picture…" or
  "imagine…". Lecture-only visuals go inline: `show: { type: 'widget', name, config }` or
  `show: { type: 'figure', svg, caption }`.
* **Spoken maths** is written as a person would say it: "x squared minus one, over x plus two",
  "f of x", "the square root of x plus three", "e to the minus x", "the limit as x goes to zero",
  "d y by d x", "pi over four", "is greater than or equal to". Read Greek letters as words (theta).
  Numbers as digits are fine ("3", "0.5"). Avoid symbols TTS mangles (≥, →, ∞, /, ^): write the words.
* **Quantities are named *and* spelled (EE and PE).** A listener cannot see the board while it is read, so a bare
  run of letters and numbers ("E minus Z 1 I a 1 replaces V a 1") is noise; a name alone loses the link to
  the board. Say what each symbol *is*, then the symbol itself, every time:
  - "The pre-fault voltage E minus the positive-sequence impedance Z 1, times the positive-sequence
    current I a 1, replaces the positive-sequence voltage V a 1." Not "E minus Z 1 I a 1 replaces V a 1",
    and not names alone.
  - A formula is read as a full sentence: "The instantaneous current i is equal to the capacitance C,
    times the derivative of the instantaneous voltage v with respect to time t." "is equal to", "times",
    "divided by", "the derivative of … with respect to …", "the square root of …".
  - A subscripted quantity is its name, its index and its symbol: "voltage 1, V 1", or shorter,
    "the voltage V 1"; "resistor R 2", "the admittance y 1 2 between buses 1 and 2", "the rated power
    S N". Symbols are spelled with spaces as they are read: "I a 1", "X d double dash", "omega n".
  - Every mention gets both. Only a repeat inside the same sentence may use a pronoun or "that
    admittance".
  - Values keep their units: "the line resistance R, 5.4 ohms". Pure maths letters with no physical
    meaning stay letters (x, y, a, b, the complex operator j: "x plus j y", "minus j 4 siemens").
  - Still one idea per beat: split a long formula over two sentences rather than cramming it.
* **Open with why** (one or two beats: what problem this lesson solves, or where it is used later),
  then build the idea **visually first** (show the widget, move a slider with `set`, point at what
  changes), then the rule on a `board`, then the worked example.
* **Animations are narrated while they play.** In a `step` beat, `say` announces the operation and why; `moves` then narrates each sliding term as it moves (where it goes and what it becomes). Never let a term slide in silence when it has an arrow.
* **Every derive step gets its own beat** (`step`), saying the operation and the reason ("Subtract 3
  from both sides; that clears the plus 3 on the left"). Never say "move it across" without the
  operation. Symbolic derivations are followed by their numbers example, narrated the same way.
* **Exercises:** introduce each one ("Your turn: same recipe, new numbers. Do one step at a time.")
  and, in the next beat, debrief it in one sentence (what the trick was). Quizzes likewise.
* **Refreshers:** when the lesson has a refresher the example depends on, remind the student of the
  rule in one or two beats (a `board` with the rule) right before it is needed; `show` the
  refresher block itself only if its worked steps help.
* **Close** with a one- or two-beat summary on a `board`: the recipe or the key formula.
* Typical length: 15–40 beats, 3–8 minutes. Use `clear` between sections so the board stays readable.

### The video-lecture standard (Electrical Engineering and Power Electronics, enforced by the validator)

The EE and PE courses are held to the standard of a good short maths explainer video: something is drawn or
written while every line is spoken. `npm test` enforces, for every `ee` and `pe` lesson:

* **Every Learn lesson has a lecture.**

* **No prose on the board.** A beat may not show a `callout`, `text` or `refresher`. Put the key
  formula (and at most a few words) on an inline `board`, or `write` it, and say the rest. The block
  stays in the lesson for the Read view.
* **Every beat changes the board** (`show`, `step`, `set`, `write` or `mark`), except the one-line
  debrief right after an exercise. The opening hook too: show the problem, the circuit or the result
  the lesson is heading for. A follow-up line with a number writes that number (`write`); a line that
  points at part of a formula circles it (`mark`).
* `docs/superpowers/specs/2026-11-23-lecture-mode-design.md` has the design; the reference lecture is
  `functions` → `graphs-transformations` in `js/content/calculus/01-functions.js`.

## Practice blocks and power-electronics widgets

* `blanks` answers: one per `[[]]` gap, either a string with `|`-separated alternatives
  (`'mercury arc rectifier|mercury arc'`, matched ignoring case, spaces, hyphens and one typo in words
  of 5+ letters) or `{ num, tol? }` (relative tolerance, default 0.01).
* `figure` SVGs and the `pefig` widget share these classes (colours follow the theme):
  `sch` (black wire), `dim`, `hot`/`hot2` (highlighted current loops), `sch-t`/`sch-m` (labels),
  `ax`, `grid`, `svgtxt`/`svgtxt-i`, colour text `ca cb cc cg`, strokes `sa sb sc sg`, fills `fa fb fc fg`
  (a = blue, b = pink, c = amber, g = green).
* Widgets: `pefig` `{ fig, caption?, alt? }` draws a figure from the PE1 study page — `fig` is one of
  `expToolkit rcPlot rlPlot vsBuck vsBoost buckOn buckOff boostOn boostOff drBuck drBuckOn drBuckOff
  drBoost drBoostOn drBoostOff drRC drRL wfBuck wfBoost wfRect wfInv`. `converter`
  `{ topology?: 'buck'|'boost', D?, Vs? }` is the interactive buck/boost explorer.
* Modules without MATLAB pages (`matlab: []`) hide the Live Editor column.

## Assignments

```js
{
  id: 'a1', title: 'Problem 1 — ...', difficulty: 'core' | 'challenge' | 'exam', hw?: 'HW0-style',
  statement: String.raw`<p>...</p>`,
  parts: [
    { label: '(a)', prompt: String.raw`...`, kind: 'numeric', answer: '9/5', tol?: 1e-4, hint, solution },   // solution: html or [blocks]
    { label: '(b)', kind: 'expression', variable: 'x', answer: '-exp(-x.^2)/2', upToConstant: true, domain?: [a, b] },
    { label: '(c)', kind: 'choice', choices: [html], answer: 1 },
    { label: '(d)', kind: 'writeup', prompt: '...' },   // free-form, self-assessed against the model solution
  ],
  examples: ['lesson-id', ...],    // REQUIRED: lessons with the worked example + guided exercise of this exact type
  // every numeric/expression/choice part also needs:
  //   hints: [nudge, method, first step written out]       (at least 2, ideally 3)
  //   walkthrough: [{ do, why }, ...]                      (numeric/expression: the full solution in small steps)
  writeup?: true,                  // offer a Live Script editor for the full solution
  writeupTemplate?: [liveScriptBlocks],
  solution?: [liveScriptBlocks],   // model solution in Live Script style
}
```

Numeric answers may be MATLAB expressions (`'24*sqrt(3)/5'`); students may type expressions too.
Expression answers are compared at sample points in `domain` (default `[0.3, 2.7]`) — pick a domain
where the function is defined. Antiderivatives use `upToConstant: true`.

## The hand-holding standard (enforced by the validator)

Learners must never meet a problem type they have not first seen fully worked and then practised
with support. Each problem type follows **I do → we do → you do**:

1. **I do — worked example** (`derive`, or `steps` for reasoning that does not restructure a formula):
   every line of algebra is written out, one transformation per step, each with a `why` in plain words
   naming the rule used. Whenever the worked example manipulates formulas, use `derive` so the student
   *sees* each term move (arrows, colours, strike-outs). Nothing is "obvious". If a step uses
   a prerequisite skill (fractions, exponent laws, trig identities, completing the square, chain rule…),
   put a `refresher` right before the example.
2. **We do — guided exercise** (`guided`): the same type with different numbers. The student answers the
   small steps (choose u, compute du, rewrite the integral, integrate, substitute back, evaluate) one at a
   time, with a hint per step and "Show me this step".
3. **You do — assignment**: the same type again, now unaided, but with `examples` linking back to 1–2,
   a hint ladder (`hints`: nudge → method → first step) and a full `walkthrough`. A walkthrough is either
   `[{ do, why }, ...]` or, when it restructures formulas (the usual case), lesson blocks:
   `walkthrough: [{ type: 'text', html }, { type: 'derive', steps: [...] }]`. When a part has a
   walkthrough, its `solution` is not shown, so put the full working in the walkthrough.

Rules of thumb: introduce one new idea at a time; use concrete numbers before general formulas; define
every symbol the first time; assignments within a module go from "same as the example with new numbers"
to "small variation" to "combination" — and every variation must itself have been shown before.

## Pedagogy and house style

* Lessons are visual first: open with a widget or a picture-like example, then the definition, then a
  worked example (`steps`), then a `quiz`. Keep paragraphs short. Engineering-level precision.
* MATLAB pages teach the homework format gradually: Live Editor layout, LaTeX in the equation editor
  (Ctrl+Shift+L), anonymous functions and element-wise operators, then numerical checks
  (`integral`, `fzero`, `roots`, `trapz`, `ode45`, `quiver`) — never `syms`.
* Every written solution follows the course rule: an English sentence saying what is about to be done,
  then the mathematics.
* Assignments: 3–5 per module, prefer auto-checkable parts, include at least one `writeup` problem with a
  model `solution` from module 5 on. The last module of each part ends with an exam/homework-style
  capstone. Do not copy graded homework problems; write analogous problems with different data.

## Skills (generated practice)

`js/skills/` holds **skill generators**: one problem type each, producing fresh numbers and a fully
worked solution every time. They power the placement test (`#/placement`), the Foundations &
skills list (`#/skills`), the fading ladder on each skill page (`#/skill/<id>`), mixed practice
(`#/mixed`) and spaced review (`#/review`). `algebra.js` has the pre-calculus foundations,
`calculus.js` the calculus types (each tied to a `module`, optionally a `lesson`), `compare.js` the
"compare two methods" items. The format is documented at the top of `js/skills/index.js`.

* `steps` are the worked solution **and** the fading scaffold: stage 1 shows all but the last step,
  stage 2 the first half, stage 3 none. So write one transformation per step, arithmetic shown.
* `method` and `family` drive "Which method?" in mixed practice: methods in one family must be
  distinct, and the statement must not name the method.
* A part must not accept its own statement typed back (no "expand/factor/simplify" expression parts;
  use choices or ask for one number).
* `npm test` (`tests/skills.test.mjs`) renders every generated problem for 40 seeds, checks the answer
  key against the app's checker, prerequisites, families and variety.

Progress for skills and the review schedule live in `progress.skills` and `progress.review`
(`js/review-core.js`: 1, 3, 7, 21, 60 days; a miss starts over). Mastered Train drills and skills
enter review automatically. Assignments marked `challenge` or `exam` lock hints until the first
attempt, and their "coach me" asks guiding questions instead of giving steps.
