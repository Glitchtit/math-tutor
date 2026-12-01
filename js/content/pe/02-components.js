// Power Electronics 1 (EE.PEE.210) — Lecture 2, slides 3–26: electrical quantities, the fundamental laws (Ohm, Faraday,
// Lenz, Ampère, Kirchhoff), the components (resistor, voltage divider, capacitor, inductor, diode, transistor), and
// Exercise 1 Q2 (how a capacitor and an inductor build their fields, Ampère's and Faraday's laws).
// Numbers computed in the scratchpad (pe-l2-numbers.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Horizontal parts are 60 px long, vertical parts 60 px tall.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const indH = (x, y) => `M${x} ${y}h10a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0h10`;
const indV = (x, y) => `M${x} ${y}v10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10v10`;
const capH = (x, y) => `M${x} ${y}h25M${x + 25} ${y - 12}v24M${x + 35} ${y - 12}v24M${x + 35} ${y}h25`;
const capV = (x, y) => `M${x} ${y}v25M${x - 12} ${y + 25}h24M${x - 12} ${y + 35}h24M${x} ${y + 35}v25`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const acsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><path class="sch" d="M${cx - 10} ${cy}c4 -10 6 -10 10 0s6 10 10 0"/>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
// diode pointing right (anode left), 60 px long
const diodeH = (x, y) => `<path class="sch" d="M${x} ${y}h20M${x + 40} ${y}h20M${x + 40} ${y - 10}v20"/><polygon class="sch" points="${x + 20},${y - 10} ${x + 20},${y + 10} ${x + 40},${y}"/>`;
// generic switch, 60 px long, open
const swH = (x, y) => `<path class="sch" d="M${x} ${y}h18M${x + 42} ${y}h18M${x + 21} ${y}l18 -12"/><circle class="sch" cx="${x + 20}" cy="${y}" r="2.5"/><circle class="sch" cx="${x + 40}" cy="${y}" r="2.5"/>`;
// coloured arrows: right, left, down, up (tail at x,y; length n)
const arR = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}h${n}"/><polygon class="f${c}" points="${x + n},${y - 5} ${x + n + 9},${y} ${x + n},${y + 5}"/>`;
const arL = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}h${-n}"/><polygon class="f${c}" points="${x - n},${y - 5} ${x - n - 9},${y} ${x - n},${y + 5}"/>`;
const arD = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}v${n}"/><polygon class="f${c}" points="${x - 5},${y + n} ${x},${y + n + 9} ${x + 5},${y + n}"/>`;
const arU = (x, y, n, c = 'a') => `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x} ${y}v${-n}"/><polygon class="f${c}" points="${x - 5},${y - n} ${x},${y - n - 9} ${x + 5},${y - n}"/>`;

// ── Figures ──────────────────────────────────────────────────────────────
const QTY_SVG = `<svg viewBox="0 0 300 190" role="img" aria-label="A source of voltage V drives a current i around a loop through a resistor R; the resistor has the voltage v across it, plus at the top.">
  <path class="sch" d="M50 40V77M50 113V160H200V125M200 65V40H50"/><path class="sch" d="${resV(200, 65)}"/>${vsrc(50, 95)}
  ${arR(100, 26, 34)}${txt(112, 18, 'i', 'ca')}${txt(214, 74, '+', 'cb')}${txt(216, 100, 'v', 'cb')}${txt(214, 128, '−', 'cb')}
  ${txt(168, 100, 'R')}${txt(14, 100, 'V')}
</svg>`;

const COMP_SVG = `<svg viewBox="0 0 540 170" role="img" aria-label="The components of a power converter: a transistor drawn as a switch (active), a diode, a resistor, an inductor, a capacitor and a transformer (passive). The transistor and the diode are the semiconductor devices.">
  ${swH(20, 80)}${diodeH(110, 80)}<path class="sch" d="${resH(200, 80)} ${indH(290, 80)} ${capH(380, 80)}"/>
  <path class="sch" d="${indV(475, 50)}"/><path class="sch" d="M493 50v60M499 50v60"/><path class="sch" d="M520 50v10a5 5 0 0 0 0 10a5 5 0 0 0 0 10a5 5 0 0 0 0 10a5 5 0 0 0 0 10v10"/>
  ${txt(14, 112, 'transistor', 'svgtxt')}${txt(122, 112, 'diode', 'svgtxt')}${txt(204, 112, 'resistor', 'svgtxt')}${txt(294, 112, 'inductor', 'svgtxt')}${txt(380, 112, 'capacitor', 'svgtxt')}${txt(458, 130, 'transformer', 'svgtxt')}
  <path class="dim" d="M14 40H86M104 40H530"/>${txt(30, 32, 'active', 'ca')}${txt(290, 32, 'passive', 'cb')}
  <path class="dim" d="M14 140H176"/>${txt(30, 158, 'semiconductors', 'cc')}
</svg>`;

const FARADAY_SVG = `<svg viewBox="0 0 360 200" role="img" aria-label="Faraday's law: a coil of N turns with magnetic flux Φ passing through it from left to right; the coil ends are brought out to two terminals with the induced EMF e between them.">
  ${[0, 1, 2, 3, 4, 5].map((k) => `<ellipse class="sch" cx="${120 + 24 * k}" cy="96" rx="10" ry="38" style="fill:none"/>`).join('')}
  ${arR(50, 82, 250, 'g')}${arR(50, 96, 250, 'g')}${arR(50, 110, 250, 'g')}${txt(314, 100, 'Φ', 'cg')}
  <path class="sch" d="M120 134V172H150M240 134V172H210"/><circle class="sch" cx="150" cy="172" r="4"/><circle class="sch" cx="210" cy="172" r="4"/>
  ${txt(140, 160, '+', 'ca')}${txt(176, 177, 'e', 'ca')}${txt(214, 160, '−', 'ca')}${txt(150, 46, 'N turns')}
</svg>`;

const AMPERE_SVG = `<svg viewBox="0 0 400 200" role="img" aria-label="Ampère's law. Left: a straight wire carrying the current I upwards, with circles of magnetic field H around it. Right: the same wire seen end on, current out of the page, field circles of radius r around it, running anticlockwise.">
  <path class="sch" d="M90 186V14"/>${arU(104, 150, 30, 'a')}${txt(112, 132, 'I', 'ca')}
  ${[60, 100, 140].map((y) => `<ellipse class="sg" cx="90" cy="${y}" rx="44" ry="11" style="fill:none;stroke-width:1.6"/><polygon class="fg" points="${84},${y + 6} ${94},${y + 11} ${84},${y + 16}"/>`).join('')}
  ${txt(140, 64, 'H', 'cg')}
  <circle class="sch" cx="290" cy="100" r="7"/><circle class="dot" cx="290" cy="100" r="2.5"/>
  ${[30, 55, 80].map((r) => `<circle class="sg" cx="290" cy="100" r="${r}" style="fill:none;stroke-width:1.6"/><polygon class="fg" points="${284},${100 - r} ${294},${100 - r - 5} ${294},${100 - r + 5}"/>`).join('')}
  <path class="dim" d="M290 100L329 139"/>${txt(312, 134, 'r')}${txt(300, 92, 'I', 'ca')}${txt(368, 40, 'H', 'cg')}
</svg>`;

const QP = { q: 1, t: 2, I: 3, V: 4, n: 8 };
const FAR = { N: 1, P: 2, t: 3, e: 4 };
const AMP = { H: 1, I: 2, c: 3, r: 4 };

