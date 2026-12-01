// Power Electronics 1 (EE.PEE.210) — Lecture 2, slides 27–33: Kirchhoff's laws, the method of circuit analysis
// (slide 31 example), Exercise 1 Q3 (current source, resistors and a diode) and the Mini Exam 1 bridge.
// Numbers computed in the scratchpad (pe-l2-numbers.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Horizontal parts are 60 px long, vertical parts 60 px tall.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const isrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><path class="sch" d="M${cx} ${cy + 11}V${cy - 9}M${cx - 5} ${cy - 3}L${cx} ${cy - 10}L${cx + 5} ${cy - 3}"/>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const diodeH = (x, y) => `<path class="sch" d="M${x} ${y}h20M${x + 40} ${y}h20M${x + 40} ${y - 10}v20"/><polygon class="sch" points="${x + 20},${y - 10} ${x + 20},${y + 10} ${x + 40},${y}"/>`;
const arR = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}h${n}"/><polygon class="f${c}" points="${x + n},${y - 5} ${x + n + 9},${y} ${x + n},${y + 5}"/>`;
const arL = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}h${-n}"/><polygon class="f${c}" points="${x - n},${y - 5} ${x - n - 9},${y} ${x - n},${y + 5}"/>`;
const arD = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}v${n}"/><polygon class="f${c}" points="${x - 5},${y + n} ${x},${y + n + 9} ${x + 5},${y + n}"/>`;
// a wire from (x1,y1) to (x2,y2) with an arrowhead at its middle, pointing towards (x2,y2)
function branch(x1, y1, x2, y2, c) {
  const a = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const p = (d, s) => `${(mx + Math.cos(a) * d - Math.sin(a) * s).toFixed(1)},${(my + Math.sin(a) * d + Math.cos(a) * s).toFixed(1)}`;
  return `<path class="sch" d="M${x1} ${y1}L${x2} ${y2}"/><polygon class="f${c}" points="${p(8, 0)} ${p(-5, -6)} ${p(-5, 6)}"/>`;
}

// ── Figures ──────────────────────────────────────────────────────────────
const KCL_SVG = `<svg viewBox="0 0 400 200" role="img" aria-label="Kirchhoff's current law: a node A with five branches; the currents I1, I2 and I5 are drawn flowing into the node, I3 and I4 flowing out.">
  ${branch(200, 190, 200, 100, 'a')}${branch(110, 170, 200, 100, 'b')}${branch(110, 30, 200, 100, 'g')}${branch(200, 100, 290, 170, 'c')}${branch(200, 100, 290, 30, 'c')}
  <circle class="dot" cx="200" cy="100" r="5"/>${txt(212, 98, 'A')}
  ${txt(208, 156, 'I1', 'ca')}${txt(126, 154, 'I2', 'cb')}${txt(126, 58, 'I5', 'cg')}${txt(262, 154, 'I3', 'cc')}${txt(262, 58, 'I4', 'cc')}
</svg>`;

const SIGN_SVG = `<svg viewBox="0 0 420 120" role="img" aria-label="Sign rule (slide 30). Left: the current i flows into the plus end of the resistor R, so v = R i. Right: the current flows the other way, into the minus end, so v = −R i.">
  <path class="sch" d="M10 50H40M100 50H130 ${resH(40, 50)}"/>${arR(12, 34, 18)}${txt(14, 26, 'i', 'ca')}${txt(36, 36, '+', 'cb')}${txt(66, 30, 'v', 'cb')}${txt(94, 36, '−', 'cb')}${txt(64, 78, 'R')}${txt(42, 106, 'v = Ri', 'sch-m')}
  <path class="sch" d="M230 50H260M320 50H350 ${resH(260, 50)}"/>${arL(352, 34, 18)}${txt(346, 26, 'i', 'ca')}${txt(256, 36, '+', 'cb')}${txt(286, 30, 'v', 'cb')}${txt(314, 36, '−', 'cb')}${txt(284, 78, 'R')}${txt(258, 106, 'v = −Ri', 'sch-m')}
</svg>`;

const KVL_SVG = `<svg viewBox="0 0 400 210" role="img" aria-label="Kirchhoff's voltage law: a loop with a source Vs on the left and three resistors R1 (top), R2 (right) and R3 (bottom); the current I flows clockwise, and each resistor voltage V1, V2, V3 is marked plus where the current enters.">
  <path class="sch" d="M60 87V30H140M200 30H320V75M320 135V180H200M140 180H60V123 ${resH(140, 30)} ${resV(320, 75)} ${resH(140, 180)}"/>${vsrc(60, 105)}
  ${arR(80, 16, 28, 'g')}${txt(90, 10, 'I', 'cg')}
  ${txt(138, 54, '+', 'cb')}${txt(162, 58, 'V1', 'cb')}${txt(194, 54, '−', 'cb')}${txt(334, 88, '+', 'cb')}${txt(336, 110, 'V2', 'cb')}${txt(334, 138, '−', 'cb')}
  ${txt(194, 170, '+', 'cb')}${txt(162, 166, 'V3', 'cb')}${txt(138, 170, '−', 'cb')}
  ${txt(160, 16, 'R1')}${txt(288, 110, 'R2')}${txt(160, 204, 'R3')}${txt(14, 110, 'Vs')}
  <path class="ax" d="M176 128a32 22 0 1 1 30 16"/>${txt(176, 112, 'loop', 'svgtxt')}
</svg>`;

const SLIDE31_SVG = String.raw`<svg viewBox="0 0 460 215" role="img" aria-label="Example circuit: V1 20 V on the left between nodes A and D; R1 10 ohm vertical between B and D; R2 5 ohm and R3 20 ohm in series along the top from B to C; V2 100 V on the right between C and D.">
  <path class="sch" d="M60 40 H230 M262 40 H300 M332 40 H400 M60 40 V88 M60 132 V180 H400 V132 M400 88 V40"/>
  <path class="sch" d="M230 40 l4 -8 l4 16 l4 -16 l4 16 l4 -16 l4 16 l4 -8 M300 40 l4 -8 l4 16 l4 -16 l4 16 l4 -16 l4 16 l4 -8"/>
  <circle class="sch" cx="60" cy="110" r="22"/><text class="sch-t" x="54" y="104">+</text><text class="sch-t" x="55" y="126">−</text>
  <circle class="sch" cx="400" cy="110" r="22"/><text class="sch-t" x="394" y="104">+</text><text class="sch-t" x="395" y="126">−</text>
  <text class="sch-t" x="0" y="114">V1 20V</text><text class="sch-t" x="428" y="108">V2</text><text class="sch-t" x="424" y="124">100V</text>
  <path class="sch" d="M180 40 V80 l-8 4 l16 8 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V180"/>
  <text class="sch-t" x="194" y="115">R1 10Ω</text>
  <text class="sch-t" x="226" y="22">R2 5Ω</text><text class="sch-t" x="296" y="22">R3 20Ω</text>
  <text class="sch-t" x="52" y="30">A</text><text class="sch-t" x="176" y="30">B</text><text class="sch-t" x="396" y="30">C</text><text class="sch-t" x="176" y="200">D</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M110 54 H150"/><polygon class="fa" points="150,49 160,54 150,59"/><text class="ca" x="118" y="72" style="font-family:var(--f-mono);font-size:14px">I1</text>
  <path class="sb" style="stroke-width:2.2;fill:none" d="M260 54 H210"/><polygon class="fb" points="210,49 200,54 210,59"/><text class="cb" x="226" y="72" style="font-family:var(--f-mono);font-size:14px">I2</text>
  <path class="sg" style="stroke-width:2.2;fill:none" d="M162 70 V100"/><polygon class="fg" points="157,100 162,110 167,100"/><text class="cg" x="138" y="92" style="font-family:var(--f-mono);font-size:14px">I3</text>
  <path class="ax" d="M100 140 a 22 18 0 1 1 30 10"/><text class="svgtxt" x="104" y="170">loop 1</text>
  <path class="ax" d="M280 140 a 28 20 0 1 0 -36 10"/><text class="svgtxt" x="268" y="170">loop 2</text>
</svg>`;

// Exercise 1 Q3: current source Is, R1 in series along the top to node A; R2 from A down; diode VD from A to the right, then R3 down.
const EX_SVG = `<svg viewBox="0 0 470 230" role="img" aria-label="Exercise 1 Q3 circuit: a current source Is (arrow up) on the left; R1 along the top wire to node A; R2 from node A down to the bottom wire; from node A a diode with forward drop VD (anode at A) to the right, then R3 down to the bottom wire. Annotated: I2 down through R2, I3 through the diode and R3, voltages V1, V2, V3 and the source voltage Vs, each plus where the current enters, and two clockwise loops.">
  <path class="sch" d="M50 97V40H110M170 40H270M330 40H410V85M410 145V190H50V133M230 40V85M230 145V190 ${resH(110, 40)} ${resV(230, 85)} ${resV(410, 85)}"/>${isrc(50, 115)}${diodeH(270, 40)}
  <circle class="dot" cx="230" cy="40" r="3.5"/><circle class="dot" cx="230" cy="190" r="3.5"/>${txt(222, 30, 'A')}
  ${txt(8, 120, 'Is')}${txt(128, 24, 'R1')}${txt(246, 124, 'R2')}${txt(424, 124, 'R3')}${txt(286, 20, 'VD')}
  ${txt(112, 64, '+', 'cb')}${txt(132, 68, 'V1', 'cb')}${txt(160, 64, '−', 'cb')}${txt(210, 98, '+', 'cb')}${txt(196, 122, 'V2', 'cb')}${txt(210, 148, '−', 'cb')}
  ${txt(390, 98, '+', 'cb')}${txt(378, 122, 'V3', 'cb')}${txt(390, 148, '−', 'cb')}${txt(274, 64, '+', 'cb')}${txt(318, 64, '−', 'cb')}
  ${txt(74, 98, '+', 'cc')}${txt(72, 122, 'Vs', 'cc')}${txt(74, 148, '−', 'cc')}
  ${arD(256, 52, 18)}${txt(262, 72, 'I2', 'ca')}${arR(346, 26, 24, 'a')}${txt(350, 20, 'I3', 'ca')}
  <path class="ax" d="M128 134a20 16 0 1 1 28 8"/>${txt(124, 172, 'loop 1', 'svgtxt')}<path class="ax" d="M310 134a20 16 0 1 1 28 8"/>${txt(306, 172, 'loop 2', 'svgtxt')}
</svg>`;

const BRIDGE_SVG = String.raw`<svg viewBox="0 0 460 300" role="img" aria-label="Bridge circuit: 12 V source; left node L, top node T, bottom node B, right node R. 10 ohm from L to T, 20 ohm from L to B, 30 ohm from T to R, 40 ohm from B to R, R5 from T down to B. Currents I1 to I5 and source current I marked.">
  <path class="sch" d="M90 130 H40 V270 H196 M206 270 H410 V130 H330"/>
  <path class="sch" d="M196 254 V286 M206 262 V278"/>
  <text class="sch-t" x="180" y="252">+</text><text class="sch-t" x="222" y="262">12 V</text>
  <g transform="translate(150,85) rotate(-36.87)"><path class="sch" d="M-75 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H75"/></g>
  <g transform="translate(270,85) rotate(36.87)"><path class="sch" d="M-75 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H75"/></g>
  <g transform="translate(150,175) rotate(36.87)"><path class="sch" d="M-75 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H75"/></g>
  <g transform="translate(270,175) rotate(-36.87)"><path class="sch" d="M-75 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H75"/></g>
  <path class="sch" d="M210 40 V106 l-7 4 l14 8 l-14 8 l14 8 l-14 8 l14 8 l-7 4 V220"/>
  <circle class="dot" cx="90" cy="130" r="3.5"/><circle class="dot" cx="210" cy="40" r="3.5"/><circle class="dot" cx="210" cy="220" r="3.5"/><circle class="dot" cx="330" cy="130" r="3.5"/>
  <text class="sch-t" x="82" y="120" text-anchor="end">L</text><text class="sch-t" x="210" y="28" text-anchor="middle">T</text><text class="sch-t" x="210" y="242" text-anchor="middle">B</text><text class="sch-t" x="338" y="120">R</text>
  <text class="sch-t" x="142" y="62" text-anchor="end">10 Ω</text><text class="sch-t" x="288" y="66">30 Ω</text>
  <text class="sch-t" x="140" y="204" text-anchor="end">20 Ω</text><text class="sch-t" x="292" y="200">40 Ω</text>
  <text class="sch-t" x="198" y="134" text-anchor="end">R5</text>
  <path class="sa" style="stroke-width:2;fill:none" d="M97 105 L117 90"/><polygon class="fa" points="114,85 123,86 120,94"/><text class="ca" x="98" y="88" text-anchor="end" style="font-family:var(--f-mono);font-size:13px">I1</text>
  <path class="sb" style="stroke-width:2;fill:none" d="M236 39 L256 54"/><polygon class="fb" points="252,58 262,58 258,50"/><text class="cb" x="262" y="44" style="font-family:var(--f-mono);font-size:13px">I3</text>
  <path class="sc" style="stroke-width:2;fill:none" d="M96 155 L116 170"/><polygon class="fc" points="112,174 122,174 118,166"/><text class="cc" x="94" y="178" text-anchor="end" style="font-family:var(--f-mono);font-size:13px">I2</text>
  <path class="sc" style="stroke-width:2;fill:none" d="M236 221 L256 206"/><polygon class="fc" points="253,201 262,202 259,210"/><text class="cc" x="260" y="228" style="font-family:var(--f-mono);font-size:13px">I4</text>
  <path class="sg" style="stroke-width:2;fill:none" d="M228 108 V140"/><polygon class="fg" points="223,140 228,150 233,140"/><text class="cg" x="236" y="134" style="font-family:var(--f-mono);font-size:13px">I5</text>
  <path class="ax" style="stroke-width:2" d="M26 222 V188"/><polygon class="dot" points="21,190 26,180 31,190"/><text class="sch-t" x="18" y="210" text-anchor="end">I</text>
</svg>`;

// The same bridge with the middle resistor taken out (lecture: each side becomes a divider).
const BRIDGE_NO_R5_SVG = BRIDGE_SVG.split('\n').filter((l) => !/M210 40 V106|>R5<|>I5</.test(l)).join('\n')
  .replace('R5 from T down to B. Currents I1 to I5', 'no resistor between T and B. Currents I1 to I4');

// Bridge colours follow the figure: I1 blue, I2 amber, I3 pink, I5 green; I4 (amber in the figure) is orange in the equations so it can be told apart from I2.
const BRIDGE_COLORS = { It: 8, Ia: 1, Ib: 7, Ic: 6, Id: 2, Ie: 3, w: 5 };

const sub1 = (label, from, to, arrows, why) => ({ kind: 'sub', label, from, to, arrows, why });

const KCLC = { Ia: 1, Ib: 2, Ic: 3, Id: 6, Ie: 5, n: 8, k: 4 };
const KVLC = { Vs: 1, A: 2, B: 3, Ra: 2, Rb: 3, I: 5, v: 4 };