// ───────────────────────────── Lesson 1 ─────────────────────────────
const L_QUANTITIES = {
  id: 'quantities',
  title: "Electrical quantities and Ohm's law",
  blocks: [
    // 0
    { type: 'text', html: S`<p><b>Circuit components</b> (diode, transistor, inductor, capacitor, resistor, transformer) control, convert or condition electrical energy. <b>Circuit analysis</b> examines the electrical quantities voltage, current and power, with Ohm's law, Kirchhoff's laws and (later) the Fourier transform. Why: to model a converter mathematically and to evaluate its performance (losses, dynamics, resonance).</p>` },
    // 1
    { type: 'figure', svg: QTY_SVG, caption: S`A source of voltage $V$ drives a current $i$ through a resistor $R$, which has the voltage $v$ across it.` },
    // 2
    { type: 'callout', kind: 'def', title: 'The three quantities', html: S`<p><b>Current</b> $i = \dfrac{dq}{dt}$ [A]: the rate of charge flow, how many coulombs pass per second (1 A = 1 C/s).</p><p><b>Voltage</b> $v = v_1 - v_2$ [V]: the potential difference between two points, how strongly the charges are pushed.</p><p><b>Power</b> $P = V I$ [W]: the rate of energy transfer (1 W = 1 J/s).</p>` },
    // 3
    { type: 'derive', title: 'With numbers: current, power and resistance from a charge flow', given: S`\T{q-0}{\Delta q} = 0.3\text{ C in }\T{t-0}{\Delta t} = 0.06\text{ s},\quad \T{V-0}{V} = 12\text{ V}`, colors: QP, steps: [
      { kind: 'calc', label: 'A steady flow: the rate is charge divided by time', from: S`i = \frac{dq}{dt}`, to: S`I = \frac{\Delta q}{\Delta t}`,
        why: S`When charge flows at a steady rate, the derivative $\frac{dq}{dt}$ is just the charge passed, $\Delta q$, divided by the time it took, $\Delta t$. A steady current is written with a capital $I$.` },
      { kind: 'sub', label: 'Put in the charge and the time', from: S`I = \frac{\T{q-x}{\Delta q}}{\T{t-x}{\Delta t}}\qquad \Delta q = \T{q-1}{0.3\text{ C}},\ \Delta t = \T{t-1}{0.06\text{ s}}`, to: S`I = \frac{\T{q-1}{0.3\text{ C}}}{\T{t-1}{0.06\text{ s}}}`, arrows: { 'q-1': 'Δq', 't-1': 'Δt' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$0.3 \div 0.06$`, to: S`\T{I-1}{I} = 5\text{ A}`, why: S`$0.3/0.06 = 5$, and a coulomb per second is an ampere.` },
      { kind: 'sub', label: S`Power $P = V I$`, from: S`P = \T{V-x}{V}\,\T{I-x}{I}\qquad V = \T{V-1}{12\text{ V}},\ I = \T{I-1}{5\text{ A}}`, to: S`P = \T{V-1}{12\text{ V}}\cdot\T{I-1}{5\text{ A}}`, arrows: { 'V-1': 'V', 'I-1': 'I' },
        why: 'The power delivered is the voltage times the current through it.' },
      { kind: 'calc', label: S`$12 \cdot 5$`, to: S`P = 60\text{ W}`, why: S`Volt times ampere is watt: 60 joules every second.` },
      { kind: 'sub', label: S`Ohm's law solved for $R$: $R = V / I$`, from: S`R = \frac{\T{V-x}{V}}{\T{I-x}{I}}\qquad V = \T{V-1}{12\text{ V}},\ I = \T{I-1}{5\text{ A}}`, to: S`R = \frac{\T{V-1}{12\text{ V}}}{\T{I-1}{5\text{ A}}} = 2.4\ \Omega`, arrows: { 'V-1': 'V', 'I-1': 'I' },
        why: S`Dividing both sides of $V = I R$ by $I$ gives $R = V/I$; $12/5 = 2.4$, and a volt per ampere is an ohm.` },
      { kind: 'check', label: S`Charge back: $\Delta q = I\,\Delta t$`, from: S`\Delta q = I\,\Delta t`, to: S`\Delta q = 5\cdot 0.06 = 0.3\text{ C}\ \checkmark`, why: 'Five coulombs per second for 0.06 seconds is the 0.3 coulombs we started with.' },
    ] },
    // 4
    { type: 'widget', name: 'plot', config: {
      title: "Ohm's law: current against voltage",
      functions: [{ expr: 'x./R', label: '$I = V/R$ (A)' }],
      params: { R: { min: 1, max: 12, value: 4, step: 0.5, label: '$R$ (Ω)' } },
      xlim: [0, 24], ylim: [0, 12], xlabel: 'V (V)', ylabel: 'I (A)',
      readout: S`At $V = 12$ V: $I = {{12/R}}$ A.`,
    } },
    // 5
    { type: 'guided', title: 'Your turn: current, power and resistance', problem: S`A steady current carries $\Delta q = 0.12$ C of charge through a heater in $\Delta t = 0.04$ s. The heater is on $V = 230$ V. Find the current, the power and the heater's resistance.`, steps: [
      { prompt: S`Current $I = \Delta q / \Delta t$, in A.`, ask: { kind: 'numeric', answer: '3', tol: 0.01, label: 'I =' }, hint: S`$0.12 / 0.04$.`, reveal: S`$I = \dfrac{0.12}{0.04} = 3$ A.` },
      { prompt: S`Power $P = V I$, in W.`, ask: { kind: 'numeric', answer: '690', tol: 0.01, label: 'P =' }, hint: S`$230 \cdot 3$.`, reveal: S`$P = 230 \cdot 3 = 690$ W.` },
      { prompt: S`Resistance $R = V / I$, in Ω.`, ask: { kind: 'numeric', answer: '230/3', tol: 0.01, label: 'R =' }, hint: S`$230 / 3$.`, reveal: S`$R = \dfrac{230}{3} = 76.67\ \Omega$.` },
      { prompt: 'Check the charge:', show: S`$\Delta q = I\,\Delta t = 3 \cdot 0.04 = 0.12$ C ✓`, why: 'Current times time gives back the charge.' },
    ], finale: 'Rate of charge, then power, then Ohm: the same three lines as the worked example.' },
    // 6
    { type: 'quiz', question: S`A resistor carries 2 A with 10 V across it. Doubling the voltage to 20 V gives`, choices: ['1 A and 20 W', '4 A and 80 W', '2 A and 40 W', '4 A and 40 W'], answer: 1,
      explain: S`$R = 10/2 = 5\ \Omega$ stays the same, so $I = 20/5 = 4$ A and $P = 20 \cdot 4 = 80$ W: twice the voltage, four times the power.` },
  ],
  lecture: [
    { say: 'Every component in a power converter does one of three jobs: it controls, converts or conditions electrical energy. To judge how well it does that job, you measure three quantities and use a handful of laws.',
      show: { type: 'board', title: 'Circuit analysis', html: 'components <b>control, convert, condition</b> energy<br>quantities: voltage, current, power' } },
    { say: 'Here is the simplest circuit. A source with voltage V pushes a current i around the loop, through a resistor R, and the resistor gets a voltage v across it.', clear: true, show: 1 },
    { say: 'The current i is the rate at which charge flows: the current i is equal to the derivative of the charge q with respect to time t. It counts the coulombs that pass each second.',
      show: { type: 'board', title: 'Current', tex: S`i = \frac{dq}{dt}\quad[\text{A}]` } },
    { say: 'Its unit is the ampere: one ampere is one coulomb per second.', write: S`1\text{ A} = 1\ \text{C/s}` },
    { say: 'The voltage v is a potential difference: the voltage v is equal to the potential v 1 at one point minus the potential v 2 at the other. It says how hard the charges are pushed, in volts.', write: S`v = v_1 - v_2\quad[\text{V}]` },
    { say: 'The power P is the rate of energy transfer: the power P is equal to the voltage V times the current I. One watt is one joule per second.', write: S`P = V\,I\quad[\text{W}]` },
    { say: 'With numbers: 0.3 coulombs pass in 0.06 seconds, at a steady rate, on a 12 volt source. For a steady flow, the derivative is just the charge passed, delta q, divided by the time taken, delta t.', clear: true, show: 3, step: 0 },
    { say: 'Put the charge passed delta q and the time delta t into the formula.', step: 1,
      moves: { 'q-1': 'The charge passed, 0.3 coulombs, goes on top.', 't-1': 'The time, 0.06 seconds, goes underneath.' } },
    { say: '0.3 divided by 0.06 is 5: the current I is 5 amps. A coulomb per second is an ampere.', step: 2 },
    { say: 'Now the power P is equal to the voltage V times the current I. Put in the 12 volts and the 5 amps.', step: 3,
      moves: { 'V-1': 'The source voltage, 12 volts, takes the place of V.', 'I-1': 'The current, 5 amps, takes the place of I.' } },
    { say: '12 times 5 is 60: the power P is 60 watts, 60 joules every second.', step: 4 },
    { say: "Ohm's law solved for the resistance R: the resistance R is equal to the voltage V divided by the current I.", step: 5,
      moves: { 'V-1': 'The 12 volts goes on top.', 'I-1': 'The 5 amps goes underneath, and 12 over 5 is 2.4 ohms.' } },
    { say: 'Check: the current I times the time delta t, 5 times 0.06, gives back the 0.3 coulombs.', step: 6 },
    { say: "That last line used Ohm's law. Georg Simon Ohm, 1827: the current through a conductor is proportional to the voltage across it. The voltage V is equal to the current I times the resistance R.", clear: true,
      show: { type: 'board', title: "Ohm's law (1827)", tex: S`V = I\,R` } },
    { say: 'Here is the current I against the voltage V for a resistance R of 4 ohms: a straight line through zero. 12 volts drive 3 amps.', show: 4 },
    { say: 'Make the resistance R bigger, up to 12 ohms, and the line gets flatter: the same 12 volts now push only 1 amp.', set: { R: 12 } },
    { say: 'Your turn: a heater on 230 volts. Current, power, resistance, one step at a time.', clear: true, show: 5 },
    { say: 'Well done. 3 amps, 690 watts and 76.7 ohms, from the same three formulas.' },
    { say: 'A quick check on Ohm and power.', show: 6 },
    { say: 'Right: the resistance stays 5 ohms, so twice the voltage drives twice the current, and the power, voltage times current, grows four times.' },
    { say: "To sum up: the current I is the rate of charge flow, the power P is the voltage V times the current I, and Ohm's law says the voltage V is equal to the current I times the resistance R.", clear: true,
      show: { type: 'board', title: 'Quantities and Ohm', tex: S`i = \frac{dq}{dt},\qquad P = V I,\qquad V = I R` } },
  ],
};

// ───────────────────────────── Lesson 2 ─────────────────────────────
const L_LAWS = {
  id: 'laws-fields',
  title: "Faraday, Lenz, Ampère and Kirchhoff",
  blocks: [
    // 0
    { type: 'table', head: ['Law', 'Who, when', 'Statement'], rows: [
      ['Faraday', 'Michael Faraday, 1831', S`1st: an EMF $e$ is induced in a coil of $N$ turns when the flux $\Phi$ linking it changes. 2nd: its size is proportional to the rate of change of that flux: $e = -N\,\frac{d\Phi}{dt}$.`],
      ['Lenz', 'Heinrich Lenz, 1834', 'The induced EMF opposes the change in flux: Lenz gives the direction (the minus sign).'],
      ['Ampère', 'André-Marie Ampère, 1826', S`A current makes a circulating magnetic field around it: $\oint H\,dl = I$. Full form: $\nabla\times H = J + \frac{\partial D}{\partial t}$.`],
      ['Kirchhoff', 'Gustav Robert Kirchhoff, 1845', 'KCL: the algebraic sum of the currents at a junction is zero. KVL: around any closed loop, the EMFs add up to the voltage drops.'],
    ] },
    // 1
    { type: 'figure', svg: FARADAY_SVG, caption: S`Faraday: when the flux $\Phi$ through the $N$ turns changes, the EMF $e$ appears between the coil's ends.` },
    // 2
    { type: 'widget', name: 'plot', config: {
      title: 'Flux and induced EMF in a coil',
      functions: [
        { expr: 'sin(2*pi*50*x/1000)', label: S`flux $\Phi$ (mWb)` },
        { expr: '-N*0.001*2*pi*50*cos(2*pi*50*x/1000)', label: S`EMF $e = -N\,d\Phi/dt$ (V)` },
      ],
      params: { N: { min: 1, max: 10, value: 1, step: 1, label: '$N$ (turns)' } },
      xlim: [0, 40], ylim: [-3.5, 3.5], xlabel: 't (ms)', ylabel: 'Φ (mWb), e (V)',
      readout: S`Peak EMF: $N\omega\Phi_m = {{N*2*pi*50*0.001}}$ V.`,
    } },
    // 3
    { type: 'derive', title: 'With numbers: the EMF of a 200-turn coil', given: S`\T{N-0}{N} = 200,\quad \Phi:\ 1\text{ mWb}\to 4\text{ mWb in }\T{t-0}{\Delta t} = 10\text{ ms}`, colors: FAR, steps: [
      { kind: 'calc', label: 'A steady change: the rate is change divided by time', from: S`e = -N\,\frac{d\Phi}{dt}`, to: S`e = -N\,\frac{\Delta\Phi}{\Delta t}`,
        why: S`When the flux changes at a steady rate, $\frac{d\Phi}{dt}$ is the change $\Delta\Phi$ divided by the time $\Delta t$.` },
      { kind: 'calc', label: S`The change of flux: end minus start`, from: S`\T{P-1}{\Delta\Phi} = 4\text{ mWb} - 1\text{ mWb}`, to: S`\T{P-1}{\Delta\Phi} = 3\text{ mWb} = 0.003\text{ Wb}`, why: S`milli $= 10^{-3}$. The flux rises, so $\Delta\Phi$ is positive.` },
      { kind: 'sub', label: 'Put in the turns, the flux change and the time', from: S`e = -\T{N-x}{N}\,\frac{\T{P-x}{\Delta\Phi}}{\T{t-x}{\Delta t}}\qquad N = \T{N-1}{200},\ \Delta\Phi = \T{P-1}{0.003},\ \Delta t = \T{t-1}{0.01}`, to: S`e = -\T{N-1}{200}\cdot\frac{\T{P-1}{0.003}}{\T{t-1}{0.01}}`, arrows: { 'N-1': 'N', 'P-1': 'ΔΦ', 't-1': 'Δt' },
        why: S`10 ms = 0.01 s.` },
      { kind: 'calc', label: S`$0.003 \div 0.01$`, to: S`e = -200\cdot 0.3`, why: S`The flux rises by 0.3 webers per second.` },
      { kind: 'calc', label: S`$200 \cdot 0.3$`, to: S`\T{e-1}{e} = -60\text{ V}`, why: S`The minus sign is Lenz's law: the EMF pushes against the rising flux.` },
      { kind: 'check', label: S`Rate back: $\frac{\Delta\Phi}{\Delta t} = \frac{e}{-N}$`, from: S`\frac{\Delta\Phi}{\Delta t} = \frac{e}{-N}`, to: S`\frac{-60}{-200} = 0.3\text{ Wb/s} = \frac{0.003}{0.01}\ \checkmark`, why: S`Dividing both sides of $e = -N\,\frac{\Delta\Phi}{\Delta t}$ by $-N$ gives back the rate we used.` },
    ] },
    // 4
    { type: 'figure', svg: AMPERE_SVG, caption: S`Ampère: a current $I$ makes a magnetic field $H$ that circles the wire. Right-hand rule: thumb along the current, fingers curl with the field.` },
    // 5
    { type: 'widget', name: 'plot', config: {
      title: 'Field strength around a straight wire',
      functions: [{ expr: 'I./(2*pi*x/100)', label: S`$H = I/(2\pi r)$ (A/m)` }],
      params: { I: { min: 1, max: 20, value: 5, step: 1, label: '$I$ (A)' } },
      xlim: [1, 20], ylim: [0, 120], xlabel: 'r (cm)', ylabel: 'H (A/m)',
      readout: S`At $r = 5$ cm: $H = {{I/(2*pi*0.05)}}$ A/m.`,
    } },
    // 6
    { type: 'derive', symbolic: true, title: S`Ampère's law around a straight wire`, colors: AMP, steps: [
      { kind: 'calculus', label: S`On a circle of radius $r$, $H$ is the same all round`, from: S`\oint H\,dl = I`, to: S`\T{H-1}{H}\cdot\T{c-1}{2\pi r} = \T{I-1}{I}`,
        why: S`By symmetry the field has the same strength everywhere on a circle around the wire and points along it, so adding up $H\,dl$ once round gives $H$ times the circumference $2\pi r$.` },
      { kind: 'both', label: S`Both sides $\div\,2\pi r$`, to: S`\T{H-1}{H} = \frac{\T{I-1}{I}}{\T{c-1}{2\pi r}}`, arrows: { 'c-1': '÷ 2πr on both sides' },
        why: S`Dividing both sides by $2\pi r$ leaves $H$ alone. The field falls off as $1/r$.` },
    ] },
    // 7
    { type: 'derive', title: 'With numbers: 10 A, 5 cm from the wire', given: S`\T{I-0}{I} = 10\text{ A},\quad \T{r-0}{r} = 5\text{ cm} = 0.05\text{ m}`, colors: AMP, steps: [
      { kind: 'sub', label: 'Put in the current and the distance', from: S`H = \frac{\T{I-x}{I}}{2\pi\,\T{r-x}{r}}\qquad I = \T{I-1}{10},\ r = \T{r-1}{0.05}`, to: S`H = \frac{\T{I-1}{10}}{2\pi\cdot\T{r-1}{0.05}}`, arrows: { 'I-1': 'I', 'r-1': 'r' }, why: 'Distances in metres, so the field comes out in amperes per metre.' },
      { kind: 'calc', label: S`$2\pi\cdot 0.05$`, to: S`H = \frac{10}{0.3142}`, why: S`The circle has a circumference of $0.3142$ m.` },
      { kind: 'calc', label: S`$10 \div 0.3142$`, to: S`\T{H-1}{H} = 31.83\text{ A/m}`, why: S`$10/0.3142 = 31.83$.` },
      { kind: 'check', label: S`Ampère back: $H\cdot 2\pi r = I$`, from: S`H\cdot 2\pi r`, to: S`31.83\cdot 0.3142 = 10\text{ A} = I\ \checkmark`, why: 'The field added up around the circle is the current inside it.' },
    ] },
    // 8
    { type: 'guided', title: 'Your turn: a coil and a wire', problem: S`(i) A coil of $N = 50$ turns links a flux that falls steadily from $6$ mWb to $2$ mWb in $20$ ms. (ii) A straight wire carries $I = 15$ A. Find the induced EMF and the field strength $10$ cm from the wire.`, steps: [
      { prompt: S`Change of flux $\Delta\Phi$ = end minus start, in Wb.`, ask: { kind: 'numeric', answer: '-0.004', tol: 0.01, label: 'ΔΦ =' }, hint: S`$2\text{ mWb} - 6\text{ mWb}$, and milli $= 10^{-3}$.`, reveal: S`$\Delta\Phi = -4\text{ mWb} = -0.004$ Wb: the flux falls.` },
      { prompt: S`Rate $\Delta\Phi/\Delta t$ in Wb/s.`, ask: { kind: 'numeric', answer: '-0.2', tol: 0.01, label: 'ΔΦ/Δt =' }, hint: S`$-0.004 / 0.02$.`, reveal: S`$\dfrac{-0.004}{0.02} = -0.2$ Wb/s.` },
      { prompt: S`EMF $e = -N\,\Delta\Phi/\Delta t$, in V (keep the sign).`, ask: { kind: 'numeric', answer: '10', tol: 0.01, label: 'e =' }, hint: S`$-50\cdot(-0.2)$: minus times minus is plus.`, reveal: S`$e = -50\cdot(-0.2) = +10$ V. Positive this time: the EMF tries to keep the falling flux up (Lenz).` },
      { prompt: S`Field strength $H = I/(2\pi r)$ at $r = 0.1$ m, in A/m.`, ask: { kind: 'numeric', answer: '15/(2*pi*0.1)', tol: 0.01, label: 'H =' }, hint: S`$2\pi\cdot 0.1 = 0.6283$ m.`, reveal: S`$H = \dfrac{15}{0.6283} = 23.87$ A/m.` },
    ], finale: S`Faraday: a rate of flux times $-N$. Ampère: the current spread around the circle $2\pi r$.` },
    // 9
    { type: 'quiz', question: "Lenz's law determines", choices: ['The size of the induced EMF', 'The relation between charge and voltage', 'The direction of the induced EMF: it opposes the change in flux', 'The sum of the currents at a node'], answer: 2,
      explain: "Faraday's second law gives the size; Lenz gives the direction, the minus sign." },
    // 10
    { type: 'quiz', question: S`According to the Ampère–Maxwell law $\nabla\times H = J + \frac{\partial D}{\partial t}$, a circulating magnetic field is produced by`, choices: ['Only a steady current', 'A current, and also a changing electric field (displacement current)', 'Only a changing magnetic field', 'A static charge at rest'], answer: 1,
      explain: S`$J$ is the conduction current density and $\frac{\partial D}{\partial t}$ the displacement current, for example the changing field inside a charging capacitor. A changing magnetic field making an electric field is Faraday's law.` },
  ],
  lecture: [
    { say: 'The resistor only needs Ohm. Inductors, transformers and motors run on two laws about magnetic fields: Faraday says a changing field makes a voltage, and Ampère says a current makes a field. Exercise 1 asks you to explain both.',
      show: { type: 'board', title: 'Fields', html: 'changing field → voltage (Faraday)<br>current → field (Ampère)' } },
    { say: 'Faraday, 1831: a coil of N turns sits in a magnetic flux phi. When that flux changes, an induced E M F, e, appears between the ends of the coil.', clear: true, show: 1 },
    { say: "Faraday's second law gives its size: the induced E M F e is equal to minus the number of turns N, times the derivative of the flux phi with respect to time t.",
      show: { type: 'board', title: "Faraday's law", tex: S`e = -N\,\frac{d\Phi}{dt}` } },
    { say: 'Here the flux phi swings as a sine wave, and the E M F e follows its slope: largest where the flux changes fastest, zero at the peaks of the flux.', show: 2 },
    { say: 'Wind more turns, from 1 up to 10. Every turn picks up the same change of flux, so the E M F e grows ten times.', set: { N: 10 } },
    { say: 'Lenz, 1834, gives the direction: the induced E M F opposes the change in flux that causes it. That is the minus sign in front of the number of turns N.', clear: true,
      show: { type: 'board', title: "Lenz's law", tex: S`e = -N\,\frac{d\Phi}{dt}`, html: 'minus: <b>opposes</b> the change' } },
    { say: 'With numbers: a coil of 200 turns, and the flux rises steadily from 1 to 4 milliwebers in 10 milliseconds. For a steady change, the derivative is the change in flux delta phi divided by the time delta t.', clear: true, show: 3, step: 0 },
    { say: 'The change in flux delta phi is the end minus the start: 4 minus 1 is 3 milliwebers, or 0.003 webers.', step: 1 },
    { say: "Put the number of turns N, the change in flux delta phi and the time delta t into Faraday's law.", step: 2,
      moves: { 'N-1': '200 turns take the place of N.', 'P-1': 'The flux change, 0.003 webers, goes on top.', 't-1': 'The time, 0.01 seconds, goes underneath.' } },
    { say: '0.003 divided by 0.01 is 0.3 webers per second.', step: 3 },
    { say: '200 times 0.3 is 60, so the E M F e is minus 60 volts. The minus sign says it pushes against the rising flux.', step: 4 },
    { say: 'Check: the E M F e divided by minus N, minus 60 over minus 200, gives back the 0.3 webers per second.', step: 5 },
    { say: 'Now the other half. Ampère: a current makes a magnetic field. Around a wire carrying the current I, the field strength H runs in circles. Point your right thumb along the current, and your fingers curl the way the field goes.', clear: true, show: 4 },
    { say: "Walk once around the wire and add up the field strength H along the path: Ampère's law says the total is the current I that passes through the loop.",
      show: { type: 'board', title: "Ampère's law", tex: S`\oint H\,dl = I` } },
    { say: 'The exercise writes the full form, the Ampère Maxwell equation: the curl of the field strength H is equal to the current density J, plus the rate of change of the displacement field D. A changing electric field, like the one inside a charging capacitor, makes a magnetic field too.',
      write: S`\nabla\times H = J + \frac{\partial D}{\partial t}` },
    { say: 'Here is the field strength H against the distance r from the wire, for a current I of 5 amps. It falls off as 1 over r: strong close to the wire, weak far away.', show: 5 },
    { say: 'Raise the current I from 5 to 20 amps, and the whole curve rises four times. The field follows the current.', set: { I: 20 } },
    { say: 'Why 1 over r? On a circle of radius r around the wire, the field strength H is the same all the way round, so the integral is the field strength H times the circumference, 2 pi r.', clear: true, show: 6, step: 0 },
    { say: 'Divide both sides by 2 pi r: the field strength H is equal to the current I divided by 2 pi r.', step: 1,
      moves: { 'c-1': 'The circumference 2 pi r leaves the left side and goes under the current I.' } },
    { say: 'With numbers: a current I of 10 amps, at a distance r of 5 centimetres, which is 0.05 metres. Put them in.', show: 7, step: 0,
      moves: { 'I-1': '10 amps takes the place of the current I.', 'r-1': '0.05 metres takes the place of the distance r.' } },
    { say: '2 pi times 0.05 is 0.3142 metres, the length of that circle.', step: 1 },
    { say: '10 divided by 0.3142: the field strength H is 31.83 amps per metre.', step: 2 },
    { say: 'Check: the field strength H times the circumference, 31.83 times 0.3142, gives back the 10 amps.', step: 3 },
    { say: 'The last law is for whole circuits. Kirchhoff, 1845: at a junction the currents add up to zero, and around a closed loop the voltages add up to zero. They get a module of their own.', clear: true,
      show: { type: 'board', title: "Kirchhoff's laws (1845)", tex: S`\sum_k i_k = 0\qquad \sum_k v_k = 0` } },
    { say: 'Your turn: a coil with falling flux, and a wire. One step at a time.', clear: true, show: 8 },
    { say: 'Well done. The flux fell, so the E M F came out positive: it tries to hold the flux up.' },
    { say: 'A quick one on Lenz.', show: 9 },
    { say: "Right: Faraday's second law gives the size of the E M F, and Lenz gives its direction, the minus sign." },
    { say: 'And one on Ampère.', show: 10 },
    { say: 'Right: a current, and also a changing electric field, the displacement current, both make a circulating magnetic field.' },
    { say: "To sum up: Faraday's law, the E M F e is equal to minus N times the rate of change of the flux phi. Ampère's law, the field strength H added up around a loop is equal to the current I inside it.", clear: true,
      show: { type: 'board', title: 'Faraday and Ampère', tex: S`e = -N\,\frac{d\Phi}{dt},\qquad \oint H\,dl = I` } },
  ],
};

const SERIES_SVG = `<svg viewBox="0 0 300 120" role="img" aria-label="Two resistors R1 and R2 in series: the same current I flows through both; their voltages I R1 and I R2 add.">
  <path class="sch" d="M20 50H60M120 50H160M220 50H280 ${resH(60, 50)} ${resH(160, 50)}"/>
  ${txt(80, 30, 'R1')}${txt(180, 30, 'R2')}${arR(26, 66, 22, 'g')}${txt(30, 86, 'I', 'cg')}
  ${txt(62, 98, '+ I·R1 −', 'ca')}${txt(162, 98, '+ I·R2 −', 'cb')}
</svg>`;

const PARALLEL_SVG = `<svg viewBox="0 0 300 140" role="img" aria-label="Two resistors R1 and R2 in parallel between the same two nodes: the same voltage V across both; their currents I1 = V/R1 and I2 = V/R2 add up to I.">
  <path class="sch" d="M20 70H70M70 30V110M230 30V110M230 70H280"/><path class="sch" d="M70 30H120M180 30H230M70 110H120M180 110H230 ${resH(120, 30)} ${resH(120, 110)}"/>
  ${txt(140, 16, 'R1')}${txt(140, 136, 'R2')}${txt(84, 54, 'I1 = V/R1', 'ca')}${txt(84, 96, 'I2 = V/R2', 'cb')}${arR(24, 60, 22, 'g')}${txt(28, 52, 'I', 'cg')}
</svg>`;

// Voltage divider: Vin, R1 over R2; Vout across R2; optional load RL in parallel with R2.
const dividerSvg = (load) => `<svg viewBox="0 0 360 190" role="img" aria-label="Voltage divider: source Vin, R1 and R2 in series; the output Vout is taken across R2${load ? ', with a load RL connected in parallel with R2' : ''}.">
  <path class="sch" d="M50 77V25H150V35M150 95V110M150 170H50V113M150 95H296M150 170H296"/><path class="sch" d="${resV(150, 35)} ${resV(150, 110)}"/>${vsrc(50, 95)}
  ${txt(8, 100, 'Vin')}${txt(166, 70, 'R1')}${txt(166, 144, 'R2')}
  <circle class="dot" cx="150" cy="95" r="3.5"/><circle class="dot" cx="150" cy="170" r="3.5"/><circle class="sch" cx="300" cy="95" r="4"/><circle class="sch" cx="300" cy="170" r="4"/>
  ${txt(310, 100, '+', 'cb')}${txt(310, 138, 'Vout', 'cb')}${txt(310, 174, '−', 'cb')}
  ${load ? `<path class="sc" style="fill:none;stroke-width:2" d="${resV(240, 110)}M240 95V110"/><circle class="dot" cx="240" cy="95" r="3.5"/><circle class="dot" cx="240" cy="170" r="3.5"/>${txt(256, 144, 'RL', 'cc')}` : ''}
</svg>`;

// ───────────────────────────── Lesson 3 ─────────────────────────────
const L_RESISTORS = {
  id: 'resistors',
  title: 'Components overview; the resistor in series and parallel',
  blocks: [
    // 0
    { type: 'figure', svg: COMP_SVG, caption: 'Slide 11: the transistor (switch) is the active component; diode, resistor, inductor, capacitor and transformer are passive. Transistor and diode are the semiconductor devices.' },
    // 1
    { type: 'text', html: S`<p>A <b>resistor</b> opposes the flow of current. Unit: ohm (Ω). It obeys Ohm's law $V = I R$ and converts electrical power into heat, $P = I^2 R$. Resistors connect in series ($R = R_1 + R_2$) or in parallel ($R = \frac{R_1 R_2}{R_1 + R_2}$).</p>` },
    // 2
    { type: 'derive', symbolic: true, title: S`Resistor power: $P = I^2R = V^2/R$`, colors: { V: 1, IR: 1, I: 2, VR: 3 }, steps: [
      { kind: 'start', label: 'Two known relations', from: S`P = \T{V-1}{V}\,I\qquad\qquad \T{V-2}{V} = \T{IR-1}{IR}`, to: S`P = \T{V-1}{V}\,I\qquad\qquad \T{V-2}{V} = \T{IR-1}{IR}`,
        why: S`Definition of power, and Ohm's law. $V$ is coloured because we will swap it out.` },
      { kind: 'sub', label: S`Put $IR$ in place of $V$`, to: S`P = \T{IR-1}{(IR)}\,I`, arrows: { 'IR-1': 'replaces V' },
        why: S`Ohm's law says $V$ and $IR$ are equal, so $IR$ can stand where $V$ stood.` },
      { kind: 'calc', label: 'Reorder the factors', from: S`P = (\T{I-1}{I}R)\,\T{I-2}{I}`, to: S`P = \T{I-1}{I}\cdot\T{I-2}{I}\cdot R`, arrows: { 'I-2': 'order does not matter' },
        why: 'The order of multiplication does not matter, so the two currents can sit next to each other.' },
      { kind: 'calc', label: S`$I\cdot I = I^2$`, to: S`P = \T{I-1}{I^2}R`, map: { 'I-2': ['I-1'] }, why: S`$I\cdot I$ is written $I^2$.` },
      { kind: 'result', label: S`Or swap $I$ instead, using $I = V/R$`, from: S`P = V\cdot\T{I-3}{I}\qquad \T{I-4}{I} = \T{VR-1}{\frac{V}{R}}`, to: S`P = V\cdot\T{VR-1}{\frac{V}{R}}`, arrows: { 'VR-1': 'replaces I' },
        why: S`Ohm's law solved for the current says $I$ and $\frac{V}{R}$ are equal, so $\frac{V}{R}$ can stand where $I$ stood.` },
      { kind: 'result', label: S`$V\cdot\frac{V}{R} = \frac{V^2}{R}$`, from: S`P = V\cdot\frac{V}{R}`, to: S`P = \frac{V^2}{R}`,
        why: S`$V$ times $V$ on top is $V^2$. So $P = I^2R = \frac{V^2}{R}$. All of this power becomes heat in the resistor.` },
    ] },
    // 3
    { type: 'derive', title: S`With numbers: 2 A through 5 Ω`, given: S`\T{I-0}{I} = 2\text{ A},\quad \T{R-0}{R} = 5\ \Omega`, colors: { I: 2, R: 4, V: 1, n: 8 }, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`P = \T{I-x}{I}^{2}\,\T{R-x}{R}\qquad I = \T{I-1}{2},\ R = \T{R-1}{5}`, to: S`P = \T{I-1}{2}^{2}\cdot\T{R-1}{5}`, arrows: { 'I-1': 'I = 2 A', 'R-1': 'R = 5 Ω' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$2^2\cdot 5$`, from: S`P = \T{n-1}{2^{2}\cdot 5}`, to: S`P = \T{n-1}{20}\text{ W}`, why: S`$4\cdot 5 = 20$; A² times Ω gives W.` },
      { kind: 'check', label: S`Check with the other form $V^2/R$`, from: S`\frac{V^2}{R}\qquad V = IR = \T{V-1}{10}\text{ V},\ R = \T{R-1}{5}`, to: S`\frac{\T{V-1}{10}^{2}}{\T{R-1}{5}} = \frac{100}{5} = 20\text{ W}\ \checkmark`, arrows: { 'V-1': '' },
        why: S`$V = 2\cdot 5 = 10$ V. Both forms give 20 W, as they must.` },
    ] },
    // 4
    { type: 'figure', svg: SERIES_SVG, caption: S`Series: one path, so the <b>same current</b> in both. Voltages add.` },
    // 5
    { type: 'derive', symbolic: true, title: 'Series resistance', colors: { A: 1, B: 2, I: 3, Rs: 4 }, steps: [
      { kind: 'start', label: 'Series: KVL adds the two drops', from: S`V = \T{A-1}{I\,R_1} + \T{B-1}{I\,R_2}`, to: S`V = \T{A-1}{I\,R_1} + \T{B-1}{I\,R_2}`,
        why: S`The same $I$ flows through both resistors, and each drop is $I$ times its resistance.` },
      { kind: 'factor', label: S`Factor out the common $I$`, from: S`V = \T{I-1}{I}\,R_1 + \T{I-2}{I}\,R_2`, to: S`V = \T{I-1}{I}\,(R_1 + R_2)`, map: { 'I-2': ['I-1'] }, arrows: { 'I-2': 'pull out' },
        why: S`Both terms contain the factor $I$: $I R_1 + I R_2 = I(R_1 + R_2)$.` },
      { kind: 'result', label: S`Compare with Ohm's law $V = I\cdot R$`, from: S`V = I\,\T{Rs-1}{(R_1 + R_2)}`, to: S`R_s = \T{Rs-1}{R_1 + R_2}`, arrows: { 'Rs-1': 'plays the role of R' },
        why: 'The bracket plays the role of $R$: the pair behaves like one resistor of that size.' },
    ] },
    // 6
    { type: 'derive', title: S`With numbers: 4 Ω and 6 Ω on 20 V`, given: S`\T{Ra-0}{R_1} = 4\ \Omega,\quad \T{Rb-0}{R_2} = 6\ \Omega,\quad V = 20\text{ V}`, colors: { Ra: 1, Rb: 2, n: 8 }, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`R_s = \T{Ra-x}{R_1} + \T{Rb-x}{R_2}\qquad R_1 = \T{Ra-1}{4},\ R_2 = \T{Rb-1}{6}`, to: S`R_s = \T{Ra-1}{4} + \T{Rb-1}{6}`, arrows: { 'Ra-1': 'R1 = 4 Ω', 'Rb-1': 'R2 = 6 Ω' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$4 + 6$`, from: S`R_s = \T{n-1}{4 + 6}`, to: S`R_s = \T{n-1}{10}\ \Omega`, why: 'Series resistances simply add.' },
      { kind: 'check', label: 'Check with KVL', from: S`I = \frac{V}{R_s} = \frac{20}{10} = 2\text{ A}`, to: S`I\,R_1 + I\,R_2 = 2\cdot 4 + 2\cdot 6 = 8 + 12 = 20\text{ V} = V\ \checkmark`,
        why: 'With 2 A flowing, the two drops add back up to the 20 V supply.' },
    ] },
    // 7
    { type: 'figure', svg: PARALLEL_SVG, caption: S`Parallel: both connect between the same two nodes, so the <b>same voltage</b> across both. Currents add.` },
    // 8
    { type: 'derive', symbolic: true, title: 'Parallel resistance: product over sum', colors: { I: 5, A: 1, B: 2, V: 3, F: 4 }, steps: [
      { kind: 'start', label: 'Parallel: KCL adds the two branch currents', from: S`\T{I-1}{I} = \T{A-1}{\frac{V}{R_1}} + \T{B-1}{\frac{V}{R_2}}`, to: S`\T{I-1}{I} = \T{A-1}{\frac{V}{R_1}} + \T{B-1}{\frac{V}{R_2}}`,
        why: S`The same $V$ across both; each branch obeys Ohm's law.` },
      { kind: 'factor', label: S`Factor out the common $V$`, from: S`\T{I-1}{I} = \frac{\T{V-1}{V}}{R_1} + \frac{\T{V-2}{V}}{R_2}`, to: S`\T{I-1}{I} = \T{V-1}{V}\left(\frac1{R_1} + \frac1{R_2}\right)`, map: { 'V-2': ['V-1'] }, arrows: { 'V-2': 'pull out' },
        why: S`$\frac{V}{R_1} = V\cdot\frac1{R_1}$, so both terms contain the factor $V$.` },
      { kind: 'expand', label: S`Common denominator: multiply by $\frac{R_2}{R_2}$ and $\frac{R_1}{R_1}$`, from: S`\frac1{R_1} + \frac1{R_2}`, to: S`\frac1{R_1}\cdot\T{m-1}{\frac{R_2}{R_2}} + \frac1{R_2}\cdot\T{m-2}{\frac{R_1}{R_1}}`,
        why: S`Now just the bracket. Multiplying by $\frac{R_2}{R_2}$ is multiplying by 1, so the value is unchanged. Numbers: $\frac12 + \frac13 = \frac36 + \frac26$.` },
      { kind: 'calc', label: 'Multiply the fractions', to: S`\frac{\T{m-1}{R_2}}{R_1\T{m-3}{R_2}} + \frac{\T{m-2}{R_1}}{\T{m-4}{R_1}R_2}`, map: { 'm-1': ['m-1', 'm-3'], 'm-2': ['m-2', 'm-4'] },
        why: S`Top times top, bottom times bottom. Both fractions now have $R_1R_2$ underneath.` },
      { kind: 'calc', label: 'Add over the common denominator', from: S`\frac{\T{a-1}{R_2}}{R_1R_2} + \frac{\T{b-1}{R_1}}{R_1R_2}`, to: S`\frac{\T{b-1}{R_1} + \T{a-1}{R_2}}{R_1R_2}`,
        why: S`Same denominator, so add the tops. Numbers: $\frac36 + \frac26 = \frac56$.` },
      { kind: 'sub', label: 'Put the bracket back into the current', from: S`\T{I-1}{I} = V\,\T{k-1}{\left(\frac1{R_1} + \frac1{R_2}\right)}\qquad \T{k-2}{\frac1{R_1} + \frac1{R_2}} = \T{F-1}{\frac{R_1 + R_2}{R_1R_2}}`, to: S`\T{I-1}{I} = V\cdot\T{F-1}{\frac{R_1 + R_2}{R_1R_2}}`, arrows: { 'F-1': 'same value, new shape' },
        why: 'The bracket and the single fraction are equal, so one can replace the other.' },
      { kind: 'sub', label: S`Ohm's law $R_p = V/I$: put in the current`, from: S`R_p = \frac{V}{\T{I-2}{I}}\qquad \T{I-1}{I} = \T{F-1}{V\cdot\frac{R_1 + R_2}{R_1R_2}}`, to: S`R_p = \frac{V}{\T{F-1}{V\cdot\frac{R_1 + R_2}{R_1R_2}}}`, arrows: { 'F-1': 'replaces I' },
        why: 'The resistance of the pair is the voltage across it divided by the total current into it.' },
      { kind: 'cancel', label: S`$V$ cancels top and bottom`, from: S`R_p = \frac{\T{c-1}{V}}{\T{c-2}{V}\cdot\frac{R_1 + R_2}{R_1R_2}}`, to: S`R_p = \frac{1}{\frac{R_1 + R_2}{R_1R_2}}`,
        why: S`$V$ is a factor on top and underneath: $\frac VV = 1$, which leaves a 1 on top.` },
      { kind: 'result', label: '1 divided by a fraction = the fraction flipped', from: S`R_p = \frac{1}{\T{F-1}{\frac{R_1 + R_2}{R_1R_2}}}`, to: S`R_p = \T{F-1}{\frac{R_1R_2}{R_1 + R_2}}`, arrows: { 'F-1': 'flip' },
        why: S`"Product over sum". Always smaller than the smaller resistor. Numbers: $\frac{1}{5/6} = \frac65$.` },
    ] },
    // 9
    { type: 'derive', title: S`With numbers: 2 Ω and 3 Ω in parallel`, given: S`\T{Ra-0}{R_1} = 2\ \Omega,\quad \T{Rb-0}{R_2} = 3\ \Omega`, colors: { Ra: 1, Rb: 2, n: 8 }, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`R_p = \frac{\T{Ra-x}{R_1}\,\T{Rb-x}{R_2}}{\T{Ra-y}{R_1} + \T{Rb-y}{R_2}}\qquad R_1 = \T{Ra-1}{2},\ R_2 = \T{Rb-1}{3}`, to: S`R_p = \frac{\T{Ra-1}{2}\cdot\T{Rb-1}{3}}{\T{Ra-2}{2} + \T{Rb-2}{3}}`,
        map: { 'Ra-1': ['Ra-1', 'Ra-2'], 'Rb-1': ['Rb-1', 'Rb-2'] }, arrows: { 'Ra-1': 'R1 = 2 Ω', 'Rb-1': 'R2 = 3 Ω' },
        why: 'Each value goes into two places: once in the product on top, once in the sum underneath.' },
      { kind: 'calc', label: S`$2\cdot 3$ and $2 + 3$`, from: S`R_p = \frac{\T{n-1}{2\cdot 3}}{\T{n-2}{2 + 3}}`, to: S`R_p = \frac{\T{n-1}{6}}{\T{n-2}{5}} = 1.2\ \Omega`,
        why: S`$1.2\ \Omega$ is smaller than the smaller resistor (2 Ω), as it must be.` },
      { kind: 'check', label: S`Check with $\frac1{R_p} = \frac1{R_1} + \frac1{R_2}$`, from: S`\frac1{R_1} + \frac1{R_2}\qquad R_1 = \T{Ra-1}{2},\ R_2 = \T{Rb-1}{3}`, to: S`\frac1{\T{Ra-1}{2}} + \frac1{\T{Rb-1}{3}} = \frac36 + \frac26 = \frac56,\qquad \frac{1}{5/6} = \frac65 = 1.2\ \Omega\ \checkmark`, arrows: { 'Ra-1': '', 'Rb-1': '' },
        why: 'The bracket form from the derivation gives the same answer.' },
    ] },
    // 10
    { type: 'guided', title: 'Your turn: series, power and parallel', problem: S`(i) Resistors $R_1 = 3\ \Omega$ and $R_2 = 5\ \Omega$ in series are connected to $V = 16$ V. (ii) Separately, $6\ \Omega$ and $12\ \Omega$ are connected in parallel.`, steps: [
      { prompt: S`Series resistance $R_s = R_1 + R_2$, in Ω.`, ask: { kind: 'numeric', answer: '8', tol: 0.01, label: 'R_s =' }, hint: S`$3 + 5$.`, reveal: S`$R_s = 8\ \Omega$.` },
      { prompt: S`Current $I = V / R_s$, in A.`, ask: { kind: 'numeric', answer: '2', tol: 0.01, label: 'I =' }, hint: S`$16 / 8$.`, reveal: S`$I = 2$ A, the same in both resistors.` },
      { prompt: S`Power in $R_2$: $P_2 = I^2 R_2$, in W.`, ask: { kind: 'numeric', answer: '20', tol: 0.01, label: 'P_2 =' }, hint: S`$2^2 \cdot 5$.`, reveal: S`$P_2 = 4 \cdot 5 = 20$ W of heat.` },
      { prompt: S`(ii) $R_p = \dfrac{6\cdot 12}{6 + 12}$, in Ω.`, ask: { kind: 'numeric', answer: '4', tol: 0.01, label: 'R_p =' }, hint: S`$72 / 18$.`, reveal: S`$R_p = 4\ \Omega$, below the smaller resistor (6 Ω).` },
    ], finale: S`Check (i) with KVL: $2\cdot 3 + 2\cdot 5 = 6 + 10 = 16$ V ✓.` },
    // 11
    { type: 'quiz', question: S`Two resistors of 10 Ω and 40 Ω are in parallel. Which value can $R_p$ be?`, choices: ['50 Ω', '25 Ω', '8 Ω', '40 Ω'], answer: 2,
      explain: S`Product over sum: $\frac{10\cdot 40}{50} = 8$ Ω, smaller than the smaller resistor.` },
  ],
  lecture: [
    { say: 'Lecture 2 sorts the parts of a converter into groups. The transistor is the active one: it switches when it is told to. The diode, resistor, inductor, capacitor and transformer are passive. The transistor and the diode are the semiconductor devices.', show: 0 },
    { say: "First the resistor. It opposes the current, its unit is the ohm, it obeys Ohm's law, and it turns electrical power into heat. How much heat decides how big it must be.", clear: true,
      show: { type: 'board', title: 'Resistor', tex: S`V = I\,R,\qquad P = I^2 R`, html: 'unit: ohm (Ω) · electrical power → heat' } },
    { say: "Where does that power formula come from? Start with two relations: the power P is equal to the voltage V times the current I, and Ohm's law, the voltage V is equal to the current I times the resistance R.", clear: true, show: 2, step: 0 },
    { say: 'Substitute: the voltage V and the product I R are equal, so I R can stand where V stood.', step: 1,
      moves: { 'IR-1': "The current I times the resistance R, from Ohm's law, slides into the power formula in place of the voltage V." } },
    { say: 'Reorder the factors. Multiplication does not care about order, so put the two currents side by side.', step: 2,
      moves: { 'I-2': 'The second current I slides left, next to the first one.' } },
    { say: 'The current I times the current I is written I squared. So the power P is equal to the current I squared times the resistance R.', step: 3 },
    { say: "Or swap out the current instead. Ohm's law solved for the current: the current I is equal to the voltage V divided by the resistance R.", step: 4,
      moves: { 'VR-1': 'The voltage V divided by the resistance R slides into the power formula, in place of the current I.' } },
    { say: 'The voltage V times the voltage V on top is V squared. So the power P is also equal to the voltage V squared divided by the resistance R, and all of it becomes heat.', step: 5 },
    { say: 'With numbers: a current I of 2 amps through a resistance R of 5 ohms. Put the values into the current squared times the resistance.', clear: true, show: 3, step: 0,
      moves: { 'I-1': 'The 2 amps slides into the place of the current I.', 'R-1': 'The 5 ohms slides into the place of the resistance R.' } },
    { say: '2 squared is 4, and 4 times 5 is 20. Amps squared times ohms gives watts: the power P is 20 watts.', step: 1 },
    { say: 'Check with the other form. The voltage V is the current I times the resistance R, 2 times 5, which is 10 volts. 10 squared over 5 is 100 over 5: 20 watts again.', step: 2,
      moves: { 'V-1': 'The 10 volts slides into the top of the voltage squared over the resistance.' } },
    { say: 'Next: two resistors in a row, in series. There is only one path, so the same current I flows through resistor R 1 and resistor R 2, and their voltages add.', clear: true, show: 4 },
    { say: "Kirchhoff's voltage law adds the two drops: the voltage V is equal to the current I times resistor R 1, plus the current I times resistor R 2.", show: 5, step: 0 },
    { say: 'Factor out the common current I; both terms contain it.', step: 1,
      moves: { 'I-2': 'The current I of the second term is pulled out in front of a bracket, joining the first one.' } },
    { say: "Compare with Ohm's law, the voltage V is equal to the current I times the resistance R. The bracket plays the role of the resistance, so the series resistance R s is equal to resistor R 1 plus resistor R 2.", step: 2,
      moves: { 'Rs-1': 'The bracket, resistor R 1 plus resistor R 2, moves out and becomes the series resistance R s.' } },
    { say: 'With numbers: resistor R 1 of 4 ohms and resistor R 2 of 6 ohms in series on a 20 volt supply. Put the values into the formula.', clear: true, show: 6, step: 0,
      moves: { 'Ra-1': 'The 4 ohms takes the place of resistor R 1.', 'Rb-1': 'The 6 ohms takes the place of resistor R 2.' } },
    { say: '4 plus 6 is 10: the series resistance R s is 10 ohms.', step: 1 },
    { say: 'Check with Kirchhoff. The current I is 20 volts over 10 ohms, 2 amps. The drops are 2 times 4, 8 volts, and 2 times 6, 12 volts. 8 plus 12 is the full 20 volts.', step: 2 },
    { say: 'Now side by side, in parallel. Resistor R 1 and resistor R 2 connect between the same two nodes, so they share the same voltage V, and their currents add.', clear: true, show: 7 },
    { say: "Kirchhoff's current law adds the two branch currents, and each branch obeys Ohm: the current I is equal to the voltage V over resistor R 1, plus the voltage V over resistor R 2.", show: 8, step: 0 },
    { say: 'Factor out the common voltage V. The voltage V over resistor R 1 is the voltage V times 1 over R 1, so both terms contain it.', step: 1,
      moves: { 'V-2': 'The voltage V of the second fraction is pulled out in front of the bracket, joining the first one.' } },
    { say: 'Now just the bracket. To add 1 over resistor R 1 and 1 over resistor R 2, multiply the first by R 2 over R 2, and the second by R 1 over R 1. Each of those is 1, so nothing changes.', step: 2 },
    { say: 'Multiply the fractions: top times top, bottom times bottom. Both now have resistor R 1 times resistor R 2 underneath.', step: 3 },
    { say: 'Same denominator, so add the tops: resistor R 1 plus resistor R 2, over resistor R 1 times resistor R 2.', step: 4 },
    { say: 'Substitute: the single fraction equals the bracket, so put it back in place of the bracket.', step: 5,
      moves: { 'F-1': 'The single fraction slides into the current formula, where the bracket was.' } },
    { say: 'The parallel resistance R p is the voltage V across the pair divided by the current I into it. Substitute the current we just found.', step: 6,
      moves: { 'F-1': 'The whole expression for the current slides into the denominator, in place of the current I.' } },
    { say: 'The voltage V is a factor on top and underneath. V over V is 1, so it cancels and leaves a 1 on top.', step: 7 },
    { say: '1 divided by a fraction is that fraction flipped over. So the parallel resistance R p is equal to resistor R 1 times resistor R 2, divided by R 1 plus R 2: product over sum.', step: 8,
      moves: { 'F-1': 'The fraction flips: R 1 times R 2 goes on top, and R 1 plus R 2 goes underneath.' } },
    { say: 'With numbers: resistor R 1 of 2 ohms and resistor R 2 of 3 ohms in parallel. Each value goes into two places, the product on top and the sum underneath.', clear: true, show: 9, step: 0,
      moves: { 'Ra-1': 'The 2 ohms goes in twice for resistor R 1, on top and underneath.', 'Rb-1': 'The 3 ohms goes in twice for resistor R 2, on top and underneath.' } },
    { say: '2 times 3 is 6, and 2 plus 3 is 5. 6 over 5: the parallel resistance R p is 1.2 ohms, smaller than the smaller resistor, as it must be.', step: 1 },
    { say: 'Check with the bracket form: 1 over 2 plus 1 over 3 is five sixths, and 1 over five sixths is 1.2 ohms again.', step: 2,
      moves: { 'Ra-1': 'The 2 goes under the first 1.', 'Rb-1': 'The 3 goes under the second 1.' } },
    { say: 'Your turn: a series pair on 16 volts, the power in one resistor, and a parallel pair.', clear: true, show: 10 },
    { say: 'Well done. In series the resistances add; in parallel it is product over sum, always below the smaller resistor.' },
    { say: 'A quick check: 10 ohms and 40 ohms in parallel.', show: 11 },
    { say: 'Right, 8 ohms: 10 times 40 is 400, and 400 over 50 is 8.' },
    { say: 'To sum up: the power P is the current I squared times the resistance R, or the voltage V squared over R. In series the series resistance R s is R 1 plus R 2. In parallel the parallel resistance R p is product over sum.', clear: true,
      show: { type: 'board', title: 'Resistors', tex: S`P = I^2R = \frac{V^2}{R},\qquad R_s = R_1 + R_2,\qquad R_p = \frac{R_1R_2}{R_1 + R_2}` } },
  ],
};

// ───────────────────────────── Lesson 4 ─────────────────────────────
const DIV = { I: 1, F: 1, Vi: 2, Rb: 3, Ra: 4, RL: 5, p: 6, n: 8 };
const L_DIVIDER = {
  id: 'divider',
  title: 'Voltage divider (slide example: 24 V → 5 V?)',
  blocks: [
    // 0
    { type: 'figure', svg: dividerSvg(false), caption: S`$R_1$ and $R_2$ in series across $V_{in}$; $V_{out}$ is taken across $R_2$.` },
    // 1
    { type: 'derive', symbolic: true, title: 'Voltage divider', colors: DIV, steps: [
      { kind: 'start', label: "Series current from Ohm's law on the total", from: S`\T{I-1}{I} = \frac{V_{in}}{R_1 + R_2}`, to: S`\T{I-1}{I} = \frac{V_{in}}{R_1 + R_2}`,
        why: S`No load connected, so $R_1$ and $R_2$ are in series and the total resistance is $R_1 + R_2$.` },
      { kind: 'sub', label: S`Put $I$ into $V_{out} = I\,R_2$`, from: S`V_{out} = \T{I-2}{I}\,R_2\qquad \T{I-1}{I} = \T{F-1}{\frac{V_{in}}{R_1 + R_2}}`, to: S`V_{out} = \T{F-1}{\frac{V_{in}}{R_1 + R_2}}\cdot R_2`, arrows: { 'F-1': 'replaces I' },
        why: S`The output is the voltage across $R_2$, which by Ohm's law is $I\,R_2$.` },
      { kind: 'result', label: 'Swap the factors', from: S`V_{out} = \frac{\T{Vi-1}{V_{in}}}{R_1 + R_2}\cdot\T{Rb-1}{R_2}`, to: S`V_{out} = \frac{\T{Rb-1}{R_2}}{R_1 + R_2}\,\T{Vi-1}{V_{in}}`, arrows: { 'Rb-1': 'onto the top', 'Vi-1': 'out in front' },
        why: S`The order of multiplication does not matter. Written like this, each resistor takes a share of $V_{in}$ in proportion to its size.` },
    ] },
    // 2
    { type: 'derive', title: 'With numbers: the slide example', given: S`\T{Vi-0}{V_{in}} = 24\text{ V},\quad \T{Ra-0}{R_1} = 4.7\ \Omega,\quad \T{Rb-0}{R_2} = 1.2\ \Omega`, colors: DIV, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`V_{out} = \frac{\T{Rb-x}{R_2}}{\T{Ra-x}{R_1} + \T{Rb-y}{R_2}}\,\T{Vi-x}{V_{in}}\qquad R_1 = \T{Ra-1}{4.7},\ R_2 = \T{Rb-1}{1.2},\ V_{in} = \T{Vi-1}{24}`,
        to: S`V_{out} = \frac{\T{Rb-1}{1.2}}{\T{Ra-1}{4.7} + \T{Rb-2}{1.2}}\cdot\T{Vi-1}{24}`, map: { 'Rb-1': ['Rb-1', 'Rb-2'] }, arrows: { 'Ra-1': 'R1', 'Rb-1': 'R2 (twice)', 'Vi-1': 'Vin' },
        why: S`$R_2$ appears twice, on top and in the sum underneath.` },
      { kind: 'calc', label: S`$4.7 + 1.2$`, from: S`V_{out} = \frac{1.2}{\T{n-1}{4.7 + 1.2}}\cdot 24`, to: S`V_{out} = \frac{1.2}{\T{n-1}{5.9}}\cdot 24`, why: S`Total resistance 5.9 Ω.` },
      { kind: 'calc', label: S`$1.2\div 5.9$`, from: S`V_{out} = \T{n-2}{\frac{1.2}{5.9}}\cdot 24`, to: S`V_{out} = \T{n-2}{0.2034}\cdot 24`, why: S`$R_2$ takes a share of $1.2/5.9 \approx 0.2034$ of the input voltage.` },
      { kind: 'calc', label: S`$0.2034\cdot 24$`, from: S`V_{out} = \T{n-3}{0.2034\cdot 24}`, to: S`V_{out} = \T{n-3}{4.88}\text{ V}`, why: 'The slide rounds to 4.9 V.' },
      { kind: 'calc', label: 'The cost: the current', from: S`I = \frac{V_{in}}{R_1 + R_2}`, to: S`I = \frac{24}{5.9} = 4.07\text{ A}`, why: 'With nothing connected, this current flows through both resistors all the time.' },
      { kind: 'calc', label: 'The cost: the power', from: S`P = V_{in}\,I`, to: S`P = 24\cdot 4.07 = 97.6\text{ W}`, why: 'The divider burns about 98 W as heat with nothing connected.' },
      { kind: 'check', label: S`Put the current back: $V_{out} = I\,R_2$`, from: S`V_{out} = I\,R_2`, to: S`V_{out} = 4.07\cdot 1.2 = 4.88\text{ V}\ \checkmark`, why: 'The same 4.88 V, found the other way.' },
    ] },
    // 3
    { type: 'figure', svg: dividerSvg(true), caption: S`A load $R_L$ on the output is in parallel with $R_2$.` },
    // 4
    { type: 'derive', title: S`With numbers: the same divider with a load $R_L = 1.2\ \Omega$`, given: S`\T{Vi-0}{V_{in}} = 24\text{ V},\quad \T{Ra-0}{R_1} = 4.7\ \Omega,\quad \T{Rb-0}{R_2} = 1.2\ \Omega,\quad \T{RL-0}{R_L} = 1.2\ \Omega`, colors: DIV, steps: [
      { kind: 'sub', label: S`$R_2$ and $R_L$ in parallel: product over sum`, from: S`R_p = \frac{\T{Rb-x}{R_2}\,\T{RL-x}{R_L}}{\T{Rb-y}{R_2} + \T{RL-y}{R_L}}\qquad R_2 = \T{Rb-1}{1.2},\ R_L = \T{RL-1}{1.2}`,
        to: S`R_p = \frac{\T{Rb-1}{1.2}\cdot\T{RL-1}{1.2}}{\T{Rb-2}{1.2} + \T{RL-2}{1.2}}`, map: { 'Rb-1': ['Rb-1', 'Rb-2'], 'RL-1': ['RL-1', 'RL-2'] }, arrows: { 'Rb-1': 'R2 twice', 'RL-1': 'RL twice' },
        why: S`The load connects across the same two nodes as $R_2$.` },
      { kind: 'calc', label: S`$1.44 \div 2.4$`, to: S`\T{p-1}{R_p} = \frac{1.44}{2.4} = 0.6\ \Omega`, why: S`$1.2\cdot 1.2 = 1.44$ and $1.2 + 1.2 = 2.4$.` },
      { kind: 'sub', label: S`The pair takes the place of $R_2$`, from: S`V_{out} = \frac{\T{p-x}{R_p}}{R_1 + \T{p-y}{R_p}}\,V_{in}\qquad R_p = \T{p-1}{0.6}`, to: S`V_{out} = \frac{\T{p-1}{0.6}}{4.7 + \T{p-2}{0.6}}\cdot 24`, map: { 'p-1': ['p-1', 'p-2'] }, arrows: { 'p-1': 'Rp twice' },
        why: S`The divider formula still holds, with the parallel pair in place of $R_2$; $R_1 = 4.7\ \Omega$ and $V_{in} = 24$ V as before.` },
      { kind: 'calc', label: S`$4.7 + 0.6$`, to: S`V_{out} = \frac{0.6}{5.3}\cdot 24`, why: 'Total resistance 5.3 Ω.' },
      { kind: 'calc', label: S`$0.1132\cdot 24$`, to: S`V_{out} = 2.72\text{ V}`, why: S`$0.6/5.3 = 0.1132$. The output sagged from 4.88 V to 2.72 V: the divider cannot hold its voltage under load.` },
      { kind: 'check', label: 'Check with the current', from: S`I = \frac{V_{in}}{R_1 + R_p}`, to: S`I = \frac{24}{5.3} = 4.528\text{ A},\qquad I\,R_p = 4.528\cdot 0.6 = 2.72\text{ V}\ \checkmark`, why: 'The current through the pair times its resistance gives the same output.' },
    ] },
    // 5
    { type: 'guided', title: 'Your turn: a 12 V divider, unloaded and loaded', problem: S`$V_{in} = 12$ V, $R_1 = 6\ \Omega$, $R_2 = 2\ \Omega$. Find the output voltage, the current and the power drawn with no load, then the output voltage with a load $R_L = 2\ \Omega$ across $R_2$.`, steps: [
      { prompt: S`$V_{out} = \dfrac{R_2}{R_1 + R_2}V_{in}$, in V.`, ask: { kind: 'numeric', answer: '3', tol: 0.01, label: 'V_out =' }, hint: S`$\frac{2}{8}\cdot 12$.`, reveal: S`$V_{out} = \frac{2}{8}\cdot 12 = 3$ V.` },
      { prompt: S`Current $I = V_{in}/(R_1 + R_2)$, in A.`, ask: { kind: 'numeric', answer: '1.5', tol: 0.01, label: 'I =' }, hint: S`$12 / 8$.`, reveal: S`$I = 1.5$ A.` },
      { prompt: S`Power drawn $P = V_{in} I$, in W.`, ask: { kind: 'numeric', answer: '18', tol: 0.01, label: 'P =' }, hint: S`$12\cdot 1.5$.`, reveal: S`$P = 18$ W, all heat.` },
      { prompt: S`Loaded: $R_p = R_2 \parallel R_L$, in Ω.`, ask: { kind: 'numeric', answer: '1', tol: 0.01, label: 'R_p =' }, hint: S`$\frac{2\cdot 2}{2 + 2}$.`, reveal: S`$R_p = 1\ \Omega$.` },
      { prompt: S`Loaded output $V_{out} = \dfrac{R_p}{R_1 + R_p}V_{in}$, in V.`, ask: { kind: 'numeric', answer: '12/7', tol: 0.01, label: 'V_out =' }, hint: S`$\frac{1}{7}\cdot 12$.`, reveal: S`$V_{out} = \frac{12}{7} = 1.71$ V: the load pulled it down from 3 V.` },
    ], finale: 'Unloaded: the plain divider. Loaded: combine the load with the lower resistor first, then divide again.' },
    // 6
    { type: 'quiz', question: 'Why is a resistive voltage divider not used to make 5 V from 24 V for a real load?', choices: ['It cannot produce a voltage below the input', 'It dissipates large power as heat and the output changes with load', 'It only works with AC', "Ohm's law does not apply"], answer: 1,
      explain: 'The slide example (4.7 Ω / 1.2 Ω) burns about 98 W with no load connected, and a 1.2 Ω load pulls the output down to 2.7 V.' },
  ],
  lecture: [
    { say: 'A classic question from the slides: you have a 24 volt source, and you need 5 volts. Can two resistors do the job?',
      show: { type: 'board', tex: S`24\text{ V}\;\longrightarrow\;5\text{ V}\,?` } },
    { say: 'Here are two resistors in series across the input voltage V in: a voltage divider. The output voltage V out is taken across the lower resistor, R 2.', show: 0 },
    { say: 'First the current. With no load connected, resistor R 1 and resistor R 2 are in series, so the current I is equal to the input voltage V in divided by R 1 plus R 2.', clear: true, show: 1, step: 0 },
    { say: "The output voltage V out is the voltage across resistor R 2, which by Ohm's law is the current I times R 2. Substitute the current into it.", step: 1,
      moves: { 'F-1': 'The input voltage V in over R 1 plus R 2 slides in and takes the place of the current I.' } },
    { say: 'Swap the order of the factors so the shape is easier to read.', step: 2,
      moves: { 'Rb-1': 'Resistor R 2 moves onto the top of the fraction.', 'Vi-1': 'The input voltage V in moves out in front.' } },
    { say: 'Read it like this: resistor R 2 takes the share R 2 over the total resistance, R 1 plus R 2, of the input voltage. The bigger resistor takes the bigger share.', mark: 'R1+R2' },
    { say: 'Now the slide example: an input voltage V in of 24 volts, resistor R 1 of 4.7 ohms and resistor R 2 of 1.2 ohms. Put the values in.', clear: true, show: 2, step: 0,
      moves: { 'Ra-1': '4.7 ohms takes the place of resistor R 1.', 'Rb-1': '1.2 ohms goes into both places where resistor R 2 stood, on top and in the sum.', 'Vi-1': '24 volts takes the place of the input voltage V in.' } },
    { say: 'Add the resistances underneath: 4.7 plus 1.2 is 5.9 ohms.', step: 1 },
    { say: 'Divide: 1.2 over 5.9 is about 0.2034. That is the share resistor R 2 takes.', step: 2 },
    { say: 'Multiply by 24: the output voltage V out is 4.88 volts, which the slide rounds to 4.9. Close to 5 volts. But at what cost?', step: 3 },
    { say: 'The current I with nothing connected: 24 over 5.9, about 4.07 amps.', step: 4 },
    { say: 'The power P drawn: 24 volts times 4.07 amps, about 97.6 watts. Almost 100 watts of heat, just to sit there.', step: 5 },
    { say: 'One last check the other way: the current I times resistor R 2, 4.07 times 1.2, gives the same 4.88 volts.', step: 6 },
    { say: 'Worse: connect a load resistor R L to the output. It sits in parallel with resistor R 2.', clear: true, show: 3 },
    { say: 'Take a load R L of 1.2 ohms. Resistor R 2 and the load R L in parallel: product over sum.', show: 4, step: 0,
      moves: { 'Rb-1': 'The 1.2 ohms of resistor R 2 goes on top and into the sum.', 'RL-1': 'The 1.2 ohms of the load R L goes on top and into the sum.' } },
    { say: '1.2 times 1.2 is 1.44, and 1.2 plus 1.2 is 2.4: the parallel pair R p is 0.6 ohms.', step: 1 },
    { say: 'The pair R p now takes the place of resistor R 2 in the divider.', step: 2,
      moves: { 'p-1': 'The 0.6 ohms takes the place of resistor R 2, on top and in the sum.' } },
    { say: '4.7 plus 0.6 is 5.3 ohms underneath.', step: 3 },
    { say: '0.6 over 5.3, times 24: the output voltage V out has sagged to 2.72 volts. That is why power electronics uses switching converters instead.', step: 4 },
    { say: 'Check: the current I is 24 over 5.3, 4.53 amps, and that current times the pair R p, 0.6 ohms, is again 2.72 volts.', step: 5 },
    { say: 'Your turn: a 12 volt divider, first unloaded, then loaded.', clear: true, show: 5 },
    { say: 'Well done. The load halved the lower resistance, and the output voltage V out dropped from 3 volts to 1.71 volts.' },
    { say: 'A quick check.', show: 6 },
    { say: 'Right: it burns a lot of power as heat, and the output changes with the load.' },
    { say: 'To sum up: the output voltage V out is equal to resistor R 2 over R 1 plus R 2, times the input voltage V in. Simple, but lossy, and it sags under load.', clear: true,
      show: { type: 'board', title: 'Voltage divider', tex: S`V_{out} = \frac{R_2}{R_1 + R_2}\,V_{in}` } },
  ],
};