// ───────────────────────────── Lesson 1 ─────────────────────────────
const L_LAWS = {
  id: 'kirchhoff-laws',
  title: "Kirchhoff's current and voltage laws",
  blocks: [
    // 0
    { type: 'figure', svg: KCL_SVG, caption: S`A node with five branches: $I_1$, $I_2$, $I_5$ drawn in, $I_3$, $I_4$ drawn out.` },
    // 1
    { type: 'callout', kind: 'def', title: "Kirchhoff's laws (slides 28–29)", html: S`<p><b>KCL:</b> the algebraic sum of the currents at a junction is zero, $\sum_k i_k = 0$ (in counted $+$, out counted $-$). A positive result means the current flows as drawn; a negative result means it flows the opposite way.</p><p><b>KVL:</b> in any closed loop the algebraic sum of the voltages is zero, $\sum_k v_k = 0$: the EMFs applied add up to the voltage drops. Sign rule (slide 30): current into the $+$ end of a resistor gives $v = Ri$; current into the $-$ end gives $v = -Ri$.</p>` },
    // 2
    { type: 'derive', title: 'With numbers: KCL at node A', given: S`\T{Ia-0}{I_1} = 5\text{ A},\ \T{Ib-0}{I_2} = 3\text{ A in};\quad \T{Ic-0}{I_3} = 4\text{ A},\ \T{Id-0}{I_4} = 2\text{ A out}`, colors: KCLC, steps: [
      { kind: 'start', label: 'Sum of the currents, in counted +, out counted −', from: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} + \T{Ie-1}{I_5} - \T{Ic-1}{I_3} - \T{Id-1}{I_4} = 0`, to: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} + \T{Ie-1}{I_5} - \T{Ic-1}{I_3} - \T{Id-1}{I_4} = 0`,
        why: S`$I_5$ is drawn flowing in, so it gets a $+$ even though it is unknown.` },
      { kind: 'sub', label: 'Put in the four known currents', from: S`\T{Ia-x}{I_1} + \T{Ib-x}{I_2} + I_5 - \T{Ic-x}{I_3} - \T{Id-x}{I_4} = 0\qquad I_1 = \T{Ia-1}{5},\ I_2 = \T{Ib-1}{3},\ I_3 = \T{Ic-1}{4},\ I_4 = \T{Id-1}{2}`,
        to: S`\T{Ia-1}{5} + \T{Ib-1}{3} + I_5 - \T{Ic-1}{4} - \T{Id-1}{2} = 0`, arrows: { 'Ia-1': 'I1', 'Ib-1': 'I2', 'Ic-1': 'I3', 'Id-1': 'I4' }, why: 'Each number keeps the colour of its current.' },
      { kind: 'calc', label: S`Numbers with numbers: $5 + 3 - 4 - 2 = 2$`, from: S`\T{n-1}{5} + \T{n-2}{3} + I_5 \T{n-3}{- 4} \T{n-4}{- 2} = 0`, to: S`\T{n-5}{2} + I_5 = 0`, map: { 'n-1': ['n-5'], 'n-2': ['n-5'], 'n-3': ['n-5'], 'n-4': ['n-5'] },
        why: 'Collect the known numbers into one.' },
      { kind: 'both', label: S`Both sides $-2$`, from: S`\T{k-1}{2} + \T{Ie-1}{I_5} = 0`, to: S`\T{Ie-1}{I_5} = \T{k-1}{-2}\text{ A}`, arrows: { 'k-1': '− 2 on both sides' },
        why: S`Subtracting 2 from both sides removes it on the left and leaves $-2$ on the right.` },
      { kind: 'check', label: 'In = out with the answer', from: S`I_1 + I_2 + I_5 = I_3 + I_4`, to: S`5 + 3 + (-2) = 6 = 4 + 2\ \checkmark`,
        why: S`Negative: $I_5$ really flows <b>out</b> of node A, 2 A, opposite to its arrow.` },
    ] },
    // 3
    { type: 'figure', svg: SIGN_SVG, caption: S`Slide 30: current into the $+$ end gives $v = Ri$; into the $-$ end, $v = -Ri$.` },
    // 4
    { type: 'figure', svg: KVL_SVG, caption: S`A loop with the source $V_s$ and three resistors; the current $I$ flows clockwise.` },
    // 5
    { type: 'derive', title: 'With numbers: KVL around the loop', given: S`\T{Vs-0}{V_s} = 12\text{ V},\quad \T{I-0}{I} = 2\text{ A},\quad \T{Ra-0}{R_1} = 2\ \Omega,\quad \T{Rb-0}{R_2} = 3\ \Omega`, colors: KVLC, steps: [
      { kind: 'start', label: 'Walk the loop clockwise: source up, three drops', from: S`\T{Vs-1}{V_s} - \T{A-1}{V_1} - \T{B-1}{V_2} - \T{v-1}{V_3} = 0`, to: S`\T{Vs-1}{V_s} - \T{A-1}{V_1} - \T{B-1}{V_2} - \T{v-1}{V_3} = 0`,
        why: S`Through the source from $-$ to $+$: $+V_s$. Through each resistor along its current, from $+$ to $-$: a drop, $-V$.` },
      { kind: 'sub', label: S`Ohm: $V_1 = R_1 I$, $V_2 = R_2 I$`, from: S`V_s - \T{A-x}{V_1} - \T{B-x}{V_2} - V_3 = 0\qquad V_1 = \T{A-1}{R_1 I},\ V_2 = \T{B-1}{R_2 I}`, to: S`V_s - \T{A-1}{R_1 I} - \T{B-1}{R_2 I} - V_3 = 0`, arrows: { 'A-1': 'V1 = R1 I', 'B-1': 'V2 = R2 I' },
        why: 'The current enters each resistor at its + end, so v = R i.' },
      { kind: 'sub', label: 'Put in the values', from: S`\T{Vs-x}{V_s} - \T{Ra-x}{R_1}\,\T{I-x}{I} - \T{Rb-x}{R_2}\,\T{I-y}{I} - V_3 = 0\qquad V_s = \T{Vs-1}{12},\ R_1 = \T{Ra-1}{2},\ R_2 = \T{Rb-1}{3},\ I = \T{I-1}{2}`,
        to: S`\T{Vs-1}{12} - \T{Ra-1}{2}\cdot\T{I-1}{2} - \T{Rb-1}{3}\cdot\T{I-2}{2} - V_3 = 0`, map: { 'I-1': ['I-1', 'I-2'] }, arrows: { 'Vs-1': 'Vs', 'Ra-1': 'R1', 'Rb-1': 'R2', 'I-1': 'I twice' },
        why: 'The same current flows through every part of the loop.' },
      { kind: 'calc', label: S`$2\cdot 2 = 4$ and $3\cdot 2 = 6$`, to: S`12 - 4 - 6 - V_3 = 0`, why: 'The two known drops: 4 V and 6 V.' },
      { kind: 'calc', label: S`$12 - 4 - 6 = 2$`, to: S`2 - V_3 = 0`, why: 'Numbers with numbers.' },
      { kind: 'both', label: S`Both sides $+V_3$`, from: S`2 - \T{v-1}{V_3} = 0`, to: S`2 = \T{v-1}{V_3}`, arrows: { 'v-1': '+ V3 on both sides' },
        why: S`Adding $V_3$ to both sides cancels it on the left; $V_3 = 2$ V.` },
      { kind: 'result', label: S`Ohm backwards: $R_3 = V_3 / I$`, from: S`R_3 = \frac{V_3}{I}`, to: S`R_3 = \frac{2}{2} = 1\ \Omega`, why: 'The third resistor must be 1 Ω.' },
      { kind: 'check', label: 'The drops add up to the source', from: S`V_1 + V_2 + V_3`, to: S`4 + 6 + 2 = 12\text{ V} = V_s\ \checkmark`, why: 'The EMF applied equals the sum of the drops.' },
    ] },
    // 6
    { type: 'guided', title: 'Your turn: a node and a loop', problem: S`(i) Same node as the figure: $I_1 = 4$ A, $I_2 = 1$ A, $I_5 = 2$ A flow in, $I_3 = 3$ A flows out. Find $I_4$ (arrow drawn out). (ii) Same loop as the figure: $V_s = 24$ V, $I = 2$ A, $R_1 = 3\ \Omega$, $R_2 = 5\ \Omega$. Find $V_3$ and $R_3$.`, steps: [
      { prompt: S`(i) The KCL sum: which equation is right?`, ask: { kind: 'choice', choices: [S`$4 + 1 + 2 + 3 + I_4 = 0$`, S`$4 + 1 + 2 - 3 - I_4 = 0$`, S`$4 - 1 - 2 + 3 - I_4 = 0$`, S`$I_4 = 4 + 1 + 2 + 3$`], answer: 1 }, hint: 'In counted +, out counted −. I3 and I4 are drawn flowing out.', reveal: S`$4 + 1 + 2 - 3 - I_4 = 0$.` },
      { prompt: S`$I_4$ in A.`, ask: { kind: 'numeric', answer: '4', tol: 0.01, label: 'I4 =' }, hint: S`$4 + 1 + 2 - 3 = 4$, so $4 - I_4 = 0$; add $I_4$ to both sides.`, reveal: S`$I_4 = 4$ A. Positive: it flows out, as drawn.` },
      { prompt: S`(ii) $V_3$ from $V_s - R_1 I - R_2 I - V_3 = 0$, in V.`, ask: { kind: 'numeric', answer: '8', tol: 0.01, label: 'V3 =' }, hint: S`$24 - 3\cdot 2 - 5\cdot 2 = 24 - 6 - 10$.`, reveal: S`$8 - V_3 = 0$, so $V_3 = 8$ V.` },
      { prompt: S`$R_3 = V_3 / I$, in Ω.`, ask: { kind: 'numeric', answer: '4', tol: 0.01, label: 'R3 =' }, hint: S`$8 / 2$.`, reveal: S`$R_3 = 4\ \Omega$. Check: $6 + 10 + 8 = 24$ V ✓.` },
    ], finale: 'KCL: in plus, out minus, sum zero. KVL: source up, drops down, sum zero.' },
    // 7
    { type: 'quiz', question: S`KCL gives $I_5 = -2$ A for a current drawn flowing into a node. This means`, choices: ['The calculation is wrong', 'A current of 2 A flows out of the node', 'The node stores 2 A', 'The current is AC'], answer: 1,
      explain: 'Directions are assumed; a negative result reverses the arrow: 2 A flows out.' },
  ],
  lecture: [
    { say: "Ohm's law handles one resistor. For a whole circuit you need Kirchhoff's two laws: one for the currents that meet at a node, one for the voltages around a loop. With them you can solve every circuit in this course.",
      show: { type: 'board', title: 'Analysis tools', html: 'KCL: currents at a node<br>KVL: voltages around a loop' } },
    { say: 'Here is a junction, node A, with five branches. The currents I 1, I 2 and I 5 are drawn flowing in; the currents I 3 and I 4 flowing out.', clear: true, show: 0 },
    { say: "Kirchhoff's current law: the algebraic sum of the currents at a junction is zero. Count the currents flowing in as plus and those flowing out as minus. Charge cannot pile up at a node: what comes in goes out.",
      show: { type: 'board', title: 'KCL', tex: S`\sum_{k=1}^{n} i_k = 0` } },
    { say: 'The arrows are only assumptions. If a current comes out positive, it flows the way its arrow points; if it comes out negative, it flows the other way.',
      write: { html: 'positive: as drawn · negative: opposite' } },
    { say: 'With numbers: the current I 1 of 5 amps and the current I 2 of 3 amps flow in; the current I 3 of 4 amps and the current I 4 of 2 amps flow out. Find the current I 5. Write the sum: the currents in with a plus, the currents out with a minus, equal to zero.', clear: true, show: 2, step: 0 },
    { say: 'Put in the four known currents.', step: 1,
      moves: { 'Ia-1': '5 amps takes the place of the current I 1.', 'Ib-1': '3 amps takes the place of the current I 2.', 'Ic-1': '4 amps takes the place of the current I 3.', 'Id-1': '2 amps takes the place of the current I 4.' } },
    { say: 'Collect the numbers: 5 plus 3 minus 4 minus 2 is 2.', step: 2 },
    { say: 'Subtract 2 from both sides: the current I 5 is minus 2 amps.', step: 3,
      moves: { 'k-1': 'The 2 leaves the left side and arrives on the right as minus 2.' } },
    { say: 'Negative: the current I 5 really flows out of node A, 2 amps. Check: in, 5 plus 3 minus 2 is 6; out, 4 plus 2 is 6.', step: 4 },
    { say: "Kirchhoff's voltage law: around any closed loop, the algebraic sum of the voltages is zero. In the slide's words, the E M Fs applied add up to the voltage drops.", clear: true,
      show: { type: 'board', title: 'KVL', tex: S`\sum_{k=1}^{n} v_k = 0` } },
    { say: 'Signs first, from slide 30. When the current i flows into the plus end of a resistor R, the voltage v is equal to R times i. When it flows the other way, the voltage v is equal to minus R times i.', show: 3 },
    { say: 'Here is a loop: a source V s and three resistors R 1, R 2 and R 3, with the current I flowing clockwise. Each resistor voltage is marked plus where the current enters.', clear: true, show: 4 },
    { say: 'Walk once around the loop clockwise. Through the source from minus to plus you gain the source voltage V s; through each resistor along its current you drop its voltage. The sum is zero.', show: 5, step: 0 },
    { say: "Ohm's law for the first two resistors: the voltage V 1 is resistor R 1 times the current I, and the voltage V 2 is resistor R 2 times the current I.", step: 1,
      moves: { 'A-1': 'Resistor R 1 times the current I takes the place of the voltage V 1.', 'B-1': 'Resistor R 2 times the current I takes the place of the voltage V 2.' } },
    { say: 'With numbers: a source voltage V s of 12 volts, a current I of 2 amps, resistor R 1 of 2 ohms and resistor R 2 of 3 ohms.', step: 2,
      moves: { 'Vs-1': '12 volts takes the place of the source voltage V s.', 'Ra-1': '2 ohms takes the place of resistor R 1.', 'Rb-1': '3 ohms takes the place of resistor R 2.', 'I-1': '2 amps goes into both places where the current I stood.' } },
    { say: '2 times 2 is 4, and 3 times 2 is 6: the two known drops.', step: 3 },
    { say: '12 minus 4 minus 6 is 2.', step: 4 },
    { say: 'Add the voltage V 3 to both sides: the voltage V 3 is 2 volts.', step: 5,
      moves: { 'v-1': 'Minus V 3 leaves the left side and arrives on the right as plus V 3.' } },
    { say: "Ohm's law backwards: resistor R 3 is the voltage V 3 divided by the current I, 2 over 2, which is 1 ohm.", step: 6 },
    { say: 'Check: the drops, 4 plus 6 plus 2, add up to the 12 volts of the source voltage V s.', step: 7 },
    { say: 'Your turn: a node and a loop, with new numbers.', clear: true, show: 6 },
    { say: 'Well done. The current I 4 came out at plus 4 amps, as drawn, and resistor R 3 is 4 ohms.' },
    { say: 'A quick one on signs.', show: 7 },
    { say: 'Right: a negative result just reverses the arrow. Nothing is wrong.' },
    { say: "To sum up: at a node the currents sum to zero, and around a loop the voltages sum to zero. A negative answer means the real direction is opposite to the arrow.", clear: true,
      show: { type: 'board', title: "Kirchhoff's laws", tex: S`\sum_k i_k = 0,\qquad \sum_k v_k = 0`, html: 'negative = opposite to the arrow' } },
  ],
};