// a dipole (− pink, + blue) at (x, y) turned by a degrees
const dipole = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="sch" d="M-6 0H6"/><circle class="fb" cx="-6" cy="0" r="3"/><circle class="fa" cx="6" cy="0" r="3"/></g>`;
const CAP0_SVG = `<svg viewBox="0 0 360 180" role="img" aria-label="An uncharged capacitor: two metal plates with a dielectric between them; the dielectric is full of dipoles (pairs of minus and plus charge) pointing in random directions. Nothing is connected yet.">
  <path class="sch" style="stroke-width:5" d="M150 30V150M250 30V150"/><path class="sch" d="M60 90H147M253 90H300"/><circle class="sch" cx="60" cy="90" r="4"/><circle class="sch" cx="300" cy="90" r="4"/>
  ${[[175, 50, 30], [200, 55, 160], [225, 48, 250], [178, 82, 300], [205, 92, 80], [228, 85, 200], [172, 118, 140], [200, 125, 20], [226, 120, 320], [185, 145, 230], [218, 147, 110]].map(([x, y, a]) => dipole(x, y, a)).join('')}
  ${txt(126, 22, 'plate', 'svgtxt')}${txt(240, 22, 'plate', 'svgtxt')}${txt(170, 172, 'dielectric', 'svgtxt')}
</svg>`;

const CAP1_SVG = `<svg viewBox="0 0 380 215" role="img" aria-label="The capacitor connected to a source V: electrons are pulled off the left plate and pushed onto the right plate, so the left plate carries +Q and the right plate −Q; the electric field E points from plus to minus across the gap d, and the dipoles in the dielectric line up with it, minus ends towards the plus plate.">
  <path class="sch" style="stroke-width:5" d="M160 40V150M260 40V150"/><path class="sch" d="M60 77V20H110V95H157M60 113V200H320V95H263"/>${vsrc(60, 95)}
  ${arL(100, 10, 24, 'b')}${txt(70, 40, 'e⁻', 'cb')}${arR(150, 190, 30, 'b')}${txt(196, 196, 'e⁻', 'cb')}
  ${[60, 80, 100, 120, 140].map((y) => txt(164, y + 5, '+', 'ca') + txt(246, y + 5, '−', 'cb')).join('')}
  ${arR(176, 55, 56, 'g')}${arR(176, 100, 56, 'g')}${arR(176, 140, 56, 'g')}
  ${[[188, 78], [210, 78], [232, 78], [188, 120], [210, 120], [232, 120]].map(([x, y]) => dipole(x, y, 0)).join('')}
  ${txt(126, 46, '+Q', 'ca')}${txt(268, 46, '−Q', 'cb')}${txt(200, 48, 'E', 'cg')}<path class="dim" d="M160 168H260"/>${txt(206, 182, 'd')}${txt(22, 100, 'V')}
</svg>`;

const SOLENOID_SVG = `<svg viewBox="0 0 420 220" role="img" aria-label="An inductor: a coil of many turns carrying the current I. The field of every turn adds up inside the coil; the field lines (flux φB) run through the coil, leave at the north end N and return around the outside to the south end S.">
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<ellipse class="sch" cx="${140 + 20 * k}" cy="110" rx="7" ry="32" style="fill:none"/>`).join('')}
  <path class="sch" d="M140 78V14M280 78V14"/>${arD(126, 24, 22)}${txt(110, 44, 'I', 'ca')}${arU(294, 56, 22)}${txt(302, 44, 'I', 'ca')}
  ${arR(90, 100, 240, 'g')}${arR(90, 120, 240, 'g')}
  <path class="sg" style="fill:none;stroke-width:1.6" d="M340 100C410 100 410 30 210 30C10 30 10 100 80 100M340 120C410 120 410 196 210 196C10 196 10 120 80 120"/>
  <polygon class="fg" points="216,25 206,30 216,35"/><polygon class="fg" points="216,191 206,196 216,201"/>
  ${txt(350, 115, 'N')}${txt(62, 115, 'S')}${txt(196, 22, 'φB', 'cg')}
</svg>`;

const ENC = { p: 1, vi: 1, i: 2, Cd: 3, C: 3, d: 4, v: 5, W: 6 };
const ENL = { p: 1, vi: 1, v: 2, Ld: 3, L: 3, d: 4, i: 5, W: 6 };

// ───────────────────────────── Lesson 5 ─────────────────────────────
const L_CAPACITOR = {
  id: 'capacitor',
  title: 'The capacitor: electric field, i = C dv/dt and stored energy',
  blocks: [
    // 0
    { type: 'text', html: S`<p>A <b>capacitor</b> stores electrical energy in an <b>electric field</b> between two metal plates separated by an insulator, the <b>dielectric</b>. Unit: farad (F). Its storage capacity is the capacitance: $q = C v$. A source moves electrons from one plate to the other; the plates are left with $+Q$ and $-Q$, a field $E$ points across the gap, and the dipoles in the dielectric align with it (stored energy). Discharging turns the field back into an outward current: $i = \frac{dq}{dt} = C\frac{dv}{dt}$. A capacitor blocks DC and passes AC.</p>` },
    // 1
    { type: 'figure', svg: CAP0_SVG, caption: 'Uncharged: no field, the dipoles in the dielectric point every which way.' },
    // 2
    { type: 'figure', svg: CAP1_SVG, caption: S`Charging (Exercise 1 Q2a): the source moves electrons from the left plate to the right one; the plates carry $+Q$ and $-Q$, the field $E$ points from $+$ to $-$, and the dipoles line up with it.` },
    // 3
    { type: 'widget', name: 'plot', config: {
      title: 'Potential across the gap while the source voltage rises',
      functions: [{ expr: 'V*(1 - x/2)', label: 'potential (V) across the 2 mm gap' }],
      params: { V: { min: 0, max: 10, value: 10, step: 0.5, label: '$V$ (V)' } },
      animate: { param: 'V', from: 0, to: 10, duration: 4000 },
      xlim: [0, 2], ylim: [0, 11], xlabel: 'position from + plate (mm)', ylabel: 'potential (V)',
      readout: S`Field $E = V/d = {{V/0.002}}$ V/m; with $C = 100\ \mu$F the charge is $q = CV = {{100*V}}\ \mu$C.`,
    } },
    // 4
    { type: 'derive', symbolic: true, title: S`Capacitor law: $i = C\,dv/dt$`, colors: { q: 1, dq: 1, i: 2, C: 3 }, steps: [
      { kind: 'start', label: 'Definition of capacitance', from: S`\T{q-1}{q} = C\,v`, to: S`\T{q-1}{q} = C\,v`,
        why: S`The charge stored is proportional to the voltage; $C$ is the fixed constant of proportionality.` },
      { kind: 'calculus', label: 'Differentiate both sides', to: S`\frac{d\T{q-1}{q}}{dt} = \frac{d}{dt}(C\,v)`,
        why: 'The same operation on both sides keeps the equation true. We want current, and current is the rate of change of charge.' },
      { kind: 'sub', label: S`$\frac{dq}{dt} = i$ (definition of current)`, from: S`\T{dq-1}{\frac{dq}{dt}} = \frac{d}{dt}(C\,v)\qquad \T{dq-2}{\frac{dq}{dt}} = \T{i-1}{i}`, to: S`\T{i-1}{i} = \frac{d}{dt}(C\,v)`, arrows: { 'i-1': 'replaces dq/dt' },
        why: 'Current is defined as charge per second, so the left side is the current.' },
      { kind: 'result', label: S`Constant factor rule: $C$ comes out`, from: S`\T{i-1}{i} = \frac{d}{dt}(\T{C-1}{C}\,v)`, to: S`\T{i-1}{i} = \T{C-1}{C}\,\frac{dv}{dt}`, arrows: { 'C-1': 'constant comes out' },
        why: S`$\frac{d}{dt}(k\,f) = k\,\frac{df}{dt}$ for a constant $k$. Capacitor current is proportional to how fast its voltage changes.` },
    ] },
    // 5
    { type: 'derive', title: 'With numbers: 10 µF, voltage rising 5 V per ms', given: S`\T{C-0}{C} = 10\ \mu\text{F},\quad \T{s-0}{\frac{dv}{dt}} = 5000\text{ V/s}`, colors: { C: 3, s: 4, n: 8 }, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`i = \T{C-x}{C}\,\T{s-x}{\frac{dv}{dt}}\qquad C = \T{C-1}{10\cdot 10^{-6}},\ \frac{dv}{dt} = \T{s-1}{5000}`, to: S`i = \T{C-1}{10\cdot 10^{-6}}\cdot\T{s-1}{5000}`, arrows: { 'C-1': 'C = 10 µF', 's-1': 'slope' },
        why: S`Convert the prefix first: µ $= 10^{-6}$. 5 V per ms is $5/10^{-3} = 5000$ V/s.` },
      { kind: 'calc', label: S`$10\cdot 10^{-6}\cdot 5000$`, from: S`i = \T{n-1}{10\cdot 10^{-6}\cdot 5000}`, to: S`i = \T{n-1}{0.05}\text{ A} = 50\text{ mA}`, why: S`$5\cdot 10^{4}\cdot 10^{-5} = 0.05$.` },
      { kind: 'check', label: 'Solve back for the slope', from: S`\frac{dv}{dt} = \frac{i}{C}`, to: S`\frac{0.05}{10\cdot 10^{-6}} = 5000\text{ V/s}\ \checkmark`,
        why: S`Dividing both sides of $i = C\frac{dv}{dt}$ by $C$ gives back the slope we started with.` },
    ] },
    // 6
    { type: 'widget', name: 'plot', config: {
      title: 'Capacitor voltage ramp and the current it needs (C = 100 µF)',
      functions: [
        { expr: '10*x/T.*(x<T) + 10*(x>=T)', label: 'voltage $v$ (V)' },
        { expr: '(1/T)*(x<T)', label: S`current $i = C\,dv/dt$ (A)` },
      ],
      params: { T: { min: 0.25, max: 2, value: 2, step: 0.25, label: 'ramp time (ms)' } },
      xlim: [0, 4], ylim: [0, 11], xlabel: 't (ms)', ylabel: 'v (V), i (A)',
      readout: S`While the voltage ramps: $i = 100\ \mu\text{F}\cdot\frac{10\text{ V}}{ {{T}}\text{ ms}} = {{1/T}}$ A; once it is steady: $i = 0$.`,
    } },
    // 7
    { type: 'derive', symbolic: true, title: S`Stored energy: $W = \tfrac12 C V^2$`, colors: ENC, steps: [
      { kind: 'sub', label: S`Energy is power added up over time, $p = v\,i$`, from: S`W = \int_0^T \T{p-1}{p}\,dt\qquad \T{p-2}{p} = \T{vi-1}{v\,i}`, to: S`W = \int_0^T \T{vi-1}{v\,i}\,dt`, arrows: { 'vi-1': 'p = v i' },
        why: S`Power is the rate of energy transfer, so the energy delivered from $t = 0$ to $t = T$ is the integral of the power.` },
      { kind: 'sub', label: S`Capacitor law $i = C\,\frac{dv}{dt}$`, from: S`W = \int_0^T v\,\T{i-1}{i}\,dt\qquad \T{i-2}{i} = \T{Cd-1}{C\,\frac{dv}{dt}}`, to: S`W = \int_0^T v\,\T{Cd-1}{C\,\frac{dv}{dt}}\,dt`, arrows: { 'Cd-1': 'i = C dv/dt' },
        why: 'The current into the capacitor is set by how fast its voltage changes.' },
      { kind: 'factor', label: S`Constant $C$ out of the integral`, from: S`W = \int_0^T v\,\T{C-1}{C}\,\frac{dv}{dt}\,dt`, to: S`W = \T{C-1}{C}\int_0^T v\,\frac{dv}{dt}\,dt`, arrows: { 'C-1': 'constant out' },
        why: S`A constant factor can be taken outside an integral: $\int k\,f\,dt = k\int f\,dt$.` },
      { kind: 'calculus', label: S`$\frac{dv}{dt}\,dt = dv$; the limits become voltages`, from: S`W = C\int_0^T v\,\T{d-1}{\frac{dv}{dt}\,dt}`, to: S`W = C\int_0^V v\,\T{d-1}{dv}`,
        why: S`Change of variable: $\frac{dv}{dt}\,dt$ is the small change $dv$. At $t = 0$ the capacitor is empty, $v = 0$; at $t = T$ it has reached $v = V$.` },
      { kind: 'calculus', label: S`Antiderivative: $\int v\,dv = \frac{v^2}{2}$`, to: S`W = C\left[\frac{v^2}{2}\right]_0^V`, why: 'Power rule backwards: raise the power by one and divide by the new power.' },
      { kind: 'calc', label: 'Upper limit minus lower limit', to: S`W = C\left(\frac{V^2}{2} - \frac{0^2}{2}\right)`, why: S`Evaluate $\frac{v^2}{2}$ at $v = V$ and subtract its value at $v = 0$.` },
      { kind: 'calc', label: S`$\frac{0^2}{2} = 0$`, to: S`W = C\,\frac{V^2}{2}`, why: 'The lower limit contributes nothing.' },
      { kind: 'result', label: 'Write it the usual way', to: S`W = \frac12\,C\,V^2`, why: S`$C\cdot\frac{V^2}{2} = \frac12\cdot C\cdot V^2$: the same product in a different order.` },
    ] },
    // 8
    { type: 'derive', title: 'With numbers: 100 µF charged to 10 V', given: S`\T{C-0}{C} = 100\ \mu\text{F},\quad \T{V-0}{V} = 10\text{ V}`, colors: { C: 3, V: 5, n: 8 }, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`W = \tfrac12\,\T{C-x}{C}\,\T{V-x}{V}^{2}\qquad C = \T{C-1}{100\cdot 10^{-6}},\ V = \T{V-1}{10}`, to: S`W = \tfrac12\cdot\T{C-1}{100\cdot 10^{-6}}\cdot\T{V-1}{10}^{2}`, arrows: { 'C-1': 'C', 'V-1': 'V' },
        why: S`µ $= 10^{-6}$.` },
      { kind: 'calc', label: S`$100\cdot 10^{-6} = 10^{-4}$ and $10^2 = 100$`, to: S`W = \tfrac12\cdot 10^{-4}\cdot 100`, why: S`$100 = 10^2$, so $10^2\cdot 10^{-6} = 10^{-4}$.` },
      { kind: 'calc', label: S`$\tfrac12\cdot 10^{-2}$`, to: S`W = 5\cdot 10^{-3}\text{ J} = 5\text{ mJ}`, why: S`$10^{-4}\cdot 100 = 10^{-2}$, and half of that is $5\cdot 10^{-3}$.` },
      { kind: 'check', label: S`Voltage back: $V = \sqrt{2W/C}$`, from: S`V = \sqrt{\frac{2W}{C}}`, to: S`\sqrt{\frac{2\cdot 0.005}{10^{-4}}} = \sqrt{100} = 10\text{ V}\ \checkmark`, why: S`Solving $W = \frac12 CV^2$ for $V$: multiply by 2, divide by $C$, take the square root.` },
    ] },
    // 9
    { type: 'guided', title: 'Your turn: capacitor current and stored energy', problem: S`A $C = 20\ \mu$F capacitor's voltage rises steadily by $10$ V in $2$ ms. Find the current while it rises, and the energy stored when the capacitor reaches $50$ V.`, steps: [
      { prompt: S`Slope $\frac{dv}{dt}$ in V/s.`, ask: { kind: 'numeric', answer: '5000', tol: 0.01, label: 'dv/dt =' }, hint: S`$10\text{ V} / 0.002\text{ s}$.`, reveal: S`$\frac{dv}{dt} = \frac{10}{0.002} = 5000$ V/s.` },
      { prompt: S`Current $i = C\,\frac{dv}{dt}$, in A.`, ask: { kind: 'numeric', answer: '0.1', tol: 0.01, label: 'i =' }, hint: S`$20\cdot 10^{-6}\cdot 5000$.`, reveal: S`$i = 20\cdot 10^{-6}\cdot 5000 = 0.1$ A.` },
      { prompt: S`Stored energy $W = \tfrac12 C V^2$ at $V = 50$ V, in J.`, ask: { kind: 'numeric', answer: '0.025', tol: 0.01, label: 'W =' }, hint: S`$\tfrac12\cdot 20\cdot 10^{-6}\cdot 2500$.`, reveal: S`$W = \tfrac12\cdot 20\cdot 10^{-6}\cdot 2500 = 0.025$ J $= 25$ mJ.` },
      { prompt: 'Check the voltage from the energy:', show: S`$\sqrt{2\cdot 0.025 / (20\cdot 10^{-6})} = \sqrt{2500} = 50$ V ✓`, why: 'Solving the energy formula back for V returns the 50 V.' },
    ], finale: 'Slope, then C times slope, then one half C V squared.' },
    // 10
    { type: 'quiz', question: 'A capacitor in DC steady state behaves as', choices: ['An open circuit', 'A short circuit', 'A resistor equal to 1/C', 'A voltage source of zero'], answer: 0,
      explain: S`$i = C\,dv/dt$ and a steady voltage has $dv/dt = 0$, so $i = 0$.` },
  ],
  lecture: [
    { say: 'A resistor only burns energy. A capacitor stores it, in an electric field, and gives it back. Its storage capacity is the capacitance C: the charge q is equal to the capacitance C times the voltage v. The unit is the farad.',
      show: { type: 'board', title: 'Capacitor', tex: S`q = C\,v`, html: 'energy in an electric field · unit farad (F)' } },
    { say: 'How does that field form? This is Exercise 1, question 2 a. Two metal plates face each other with an insulator, the dielectric, between them. The dielectric is full of dipoles: tiny pairs of minus and plus charge, pointing every which way.', clear: true, show: 1 },
    { say: 'Connect a source V. It pulls electrons off the left plate and pushes them onto the right one. The left plate is left with a charge plus Q, the right plate gets minus Q, and an electric field E points from plus to minus across the gap d.', show: 2 },
    { say: 'The dipoles turn and line up with the field: minus ends toward the plus plate, plus ends toward the minus plate. That alignment is the stored energy. The field strength E is the voltage V across the gap divided by the gap d.', write: S`E = \frac{V}{d}` },
    { say: 'Here the potential across a 2 millimetre gap is drawn while the source voltage V rises from zero to 10 volts. The line gets steeper as the voltage rises: its slope is the field E.', show: 3 },
    { say: 'Halve the voltage V to 5 volts, and the field E halves, and so does the charge q, because the charge q is equal to the capacitance C times the voltage V.', set: { V: 5 } },
    { say: 'When the capacitor discharges, the field pushes the stored charge back out as a current. Charging or discharging, the current i is the rate of change of the charge q.', write: S`i = \frac{dq}{dt}` },
    { say: 'Turn that into the capacitor law. Start with the definition: the charge q is equal to the capacitance C times the voltage v.', clear: true, show: 4, step: 0 },
    { say: 'We want the current, and the current is the rate of change of charge. So differentiate both sides with respect to time t.', step: 1 },
    { say: 'The derivative of the charge q with respect to time is the current i, by definition. Substitute it.', step: 2,
      moves: { 'i-1': 'The current i slides in and replaces the derivative of the charge q on the left.' } },
    { say: 'The capacitance C is a constant, so it comes out of the derivative: the current i is equal to the capacitance C times the derivative of the voltage v with respect to time t.', step: 3,
      moves: { 'C-1': 'The constant capacitance C moves out in front of the derivative.' } },
    { say: 'With numbers: a capacitance C of 10 microfarads whose voltage rises 5 volts every millisecond. Micro is ten to the minus 6, and 5 volts per millisecond is 5000 volts per second. Put them in.', clear: true, show: 5, step: 0,
      moves: { 'C-1': '10 times ten to the minus 6 takes the place of the capacitance C.', 's-1': 'The slope, 5000 volts per second, takes the place of the derivative of the voltage.' } },
    { say: 'Multiply: 10 times ten to the minus 6 times 5000 is 0.05 amps: the current i is 50 milliamps.', step: 1 },
    { say: 'Check: divide by the capacitance C to get the slope back. 0.05 over 10 microfarads is 5000 volts per second.', step: 2 },
    { say: 'What does the law say? Here the capacitor voltage v ramps up to 10 volts in 2 milliseconds and then stays put. The current i is a block while the voltage rises, and zero once it is steady: in steady DC a capacitor blocks the current.', clear: true, show: 6 },
    { say: 'Make the ramp faster, a quarter of a millisecond, and the current block gets eight times taller. A sudden jump in voltage would need an infinite current, so the capacitor voltage cannot jump.', set: { T: 0.25 } },
    { say: 'How much energy is stored? The energy W is the power added up over time, and the power p is the voltage v times the current i.', clear: true, show: 7, step: 0,
      moves: { 'vi-1': 'The voltage v times the current i takes the place of the power p inside the integral.' } },
    { say: 'Substitute the capacitor law: the current i is equal to the capacitance C times the derivative of the voltage v.', step: 1,
      moves: { 'Cd-1': 'The capacitance C times the derivative of the voltage slides in where the current i stood.' } },
    { say: 'The capacitance C is a constant: pull it out of the integral.', step: 2,
      moves: { 'C-1': 'The constant capacitance C moves out in front of the integral.' } },
    { say: 'The derivative of v with respect to t, times d t, is just d v. As the time runs from zero to T, the voltage runs from zero, empty, up to the final voltage V. So the limits become voltages.', step: 3 },
    { say: 'The antiderivative of v is v squared over 2.', step: 4 },
    { say: 'Upper limit minus lower limit: V squared over 2, minus zero squared over 2.', step: 5 },
    { say: 'Zero squared over 2 is zero, which leaves the capacitance C times V squared over 2.', step: 6 },
    { say: 'Written the usual way: the stored energy W is equal to one half, times the capacitance C, times the voltage V squared.', step: 7 },
    { say: 'With numbers: a capacitance C of 100 microfarads charged to a voltage V of 10 volts.', clear: true, show: 8, step: 0,
      moves: { 'C-1': '100 times ten to the minus 6 takes the place of the capacitance C.', 'V-1': '10 volts takes the place of the voltage V.' } },
    { say: '100 times ten to the minus 6 is ten to the minus 4, and 10 squared is 100.', step: 1 },
    { say: 'Half of ten to the minus 4, times 100, is 5 times ten to the minus 3: the stored energy W is 5 millijoules.', step: 2 },
    { say: 'Check: the square root of 2 times the energy W over the capacitance C is the square root of 100, the 10 volts we started with.', step: 3 },
    { say: 'Your turn: a capacitor current and a stored energy, with new numbers.', clear: true, show: 9 },
    { say: 'Well done: 0.1 amps while the voltage ramps, and 25 millijoules stored at 50 volts.' },
    { say: 'And how does a capacitor behave in DC steady state?', show: 10 },
    { say: 'An open circuit: a steady voltage has zero slope, so zero current.' },
    { say: 'To sum up: the charge q is the capacitance C times the voltage v, the current i is the capacitance C times the rate of change of the voltage, and the stored energy W is one half C V squared. The field forms because the source moves charge from one plate to the other.', clear: true,
      show: { type: 'board', title: 'Capacitor', tex: S`q = Cv,\qquad i = C\,\frac{dv}{dt},\qquad W = \tfrac12\,CV^2` } },
  ],
};