// ───────────────────────────── Lesson 2 ─────────────────────────────
const L_METHOD = {
  id: 'method',
  title: 'The method of circuit analysis (slide 31)',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Method (slide 30): (1) identify nodes, assume branch currents and voltage loops; (2) write KCL at each node; (3) write KVL for each independent loop; (4) substitute the current equations into the loop equations; (5) solve. You never need to guess directions correctly: if a current comes out negative, the real current flows opposite to your arrow.</p>` },
    // 1
    { type: 'table', head: ['Writing KVL: walk the loop and add', 'Sign'], rows: [
      ['Through a source from − to +', S`$+V$ (lifted up)`],
      ['Through a source from + to −', S`$-V$`],
      ['Through a resistor in the direction of its assumed current', S`$-IR$ (dropped)`],
      ['Through a resistor against its assumed current', S`$+IR$`],
      ['Back at the start', S`total $= 0$`],
    ] },
    // 2
    { type: 'figure', svg: SLIDE31_SVG, caption: S`Slide 31. At node B: $I_1$ (blue) and $I_2$ (pink) flow in, $I_3$ (green) flows out down through R1.` },
    // 3
    { type: 'derive', title: 'Slide 31: write the equations, then solve', colors: { Ia: 1, Ib: 6, Ic: 3, w: 5, k: 8, n: 4 }, steps: [
      { kind: 'start', label: 'KCL at node B: in = out, written as a sum equal to zero', from: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} = \T{Ic-1}{I_3}`, to: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} - \T{Ic-1}{I_3} = 0\qquad(1)`, arrows: { 'Ic-1': '− I3 on both sides' },
        why: S`Currents into B counted $+$, out of B counted $-$. Subtracting $I_3$ from both sides turns "in = out" into "sum = 0".` },
      { kind: 'start', label: 'KVL loop 1 (A → B → D → A)', from: S`\T{w-1}{(\text{up through }V_1)} + \T{w-2}{(\text{down through }R_1\text{ along }I_3)} = 0`, to: S`\T{w-1}{V_1}\T{w-2}{- R_1\,\T{Ic-1}{I_3}} = 0\qquad(2)`,
        why: S`Up through V1 (− to +): $+V_1$. Down through R1 along $I_3$: $-R_1I_3$. Three unknowns need three equations: two loops plus one node.` },
      { kind: 'start', label: 'KVL loop 2 (C → B → D → C)', from: S`\T{w-1}{(\text{up }V_2)} + \T{w-2}{(R_3\text{ along }I_2)} + \T{w-3}{(R_2\text{ along }I_2)} + \T{w-4}{(R_1\text{ along }I_3)} = 0`, to: S`\T{w-1}{V_2}\T{w-2}{- R_3\,\T{Ib-1}{I_2}}\T{w-3}{- R_2\,\T{Ib-2}{I_2}}\T{w-4}{- R_1\,\T{Ic-1}{I_3}} = 0\qquad(3)`,
        why: S`Up through V2: $+V_2$. R3 and R2 along $I_2$: two drops. R1 along $I_3$: a drop.` },
      { kind: 'both', label: S`Solve (2) first: both sides $+R_1I_3$`, from: S`V_1 - \T{Ic-1}{R_1I_3} = 0`, to: S`V_1 = \T{Ic-1}{R_1I_3}`, arrows: { 'Ic-1': '+ R1 I3 on both sides' },
        why: S`Start with the equation that has the fewest unknowns: (2) has only $I_3$.` },
      { kind: 'both', label: S`Both sides $\div R_1$`, from: S`V_1 = \T{k-1}{R_1}\,\T{Ic-1}{I_3}`, to: S`\frac{V_1}{\T{k-1}{R_1}} = \T{Ic-1}{I_3}`, arrows: { 'k-1': '÷ R1 on both sides' }, why: S`Dividing both sides by $R_1$ leaves $I_3$ alone.` },
      { kind: 'calc', label: S`$V_1 = 20$ V, $R_1 = 10\ \Omega$`, to: S`\T{Ic-1}{I_3} = \frac{20}{10} = 2\text{ A}`, why: S`Ohm's law on R1: it has the full 20 V of V1 across it.` },
      { kind: 'sub', label: 'Component values into (3)', from: S`\T{k-1}{V_2} - \T{k-2}{R_3}\,I_2 - \T{k-3}{R_2}\,I_2 - \T{k-4}{R_1}\,I_3 = 0`, to: S`\T{k-1}{100} - \T{k-2}{20}\,I_2 - \T{k-3}{5}\,I_2 - \T{k-4}{10}\,I_3 = 0`,
        why: S`$V_2 = 100$ V, $R_3 = 20\ \Omega$, $R_2 = 5\ \Omega$, $R_1 = 10\ \Omega$.` },
      { kind: 'sub', label: S`$I_3 = 2$ into (3)`, from: S`100 - 20\,I_2 - 5\,I_2 - 10\,\T{Ic-1}{I_3} = 0\qquad I_3 = \T{Ic-2}{2}`, to: S`100 - 20\,I_2 - 5\,I_2 - 10\cdot\T{Ic-2}{2} = 0`, arrows: { 'Ic-2': 'I3 = 2 A' }, why: S`Now only $I_2$ is unknown.` },
      { kind: 'calc', label: S`$10\cdot 2 = 20$`, to: S`100 - 20\,I_2 - 5\,I_2 - 20 = 0`, why: 'Multiply out the known product.' },
      { kind: 'calc', label: S`Numbers with numbers: $100 - 20 = 80$`, from: S`\T{n-1}{100} - 20\,I_2 - 5\,I_2\T{n-2}{- 20} = 0`, to: S`\T{n-3}{80} - 20\,I_2 - 5\,I_2 = 0`, map: { 'n-1': ['n-3'], 'n-2': ['n-3'] }, arrows: { 'n-2': '100 − 20' }, why: 'Collect like terms: numbers with numbers.' },
      { kind: 'calc', label: S`$I_2$-terms with $I_2$-terms: $-20I_2 - 5I_2 = -25I_2$`, from: S`80\T{Ib-1}{- 20\,I_2}\T{Ib-2}{- 5\,I_2} = 0`, to: S`80\T{Ib-3}{- 25\,I_2} = 0`, map: { 'Ib-1': ['Ib-3'], 'Ib-2': ['Ib-3'] }, arrows: { 'Ib-2': '−20 − 5 = −25' },
        why: S`Both terms are a number times $I_2$, so the numbers add.` },
      { kind: 'both', label: S`Both sides $+25I_2$`, from: S`80 - \T{Ib-1}{25\,I_2} = 0`, to: S`80 = \T{Ib-1}{25\,I_2}`, arrows: { 'Ib-1': '+ 25 I2 on both sides' }, why: S`Adding $25I_2$ cancels it on the left and makes it appear on the right with a $+$.` },
      { kind: 'both', label: S`Both sides $\div 25$`, from: S`80 = \T{k-1}{25}\,\T{Ib-1}{I_2}`, to: S`\frac{80}{\T{k-1}{25}} = \T{Ib-1}{I_2}`, arrows: { 'k-1': '÷ 25 on both sides' }, why: S`Frees $I_2$.` },
      { kind: 'calc', label: S`$80\div 25$`, to: S`\T{Ib-1}{I_2} = 3.2\text{ A}`, why: S`Positive: $I_2$ flows the way its arrow points.` },
      { kind: 'both', label: S`Rearrange (1): both sides $+I_3$`, from: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} - \T{Ic-1}{I_3} = 0`, to: S`\T{Ia-1}{I_1} + \T{Ib-1}{I_2} = \T{Ic-1}{I_3}`, arrows: { 'Ic-1': '+ I3 on both sides' }, why: 'Back to "in = out" at node B.' },
      { kind: 'both', label: S`Both sides $-I_2$`, to: S`\T{Ia-1}{I_1} = \T{Ic-1}{I_3} - \T{Ib-1}{I_2}`, arrows: { 'Ib-1': '− I2 on both sides' }, why: S`Subtracting $I_2$ from both sides leaves $I_1$ alone; $I_2$ reappears on the right with a minus.` },
      { kind: 'sub', label: S`$I_3 = 2$, $I_2 = 3.2$`, from: S`\T{Ia-1}{I_1} = \T{Ic-1}{I_3} - \T{Ib-1}{I_2}\qquad I_3 = \T{Ic-2}{2},\quad I_2 = \T{Ib-2}{3.2}`, to: S`\T{Ia-1}{I_1} = \T{Ic-2}{2} - \T{Ib-2}{3.2} = -1.2\text{ A}`, arrows: { 'Ic-2': '', 'Ib-2': '' },
        why: S`Negative: the real current flows B → A, into the + terminal of V1. V1 is being charged by V2.` },
      { kind: 'result', label: "Ohm's law on each resistor", from: S`V_R = R\,I`, to: S`V_{R1} = 10\cdot 2 = 20\text{ V},\quad V_{R2} = 5\cdot 3.2 = 16\text{ V},\quad V_{R3} = 20\cdot 3.2 = 64\text{ V}`,
        why: "Each resistor's voltage is its resistance times its own current." },
      { kind: 'check', label: 'Check loop 2', from: S`V_2 = V_{R3} + V_{R2} + V_{R1}`, to: S`100 = 64 + 16 + 20\text{ V}\ \checkmark`, why: 'The three drops in loop 2 add up to the source voltage, so the currents are right.' },
    ] },
    // 4
    { type: 'guided', title: 'Your turn: the slide-31 circuit with new sources', problem: S`Same circuit and arrows as slide 31 ($R_1 = 10\ \Omega$, $R_2 = 5\ \Omega$, $R_3 = 20\ \Omega$), but now $V_1 = 30$ V and $V_2 = 80$ V. Find $I_3$, $I_2$ and $I_1$ in the same order as the worked example: the equation with the fewest unknowns first.`, steps: [
      { prompt: S`<b>Loop 1</b> reads $V_1 - R_1I_3 = 0$, here $30 - 10\,I_3 = 0$. Solve it: $I_3$ in A.`, ask: { kind: 'numeric', answer: '3', label: 'I3 =' }, hint: S`Add $10I_3$ to both sides, then divide both sides by $10$.`, reveal: S`$30 = 10\,I_3\;\Rightarrow\;I_3 = \frac{30}{10} = 3$ A.` },
      { prompt: S`<b>Loop 2</b> with the values and $I_3 = 3$ A put in:`, show: S`$80 - 20\,I_2 - 5\,I_2 - 10\cdot 3 = 0$`, why: S`Same loop as equation (3); only $V_2$ changed. Now only $I_2$ is unknown.` },
      { prompt: S`Collect like terms and solve for $I_2$ in A.`, ask: { kind: 'numeric', answer: '2', label: 'I2 =' }, hint: S`Numbers: $80 - 30 = 50$. $I_2$-terms: $-20I_2 - 5I_2 = -25I_2$. So $50 - 25I_2 = 0$.`, reveal: S`$50 - 25\,I_2 = 0\;\Rightarrow\;50 = 25\,I_2\;\Rightarrow\;I_2 = \frac{50}{25} = 2$ A.` },
      { prompt: S`<b>Node B</b>: $I_1 + I_2 = I_3$. Find $I_1$ in A.`, ask: { kind: 'numeric', answer: '1', label: 'I1 =' }, hint: S`Subtract $I_2$ from both sides: $I_1 = I_3 - I_2$.`, reveal: S`$I_1 = I_3 - I_2 = 3 - 2 = 1$ A. Positive this time: $I_1$ flows A → B as drawn.` },
      { prompt: '<b>Check loop 2</b> with the drops on each resistor:', show: S`$V_{R3} + V_{R2} + V_{R1} = 20\cdot 2 + 5\cdot 2 + 10\cdot 3 = 40 + 10 + 30 = 80\text{ V} = V_2\ \checkmark$`, why: 'The drops add up to the source voltage, so the currents are right.' },
    ], finale: S`Same order as the worked example: the one-unknown loop, then the other loop, then KCL. With the smaller $V_2$ the current in V1 changes direction.` },
    // 5
    { type: 'quiz', question: S`Solving KCL/KVL gives $I_1 = -1.2$ A. This means`, choices: ['The calculation is wrong', 'The real current is 1.2 A opposite to the assumed arrow', 'The current is AC', 'The branch carries no power'], answer: 1,
      explain: 'Directions are assumed first; a negative result just reverses the arrow.' },
  ],
  lecture: [
    { say: "Lecture 2 gives a five-step recipe that solves any circuit with Kirchhoff's laws. One: identify the nodes, assume the branch currents and pick the loops. Two: K C L at each node. Three: K V L around each independent loop. Four: substitute. Five: solve.",
      show: { type: 'board', title: 'The method', html: '1. nodes, currents, loops<br>2. KCL at each node<br>3. KVL around each loop<br>4. substitute<br>5. solve' } },
    { say: 'For K V L you walk around the loop and add up the voltages. Through a source from minus to plus, you are lifted: plus its voltage. Through a resistor along its assumed current, you drop: minus I R. Against its current: plus I R.', clear: true, show: 1 },
    { say: 'Here is the slide 31 example: a source V 1 of 20 volts, a source V 2 of 100 volts, resistor R 1 of 10 ohms down the middle, and resistors R 2 of 5 ohms and R 3 of 20 ohms along the top. Step one: the currents I 1 and I 2 flow into node B, and the current I 3 flows out, down through resistor R 1.', clear: true, show: 2 },
    { say: 'Step two, K C L at node B: the current I 1 plus the current I 2 is equal to the current I 3. Subtract the current I 3 from both sides to write it as a sum equal to zero. That is equation 1.', show: 3, step: 0,
      moves: { 'Ic-1': 'The current I 3 leaves the right side and arrives on the left as minus I 3.' } },
    { say: 'Step three, K V L around loop 1, from A to B to D and back. Up through source V 1 gives plus V 1. Down through resistor R 1, along the current I 3, gives minus R 1 times I 3. That is equation 2.', step: 1 },
    { say: 'Loop 2, from C to B to D. Up through source V 2 gives plus V 2, then three drops: resistors R 3 and R 2 along the current I 2, and resistor R 1 along the current I 3. That is equation 3.', step: 2 },
    { say: 'Three unknowns, three equations. Now solve, starting with the equation with the fewest unknowns: equation 2 has only the current I 3. Add R 1 times I 3 to both sides.', step: 3,
      moves: { 'Ic-1': 'Minus R 1 I 3 leaves the left side and arrives on the right as plus R 1 I 3.' } },
    { say: 'Divide both sides by resistor R 1.', step: 4,
      moves: { 'k-1': 'Resistor R 1 leaves the right side and goes under the source voltage V 1 on the left.' } },
    { say: 'Put in the source voltage V 1 of 20 volts and resistor R 1 of 10 ohms: the current I 3 is 20 over 10, which is 2 amps.', step: 5 },
    { say: 'Now equation 3. Put in the component values: 100 volts, 20 ohms, 5 ohms and 10 ohms.', step: 6 },
    { say: 'And put in the current I 3 of 2 amps. Now only the current I 2 is unknown.', step: 7,
      moves: { 'Ic-2': 'The 2 amps slides into the place of the current I 3.' } },
    { say: 'Multiply out: 10 times 2 is 20.', step: 8 },
    { say: 'Collect the numbers: 100 minus 20 is 80.', step: 9,
      moves: { 'n-2': 'The minus 20 joins the 100, and together they become 80.' } },
    { say: 'Collect the current I 2 terms: minus 20 I 2 minus 5 I 2 is minus 25 I 2.', step: 10,
      moves: { 'Ib-2': 'The minus 5 I 2 merges with the minus 20 I 2, and they become minus 25 I 2.' } },
    { say: 'Add 25 times the current I 2 to both sides.', step: 11,
      moves: { 'Ib-1': 'Minus 25 I 2 leaves the left side and arrives on the right as plus 25 I 2.' } },
    { say: 'Divide both sides by 25.', step: 12,
      moves: { 'k-1': 'The 25 goes under the 80 on the left.' } },
    { say: '80 over 25: the current I 2 is 3.2 amps. Positive, so it flows the way its arrow points.', step: 13 },
    { say: 'Back to node B for the last current. Add the current I 3 to both sides, to get in equals out again.', step: 14,
      moves: { 'Ic-1': 'Minus I 3 leaves the left side and arrives on the right as plus I 3.' } },
    { say: 'Subtract the current I 2 from both sides, so that the current I 1 stands alone.', step: 15,
      moves: { 'Ib-1': 'The current I 2 leaves the left side and arrives on the right with a minus sign.' } },
    { say: 'Put in the two currents we found: the current I 1 is 2 minus 3.2, which is minus 1.2 amps.', step: 16,
      moves: { 'Ic-2': 'The 2 amps takes the place of the current I 3.', 'Ib-2': 'And the 3.2 amps takes the place of the current I 2.' } },
    { say: 'Negative! The real current flows from B to A, into the plus terminal of source V 1: the 100 volt source is charging the 20 volt one.',
      write: S`I_1 = -1.2\text{ A}:\ \text{B}\to\text{A}` },
    { say: "Ohm's law on each resistor gives its voltage: 20 volts on resistor R 1, 16 volts on resistor R 2, and 64 volts on resistor R 3.", step: 17 },
    { say: 'Check loop 2: 64 plus 16 plus 20 is 100 volts, the source voltage V 2. So the currents are right.', step: 18 },
    { say: 'Your turn: the same circuit, but now source V 1 is 30 volts and source V 2 is 80 volts. Same order: the loop with one unknown first.', clear: true, show: 4 },
    { say: 'Well done. The current I 3 is 3 amps and the current I 2 is 2 amps, and this time the current I 1 is plus 1 amp: with the smaller source V 2, the current in source V 1 changes direction.' },
    { say: 'A quick check on negative currents.', show: 5 },
    { say: 'Right: a negative result just means the real current flows opposite to your arrow.' },
    { say: "To sum up: write K C L at the nodes and K V L around the loops, solve the equation with the fewest unknowns first, and read a negative current as a reversed arrow. The slide's food for thought, source V 1 of 100 volts and source V 2 of 20 volts, is Problem 2.", clear: true,
      show: { type: 'board', title: 'Recipe: KCL and KVL', html: '1. label nodes, currents, loops<br>2. KCL: in = out<br>3. KVL: walk the loop, signs from the table<br>4. fewest unknowns first<br>5. negative = arrow reversed' } },
  ],
};

// ───────────────────────────── Lesson 3 ─────────────────────────────
const EXC = { Is: 1, Ib: 2, Ic: 3, a: 4, b: 5, c: 6, VD: 7, Rt: 6, Rw: 5, k: 8, m: 7, n: 8, Vs: 1 };
const L_EXERCISE = {
  id: 'exercise-circuit',
  title: 'Exercise 1 Q3: a current source, resistors and a diode',
  blocks: [
    // 0
    { type: 'figure', svg: EX_SVG, caption: S`Exercise 1 Q3 (annotated as in the solution): $R_1 = 1\ \Omega$, $R_2 = 2\ \Omega$, $R_3 = 3\ \Omega$, $I_s = 10$ A, diode forward drop $V_D = 1$ V.` },
    // 1
    { type: 'derive', title: 'Exercise 1 Q3 (a): currents, voltages and the source voltage', given: S`R_1 = 1\ \Omega,\ R_2 = 2\ \Omega,\ R_3 = 3\ \Omega,\quad \T{Is-0}{I_s} = 10\text{ A},\quad \T{VD-0}{V_D} = 1\text{ V}`, colors: EXC, steps: [
      { kind: 'start', label: 'KCL at node A', from: S`\T{Is-1}{I_s} = \T{Ib-1}{I_2} + \T{Ic-1}{I_3}\qquad(1)`, to: S`\T{Is-1}{I_s} = \T{Ib-1}{I_2} + \T{Ic-1}{I_3}\qquad(1)`,
        why: S`$R_1$ is in series with the source, so it carries the whole source current: $I_1 = I_s$. At node A it splits into $I_2$ (down $R_2$) and $I_3$ (through the diode and $R_3$).` },
      { kind: 'start', label: 'KVL loop 1 (clockwise)', from: S`\T{a-1}{(\text{across }R_1)} + \T{b-1}{(\text{down }R_2)} - \T{c-1}{(\text{up the source})} = 0`, to: S`\T{a-1}{V_1} + \T{b-1}{V_2} - \T{c-1}{V_s} = 0\qquad(2)`,
        why: S`Walking clockwise, a voltage counts $+$ when you go from its $+$ to its $-$ (a drop) and $-$ when you go from $-$ to $+$. Through the source you go from $-$ to $+$.` },
      { kind: 'start', label: 'KVL loop 2 (clockwise)', from: S`\T{a-1}{(\text{diode})} + \T{b-1}{(\text{down }R_3)} - \T{c-1}{(\text{up }R_2)} = 0`, to: S`\T{a-1}{V_D} + \T{b-1}{V_3} - \T{c-1}{V_2} = 0\qquad(3)`,
        why: S`A conducting diode is a fixed drop $V_D$, $+$ at the anode (node A side).` },
      { kind: 'sub', label: S`Ohm into (2): $V_1 = R_1 I_s$, $V_2 = R_2 I_2$`, from: S`\T{a-1}{V_1} + \T{b-1}{V_2} - V_s = 0\qquad V_1 = \T{a-2}{R_1 I_s},\ V_2 = \T{b-2}{R_2 I_2}`, to: S`\T{a-2}{R_1 I_s} + \T{b-2}{R_2 I_2} - V_s = 0\qquad(2)`, arrows: { 'a-2': 'V1 = R1 Is', 'b-2': 'V2 = R2 I2' },
        why: S`Each current enters its resistor at the $+$ end, so $v = Ri$.` },
      { kind: 'sub', label: S`Ohm into (3): $V_3 = R_3 I_3$, $V_2 = R_2 I_2$`, from: S`V_D + \T{b-1}{V_3} - \T{c-1}{V_2} = 0\qquad V_3 = \T{b-2}{R_3 I_3},\ V_2 = \T{c-2}{R_2 I_2}`, to: S`V_D + \T{b-2}{R_3 I_3} - \T{c-2}{R_2 I_2} = 0\qquad(3)`, arrows: { 'b-2': 'V3 = R3 I3', 'c-2': 'V2 = R2 I2' },
        why: 'The same substitution in the second loop.' },
      { kind: 'sub', label: 'Values into (3)', from: S`\T{VD-x}{V_D} + \T{Rt-x}{R_3}\,I_3 - \T{Rw-x}{R_2}\,I_2 = 0\qquad V_D = \T{VD-1}{1},\ R_3 = \T{Rt-1}{3},\ R_2 = \T{Rw-1}{2}`, to: S`\T{VD-1}{1} + \T{Rt-1}{3}\,I_3 - \T{Rw-1}{2}\,I_2 = 0`, arrows: { 'VD-1': 'VD', 'Rt-1': 'R3', 'Rw-1': 'R2' },
        why: 'Equation (3) has only two unknowns, I2 and I3; equation (1) links them.' },
      { kind: 'sub', label: S`$I_s = 10$ into (1)`, from: S`\T{Is-x}{I_s} = I_2 + I_3\qquad I_s = \T{Is-1}{10}`, to: S`\T{Is-1}{10} = I_2 + I_3`, arrows: { 'Is-1': 'Is = 10 A' }, why: 'The source fixes the total current.' },
      { kind: 'both', label: S`Both sides $-I_3$`, from: S`10 = I_2 + \T{Ic-1}{I_3}`, to: S`10 - \T{Ic-1}{I_3} = I_2`, arrows: { 'Ic-1': '− I3 on both sides' }, why: S`Now $I_2$ is written in terms of $I_3$.` },
      { kind: 'sub', label: S`$I_2 = 10 - I_3$ into (3)`, from: S`1 + 3\,I_3 - 2\,\T{Ib-1}{I_2} = 0\qquad I_2 = \T{Ib-2}{(10 - I_3)}`, to: S`1 + 3\,I_3 - 2\,\T{Ib-2}{(10 - I_3)} = 0`, arrows: { 'Ib-2': 'I2 = 10 − I3' }, why: 'One equation, one unknown.' },
      { kind: 'expand', label: S`Multiply $-2$ into the bracket`, from: S`1 + 3\,I_3 \T{m-1}{- 2}\,(10 - I_3) = 0`, to: S`1 + 3\,I_3 \T{m-1}{- 20} \T{m-2}{+ 2\,I_3} = 0`, map: { 'm-1': ['m-1', 'm-2'] }, arrows: { 'm-1': '× each term' },
        why: S`$-2\cdot 10 = -20$ and $-2\cdot(-I_3) = +2I_3$: minus times minus is plus.` },
      { kind: 'calc', label: S`Numbers with numbers: $1 - 20 = -19$`, from: S`\T{n-1}{1} + 3\,I_3 \T{n-2}{- 20} + 2\,I_3 = 0`, to: S`\T{n-3}{-19} + 3\,I_3 + 2\,I_3 = 0`, map: { 'n-1': ['n-3'], 'n-2': ['n-3'] }, arrows: { 'n-2': '1 − 20' }, why: 'Collect like terms.' },
      { kind: 'calc', label: S`$I_3$-terms: $3I_3 + 2I_3 = 5I_3$`, from: S`-19 + \T{Ic-1}{3\,I_3} + \T{Ic-2}{2\,I_3} = 0`, to: S`-19 + \T{Ic-3}{5\,I_3} = 0`, map: { 'Ic-1': ['Ic-3'], 'Ic-2': ['Ic-3'] }, arrows: { 'Ic-2': '3 + 2' }, why: S`Both are a number times $I_3$.` },
      { kind: 'both', label: S`Both sides $+19$`, from: S`\T{k-1}{-19} + 5\,I_3 = 0`, to: S`5\,I_3 = \T{k-1}{19}`, arrows: { 'k-1': '+ 19 on both sides' }, why: S`Adding 19 cancels $-19$ on the left.` },
      { kind: 'both', label: S`Both sides $\div 5$`, from: S`\T{k-1}{5}\,I_3 = 19`, to: S`I_3 = \frac{19}{\T{k-1}{5}}`, arrows: { 'k-1': '÷ 5 on both sides' }, why: S`Frees $I_3$.` },
      { kind: 'calc', label: S`$19\div 5$`, to: S`\T{Ic-1}{I_3} = 3.8\text{ A}`, why: 'Positive: it flows through the diode from anode to cathode, so the diode really conducts.' },
      { kind: 'sub', label: S`Back into $I_2 = 10 - I_3$`, from: S`I_2 = 10 - \T{Ic-x}{I_3}\qquad I_3 = \T{Ic-1}{3.8}`, to: S`I_2 = 10 - \T{Ic-1}{3.8}`, arrows: { 'Ic-1': 'I3 = 3.8 A' }, why: 'Equation (1) rearranged.' },
      { kind: 'calc', label: S`$10 - 3.8$`, to: S`\T{Ib-1}{I_2} = 6.2\text{ A}`, why: 'Positive: down through R2 as drawn.' },
      { kind: 'result', label: "Ohm's law on each resistor", from: S`V = R\,I`, to: S`V_1 = 1\cdot 10 = 10\text{ V},\quad V_2 = 2\cdot 6.2 = 12.4\text{ V},\quad V_3 = 3\cdot 3.8 = 11.4\text{ V}`,
        why: S`R1 carries $I_s = 10$ A, R2 carries $I_2$, R3 carries $I_3$.` },
      { kind: 'both', label: S`(2): both sides $+V_s$`, from: S`V_1 + V_2 - \T{Vs-1}{V_s} = 0`, to: S`V_1 + V_2 = \T{Vs-1}{V_s}`, arrows: { 'Vs-1': '+ Vs on both sides' }, why: 'The source voltage is the sum of the two drops in loop 1.' },
      { kind: 'sub', label: 'Put in the voltages', from: S`\T{a-x}{V_1} + \T{b-x}{V_2} = V_s\qquad V_1 = \T{a-1}{10},\ V_2 = \T{b-1}{12.4}`, to: S`\T{a-1}{10} + \T{b-1}{12.4} = V_s`, arrows: { 'a-1': 'V1', 'b-1': 'V2' }, why: 'From the line above.' },
      { kind: 'calc', label: S`$10 + 12.4$`, to: S`22.4\text{ V} = V_s`, why: 'The voltage across the current source, + at the top.' },
      { kind: 'check', label: 'Check loop 2', from: S`V_D + V_3 - V_2`, to: S`1 + 11.4 - 12.4 = 0\ \checkmark`, why: 'The second loop closes too, so every number is consistent.' },
    ] },
    // 2
    { type: 'guided', title: 'Your turn: the same circuit with new values', problem: S`Same circuit and annotations. $R_1 = 2\ \Omega$, $R_2 = 3\ \Omega$, $R_3 = 1\ \Omega$, $I_s = 6$ A, $V_D = 2$ V. Find $I_3$, $I_2$, the resistor voltages and $V_s$.`, steps: [
      { prompt: S`Loop 2 with the values put in ($V_D + R_3 I_3 - R_2 I_2 = 0$):`, ask: { kind: 'choice', choices: [S`$2 + I_3 - 3\,I_2 = 0$`, S`$2 + 3\,I_3 - I_2 = 0$`, S`$2 - I_3 + 3\,I_2 = 0$`, S`$6 + I_3 - 3\,I_2 = 0$`], answer: 0 }, hint: S`$V_D = 2$, $R_3 = 1$, $R_2 = 3$.`, reveal: S`$2 + 1\cdot I_3 - 3\,I_2 = 0$.` },
      { prompt: S`With $I_2 = 6 - I_3$ from KCL, solve for $I_3$ in A.`, ask: { kind: 'numeric', answer: '4', tol: 0.01, label: 'I3 =' }, hint: S`$2 + I_3 - 3(6 - I_3) = 2 + I_3 - 18 + 3I_3 = -16 + 4I_3 = 0$.`, reveal: S`$4\,I_3 = 16$, so $I_3 = 4$ A.` },
      { prompt: S`$I_2 = 6 - I_3$, in A.`, ask: { kind: 'numeric', answer: '2', tol: 0.01, label: 'I2 =' }, hint: S`$6 - 4$.`, reveal: S`$I_2 = 2$ A.` },
      { prompt: S`$V_2 = R_2 I_2$, in V.`, ask: { kind: 'numeric', answer: '6', tol: 0.01, label: 'V2 =' }, hint: S`$3\cdot 2$.`, reveal: S`$V_2 = 6$ V. Likewise $V_1 = 2\cdot 6 = 12$ V and $V_3 = 1\cdot 4 = 4$ V.` },
      { prompt: S`$V_s = V_1 + V_2$, in V.`, ask: { kind: 'numeric', answer: '18', tol: 0.01, label: 'Vs =' }, hint: S`$12 + 6$.`, reveal: S`$V_s = 18$ V. Check loop 2: $2 + 4 - 6 = 0$ ✓.` },
    ], finale: 'KCL at A, both loops, Ohm, then one equation in I3.' },
  ],
  lecture: [
    { say: 'Exercise 1, question 3: a current source I s, three resistors R 1, R 2 and R 3, and a diode with a forward drop V D. Find every resistor voltage and current, and the source voltage V s. The numbers: resistor R 1 is 1 ohm, R 2 is 2 ohms, R 3 is 3 ohms, the source current I s is 10 amps and the diode drop V D is 1 volt.', show: 0 },
    { say: 'Step one, label it. A conducting diode is a fixed voltage drop V D, plus at the anode. Resistor R 1 is in series with the source, so it carries the whole source current I s. At node A the current splits: the current I 2 down through resistor R 2, the current I 3 through the diode and resistor R 3.',
      write: { html: S`diode on: a fixed drop $V_D$ · $I_1 = I_s$` } },
    { say: 'Step two, K C L at node A. The source current I s flows in, the currents I 2 and I 3 flow out: the source current I s is equal to the current I 2 plus the current I 3. Equation 1.', clear: true, show: 1, step: 0 },
    { say: 'Step three, K V L around loop 1, clockwise. A voltage counts plus when you walk from its plus to its minus, and minus the other way. Across resistor R 1, the voltage V 1; down resistor R 2, the voltage V 2; then up through the source, minus the source voltage V s. Equation 2.', step: 1 },
    { say: 'Loop 2, clockwise: through the diode, plus the diode drop V D; down resistor R 3, plus the voltage V 3; and up resistor R 2, minus the voltage V 2. Equation 3.', step: 2 },
    { say: "Step four, substitute Ohm's law. In equation 2, the voltage V 1 is resistor R 1 times the source current I s, and the voltage V 2 is resistor R 2 times the current I 2.", step: 3,
      moves: { 'a-2': 'Resistor R 1 times the source current I s takes the place of the voltage V 1.', 'b-2': 'Resistor R 2 times the current I 2 takes the place of the voltage V 2.' } },
    { say: 'In equation 3, the voltage V 3 is resistor R 3 times the current I 3, and the voltage V 2 is again resistor R 2 times the current I 2.', step: 4,
      moves: { 'b-2': 'Resistor R 3 times the current I 3 takes the place of the voltage V 3.', 'c-2': 'Resistor R 2 times the current I 2 takes the place of the voltage V 2.' } },
    { say: 'Step five, solve. Put the values into equation 3: the diode drop V D of 1 volt, resistor R 3 of 3 ohms and resistor R 2 of 2 ohms.', step: 5,
      moves: { 'VD-1': '1 volt takes the place of the diode drop V D.', 'Rt-1': '3 ohms takes the place of resistor R 3.', 'Rw-1': '2 ohms takes the place of resistor R 2.' } },
    { say: 'Put the source current I s of 10 amps into equation 1.', step: 6,
      moves: { 'Is-1': '10 amps takes the place of the source current I s.' } },
    { say: 'Subtract the current I 3 from both sides: the current I 2 is 10 minus I 3.', step: 7,
      moves: { 'Ic-1': 'The current I 3 leaves the right side and arrives on the left as minus I 3.' } },
    { say: 'Substitute that into equation 3, so only the current I 3 is left.', step: 8,
      moves: { 'Ib-2': '10 minus I 3 slides into equation 3, in place of the current I 2.' } },
    { say: 'Multiply out the bracket.', step: 9,
      moves: { 'm-1': 'The minus 2 multiplies both terms: minus 2 times 10 is minus 20, and minus 2 times minus I 3 is plus 2 I 3.' } },
    { say: 'Collect the numbers: 1 minus 20 is minus 19.', step: 10,
      moves: { 'n-2': 'The minus 20 joins the 1, and together they become minus 19.' } },
    { say: 'Collect the current I 3 terms: 3 I 3 plus 2 I 3 is 5 I 3.', step: 11,
      moves: { 'Ic-2': 'The 2 I 3 merges with the 3 I 3, and they become 5 I 3.' } },
    { say: 'Add 19 to both sides.', step: 12,
      moves: { 'k-1': 'Minus 19 leaves the left side and arrives on the right as plus 19.' } },
    { say: 'Divide both sides by 5.', step: 13,
      moves: { 'k-1': 'The 5 leaves the left side and goes under the 19.' } },
    { say: '19 over 5: the current I 3 is 3.8 amps. Positive, so the diode really conducts.', step: 14 },
    { say: 'Back to equation 1: the current I 2 is 10 minus the current I 3.', step: 15,
      moves: { 'Ic-1': '3.8 amps takes the place of the current I 3.' } },
    { say: '10 minus 3.8: the current I 2 is 6.2 amps.', step: 16 },
    { say: "Ohm's law on each resistor: the voltage V 1 is 1 times 10, 10 volts; the voltage V 2 is 2 times 6.2, 12.4 volts; the voltage V 3 is 3 times 3.8, 11.4 volts.", step: 17 },
    { say: 'The source voltage V s from equation 2: add the source voltage V s to both sides.', step: 18,
      moves: { 'Vs-1': 'Minus V s leaves the left side and arrives on the right as plus V s.' } },
    { say: 'Put in the voltages V 1 and V 2.', step: 19,
      moves: { 'a-1': '10 volts takes the place of the voltage V 1.', 'b-1': '12.4 volts takes the place of the voltage V 2.' } },
    { say: '10 plus 12.4: the source voltage V s is 22.4 volts.', step: 20 },
    { say: 'Check loop 2: the diode drop V D plus the voltage V 3 minus the voltage V 2, 1 plus 11.4 minus 12.4, is zero.', step: 21 },
    { say: 'Your turn: the same circuit with new values. One step at a time.', clear: true, show: 2 },
    { say: 'Well done: the current I 3 is 4 amps, the current I 2 is 2 amps, and the source voltage V s is 18 volts.' },
    { say: "To sum up: K C L at node A, K V L around both loops with the diode as a fixed drop V D, Ohm's law for each resistor, then one equation in the current I 3.", clear: true,
      show: { type: 'board', title: 'Recipe: Exercise 1 Q3', tex: S`I_s = I_2 + I_3,\qquad V_1 + V_2 - V_s = 0,\qquad V_D + V_3 - V_2 = 0` } },
  ],
};

// ───────────────────────────── Lesson 4 ─────────────────────────────
const EXP = { a: 1, b: 2, c: 3, d: 4, s: 5 };
const L_POWER = {
  id: 'exercise-power',
  title: 'Exercise 1 Q3 (b): power in each component',
  blocks: [
    // 0
    { type: 'figure', svg: EX_SVG, caption: S`From part (a): $V_1 = 10$ V, $V_2 = 12.4$ V, $V_3 = 11.4$ V, $V_s = 22.4$ V, $I_s = 10$ A, $I_2 = 6.2$ A, $I_3 = 3.8$ A, $V_D = 1$ V.` },
    // 1
    { type: 'derive', title: 'Exercise 1 Q3 (b): power dissipated in each passive component', colors: EXP, steps: [
      { kind: 'start', label: 'Power absorbed = voltage × current', from: S`P = V\,I`, to: S`P = V\,I`,
        why: S`For a component whose current enters at its $+$ end (all three resistors and the diode here), $V\,I$ is the power it absorbs.` },
      { kind: 'sub', label: S`$R_1$: $V_1 = 10$ V, $I_1 = I_s = 10$ A`, from: S`P_1 = \T{a-x}{V_1}\,\T{a-y}{I_1}\qquad V_1 = \T{a-1}{10},\ I_1 = \T{a-2}{10}`, to: S`P_1 = \T{a-1}{10}\cdot\T{a-2}{10} = 100\text{ W}`, arrows: { 'a-1': 'V1', 'a-2': 'I1' },
        why: S`Check with $I^2R$: $10^2\cdot 1 = 100$ W.` },
      { kind: 'sub', label: S`$R_2$: $V_2 = 12.4$ V, $I_2 = 6.2$ A`, from: S`P_2 = \T{b-x}{V_2}\,\T{b-y}{I_2}\qquad V_2 = \T{b-1}{12.4},\ I_2 = \T{b-2}{6.2}`, to: S`P_2 = \T{b-1}{12.4}\cdot\T{b-2}{6.2} = 76.88\text{ W}`, arrows: { 'b-1': 'V2', 'b-2': 'I2' },
        why: S`Check with $I^2R$: $6.2^2\cdot 2 = 76.88$ W.` },
      { kind: 'sub', label: S`$R_3$: $V_3 = 11.4$ V, $I_3 = 3.8$ A`, from: S`P_3 = \T{c-x}{V_3}\,\T{c-y}{I_3}\qquad V_3 = \T{c-1}{11.4},\ I_3 = \T{c-2}{3.8}`, to: S`P_3 = \T{c-1}{11.4}\cdot\T{c-2}{3.8} = 43.32\text{ W}`, arrows: { 'c-1': 'V3', 'c-2': 'I3' },
        why: S`Check with $I^2R$: $3.8^2\cdot 3 = 43.32$ W.` },
      { kind: 'sub', label: S`Diode: $V_D = 1$ V, current $I_3 = 3.8$ A`, from: S`P_D = \T{d-x}{V_D}\,\T{d-y}{I_3}\qquad V_D = \T{d-1}{1},\ I_3 = \T{d-2}{3.8}`, to: S`P_D = \T{d-1}{1}\cdot\T{d-2}{3.8} = 3.8\text{ W}`, arrows: { 'd-1': 'VD', 'd-2': 'I3' },
        why: 'The diode is in series with R3, so it carries the current I3 at its forward drop.' },
      { kind: 'calc', label: 'Total absorbed', from: S`P_{abs} = P_1 + P_2 + P_3 + P_D`, to: S`P_{abs} = 100 + 76.88 + 43.32 + 3.8 = 224\text{ W}`, why: 'Add the four.' },
      { kind: 'sub', label: S`Source: $V_s = 22.4$ V, $I_s = 10$ A`, from: S`P_s = \T{s-x}{V_s}\,\T{s-y}{I_s}\qquad V_s = \T{s-1}{22.4},\ I_s = \T{s-2}{10}`, to: S`P_s = \T{s-1}{22.4}\cdot\T{s-2}{10} = 224\text{ W}`, arrows: { 's-1': 'Vs', 's-2': 'Is' },
        why: S`The source current leaves at its $+$ terminal, so the source delivers this power.` },
      { kind: 'check', label: 'Delivered = absorbed', from: S`P_s = P_{abs}`, to: S`224\text{ W} = 224\text{ W}\ \checkmark`, why: 'Energy is conserved: every watt the source delivers is dissipated somewhere.' },
    ] },
    // 2
    { type: 'guided', title: 'Your turn: the powers in your circuit', problem: S`The circuit of the last guided exercise: $V_1 = 12$ V with $I_1 = I_s = 6$ A; $V_2 = 6$ V, $I_2 = 2$ A; $V_3 = 4$ V, $I_3 = 4$ A; $V_D = 2$ V; $V_s = 18$ V. Find each passive component's power and check the balance.`, steps: [
      { prompt: S`$P_1 = V_1 I_1$, in W.`, ask: { kind: 'numeric', answer: '72', tol: 0.01, label: 'P1 =' }, hint: S`$12\cdot 6$.`, reveal: S`$P_1 = 72$ W.` },
      { prompt: S`$P_2 = V_2 I_2$, in W.`, ask: { kind: 'numeric', answer: '12', tol: 0.01, label: 'P2 =' }, hint: S`$6\cdot 2$.`, reveal: S`$P_2 = 12$ W.` },
      { prompt: S`$P_3 = V_3 I_3$, in W.`, ask: { kind: 'numeric', answer: '16', tol: 0.01, label: 'P3 =' }, hint: S`$4\cdot 4$.`, reveal: S`$P_3 = 16$ W.` },
      { prompt: S`Diode $P_D = V_D I_3$, in W.`, ask: { kind: 'numeric', answer: '8', tol: 0.01, label: 'PD =' }, hint: S`$2\cdot 4$.`, reveal: S`$P_D = 8$ W.` },
      { prompt: S`Source power $P_s = V_s I_s$, in W.`, ask: { kind: 'numeric', answer: '108', tol: 0.01, label: 'Ps =' }, hint: S`$18\cdot 6$.`, reveal: S`$P_s = 108$ W $= 72 + 12 + 16 + 8$ ✓.` },
    ], finale: 'Voltage times current for each, then the balance check.' },
    // 3
    { type: 'quiz', question: 'In the Exercise 1 Q3 circuit, which component delivers power?', choices: ['The current source', 'R1', 'The diode', 'R2'], answer: 0,
      explain: 'In the current source the current leaves at the + terminal, so it delivers power; every other component has its current entering at + and absorbs power.' },
  ],
  lecture: [
    { say: 'Part b: the power dissipated in each passive component, the three resistors and the diode. The voltages and currents come from part a.', show: 0 },
    { say: 'Each passive component absorbs the power P equal to its voltage V times its current I, when the current enters at its plus end, as it does here for all four.',
      write: S`P = V\,I` },
    { say: 'Start from the power P is equal to the voltage V times the current I.', clear: true, show: 1, step: 0 },
    { say: 'Resistor R 1: the voltage V 1 of 10 volts times the current of 10 amps. The power P 1 is 100 watts.', step: 1,
      moves: { 'a-1': 'The voltage V 1, 10 volts, goes in first.', 'a-2': 'Then the current I 1, 10 amps.' } },
    { say: 'Resistor R 2: 12.4 volts times 6.2 amps. The power P 2 is 76.88 watts.', step: 2,
      moves: { 'b-1': 'The voltage V 2, 12.4 volts.', 'b-2': 'The current I 2, 6.2 amps.' } },
    { say: 'Resistor R 3: 11.4 volts times 3.8 amps. The power P 3 is 43.32 watts.', step: 3,
      moves: { 'c-1': 'The voltage V 3, 11.4 volts.', 'c-2': 'The current I 3, 3.8 amps.' } },
    { say: 'The diode carries the current I 3 at its drop V D: 1 volt times 3.8 amps, so the diode loss P D is 3.8 watts.', step: 4,
      moves: { 'd-1': 'The diode drop V D, 1 volt.', 'd-2': 'The current I 3, 3.8 amps.' } },
    { say: 'Together the passive components absorb 100 plus 76.88 plus 43.32 plus 3.8, which is 224 watts.', step: 5 },
    { say: 'The source: its current leaves at its plus terminal, so it delivers power. The source voltage V s times the source current I s, 22.4 times 10, is 224 watts.', step: 6,
      moves: { 's-1': 'The source voltage V s, 22.4 volts.', 's-2': 'The source current I s, 10 amps.' } },
    { say: 'Check: delivered equals absorbed, 224 watts each. Energy is conserved, so all the numbers of part a hang together.', step: 7 },
    { say: 'Your turn: the powers in the circuit you solved in the last lesson.', clear: true, show: 2 },
    { say: 'Well done: 72, 12, 16 and 8 watts, which add up to the 108 watts the source delivers.' },
    { say: 'Which component delivers the power?', show: 3 },
    { say: 'Right: in the current source the current leaves at the plus terminal, so it delivers power; every other component absorbs it.' },
    { say: 'To sum up: each component absorbs the power P equal to its voltage V times its current I, the diode loss P D is its drop V D times its current, and the source power always equals the total absorbed.', clear: true,
      show: { type: 'board', title: 'Power balance', tex: S`P = V I,\qquad P_D = V_D\,I_3,\qquad P_s = \sum P_{abs}` } },
  ],
};