// ───────────────────────────── Lesson 6 ─────────────────────────────
const L_INDUCTOR = {
  id: 'inductor',
  title: 'The inductor: magnetic field, v = L di/dt and stored energy',
  blocks: [
    // 0
    { type: 'text', html: S`<p>An <b>inductor</b> stores electrical energy in a <b>magnetic field</b>. Unit: henry (H). Its storage capacity is the inductance: $\varphi_B = L i$. Any current makes a magnetic field around it (Ampère); winding the wire into loops stacks the fields of all the turns, and a magnetic core strengthens it further. Whenever the current changes, an EMF opposes the change (Faraday, Lenz): $v = \frac{d\varphi_B}{dt} = L\frac{di}{dt}$. An inductor passes DC and blocks AC.</p>` },
    // 1
    { type: 'figure', svg: SOLENOID_SVG, caption: S`Exercise 1 Q2b: the fields of all the turns add up inside the coil; the flux $\varphi_B$ leaves at N and returns outside to S.` },
    // 2
    { type: 'widget', name: 'plot', config: {
      title: 'Field inside a 5 cm coil: more turns, more field',
      functions: [{ expr: '4*pi*1e-4*N.*x/0.05', label: S`$B = \mu_0 N I / l$ (mT)` }],
      params: { N: { min: 1, max: 20, value: 1, step: 1, label: '$N$ (turns)' } },
      xlim: [0, 5], ylim: [0, 3], xlabel: 'I (A)', ylabel: 'B (mT)',
      readout: S`At $I = 5$ A: $B = {{4*pi*1e-4*N*5/0.05}}$ mT with $N = {{N}}$ turns.`,
    } },
    // 3
    { type: 'derive', symbolic: true, title: S`Inductor law: $v = L\,di/dt$`, colors: { phi: 1, Li: 1, L: 3 }, steps: [
      { kind: 'start', label: 'Definition of inductance', from: S`\T{phi-1}{\varphi_B} = \T{Li-1}{L\,i}`, to: S`\T{phi-1}{\varphi_B} = \T{Li-1}{L\,i}`, why: 'The flux is proportional to the current that makes it.' },
      { kind: 'sub', label: S`Put it into Faraday's law $v = \frac{d\varphi_B}{dt}$`, from: S`v = \frac{d\T{phi-2}{\varphi_B}}{dt}\qquad \T{phi-1}{\varphi_B} = \T{Li-1}{L\,i}`, to: S`v = \frac{d}{dt}(\T{Li-1}{L\,i})`, arrows: { 'Li-1': 'replaces φB' },
        why: S`The Lenz minus sign is absorbed by drawing $v$ as a drop in the direction of $i$: physically the voltage opposes the change in current.` },
      { kind: 'result', label: S`$L$ is constant, so it comes out`, from: S`v = \frac{d}{dt}(\T{L-1}{L}\,i)`, to: S`v = \T{L-1}{L}\,\frac{di}{dt}`, arrows: { 'L-1': 'constant comes out' },
        why: S`$\frac{d}{dt}(k\,f) = k\,\frac{df}{dt}$. Steady DC current gives $v = 0$: the inductor is a short to DC.` },
    ] },
    // 4
    { type: 'derive', title: 'With numbers: 2 mH, current rising 1 A per ms', given: S`\T{L-0}{L} = 2\text{ mH},\quad \T{s-0}{\frac{di}{dt}} = 1000\text{ A/s}`, colors: { L: 3, s: 4, n: 8 }, steps: [
      { kind: 'sub', label: 'Put the given values into the formula', from: S`v = \T{L-x}{L}\,\T{s-x}{\frac{di}{dt}}\qquad L = \T{L-1}{2\cdot 10^{-3}},\ \frac{di}{dt} = \T{s-1}{1000}`, to: S`v = \T{L-1}{2\cdot 10^{-3}}\cdot\T{s-1}{1000}`, arrows: { 'L-1': 'L = 2 mH', 's-1': 'slope' },
        why: S`m $= 10^{-3}$. 1 A per ms is $1/10^{-3} = 1000$ A/s.` },
      { kind: 'calc', label: S`$2\cdot 10^{-3}\cdot 1000$`, from: S`v = \T{n-1}{2\cdot 10^{-3}\cdot 1000}`, to: S`v = \T{n-1}{2}\text{ V}`, why: S`$10^{-3}\cdot 10^{3} = 1$.` },
      { kind: 'check', label: 'Solve back for the slope', from: S`\frac{di}{dt} = \frac{v}{L}`, to: S`\frac{2}{2\cdot 10^{-3}} = 1000\text{ A/s}\ \checkmark`,
        why: S`Dividing both sides of $v = L\frac{di}{dt}$ by $L$ gives back the slope we started with.` },
    ] },
    // 5
    { type: 'widget', name: 'plot', config: {
      title: 'Inductor current ramp and the voltage it needs (L = 2 mH)',
      functions: [
        { expr: '3*x/T.*(x<T) + 3*(x>=T)', label: 'current $i$ (A)' },
        { expr: '(6/T)*(x<T)', label: S`voltage $v = L\,di/dt$ (V)` },
      ],
      params: { T: { min: 0.5, max: 3, value: 3, step: 0.25, label: 'ramp time (ms)' } },
      xlim: [0, 5], ylim: [0, 13], xlabel: 't (ms)', ylabel: 'i (A), v (V)',
      readout: S`While the current ramps: $v = 2\text{ mH}\cdot\frac{3\text{ A}}{ {{T}}\text{ ms}} = {{6/T}}$ V; once it is steady: $v = 0$.`,
    } },
    // 6
    { type: 'derive', symbolic: true, title: S`Stored energy: $W = \tfrac12 L I^2$`, colors: ENL, steps: [
      { kind: 'sub', label: S`Energy is power added up over time, $p = i\,v$`, from: S`W = \int_0^T \T{p-1}{p}\,dt\qquad \T{p-2}{p} = \T{vi-1}{i\,v}`, to: S`W = \int_0^T \T{vi-1}{i\,v}\,dt`, arrows: { 'vi-1': 'p = i v' },
        why: 'The energy delivered from t = 0 to t = T is the integral of the power.' },
      { kind: 'sub', label: S`Inductor law $v = L\,\frac{di}{dt}$`, from: S`W = \int_0^T i\,\T{v-1}{v}\,dt\qquad \T{v-2}{v} = \T{Ld-1}{L\,\frac{di}{dt}}`, to: S`W = \int_0^T i\,\T{Ld-1}{L\,\frac{di}{dt}}\,dt`, arrows: { 'Ld-1': 'v = L di/dt' },
        why: 'The voltage across the inductor is set by how fast its current changes.' },
      { kind: 'factor', label: S`Constant $L$ out of the integral`, from: S`W = \int_0^T i\,\T{L-1}{L}\,\frac{di}{dt}\,dt`, to: S`W = \T{L-1}{L}\int_0^T i\,\frac{di}{dt}\,dt`, arrows: { 'L-1': 'constant out' },
        why: S`$\int k\,f\,dt = k\int f\,dt$ for a constant $k$.` },
      { kind: 'calculus', label: S`$\frac{di}{dt}\,dt = di$; the limits become currents`, from: S`W = L\int_0^T i\,\T{d-1}{\frac{di}{dt}\,dt}`, to: S`W = L\int_0^I i\,\T{d-1}{di}`,
        why: S`Change of variable: at $t = 0$ the current is $0$, at $t = T$ it has reached $I$.` },
      { kind: 'calculus', label: S`Antiderivative: $\int i\,di = \frac{i^2}{2}$`, to: S`W = L\left[\frac{i^2}{2}\right]_0^I`, why: 'Power rule backwards.' },
      { kind: 'calc', label: 'Upper limit minus lower limit', to: S`W = L\left(\frac{I^2}{2} - \frac{0^2}{2}\right)`, why: S`Evaluate at $i = I$ and subtract the value at $i = 0$.` },
      { kind: 'calc', label: S`$\frac{0^2}{2} = 0$`, to: S`W = L\,\frac{I^2}{2}`, why: 'The lower limit contributes nothing.' },
      { kind: 'result', label: 'Write it the usual way', to: S`W = \frac12\,L\,I^2`, why: S`The mirror image of $\frac12 C V^2$.` },
    ] },
    // 7
    { type: 'derive', title: 'With numbers: 2 mH carrying 3 A', given: S`\T{L-0}{L} = 2\text{ mH},\quad \T{i-0}{I} = 3\text{ A}`, colors: { L: 3, i: 5, n: 8 }, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`W = \tfrac12\,\T{L-x}{L}\,\T{i-x}{I}^{2}\qquad L = \T{L-1}{2\cdot 10^{-3}},\ I = \T{i-1}{3}`, to: S`W = \tfrac12\cdot\T{L-1}{2\cdot 10^{-3}}\cdot\T{i-1}{3}^{2}`, arrows: { 'L-1': 'L', 'i-1': 'I' }, why: S`m $= 10^{-3}$.` },
      { kind: 'calc', label: S`$\tfrac12\cdot 2 = 1$ and $3^2 = 9$`, to: S`W = 10^{-3}\cdot 9`, why: 'Multiply the plain numbers first.' },
      { kind: 'calc', label: S`$9\cdot 10^{-3}$`, to: S`W = 9\cdot 10^{-3}\text{ J} = 9\text{ mJ}`, why: 'Joules, since henry times ampere squared is joule.' },
      { kind: 'check', label: S`Current back: $I = \sqrt{2W/L}$`, from: S`I = \sqrt{\frac{2W}{L}}`, to: S`\sqrt{\frac{2\cdot 0.009}{2\cdot 10^{-3}}} = \sqrt{9} = 3\text{ A}\ \checkmark`, why: S`Solving $W = \frac12 LI^2$ for $I$.` },
    ] },
    // 8
    { type: 'table', head: ['', 'Capacitor', 'Inductor'], rows: [
      ['stores energy in', 'electric field', 'magnetic field'],
      ['definition', S`$q = C\,v$`, S`$\varphi_B = L\,i$`],
      ['law', S`$i = C\,\frac{dv}{dt}$`, S`$v = L\,\frac{di}{dt}$`],
      ['cannot jump', 'voltage', 'current'],
      ['steady DC', 'open circuit (blocks DC)', 'short circuit (blocks AC)'],
      ['stored energy', S`$\tfrac12\,CV^2$`, S`$\tfrac12\,LI^2$`],
    ] },
    // 9
    { type: 'guided', title: 'Your turn: an inductor whose current falls', problem: S`The current in an $L = 5$ mH inductor falls steadily from $4$ A to $0$ in $2$ ms. Find the voltage across it while the current falls, and the energy it stored at $4$ A.`, steps: [
      { prompt: S`Slope $\frac{di}{dt}$ in A/s (keep the sign).`, ask: { kind: 'numeric', answer: '-2000', tol: 0.01, label: 'di/dt =' }, hint: S`$(0 - 4)\text{ A} / 0.002\text{ s}$.`, reveal: S`$\frac{di}{dt} = \frac{-4}{0.002} = -2000$ A/s.` },
      { prompt: S`Voltage $v = L\,\frac{di}{dt}$, in V.`, ask: { kind: 'numeric', answer: '-10', tol: 0.01, label: 'v =' }, hint: S`$5\cdot 10^{-3}\cdot(-2000)$.`, reveal: S`$v = -10$ V: it opposes the fall of the current (Lenz).` },
      { prompt: S`Stored energy $W = \tfrac12 L I^2$ at $I = 4$ A, in J.`, ask: { kind: 'numeric', answer: '0.04', tol: 0.01, label: 'W =' }, hint: S`$\tfrac12\cdot 5\cdot 10^{-3}\cdot 16$.`, reveal: S`$W = 0.04$ J $= 40$ mJ, released as the current falls.` },
    ], finale: S`Check: $\sqrt{2\cdot 0.04 / 0.005} = \sqrt{16} = 4$ A ✓.` },
    // 10
    { type: 'quiz', question: 'An inductor in DC steady state behaves as', choices: ['An open circuit', 'A short circuit', 'A resistor equal to L', 'A current source of zero'], answer: 1,
      explain: S`$v = L\,di/dt$ and a steady current has $di/dt = 0$, so $v = 0$: a short circuit.` },
  ],
  lecture: [
    { say: "The inductor is the capacitor's mirror image. It stores energy in a magnetic field. Its storage capacity is the inductance L: the magnetic flux phi B is equal to the inductance L times the current i. The unit is the henry.",
      show: { type: 'board', title: 'Inductor', tex: S`\varphi_B = L\,i`, html: 'energy in a magnetic field · unit henry (H)' } },
    { say: "How does the field form? This is Exercise 1, question 2 b. Ampère's law says every current makes a magnetic field that circles the wire. Wind the wire into loops, and inside the coil the circles of every turn point the same way: their fields add up.", clear: true, show: 1 },
    { say: 'The field lines run through the coil, leave at the north end N and return around the outside to the south end S. The flux phi B is the field passing through the turns, and it is proportional to the current I.', write: S`\varphi_B = L\,i` },
    { say: 'Here is the field inside a coil 5 centimetres long against the current I, for a single turn N. The field grows in proportion to the current.', show: 2 },
    { say: 'Now stack more turns, up to 20. Every turn adds its own field, so the field is 20 times stronger for the same current. A magnetic core would strengthen it further.', set: { N: 20 } },
    { say: "Now let the current change. The flux changes with it, and by Faraday's law an E M F appears across the coil, which by Lenz opposes the change. With the voltage v drawn as a drop along the current, the voltage v is equal to the rate of change of the flux phi B.", clear: true,
      show: { type: 'board', title: 'When the current changes', tex: S`v = \frac{d\varphi_B}{dt}` } },
    { say: 'Start from the definition: the flux phi B is equal to the inductance L times the current i.', clear: true, show: 3, step: 0 },
    { say: 'Faraday says the voltage v is the derivative of the flux phi B with respect to time. Substitute L times i for the flux.', step: 1,
      moves: { 'Li-1': "The inductance L times the current i slides into Faraday's law, in place of the flux phi B." } },
    { say: 'The inductance L is a constant, so it comes out: the voltage v is equal to the inductance L times the derivative of the current i with respect to time t.', step: 2,
      moves: { 'L-1': 'The constant inductance L moves out in front of the derivative.' } },
    { say: 'With numbers: an inductance L of 2 millihenries, with the current rising 1 amp per millisecond. Milli is ten to the minus 3, and 1 amp per millisecond is 1000 amps per second.', clear: true, show: 4, step: 0,
      moves: { 'L-1': '2 times ten to the minus 3 takes the place of the inductance L.', 's-1': 'The slope, 1000 amps per second, takes the place of the derivative of the current.' } },
    { say: 'Ten to the minus 3 times 1000 is 1, so the voltage v is 2 volts.', step: 1 },
    { say: 'Check: divide by the inductance L. 2 over 2 millihenries is 1000 amps per second, the slope we started with.', step: 2 },
    { say: 'Here the current i ramps up to 3 amps in 3 milliseconds and then stays steady. The voltage v is a block while the current rises, and zero once it is steady: in steady DC an inductor is a short circuit.', clear: true, show: 5 },
    { say: 'Make the ramp faster, half a millisecond, and the voltage block grows to 12 volts. A sudden jump in current would need an infinite voltage, so the inductor current cannot jump. That is why a buck converter needs a diode to carry the inductor current when its switch opens.', set: { T: 0.5 } },
    { say: 'The stored energy W is the power added up over time, and the power p is the current i times the voltage v.', clear: true, show: 6, step: 0,
      moves: { 'vi-1': 'The current i times the voltage v takes the place of the power p inside the integral.' } },
    { say: 'Substitute the inductor law: the voltage v is equal to the inductance L times the derivative of the current i.', step: 1,
      moves: { 'Ld-1': 'The inductance L times the derivative of the current slides in where the voltage v stood.' } },
    { say: 'The inductance L is a constant: pull it out of the integral.', step: 2,
      moves: { 'L-1': 'The constant inductance L moves out in front of the integral.' } },
    { say: 'The derivative of i with respect to t, times d t, is d i. As the time runs from zero to T, the current runs from zero up to its final value I, so the limits become currents.', step: 3 },
    { say: 'The antiderivative of i is i squared over 2.', step: 4 },
    { say: 'Upper limit minus lower limit: I squared over 2, minus zero squared over 2.', step: 5 },
    { say: 'Zero squared over 2 is zero, which leaves the inductance L times I squared over 2.', step: 6 },
    { say: 'So the stored energy W is equal to one half, times the inductance L, times the current I squared: the mirror of one half C V squared.', step: 7 },
    { say: 'With numbers: an inductance L of 2 millihenries carrying a current I of 3 amps.', clear: true, show: 7, step: 0,
      moves: { 'L-1': '2 times ten to the minus 3 takes the place of the inductance L.', 'i-1': '3 amps takes the place of the current I.' } },
    { say: 'One half times 2 is 1, and 3 squared is 9.', step: 1 },
    { say: 'So the stored energy W is 9 times ten to the minus 3 joules: 9 millijoules.', step: 2 },
    { say: 'Check: the square root of 2 times the energy W over the inductance L is the square root of 9, the 3 amps we started with.', step: 3 },
    { say: 'Put the two side by side and you see a mirror image. Swap the voltage v and the current i, swap the capacitance C and the inductance L, and one law becomes the other. A capacitor blocks DC; an inductor blocks fast changes, AC.', clear: true, show: 8 },
    { say: 'Your turn: an inductor whose current falls to zero.', clear: true, show: 9 },
    { say: 'Well done. The current fell, so the voltage came out negative, minus 10 volts, opposing the fall.' },
    { say: 'How does an inductor behave in DC steady state?', show: 10 },
    { say: 'A short circuit: a steady current has zero slope, so zero voltage.' },
    { say: 'To sum up: the flux phi B is the inductance L times the current i, the voltage v is the inductance L times the rate of change of the current, and the stored energy W is one half L I squared. The field forms because every turn adds its own field inside the coil.', clear: true,
      show: { type: 'board', title: 'Inductor', tex: S`\varphi_B = Li,\qquad v = L\,\frac{di}{dt},\qquad W = \tfrac12\,LI^2` } },
  ],
};

const DIODE_SVG = `<svg viewBox="0 0 400 120" role="img" aria-label="Diode symbol, anode A on the left, cathode K on the right. Forward bias, VA greater than VK: the current flows from A to K. Reverse bias, VA less than VK: the current is blocked.">
  ${diodeH(20, 50)}${txt(16, 38, 'A')}${txt(74, 38, 'K')}${arR(34, 24, 22, 'g')}${txt(12, 96, 'VA > VK: conducts', 'cg')}
  ${diodeH(230, 50)}${txt(226, 38, 'A')}${txt(284, 38, 'K')}<path class="sb" style="stroke-width:2.4" d="M252 18l12 12M264 18l-12 12"/>${txt(222, 96, 'VA &lt; VK: blocks', 'cb')}
</svg>`;

const RECT_SVG = `<svg viewBox="0 0 360 170" role="img" aria-label="Half-wave rectifier: an AC source vs, a diode D in series, and a load resistor R with the output voltage v across it.">
  <path class="sch" d="M50 72V30H120M180 30H260V60M260 120V150H50V108"/>${acsrc(50, 90)}${diodeH(120, 30)}<path class="sch" d="${resV(260, 60)}"/>
  ${txt(10, 95, 'vs')}${txt(144, 16, 'D')}${txt(228, 95, 'R')}${txt(282, 70, '+', 'cb')}${txt(282, 95, 'v', 'cb')}${txt(282, 122, '−', 'cb')}
</svg>`;

const MOSFET_SWITCH_SVG = `<svg viewBox="0 0 330 150" role="img" aria-label="N-channel MOSFET symbol with gate G, drain D and source S, drawn equal to a plain switch between D and S that the gate opens and closes.">
  <g transform="translate(20,15)"><path class="sch" d="M0 80 H34 M34 40 V80 M44 34 V48 M44 54 V66 M44 72 V86 M44 40 H80 V5 M44 60 H80 V115 M44 79 H80"/><polygon style="fill:var(--ink)" points="46,60 58,55 58,65"/><text class="sch-t" x="0" y="72">G</text><text class="sch-t" x="88" y="12">D</text><text class="sch-t" x="88" y="118">S</text></g>
  <text class="sch-t" x="150" y="80" style="font-size:20px">≡</text>
  <g transform="translate(210,15)"><path class="sch" d="M40 5 V45 M40 85 V115 M40 85 L64 50"/><circle class="sch" cx="40" cy="45" r="3"/><circle class="sch" cx="40" cy="85" r="3"/><text class="sch-t" x="48" y="12">D</text><text class="sch-t" x="48" y="118">S</text><path class="ax" style="stroke-dasharray:4 3" d="M0 66 H50"/><text class="sch-t" x="-6" y="60">G</text></g>
</svg>`;