// ───────────────────────────── Lesson 5 ─────────────────────────────
const L_BRIDGE_EQ = {
  id: 'bridge-equations',
  title: 'Bridge circuit (Mini Exam 1): writing the equations',
  blocks: [
    // 0
    { type: 'text', html: S`<p>A circuit from Mini Exam 1: five resistors in a bridge. Part (a) asked for the KCL and KVL equations. Part (b) gave two currents and asked for $I_5$ and the meaning of its sign. The value of the middle resistor is not given in the sketch, so it is called $R_5$ here.</p>` },
    // 1
    { type: 'figure', svg: BRIDGE_SVG, caption: S`Arrows as drawn in the exam. The long plate of the battery is +, so the current $I$ leaves the + terminal, goes up the left wire into node L, through the bridge, and returns from node R. Here $I_1$ = 10 Ω (blue), $I_2$ = 20 Ω (amber), $I_3$ = 30 Ω (pink), $I_4$ = 40 Ω (amber in the figure, orange in the equations), $I_5$ = middle (green).` },
    // 2
    { type: 'text', html: S`<p><strong>Part (a), step 1: count before you write.</strong></p>` },
    // 3
    { type: 'table', head: ['KCL equations', 'KVL equations'], rows: [
      [S`Nodes $n = 4$ (L, T, B, R).<br>Independent KCL equations $= n - 1 = \mathbf{3}$.<br><em>The 4th node's equation is the sum of the other three, so it adds nothing new.</em>`,
        S`Branches $b = 6$ (5 resistors + source).<br>Independent KVL equations $= b - n + 1 = \mathbf{3}$.<br><em>Choose the three "windows" of the circuit: they are always independent.</em>`],
    ] },
    // 4
    { type: 'callout', kind: 'exam', title: 'Write the count down', html: S`<p>6 unknown currents ($I, I_1\ldots I_5$) and 3 + 3 = 6 equations. Writing this count down earns marks on its own.</p>` },
    // 5
    { type: 'text', html: S`<p><strong>Part (a), step 2: KCL at three nodes</strong> (in = out, written as sum = 0).</p>` },
    // 6
    { type: 'derive', title: 'KCL at nodes L, T and B', colors: BRIDGE_COLORS, steps: [
      { kind: 'start', label: S`Node L: $I$ in; $I_1$, $I_2$ out`, from: S`\T{It-1}{I} = \T{Ia-1}{I_1} + \T{Ib-1}{I_2}`, to: S`\T{It-1}{I} - \T{Ia-1}{I_1} - \T{Ib-1}{I_2} = 0`, arrows: { 'Ia-1': '− I1 on both sides', 'Ib-1': '− I2 on both sides' },
        why: 'Subtract the two outgoing currents from both sides: in counted +, out counted −.' },
      { kind: 'start', label: S`Node T: $I_1$ in; $I_3$, $I_5$ out`, from: S`\T{Ia-1}{I_1} = \T{Ic-1}{I_3} + \T{Ie-1}{I_5}`, to: S`\T{Ia-1}{I_1} - \T{Ic-1}{I_3} - \T{Ie-1}{I_5} = 0`, arrows: { 'Ic-1': '− I3', 'Ie-1': '− I5' },
        why: 'This is the equation that answers part (b).' },
      { kind: 'start', label: S`Node B: $I_2$, $I_5$ in; $I_4$ out`, from: S`\T{Ib-1}{I_2} + \T{Ie-1}{I_5} = \T{Id-1}{I_4}`, to: S`\T{Ib-1}{I_2} + \T{Ie-1}{I_5} - \T{Id-1}{I_4} = 0`, arrows: { 'Id-1': '− I4 on both sides' },
        why: S`Node R ($I_3 + I_4 = I$) would follow from these three, so it is not written.` },
    ] },
    // 7
    { type: 'text', html: S`<p><strong>Part (a), step 3: KVL around the three windows</strong> (walk clockwise). Resistor walked <em>with</em> its arrow → $-IR$; <em>against</em> → $+IR$; source from − to + → $+V$.</p>` },
    // 8
    { type: 'derive', title: 'KVL around the three windows', colors: BRIDGE_COLORS, steps: [
      { kind: 'start', label: 'Loop 1: upper-left window L → T → B → L', from: S`\T{w-1}{(\text{L}\to\text{T with }I_1)} + \T{w-2}{(\text{T}\to\text{B with }I_5)} + \T{w-3}{(\text{B}\to\text{L against }I_2)} = 0`, to: S`\T{w-1}{-10\,\T{Ia-1}{I_1}}\T{w-2}{- R_5\,\T{Ie-1}{I_5}}\T{w-3}{+ 20\,\T{Ib-1}{I_2}} = 0`,
        why: S`L→T with $I_1$: drop. T→B with $I_5$: drop. B→L against $I_2$: $+20I_2$.` },
      { kind: 'start', label: 'Loop 2: right window T → R → B → T', from: S`\T{w-1}{(\text{T}\to\text{R with }I_3)} + \T{w-2}{(\text{R}\to\text{B against }I_4)} + \T{w-3}{(\text{B}\to\text{T against }I_5)} = 0`, to: S`\T{w-1}{-30\,\T{Ic-1}{I_3}}\T{w-2}{+ 40\,\T{Id-1}{I_4}}\T{w-3}{+ R_5\,\T{Ie-1}{I_5}} = 0`,
        why: S`T→R with $I_3$: drop. R→B against $I_4$: $+40I_4$. B→T against $I_5$: $+R_5I_5$.` },
      { kind: 'start', label: 'Loop 3: bottom window: source → L → B → R → source', from: S`\T{w-1}{(\text{battery } - \to +)} + \T{w-2}{(\text{L}\to\text{B with }I_2)} + \T{w-3}{(\text{B}\to\text{R with }I_4)} = 0`, to: S`\T{w-1}{12}\T{w-2}{- 20\,\T{Ib-1}{I_2}}\T{w-3}{- 40\,\T{Id-1}{I_4}} = 0`,
        why: S`Through the battery from − to +: $+12$. L→B with $I_2$, B→R with $I_4$: two drops. This completes part (a): 3 KCL + 3 KVL.` },
    ] },
    // 9
    { type: 'guided', title: 'Your turn: KCL at node B', problem: S`In the same bridge (arrows as in the figure) a measurement gives $I_2 = 0.9$ A and $I_5 = 0.4$ A. Write KCL at node B and find $I_4$.`, steps: [
      { prompt: S`<b>Which currents enter node B?</b> Look at the arrows at B.`, ask: { kind: 'choice', choices: [S`$I_2$ and $I_5$ enter, $I_4$ leaves`, S`$I_4$ enters, $I_2$ and $I_5$ leave`, S`$I_2$ and $I_4$ enter, $I_5$ leaves`, 'all three enter'], answer: 0 }, hint: S`$I_2$ comes down from L through 20 Ω, $I_5$ comes down from T through the middle, $I_4$ goes on to R.`, reveal: S`In: $I_2$, $I_5$. Out: $I_4$. So in = out reads $I_2 + I_5 = I_4$.` },
      { prompt: S`<b>Write it as sum = 0</b> (in counted +, out counted −).`, ask: { kind: 'choice', choices: [S`$I_2 + I_5 + I_4 = 0$`, S`$I_2 + I_5 - I_4 = 0$`, S`$I_2 - I_5 - I_4 = 0$`, S`$I_4 - I_2 = 0$`], answer: 1 }, hint: S`Subtract the outgoing current $I_4$ from both sides of $I_2 + I_5 = I_4$.`, reveal: S`$I_2 + I_5 - I_4 = 0$, the same node-B equation as in the derivation above.` },
      { prompt: S`<b>Solve for $I_4$</b> in A.`, ask: { kind: 'numeric', answer: '1.3', label: 'I4 =' }, hint: S`Add $I_4$ to both sides: $I_4 = I_2 + I_5$.`, reveal: S`$I_4 = I_2 + I_5 = 0.9 + 0.4 = 1.3$ A.` },
    ], finale: 'Every KCL equation is written the same way: list in and out from the arrows, then in − out = 0.' },
    // 10
    { type: 'blanks', items: [
      { html: 'A bridge with 4 nodes needs [[]] independent KCL equations.', answers: [{ num: 3 }] },
      { html: 'With 6 branches and 4 nodes, the number of independent KVL equations is [[]].', answers: [{ num: 3 }] },
    ] },
    // 11
    { type: 'quiz', question: 'Why is no KCL equation written for node R?', choices: ['Node R carries no current', 'It is the sum of the other three node equations, so it adds nothing new', 'KCL does not apply at the battery', 'Because R5 is unknown'], answer: 1,
      explain: S`With $n = 4$ nodes only $n - 1 = 3$ KCL equations are independent; node R ($I_3 + I_4 = I$) follows from the other three.` },
  ],
  lecture: [
    { say: 'This circuit came up in Mini Exam 1: five resistors in a bridge, fed by a 12 volt battery. Part a asked for the K C L and K V L equations.', show: 1 },
    { say: 'There are four nodes: L on the left, T at the top, B at the bottom and R on the right. The battery drives the source current I into node L, and it returns from node R. The middle resistor has no value in the sketch, so we call it R 5, with the current I 5.',
      write: { html: S`nodes L, T, B, R · middle resistor $R_5$` } },
    { say: 'Step one: count before you write. Four nodes, n, give n minus 1, that is 3, independent K C L equations. Six branches, b, five resistors plus the source, give b minus n plus 1, also 3, independent K V L equations: the three windows of the circuit.', clear: true, show: 3 },
    { say: 'Six unknown currents and six equations. Write this count down in the exam: it earns marks on its own.',
      write: S`6\text{ unknowns},\quad 3 + 3 = 6\text{ equations}` },
    { say: 'Step two, K C L. At node L the source current I flows in, and the currents I 1 and I 2 flow out. Subtract both outgoing currents from both sides.', clear: true, show: 6, step: 0,
      moves: { 'Ia-1': 'The current I 1 leaves the right side and arrives on the left as minus I 1.', 'Ib-1': 'The current I 2 follows it, and becomes minus I 2.' } },
    { say: 'Node T: the current I 1 flows in, the currents I 3 and I 5 flow out. Same move. Keep an eye on this equation: it answers part b.', step: 1,
      moves: { 'Ic-1': 'The current I 3 crosses to the left and becomes minus I 3.', 'Ie-1': 'The current I 5 crosses too, and becomes minus I 5.' } },
    { say: 'Node B: the currents I 2 and I 5 flow in, the current I 4 flows out. Subtract the current I 4 from both sides. Node R adds nothing new: its equation is the sum of the other three.', step: 2,
      moves: { 'Id-1': 'The current I 4 crosses to the left as minus I 4.' } },
    { say: 'Step three, K V L around the three windows, walking clockwise. Loop 1, the upper left window: L to T with the current I 1 is a drop of 10 times I 1, T to B with the current I 5 is a drop of R 5 times I 5, and B to L against the current I 2 gives plus 20 times I 2.', clear: true, show: 8, step: 0 },
    { say: 'Loop 2, the right window: T to R with the current I 3 is a drop of 30 times I 3; R to B against the current I 4 gives plus 40 times I 4; B to T against the current I 5 gives plus R 5 times I 5.', step: 1 },
    { say: 'Loop 3, the bottom window through the battery: from minus to plus gives plus 12, then two drops along their currents, 20 times I 2 and 40 times I 4. That completes part a: three K C L and three K V L equations.', step: 2 },
    { say: 'Your turn: K C L at node B with two measured currents. Here is the bridge again: read the arrows at node B first.', clear: true, show: 1 },
    { say: 'Now do it one step at a time.', show: 9 },
    { say: 'Nice: in is the current I 2 plus the current I 5, out is the current I 4, so the current I 4 is 0.9 plus 0.4, which is 1.3 amps.' },
    { say: 'Fill in the two counts.', show: 10 },
    { say: 'Three and three: n minus 1, and b minus n plus 1.' },
    { say: 'One more check on the count.', show: 11 },
    { say: 'Right: with four nodes only three K C L equations are independent. The fourth follows from the other three.' },
    { say: 'To sum up: count the equations first, write K C L as in minus out equals zero, and walk each window for K V L with the sign rules.', clear: true,
      show: { type: 'board', title: 'Recipe: writing the equations', html: '1. count: n − 1 KCL, b − n + 1 KVL<br>2. KCL: in − out = 0<br>3. KVL: walk each window, signs from the table' } },
  ],
};

// ───────────────────────────── Lesson 6 ─────────────────────────────
const L_BRIDGE_BAL = {
  id: 'bridge-current-balance',
  title: 'Bridge circuit: the middle current and the balance condition',
  blocks: [
    // 0
    { type: 'text', html: S`<p><strong>Part (b): given $I = 0.5$ A and $I_3 = 0.2$ A, find $I_5$. What does its sign tell you?</strong></p><p>Look for a node where only known currents and $I_5$ meet. Node T has $I_1$, $I_3$ and $I_5$. So the 0.5 A must be the current entering T through the 10 Ω resistor ($I_1$ in our labels). If the exam's $I$ really was the total source current, KCL alone cannot give $I_5$; see the note at the end.</p>` },
    // 1
    { type: 'figure', svg: BRIDGE_SVG, caption: S`Same bridge. $I_1$ blue, $I_3$ pink, $I_5$ green.` },
    // 2
    { type: 'derive', symbolic: true, title: S`Part (b): $I_5$ from KCL at node T`, colors: BRIDGE_COLORS, steps: [
      { kind: 'start', label: 'KCL at node T', from: S`\T{Ia-1}{I_1} = \T{Ic-1}{I_3} + \T{Ie-1}{I_5}`, to: S`\T{Ia-1}{I_1} - \T{Ic-1}{I_3} - \T{Ie-1}{I_5} = 0`, arrows: { 'Ic-1': '', 'Ie-1': '' }, why: 'In = out at T, written as sum = 0.' },
      { kind: 'both', label: S`Both sides $+I_5$`, to: S`\T{Ia-1}{I_1} - \T{Ic-1}{I_3} = \T{Ie-1}{I_5}`, arrows: { 'Ie-1': '+ I5 on both sides' }, why: S`Adding $I_5$ cancels it on the left and makes it appear on the right with a $+$.` },
      { kind: 'result', label: 'Read right to left', to: S`\T{Ie-1}{I_5} = \T{Ia-1}{I_1} - \T{Ic-1}{I_3}`, arrows: { 'Ie-1': 'swap sides' }, why: 'In words: what flows in through 10 Ω, minus what leaves through 30 Ω, must go down through the middle.' },
    ] },
    // 3
    { type: 'derive', title: 'With the exam numbers', given: S`\T{Ia-0}{I_1} = 0.5\text{ A},\quad \T{Ic-0}{I_3} = 0.2\text{ A}`, colors: BRIDGE_COLORS, steps: [
      sub1('Put the given currents in', S`I_5 = \T{Ia-x}{I_1} - \T{Ic-x}{I_3}\qquad I_1 = \T{Ia-1}{0.5},\quad I_3 = \T{Ic-1}{0.2}`, S`\T{Ie-1}{I_5} = \T{Ia-1}{0.5} - \T{Ic-1}{0.2}`, { 'Ia-1': 'I1 = 0.5 A', 'Ic-1': 'I3 = 0.2 A' }, 'Each number keeps the colour of the current it replaces.'),
      { kind: 'calc', label: S`$0.5 - 0.2$`, to: S`\T{Ie-1}{I_5} = +0.3\text{ A}`,
        why: S`<strong>Sign:</strong> positive, so the current flows in the direction of the arrow, downward from T to B. Node T is at a higher potential than node B. $I_5 \neq 0$, so the bridge is <strong>unbalanced</strong>. A negative result would mean the same size of current flowing upward.` },
      { kind: 'check', label: 'KCL at T with the answer', from: S`\T{Ia-1}{I_1} - \T{Ic-1}{I_3} - \T{Ie-1}{I_5} = 0`, to: S`\T{Ia-1}{0.5} - \T{Ic-1}{0.2} - \T{Ie-1}{0.3} = 0\ \checkmark`, why: 'What enters T equals what leaves it.' },
    ] },
    // 4
    { type: 'guided', title: S`Your turn: $I_5$ from two currents`, problem: S`Same bridge and arrows, but now $I_1 = 0.7$ A and $I_3 = 1.1$ A. Find $I_5$ and say which way it really flows.`, steps: [
      { prompt: S`<b>Pick the node.</b> Where do $I_1$, $I_3$ and $I_5$ meet?`, ask: { kind: 'choice', choices: ['Node L', 'Node T', 'Node B', 'Node R'], answer: 1 }, hint: S`$I_1$ arrives through 10 Ω, $I_3$ leaves through 30 Ω, $I_5$ goes down the middle. All three touch the top node.`, reveal: S`Node T: $I_1 = I_3 + I_5$.` },
      { prompt: S`<b>Rearrange</b> for $I_5$.`, ask: { kind: 'choice', choices: [S`$I_5 = I_1 + I_3$`, S`$I_5 = I_3 - I_1$`, S`$I_5 = I_1 - I_3$`, S`$I_5 = \frac{I_1}{I_3}$`], answer: 2 }, hint: S`Subtract $I_3$ from both sides of $I_1 = I_3 + I_5$.`, reveal: S`$I_5 = I_1 - I_3$.` },
      { prompt: S`<b>Put the numbers in.</b> $I_5$ in A (keep the sign).`, ask: { kind: 'numeric', answer: '-0.4', label: 'I5 =' }, hint: S`$0.7 - 1.1$. The second number is bigger, so the result is negative.`, reveal: S`$I_5 = 0.7 - 1.1 = -0.4$ A.` },
      { prompt: '<b>Read the sign.</b> What does the negative result mean?', ask: { kind: 'choice', choices: ['The calculation is wrong', '0.4 A flows upward, from B to T', 'The bridge is balanced', '0.4 A flows downward, from T to B'], answer: 1 }, hint: 'Negative means opposite to the assumed (downward) arrow, same size.', reveal: S`0.4 A flows upward, B → T. Node B is at the higher potential, and since $I_5 \neq 0$ the bridge is unbalanced.` },
    ], finale: 'Same three moves as the worked example: pick the node that links the currents, rearrange, then read the sign.' },
    // 5
    { type: 'text', html: S`<p><strong>Check the direction without solving anything.</strong> Remove R5: each side becomes a voltage divider (bottom of battery = 0 V). The voltage at T is the drop across the 30 Ω resistor; at B, the drop across the 40 Ω resistor. Current flows from higher to lower potential.</p><p><strong>When is a bridge balanced ($I_5 = 0$)?</strong> Generic labels: $R_1$ = L–T, $R_2$ = L–B, $R_3$ = T–R, $R_4$ = B–R.</p>` },
    // 6
    { type: 'derive', symbolic: true, title: 'Balance condition', colors: { Ra: 1, Rb: 7, Rc: 6, Rd: 2, Vs: 8, A: 4, B: 5, x: 3 }, steps: [
      { kind: 'start', label: S`$I_5 = 0$ means T and B are at the same potential`, from: S`V_T = V_B`, to: S`V_s\frac{\T{Rc-1}{R_3}}{\T{Ra-1}{R_1} + R_3} = V_s\frac{\T{Rd-1}{R_4}}{\T{Rb-1}{R_2} + R_4}`,
        why: S`With no current in $R_5$ each side is an independent voltage divider: $V_T$ is the share of $V_s$ across $R_3$, $V_B$ the share across $R_4$.` },
      { kind: 'both', label: S`Both sides $\div V_s$`, from: S`\T{Vs-1}{V_s}\frac{R_3}{R_1 + R_3} = \T{Vs-2}{V_s}\frac{R_4}{R_2 + R_4}`, to: S`\frac{R_3}{R_1 + R_3} = \frac{R_4}{R_2 + R_4}`,
        why: S`Both sides have the factor $V_s$; dividing by it leaves 1. So balance does not depend on the source voltage.` },
      { kind: 'both', label: S`Both sides $\times(R_1 + R_3)$`, from: S`\frac{R_3}{\T{A-1}{R_1 + R_3}} = \frac{R_4}{R_2 + R_4}`, to: S`R_3 = \frac{R_4\,\T{A-1}{(R_1 + R_3)}}{R_2 + R_4}`, arrows: { 'A-1': '× (R1 + R3) on both sides' },
        why: 'Multiplying both sides by the left denominator clears it on the left; on the right it lands on top.' },
      { kind: 'both', label: S`Both sides $\times(R_2 + R_4)$`, from: S`R_3 = \frac{R_4\,(R_1 + R_3)}{\T{B-1}{R_2 + R_4}}`, to: S`R_3\,\T{B-1}{(R_2 + R_4)} = R_4\,(R_1 + R_3)`, arrows: { 'B-1': '× (R2 + R4) on both sides' },
        why: S`"Cross-multiplying" is just multiplying both sides by $(R_1 + R_3)(R_2 + R_4)$, here one factor at a time.` },
      { kind: 'expand', label: 'Expand the left side', from: S`\T{Rc-1}{R_3}\,(R_2 + R_4) = R_4\,(R_1 + R_3)`, to: S`\T{Rc-1}{R_2R_3} + \T{Rc-2}{R_3R_4} = R_4\,(R_1 + R_3)`, map: { 'Rc-1': ['Rc-1', 'Rc-2'] }, arrows: { 'Rc-1': '× each term in the bracket' }, why: S`$R_3$ multiplies both terms in the bracket.` },
      { kind: 'expand', label: 'Expand the right side', from: S`R_2R_3 + R_3R_4 = \T{Rd-1}{R_4}\,(R_1 + R_3)`, to: S`R_2R_3 + R_3R_4 = \T{Rd-1}{R_1R_4} + \T{Rd-2}{R_3R_4}`, map: { 'Rd-1': ['Rd-1', 'Rd-2'] }, arrows: { 'Rd-1': '× each term in the bracket' }, why: S`$R_4$ multiplies both terms in the bracket.` },
      { kind: 'cancel', label: S`Both sides $-R_3R_4$`, from: S`R_2R_3 + \T{x-1}{R_3R_4} = R_1R_4 + \T{x-2}{R_3R_4}`, to: S`R_2R_3 = R_1R_4`, why: S`The same term $R_3R_4$ is on both sides; subtracting it from both sides removes it from each.` },
      { kind: 'result', label: S`Both sides $\div R_3R_4$`, from: S`\T{Rb-1}{R_2}\,\T{Rc-1}{R_3} = \T{Ra-1}{R_1}\,\T{Rd-1}{R_4}`, to: S`\frac{\T{Rb-1}{R_2}}{\T{Rd-1}{R_4}} = \frac{\T{Ra-1}{R_1}}{\T{Rc-1}{R_3}}\quad\Longleftrightarrow\quad\frac{R_1}{R_3} = \frac{R_2}{R_4}`, arrows: { 'Rc-1': '÷ R3', 'Rd-1': '÷ R4' },
        why: S`On the left $R_3$ cancels, on the right $R_4$ cancels. Always check this ratio first: if it holds, $I_5 = 0$ and the middle resistor can be ignored.` },
    ] },
    // 7
    { type: 'derive', title: 'With the exam numbers: which way does $I_5$ flow, and is the bridge balanced?', given: S`\T{Vs-0}{V_s} = 12\text{ V},\quad \T{Ra-0}{R_1} = 10\ \Omega,\quad \T{Rb-0}{R_2} = 20\ \Omega,\quad \T{Rc-0}{R_3} = 30\ \Omega,\quad \T{Rd-0}{R_4} = 40\ \Omega`, colors: { Ra: 1, Rb: 7, Rc: 6, Rd: 2, Vs: 8 }, steps: [
      sub1('Top divider: values in', S`V_T = \T{Vs-x}{V_s}\frac{\T{Rc-x}{R_3}}{\T{Ra-x}{R_1} + \T{Rc-y}{R_3}}\qquad V_s = \T{Vs-1}{12},\quad R_1 = \T{Ra-1}{10},\quad R_3 = \T{Rc-1}{30}`, S`V_T = \T{Vs-1}{12}\cdot\frac{\T{Rc-1}{30}}{\T{Ra-1}{10} + \T{Rc-2}{30}}`, { 'Vs-1': '', 'Ra-1': '', 'Rc-1': 'R3 = 30 Ω (twice)' },
        S`Without R5, the top path is a divider of 10 Ω and 30 Ω; T sits above the 30 Ω.`),
      { kind: 'calc', label: S`$\frac{30}{40} = 0.75$`, to: S`V_T = 12\cdot 0.75 = 9\text{ V}`, why: 'T is at 9 V.' },
      sub1('Bottom divider: values in', S`V_B = \T{Vs-x}{V_s}\frac{\T{Rd-x}{R_4}}{\T{Rb-x}{R_2} + \T{Rd-y}{R_4}}\qquad V_s = \T{Vs-1}{12},\quad R_2 = \T{Rb-1}{20},\quad R_4 = \T{Rd-1}{40}`, S`V_B = \T{Vs-1}{12}\cdot\frac{\T{Rd-1}{40}}{\T{Rb-1}{20} + \T{Rd-2}{40}}`, { 'Vs-1': '', 'Rb-1': '', 'Rd-1': 'R4 = 40 Ω (twice)' },
        S`The bottom path is a divider of 20 Ω and 40 Ω; B sits above the 40 Ω.`),
      { kind: 'calc', label: S`$\frac{40}{60} = 0.667$`, to: S`V_B = 12\cdot 0.667 = 8\text{ V}`, why: 'B is at 8 V.' },
      { kind: 'result', label: 'Conclusion', from: S`V_T = 9\text{ V},\quad V_B = 8\text{ V}`, to: S`V_T > V_B\;\Rightarrow\;I_5\ \text{flows from T to B (downward)}`,
        why: S`Current flows from higher to lower potential. Positive $I_5$ with a downward arrow is physically consistent. (Solving the full circuit with, for example, $R_5 = 5\ \Omega$ gives $I \approx 0.50$ A and $I_5 \approx +0.04$ A downward. The exam's numbers are simplified, but the direction agrees.)` },
      { kind: 'check', label: 'Balance condition with the exam values', from: S`\frac{\T{Ra-1}{R_1}}{\T{Rc-1}{R_3}}\ \text{vs.}\ \frac{\T{Rb-1}{R_2}}{\T{Rd-1}{R_4}}`, to: S`\frac{\T{Ra-1}{10}}{\T{Rc-1}{30}} = 0.33\;\neq\;\frac{\T{Rb-1}{20}}{\T{Rd-1}{40}} = 0.5\ \checkmark`,
        why: S`Not equal, so unbalanced, which agrees with $V_T \neq V_B$ and $I_5 \neq 0$.` },
    ] },
    // 8
    { type: 'guided', title: 'Your turn: is this bridge balanced?', problem: S`A bridge has $R_1 = 6\ \Omega$ (L–T), $R_3 = 18\ \Omega$ (T–R), $R_2 = 4\ \Omega$ (L–B), $R_4 = 12\ \Omega$ (B–R) and $V_s = 24$ V. Remove the middle resistor, find $V_T$ and $V_B$, and decide whether $I_5 = 0$.`, steps: [
      { prompt: S`<b>Top divider.</b> $V_T = V_s\dfrac{R_3}{R_1 + R_3}$. Find $V_T$ in V.`, ask: { kind: 'numeric', answer: '18', label: 'VT =' }, hint: S`$R_1 + R_3 = 6 + 18 = 24$, so $V_T = 24\cdot\frac{18}{24}$.`, reveal: S`$V_T = 24\cdot\frac{18}{24} = 18$ V.` },
      { prompt: S`<b>Bottom divider.</b> $V_B = V_s\dfrac{R_4}{R_2 + R_4}$. Find $V_B$ in V.`, ask: { kind: 'numeric', answer: '18', label: 'VB =' }, hint: S`$R_2 + R_4 = 4 + 12 = 16$, so $V_B = 24\cdot\frac{12}{16} = 24\cdot 0.75$.`, reveal: S`$V_B = 24\cdot\frac{12}{16} = 18$ V.` },
      { prompt: S`<b>Ratio check.</b> Compare $\frac{R_1}{R_3}$ with $\frac{R_2}{R_4}$. What follows?`, ask: { kind: 'choice', choices: [S`The ratios differ, so $I_5$ flows T → B`, S`The ratios are equal ($\frac13$), so the bridge is balanced and $I_5 = 0$`, S`The ratios differ, so $I_5$ flows B → T`, S`It depends on $V_s$`], answer: 1 }, hint: S`$\frac{6}{18}$ and $\frac{4}{12}$: simplify both fractions.`, reveal: S`$\frac{6}{18} = \frac13 = \frac{4}{12}$. Balanced: $V_T = V_B = 18$ V, so no current flows in the middle resistor, whatever its value.` },
    ], finale: S`The divider voltages and the ratio test always agree. Equal ratios mean $I_5 = 0$.` },
    // 9
    { type: 'callout', kind: 'warn', title: S`If the given $I$ was the total source current`, html: S`<p>$I$ only appears at nodes L and R, and $I_5$ only at T and B, so no single node links them. You would first need $I_1$: for example from Loop 3 and node R ($I_4 = I - I_3 = 0.3$ A, then $I_2 = (12 - 40\cdot 0.3)/20 = 0$). That gives $I_1 = 0.5$ and the same $I_5 = 0.3$ A. Write down which node or loop you use; examiners give credit for a correct method even if the labels were read differently.</p>` },
    // 10
    { type: 'quiz', question: S`In a bridge you assumed $I_5$ flows downward and calculated $I_5 = -0.3$ A. This means`, choices: ['The calculation must be wrong', 'The bridge is balanced', '0.3 A flows upward, and the bottom middle node is at the higher potential', 'No current flows in R5'], answer: 2,
      explain: 'Negative = opposite to the assumed arrow, same magnitude. Current flows from higher to lower potential, so the bottom node is higher. Non-zero means unbalanced.' },
    // 11
    { type: 'quiz', question: 'A bridge has 10 Ω (L–T), 30 Ω (T–R), 20 Ω (L–B), 40 Ω (B–R). Without the middle resistor, the top and bottom node voltages from a 12 V source are', choices: ['8 V and 9 V', '9 V and 8 V', '6 V and 6 V', '3 V and 4 V'], answer: 1,
      explain: S`Dividers: $12\cdot\frac{30}{40} = 9$ V and $12\cdot\frac{40}{60} = 8$ V. Top is higher, so the bridge current flows top → bottom.` },
  ],
  lecture: [
    { say: 'Part b of the exam gave two currents, 0.5 amps and 0.2 amps, and asked for the current I 5 in the middle resistor, and what its sign means.', show: 1 },
    { say: 'Look for a node where only known currents and the current I 5 meet. Node T has the current I 1 coming in, and the currents I 3 and I 5 going out. So read the 0.5 amps as the current I 1, and the 0.2 amps as the current I 3.',
      write: { html: S`node T: $I_1$ in; $I_3$, $I_5$ out` } },
    { say: 'Start from K C L at node T: the current I 1 is equal to the current I 3 plus the current I 5. Write it as a sum equal to zero.', clear: true, show: 2, step: 0,
      moves: { 'Ic-1': 'The current I 3 crosses to the left as minus I 3.', 'Ie-1': 'The current I 5 crosses too, as minus I 5.' } },
    { say: 'Add the current I 5 to both sides.', step: 1,
      moves: { 'Ie-1': 'Minus I 5 leaves the left side and reappears on the right as plus I 5.' } },
    { say: 'Read it from right to left: the current I 5 is equal to the current I 1 minus the current I 3.', step: 2,
      moves: { 'Ie-1': 'The current I 5 swaps to the left: what comes in, minus what leaves through 30 ohms, goes down the middle.' } },
    { say: 'Now the exam numbers. Put the given currents in.', clear: true, show: 3, step: 0,
      moves: { 'Ia-1': '0.5 amps takes the place of the current I 1.', 'Ic-1': '0.2 amps takes the place of the current I 3.' } },
    { say: '0.5 minus 0.2: the current I 5 is plus 0.3 amps. Positive, so it flows along the arrow, down from T to B: node T is at the higher potential, and the bridge is unbalanced.', step: 1 },
    { say: 'Check K C L at T: 0.5 minus 0.2 minus 0.3 is zero.', step: 2 },
    { say: 'Your turn: new currents. Here is the bridge with its arrows.', clear: true, show: 1 },
    { say: 'The current I 1 is 0.7 amps and the current I 3 is 1.1 amps. Pick the node, rearrange, then read the sign.', show: 4 },
    { say: 'Well done. The current I 5 is minus 0.4 amps, so 0.4 amps flows upward, from B to T.' },
    { say: 'Can you tell the direction without solving anything? Take resistor R 5 out, as here, and each side becomes a voltage divider: 10 and 30 ohms along the top, 20 and 40 ohms along the bottom.', clear: true,
      show: { type: 'figure', svg: BRIDGE_NO_R5_SVG, caption: S`The bridge without $R_5$: L–T–R and L–B–R are two voltage dividers across the 12 V source.` } },
    { say: 'Each divider sets the voltage of its middle node: the voltage V T from the top path, the voltage V B from the bottom path. Current flows from the higher potential to the lower one; if the two are equal, no current flows in the middle, and the bridge is balanced.',
      show: { type: 'board', title: 'Without R5: two dividers', tex: S`V_T = V_s\frac{R_3}{R_1 + R_3},\qquad V_B = V_s\frac{R_4}{R_2 + R_4}` } },
    { say: 'Find that balance condition. The current I 5 equal to zero means the voltage V T equals the voltage V B. Write each as a divider.', clear: true, show: 6, step: 0 },
    { say: 'Divide both sides by the source voltage V s. Balance does not depend on the source voltage at all.', step: 1 },
    { say: 'Multiply both sides by R 1 plus R 3.', step: 2,
      moves: { 'A-1': 'R 1 plus R 3 leaves the bottom on the left and lands on top on the right.' } },
    { say: 'Multiply both sides by R 2 plus R 4. That is cross-multiplying, one factor at a time.', step: 3,
      moves: { 'B-1': 'R 2 plus R 4 leaves the bottom on the right and multiplies resistor R 3 on the left.' } },
    { say: 'Expand the left side: resistor R 3 multiplies both terms in the bracket.', step: 4,
      moves: { 'Rc-1': 'Resistor R 3 goes onto each term, giving R 2 R 3 plus R 3 R 4.' } },
    { say: 'Expand the right side the same way: resistor R 4 multiplies both terms.', step: 5,
      moves: { 'Rd-1': 'Resistor R 4 goes onto each term, giving R 1 R 4 plus R 3 R 4.' } },
    { say: 'Subtract R 3 times R 4 from both sides. It appears once on each side, so it disappears from both.', step: 6 },
    { say: 'Divide both sides by R 3 times R 4: the bridge is balanced exactly when R 1 over R 3 equals R 2 over R 4.', step: 7,
      moves: { 'Rc-1': 'Resistor R 3 leaves the left side and drops under R 1 on the right.', 'Rd-1': 'Resistor R 4 leaves the right side and drops under R 2 on the left.' } },
    { say: 'Now the exam values. Without resistor R 5 the top path is a divider of 10 ohms and 30 ohms. Put the values in.', clear: true, show: 7, step: 0,
      moves: { 'Vs-1': '12 volts takes the place of the source voltage V s.', 'Ra-1': '10 ohms takes the place of resistor R 1.', 'Rc-1': '30 ohms takes the place of resistor R 3, on top and in the sum.' } },
    { say: '30 over 40 is 0.75, and 12 times 0.75 is 9: the voltage V T is 9 volts.', step: 1 },
    { say: 'The bottom path is a divider of 20 ohms and 40 ohms.', step: 2,
      moves: { 'Vs-1': '12 volts takes the place of the source voltage V s.', 'Rb-1': '20 ohms takes the place of resistor R 2.', 'Rd-1': '40 ohms takes the place of resistor R 4, on top and in the sum.' } },
    { say: '40 over 60 is 0.667, and 12 times that is 8: the voltage V B is 8 volts.', step: 3 },
    { say: 'The voltage V T is higher than the voltage V B, so the current I 5 flows from T to B, downward. That agrees with our positive answer.', step: 4 },
    { say: 'Balance check: 10 over 30 is 0.33, but 20 over 40 is 0.5. Not equal, so the bridge is unbalanced.', step: 5 },
    { say: 'Your turn: a new bridge on 24 volts. Find both divider voltages, then compare the ratios.', clear: true, show: 8 },
    { say: 'Both nodes sit at 18 volts, and 6 over 18 equals 4 over 12. The bridge is balanced, so the current I 5 is zero, whatever the middle resistor is.' },
    { say: 'Two quick checks to finish. First, a negative middle current.', show: 10 },
    { say: 'Right: 0.3 amps flows upward, so the bottom node is at the higher potential. And non-zero means unbalanced.' },
    { say: 'And the divider voltages for the exam bridge.', show: 11 },
    { say: 'Right: 12 times 30 over 40 is 9 volts at the top, and 12 times 40 over 60 is 8 volts at the bottom.' },
    { say: 'To sum up: find the current I 5 from K C L at the node that links it to known currents, read its sign as a direction, and test balance with the ratio R 1 over R 3 against R 2 over R 4.', clear: true,
      show: { type: 'board', title: 'Balanced bridge', tex: S`\frac{R_1}{R_3} = \frac{R_2}{R_4}\;\Longleftrightarrow\;I_5 = 0` } },
  ],
};