// half-wave inverter: two sources Vdc in series, S1 and S2 in series across them, the load between the two midpoints
const swV = (x, y) => `<path class="sch" d="M${x} ${y}v8M${x} ${y + 42}v8M${x} ${y + 40}l14 -30"/><circle class="sch" cx="${x}" cy="${y + 10}" r="2.5"/><circle class="sch" cx="${x}" cy="${y + 40}" r="2.5"/>`;
const INVERTER_SVG = `<svg viewBox="0 0 320 220" role="img" aria-label="Half-wave inverter: two DC sources Vdc in series on the left; two switches S1 and S2 in series on the right; the load, with voltage vac, sits between the midpoint of the sources and the midpoint of the switches.">
  ${vsrc(40, 60)}${vsrc(40, 150)}<path class="sch" d="M40 42V20H220V40M40 78V132M40 168V200H220V170M220 90V120M40 105H90M150 105H220"/>
  ${swV(220, 40)}${swV(220, 120)}<path class="sch" d="M90 105h10M140 105h10"/><rect class="sch" x="100" y="97" width="40" height="16"/>
  <circle class="dot" cx="40" cy="105" r="3.5"/><circle class="dot" cx="220" cy="105" r="3.5"/>
  ${txt(64, 64, 'Vdc')}${txt(64, 154, 'Vdc')}${txt(244, 70, 'S1')}${txt(244, 150, 'S2')}${txt(104, 88, 'vac')}${txt(98, 132, 'load', 'svgtxt')}
</svg>`;

// slide 26: device by power rating (VA) and switching frequency (Hz), log–log
const POWER_FREQ_SVG = `<svg viewBox="0 0 440 270" role="img" aria-label="Power rating against switching frequency, both on log scales. Thyristors reach the highest power (up to about 100 MVA) at the lowest frequencies; GTOs cover about 100 kVA to 30 MVA at 100 Hz to 1 kHz; IGBTs about 100 VA to 3 MVA at 500 Hz to 30 kHz; MOSFETs the lower powers (up to about 100 kVA) at the highest frequencies, 10 kHz to 1 MHz.">
  <path class="ax" d="M60 230H425M60 230V15"/>
  <rect class="fa" fill-opacity="0.25" x="64" y="20" width="60" height="150"/><rect class="fc" fill-opacity="0.3" x="132" y="36" width="72" height="74"/>
  <rect class="fg" fill-opacity="0.25" x="182" y="66" width="128" height="134"/><rect class="fb" fill-opacity="0.25" x="276" y="110" width="144" height="118"/>
  ${txt(70, 100, 'thyristor', 'ca')}${txt(150, 76, 'GTO', 'cc')}${txt(222, 150, 'IGBT', 'cg')}${txt(330, 180, 'MOSFET', 'cb')}
  ${txt(64, 14, 'HVDC, traction', 'svgtxt')}${txt(212, 60, 'drives, UPS, welding', 'svgtxt')}${txt(300, 104, 'switch-mode supplies', 'svgtxt')}
  ${txt(48, 246, '10 Hz', 'svgtxt')}${txt(190, 246, '1 kHz', 'svgtxt')}${txt(330, 246, '100 kHz', 'svgtxt')}${txt(200, 264, 'switching frequency', 'svgtxt')}
  ${txt(4, 234, '10 VA', 'svgtxt')}${txt(4, 144, '10 kVA', 'svgtxt')}${txt(2, 54, '10 MVA', 'svgtxt')}
</svg>`;

const RECT = { Vm: 1, VF: 2, R: 3, v: 4, I: 5, n: 8 };

// ───────────────────────────── Lesson 7 ─────────────────────────────
const L_SWITCHES = {
  id: 'diode-transistor',
  title: 'Diode and transistor as switches; power rating and frequency',
  blocks: [
    // 0
    { type: 'figure', svg: DIODE_SVG, caption: 'A diode conducts from anode A to cathode K only: forward bias conducts, reverse bias blocks.' },
    // 1
    { type: 'widget', name: 'plot', config: {
      title: 'Diode current against voltage: ideal and practical',
      functions: [{ expr: '50*(x-VF).*(x>VF)', label: 'diode current $i$ (A)' }],
      params: { VF: { min: 0, max: 1, value: 0, step: 0.05, label: S`forward voltage $V_F$ (V)` } },
      xlim: [-2, 2], ylim: [-1, 10], xlabel: 'v (V)', ylabel: 'i (A)',
      readout: S`It starts to conduct at $v = {{VF}}$ V; below that (and in reverse) $i = 0$.`,
    } },
    // 2
    { type: 'figure', svg: RECT_SVG, caption: S`Half-wave rectifier (slide 22): the diode passes the positive half-cycles of $v_s$ to the load.` },
    // 3
    { type: 'widget', name: 'plot', config: {
      title: 'Half-wave rectifier: input and output',
      functions: [
        { expr: '5*sin(x)', label: S`input $v_s$ (V)`, dash: true },
        { expr: '(5*sin(x)-VF).*(5*sin(x)>VF)', label: 'output $v$ (V)' },
      ],
      params: { VF: { min: 0, max: 1.5, value: 0, step: 0.1, label: S`diode drop $V_F$ (V)` } },
      xlim: [0, 12.57], ylim: [-6, 6], xlabel: 'ωt (rad)', ylabel: 'v (V)',
      readout: S`Output peak: $5 - {{VF}} = {{5-VF}}$ V.`,
    } },
    // 4
    { type: 'derive', title: 'With numbers: a practical diode in the rectifier, at the peak', given: S`\T{Vm-0}{V_m} = 10\text{ V},\quad \T{VF-0}{V_F} = 0.7\text{ V},\quad \T{R-0}{R} = 10\ \Omega`, colors: RECT, steps: [
      { kind: 'start', label: 'KVL around the loop at the peak', from: S`\T{Vm-1}{V_m} = \T{VF-1}{V_F} + \T{v-1}{v_o}`, to: S`\T{Vm-1}{V_m} = \T{VF-1}{V_F} + \T{v-1}{v_o}`,
        why: S`At the peak the source gives $V_m$; the conducting diode takes its forward drop $V_F$ and the load gets the rest, the output $v_o$.` },
      { kind: 'both', label: S`Both sides $-V_F$`, to: S`\T{Vm-1}{V_m} - \T{VF-1}{V_F} = \T{v-1}{v_o}`, arrows: { 'VF-1': '− VF on both sides' },
        why: S`Subtracting $V_F$ from both sides removes it on the right; it appears on the left with a minus.` },
      { kind: 'result', label: 'Read it from right to left', to: S`\T{v-1}{v_o} = \T{Vm-1}{V_m} - \T{VF-1}{V_F}`, arrows: { 'v-1': 'swap sides' }, why: 'An equation reads the same both ways.' },
      { kind: 'sub', label: 'Put in the values', from: S`v_o = \T{Vm-x}{V_m} - \T{VF-x}{V_F}\qquad V_m = \T{Vm-1}{10},\ V_F = \T{VF-1}{0.7}`, to: S`v_o = \T{Vm-1}{10} - \T{VF-1}{0.7}`, arrows: { 'Vm-1': 'Vm', 'VF-1': 'VF' }, why: 'Each number keeps its colour.' },
      { kind: 'calc', label: S`$10 - 0.7$`, to: S`\T{v-1}{v_o} = 9.3\text{ V}`, why: 'The output peak is 0.7 V below the input peak.' },
      { kind: 'sub', label: S`Load current $I = v_o / R$`, from: S`I = \frac{\T{v-x}{v_o}}{\T{R-x}{R}}\qquad v_o = \T{v-1}{9.3},\ R = \T{R-1}{10}`, to: S`I = \frac{\T{v-1}{9.3}}{\T{R-1}{10}}`, arrows: { 'v-1': 'vo', 'R-1': 'R' }, why: "Ohm's law on the load." },
      { kind: 'calc', label: S`$9.3 \div 10$`, to: S`\T{I-1}{I} = 0.93\text{ A}`, why: 'The same current flows through the diode, which is in series.' },
      { kind: 'sub', label: S`Diode loss $P_D = V_F\,I$`, from: S`P_D = \T{VF-x}{V_F}\,\T{I-x}{I}\qquad V_F = \T{VF-1}{0.7},\ I = \T{I-1}{0.93}`, to: S`P_D = \T{VF-1}{0.7}\cdot\T{I-1}{0.93}`, arrows: { 'VF-1': 'VF', 'I-1': 'I' },
        why: S`Power is voltage times current; the diode's voltage is its forward drop.` },
      { kind: 'calc', label: S`$0.7\cdot 0.93$`, to: S`P_D = 0.651\text{ W}`, why: 'An ideal diode (zero drop) would lose nothing.' },
      { kind: 'check', label: 'KVL with the answers', from: S`V_F + I\,R`, to: S`0.7 + 0.93\cdot 10 = 0.7 + 9.3 = 10\text{ V} = V_m\ \checkmark`, why: 'The drops add back up to the source peak.' },
    ] },
    // 5
    { type: 'guided', title: 'Your turn: a rectifier with a 1 V diode', problem: S`A half-wave rectifier has an input peak $V_m = 24$ V, a diode with forward drop $V_F = 1$ V and a load $R = 4.6\ \Omega$. Find the output peak, the peak current and the diode loss at the peak.`, steps: [
      { prompt: S`Output peak $v_o = V_m - V_F$, in V.`, ask: { kind: 'numeric', answer: '23', tol: 0.01, label: 'v_o =' }, hint: S`KVL: $V_m = V_F + v_o$, so subtract $V_F$ from both sides.`, reveal: S`$v_o = 24 - 1 = 23$ V.` },
      { prompt: S`Peak current $I = v_o / R$, in A.`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: 'I =' }, hint: S`$23 / 4.6$.`, reveal: S`$I = 5$ A.` },
      { prompt: S`Diode loss $P_D = V_F\,I$, in W.`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: 'P_D =' }, hint: S`$1\cdot 5$.`, reveal: S`$P_D = 5$ W.` },
    ], finale: S`Check: $1 + 5\cdot 4.6 = 1 + 23 = 24$ V ✓.` },
    // 6
    { type: 'figure', svg: MOSFET_SWITCH_SVG, caption: 'MOSFET: gate G, drain D, source S. In converter diagrams it is often drawn as a plain switch that the gate opens and closes.' },
    // 7
    { type: 'quiz', question: 'An enhancement-mode N-channel MOSFET conducts when', choices: ['Base current is injected', S`$V_{GS} > V_{th}$`, S`$V_{GS} = 0$`, 'The drain is reverse biased'], answer: 1,
      explain: 'A gate–source voltage above the threshold turns it on; with no gate voltage it is off.' },
    // 8
    { type: 'figure', svg: INVERTER_SVG, caption: S`Half-wave inverter (slide 25): S1 on connects the load to $+V_{dc}$, S2 on to $-V_{dc}$.` },
    // 9
    { type: 'widget', name: 'plot', config: {
      title: 'Half-wave inverter output',
      functions: [{ expr: 'Vdc*(sin(x)>=0) - Vdc*(sin(x)<0)', label: S`$v_{ac}$ (V)` }],
      params: { Vdc: { min: 50, max: 300, value: 100, step: 10, label: S`$V_{dc}$ (V)` } },
      xlim: [0, 12.57], ylim: [-320, 320], xlabel: 'ωt (rad)', ylabel: 'vac (V)',
      readout: S`S1 on, S2 off: $v_{ac} = +{{Vdc}}$ V. S1 off, S2 on: $v_{ac} = -{{Vdc}}$ V.`,
    } },
    // 10
    { type: 'quiz', question: S`In the half-wave inverter with two sources of $V_{dc} = 150$ V, S1 is off and S2 is on. The load voltage is`, choices: [S`$+150$ V`, S`$-150$ V`, S`$+300$ V`, S`$0$ V`], answer: 1,
      explain: S`S2 connects the load to the lower source, so $v_{ac} = -V_{dc} = -150$ V.` },
    // 11
    { type: 'figure', svg: POWER_FREQ_SVG, caption: 'Slide 26: which switch for which power and frequency.' },
    // 12
    { type: 'quiz', question: 'Which device covers the highest switching frequency (at lower power), e.g. switch-mode supplies at 100 kHz and up?', choices: ['Thyristor', 'GTO', 'IGBT', 'MOSFET'], answer: 3,
      explain: 'Thyristors and GTOs: highest power at low frequency. IGBTs: the middle. MOSFETs: the highest frequency at lower power.' },
    // 13
    { type: 'text', html: S`<p><b>Diode:</b> anode A, cathode K; conducts A → K only. Forward bias $V_A > V_K$: on (ideal: zero drop; practical: about 0.7 V for silicon before it conducts). Reverse bias: off (ideal: zero current; practical: a small leakage, and breakdown at a large reverse voltage). <b>Transistor (MOSFET):</b> gate G, drain D, source S; $V_{GS} > V_{th}$: on, current D → S; $V_{GS} = 0$: off. Its command is independent of the circuit voltages: an active switch. <b>Half-wave inverter:</b> never turn S1 and S2 on together, that shorts the supply.</p>` },
  ],
  lecture: [
    { say: 'Converters work by switching: turning current paths on and off, very fast. The two switches you meet everywhere are the diode, which switches by itself, and the transistor, which switches on command.',
      show: { type: 'board', title: 'Switches', html: 'diode: passive · transistor: active' } },
    { say: 'Here is the diode. It has two terminals, the anode A and the cathode K, and current flows only from anode to cathode. Forward bias, the anode voltage V A above the cathode voltage V K: it conducts. Reverse bias: it blocks.', clear: true, show: 0 },
    { say: 'Here is the diode current i against its voltage v. An ideal diode conducts as soon as the voltage goes positive, with zero drop.', show: 1 },
    { say: 'A real silicon diode needs about 0.7 volts, the forward voltage V F, before it conducts. Watch the curve move over.', set: { VF: 0.7 } },
    { say: 'The slide example: the half-wave rectifier. An AC source v s, a diode D in series, and a load resistor R with the output voltage v across it.', clear: true, show: 2 },
    { say: 'The diode passes the positive half-cycles of the input and blocks the negative ones. AC in, a pulsing DC out.', show: 3 },
    { say: 'Give the diode a forward drop V F of 1 volt, and every output peak comes out 1 volt lower than the input.', set: { VF: 1 } },
    { say: 'With numbers: an input peak V m of 10 volts, a diode drop V F of 0.7 volts, and a load R of 10 ohms. At the peak, K V L says the source peak V m is equal to the diode drop V F plus the output v o.', clear: true, show: 4, step: 0 },
    { say: 'Subtract the diode drop V F from both sides.', step: 1,
      moves: { 'VF-1': 'The diode drop V F leaves the right side and arrives on the left with a minus.' } },
    { say: 'Read it from right to left: the output v o is equal to the source peak V m minus the diode drop V F.', step: 2,
      moves: { 'v-1': 'The output v o swaps over to the left side.' } },
    { say: 'Put in the 10 volts and the 0.7 volts.', step: 3,
      moves: { 'Vm-1': '10 volts takes the place of the source peak V m.', 'VF-1': '0.7 volts takes the place of the diode drop V F.' } },
    { say: '10 minus 0.7: the output peak v o is 9.3 volts.', step: 4 },
    { say: "Ohm's law on the load: the current I is equal to the output v o divided by the resistance R.", step: 5,
      moves: { 'v-1': 'The 9.3 volts goes on top.', 'R-1': 'The 10 ohms goes underneath.' } },
    { say: '9.3 divided by 10: the current I is 0.93 amps, through the load and the diode alike.', step: 6 },
    { say: 'The diode loss P D is equal to the diode drop V F times the current I.', step: 7,
      moves: { 'VF-1': '0.7 volts takes the place of the diode drop V F.', 'I-1': '0.93 amps takes the place of the current I.' } },
    { say: '0.7 times 0.93: the diode loses 0.651 watts at the peak. An ideal diode would lose nothing.', step: 8 },
    { say: 'Check with K V L: 0.7 plus 0.93 times 10 is 0.7 plus 9.3, the 10 volts of the source peak.', step: 9 },
    { say: 'Your turn: a rectifier with a 1 volt diode.', clear: true, show: 5 },
    { say: 'Well done: 23 volts out, 5 amps, and 5 watts lost in the diode.' },
    { say: 'Now the transistor, here a MOSFET, with three terminals: gate G, drain D and source S. Converter diagrams often draw it as a plain switch.', clear: true, show: 6 },
    { say: 'The switching signal is applied between gate and source. When the gate-source voltage V G S is above the threshold voltage V t h, it turns on and conducts from drain to source. At zero gate-source voltage it is off. That command does not depend on the circuit: an active switch.',
      show: { type: 'board', tex: S`V_{GS} > V_{th}:\ \text{on},\qquad V_{GS} = 0:\ \text{off}` } },
    { say: 'Quick check.', show: 7 },
    { say: 'Right: the gate-source voltage V G S above the threshold V t h turns it on.' },
    { say: 'The slide example: a half-wave inverter. Two sources V d c in series, two switches S 1 and S 2 in series, and the load between the two midpoints.', clear: true, show: 8 },
    { say: 'With S 1 on, the load sees plus V d c; with S 2 on, minus V d c. Alternate them, and the output v a c is a square wave: DC has become AC.', show: 9 },
    { say: 'Raise the source voltage V d c to 300 volts, and the square wave grows with it.', set: { Vdc: 300 } },
    { say: 'One rule you must never break: never turn both switches on at once. That shorts the supply.',
      write: { html: 'never S1 and S2 on together' } },
    { say: 'Quick check on the output.', show: 10 },
    { say: 'Right: S 2 connects the load to the lower source, minus V d c.' },
    { say: 'Which switch for which job? Thyristors and GTOs handle the highest power at low frequency, in HVDC links and traction. IGBTs cover the middle, drives, UPS units and welders. MOSFETs switch fastest, at lower power, in switch-mode supplies at 100 kilohertz and up.', clear: true, show: 11 },
    { say: 'Quick check.', show: 12 },
    { say: 'MOSFET: the fastest switch, where the power is lower and the frequency high.' },
    { say: 'To sum up: a diode switches by itself, on when the anode voltage V A is above the cathode voltage V K. A transistor switches on command, on when the gate-source voltage V G S is above the threshold V t h.', clear: true,
      show: { type: 'board', title: 'Switches', tex: S`\text{diode: } V_A > V_K\qquad \text{MOSFET: } V_{GS} > V_{th}`, html: 'rectifier: AC → DC · inverter: DC → AC' } },
  ],
};