export default {
  id: 'pe-l2-kirchhoff',
  number: 3,
  part: 'pe-basics',
  title: "Lecture 2: Kirchhoff's laws and circuit analysis",
  summary: "Lecture 2 slides 27–33 and Exercise 1 Q3: Kirchhoff's current and voltage laws with their sign rules, the five-step method of circuit analysis (slide 31 example), the Exercise 1 circuit with a current source, three resistors and a diode (currents, voltages, source voltage and every component's power), and the Mini Exam 1 bridge (equations, middle current, balance condition).",
  intro: S`<p>Lecture 2, analysis part: Kirchhoff's laws turn any circuit into a set of equations. The method is applied to the slide 31 example, to Exercise 1 question 3 (a current source, three resistors and a diode) and to the five-resistor bridge from Mini Exam 1.</p>`,
  lessons: [L_LAWS, L_METHOD, L_EXERCISE, L_POWER, L_BRIDGE_EQ, L_BRIDGE_BAL],
  matlab: [],
  assignments: [
    {
      id: 'p1-kcl-kvl',
      title: 'Problem 1 — KCL at a node, KVL around a loop',
      difficulty: 'core',
      examples: ['kirchhoff-laws'],
      statement: S`<p>(i) At the node of the figure, $I_1 = 6$ A, $I_2 = 2.5$ A and $I_5 = 1.5$ A flow in and $I_3 = 7$ A flows out; $I_4$ is drawn flowing out. (ii) In the loop of the KVL figure, $V_s = 30$ V, $I = 3$ A, $R_1 = 4\ \Omega$, $R_2 = 5\ \Omega$.</p>`,
      blocks: [{ type: 'figure', svg: KCL_SVG, caption: 'The node of part (i).' }, { type: 'figure', svg: KVL_SVG, caption: 'The loop of part (ii).' }],
      parts: [
        { label: '(a)', prompt: S`(i) $I_4$ in A.`, kind: 'numeric', answer: '3', tol: 0.01,
          hints: ['In counted +, out counted −, the sum is zero.', S`$6 + 2.5 + 1.5 - 7 - I_4 = 0$.`, S`$3 - I_4 = 0$.`],
          walkthrough: [{ do: S`$I_1 + I_2 + I_5 - I_3 - I_4 = 0$`, why: 'KCL at the node.' }, { do: S`$6 + 2.5 + 1.5 - 7 - I_4 = 0$`, why: 'Put in the known currents.' }, { do: S`$3 - I_4 = 0$`, why: 'Numbers with numbers.' }, { do: S`$I_4 = 3$ A`, why: S`Both sides $+I_4$. Positive: it flows out, as drawn.` }] },
        { label: '(b)', prompt: S`(i) If instead $I_3 = 12$ A, what is $I_4$ in A?`, kind: 'numeric', answer: '-2', tol: 0.01,
          hints: ['Same equation, new value.', S`$6 + 2.5 + 1.5 - 12 - I_4 = 0$.`],
          walkthrough: [{ do: S`$6 + 2.5 + 1.5 - 12 - I_4 = 0$`, why: 'KCL with the new value.' }, { do: S`$-2 - I_4 = 0$`, why: 'Numbers with numbers.' }, { do: S`$I_4 = -2$ A`, why: S`Both sides $+I_4$. Negative: 2 A actually flows <b>into</b> the node.` }] },
        { label: '(c)', prompt: S`(ii) $V_3$ in V.`, kind: 'numeric', answer: '3', tol: 0.01,
          hints: [S`Walk the loop: $V_s - R_1 I - R_2 I - V_3 = 0$.`, S`$30 - 4\cdot 3 - 5\cdot 3 - V_3 = 0$.`],
          walkthrough: [{ do: S`$V_s - R_1 I - R_2 I - V_3 = 0$`, why: 'KVL clockwise: source up, three drops.' }, { do: S`$30 - 12 - 15 - V_3 = 0$`, why: 'Put in the values.' }, { do: S`$3 - V_3 = 0\;\Rightarrow\;V_3 = 3$ V`, why: S`Both sides $+V_3$.` }] },
        { label: '(d)', prompt: S`(ii) $R_3$ in Ω.`, kind: 'numeric', answer: '1', tol: 0.01,
          hints: ["Ohm's law backwards.", S`$R_3 = V_3 / I = 3 / 3$.`],
          walkthrough: [{ do: S`$R_3 = \dfrac{V_3}{I}$`, why: "Ohm's law solved for R." }, { do: S`$R_3 = \dfrac{3}{3} = 1\ \Omega$`, why: 'Put in the values.' }, { do: S`$12 + 15 + 3 = 30$ V ✓`, why: 'The drops add up to the source.' }] },
      ],
    },
    {
      id: 'p2-food-for-thought',
      title: "Problem 2 — Slide 31's food for thought: V1 = 100 V, V2 = 20 V",
      difficulty: 'core',
      examples: ['method'],
      statement: S`<p>The slide 31 circuit (same resistors $R_1 = 10\ \Omega$, $R_2 = 5\ \Omega$, $R_3 = 20\ \Omega$, same arrows), but with the sources swapped in size: $V_1 = 100$ V and $V_2 = 20$ V.</p>`,
      blocks: [{ type: 'figure', svg: SLIDE31_SVG, caption: 'Slide 31 circuit (the figure shows the original source values).' }],
      parts: [
        { label: '(a)', prompt: S`$I_3$ in A.`, kind: 'numeric', answer: '10', tol: 0.01,
          hints: ['Start with the loop that has only one unknown.', S`Loop 1: $V_1 - R_1 I_3 = 0$.`, S`$I_3 = 100/10$.`],
          walkthrough: [{ do: S`$V_1 - R_1 I_3 = 0$`, why: 'KVL loop 1.' }, { do: S`$V_1 = R_1 I_3\;\Rightarrow\;I_3 = \dfrac{V_1}{R_1}$`, why: S`Both sides $+R_1I_3$, then $\div R_1$.` }, { do: S`$I_3 = \dfrac{100}{10} = 10$ A`, why: 'Put in the values.' }] },
        { label: '(b)', prompt: S`$I_2$ in A (keep the sign).`, kind: 'numeric', answer: '-3.2', tol: 0.01,
          hints: [S`Loop 2: $V_2 - R_3 I_2 - R_2 I_2 - R_1 I_3 = 0$.`, S`$20 - 25 I_2 - 100 = 0$.`, S`$-80 - 25 I_2 = 0$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We put the values and $I_3 = 10$ A into loop 2 and solve for $I_2$.</p>` },
            { type: 'derive', colors: { Ib: 6, Ic: 3, k: 8, n: 4 }, steps: [
              { kind: 'sub', label: S`Values and $I_3 = 10$ into (3)`, from: S`20 - 20\,I_2 - 5\,I_2 - 10\,\T{Ic-1}{I_3} = 0\qquad I_3 = \T{Ic-2}{10}`, to: S`20 - 20\,I_2 - 5\,I_2 - 10\cdot\T{Ic-2}{10} = 0`, arrows: { 'Ic-2': '' }, why: S`$V_2 = 20$, $R_3 = 20$, $R_2 = 5$, $R_1 = 10$.` },
              { kind: 'calc', label: S`$10\cdot 10 = 100$`, to: S`20 - 20\,I_2 - 5\,I_2 - 100 = 0`, why: 'Multiply out the known product.' },
              { kind: 'calc', label: S`Numbers: $20 - 100 = -80$`, to: S`-80 - 20\,I_2 - 5\,I_2 = 0`, why: 'Numbers with numbers.' },
              { kind: 'calc', label: S`$-20I_2 - 5I_2 = -25I_2$`, to: S`-80 - 25\,I_2 = 0`, why: S`Both are a number times $I_2$.` },
              { kind: 'both', label: S`Both sides $+80$`, from: S`\T{k-1}{-80} - 25\,I_2 = 0`, to: S`-25\,I_2 = \T{k-1}{80}`, arrows: { 'k-1': '' }, why: 'Moves the number to the right.' },
              { kind: 'both', label: S`Both sides $\div(-25)$`, from: S`\T{k-1}{-25}\,I_2 = 80`, to: S`I_2 = \frac{80}{\T{k-1}{-25}}`, arrows: { 'k-1': '' }, why: S`Frees $I_2$.` },
              { kind: 'result', label: S`$80 \div (-25)$`, to: S`\T{Ib-1}{I_2} = -3.2\text{ A}`, why: S`Negative: $I_2$ now flows from B towards C, opposite to its arrow.` },
            ] },
          ] },
        { label: '(c)', prompt: S`$I_1$ in A.`, kind: 'numeric', answer: '13.2', tol: 0.01,
          hints: [S`Node B: $I_1 + I_2 = I_3$.`, S`$I_1 = I_3 - I_2 = 10 - (-3.2)$.`],
          walkthrough: [{ do: S`$I_1 + I_2 = I_3\;\Rightarrow\;I_1 = I_3 - I_2$`, why: S`KCL at B, both sides $-I_2$.` }, { do: S`$I_1 = 10 - (-3.2)$`, why: 'Put in the currents, keeping the sign.' }, { do: S`$I_1 = 13.2$ A`, why: 'Minus a negative is plus. Positive: V1 now drives current into node B.' }] },
        { label: '(d)', prompt: S`What does the negative $I_2$ mean physically?`, kind: 'choice', choices: ['A calculation error', 'The 100 V source now charges the 20 V source: current flows into V2 at its + terminal', 'No current flows in R2 and R3', 'The circuit is unbalanced'], answer: 1,
          hints: ['A negative current flows opposite to its arrow.', S`$I_2$ was drawn from C to B; it actually flows from B to C, into the + of V2.`] },
      ],
    },
    {
      id: 'p3-diode-circuit',
      title: 'Problem 3 — Current source, resistors and a diode (Exercise 1 Q3 type)',
      difficulty: 'core',
      examples: ['exercise-circuit', 'exercise-power'],
      statement: S`<p>The circuit of Exercise 1 Q3 (figure) with $R_1 = 0.5\ \Omega$, $R_2 = 4\ \Omega$, $R_3 = 1\ \Omega$, $I_s = 8$ A and a diode with forward drop $V_D = 2$ V. (a) Solve for the resistor voltages and currents and the source voltage. (b) Calculate the power dissipated in each passive component.</p>`,
      blocks: [{ type: 'figure', svg: EX_SVG, caption: 'Circuit and annotations as in Exercise 1 Q3.' }],
      parts: [
        { label: '(a)', prompt: S`$I_3$ in A.`, kind: 'numeric', answer: '6', tol: 0.01,
          hints: [S`KCL at A gives $I_2 = I_s - I_3$; loop 2 gives $V_D + R_3 I_3 - R_2 I_2 = 0$.`, S`$2 + I_3 - 4(8 - I_3) = 0$.`, S`$2 + I_3 - 32 + 4I_3 = -30 + 5I_3 = 0$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We write KCL at A and KVL around loop 2, substitute $I_2 = I_s - I_3$, and solve for $I_3$.</p>` },
            { type: 'derive', colors: EXC, steps: [
              { kind: 'sub', label: 'Values into loop 2', from: S`\T{VD-x}{V_D} + \T{Rt-x}{R_3}\,I_3 - \T{Rw-x}{R_2}\,I_2 = 0\qquad V_D = \T{VD-1}{2},\ R_3 = \T{Rt-1}{1},\ R_2 = \T{Rw-1}{4}`, to: S`\T{VD-1}{2} + \T{Rt-1}{1}\cdot I_3 - \T{Rw-1}{4}\,I_2 = 0`, arrows: { 'VD-1': '', 'Rt-1': '', 'Rw-1': '' }, why: 'Loop 2 with Ohm for R2 and R3.' },
              { kind: 'sub', label: S`$I_2 = 8 - I_3$ (KCL at A)`, from: S`2 + I_3 - 4\,\T{Ib-1}{I_2} = 0\qquad I_2 = \T{Ib-2}{(8 - I_3)}`, to: S`2 + I_3 - 4\,\T{Ib-2}{(8 - I_3)} = 0`, arrows: { 'Ib-2': '' }, why: S`$I_s = I_2 + I_3$, both sides $-I_3$.` },
              { kind: 'expand', label: S`$-4$ into the bracket`, from: S`2 + I_3 \T{m-1}{- 4}\,(8 - I_3) = 0`, to: S`2 + I_3 \T{m-1}{- 32} \T{m-2}{+ 4\,I_3} = 0`, map: { 'm-1': ['m-1', 'm-2'] }, arrows: { 'm-1': '' }, why: 'Minus times minus is plus.' },
              { kind: 'calc', label: S`Numbers: $2 - 32 = -30$`, to: S`-30 + I_3 + 4\,I_3 = 0`, why: 'Numbers with numbers.' },
              { kind: 'calc', label: S`$I_3 + 4I_3 = 5I_3$`, to: S`-30 + 5\,I_3 = 0`, why: S`Both are a number times $I_3$ ($I_3 = 1\cdot I_3$).` },
              { kind: 'both', label: S`Both sides $+30$`, to: S`5\,I_3 = 30`, why: S`Adding 30 cancels $-30$ on the left.` },
              { kind: 'both', label: S`Both sides $\div 5$`, to: S`I_3 = \frac{30}{5} = 6\text{ A}`, why: 'Positive: the diode conducts.' },
            ] },
          ] },
        { label: '(b)', prompt: S`$I_2$ in A.`, kind: 'numeric', answer: '2', tol: 0.01,
          hints: ['KCL at A.', S`$I_2 = I_s - I_3 = 8 - 6$.`],
          walkthrough: [{ do: S`$I_2 = I_s - I_3$`, why: 'KCL at node A rearranged.' }, { do: S`$I_2 = 8 - 6$`, why: 'Put in the values.' }, { do: S`$I_2 = 2$ A`, why: 'Positive: down through R2 as drawn.' }] },
        { label: '(c)', prompt: S`$V_2$ in V.`, kind: 'numeric', answer: '8', tol: 0.01,
          hints: ["Ohm's law on R2.", S`$V_2 = R_2 I_2 = 4\cdot 2$.`],
          walkthrough: [{ do: S`$V_2 = R_2 I_2$`, why: "Ohm's law." }, { do: S`$V_2 = 4\cdot 2 = 8$ V`, why: 'Put in the values.' }, { do: S`$V_1 = 0.5\cdot 8 = 4$ V, $V_3 = 1\cdot 6 = 6$ V`, why: 'The same for R1 (current Is) and R3 (current I3).' }] },
        { label: '(d)', prompt: S`Source voltage $V_s$ in V.`, kind: 'numeric', answer: '12', tol: 0.01,
          hints: [S`Loop 1: $V_1 + V_2 - V_s = 0$.`, S`$V_1 = R_1 I_s = 4$ V, so $V_s = 4 + 8$.`],
          walkthrough: [{ do: S`$V_1 + V_2 - V_s = 0\;\Rightarrow\;V_s = V_1 + V_2$`, why: S`KVL loop 1, both sides $+V_s$.` }, { do: S`$V_s = 4 + 8 = 12$ V`, why: S`$V_1 = 0.5\cdot 8 = 4$ V.` }, { do: S`Loop 2: $2 + 6 - 8 = 0$ ✓`, why: 'Both loops close.' }] },
        { label: '(e)', prompt: S`Power in $R_3$, in W.`, kind: 'numeric', answer: '36', tol: 0.01,
          hints: [S`$P_3 = V_3 I_3$.`, S`$6\cdot 6$.`],
          walkthrough: [{ do: S`$P_3 = V_3 I_3$`, why: 'Voltage times current.' }, { do: S`$P_3 = 6\cdot 6 = 36$ W`, why: S`Check: $I_3^2 R_3 = 36\cdot 1$.` }, { do: S`$P_1 = 4\cdot 8 = 32$ W, $P_2 = 8\cdot 2 = 16$ W`, why: 'The other two resistors the same way.' }] },
        { label: '(f)', prompt: S`Power dissipated in the diode, in W.`, kind: 'numeric', answer: '12', tol: 0.01,
          hints: [S`$P_D = V_D I_3$.`, S`$2\cdot 6$.`],
          walkthrough: [{ do: S`$P_D = V_D\,I_3$`, why: 'The diode carries I3 at its forward drop.' }, { do: S`$P_D = 2\cdot 6 = 12$ W`, why: 'Put in the values.' }, { do: S`$32 + 16 + 36 + 12 = 96$ W $= V_s I_s = 12\cdot 8$ ✓`, why: 'Delivered equals absorbed.' }] },
      ],
    },
    {
      id: 'p11-bridge-full-solve',
      title: 'P11 — Bridge, full solve',
      difficulty: 'exam',
      examples: ['method', 'bridge-equations', 'bridge-current-balance'],
      statement: S`<p>Same bridge as the Mini Exam figure (lesson "Bridge circuit (Mini Exam 1): writing the equations") but with $V_s = 12$ V, $R_1 = 2\ \Omega$ (L–T), $R_2 = 4\ \Omega$ (L–B), $R_3 = 4\ \Omega$ (T–R), $R_4 = 2\ \Omega$ (B–R), $R_5 = 4\ \Omega$ (T–B). Current directions as in the figure. Solve all six currents.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`$I_5$ in A (positive = downward, T → B)`, kind: 'numeric', answer: '0.6', tol: 1e-3,
          hints: [String.raw`Write the 3 KCL + 3 KVL equations of the bridge (lesson "writing the equations") with these resistor values. Six unknowns, six equations.`,
            String.raw`Use KCL to remove unknowns: node T gives $I_3=I_1-I_5$, node B gives $I_4=I_2+I_5$. Put these into loops 2 and 3, and solve loop 1 for $I_1$.`,
            String.raw`Loop 1, $-2I_1-4I_5+4I_2=0$, gives $I_1=2I_2-2I_5$. Loop 3 becomes $12-6I_2-2I_5=0$.`],
          solution: String.raw`Eliminate $I_3$, $I_4$ (KCL at T and B) and $I_1$ (loop 1): $I_2=3I_5$ and $12-20I_5=0$, so $I_5=0.6$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We write the 3 KCL + 3 KVL equations with these values, use KCL to remove $I_3$ and $I_4$, and solve the three loop equations for $I_1$, $I_2$, $I_5$.</p>` },
            { type: 'derive', title: String.raw`Solve for $I_5$`, colors: { ...BRIDGE_COLORS, m: 4, p: 4, q: 4, k: 8 }, steps: [
              { kind: 'start', label: 'The 3 KCL + 3 KVL from the bridge section, with these values',
                from: String.raw`\begin{aligned}&I=I_1+I_2,\quad I_1=I_3+I_5,\quad I_2+I_5=I_4\\&-R_1I_1-R_5I_5+R_2I_2=0\\&-R_3I_3+R_4I_4+R_5I_5=0\\&V_s-R_2I_2-R_4I_4=0\end{aligned}`,
                to: String.raw`\begin{aligned}&I=I_1+I_2,\quad I_1=I_3+I_5,\quad I_2+I_5=I_4\\&\text{L1: }-2I_1-4I_5+4I_2=0\\&\text{L2: }-4I_3+2I_4+4I_5=0\\&\text{L3: }12-4I_2-2I_4=0\end{aligned}`,
                why: String.raw`Plan: use KCL to remove unknowns, leaving three loop equations in three unknowns.` },
              { kind: 'both', label: String.raw`Node T: both sides $-I_5$`,
                from: String.raw`\T{Ia-1}{I_1}=\T{Ic-1}{I_3}+\T{Ie-1}{I_5}\qquad \T{Ib-1}{I_2}+\T{Ie-2}{I_5}=\T{Id-1}{I_4}`,
                to: String.raw`\T{Ia-1}{I_1}-\T{Ie-1}{I_5}=\T{Ic-1}{I_3}\qquad \T{Ib-1}{I_2}+\T{Ie-2}{I_5}=\T{Id-1}{I_4}`, arrows: { 'Ie-1': '− I5 on both sides' },
                why: String.raw`Now $I_3=I_1-I_5$. Node B already reads $I_4=I_2+I_5$. These two let us remove $I_3$ and $I_4$.` },
              sub1(String.raw`$I_3$ and $I_4$ into L2`,
                String.raw`-4\,\T{Ic-1}{I_3}+2\,\T{Id-1}{I_4}+4I_5=0\qquad I_3=\T{Ic-2}{(I_1-I_5)},\quad I_4=\T{Id-2}{(I_2+I_5)}`,
                String.raw`-4\,\T{Ic-2}{(I_1-I_5)}+2\,\T{Id-2}{(I_2+I_5)}+4I_5=0`, { 'Ic-2': '', 'Id-2': '' },
                String.raw`Replace each current by the expression it equals.`),
              sub1(String.raw`$I_4$ into L3`,
                String.raw`12-4I_2-2\,\T{Id-1}{I_4}=0\qquad I_4=\T{Id-2}{(I_2+I_5)}`,
                String.raw`12-4I_2-2\,\T{Id-2}{(I_2+I_5)}=0`, { 'Id-2': '' },
                String.raw`Now only $I_1$, $I_2$, $I_5$ remain (L1 already had only those).`),
              { kind: 'both', label: String.raw`L1: both sides $+2I_1$`,
                from: String.raw`-\T{Ia-1}{2I_1}-4I_5+4I_2=0`,
                to: String.raw`-4I_5+4I_2=\T{Ia-1}{2I_1}`, arrows: { 'Ia-1': '+ 2 I1 on both sides' },
                why: String.raw`Get $I_1$ on its own side so it can be substituted elsewhere.` },
              { kind: 'both', label: String.raw`Both sides $\div2$`,
                from: String.raw`-4I_5+4I_2=\T{k-1}{2}\,\T{Ia-1}{I_1}`,
                to: String.raw`\frac{-4I_5+4I_2}{\T{k-1}{2}}=\T{Ia-1}{I_1}`, arrows: { 'k-1': '÷ 2 on both sides' },
                why: String.raw`Frees $I_1$.` },
              { kind: 'calc', label: String.raw`Divide each term by 2`, to: String.raw`2I_2-2I_5=\T{Ia-1}{I_1}`,
                why: String.raw`$-4I_5/2=-2I_5$ and $4I_2/2=2I_2$ (reordered).` },
              { kind: 'expand', label: 'L2: multiply out the brackets',
                from: String.raw`\T{m-1}{-4}\,(I_1-I_5)+\T{p-1}{2}\,(I_2+I_5)+4I_5=0`,
                to: String.raw`\T{m-1}{-4}I_1\T{m-2}{+4}I_5+\T{p-1}{2}I_2+\T{p-2}{2}I_5+4I_5=0`, map: { 'm-1': ['m-1', 'm-2'], 'p-1': ['p-1', 'p-2'] }, arrows: { 'm-1': '× each term', 'p-1': '× each term' },
                why: String.raw`$-4\cdot(-I_5)=+4I_5$: minus times minus is plus.` },
              { kind: 'calc', label: String.raw`Collect the $I_5$-terms: $4+2+4=10$`,
                from: String.raw`-4I_1+\T{Ie-1}{4I_5}+2I_2+\T{Ie-2}{2I_5}+\T{Ie-3}{4I_5}=0`,
                to: String.raw`-4I_1+2I_2+\T{Ie-4}{10I_5}=0`, map: { 'Ie-1': ['Ie-4'], 'Ie-2': ['Ie-4'], 'Ie-3': ['Ie-4'] }, arrows: { 'Ie-1': '', 'Ie-2': '4 + 2 + 4' },
                why: String.raw`All three are a number times $I_5$, so the numbers add.` },
              { kind: 'expand', label: 'L3: multiply out the bracket',
                from: String.raw`12-4I_2-\T{q-1}{2}\,(I_2+I_5)=0`,
                to: String.raw`12-4I_2-\T{q-1}{2}I_2-\T{q-2}{2}I_5=0`, map: { 'q-1': ['q-1', 'q-2'] }, arrows: { 'q-1': '× each term' },
                why: String.raw`The minus in front applies to both terms.` },
              { kind: 'calc', label: String.raw`Collect the $I_2$-terms: $-4-2=-6$`,
                from: String.raw`12-\T{Ib-1}{4I_2}-\T{Ib-2}{2I_2}-2I_5=0`,
                to: String.raw`12-\T{Ib-3}{6I_2}-2I_5=0`, map: { 'Ib-1': ['Ib-3'], 'Ib-2': ['Ib-3'] }, arrows: { 'Ib-2': '4 + 2' },
                why: String.raw`L3 now reads $12-6I_2-2I_5=0$.` },
              sub1(String.raw`$I_1=2I_2-2I_5$ into L2`,
                String.raw`-4\,\T{Ia-1}{I_1}+2I_2+10I_5=0\qquad I_1=\T{Ia-2}{(2I_2-2I_5)}`,
                String.raw`-4\,\T{Ia-2}{(2I_2-2I_5)}+2I_2+10I_5=0`, { 'Ia-2': 'from L1' },
                String.raw`L2 then has only $I_2$ and $I_5$.`),
              { kind: 'expand', label: 'Multiply out the bracket',
                from: String.raw`\T{m-1}{-4}\,(2I_2-2I_5)+2I_2+10I_5=0`,
                to: String.raw`\T{m-1}{-8I_2}\T{m-2}{+8I_5}+2I_2+10I_5=0`, map: { 'm-1': ['m-1', 'm-2'] }, arrows: { 'm-1': '× each term' },
                why: String.raw`$-4\cdot2I_2=-8I_2$ and $-4\cdot(-2I_5)=+8I_5$.` },
              { kind: 'calc', label: 'Collect like terms',
                from: String.raw`\T{Ib-1}{-8I_2}+\T{Ie-1}{8I_5}+\T{Ib-2}{2I_2}+\T{Ie-2}{10I_5}=0`,
                to: String.raw`\T{Ib-3}{-6I_2}+\T{Ie-3}{18I_5}=0`, map: { 'Ib-1': ['Ib-3'], 'Ib-2': ['Ib-3'], 'Ie-1': ['Ie-3'], 'Ie-2': ['Ie-3'] }, arrows: { 'Ib-2': '−8 + 2', 'Ie-1': '8 + 10' },
                why: String.raw`$I_2$-terms with $I_2$-terms, $I_5$-terms with $I_5$-terms.` },
              { kind: 'both', label: String.raw`Both sides $+6I_2$`,
                from: String.raw`-\T{Ib-1}{6I_2}+18I_5=0`,
                to: String.raw`18I_5=\T{Ib-1}{6I_2}`, arrows: { 'Ib-1': '+ 6 I2 on both sides' },
                why: String.raw`Adding $6I_2$ cancels it on the left and makes it appear on the right with a $+$.` },
              { kind: 'both', label: String.raw`Both sides $\div6$`,
                from: String.raw`18I_5=\T{k-1}{6}\,\T{Ib-1}{I_2}`,
                to: String.raw`\frac{18I_5}{\T{k-1}{6}}=\T{Ib-1}{I_2}`, arrows: { 'k-1': '÷ 6 on both sides' },
                why: String.raw`Frees $I_2$.` },
              { kind: 'calc', label: String.raw`$18\div6=3$`, to: String.raw`3I_5=\T{Ib-1}{I_2}`, why: String.raw`So $I_2=3I_5$.` },
              sub1(String.raw`$I_2=3I_5$ into L3`,
                String.raw`12-6\,\T{Ib-1}{I_2}-2I_5=0\qquad I_2=\T{Ib-2}{3I_5}`,
                String.raw`12-6\cdot\T{Ib-2}{3I_5}-2I_5=0`, { 'Ib-2': '' },
                String.raw`One equation, one unknown.`),
              { kind: 'calc', label: String.raw`$6\cdot3=18$`, to: String.raw`12-\T{Ie-1}{18I_5}-\T{Ie-2}{2I_5}=0`, why: String.raw`Multiply out.` },
              { kind: 'calc', label: String.raw`$-18-2=-20$`, to: String.raw`12-\T{Ie-3}{20I_5}=0`, map: { 'Ie-1': ['Ie-3'], 'Ie-2': ['Ie-3'] }, arrows: { 'Ie-2': '18 + 2' }, why: String.raw`Collect the $I_5$-terms.` },
              { kind: 'both', label: String.raw`Both sides $+20I_5$`, to: String.raw`12=\T{Ie-3}{20I_5}`, arrows: { 'Ie-3': '+ 20 I5 on both sides' }, why: String.raw`Moves the $I_5$-term to the right with a $+$.` },
              { kind: 'both', label: String.raw`Both sides $\div20$`,
                from: String.raw`12=\T{k-1}{20}\,\T{Ie-1}{I_5}`,
                to: String.raw`\frac{12}{\T{k-1}{20}}=\T{Ie-1}{I_5}`, arrows: { 'k-1': '÷ 20 on both sides' },
                why: String.raw`Frees $I_5$.` },
              { kind: 'result', label: String.raw`$12\div20$`, to: String.raw`\T{Ie-1}{I_5}=0.6\text{ A}`,
                why: String.raw`Positive: downward, T higher than B.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`$I_2$ in A`, kind: 'numeric', answer: '1.8', tol: 1e-3,
          hints: [String.raw`You already met $I_2$ while solving (a). Which relation between $I_2$ and $I_5$ came out of loop 2?`, String.raw`From the solution of (a): $I_2=3I_5$.`, String.raw`$I_2=3\cdot0.6$.`],
          solution: String.raw`$I_2=3I_5=3\cdot0.6=1.8$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We put $I_5=0.6$ A into $I_2=3I_5$ from part (a).</p>` },
            { type: 'derive', colors: BRIDGE_COLORS, steps: [
              sub1(String.raw`$I_5=0.6$`, String.raw`I_2=3\,\T{Ie-x}{I_5}\qquad I_5=\T{Ie-1}{0.6}`, String.raw`I_2=3\cdot\T{Ie-1}{0.6}`, { 'Ie-1': 'I5 = 0.6 A' }, String.raw`Back-substitute the value just found.`),
              { kind: 'result', label: String.raw`$3\cdot0.6$`, to: String.raw`\T{Ib-1}{I_2}=1.8\text{ A}`, why: String.raw`Positive: flows as drawn, L → B.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`$I_1$ in A`, kind: 'numeric', answer: '2.4', tol: 1e-3,
          hints: [String.raw`Loop 1 contains only $I_1$, $I_2$ and $I_5$, and you now know two of them.`, String.raw`From L1: $I_1=2I_2-2I_5$.`, String.raw`$I_1=2\cdot1.8-2\cdot0.6$.`],
          solution: String.raw`$I_1=2I_2-2I_5=3.6-1.2=2.4$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We put $I_2$ and $I_5$ into $I_1=2I_2-2I_5$ (L1 rearranged).</p>` },
            { type: 'derive', colors: BRIDGE_COLORS, steps: [
              sub1(String.raw`$I_2=1.8$, $I_5=0.6$`, String.raw`I_1=2\,\T{Ib-x}{I_2}-2\,\T{Ie-x}{I_5}\qquad I_2=\T{Ib-1}{1.8},\quad I_5=\T{Ie-1}{0.6}`, String.raw`I_1=2\cdot\T{Ib-1}{1.8}-2\cdot\T{Ie-1}{0.6}`, { 'Ib-1': '', 'Ie-1': '' }, String.raw`Each number keeps the colour of its current.`),
              { kind: 'result', label: String.raw`$3.6-1.2$`, to: String.raw`\T{Ia-1}{I_1}=3.6-1.2=2.4\text{ A}`, why: String.raw`Positive: L → T as drawn.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`$I_3$ in A`, kind: 'numeric', answer: '1.8', tol: 1e-3,
          hints: [String.raw`Which node has $I_3$ together with two currents you already know?`, String.raw`Node T: $I_3=I_1-I_5$.`, String.raw`$I_3=2.4-0.6$.`],
          solution: String.raw`KCL at T: $I_3=I_1-I_5=2.4-0.6=1.8$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use KCL at node T, $I_3=I_1-I_5$.</p>` },
            { type: 'derive', colors: BRIDGE_COLORS, steps: [
              sub1(String.raw`$I_1=2.4$, $I_5=0.6$`, String.raw`I_3=\T{Ia-x}{I_1}-\T{Ie-x}{I_5}\qquad I_1=\T{Ia-1}{2.4},\quad I_5=\T{Ie-1}{0.6}`, String.raw`I_3=\T{Ia-1}{2.4}-\T{Ie-1}{0.6}`, { 'Ia-1': '', 'Ie-1': '' }, String.raw`What enters T through $R_1$ and does not go down $R_5$ leaves through $R_3$.`),
              { kind: 'result', label: String.raw`$2.4-0.6$`, to: String.raw`\T{Ic-1}{I_3}=1.8\text{ A}`, why: String.raw`Positive: T → R as drawn.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`$I_4$ in A`, kind: 'numeric', answer: '2.4', tol: 1e-3,
          hints: [String.raw`Which node has $I_4$ together with two currents you already know?`, String.raw`Node B: $I_4=I_2+I_5$.`, String.raw`$I_4=1.8+0.6$.`],
          solution: String.raw`KCL at B: $I_4=I_2+I_5=1.8+0.6=2.4$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use KCL at node B, $I_4=I_2+I_5$.</p>` },
            { type: 'derive', colors: BRIDGE_COLORS, steps: [
              sub1(String.raw`$I_2=1.8$, $I_5=0.6$`, String.raw`I_4=\T{Ib-x}{I_2}+\T{Ie-x}{I_5}\qquad I_2=\T{Ib-1}{1.8},\quad I_5=\T{Ie-1}{0.6}`, String.raw`I_4=\T{Ib-1}{1.8}+\T{Ie-1}{0.6}`, { 'Ib-1': '', 'Ie-1': '' }, String.raw`Both currents flow into B; together they leave through $R_4$.`),
              { kind: 'result', label: String.raw`$1.8+0.6$`, to: String.raw`\T{Id-1}{I_4}=2.4\text{ A}`, why: String.raw`Positive: B → R as drawn.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Source current $I$ in A`, kind: 'numeric', answer: '4.2', tol: 1e-3,
          hints: [String.raw`The source current enters the bridge at node L. Where does it go from there?`, String.raw`Node L: $I=I_1+I_2$.`, String.raw`$I=2.4+1.8$; check with loop 3.`],
          solution: String.raw`KCL at L: $I=I_1+I_2=2.4+1.8=4.2$ A.`,
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use KCL at node L, then check the answer in loop 3.</p>` },
            { type: 'derive', colors: BRIDGE_COLORS, steps: [
              sub1(String.raw`$I_1=2.4$, $I_2=1.8$`, String.raw`I=\T{Ia-x}{I_1}+\T{Ib-x}{I_2}\qquad I_1=\T{Ia-1}{2.4},\quad I_2=\T{Ib-1}{1.8}`, String.raw`I=\T{Ia-1}{2.4}+\T{Ib-1}{1.8}`, { 'Ia-1': '', 'Ib-1': '' }, String.raw`The source current splits into the two top branches at L.`),
              { kind: 'result', label: String.raw`$2.4+1.8$`, to: String.raw`\T{It-1}{I}=4.2\text{ A}`, why: String.raw`The whole bridge draws 4.2 A from the 12 V source.` },
              { kind: 'check', label: 'Check loop 3',
                from: String.raw`12-4\,\T{Ib-1}{I_2}-2\,\T{Id-1}{I_4}=0`,
                to: String.raw`12-4\cdot\T{Ib-1}{1.8}-2\cdot\T{Id-1}{2.4}=12-7.2-4.8=0\ \checkmark`,
                why: String.raw`Balance check: $\frac{2}{4}\neq\frac{4}{2}$, so $I_5\neq0$ as expected; positive means downward, T higher than B.` },
            ] },
          ] },
      ],
    },
  ],
};