export default {
  id: 'pe-l2-components',
  number: 2,
  part: 'pe-basics',
  title: 'Lecture 2: laws and circuit components',
  summary: "Lecture 2 slides 3–26 and Exercise 1 Q2: current, voltage and power; Ohm, Faraday, Lenz, Ampère and Kirchhoff; the resistor (power, series, parallel, the divider), the capacitor and inductor (how their fields form, i = C dv/dt, v = L di/dt, stored energy), the diode, the transistor as a switch, and which switch suits which power and frequency.",
  intro: S`<p>Lecture 2, first part: the quantities and laws every converter obeys, and the components converters are built from. Exercise 1 question 2 asks how a capacitor and an inductor build their fields and what Ampère's and Faraday's laws say: both are drawn and animated in the capacitor, inductor and laws lessons.</p>`,
  lessons: [L_QUANTITIES, L_LAWS, L_RESISTORS, L_DIVIDER, L_CAPACITOR, L_INDUCTOR, L_SWITCHES],
  matlab: [],
  assignments: [
    {
      id: 'a1-quantities',
      title: 'Problem 1 — Charge, current, power and resistance',
      difficulty: 'core',
      examples: ['quantities'],
      statement: S`<p>A steady current carries $\Delta q = 0.8$ C through a resistor in $\Delta t = 0.2$ s. The resistor is connected to $V = 24$ V.</p>`,
      parts: [
        { label: '(a)', prompt: S`Current $I$ in A.`, kind: 'numeric', answer: '4', tol: 0.01,
          hints: [S`Current is the rate of charge flow.`, S`For a steady flow $I = \Delta q / \Delta t$.`, S`$0.8 / 0.2$.`],
          walkthrough: [{ do: S`$I = \dfrac{\Delta q}{\Delta t}$`, why: S`A steady flow: $\frac{dq}{dt}$ is the charge passed over the time.` }, { do: S`$I = \dfrac{0.8\text{ C}}{0.2\text{ s}}$`, why: 'Put in the values.' }, { do: S`$I = 4$ A`, why: 'A coulomb per second is an ampere.' }] },
        { label: '(b)', prompt: S`Power $P$ in W.`, kind: 'numeric', answer: '96', tol: 0.01,
          hints: [S`Power is voltage times current.`, S`$P = V I = 24\cdot 4$.`],
          walkthrough: [{ do: S`$P = V\,I$`, why: 'Definition of electrical power.' }, { do: S`$P = 24\cdot 4$`, why: 'Put in the voltage and the current from (a).' }, { do: S`$P = 96$ W`, why: 'Volt times ampere is watt.' }] },
        { label: '(c)', prompt: S`Resistance $R$ in Ω.`, kind: 'numeric', answer: '6', tol: 0.01,
          hints: [S`Ohm's law, $V = I R$.`, S`Divide both sides by $I$: $R = V / I$.`, S`$24 / 4$.`],
          walkthrough: [{ do: S`$V = I\,R$`, why: "Ohm's law." }, { do: S`$R = \dfrac{V}{I}$`, why: S`Both sides divided by $I$.` }, { do: S`$R = \dfrac{24}{4} = 6\ \Omega$`, why: 'Put in the values.' }] },
      ],
    },
    {
      id: 'a2-resistor-networks',
      title: 'Problem 2 — Series, parallel and a loaded divider',
      difficulty: 'core',
      examples: ['resistors', 'divider'],
      statement: S`<p>(i) $R_1 = 8\ \Omega$ and $R_2 = 12\ \Omega$ in series are connected to $10$ V. (ii) $20\ \Omega$ and $30\ \Omega$ are connected in parallel. (iii) A divider has $V_{in} = 48$ V, $R_1 = 10\ \Omega$, $R_2 = 2\ \Omega$.</p>`,
      blocks: [{ type: 'figure', svg: dividerSvg(true), caption: 'The divider of (iii); in (e) the load RL is connected.' }],
      parts: [
        { label: '(a)', prompt: S`(i) Current $I$ in A.`, kind: 'numeric', answer: '0.5', tol: 0.01,
          hints: [S`Series resistances add.`, S`$R_s = 8 + 12 = 20\ \Omega$, then $I = V / R_s$.`],
          walkthrough: [{ do: S`$R_s = R_1 + R_2 = 8 + 12 = 20\ \Omega$`, why: 'Series: one path, the resistances add.' }, { do: S`$I = \dfrac{V}{R_s} = \dfrac{10}{20}$`, why: "Ohm's law on the whole string." }, { do: S`$I = 0.5$ A`, why: 'Arithmetic.' }] },
        { label: '(b)', prompt: S`(i) Power in $R_2$ in W.`, kind: 'numeric', answer: '3', tol: 0.01,
          hints: [S`$P = I^2 R$ for the resistor.`, S`$0.5^2\cdot 12$.`],
          walkthrough: [{ do: S`$P_2 = I^2 R_2$`, why: 'Resistor power with the series current.' }, { do: S`$P_2 = 0.5^2\cdot 12 = 0.25\cdot 12$`, why: 'Put in the values.' }, { do: S`$P_2 = 3$ W`, why: 'Arithmetic.' }] },
        { label: '(c)', prompt: S`(ii) $R_p$ in Ω.`, kind: 'numeric', answer: '12', tol: 0.01,
          hints: [S`Product over sum.`, S`$\frac{20\cdot 30}{20 + 30}$.`],
          walkthrough: [{ do: S`$R_p = \dfrac{R_1 R_2}{R_1 + R_2}$`, why: 'Two resistors in parallel.' }, { do: S`$R_p = \dfrac{20\cdot 30}{50} = \dfrac{600}{50}$`, why: 'Put in the values.' }, { do: S`$R_p = 12\ \Omega$`, why: 'Below the smaller resistor, as it must be.' }] },
        { label: '(d)', prompt: S`(iii) Unloaded output $V_{out}$ in V.`, kind: 'numeric', answer: '8', tol: 0.01,
          hints: [S`$V_{out} = \frac{R_2}{R_1 + R_2}V_{in}$.`, S`$\frac{2}{12}\cdot 48$.`],
          walkthrough: [{ do: S`$V_{out} = \dfrac{R_2}{R_1 + R_2}\,V_{in}$`, why: 'The divider formula.' }, { do: S`$V_{out} = \dfrac{2}{12}\cdot 48$`, why: 'Put in the values.' }, { do: S`$V_{out} = 8$ V`, why: S`$48/6 = 8$.` }] },
        { label: '(e)', prompt: S`(iii) Output with a load $R_L = 2\ \Omega$ across $R_2$, in V.`, kind: 'numeric', answer: '48/11', tol: 0.01,
          hints: [S`First combine $R_2$ and $R_L$ in parallel.`, S`$R_p = \frac{2\cdot 2}{4} = 1\ \Omega$, then divide again with $R_p$ in place of $R_2$.`, S`$\frac{1}{10 + 1}\cdot 48$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We combine the load with $R_2$, then use the divider formula with the pair in place of $R_2$.</p>` },
            { type: 'derive', colors: DIV, steps: [
              { kind: 'sub', label: S`$R_2 \parallel R_L$`, from: S`R_p = \frac{\T{Rb-x}{R_2}\,\T{RL-x}{R_L}}{\T{Rb-y}{R_2} + \T{RL-y}{R_L}}\qquad R_2 = \T{Rb-1}{2},\ R_L = \T{RL-1}{2}`, to: S`R_p = \frac{\T{Rb-1}{2}\cdot\T{RL-1}{2}}{\T{Rb-2}{2} + \T{RL-2}{2}} = 1\ \Omega`, map: { 'Rb-1': ['Rb-1', 'Rb-2'], 'RL-1': ['RL-1', 'RL-2'] }, arrows: { 'Rb-1': '', 'RL-1': '' }, why: 'Product over sum: 4/4.' },
              { kind: 'sub', label: 'Divider with the pair', from: S`V_{out} = \frac{\T{p-x}{R_p}}{R_1 + \T{p-y}{R_p}}\,V_{in}\qquad R_p = \T{p-1}{1}`, to: S`V_{out} = \frac{\T{p-1}{1}}{10 + \T{p-2}{1}}\cdot 48`, map: { 'p-1': ['p-1', 'p-2'] }, arrows: { 'p-1': '' }, why: S`$R_1 = 10\ \Omega$, $V_{in} = 48$ V.` },
              { kind: 'result', label: S`$48/11$`, to: S`V_{out} = 4.36\text{ V}`, why: 'The load pulled the output down from 8 V.' },
            ] },
          ] },
      ],
    },
    {
      id: 'a3-c-and-l',
      title: 'Problem 3 — Capacitor and inductor laws and stored energy',
      difficulty: 'core',
      examples: ['capacitor', 'inductor'],
      statement: S`<p>(i) A $C = 50\ \mu$F capacitor's voltage rises steadily by $20$ V in $4$ ms, up to $40$ V. (ii) An $L = 10$ mH inductor's current rises steadily from $0$ to $6$ A in $3$ ms.</p>`,
      parts: [
        { label: '(a)', prompt: S`(i) Capacitor current while the voltage rises, in A.`, kind: 'numeric', answer: '0.25', tol: 0.01,
          hints: [S`$i = C\,\frac{dv}{dt}$.`, S`$\frac{dv}{dt} = 20 / 0.004 = 5000$ V/s.`, S`$50\cdot 10^{-6}\cdot 5000$.`],
          walkthrough: [{ do: S`$\dfrac{dv}{dt} = \dfrac{20\text{ V}}{0.004\text{ s}} = 5000$ V/s`, why: 'A steady ramp: change over time.' }, { do: S`$i = C\,\dfrac{dv}{dt} = 50\cdot 10^{-6}\cdot 5000$`, why: 'The capacitor law.' }, { do: S`$i = 0.25$ A`, why: S`$5\cdot 10^{-5}\cdot 5\cdot 10^{3} = 0.25$.` }] },
        { label: '(b)', prompt: S`(i) Energy stored at $40$ V, in J.`, kind: 'numeric', answer: '0.04', tol: 0.01,
          hints: [S`$W = \tfrac12 C V^2$.`, S`$\tfrac12\cdot 50\cdot 10^{-6}\cdot 1600$.`],
          walkthrough: [{ do: S`$W = \tfrac12\,C\,V^2$`, why: 'Stored capacitor energy.' }, { do: S`$W = \tfrac12\cdot 50\cdot 10^{-6}\cdot 40^2 = 25\cdot 10^{-6}\cdot 1600$`, why: 'Put in the values.' }, { do: S`$W = 0.04$ J $= 40$ mJ`, why: 'Arithmetic.' }] },
        { label: '(c)', prompt: S`(ii) Inductor voltage while the current rises, in V.`, kind: 'numeric', answer: '20', tol: 0.01,
          hints: [S`$v = L\,\frac{di}{dt}$.`, S`$\frac{di}{dt} = 6 / 0.003 = 2000$ A/s.`, S`$0.01\cdot 2000$.`],
          walkthrough: [{ do: S`$\dfrac{di}{dt} = \dfrac{6\text{ A}}{0.003\text{ s}} = 2000$ A/s`, why: 'A steady ramp.' }, { do: S`$v = L\,\dfrac{di}{dt} = 0.01\cdot 2000$`, why: 'The inductor law.' }, { do: S`$v = 20$ V`, why: 'Arithmetic.' }] },
        { label: '(d)', prompt: S`(ii) Energy stored at $6$ A, in J.`, kind: 'numeric', answer: '0.18', tol: 0.01,
          hints: [S`$W = \tfrac12 L I^2$.`, S`$\tfrac12\cdot 0.01\cdot 36$.`],
          walkthrough: [{ do: S`$W = \tfrac12\,L\,I^2$`, why: 'Stored inductor energy.' }, { do: S`$W = \tfrac12\cdot 0.01\cdot 6^2 = 0.005\cdot 36$`, why: 'Put in the values.' }, { do: S`$W = 0.18$ J`, why: 'Arithmetic.' }] },
        { label: '(e)', prompt: 'In DC steady state the capacitor and the inductor behave as', kind: 'choice', choices: ['capacitor: short circuit; inductor: open circuit', 'capacitor: open circuit; inductor: short circuit', 'both open circuits', 'both short circuits'], answer: 1,
          hints: ['A steady voltage has zero slope; a steady current has zero slope.', S`$i = C\,dv/dt = 0$ for the capacitor; $v = L\,di/dt = 0$ for the inductor.`] },
      ],
    },
    {
      id: 'a4-fields',
      title: 'Problem 4 — How the fields form (Exercise 1 Q2 type)',
      difficulty: 'core',
      examples: ['capacitor', 'inductor', 'laws-fields'],
      statement: S`<p>A $9$ V battery is connected to an empty capacitor; a $200$-turn coil carries $2$ A; a long straight wire carries $20$ A; and a $400$-turn coil links a flux that rises steadily from $0.5$ mWb to $2.5$ mWb in $4$ ms.</p>`,
      parts: [
        { label: '(a)', prompt: 'After the battery is connected, the electric field in the capacitor', kind: 'choice', choices: ['points from the plate connected to the battery minus to the plate connected to plus', 'points from the plate connected to the battery plus (now +Q) to the other plate (−Q)', 'is zero because the dielectric is an insulator', 'circles the plates'], answer: 1,
          hints: ['The battery pulls electrons off one plate and pushes them onto the other.', 'The plate that loses electrons is positive; the field points from + to −.'] },
        { label: '(b)', prompt: 'The battery is replaced by an 18 V one. The charge on the plates and the field between them', kind: 'choice', choices: ['stay the same', 'both double', 'both halve', 'the charge doubles, the field stays the same'], answer: 1,
          hints: [S`$q = C V$ and $E = V/d$.`, S`Both are proportional to $V$, and $V$ doubled.`] },
        { label: '(c)', prompt: 'The coil is rewound with 400 turns on the same length, same current. The field inside it', kind: 'choice', choices: ['doubles: the fields of all the turns add up', 'halves', 'stays the same', 'reverses'], answer: 0,
          hints: ["Ampère: every turn's current makes its own field.", S`Inside the coil the fields add: $B = \mu_0 N I / l$ grows with $N$.`] },
        { label: '(d)', prompt: S`Field strength $H$ at $8$ cm from the wire, in A/m.`, kind: 'numeric', answer: '20/(2*pi*0.08)', tol: 0.01,
          hints: [S`Ampère around a circle: $H\cdot 2\pi r = I$.`, S`$H = \frac{I}{2\pi r}$ with $r = 0.08$ m.`, S`$\frac{20}{0.5027}$.`],
          walkthrough: [{ do: S`$H\cdot 2\pi r = I$`, why: "Ampère's law on a circle around the wire." }, { do: S`$H = \dfrac{I}{2\pi r} = \dfrac{20}{2\pi\cdot 0.08}$`, why: S`Both sides divided by $2\pi r$; 8 cm = 0.08 m.` }, { do: S`$H = \dfrac{20}{0.5027} = 39.79$ A/m`, why: 'Arithmetic.' }] },
        { label: '(e)', prompt: S`Induced EMF $e$ of the $400$-turn coil, in V (with sign).`, kind: 'numeric', answer: '-200', tol: 0.01,
          hints: [S`$e = -N\,\frac{\Delta\Phi}{\Delta t}$ for a steady change.`, S`$\Delta\Phi = 2\text{ mWb} = 0.002$ Wb, $\Delta t = 0.004$ s.`, S`$-400\cdot 0.5$.`],
          walkthrough: [{ do: S`$\Delta\Phi = 2.5 - 0.5 = 2\text{ mWb} = 0.002$ Wb`, why: 'End minus start.' }, { do: S`$\dfrac{\Delta\Phi}{\Delta t} = \dfrac{0.002}{0.004} = 0.5$ Wb/s`, why: 'A steady rate of change.' }, { do: S`$e = -400\cdot 0.5 = -200$ V`, why: "Faraday's law; the minus sign (Lenz) says it opposes the rising flux." }] },
        { label: '(f)', kind: 'writeup', prompt: S`Explain, with a sketch for each: (1) how the electric field forms in the capacitor when the battery is connected; (2) how the magnetic field forms in the coil; (3) Ampère's law; (4) Faraday's law.` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 4 (f): how the fields form' },
        { type: 'text', content: '**(1) Capacitor.** The battery pulls electrons off the plate connected to its plus terminal and pushes them onto the other plate. The plates are left with $+Q$ and $-Q$, and their charges set up an electric field across the gap, pointing from $+$ to $-$. The dipoles in the dielectric turn and line up with the field (minus ends towards the plus plate); that alignment stores the energy. Charge and field grow with the voltage:' },
        { type: 'equation', content: S`q = C\,V,\qquad E = \frac{V}{d}` },
        { type: 'text', content: '**(2) Inductor.** Any current makes a magnetic field that circles the wire (Ampère). Winding the wire into stacked loops makes the fields of all the turns point the same way inside the coil, so they add up; a magnetic core strengthens the field further. The flux is proportional to the current:' },
        { type: 'equation', content: S`\varphi_B = L\,i` },
        { type: 'text', content: "**(3) Ampère's law.** A circulating magnetic field is produced by a current through the loop, and also by a changing electric field (the displacement current, e.g. inside a charging capacitor):" },
        { type: 'equation', content: S`\oint H\,dl = I,\qquad \nabla\times H = J + \frac{\partial D}{\partial t}` },
        { type: 'text', content: "**(4) Faraday's law.** A changing magnetic flux through a coil induces an EMF in it, proportional to the number of turns and to the rate of change of the flux; by Lenz the EMF opposes the change. In field form a changing magnetic field makes a circulating electric field:" },
        { type: 'equation', content: S`e = -N\,\frac{d\Phi}{dt},\qquad \nabla\times E = -\frac{\partial B}{\partial t}` },
      ],
    },
    {
      id: 'a5-diode-switch',
      title: 'Problem 5 — Rectifier diode, inverter and device choice',
      difficulty: 'core',
      examples: ['diode-transistor'],
      statement: S`<p>(i) A half-wave rectifier has an input peak $V_m = 15$ V, a diode with forward drop $V_F = 0.8$ V and a load $R = 7.1\ \Omega$. (ii) A half-wave inverter is fed by two sources of $V_{dc} = 150$ V. (iii) A drive needs about $50$ kVA switched at $10$ kHz.</p>`,
      parts: [
        { label: '(a)', prompt: S`(i) Output peak $v_o$ in V.`, kind: 'numeric', answer: '14.2', tol: 0.01,
          hints: [S`KVL at the peak: $V_m = V_F + v_o$.`, S`Subtract $V_F$ from both sides: $v_o = V_m - V_F$.`, S`$15 - 0.8$.`],
          walkthrough: [{ do: S`$V_m = V_F + v_o$`, why: 'KVL around the loop at the peak.' }, { do: S`$v_o = V_m - V_F$`, why: S`Both sides $-V_F$, read right to left.` }, { do: S`$v_o = 15 - 0.8 = 14.2$ V`, why: 'Put in the values.' }] },
        { label: '(b)', prompt: S`(i) Peak current $I$ in A.`, kind: 'numeric', answer: '2', tol: 0.01,
          hints: [S`Ohm on the load.`, S`$I = v_o / R = 14.2 / 7.1$.`],
          walkthrough: [{ do: S`$I = \dfrac{v_o}{R}$`, why: "Ohm's law on the load." }, { do: S`$I = \dfrac{14.2}{7.1}$`, why: 'Put in the values.' }, { do: S`$I = 2$ A`, why: 'The same current flows through the diode.' }] },
        { label: '(c)', prompt: S`(i) Diode loss at the peak, in W.`, kind: 'numeric', answer: '1.6', tol: 0.01,
          hints: [S`$P_D = V_F\,I$.`, S`$0.8\cdot 2$.`],
          walkthrough: [{ do: S`$P_D = V_F\,I$`, why: "Power is voltage times current; the diode's voltage is its drop." }, { do: S`$P_D = 0.8\cdot 2$`, why: 'Put in the values.' }, { do: S`$P_D = 1.6$ W`, why: S`Check: $0.8 + 2\cdot 7.1 = 15$ V ✓.` }] },
        { label: '(d)', prompt: S`(ii) Load voltage with S1 on and S2 off, in V.`, kind: 'numeric', answer: '150', tol: 0.01,
          hints: ['S1 connects the load to the upper source.', S`$v_{ac} = +V_{dc}$.`],
          walkthrough: [{ do: 'S1 on, S2 off: the load is between the source midpoint and the top rail', why: 'Trace the closed switch.' }, { do: S`$v_{ac} = +V_{dc}$`, why: 'The load sees the upper source.' }, { do: S`$v_{ac} = +150$ V`, why: S`With S2 on instead it would be $-150$ V.` }] },
        { label: '(e)', prompt: '(iii) The best-suited switch is', kind: 'choice', choices: ['Thyristor', 'GTO', 'IGBT', 'MOSFET'], answer: 2,
          hints: ['Look at the middle of the power–frequency chart.', 'Tens of kVA at around 10 kHz is the IGBT region (drives, UPS, welding).'] },
      ],
    },
  ],
};
