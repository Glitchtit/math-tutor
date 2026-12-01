// Power Electronics (EE.PEE.210) — Lecture 5: AC-DC converters (rectifiers), with Exercise 4.
// Numbers computed in the scratchpad (pe-l5-numbers.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Vertical parts are 60 px tall.
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/>`;
// AC source: a circle with a sine squiggle
const acsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><path class="sch" d="M${cx - 10} ${cy}c3 -10 7 -10 10 0s7 10 10 0"/>`;
// diode pointing up (anode below, cathode above), body centred at (x, y), 14 px tall
const diodeUp = (x, y, cls = 'sch') => `<path class="${cls}" d="M${x - 9} ${y + 7}H${x + 9}L${x} ${y - 7}ZM${x - 9} ${y - 7}H${x + 9}"/>`;
// diode pointing right (anode left, cathode right), body centred at (x, y)
const diodeRight = (x, y) => `<path class="sch" d="M${x - 7} ${y - 9}V${y + 9}L${x + 7} ${y}ZM${x + 7} ${y - 9}V${y + 9}"/>`;
// thyristor pointing right: a diode with a gate lead from the cathode side
const scrRight = (x, y) => `${diodeRight(x, y)}<path class="sch" d="M${x + 7} ${y + 4}l10 12"/>`;
// a closed-loop current arrow (head at the end of the segment)
const arrowDown = (x, y, cls = 'a') => `<path class="s${cls}" style="stroke-width:2;fill:none" d="M${x} ${y}v22"/><polygon class="f${cls}" points="${x - 5},${y + 20} ${x},${y + 30} ${x + 5},${y + 20}"/>`;
const arrowRight = (x, y, cls = 'a') => `<path class="s${cls}" style="stroke-width:2;fill:none" d="M${x} ${y}h22"/><polygon class="f${cls}" points="${x + 20},${y - 5} ${x + 30},${y} ${x + 20},${y + 5}"/>`;

// ───────────── figures ─────────────

const BLOCK_SVG = `<svg viewBox="0 0 440 120" role="img" aria-label="Block diagram of rectification: AC power enters a rectifier box, DC power leaves it.">
  ${acsrc(50, 60)}<path class="sch" d="M50 42V25H150M50 78V95H150M290 25H360V40M290 95H360V80"/>
  <rect class="sch" x="150" y="15" width="140" height="90" rx="6"/>${txt(186, 66, 'rectifier')}
  <path class="sch" d="M346 40h28M352 48h16M346 72h28M352 80h16"/>${txt(380, 50, '+')}${txt(380, 84, '−')}
  ${txt(10, 115, 'AC power', 'sch-m')}${txt(338, 115, 'DC power', 'sch-m')}${txt(170, 40, 'rectification', 'sch-m')}
</svg>`;

const SWITCH_SVG = `<svg viewBox="0 0 440 150" role="img" aria-label="Three switching elements: a diode (two terminals, conducts whenever forward biased), an SCR or thyristor (a diode with a gate, turned on by a gate pulse), and a MOSFET (turned on and off by its gate voltage).">
  <path class="sch" d="M70 20V48M70 62V100"/>${diodeUp(70, 55)}${txt(40, 125, 'diode')}${txt(18, 142, 'no control', 'sch-m')}
  <path class="sch" d="M220 20V48M220 62V100M224 51l14 -12"/>${diodeUp(220, 55)}${txt(242, 40, 'g', 'sch-m')}${txt(198, 125, 'SCR')}${txt(170, 142, 'turn-on by gate', 'sch-m')}
  <path class="sch" d="M370 20V40H384M370 100V80H384M384 36V44M384 56V64M384 76V84M392 40V80M392 60H410"/>${txt(412, 64, 'g', 'sch-m')}${txt(338, 125, 'MOSFET')}${txt(318, 142, 'on and off by gate', 'sch-m')}
</svg>`;

const HALF_SVG = `<svg viewBox="0 0 380 200" role="img" aria-label="Half-wave diode rectifier: AC source v_s, a diode D in series, and a load resistor R; the load voltage v_o is across R and the current i flows clockwise.">
  ${acsrc(60, 110)}<path class="sch" d="M60 92V40H158M172 40H300V70M300 130V180H60V128"/>${diodeRight(165, 40)}<path class="sch" d="${resV(300, 70)}"/>
  ${txt(158, 24, 'D')}${txt(318, 105, 'R')}${txt(12, 115, 'vs')}${txt(262, 105, 'vo')}${txt(280, 84, '+')}${txt(280, 132, '−')}
  ${arrowRight(205, 54)}${txt(214, 76, 'i', 'ca')}
</svg>`;

const SCR_HALF_SVG = `<svg viewBox="0 0 380 200" role="img" aria-label="Single-phase half-wave thyristor rectifier: AC source v_s, an SCR with gate current i_g in series, and a load resistor R with the output voltage v_o across it.">
  ${acsrc(60, 110)}<path class="sch" d="M60 92V40H158M172 40H300V70M300 130V180H60V128"/>${scrRight(165, 40)}<path class="sch" d="${resV(300, 70)}"/>
  ${txt(150, 24, 'SCR')}${txt(186, 66, 'ig')}${txt(318, 105, 'R')}${txt(12, 115, 'vs')}${txt(262, 105, 'vo')}${txt(280, 84, '+')}${txt(280, 132, '−')}
</svg>`;

// Exercise 4, Fig. 1: the single-phase full-bridge diode rectifier. mode 0: diodes drawn; 1: state 1 (D1, D4 shorted,
// D2, D3 open); 2: state 2 (D2, D3 shorted, D1, D4 open).
const DIODES = { D1: [160, 75], D2: [260, 95], D3: [160, 190], D4: [260, 190] };
function bridgeSvg(mode, aria, { cap = false } = {}) {
  const on = mode === 1 ? ['D1', 'D4'] : mode === 2 ? ['D2', 'D3'] : [];
  const dev = Object.entries(DIODES).map(([n, [x, y]]) => (mode === 0 ? diodeUp(x, y)
    : on.includes(n) ? `<path class="sch" d="M${x} ${y - 7}V${y + 7}"/>`
      : `<circle class="sch" cx="${x}" cy="${y - 7}" r="3"/><circle class="sch" cx="${x}" cy="${y + 7}" r="3"/>`)).join('');
  const hot = mode === 1 ? '<path class="hot" d="M60 122V110H160V40H380V220H260V150H170a10 10 0 0 0 -20 0H120V180H60V158"/>'
    : mode === 2 ? '<path class="hot2" d="M60 158V180H120V150H150a10 10 0 0 1 20 0H260V40H380V220H160V110H60V122"/>' : '';
  const c = cap ? `<path class="sch" d="M330 40V125M316 125h28M316 135h28M330 135V220"/>${dot(330, 40)}${dot(330, 220)}${txt(300, 134, 'C')}` : '';
  return `<svg viewBox="0 0 440 250" role="img" aria-label="${aria}">
  <path class="sch" d="M60 122V110H160M60 158V180H120V150H150a10 10 0 0 1 20 0H260M160 40H380V100M380 160V220H160M160 40V68M160 82V110M160 110V183M160 197V220M260 40V88M260 102V150M260 150V183M260 197V220"/>
  <path class="sch" d="${resV(380, 100)}"/>${acsrc(60, 140)}${dev}${c}${hot}
  ${dot(160, 110)}${dot(260, 150)}${dot(260, 40)}${dot(260, 220)}
  ${txt(172, 80, 'D1')}${txt(272, 100, 'D2')}${txt(172, 196, 'D3')}${txt(272, 196, 'D4')}
  ${txt(168, 126, 'A')}${txt(268, 166, 'B')}${txt(255, 30, 'P')}${txt(255, 242, 'N')}
  ${txt(396, 136, 'R')}${txt(356, 136, 'v')}${txt(360, 104, '+')}${txt(360, 172, '−')}${txt(10, 145, 'vs')}${txt(38, 118, '+')}${txt(38, 172, '−')}
  ${arrowDown(410, 50)}${txt(418, 72, 'i', 'ca')}
</svg>`;
}
const BRIDGE_SVG = bridgeSvg(0, 'Exercise 4 Fig. 1: single-phase full-bridge diode rectifier. Source v_s between node A (left arm, between D1 above and D3 below) and node B (right arm, between D2 above and D4 below). D1 and D2 point up to the top rail P, D3 and D4 point up from the bottom rail N. The load R sits between P and N, with voltage v (plus at P) and current i flowing down.');
const STATE1_SVG = bridgeSvg(1, 'State circuit 1: D1 and D4 conduct and are drawn as short wires, D2 and D3 are open. The current loop runs from the plus terminal of v_s to A, through D1 to P, down through R to N, through D4 to B and back to the minus terminal.');
const STATE2_SVG = bridgeSvg(2, 'State circuit 2: D2 and D3 conduct and are drawn as short wires, D1 and D4 are open. The current loop runs from the minus terminal of v_s to B, through D2 to P, down through R to N, through D3 to A and back to the plus terminal.');
const BRIDGE_C_SVG = bridgeSvg(0, 'The full-bridge diode rectifier of Exercise 4 with a filter capacitor C in parallel with the load R between P and N.', { cap: true });

// Five vertically aligned waveforms of the bridge (Exercise 4, Fig. 4), over one period 0 ≤ α < 2π.
function curve(f, x0, w, y0, h, n = 72) {
  let d = '';
  for (let k = 0; k <= n; k++) { const t = (2 * Math.PI * k) / n; d += `${k ? 'L' : 'M'}${(x0 + (w * k) / n).toFixed(1)} ${(y0 - h * f(t)).toFixed(1)}`; }
  return d;
}
const WAVES_SVG = (() => {
  const x0 = 70, w = 300, X = (a) => x0 + (w * a) / (2 * Math.PI), rows = [50, 120, 200, 280, 355];
  const axes = rows.map((y) => `<path class="ax" d="M${x0} ${y}H${x0 + w + 16}M${x0} ${y + 4}V${y - 36}"/>`).join('');
  const align = [Math.PI, 2 * Math.PI].map((a) => `<path class="grid" d="M${X(a)} 10V365"/>`).join('');
  return `<svg viewBox="0 0 420 385" role="img" aria-label="Five aligned waveforms over one period of the phase angle alpha from 0 to 2 pi. D1, D4: on from 0 to pi, off from pi to 2 pi. D2, D3: off from 0 to pi, on from pi to 2 pi. Source voltage v_s: one full sine, positive then negative. Load voltage v: two positive humps of height V_p. Load current i: two positive humps of height V_p over R.">${align}${axes}
  <path class="sa" style="stroke-width:2.4;fill:none" d="M${x0} ${rows[0] - 24}H${X(Math.PI)}V${rows[0]}H${X(2 * Math.PI)}"/>
  <path class="sb" style="stroke-width:2.4;fill:none" d="M${x0} ${rows[1]}H${X(Math.PI)}V${rows[1] - 24}H${X(2 * Math.PI)}"/>
  <path class="sc" style="stroke-width:2.4;fill:none" d="${curve(Math.sin, x0, w, rows[2], 28)}"/>
  <path class="sg" style="stroke-width:2.4;fill:none" d="${curve((t) => Math.abs(Math.sin(t)), x0, w, rows[3], 30)}"/>
  <path class="sa" style="stroke-width:2.4;fill:none" d="${curve((t) => Math.abs(Math.sin(t)), x0, w, rows[4], 30)}"/>
  ${txt(4, 36, 'D1, D4')}${txt(4, 106, 'D2, D3')}${txt(4, 186, 'vs')}${txt(4, 266, 'v')}${txt(4, 341, 'i')}
  ${txt(384, rows[0] - 20, 'on', 'sch-m')}${txt(384, rows[1] - 20, 'on', 'sch-m')}${txt(40, rows[2] - 24, 'Vp', 'sch-m')}${txt(40, rows[3] - 26, 'Vp', 'sch-m')}${txt(26, rows[4] - 26, 'Vp/R', 'sch-m')}
  ${txt(X(Math.PI) + 4, rows[4] + 18, 'π', 'sch-m')}${txt(X(2 * Math.PI) - 8, rows[4] + 18, '2π', 'sch-m')}${txt(402, rows[4] + 4, 'α', 'sch-m')}
</svg>`;
})();

// ───────────── plots ─────────────

const PHASES_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'The three phases of a 230 V, 50 Hz supply',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_a$' }, { expr: '325.3*sin((x-120)*pi/180)', label: '$v_b$' }, { expr: '325.3*sin((x-240)*pi/180)', label: '$v_c$' }],
  params: { th: { min: 0, max: 360, value: 0, step: 1, label: S`phase angle $\omega t$ (°)` } },
  points: [{ x: 'th', y: '325.3*sin(th*pi/180)' }, { x: 'th', y: '325.3*sin((th-120)*pi/180)' }, { x: 'th', y: '325.3*sin((th-240)*pi/180)' }],
  vlines: ['th'], animate: { param: 'th', from: 0, to: 360, duration: 6000 },
  xlim: [0, 360], ylim: [-400, 400], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`At $\omega t = {{th}}^\circ$: $v_a = {{325.3*sin(th*pi/180)}}$ V, $v_b = {{325.3*sin((th-120)*pi/180)}}$ V, $v_c = {{325.3*sin((th-240)*pi/180)}}$ V.`,
} };

const LINE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Line-to-line voltage: the difference of two phases',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_a$', dash: true }, { expr: '325.3*sin((x-120)*pi/180)', label: '$v_b$', dash: true }, { expr: '325.3*sin(x*pi/180) - 325.3*sin((x-120)*pi/180)', label: S`$v_{AB} = v_a - v_b$` }],
  params: { th: { min: 0, max: 360, value: 0, step: 1, label: S`phase angle $\omega t$ (°)` } },
  points: [{ x: 'th', y: '325.3*sin(th*pi/180) - 325.3*sin((th-120)*pi/180)' }],
  vlines: ['th'], animate: { param: 'th', from: 0, to: 60, duration: 3000 },
  xlim: [0, 360], ylim: [-600, 600], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`At $\omega t = {{th}}^\circ$: $v_{AB} = {{325.3*sin(th*pi/180) - 325.3*sin((th-120)*pi/180)}}$ V; $\sqrt3\cdot 325.3\sin(\omega t + 30^\circ) = {{563.4*sin((th+30)*pi/180)}}$ V.`,
} };

const HALF_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Half-wave rectifier: source and output',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_s$', dash: true }, { expr: '325.3*max(sin(x*pi/180), 0)', label: '$v_o$' }],
  params: { th: { min: 0, max: 720, value: 0, step: 1, label: S`phase angle $\omega t$ (°)` } },
  points: [{ x: 'th', y: '325.3*max(sin(th*pi/180), 0)' }],
  vlines: ['th'], hlines: [103.5], animate: { param: 'th', from: 0, to: 720, duration: 6000 },
  xlim: [0, 720], ylim: [-400, 400], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`$\omega t = {{th}}^\circ$: diode conducting (1 = yes, 0 = no): {{sin(th*pi/180) > 0}}; $v_o = {{325.3*max(sin(th*pi/180), 0)}}$ V. The horizontal line is the average $V_m/\pi = 103.5$ V.`,
} };

// ───────────── Lesson 1 ─────────────

const AC = { va: 1, vb: 2, id: 3, Vm: 4, c: 5, s: 6, k: 7, r: 8 };
const ACN = { Vr: 1, Vm: 2, VL: 3 };
const PW = { V: 1, I: 2, pf: 3, S: 4 };

const L_AC = {
  id: 'ac-systems',
  title: 'The AC supply: single phase, three phase and RMS',
  blocks: [
    // 0
    { type: 'text', html: S`<p>In <b>AC power</b> the current changes direction periodically and the voltage changes polarity. A <b>single-phase</b> supply is one sinusoidal voltage $v(t) = V_m\sin\omega t$, with $V_m$ the peak voltage and $\omega = 2\pi f$ the angular frequency. A <b>three-phase</b> supply is three sinusoids $120^\circ$ apart. Europe and most of Asia use $f = 50$ Hz, North and Central America $60$ Hz. Every rectifier in this module starts from one of these supplies.</p>` },
    // 1
    PHASES_PLOT,
    // 2
    { type: 'table', head: ['Feature', '50 Hz', '60 Hz'], rows: [['Frequency', '50 cycles per second', '60 cycles per second'], ['Transformers and motors', 'larger, heavier', 'smaller, lighter'], ['Transmission loss', 'slightly lower', 'slightly higher'], ['Lighting flicker', 'more noticeable', 'less noticeable']] },
    // 3
    { type: 'callout', kind: 'def', title: 'Three phases and RMS', html: S`<p>$v_a = V_m\sin\omega t$, $v_b = V_m\sin(\omega t - 120^\circ)$, $v_c = V_m\sin(\omega t - 240^\circ)$.</p><p>The <b>RMS value</b> is the DC equivalent for power dissipation: $V_{RMS} = \sqrt{\frac1T\int_0^T v^2\,\mathrm dt}$. For a sine $V_{RMS} = \dfrac{V_m}{\sqrt 2} = \dfrac{V_{pp}}{2\sqrt2} = \dfrac{\pi}{2\sqrt2}V_{avg}$, where $V_{pp} = 2V_m$ is the peak-to-peak voltage and $V_{avg} = 2V_m/\pi$ the average of the rectified sine (derived in the full-wave lessons).</p>` },
    // 4
    LINE_PLOT,
    // 5
    { type: 'derive', symbolic: true, title: S`The line-to-line voltage $v_{AB} = v_a - v_b$`, colors: AC, steps: [
      { kind: 'sub', label: 'Put in the two phase voltages', from: S`v_{AB} = \T{va-x}{v_a} - \T{vb-x}{v_b}\qquad v_a = \T{va-1}{V_m\sin\omega t},\ v_b = \T{vb-1}{V_m\sin(\omega t - 120^\circ)}`, to: S`v_{AB} = \T{va-1}{V_m\sin\omega t} - \T{vb-1}{V_m\sin(\omega t - 120^\circ)}`, arrows: { 'va-1': 'v_a', 'vb-1': 'v_b' },
        why: S`The voltage between the two phase wires A and B is the potential of A minus the potential of B, each measured from the neutral.` },
      { kind: 'expand', label: S`Angle difference: $\sin(x - y) = \sin x\cos y - \cos x\sin y$`, from: S`v_{AB} = V_m\sin\omega t - V_m\,\T{id-1}{\sin(\omega t - 120^\circ)}`, to: S`v_{AB} = V_m\sin\omega t - V_m\,\T{id-1}{(\sin\omega t\cos 120^\circ - \cos\omega t\sin 120^\circ)}`, arrows: { 'id-1': 'sin(x − y)' },
        why: S`With $x = \omega t$ and $y = 120^\circ$. The bracket keeps the whole result together, because $V_m$ multiplies all of it.` },
      { kind: 'calc', label: S`$\cos 120^\circ = -\tfrac12$ and $\sin 120^\circ = \tfrac{\sqrt3}{2}$`, from: S`v_{AB} = V_m\sin\omega t - V_m(\sin\omega t\,\T{c-1}{\cos 120^\circ} - \cos\omega t\,\T{s-1}{\sin 120^\circ})`, to: S`v_{AB} = V_m\sin\omega t - V_m\left(\sin\omega t\cdot\T{c-1}{\left(-\tfrac12\right)} - \cos\omega t\cdot\T{s-1}{\tfrac{\sqrt3}{2}}\right)`, arrows: { 'c-1': 'cos 120° = −½', 's-1': 'sin 120° = √3/2' },
        why: S`$120^\circ$ lies in the second quadrant: the cosine is negative there, the sine positive. Both are the $60^\circ$ values with the right signs.` },
      { kind: 'calc', label: S`$\sin\omega t\cdot\left(-\tfrac12\right) = -\tfrac12\sin\omega t$`, to: S`v_{AB} = V_m\sin\omega t - V_m\left(-\tfrac12\sin\omega t - \tfrac{\sqrt3}{2}\cos\omega t\right)`,
        why: 'A number times a sine: write the number in front. The minus sign of the one half stays with it.' },
      { kind: 'expand', label: S`Multiply $-V_m$ into the bracket`, from: S`v_{AB} = V_m\sin\omega t - \T{Vm-1}{V_m}\left(-\tfrac12\sin\omega t - \tfrac{\sqrt3}{2}\cos\omega t\right)`, to: S`v_{AB} = V_m\sin\omega t + \tfrac12\,\T{Vm-1}{V_m}\sin\omega t + \tfrac{\sqrt3}{2}\,\T{Vm-2}{V_m}\cos\omega t`, map: { 'Vm-1': ['Vm-1', 'Vm-2'] }, arrows: { 'Vm-1': '× each term' },
        why: S`$-V_m$ multiplies both terms. Minus times minus is plus, so both come out positive.` },
      { kind: 'calc', label: S`Write $V_m\sin\omega t$ as $1\cdot V_m\sin\omega t$`, to: S`v_{AB} = 1\cdot V_m\sin\omega t + \tfrac12\,V_m\sin\omega t + \tfrac{\sqrt3}{2}\,V_m\cos\omega t`,
        why: S`Multiplying by 1 changes nothing. Writing the 1 shows that the first two terms are 1 and $\frac12$ of the same thing, $V_m\sin\omega t$.` },
      { kind: 'factor', label: S`Take $V_m\sin\omega t$ out of the first two terms`, from: S`v_{AB} = \T{k-1}{1}\cdot V_m\sin\omega t + \T{k-2}{\tfrac12}\,V_m\sin\omega t + \tfrac{\sqrt3}{2}\,V_m\cos\omega t`, to: S`v_{AB} = \left(\T{k-1}{1} + \T{k-2}{\tfrac12}\right)V_m\sin\omega t + \tfrac{\sqrt3}{2}\,V_m\cos\omega t`, arrows: { 'k-2': 'joins the 1' },
        why: S`$a\cdot X + b\cdot X = (a + b)\,X$ with $X = V_m\sin\omega t$.` },
      { kind: 'calc', label: S`$1 + \tfrac12 = \tfrac32$`, to: S`v_{AB} = \tfrac32\,V_m\sin\omega t + \tfrac{\sqrt3}{2}\,V_m\cos\omega t`, why: S`$1 = \frac22$, and $\frac22 + \frac12 = \frac32$.` },
      { kind: 'calc', label: S`Write $\tfrac32 = \sqrt3\cdot\tfrac{\sqrt3}{2}$ and $\tfrac{\sqrt3}{2} = \sqrt3\cdot\tfrac12$`, to: S`v_{AB} = \sqrt3\cdot\tfrac{\sqrt3}{2}\,V_m\sin\omega t + \sqrt3\cdot\tfrac12\,V_m\cos\omega t`,
        why: S`$\sqrt3\cdot\sqrt3 = 3$, so $\sqrt3\cdot\frac{\sqrt3}{2} = \frac32$. Now both terms show the same factor $\sqrt3$.` },
      { kind: 'factor', label: S`Take $\sqrt3\,V_m$ out of both terms`, to: S`v_{AB} = \sqrt3\,V_m\left(\tfrac{\sqrt3}{2}\sin\omega t + \tfrac12\cos\omega t\right)`, why: S`Both terms contain $\sqrt3$ and $V_m$; what is left of each goes into the bracket.` },
      { kind: 'sub', label: S`$\tfrac{\sqrt3}{2} = \cos 30^\circ$ and $\tfrac12 = \sin 30^\circ$`, from: S`v_{AB} = \sqrt3\,V_m\left(\T{r-1}{\tfrac{\sqrt3}{2}}\sin\omega t + \T{r-2}{\tfrac12}\cos\omega t\right)`, to: S`v_{AB} = \sqrt3\,V_m(\sin\omega t\,\T{r-1}{\cos 30^\circ} + \cos\omega t\,\T{r-2}{\sin 30^\circ})`, arrows: { 'r-1': 'cos 30°', 'r-2': 'sin 30°' },
        why: S`The two numbers are the cosine and the sine of the same angle, $30^\circ$. Each factor is written after its sine or cosine; the order of a product does not matter.` },
      { kind: 'result', label: S`Angle sum: $\sin x\cos y + \cos x\sin y = \sin(x + y)$`, to: S`v_{AB} = \sqrt3\,V_m\sin(\omega t + 30^\circ)`,
        why: S`The line-to-line voltage is $\sqrt3$ times larger than a phase voltage and <b>leads</b> phase a by $30^\circ$.` },
    ] },
    // 6
    { type: 'derive', title: 'With numbers: the 230 V, 50 Hz mains', given: S`\T{Vr-0}{V_{RMS}} = 230\text{ V}`, colors: ACN, steps: [
      { kind: 'sub', label: S`Peak: $V_m = \sqrt2\,V_{RMS}$`, from: S`V_m = \sqrt2\,\T{Vr-x}{V_{RMS}}\qquad V_{RMS} = \T{Vr-1}{230}`, to: S`V_m = \sqrt2\cdot\T{Vr-1}{230}`, arrows: { 'Vr-1': 'V_RMS = 230 V' },
        why: S`From $V_{RMS} = V_m/\sqrt2$, both sides multiplied by $\sqrt2$. "230 V" on a socket is an RMS value.` },
      { kind: 'calc', label: S`$1.4142\cdot 230$`, to: S`V_m = 325.3\text{ V}`, why: 'Every phase swings between +325.3 V and −325.3 V.' },
      { kind: 'sub', label: S`Line-to-line peak $V_{LL,pk} = \sqrt3\,V_m$`, from: S`V_{LL,pk} = \sqrt3\,\T{Vm-x}{V_m}\qquad V_m = \T{Vm-1}{325.3}`, to: S`V_{LL,pk} = \sqrt3\cdot\T{Vm-1}{325.3}`, arrows: { 'Vm-1': 'V_m = 325.3 V' }, why: S`The amplitude of $v_{AB} = \sqrt3\,V_m\sin(\omega t + 30^\circ)$.` },
      { kind: 'calc', label: S`$1.7321\cdot 325.3$`, to: S`V_{LL,pk} = 563.4\text{ V}`, why: 'The peak of the voltage between two phase wires.' },
      { kind: 'sub', label: S`Its RMS value: divide by $\sqrt2$`, from: S`V_{LL,rms} = \frac{\T{VL-x}{V_{LL,pk}}}{\sqrt2}\qquad V_{LL,pk} = \T{VL-1}{563.4}`, to: S`V_{LL,rms} = \frac{\T{VL-1}{563.4}}{\sqrt2}`, arrows: { 'VL-1': 'V_LL,pk' }, why: 'The line-to-line voltage is a sine too, so its RMS value is its peak over √2.' },
      { kind: 'calc', label: S`$563.4 \div 1.4142$`, to: S`V_{LL,rms} = 398.4\text{ V} \approx 400\text{ V}`, why: 'The "400 V" of a three-phase industrial socket.' },
      { kind: 'check', label: S`Shortcut: $V_{LL,rms} = \sqrt3\,V_{RMS}$`, from: S`V_{LL,rms} = \sqrt3\,V_{RMS}`, to: S`V_{LL,rms} = \sqrt3\cdot 230 = 398.4\text{ V}\ \checkmark`, why: S`$\sqrt2$ in and $\sqrt2$ out cancel: the RMS values have the same $\sqrt3$ ratio as the peaks.` },
    ] },
    // 7
    { type: 'callout', kind: 'def', title: 'Power in AC', html: S`<p>Active power $P = V_{RMS}I_{RMS}\cos\varphi$ (W), reactive power $Q = V_{RMS}I_{RMS}\sin\varphi$ (var), apparent power $S = V_{RMS}I_{RMS}$ (VA). The power factor is $\cos\varphi = P/S$; the three form the power triangle $P^2 + Q^2 = S^2$.</p>` },
    // 8
    { type: 'derive', title: 'A 230 V load drawing 8 A at power factor 0.8', given: S`\T{V-0}{V_{RMS}} = 230\text{ V},\quad \T{I-0}{I_{RMS}} = 8\text{ A},\quad \T{pf-0}{\cos\varphi} = 0.8`, colors: PW, steps: [
      { kind: 'sub', label: S`Apparent power $S = V_{RMS}I_{RMS}$`, from: S`S = \T{V-x}{V_{RMS}}\,\T{I-x}{I_{RMS}}\qquad V_{RMS} = \T{V-1}{230},\ I_{RMS} = \T{I-1}{8}`, to: S`S = \T{V-1}{230}\cdot\T{I-1}{8}`, arrows: { 'V-1': 'V_RMS', 'I-1': 'I_RMS' }, why: 'RMS voltage times RMS current, no angle.' },
      { kind: 'calc', label: S`$230\cdot 8$`, to: S`\T{S-1}{S} = 1840\text{ VA}`, why: 'Volt-amperes.' },
      { kind: 'sub', label: S`Active power $P = S\cos\varphi$`, from: S`P = \T{S-x}{S}\,\T{pf-x}{\cos\varphi}\qquad S = \T{S-1}{1840},\ \cos\varphi = \T{pf-1}{0.8}`, to: S`P = \T{S-1}{1840}\cdot\T{pf-1}{0.8}`, arrows: { 'S-1': 'S', 'pf-1': 'cos φ' }, why: S`$P = V_{RMS}I_{RMS}\cos\varphi$ and $V_{RMS}I_{RMS} = S$.` },
      { kind: 'calc', label: S`$1840\cdot 0.8$`, to: S`P = 1472\text{ W}`, why: 'The power that does work (heat, motion).' },
      { kind: 'calc', label: S`$\sin\varphi = \sqrt{1 - \cos^2\varphi}$`, from: S`\sin\varphi = \sqrt{1 - \cos^2\varphi}`, to: S`\sin\varphi = \sqrt{1 - 0.8^2} = \sqrt{0.36} = 0.6`, why: S`From $\sin^2\varphi + \cos^2\varphi = 1$; $0.8^2 = 0.64$ and $1 - 0.64 = 0.36$.` },
      { kind: 'calc', label: S`Reactive power $Q = S\sin\varphi$`, from: S`Q = S\sin\varphi`, to: S`Q = 1840\cdot 0.6 = 1104\text{ var}`, why: 'Power that swings back and forth without doing work.' },
      { kind: 'check', label: S`Power triangle: $P^2 + Q^2 = S^2$?`, from: S`P^2 + Q^2`, to: S`1472^2 + 1104^2 = 3\,385\,600 = 1840^2\ \checkmark`, why: S`$2\,166\,784 + 1\,218\,816 = 3\,385\,600$.` },
    ] },
    // 9
    { type: 'guided', title: 'Your turn: the North American supply', problem: S`A three-phase supply has a phase voltage of $120$ V rms at $60$ Hz. One phase feeds a load that draws $5$ A rms at power factor $\cos\varphi = 0.6$. Find the peak phase voltage, the angular frequency, the line-to-line voltages, and the load's powers.`, steps: [
      { prompt: S`Peak phase voltage $V_m = \sqrt2\,V_{RMS}$, in V.`, ask: { kind: 'numeric', answer: '120*sqrt(2)', tol: 0.01, label: 'V_m =' }, hint: S`$1.4142\cdot 120$.`, reveal: S`$V_m = 169.7$ V.` },
      { prompt: S`Angular frequency $\omega = 2\pi f$, in rad/s.`, ask: { kind: 'numeric', answer: '2*pi*60', tol: 0.01, label: 'ω =' }, hint: S`$2\pi\cdot 60 = 120\pi$.`, reveal: S`$\omega = 377.0$ rad/s.` },
      { prompt: S`Line-to-line peak $V_{LL,pk} = \sqrt3\,V_m$, in V.`, ask: { kind: 'numeric', answer: 'sqrt(3)*120*sqrt(2)', tol: 0.01, label: 'V_LL,pk =' }, hint: S`$1.7321\cdot 169.7$.`, reveal: S`$V_{LL,pk} = 293.9$ V.` },
      { prompt: S`Line-to-line RMS $V_{LL,rms} = V_{LL,pk}/\sqrt2$, in V.`, ask: { kind: 'numeric', answer: '120*sqrt(3)', tol: 0.01, label: 'V_LL,rms =' }, hint: S`$293.9 / 1.4142$, or directly $\sqrt3\cdot 120$.`, reveal: S`$V_{LL,rms} = 207.8$ V: the "208 V" of North American three-phase systems.` },
      { prompt: S`Apparent power $S = V_{RMS}I_{RMS}$, in VA.`, ask: { kind: 'numeric', answer: '600', tol: 0.01, label: 'S =' }, hint: S`$120\cdot 5$.`, reveal: S`$S = 600$ VA.` },
      { prompt: S`Active power $P = S\cos\varphi$, in W.`, ask: { kind: 'numeric', answer: '360', tol: 0.01, label: 'P =' }, hint: S`$600\cdot 0.6$.`, reveal: S`$P = 360$ W.` },
      { prompt: S`Reactive power $Q = S\sin\varphi$, in var.`, ask: { kind: 'numeric', answer: '480', tol: 0.01, label: 'Q =' }, hint: S`$\sin\varphi = \sqrt{1 - 0.6^2} = 0.8$.`, reveal: S`$Q = 600\cdot 0.8 = 480$ var.` },
    ], finale: S`Check: $360^2 + 480^2 = 129\,600 + 230\,400 = 360\,000 = 600^2$ ✓.` },
    // 10
    { type: 'quiz', question: S`The phase voltage of a three-phase supply is $230$ V rms. Which statement about the line-to-line voltage is right?`, choices: [S`$398$ V rms, leading the phase voltage by $30^\circ$`, S`$398$ V rms, lagging the phase voltage by $30^\circ$`, S`$325$ V rms, in phase with the phase voltage`, S`$460$ V rms, leading by $120^\circ$`], answer: 0,
      explain: S`$v_{AB} = \sqrt3\,V_m\sin(\omega t + 30^\circ)$: $\sqrt3\cdot 230 = 398$ V rms, and $+30^\circ$ means it leads.` },
  ],
  lecture: [
    { say: 'Every rectifier in this lecture is fed from the AC grid. Here it is: three sine waves, the phase voltages v a, v b and v c, each one 120 degrees behind the one before. Watch the marker run through one full cycle.', show: 1 },
    { say: 'Phase a peaks at 90 degrees. Phase b reaches the same peak 120 degrees later, at 210 degrees.', set: { th: 210 } },
    { say: 'Take one phase alone: that is the single-phase supply of a home or an office. The instantaneous voltage v is equal to the peak voltage V m times the sine of omega t.', clear: true, show: { type: 'board', title: 'Single phase', tex: S`v(t) = V_m\sin\omega t` } },
    { say: 'The angular frequency omega is equal to 2 pi times the frequency f, because one cycle is 2 pi radians.', write: S`\omega = 2\pi f` },
    { say: 'Europe and most of Asia run at a frequency f of 50 hertz, the Americas mostly at 60. At 60 hertz, transformers and motors are smaller and lights flicker less; at 50 hertz, transmission losses are slightly lower.', show: 2 },
    { say: 'A three-phase supply has three such voltages. The phase voltage v b is the same sine as v a, delayed by 120 degrees, and v c is delayed by 240 degrees.', clear: true,
      show: { type: 'board', title: 'Three phase', tex: S`v_a = V_m\sin\omega t,\quad v_b = V_m\sin(\omega t - 120^\circ),\quad v_c = V_m\sin(\omega t - 240^\circ)` } },
    { say: 'The R M S value V R M S is the D C voltage that heats a resistor equally. Square the voltage v, average the square over one period T, and take the square root.', show: { type: 'board', title: 'RMS', tex: S`V_{RMS} = \sqrt{\frac{1}{T}\int_0^T v^2\,\mathrm dt}` } },
    { say: 'For a sine wave, the R M S value V R M S is equal to the peak voltage V m divided by the square root of 2. You will derive it yourself in the lesson on R M S values.', write: S`V_{RMS} = \frac{V_m}{\sqrt2}` },
    { say: 'Between two phase wires you measure the line-to-line voltage v A B, which is the phase voltage v a minus the phase voltage v b. On the graph it is a taller sine, and its peak comes earlier.', clear: true, show: 4 },
    { say: 'Let us derive it. Start from the definition: the line-to-line voltage v A B is equal to the phase voltage v a minus the phase voltage v b. Put in both sines.', clear: true, show: 5, step: 0,
      moves: { 'va-1': 'The peak voltage V m times sine omega t comes in for the phase voltage v a.', 'vb-1': 'And V m times the sine of omega t minus 120 degrees comes in for the phase voltage v b.' } },
    { say: 'Open the second sine with the angle-difference rule: the sine of x minus y is sine x cos y, minus cos x sine y.', step: 1,
      moves: { 'id-1': 'The sine of omega t minus 120 degrees opens into sine omega t cos 120 degrees, minus cos omega t sine 120 degrees.' } },
    { say: 'Look up the two values: cos 120 degrees is minus one half, and sine 120 degrees is root 3 over 2.', step: 2,
      moves: { 'c-1': 'Cos 120 degrees becomes minus one half.', 's-1': 'Sine 120 degrees becomes root 3 over 2.' } },
    { say: 'Sine omega t times minus one half is minus one half sine omega t.', step: 3 },
    { say: 'Multiply the minus V m into the bracket. Minus times minus is plus, so both terms come out positive.', step: 4,
      moves: { 'Vm-1': 'The peak voltage V m goes to each term in the bracket, and both minus signs turn into plus.' } },
    { say: 'V m sine omega t is 1 times V m sine omega t. Write that 1, so you can see what is being added.', step: 5 },
    { say: 'Now take V m sine omega t out of the first two terms: 1 plus one half, times V m sine omega t.', step: 6,
      moves: { 'k-2': 'The one half joins the 1 inside a bracket.' } },
    { say: '1 plus one half is three halves.', step: 7 },
    { say: 'Write three halves as root 3 times root 3 over 2, because root 3 times root 3 is 3. And write root 3 over 2 as root 3 times one half.', step: 8 },
    { say: 'Now root 3 times the peak voltage V m sits in both terms. Take it out in front of a bracket.', step: 9 },
    { say: 'Root 3 over 2 is the cosine of 30 degrees, and one half is the sine of 30 degrees.', step: 10,
      moves: { 'r-1': 'Root 3 over 2 becomes cos 30 degrees.', 'r-2': 'One half becomes sine 30 degrees.' } },
    { say: 'That is the angle-sum rule read backwards. So the line-to-line voltage v A B is root 3 times the peak voltage V m, times the sine of omega t plus 30 degrees: taller by root 3, and 30 degrees ahead of phase a.', step: 11 },
    { say: 'Now with numbers. The European mains has a phase R M S voltage V R M S of 230 volts. The peak voltage V m is root 2 times that.', clear: true, show: 6, step: 0,
      moves: { 'Vr-1': '230 volts comes in for the R M S voltage V R M S.' } },
    { say: 'Root 2 times 230 is 325.3 volts: the peak of every phase.', step: 1 },
    { say: 'The line-to-line peak V L L p k is root 3 times the peak voltage V m.', step: 2,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: 'Root 3 times 325.3 is 563.4 volts.', step: 3 },
    { say: 'Its R M S value V L L r m s is that peak divided by root 2.', step: 4,
      moves: { 'VL-1': '563.4 volts goes on top.' } },
    { say: '563.4 divided by root 2 is 398.4 volts: the 400 volts of an industrial socket.', step: 5 },
    { say: 'Check with the shortcut: root 3 times the phase R M S voltage of 230 volts gives the same 398.4 volts.', step: 6 },
    { say: 'Last piece of the grid: power. The active power P is equal to the R M S voltage V R M S times the R M S current I R M S times the power factor cos phi. The reactive power Q uses sine phi instead, and the apparent power S has no angle factor at all.', clear: true,
      show: { type: 'board', title: 'Power in AC', tex: S`P = V_{RMS}I_{RMS}\cos\varphi,\quad Q = V_{RMS}I_{RMS}\sin\varphi,\quad S = V_{RMS}I_{RMS}` } },
    { say: 'Example: a load on 230 volts draws 8 amps at a power factor of 0.8. First the apparent power S: the R M S voltage V R M S times the R M S current I R M S.', clear: true, show: 8, step: 0,
      moves: { 'V-1': '230 volts comes in for the R M S voltage.', 'I-1': '8 amps comes in for the R M S current.' } },
    { say: '230 times 8 is 1840 volt-amperes.', step: 1 },
    { say: 'The active power P is equal to the apparent power S times the power factor cos phi.', step: 2,
      moves: { 'S-1': '1840 comes in for the apparent power S.', 'pf-1': '0.8 comes in for the power factor cos phi.' } },
    { say: '1840 times 0.8 is 1472 watts.', step: 3 },
    { say: 'The sine of phi follows from the cosine: the square root of 1 minus 0.8 squared is 0.6.', step: 4 },
    { say: 'So the reactive power Q is 1840 times 0.6, which is 1104 volt-amperes reactive.', step: 5 },
    { say: 'Check with the power triangle: the active power P squared plus the reactive power Q squared gives the apparent power S squared.', step: 6 },
    { say: 'Your turn: the North American supply, 120 volts at 60 hertz. One step at a time.', clear: true, show: 9 },
    { say: 'Well done. Two factors did all the work: root 2 from R M S to peak, and root 3 from phase to line.' },
    { say: 'A quick check on the line-to-line voltage.', show: 10 },
    { say: 'Right: root 3 times larger, and leading by 30 degrees.' },
    { say: 'To sum up: a phase voltage v is the peak voltage V m times sine omega t, the R M S value V R M S is the peak over root 2, and the line-to-line voltage v A B is root 3 times the peak voltage V m, 30 degrees ahead.', clear: true,
      show: { type: 'board', title: 'The AC supply', tex: S`v = V_m\sin\omega t,\qquad V_{RMS} = \frac{V_m}{\sqrt2},\qquad v_{AB} = \sqrt3\,V_m\sin(\omega t + 30^\circ)` } },
  ],
};

// ───────────── Lesson 2 ─────────────

const HW = { v: 1, z: 2, Vm: 3, c: 4, t: 5 };

const L_HALF = {
  id: 'half-wave',
  title: 'AC to DC: rectifiers and the half-wave diode rectifier',
  blocks: [
    // 0
    { type: 'text', html: S`<p>A device that converts AC power into DC power is a <b>rectifier</b>; the process is <b>rectification</b>. Rectifiers use diodes, thyristors (SCRs) or transistors to steer the current. They are classified by control (uncontrolled, controlled, half-controlled), by the number of phases (single, three) and by topology (half-wave, full-wave).</p>` },
    // 1
    { type: 'figure', svg: BLOCK_SVG, caption: 'Rectification: AC power in, DC power out.' },
    // 2
    { type: 'figure', svg: SWITCH_SVG, caption: 'Switching elements: a diode conducts whenever it is forward biased; an SCR (thyristor) also needs a gate pulse to turn on; a MOSFET is turned on and off by its gate.' },
    // 3
    { type: 'table', head: ['Classified by', 'Types'], rows: [['control', 'uncontrolled (diodes) · controlled (thyristors) · half-controlled (both)'], ['phases', 'single-phase · three-phase'], ['topology', 'half-wave · full-wave']] },
    // 4
    { type: 'figure', svg: HALF_SVG, caption: S`Half-wave diode rectifier: one diode in series with the load.` },
    // 5
    HALF_PLOT,
    // 6
    { type: 'callout', kind: 'def', title: 'Half-wave rectification', html: S`<p>Positive half-cycle: the diode is forward biased and the load sees the source. Negative half-cycle: the diode is reverse biased, no current flows.</p>$$v = \begin{cases} V_m\sin\omega t, & 0 < \omega t < \pi\\ 0, & \pi < \omega t < 2\pi\end{cases}\qquad V_{avg} = \frac1T\int_0^T v\,\mathrm dt$$<p>Very simple and cheap, good for low-power battery chargers; but poor efficiency and high ripple. Diode rectifiers in general give a fixed (unregulated) DC voltage at low cost.</p>` },
    // 7
    { type: 'derive', symbolic: true, title: 'Average output of the half-wave rectifier', colors: HW, steps: [
      { kind: 'start', label: S`Average over one period, measured in the angle $\omega t$`, from: S`V_{avg} = \frac{1}{T}\int_0^T v\,\mathrm dt`, to: S`V_{avg} = \frac{1}{2\pi}\int_0^{2\pi} v\,\mathrm d(\omega t)`,
        why: S`Measure time by the angle $\omega t$: one period $T$ is $2\pi$ radians of angle. The average is still the area under $v$ divided by the length of the interval.` },
      { kind: 'expand', label: S`Split the period at $\pi$`, to: S`V_{avg} = \frac{1}{2\pi}\left(\int_0^{\pi} v\,\mathrm d(\omega t) + \int_{\pi}^{2\pi} v\,\mathrm d(\omega t)\right)`, why: 'An integral over an interval is the sum of the integrals over its two halves. The diode conducts in the first half only.' },
      { kind: 'sub', label: 'The output on each half-cycle', from: S`V_{avg} = \frac{1}{2\pi}\left(\int_0^{\pi} \T{v-x}{v}\,\mathrm d(\omega t) + \int_{\pi}^{2\pi} \T{z-x}{v}\,\mathrm d(\omega t)\right)\qquad v = \T{v-1}{V_m\sin\omega t},\ \T{z-1}{0}`, to: S`V_{avg} = \frac{1}{2\pi}\left(\int_0^{\pi} \T{v-1}{V_m\sin\omega t}\,\mathrm d(\omega t) + \int_{\pi}^{2\pi} \T{z-1}{0}\,\mathrm d(\omega t)\right)`, arrows: { 'v-1': 'diode on', 'z-1': 'diode off' },
        why: S`From $0$ to $\pi$ the diode conducts and the load sees $V_m\sin\omega t$; from $\pi$ to $2\pi$ it blocks and $v = 0$.` },
      { kind: 'calc', label: S`The integral of $0$ is $0$`, from: S`V_{avg} = \frac{1}{2\pi}\left(\int_0^{\pi} V_m\sin\omega t\,\mathrm d(\omega t) + \T{z-1}{\int_{\pi}^{2\pi} 0\,\mathrm d(\omega t)}\right)`, to: S`V_{avg} = \frac{1}{2\pi}\int_0^{\pi} V_m\sin\omega t\,\mathrm d(\omega t)`, why: 'No area under a zero output. Adding 0 changes nothing, so the bracket is no longer needed.' },
      { kind: 'factor', label: S`Pull the constant $V_m$ out of the integral`, from: S`V_{avg} = \frac{1}{2\pi}\int_0^{\pi} \T{Vm-1}{V_m}\sin\omega t\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{1}{2\pi}\cdot\T{Vm-1}{V_m}\int_0^{\pi}\sin\omega t\,\mathrm d(\omega t)`, arrows: { 'Vm-1': 'constant out' },
        why: S`$V_m$ does not change with $\omega t$, so it can stand in front: $\int c\,f = c\int f$.` },
      { kind: 'calc', label: S`$\frac{1}{2\pi}\cdot V_m = \frac{V_m}{2\pi}$`, to: S`V_{avg} = \frac{\T{Vm-1}{V_m}}{2\pi}\int_0^{\pi}\sin\omega t\,\mathrm d(\omega t)`, arrows: { 'Vm-1': 'into the numerator' }, why: S`A fraction times a number: the number goes on top.` },
      { kind: 'calculus', label: S`Antiderivative of $\sin$ is $-\cos$`, to: S`V_{avg} = \frac{V_m}{2\pi}\Big[-\cos\omega t\Big]_0^{\pi}`, why: S`The derivative of $-\cos x$ is $\sin x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{avg} = \frac{V_m}{2\pi}\big(-\cos\pi - (-\cos 0)\big)`, why: S`$\big[F\big]_a^b = F(b) - F(a)$ with $F = -\cos$, $b = \pi$, $a = 0$.` },
      { kind: 'calc', label: S`$\cos\pi = -1$ and $\cos 0 = 1$`, from: S`V_{avg} = \frac{V_m}{2\pi}\big(-\T{c-1}{\cos\pi} - (-\T{c-2}{\cos 0})\big)`, to: S`V_{avg} = \frac{V_m}{2\pi}\big(-(\T{c-1}{-1}) - (-\T{c-2}{1})\big)`, arrows: { 'c-1': 'cos π = −1', 'c-2': 'cos 0 = 1' }, why: 'Half a turn round the unit circle points left (−1); no turn points right (+1).' },
      { kind: 'calc', label: S`$-(-1) = 1$ and $-(-1) = 1$`, to: S`V_{avg} = \frac{V_m}{2\pi}(1 + 1)`, why: 'Minus a minus is a plus, in both places.' },
      { kind: 'calc', label: S`$1 + 1 = 2$`, to: S`V_{avg} = \frac{V_m}{2\pi}\cdot 2`, why: S`The area under one sine hump is $2$ (per unit peak).` },
      { kind: 'calc', label: 'Multiply the 2 into the numerator', to: S`V_{avg} = \frac{2V_m}{2\pi}`, why: S`$\frac{a}{b}\cdot 2 = \frac{2a}{b}$.` },
      { kind: 'cancel', label: S`Cancel the $2$`, from: S`V_{avg} = \frac{\T{t-1}{2}V_m}{\T{t-2}{2}\pi}`, to: S`V_{avg} = \frac{V_m}{\pi}`, why: S`$\frac22 = 1$. The half-wave average is $V_m/\pi \approx 0.318\,V_m$.` },
    ] },
    // 8
    { type: 'derive', title: 'With numbers: half-wave rectifier on the 230 V mains', given: S`\T{Vm-0}{V_m} = 325.3\text{ V}`, colors: HW, steps: [
      { kind: 'sub', label: S`Put $V_m$ into $V_{avg} = V_m/\pi$`, from: S`V_{avg} = \frac{\T{Vm-x}{V_m}}{\pi}\qquad V_m = \T{Vm-1}{325.3}`, to: S`V_{avg} = \frac{\T{Vm-1}{325.3}}{\pi}`, arrows: { 'Vm-1': 'V_m = 325.3 V' }, why: S`$V_m = \sqrt2\cdot 230$ V, straight from the mains.` },
      { kind: 'calc', label: S`$325.3 \div 3.1416$`, to: S`V_{avg} = 103.5\text{ V}`, why: 'Less than a third of the peak: a DC meter on the output reads 103.5 V.' },
      { kind: 'check', label: S`Back: $V_m = \pi\,V_{avg}$?`, from: S`V_m = \pi\,V_{avg}`, to: S`V_m = 3.1416\cdot 103.5 = 325.3\text{ V}\ \checkmark`, why: 'Multiplying back by π returns the peak we started with.' },
    ] },
    // 9
    { type: 'guided', title: 'Your turn: a half-wave battery charger', problem: S`A transformer supplies a sine with peak $V_m = 50$ V to a half-wave diode rectifier with a load $R = 10\ \Omega$. Find the average output voltage and the average load current.`, steps: [
      { prompt: S`Over which interval of $\omega t$ (within one period) does the load carry current?`, ask: { kind: 'choice', choices: [S`$0 < \omega t < \pi$`, S`$\pi < \omega t < 2\pi$`, 'the whole period', S`$0 < \omega t < \pi/2$`], answer: 0 }, hint: 'The diode conducts while the source voltage is positive.', reveal: S`$0 < \omega t < \pi$, so $V_{avg} = \frac{1}{2\pi}\int_0^{\pi} 50\sin\omega t\,\mathrm d(\omega t) = \frac{50}{2\pi}\Big[-\cos\omega t\Big]_0^{\pi}$.` },
      { prompt: S`Evaluate $\Big[-\cos\omega t\Big]_0^{\pi}$.`, ask: { kind: 'numeric', answer: '2', tol: 0.01, label: '[−cos]₀^π =' }, hint: S`$-\cos\pi - (-\cos 0) = -(-1) - (-1)$.`, reveal: S`$1 + 1 = 2$.` },
      { prompt: S`$V_{avg} = \frac{50}{2\pi}\cdot 2$, in V.`, ask: { kind: 'numeric', answer: '50/pi', tol: 0.01, label: 'V_avg =' }, hint: S`The 2s cancel: $50/\pi$.`, reveal: S`$V_{avg} = 15.92$ V.` },
      { prompt: S`Average load current $I_{avg} = V_{avg}/R$, in A.`, ask: { kind: 'numeric', answer: '5/pi', tol: 0.01, label: 'I_avg =' }, hint: S`$15.92 / 10$.`, reveal: S`$I_{avg} = 1.592$ A.` },
    ], finale: S`Check: $V_m/\pi = 50/3.1416 = 15.92$ V ✓.` },
    // 10
    { type: 'quiz', question: 'A rectifier built from four diodes and fed from one phase of the grid is', choices: ['uncontrolled, single-phase, full-wave', 'controlled, single-phase, half-wave', 'half-controlled, three-phase, full-wave', 'uncontrolled, three-phase, half-wave'], answer: 0,
      explain: 'Diodes only: uncontrolled. One phase: single-phase. Four diodes in a bridge use both half-cycles: full-wave.' },
  ],
  lecture: [
    { say: 'Your phone charger, an L E D bulb and a battery charger all need D C, but the socket gives AC. A rectifier turns AC power into D C power; the process is called rectification.', show: 1 },
    { say: 'Rectifiers are built from switching elements. A diode conducts whenever it is forward biased; you cannot control it. A thyristor, or S C R, also waits for a pulse on its gate. A MOSFET is switched on and off by its gate.', clear: true, show: 2 },
    { say: 'So rectifiers are classified three ways: by control, uncontrolled with diodes, controlled with thyristors, or half-controlled with both; by the number of phases; and by topology, half-wave or full-wave.', show: 3 },
    { say: 'Diode rectifiers give a fixed, unregulated output voltage, but they are cheap and popular: single-phase ones in chargers and lighting, three-phase ones in industry and high-voltage D C transmission.', show: { type: 'board', title: 'Diode rectifiers', html: 'fixed DC · low cost · 1-phase: chargers, lights · 3-phase: industry, HVDC' } },
    { say: 'The simplest one is the half-wave rectifier: the source v s, one diode D in series, and the load resistor R.', clear: true, show: 4 },
    { say: 'In the positive half-cycle the diode is forward biased, so the current i flows and the output voltage v o follows the source. In the negative half-cycle the diode is reverse biased: no current, and the output is zero. Watch two cycles.', show: 5 },
    { say: 'The output is pulsating D C: never negative, but far from constant. At 90 degrees it peaks at the full 325 volts; the flat line is its average, what a D C meter reads.', set: { th: 90 } },
    { say: 'As a formula: the output voltage v is the peak voltage V m times sine omega t for omega t between 0 and pi, and 0 between pi and 2 pi.', clear: true,
      show: { type: 'board', title: 'Half-wave output', tex: S`v = \begin{cases} V_m\sin\omega t, & 0 < \omega t < \pi\\ 0, & \pi < \omega t < 2\pi\end{cases}` } },
    { say: 'The average voltage V avg is the area under the output over one period T, divided by that period T.', write: S`V_{avg} = \frac{1}{T}\int_0^T v\,\mathrm dt` },
    { say: 'Let us compute it. Measure time by the angle omega t: one period T is then 2 pi radians, so divide by 2 pi and integrate from 0 to 2 pi.', clear: true, show: 7, step: 0 },
    { say: 'Split the period at pi, into the two half-cycles.', step: 1 },
    { say: 'Put in the output on each half: the peak voltage V m times sine omega t while the diode conducts, and 0 while it blocks.', step: 2,
      moves: { 'v-1': 'V m sine omega t goes into the first integral.', 'z-1': 'And 0 goes into the second.' } },
    { say: 'The integral of 0 is 0, so the second half drops out.', step: 3 },
    { say: 'The peak voltage V m is a constant. Pull it out of the integral.', step: 4,
      moves: { 'Vm-1': 'The peak voltage V m slides out in front of the integral sign.' } },
    { say: 'One over 2 pi times V m is one fraction: V m over 2 pi.', step: 5,
      moves: { 'Vm-1': 'The peak voltage V m moves up into the numerator.' } },
    { say: 'The antiderivative of sine is minus cosine.', step: 6 },
    { say: 'Evaluate it: the value at the upper limit pi, minus the value at the lower limit 0.', step: 7 },
    { say: 'Cos pi is minus 1, and cos 0 is 1.', step: 8,
      moves: { 'c-1': 'Cos pi becomes minus 1.', 'c-2': 'Cos 0 becomes 1.' } },
    { say: 'Minus minus 1 is plus 1, in both places.', step: 9 },
    { say: '1 plus 1 is 2: the area under one sine hump.', step: 10 },
    { say: 'Multiply the 2 into the numerator.', step: 11 },
    { say: 'The 2 on top and the 2 below cancel. The average voltage V avg of a half-wave rectifier is the peak voltage V m divided by pi.', step: 12 },
    { say: 'With numbers: straight from the 230 volt mains, the peak voltage V m is 325.3 volts.', clear: true, show: 8, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: '325.3 divided by pi is 103.5 volts, less than a third of the peak.', step: 1 },
    { say: 'Check: pi times 103.5 gives back the peak voltage V m of 325.3 volts.', step: 2 },
    { say: 'That is the trade-off of the half-wave rectifier: very simple and cheap, but a low average, poor efficiency and high ripple. Fine for a small battery charger.', show: { type: 'board', title: 'Half-wave', html: '+ simple, low cost · − low average, poor efficiency, high ripple' } },
    { say: 'Your turn: a transformer gives a 50 volt peak to a half-wave rectifier with a 10 ohm load.', clear: true, show: 9 },
    { say: 'Well done. The whole half-wave average is the area of one sine hump, 2 times the peak voltage V m, spread over 2 pi.' },
    { say: 'And one on classification.', show: 10 },
    { say: 'Right: diodes only means uncontrolled, and a four-diode bridge uses both half-cycles.' },
    { say: 'To sum up: the half-wave rectifier passes only the positive half-cycles, and its average voltage V avg is the peak voltage V m over pi.', clear: true,
      show: { type: 'board', title: 'Half-wave average', tex: S`V_{avg} = \frac{1}{2\pi}\int_0^{\pi}V_m\sin\omega t\,\mathrm d(\omega t) = \frac{V_m}{\pi}` } },
  ],
};

// ───────────── Lesson 3 ─────────────

const L_LOOPS = {
  id: 'bridge-loops',
  title: 'The full-bridge diode rectifier: conduction loops and state circuits',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 takes apart the single-phase full-bridge diode rectifier: four ideal diodes (no forward drop, no on-state resistance, no leakage) in two arms, the source $v_s = V_p\sin\alpha$ between the middle nodes A and B, and a resistive load $R$ between the rails P and N. Here $\alpha = \omega_0 t$ is the <b>phase angle</b> of the source, with one period from $0$ to $2\pi$.</p>` },
    // 1
    { type: 'figure', svg: BRIDGE_SVG, caption: S`Exercise 4, Fig. 1. D1 and D2 point up into P; D3 and D4 point up out of N. The source joins A (left arm) and B (right arm); its lower wire hops over the left arm.` },
    // 2
    { type: 'callout', kind: 'key', title: 'Which loops can carry a forward current?', html: S`<p>A loop can carry a forward current through a diode only if (1) it contains a source that drives the current, and (2) it crosses no diode in its reverse direction (from cathode to anode). An ideal diode that conducts is a plain wire; one that blocks is an open gap.</p>` },
    // 3
    { type: 'steps', title: 'Exercise 4 (a): every loop through D1, starting from A', steps: [
      { do: S`$A \xrightarrow{D_1} P \xrightarrow{R} N \xrightarrow{D_3} A$`, why: S`D3 is crossed from N to A, its forward direction, but the loop contains no source: nothing drives a current around it. Not possible.` },
      { do: S`$A \xrightarrow{D_1} P \xrightarrow{D_2} B \xrightarrow{D_4} N \xrightarrow{D_3} A$`, why: S`P to B crosses D2 from its cathode to its anode, the reverse direction (and B to N crosses D4 backwards too). Blocked.` },
      { do: S`$A \xrightarrow{D_1} P \xrightarrow{R} N \xrightarrow{D_4} B \xrightarrow{v_s} A$`, why: S`D1 and D4 are both crossed forward, and the source closes the loop from B back to A. When A is positive ($v_s > 0$) the source drives a current around it: <b>the only loop that can carry D1's forward current</b>.` },
      { do: S`$A \xrightarrow{D_1} P \xrightarrow{D_2} B \xrightarrow{v_s} A$`, why: S`P to B crosses D2 in reverse. Blocked.` },
    ] },
    // 4
    { type: 'steps', title: 'Exercise 4 (b): the forward paths of D2, D3 and D4', steps: [
      { do: S`$D_1, D_4:\ A \xrightarrow{D_1} P \xrightarrow{R} N \xrightarrow{D_4} B \xrightarrow{v_s} A$`, why: S`Found in (a). Following D4 forward from N to B leads into the same loop, so D1 and D4 conduct together.` },
      { do: S`$D_2, D_3:\ B \xrightarrow{D_2} P \xrightarrow{R} N \xrightarrow{D_3} A \xrightarrow{v_s} B$`, why: S`Cross D2 forward from B to P. The only way back to B through the source runs down R and up through D3 to A. Following D3 forward gives the same loop.` },
      { do: S`$\text{2 distinct loops:}\ (D_1, D_4)\ \text{and}\ (D_2, D_3)$`, why: 'The four forward paths collapse to two loops. Each diode belongs to exactly one of them.' },
      { do: S`$D_1\ \text{and}\ D_2\ \text{never conduct at the same time}$`, why: S`They are in different loops, which need opposite source polarities. If both conducted, A and B would both be joined to P: the source would be short-circuited ($v_s = 0$).` },
    ] },
    // 5
    { type: 'figure', svg: STATE1_SVG, caption: S`Exercise 4 (c), state circuit 1: D1 and D4 forward biased (short lines), D2 and D3 reverse biased (open). The load current $i$ flows down through $R$.` },
    // 6
    { type: 'figure', svg: STATE2_SVG, caption: S`State circuit 2: D2 and D3 forward biased, D1 and D4 open. The load current $i$ still flows down through $R$, from P to N.` },
    // 7
    { type: 'guided', title: 'Your turn: the loops of D2', problem: S`Use the same bridge (Fig. 1). Start at node B and follow diode D2 in its forward direction.`, steps: [
      { prompt: 'Which loop through D2 can carry a forward current?', ask: { kind: 'choice', choices: [S`$B \xrightarrow{D_2} P \xrightarrow{R} N \xrightarrow{D_3} A \xrightarrow{v_s} B$`, S`$B \xrightarrow{D_2} P \xrightarrow{R} N \xrightarrow{D_4} B$`, S`$B \xrightarrow{D_2} P \xrightarrow{D_1} A \xrightarrow{v_s} B$`, S`$B \xrightarrow{D_2} P \xrightarrow{D_1} A \xrightarrow{D_3} N \xrightarrow{D_4} B$`], answer: 0 },
        hint: 'Reject a loop with no source, and a loop that crosses a diode from cathode to anode. P to A through D1 is backwards.', reveal: S`$B \to P \to N \to A \to B$: D2 and D3 forward, and the source closes the loop. The loop via D4 has no source; the other two cross D1 backwards.` },
      { prompt: 'Which other diode conducts together with D2?', ask: { kind: 'choice', choices: ['D3', 'D1', 'D4', 'none'], answer: 0 }, hint: 'Which diode is crossed on the way from N back to the source?', reveal: 'D3: the pair (D2, D3) is state 2.' },
      { prompt: 'In the state-2 circuit, which diodes are drawn as plain wires?', ask: { kind: 'choice', choices: ['D2 and D3', 'D1 and D4', 'D1 and D2', 'all four'], answer: 0 }, hint: 'Forward-biased diodes become wires, reverse-biased ones gaps.', reveal: 'D2 and D3 are wires; D1 and D4 are open.' },
      { prompt: 'In state 2, which way does the load current flow through R?', ask: { kind: 'choice', choices: ['from P to N, the same as in state 1', 'from N to P, opposite to state 1', 'no current flows in R', 'it alternates within the state'], answer: 0 }, hint: 'D2 delivers the current into P.', reveal: 'From P down to N: the load current never reverses.' },
    ], finale: 'The source current reverses between the states, but the load current keeps its direction: that is rectification.' },
    // 8
    { type: 'quiz', question: 'Can D1 and D2 conduct current at the same time?', choices: ['No: they belong to different loops, and both conducting would short-circuit the source', 'Yes: both cathodes are at P, so they always conduct together', 'Yes, but only during the positive half-cycle', 'Only if the load is removed'], answer: 0,
      explain: S`D1 needs $v_s > 0$ (state 1) and D2 needs $v_s < 0$ (state 2). With both on, A and B would both connect to P and force $v_s = 0$.` },
  ],
  lecture: [
    { say: 'Exercise 4 takes apart the bridge inside almost every mains adapter. The source v s joins node A on the left arm to node B on the right arm. Diodes D 1 and D 2 point up into the top rail P, diodes D 3 and D 4 point up out of the bottom rail N, and the load R sits between P and N.', show: 1 },
    { say: 'The source voltage v s is equal to the peak voltage V p times sine alpha. Careful: in this exercise alpha is the phase angle, omega 0 times t, running from 0 to 2 pi over one period.', show: { type: 'board', title: 'Exercise 4', tex: S`v_s = V_p\sin\alpha,\qquad \alpha = \omega_0 t` } },
    { say: 'The diodes are ideal: no forward voltage drop, no resistance, no leakage. A conducting diode is just a wire, and a blocking diode is just a gap.', write: { html: 'ideal diode: on = wire, off = gap' } },
    { say: 'The test for every loop: it can carry a forward current through diode D 1 only if it contains a source to drive the current, and it crosses no diode backwards, from cathode to anode.', write: { html: 'a loop conducts only if: it has a source · no diode crossed backwards' } },
    { say: 'Part a: list every loop that leaves node A forward through diode D 1. Follow each one on the bridge.', clear: true, show: 1 },
    { say: 'Loop one: from A through D 1 to P, down the load R to N, and back up through D 3 to A. D 3 is crossed forward, but there is no source in this loop, so nothing drives a current.', show: 3, step: 0 },
    { say: 'Loop two: from P through D 2 to B. That crosses D 2 from its cathode to its anode, backwards. Blocked.', step: 1 },
    { say: 'Loop three: through D 1 to P, down the load R to N, forward through D 4 to B, and through the source back to A. Every diode forward, and a source in the loop: this is the one.', step: 2 },
    { say: 'Loop four crosses D 2 backwards again. Blocked.', step: 3 },
    { say: 'Part b: do the same for the other diodes. Following D 4 forward lands in the loop you just found, so D 1 and D 4 conduct together.', show: 4, step: 0 },
    { say: 'Start at B and cross D 2 forward to P. The way back runs down the load R, up through D 3 to A, and through the source to B. D 3 gives the same loop.', step: 1 },
    { say: 'So the four forward paths collapse to just two distinct loops: D 1 with D 4, and D 2 with D 3.', step: 2 },
    { say: 'And D 1 and D 2 can never conduct together: they need opposite source polarities, and both on would short-circuit the source.', step: 3 },
    { say: 'Part c: draw each loop as a circuit. In state 1, D 1 and D 4 are forward biased, so they become plain wires; D 2 and D 3 are reverse biased and left open. The current leaves the plus terminal, runs through D 1 to P, down the load R, and back through D 4 to B.', clear: true, show: 5 },
    { say: 'In state 2 the roles swap: D 2 and D 3 are wires, D 1 and D 4 are open. The current now leaves the source at B, runs through D 2 to P, down the load R again, and back through D 3 to A.', show: 6 },
    { say: 'Look at the load in both pictures: the load current i flows down through R, from P to N, in both states. The source current reverses; the load current never does. That is rectification.', show: { type: 'board', title: 'Rectification', html: 'load current i: P → R → N in both states' } },
    { say: 'Your turn: trace the loops of diode D 2 yourself.', clear: true, show: 7 },
    { say: 'Well done. Every diode belongs to exactly one of the two loops.' },
    { say: 'One more question from part b.', show: 8 },
    { say: 'Right: D 1 and D 2 sit in different loops, so they take turns.' },
    { say: 'To sum up: state 1 is D 1 with D 4, state 2 is D 2 with D 3, and in both the load current i flows from P to N.', clear: true, show: { type: 'board', title: 'Two states', html: 'state 1: D1, D4 on · state 2: D2, D3 on · i always P → N' } },
  ],
};

// ───────────── Lesson 4 ─────────────

const KV = { z: 1, vs: 2, v: 3, R: 4, i: 5, Vp: 6, a: 7 };

const L_CURRENTS = {
  id: 'bridge-currents',
  title: 'The bridge in each state: load current by KVL',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 (d): in each state circuit, apply KVL around the conducting loop. The ideal diodes that conduct have no voltage across them, so the load sees the source directly, once with the + terminal at P (state 1), once with the − terminal at P (state 2). The conducting diodes are in series with the load, so their forward currents are the load current.</p>` },
    // 1
    { type: 'figure', svg: STATE1_SVG, caption: 'State circuit 1: D1 and D4 conduct.' },
    // 2
    { type: 'derive', symbolic: true, title: 'State 1: KVL around the loop A → P → N → B → A', colors: KV, steps: [
      { kind: 'sub', label: 'Ideal conducting diodes: no voltage across them', from: S`\T{d-1}{v_{D1}} + v + \T{d-2}{v_{D4}} - v_s = 0\qquad v_{D1} = v_{D4} = \T{z-1}{0}`, to: S`\T{z-1}{0} + v + \T{z-2}{0} - v_s = 0`, map: { 'z-1': ['z-1', 'z-2'] }, arrows: { 'z-1': 'ideal diode: 0 V' },
        why: S`Going round the loop, the drops across D1, the load ($v$) and D4 add up to the source voltage: drops minus the rise $v_s$ is zero.` },
      { kind: 'calc', label: 'Drop the zeros', to: S`v - v_s = 0`, why: 'Adding 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $+\,v_s$`, from: S`v \T{vs-1}{- v_s} = 0`, to: S`v = \T{vs-1}{v_s}`, arrows: { 'vs-1': '+v_s on both sides' }, why: S`$-v_s + v_s = 0$ on the left, $0 + v_s$ on the right. The load sees the source.` },
      { kind: 'sub', label: S`Ohm's law: $v = R\,i$`, from: S`\T{v-x}{v} = v_s\qquad v = \T{v-1}{R\,i}`, to: S`\T{v-1}{R\,i} = v_s`, arrows: { 'v-1': 'v = R i' }, why: 'The load is a resistor.' },
      { kind: 'both', label: S`Both sides $\div R$`, to: S`\frac{R\,i}{R} = \frac{v_s}{R}`, why: S`To free $i$, undo the multiplication by $R$.` },
      { kind: 'cancel', label: S`$R/R = 1$`, from: S`\frac{\T{R-1}{R}\,i}{\T{R-2}{R}} = \frac{v_s}{R}`, to: S`i = \frac{v_s}{R}`, why: S`$R$ on top and $R$ below divide to 1, and $1\cdot i = i$.` },
      { kind: 'sub', label: S`$v_s = V_p\sin\alpha$`, from: S`i = \frac{\T{vs-x}{v_s}}{R}\qquad v_s = \T{vs-2}{V_p\sin\alpha}`, to: S`i = \frac{\T{vs-2}{V_p\sin\alpha}}{R}`, arrows: { 'vs-2': 'v_s' }, why: 'The source waveform.' },
      { kind: 'result', label: S`Write it as $\frac{V_p}{R}$ times $\sin\alpha$`, to: S`i = \frac{V_p}{R}\sin\alpha`, why: S`$\frac{a\cdot b}{c} = \frac{a}{c}\cdot b$. The diode currents: $i_{D1} = i_{D4} = i$ (one series loop).` },
    ] },
    // 3
    { type: 'derive', title: S`With numbers: Exercise 4 values at $\alpha = \pi/6$`, given: S`\T{Vp-0}{V_p} = 230\sqrt2 = 325.3\text{ V},\quad \T{R-0}{R} = 50\ \Omega,\quad \T{a-0}{\alpha} = \tfrac{\pi}{6}`, colors: KV, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`i = \frac{\T{Vp-x}{V_p}}{\T{R-x}{R}}\sin\T{a-x}{\alpha}\qquad V_p = \T{Vp-1}{325.3},\ R = \T{R-1}{50},\ \alpha = \T{a-1}{\tfrac{\pi}{6}}`, to: S`i = \frac{\T{Vp-1}{325.3}}{\T{R-1}{50}}\sin\T{a-1}{\tfrac{\pi}{6}}`, arrows: { 'Vp-1': 'V_p', 'R-1': 'R', 'a-1': 'α' }, why: S`$\alpha = \pi/6$ is in the positive half-cycle, where state 1 holds.` },
      { kind: 'calc', label: S`$325.3 \div 50$`, to: S`i = 6.505\sin\tfrac{\pi}{6}`, why: S`$V_p/R = 6.505$ A is the peak load current.` },
      { kind: 'calc', label: S`$\sin\tfrac{\pi}{6} = 0.5$`, to: S`i = 6.505\cdot 0.5`, why: S`$\pi/6 = 30^\circ$.` },
      { kind: 'result', label: S`$6.505\cdot 0.5$`, to: S`i = 3.253\text{ A}`, why: 'Positive, so D1 and D4 really carry forward current here.' },
      { kind: 'check', label: S`KVL: $R\,i = v_s$?`, from: S`R\,i = v_s`, to: S`50\cdot 3.253 = 162.6\text{ V} = 325.3\sin\tfrac{\pi}{6}\ \checkmark`, why: 'The load voltage equals the source voltage at that angle.' },
    ] },
    // 4
    { type: 'figure', svg: STATE2_SVG, caption: 'State circuit 2: D2 and D3 conduct.' },
    // 5
    { type: 'derive', symbolic: true, title: 'State 2: KVL around the loop B → P → N → A → B', colors: KV, steps: [
      { kind: 'sub', label: 'Ideal conducting diodes: no voltage across them', from: S`\T{d-1}{v_{D2}} + v + \T{d-2}{v_{D3}} + v_s = 0\qquad v_{D2} = v_{D3} = \T{z-1}{0}`, to: S`\T{z-1}{0} + v + \T{z-2}{0} + v_s = 0`, map: { 'z-1': ['z-1', 'z-2'] }, arrows: { 'z-1': 'ideal diode: 0 V' },
        why: S`This loop leaves through the source from A to B, its + to its − terminal: another drop of $v_s$. So all four drops add to zero.` },
      { kind: 'calc', label: 'Drop the zeros', to: S`v + v_s = 0`, why: 'Adding 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $-\,v_s$`, from: S`v \T{vs-1}{+ v_s} = 0`, to: S`v = \T{vs-1}{-v_s}`, arrows: { 'vs-1': '−v_s on both sides' }, why: S`$+v_s - v_s = 0$ on the left. The load sees the source turned upside down.` },
      { kind: 'sub', label: S`Ohm's law: $v = R\,i$`, from: S`\T{v-x}{v} = -v_s\qquad v = \T{v-1}{R\,i}`, to: S`\T{v-1}{R\,i} = -v_s`, arrows: { 'v-1': 'v = R i' }, why: 'Same load, same law.' },
      { kind: 'both', label: S`Both sides $\div R$`, to: S`\frac{R\,i}{R} = -\frac{v_s}{R}`, why: S`Undo the multiplication by $R$.` },
      { kind: 'cancel', label: S`$R/R = 1$`, from: S`\frac{\T{R-1}{R}\,i}{\T{R-2}{R}} = -\frac{v_s}{R}`, to: S`i = -\frac{v_s}{R}`, why: S`$\frac RR = 1$.` },
      { kind: 'sub', label: S`$v_s = V_p\sin\alpha$`, from: S`i = -\frac{\T{vs-x}{v_s}}{R}\qquad v_s = \T{vs-2}{V_p\sin\alpha}`, to: S`i = -\frac{\T{vs-2}{V_p\sin\alpha}}{R}`, arrows: { 'vs-2': 'v_s' }, why: 'The source waveform.' },
      { kind: 'result', label: S`Write it as $-\frac{V_p}{R}$ times $\sin\alpha$`, to: S`i = -\frac{V_p}{R}\sin\alpha`, why: S`Now $i_{D2} = i_{D3} = i$. This is positive when $\sin\alpha < 0$, in the negative half-cycle.` },
    ] },
    // 6
    { type: 'derive', title: S`With numbers: Exercise 4 values at $\alpha = 7\pi/6$`, given: S`\T{Vp-0}{V_p} = 325.3\text{ V},\quad \T{R-0}{R} = 50\ \Omega,\quad \T{a-0}{\alpha} = \tfrac{7\pi}{6}`, colors: KV, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`i = -\frac{\T{Vp-x}{V_p}}{\T{R-x}{R}}\sin\T{a-x}{\alpha}\qquad V_p = \T{Vp-1}{325.3},\ R = \T{R-1}{50},\ \alpha = \T{a-1}{\tfrac{7\pi}{6}}`, to: S`i = -\frac{\T{Vp-1}{325.3}}{\T{R-1}{50}}\sin\T{a-1}{\tfrac{7\pi}{6}}`, arrows: { 'Vp-1': 'V_p', 'R-1': 'R', 'a-1': 'α' }, why: S`$7\pi/6 = 210^\circ$ is in the negative half-cycle.` },
      { kind: 'calc', label: S`$325.3 \div 50$`, to: S`i = -6.505\sin\tfrac{7\pi}{6}`, why: 'The same peak current as in state 1.' },
      { kind: 'calc', label: S`$\sin\tfrac{7\pi}{6} = -0.5$`, to: S`i = -6.505\cdot(-0.5)`, why: S`$210^\circ$ is $30^\circ$ past $180^\circ$: the sine is $-\sin 30^\circ$.` },
      { kind: 'result', label: 'Minus times minus is plus', to: S`i = 3.253\text{ A}`, why: 'Positive: D2 and D3 really carry forward current here, and the load current has the same direction as in state 1.' },
      { kind: 'check', label: S`KVL: $R\,i = -v_s$?`, from: S`R\,i = -v_s`, to: S`50\cdot 3.253 = 162.6\text{ V} = -325.3\sin\tfrac{7\pi}{6}\ \checkmark`, why: 'The load voltage is the source voltage turned upside down.' },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: currents in a 170 V bridge', problem: S`The same bridge with $V_p = 170$ V and $R = 34\ \Omega$. Find the peak load current, and the load current in state 1 at $\alpha = \pi/4$ and in state 2 at $\alpha = 5\pi/3$.`, steps: [
      { prompt: S`Peak load current $V_p/R$, in A.`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: 'V_p/R =' }, hint: S`$170 / 34$.`, reveal: S`$V_p/R = 5$ A.` },
      { prompt: S`State 1 at $\alpha = \pi/4$: $i = \frac{V_p}{R}\sin\alpha$, in A.`, ask: { kind: 'numeric', answer: '5*sin(pi/4)', tol: 0.01, label: 'i =' }, hint: S`$\sin\frac{\pi}{4} = 0.7071$.`, reveal: S`$i = 5\cdot 0.7071 = 3.536$ A.` },
      { prompt: S`State 2 at $\alpha = 5\pi/3$: $i = -\frac{V_p}{R}\sin\alpha$, in A.`, ask: { kind: 'numeric', answer: '-5*sin(5*pi/3)', tol: 0.01, label: 'i =' }, hint: S`$\sin\frac{5\pi}{3} = -0.8660$ ($300^\circ$).`, reveal: S`$i = -5\cdot(-0.8660) = 4.330$ A.` },
      { prompt: S`Forward current of D3 at $\alpha = 5\pi/3$, in A.`, ask: { kind: 'numeric', answer: '-5*sin(5*pi/3)', tol: 0.01, label: 'i_D3 =' }, hint: 'D3 is in series with the load in state 2.', reveal: S`$i_{D3} = i = 4.330$ A.` },
    ], finale: S`Check: $R\,i = 34\cdot 4.330 = 147.2$ V $= -170\sin\frac{5\pi}{3}$ ✓.` },
    // 8
    { type: 'quiz', question: 'In state 1, how is the forward current of D1 related to the load current i?', choices: [S`$i_{D1} = i$`, S`$i_{D1} = i/2$`, S`$i_{D1} = 0$`, S`$i_{D1} = -i$`], answer: 0,
      explain: 'D1, the load and D4 form one series loop, so the same current flows through all of them.' },
  ],
  lecture: [
    { say: 'Part d of Exercise 4: what current flows through the load in each state? Here is state 1: D 1 and D 4 are wires, D 2 and D 3 are open.', show: 1 },
    { say: 'Walk around the loop and add the voltage drops: across D 1, across the load v, across D 4, minus the source voltage v s. They add to zero. Ideal conducting diodes have no voltage across them, so put 0 for both.', show: 2, step: 0,
      moves: { 'z-1': 'A 0 goes in for each diode voltage.' } },
    { say: 'The zeros drop out: the load voltage v minus the source voltage v s is 0.', step: 1 },
    { say: 'Add the source voltage v s to both sides. The load voltage v is equal to the source voltage v s.', step: 2,
      moves: { 'vs-1': 'The minus v s crosses to the right side and arrives as plus v s.' } },
    { say: 'By Ohm\'s law, the load voltage v is the resistance R times the load current i.', step: 3,
      moves: { 'v-1': 'R times i takes the place of the load voltage v.' } },
    { say: 'Divide both sides by the resistance R.', step: 4 },
    { say: 'R over R is 1, so the load current i is equal to the source voltage v s divided by R.', step: 5 },
    { say: 'Put in the source: the source voltage v s is V p times sine alpha.', step: 6,
      moves: { 'vs-2': 'V p sine alpha takes the place of the source voltage v s.' } },
    { say: 'So in state 1 the load current i is V p over R, times sine alpha. D 1, the load and D 4 are one series loop, so both diode currents are this same current i.', step: 7 },
    { say: 'With the exercise numbers: a peak voltage V p of 325.3 volts, a load resistance R of 50 ohms, at the phase angle alpha of pi over 6.', clear: true, show: 3, step: 0,
      moves: { 'Vp-1': '325.3 volts comes in for the peak voltage V p.', 'R-1': '50 ohms comes in for the resistance R.', 'a-1': 'Pi over 6 comes in for the phase angle alpha.' } },
    { say: '325.3 divided by 50 is 6.505 amps: the peak load current.', step: 1 },
    { say: 'The sine of pi over 6 is one half.', step: 2 },
    { say: 'So the load current i is 3.253 amps, positive, as a forward current must be.', step: 3 },
    { say: 'Check: the resistance R times the current i is 162.6 volts, exactly the source voltage at that angle.', step: 4 },
    { say: 'State 2: D 2 and D 3 are the wires. Walk around this loop the same way. This time the loop goes through the source from A to B, from plus to minus, so the source voltage v s is one more drop.', clear: true, show: 4 },
    { say: 'Put 0 for the two ideal diode voltages.', show: 5, step: 0,
      moves: { 'z-1': 'A 0 goes in for each diode voltage.' } },
    { say: 'Drop the zeros: the load voltage v plus the source voltage v s is 0.', step: 1 },
    { say: 'Subtract the source voltage v s from both sides: the load voltage v is minus v s.', step: 2,
      moves: { 'vs-1': 'The plus v s crosses to the right and arrives as minus v s.' } },
    { say: 'Ohm again: the load voltage v is the resistance R times the load current i.', step: 3,
      moves: { 'v-1': 'R times i takes the place of the load voltage v.' } },
    { say: 'Divide both sides by R.', step: 4 },
    { say: 'R over R is 1: the load current i is minus the source voltage v s over R.', step: 5 },
    { say: 'Put in the source voltage v s, V p sine alpha.', step: 6,
      moves: { 'vs-2': 'V p sine alpha takes the place of the source voltage v s.' } },
    { say: 'In state 2 the load current i is minus V p over R, times sine alpha. Now the diode currents of D 2 and D 3 equal this current i.', step: 7 },
    { say: 'Numbers again, at the phase angle alpha of 7 pi over 6, in the negative half-cycle.', clear: true, show: 6, step: 0,
      moves: { 'Vp-1': '325.3 volts comes in for the peak voltage V p.', 'R-1': '50 ohms comes in for the resistance R.', 'a-1': '7 pi over 6 comes in for the phase angle alpha.' } },
    { say: '325.3 divided by 50 is 6.505 amps, the same peak current.', step: 1 },
    { say: 'The sine of 7 pi over 6 is minus one half.', step: 2 },
    { say: 'Minus times minus: the load current i is plus 3.253 amps. Positive, so state 2 is the right state at this angle.', step: 3 },
    { say: 'Check: the resistance R times the current i, 162.6 volts, is the source voltage turned upside down.', step: 4 },
    { say: 'Your turn: the same bridge with a 170 volt peak and a 34 ohm load.', clear: true, show: 7 },
    { say: 'Well done. Each formula belongs to its own state, and in its own state it gives a positive current.' },
    { say: 'And the diode currents?', show: 8 },
    { say: 'Right: one series loop, one current.' },
    { say: 'To sum up: in state 1 the load current i is V p over R times sine alpha; in state 2 it is minus V p over R times sine alpha; and the conducting diodes carry that same current i.', clear: true,
      show: { type: 'board', title: 'Load current', tex: S`\text{state 1: } i = \frac{V_p}{R}\sin\alpha,\qquad \text{state 2: } i = -\frac{V_p}{R}\sin\alpha` } },
  ],
};

// ───────────── Lesson 5 ─────────────

const BRIDGE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'The bridge over one period (Exercise 4 values)',
  functions: [{ expr: '325.3*sin(pi*x)', label: '$v_s$', dash: true }, { expr: '325.3*abs(sin(pi*x))', label: '$v$' }, { expr: '-390 + 50*(sin(pi*x) > 0)', label: 'D1, D4 on' }, { expr: '-470 + 50*(sin(pi*x) < 0)', label: 'D2, D3 on' }],
  params: { a: { min: 0, max: 2, value: 0, step: 0.01, label: S`phase angle $\alpha/\pi$` } },
  points: [{ x: 'a', y: '325.3*sin(pi*a)' }, { x: 'a', y: '325.3*abs(sin(pi*a))' }],
  vlines: ['a'], animate: { param: 'a', from: 0, to: 2, duration: 6000 },
  xlim: [0, 2], ylim: [-490, 380], xlabel: 'α / π', ylabel: 'V',
  readout: S`$\alpha = {{a}}\pi$: state {{1 + (sin(pi*a) < 0)}}; $v_s = {{325.3*sin(pi*a)}}$ V, $v = {{325.3*abs(sin(pi*a))}}$ V, $i = v/R = {{6.505*abs(sin(pi*a))}}$ A.`,
} };

const IV = { i: 1, k: 2, s: 3 };

const L_WAVES = {
  id: 'bridge-waveforms',
  title: 'The bridge over one period: phase intervals and waveforms',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 (e): each state circuit exists only while its diodes carry a positive forward current. Solving $i > 0$ for each state gives its phase interval, and then the five waveforms (diode states, source voltage, load voltage, load current) can be drawn vertically aligned over $0 \le \alpha < 2\pi$.</p>` },
    // 1
    { type: 'derive', title: 'Exercise 4 (e): when does each state exist?', colors: IV, steps: [
      { kind: 'start', label: 'State 1 needs a positive diode current', from: S`i = \frac{V_p}{R}\sin\alpha`, to: S`\T{k-1}{\frac{V_p}{R}}\sin\alpha > 0`, why: 'A diode conducts only forward: its current must be positive.' },
      { kind: 'both', label: S`Both sides $\div \frac{V_p}{R}$ (positive: $>$ stays)`, to: S`\sin\alpha > 0`, why: S`$V_p$ and $R$ are both positive. Dividing by a positive number keeps the direction of the inequality; $0$ divided by anything is $0$.` },
      { kind: 'result', label: 'Sine is positive in the first two quadrants', to: S`0 < \alpha < \pi`, why: 'State 1 (D1, D4) lasts the whole positive half-cycle.' },
      { kind: 'start', label: 'State 2 needs a positive diode current too', from: S`i = -\frac{V_p}{R}\sin\alpha`, to: S`\T{k-2}{-\frac{V_p}{R}}\sin\alpha > 0`, why: 'The same condition, with the state-2 current.' },
      { kind: 'both', label: S`Both sides $\div \left(-\frac{V_p}{R}\right)$ (negative: $>$ flips to $<$)`, to: S`\sin\alpha < 0`, why: S`Dividing by a negative number reverses the inequality (as $2 > 1$ but $-2 < -1$).` },
      { kind: 'result', label: 'Sine is negative in the last two quadrants', to: S`\pi < \alpha < 2\pi`, why: 'State 2 (D2, D3) lasts the whole negative half-cycle. The two states take turns, with no gap and no overlap.' },
    ] },
    // 2
    BRIDGE_PLOT,
    // 3
    { type: 'figure', svg: STATE1_SVG, caption: S`State 1, $0 < \alpha < \pi$.` },
    // 4
    { type: 'figure', svg: STATE2_SVG, caption: S`State 2, $\pi < \alpha < 2\pi$.` },
    // 5
    { type: 'figure', svg: WAVES_SVG, caption: S`Exercise 4, Fig. 4: the five waveforms, aligned at $\pi$ and $2\pi$. The load voltage is $v = |V_p\sin\alpha|$ and the load current $i = v/R$.` },
    // 6
    { type: 'guided', title: 'Your turn: read the bridge at any angle', problem: S`The bridge with $V_p = 170$ V and $R = 34\ \Omega$ (so $V_p/R = 5$ A).`, steps: [
      { prompt: S`Which state holds at $\alpha = 4\pi/3$?`, ask: { kind: 'choice', choices: ['state 2 (D2, D3 on)', 'state 1 (D1, D4 on)', 'both', 'neither'], answer: 0 }, hint: S`Is $4\pi/3$ between $0$ and $\pi$, or between $\pi$ and $2\pi$?`, reveal: S`$\pi < \frac{4\pi}{3} < 2\pi$: state 2.` },
      { prompt: S`Load voltage $v$ at $\alpha = 4\pi/3$, in V.`, ask: { kind: 'numeric', answer: '-170*sin(4*pi/3)', tol: 0.01, label: 'v =' }, hint: S`In state 2, $v = -v_s = -170\sin\frac{4\pi}{3}$, and $\sin\frac{4\pi}{3} = -0.8660$.`, reveal: S`$v = 147.2$ V.` },
      { prompt: S`Load current $i$ at $\alpha = 3\pi/2$, in A.`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: 'i =' }, hint: S`$i = -5\sin\frac{3\pi}{2}$ and $\sin\frac{3\pi}{2} = -1$.`, reveal: S`$i = 5$ A, the peak of the second hump.` },
      { prompt: S`Is D1 on or off at $\alpha = 3\pi/2$?`, ask: { kind: 'choice', choices: ['off', 'on'], answer: 0 }, hint: 'D1 belongs to state 1.', reveal: 'Off: in the negative half-cycle D2 and D3 conduct.' },
    ], finale: S`On the aligned graphs: $3\pi/2$ is in the second half, where the D2, D3 trace is on and $v$, $i$ have their second hump.` },
  ],
  lecture: [
    { say: 'Part e of Exercise 4: the formulas are known, but when does each state actually happen? The goal is this page of five aligned graphs.', show: 5 },
    { say: 'A diode conducts only forward, so its current must be positive. For state 1: V p over R, times sine alpha, is greater than 0.', clear: true, show: 1, step: 0 },
    { say: 'V p over R is positive, so dividing by it keeps the inequality: sine alpha is greater than 0.', step: 1 },
    { say: 'Sine is positive in the first two quadrants: state 1 lasts from alpha 0 to pi.', step: 2 },
    { say: 'For state 2: minus V p over R, times sine alpha, is greater than 0.', step: 3 },
    { say: 'Divide by minus V p over R. Dividing by a negative number flips the inequality: sine alpha is less than 0.', step: 4 },
    { say: 'Sine is negative in the last two quadrants: state 2 lasts from pi to 2 pi. The states take turns, with no gap and no overlap.', step: 5 },
    { say: 'Now watch one period run. The dashed line is the source voltage v s, the solid line the load voltage v, and below them the two diode traces.', clear: true, show: 2 },
    { say: 'From alpha 0 to pi: state 1. D 1 and D 4 conduct, and the load voltage v follows the positive source.', show: 3, set: { a: 0.5 } },
    { say: 'Past pi the source goes negative. D 1 and D 4 switch off, D 2 and D 3 switch on: state 2. The source is connected the other way round, so the load voltage v is still positive.', show: 4, set: { a: 1.5 } },
    { say: 'Now all of it on one page, aligned at pi and 2 pi: the two diode pairs take turns, the source v s is a full sine, and the load voltage v and the load current i are two positive humps, peaking at V p and at V p over R. That is the answer to part e.', clear: true, show: 5 },
    { say: 'And the load current i is the load voltage v divided by the resistance R: the same two humps, with a peak of V p over R.', write: S`i = \frac{v}{R} = \frac{V_p}{R}\,|\sin\alpha|` },
    { say: 'Your turn: read the bridge at a few phase angles.', show: 6 },
    { say: 'Well done. First find the state from the half-cycle, then use that state\'s formula.' },
    { say: 'To sum up: state 1 runs from 0 to pi, state 2 from pi to 2 pi, and the load voltage v is the absolute value of V p sine alpha.', clear: true,
      show: { type: 'board', title: 'One period', tex: S`0 < \alpha < \pi:\ \text{state 1},\qquad \pi < \alpha < 2\pi:\ \text{state 2},\qquad v = |V_p\sin\alpha|` } },
  ],
};

// ───────────── Lesson 6 ─────────────

const FULL_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'From half-wave to full-wave: fold the negative half up',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_s$', dash: true }, { expr: '325.3*(max(sin(x*pi/180), 0) + k*max(-sin(x*pi/180), 0))', label: '$v$' }],
  params: { k: { min: 0, max: 1, value: 0, step: 0.01, label: 'negative half folded up (0 = half-wave, 1 = full-wave)' } },
  hlines: ['103.5*(1 + k)'], animate: { param: 'k', from: 0, to: 1, duration: 4000 },
  xlim: [0, 720], ylim: [-400, 400], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`Average output (the horizontal line): {{103.5*(1 + k)}} V. Half-wave $V_m/\pi = 103.5$ V, full-wave $2V_m/\pi = 207.1$ V.`,
} };

const SQ_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'The square of the full-wave output and its mean',
  functions: [{ expr: '(325.3*abs(sin(x*pi/180))).^2/1000', label: S`$v^2$ (in $10^3$ V$^2$)` }],
  hlines: [52.9], xlim: [0, 360], ylim: [0, 115], xlabel: 'ωt (°)',
  readout: S`$v^2$ peaks at $V_m^2 = 105.8\cdot 10^3$ V$^2$; its mean (the line) is half of that, $52.9\cdot 10^3$ V$^2$, and $\sqrt{52\,900} = 230$ V.`,
} };

const FA = { v: 1, Vm: 2, c: 3 };
const FR = { v: 1, Vm: 2, h: 3, s: 4, p: 5 };

const L_FULL = {
  id: 'full-wave-values',
  title: 'The full-wave rectifier: average and RMS voltage',
  blocks: [
    // 0
    { type: 'text', html: S`<p>The bridge turns $v_s = V_m\sin\omega t$ into $v = |V_m\sin\omega t|$: two equal humps per source period, so the output repeats every $\pi$. Its average and RMS values follow from one hump. (The slides write $V_m$ for the peak; Exercise 4 calls it $V_p$.)</p>` },
    // 1
    FULL_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'Average output of the full-wave rectifier', colors: FA, steps: [
      { kind: 'start', label: S`Average over one hump: the output repeats every $\pi$`, from: S`V_{avg} = \frac{1}{T}\int_0^T v\,\mathrm dt`, to: S`V_{avg} = \frac{1}{\pi}\int_0^{\pi} v\,\mathrm d(\omega t)`,
        why: S`Both humps are identical, so the average over one hump (length $\pi$ in angle) is the average over the whole period.` },
      { kind: 'sub', label: S`On the first hump $v = V_m\sin\omega t$`, from: S`V_{avg} = \frac{1}{\pi}\int_0^{\pi} \T{v-x}{v}\,\mathrm d(\omega t)\qquad v = \T{v-1}{V_m\sin\omega t}`, to: S`V_{avg} = \frac{1}{\pi}\int_0^{\pi} \T{v-1}{V_m\sin\omega t}\,\mathrm d(\omega t)`, arrows: { 'v-1': 'state 1: v = v_s' }, why: S`From $0$ to $\pi$ the bridge is in state 1 and the load sees the source.` },
      { kind: 'factor', label: S`Pull the constant $V_m$ out of the integral`, from: S`V_{avg} = \frac{1}{\pi}\int_0^{\pi} \T{Vm-1}{V_m}\sin\omega t\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{1}{\pi}\cdot\T{Vm-1}{V_m}\int_0^{\pi}\sin\omega t\,\mathrm d(\omega t)`, arrows: { 'Vm-1': 'constant out' }, why: S`$\int c\,f = c\int f$.` },
      { kind: 'calc', label: S`$\frac{1}{\pi}\cdot V_m = \frac{V_m}{\pi}$`, to: S`V_{avg} = \frac{\T{Vm-1}{V_m}}{\pi}\int_0^{\pi}\sin\omega t\,\mathrm d(\omega t)`, arrows: { 'Vm-1': 'into the numerator' }, why: 'The number goes on top of the fraction.' },
      { kind: 'calculus', label: S`Antiderivative of $\sin$ is $-\cos$`, to: S`V_{avg} = \frac{V_m}{\pi}\Big[-\cos\omega t\Big]_0^{\pi}`, why: S`$\frac{\mathrm d}{\mathrm dx}(-\cos x) = \sin x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{avg} = \frac{V_m}{\pi}\big(-\cos\pi - (-\cos 0)\big)`, why: S`$F(\pi) - F(0)$ with $F = -\cos$.` },
      { kind: 'calc', label: S`$\cos\pi = -1$ and $\cos 0 = 1$`, from: S`V_{avg} = \frac{V_m}{\pi}\big(-\T{c-1}{\cos\pi} - (-\T{c-2}{\cos 0})\big)`, to: S`V_{avg} = \frac{V_m}{\pi}\big(-(\T{c-1}{-1}) - (-\T{c-2}{1})\big)`, arrows: { 'c-1': 'cos π = −1', 'c-2': 'cos 0 = 1' }, why: 'The unit-circle values.' },
      { kind: 'calc', label: S`$-(-1) = 1$, twice`, to: S`V_{avg} = \frac{V_m}{\pi}(1 + 1)`, why: 'Minus a minus is a plus.' },
      { kind: 'calc', label: S`$1 + 1 = 2$`, to: S`V_{avg} = \frac{V_m}{\pi}\cdot 2`, why: 'The area of one sine hump.' },
      { kind: 'result', label: 'Multiply the 2 into the numerator', to: S`V_{avg} = \frac{2V_m}{\pi}`, why: S`Twice the half-wave average $V_m/\pi$: $\approx 0.637\,V_m$.` },
    ] },
    // 3
    { type: 'derive', title: 'With numbers: full-wave rectifier on the 230 V mains', given: S`\T{Vm-0}{V_m} = 325.3\text{ V}`, colors: FA, steps: [
      { kind: 'sub', label: S`Put $V_m$ into $V_{avg} = 2V_m/\pi$`, from: S`V_{avg} = \frac{2\,\T{Vm-x}{V_m}}{\pi}\qquad V_m = \T{Vm-1}{325.3}`, to: S`V_{avg} = \frac{2\cdot\T{Vm-1}{325.3}}{\pi}`, arrows: { 'Vm-1': 'V_m = 325.3 V' }, why: S`$V_m = \sqrt2\cdot 230$ V.` },
      { kind: 'calc', label: S`$650.5 \div 3.1416$`, to: S`V_{avg} = 207.1\text{ V}`, why: S`$2\cdot 325.3 = 650.5$: twice the half-wave $103.5$ V.` },
      { kind: 'check', label: S`Back: $V_m = \pi V_{avg}/2$?`, from: S`V_m = \frac{\pi\,V_{avg}}{2}`, to: S`V_m = \frac{3.1416\cdot 207.1}{2} = 325.3\text{ V}\ \checkmark`, why: 'Undoing both operations returns the peak.' },
    ] },
    // 4
    SQ_PLOT,
    // 5
    { type: 'derive', symbolic: true, title: 'RMS value of the full-wave output', colors: FR, steps: [
      { kind: 'start', label: S`One period in the angle $\omega t$`, from: S`V_{RMS} = \sqrt{\frac{1}{T}\int_0^T v^2\,\mathrm dt}`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} v^2\,\mathrm d(\omega t)}`, why: S`Square, average over one period ($2\pi$ in angle), take the root.` },
      { kind: 'sub', label: S`$v^2 = |V_m\sin\omega t|^2 = (V_m\sin\omega t)^2$`, from: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} \T{v-x}{v^2}\,\mathrm d(\omega t)}\qquad v^2 = \T{v-1}{(V_m\sin\omega t)^2}`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} \T{v-1}{(V_m\sin\omega t)^2}\,\mathrm d(\omega t)}`, arrows: { 'v-1': '|x|² = x²' },
        why: 'Squaring removes the sign: the folded hump squares to the same shape as the original. So the full-wave output has the RMS value of the sine itself.' },
      { kind: 'expand', label: S`$(V_m\sin\omega t)^2 = V_m^2\sin^2\omega t$`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} V_m^2\sin^2\omega t\,\mathrm d(\omega t)}`, why: S`$(ab)^2 = a^2b^2$.` },
      { kind: 'factor', label: S`Pull the constant $V_m^2$ out of the integral`, from: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} \T{Vm-1}{V_m^2}\sin^2\omega t\,\mathrm d(\omega t)}`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot\T{Vm-1}{V_m^2}\int_0^{2\pi}\sin^2\omega t\,\mathrm d(\omega t)}`, arrows: { 'Vm-1': 'constant out' }, why: S`$V_m^2$ does not depend on $\omega t$.` },
      { kind: 'sub', label: S`Identity: $\sin^2 x = \frac{1 - \cos 2x}{2}$`, from: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\int_0^{2\pi}\T{s-x}{\sin^2\omega t}\,\mathrm d(\omega t)}\qquad \sin^2 x = \T{s-1}{\frac{1 - \cos 2x}{2}}`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\int_0^{2\pi}\T{s-1}{\frac{1 - \cos 2\omega t}{2}}\,\mathrm d(\omega t)}`, arrows: { 's-1': 'sin² = (1 − cos 2x)/2' },
        why: S`From $\cos 2x = 1 - 2\sin^2 x$. A $\sin^2$ cannot be integrated directly; a cosine can.` },
      { kind: 'factor', label: S`Pull the $\frac12$ out of the integral`, from: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\int_0^{2\pi}\frac{1 - \cos 2\omega t}{\T{h-1}{2}}\,\mathrm d(\omega t)}`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\cdot\T{h-1}{\frac12}\int_0^{2\pi}(1 - \cos 2\omega t)\,\mathrm d(\omega t)}`, arrows: { 'h-1': '½ out' }, why: S`Dividing by 2 is multiplying by the constant $\frac12$.` },
      { kind: 'calculus', label: 'Integrate term by term', to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\cdot\frac12\Big[\omega t - \frac{\sin 2\omega t}{2}\Big]_0^{2\pi}}`, why: S`$\int 1 = \omega t$; $\int\cos 2\omega t = \frac{\sin 2\omega t}{2}$, because the derivative of $\sin 2x$ is $2\cos 2x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\cdot\frac12\Big(\Big(2\pi - \frac{\sin 4\pi}{2}\Big) - \Big(0 - \frac{\sin 0}{2}\Big)\Big)}`, why: S`At $2\pi$: $2\cdot 2\pi = 4\pi$ inside the sine. At $0$: everything is $0$.` },
      { kind: 'calc', label: S`$\sin 4\pi = 0$ and $\sin 0 = 0$`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\cdot\frac12\big((2\pi - 0) - (0 - 0)\big)}`, why: 'The sine is zero at every whole multiple of π.' },
      { kind: 'calc', label: S`The bracket is $2\pi$`, to: S`V_{RMS} = \sqrt{\frac{1}{2\pi}\cdot V_m^2\cdot\frac12\cdot 2\pi}`, why: S`$(2\pi - 0) - (0 - 0) = 2\pi$.` },
      { kind: 'calc', label: 'Multiply into one fraction', to: S`V_{RMS} = \sqrt{\frac{2\pi\,V_m^2}{2\cdot 2\pi}}`, why: S`Tops multiply: $1\cdot V_m^2\cdot 1\cdot 2\pi$; bottoms multiply: $2\pi\cdot 2$.` },
      { kind: 'cancel', label: S`Cancel $2\pi$`, from: S`V_{RMS} = \sqrt{\frac{\T{p-1}{2\pi}\,V_m^2}{2\cdot\T{p-2}{2\pi}}}`, to: S`V_{RMS} = \sqrt{\frac{V_m^2}{2}}`, why: S`The mean of $v^2$ is half its peak $V_m^2$: the line in the graph.` },
      { kind: 'calc', label: 'Root of a fraction: root on top over root below', to: S`V_{RMS} = \frac{\sqrt{V_m^2}}{\sqrt2}`, why: S`$\sqrt{a/b} = \sqrt a/\sqrt b$.` },
      { kind: 'result', label: S`$\sqrt{V_m^2} = V_m$`, to: S`V_{RMS} = \frac{V_m}{\sqrt2}`, why: S`$V_m > 0$. The full-wave output has the same RMS value as the sine: $\approx 0.707\,V_m$.` },
    ] },
    // 6
    { type: 'derive', title: 'With numbers: the RMS value on the 230 V mains', given: S`\T{Vm-0}{V_m} = 325.3\text{ V}`, colors: FR, steps: [
      { kind: 'sub', label: S`Put $V_m$ into $V_{RMS} = V_m/\sqrt2$`, from: S`V_{RMS} = \frac{\T{Vm-x}{V_m}}{\sqrt2}\qquad V_m = \T{Vm-1}{325.3}`, to: S`V_{RMS} = \frac{\T{Vm-1}{325.3}}{\sqrt2}`, arrows: { 'Vm-1': 'V_m = 325.3 V' }, why: 'The mains peak.' },
      { kind: 'calc', label: S`$325.3 \div 1.4142$`, to: S`V_{RMS} = 230.0\text{ V}`, why: 'Exactly the 230 V on the socket: the socket voltage is an RMS value, and rectifying with a bridge does not change it.' },
      { kind: 'check', label: S`Back: $V_m = \sqrt2\,V_{RMS}$?`, from: S`V_m = \sqrt2\,V_{RMS}`, to: S`V_m = 1.4142\cdot 230.0 = 325.3\text{ V}\ \checkmark`, why: 'The peak comes back.' },
    ] },
    // 7
    { type: 'callout', kind: 'note', title: 'Full-wave versus half-wave', html: S`<p>Advantages of the full-wave bridge: twice the average voltage, higher efficiency, less ripple. Disadvantages: four diodes instead of one (higher cost), and two diode drops in every current path.</p>` },
    // 8
    { type: 'guided', title: 'Your turn: a 100 V peak bridge', problem: S`A full-wave bridge is fed with a sine of peak $V_m = 100$ V and drives $R = 20\ \Omega$. Find the average voltage, the average current, the RMS voltage and the load power.`, steps: [
      { prompt: S`Average over one hump: $V_{avg} = \frac{1}{\pi}\int_0^{\pi}100\sin\omega t\,\mathrm d(\omega t) = \frac{100}{\pi}\Big[-\cos\omega t\Big]_0^{\pi}$. Evaluate $V_{avg}$, in V.`, ask: { kind: 'numeric', answer: '200/pi', tol: 0.01, label: 'V_avg =' }, hint: S`The bracket is $1 + 1 = 2$, so $V_{avg} = 2\cdot 100/\pi$.`, reveal: S`$V_{avg} = 63.66$ V.` },
      { prompt: S`Average load current $I_{avg} = V_{avg}/R$, in A.`, ask: { kind: 'numeric', answer: '10/pi', tol: 0.01, label: 'I_avg =' }, hint: S`$63.66 / 20$.`, reveal: S`$I_{avg} = 3.183$ A.` },
      { prompt: S`RMS voltage $V_{RMS} = V_m/\sqrt2$, in V.`, ask: { kind: 'numeric', answer: '100/sqrt(2)', tol: 0.01, label: 'V_RMS =' }, hint: S`$100 / 1.4142$.`, reveal: S`$V_{RMS} = 70.71$ V.` },
      { prompt: S`Load power $P = V_{RMS}^2/R$, in W.`, ask: { kind: 'numeric', answer: '250', tol: 0.01, label: 'P =' }, hint: S`$70.71^2 = 5000$, divided by $20$.`, reveal: S`$P = 250$ W. The power needs the RMS value, not the average.` },
    ], finale: S`Check: $V_{RMS}^2 = \frac{V_m^2}{2} = 5000$ V², so $P = 5000/20 = 250$ W ✓.` },
    // 9
    { type: 'quiz', question: 'Fed from the same source, the full-wave average voltage compared with the half-wave one is', choices: ['twice as large', 'the same', 'half as large', S`$\sqrt2$ times larger`], answer: 0,
      explain: S`$2V_m/\pi$ against $V_m/\pi$: two humps per period instead of one.` },
  ],
  lecture: [
    { say: 'The bridge folds the negative half-cycle up instead of throwing it away. Watch the second hump appear, and the average line rise with it.', show: 1 },
    { say: 'So the output voltage v is the absolute value of V m sine omega t. It repeats every pi radians: two humps per period of the source.', write: S`v = |V_m\sin\omega t|` },
    { say: 'Because the output repeats every pi, its average over one hump equals its average over the whole period. So divide by pi and integrate from 0 to pi.', clear: true, show: 2, step: 0 },
    { say: 'On that first hump the output voltage v is V m sine omega t.', step: 1,
      moves: { 'v-1': 'V m sine omega t takes the place of the output voltage v.' } },
    { say: 'Pull the constant peak voltage V m out of the integral.', step: 2,
      moves: { 'Vm-1': 'The peak voltage V m slides out in front of the integral.' } },
    { say: 'One over pi times V m is V m over pi.', step: 3,
      moves: { 'Vm-1': 'The peak voltage V m moves up into the numerator.' } },
    { say: 'The antiderivative of sine is minus cosine.', step: 4 },
    { say: 'Upper limit pi, minus lower limit 0.', step: 5 },
    { say: 'Cos pi is minus 1, and cos 0 is 1.', step: 6,
      moves: { 'c-1': 'Cos pi becomes minus 1.', 'c-2': 'Cos 0 becomes 1.' } },
    { say: 'Minus minus 1 is plus 1, in both places.', step: 7 },
    { say: '1 plus 1 is 2.', step: 8 },
    { say: 'So the average voltage V avg of the full-wave rectifier is 2 V m over pi: twice the half-wave average.', step: 9 },
    { say: 'On the 230 volt mains, the peak voltage V m is 325.3 volts.', clear: true, show: 3, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: '2 times 325.3, divided by pi, is 207.1 volts: twice the 103.5 volts of the half-wave rectifier.', step: 1 },
    { say: 'Check: pi times 207.1, over 2, gives back the peak voltage V m.', step: 2 },
    { say: 'Now the R M S value. Square the output: the square v squared is never negative, so the folded hump squares to exactly the same shape as the original. The line shows the mean of that square.', clear: true, show: 4 },
    { say: 'The mean sits exactly halfway up: half of the peak voltage V m, squared. Let us prove that.', write: S`\text{mean of } v^2 = \frac{V_m^2}{2}` },
    { say: 'Start from the definition, with one period of 2 pi.', clear: true, show: 5, step: 0 },
    { say: 'Put in the output: its absolute value squared is just V m sine omega t, squared.', step: 1,
      moves: { 'v-1': 'V m sine omega t, squared, takes the place of v squared.' } },
    { say: 'Square the product: V m squared, times sine squared omega t.', step: 2 },
    { say: 'Pull the constant V m squared out of the integral.', step: 3,
      moves: { 'Vm-1': 'V m squared slides out in front of the integral.' } },
    { say: 'Replace sine squared with the identity: 1 minus cos 2 omega t, over 2.', step: 4,
      moves: { 's-1': '1 minus cos 2 omega t, over 2, takes the place of sine squared omega t.' } },
    { say: 'Pull the one half out in front of the integral.', step: 5,
      moves: { 'h-1': 'The 2 in the denominator leaves the integral as a factor one half.' } },
    { say: 'Integrate term by term: 1 gives omega t, and cos 2 omega t gives sine 2 omega t over 2.', step: 6 },
    { say: 'Upper limit 2 pi, minus lower limit 0.', step: 7 },
    { say: 'Sine 4 pi and sine 0 are both 0.', step: 8 },
    { say: 'What is left in the bracket is 2 pi.', step: 9 },
    { say: 'Multiply everything under the root into one fraction: 2 pi V m squared, over 2 times 2 pi.', step: 10 },
    { say: 'The 2 pi on top and below cancel: V m squared over 2, the line on the graph.', step: 11 },
    { say: 'The root of a fraction is the root of the top over the root of the bottom.', step: 12 },
    { say: 'The root of V m squared is V m. So the R M S voltage V R M S is the peak voltage V m over root 2.', step: 13 },
    { say: 'With the mains peak voltage V m of 325.3 volts.', clear: true, show: 6, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: '325.3 over root 2 is 230 volts: exactly the 230 volts on the socket. The socket voltage is an R M S value.', step: 1 },
    { say: 'Check: root 2 times 230 gives back the peak voltage V m.', step: 2 },
    { say: 'So the full-wave bridge gives twice the average voltage, better efficiency and less ripple. The price: four diodes, and two diode drops in every current path.', show: { type: 'board', title: 'Full-wave', html: '+ twice the average, higher efficiency, less ripple · − four diodes, two diode drops' } },
    { say: 'Your turn: a bridge fed with a 100 volt peak, driving 20 ohms.', clear: true, show: 8 },
    { say: 'Well done. The average gives the D C level; the power needs the R M S value.' },
    { say: 'A quick comparison.', show: 9 },
    { say: 'Right: two humps instead of one, twice the average.' },
    { say: 'To sum up: the full-wave average voltage V avg is 2 V m over pi, and the R M S voltage V R M S is V m over root 2, the same as the sine.', clear: true,
      show: { type: 'board', title: 'Full-wave', tex: S`V_{avg} = \frac{2V_m}{\pi},\qquad V_{RMS} = \frac{V_m}{\sqrt2}` } },
  ],
};

// ───────────── Lesson 7 ─────────────

const HR = { f: 1, Vm: 2 };
const FFC = { r: 1, a: 2, Vm: 3 };

const L_FF = {
  id: 'form-factor',
  title: 'Half-wave RMS and the form factor',
  blocks: [
    // 0
    { type: 'table', head: ['Rectifier', S`$V_{avg} = V_{DC}$`, S`$V_{RMS}$`, S`$FF = V_{RMS}/V_{avg}$`], rows: [['half-wave', S`$\dfrac{V_m}{\pi}$`, S`$\dfrac{V_m}{2}$`, S`$\dfrac{\pi}{2} = 1.57$`], ['full-wave', S`$\dfrac{2V_m}{\pi}$`, S`$\dfrac{V_m}{\sqrt2}$`, S`$\dfrac{\pi}{2\sqrt2} = 1.11$`]] },
    // 1
    HALF_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'RMS value of the half-wave output', colors: HR, steps: [
      { kind: 'both', label: 'Square both sides of the definition', from: S`V_{RMS,h} = \sqrt{\frac{1}{2\pi}\int_0^{2\pi} v_h^2\,\mathrm d(\omega t)}`, to: S`V_{RMS,h}^2 = \frac{1}{2\pi}\int_0^{2\pi} v_h^2\,\mathrm d(\omega t)`, why: S`Squaring both sides removes the root for now; $V_{RMS,h}^2$ is the mean of $v_h^2$.` },
      { kind: 'calc', label: S`$v_h = 0$ from $\pi$ to $2\pi$`, to: S`V_{RMS,h}^2 = \frac{1}{2\pi}\int_0^{\pi} v_h^2\,\mathrm d(\omega t)`, why: 'The diode blocks in the negative half-cycle: that part of the integral is the integral of 0, which is 0.' },
      { kind: 'calc', label: S`Write $\frac{1}{2\pi}$ as $\frac12\cdot\frac{1}{\pi}$`, to: S`V_{RMS,h}^2 = \frac12\cdot\frac{1}{\pi}\int_0^{\pi} v_h^2\,\mathrm d(\omega t)`, why: S`$\frac12\cdot\frac1\pi = \frac{1}{2\pi}$: nothing changes, but now the full-wave mean square appears.` },
      { kind: 'sub', label: 'The full-wave mean square', from: S`V_{RMS,h}^2 = \frac12\cdot\T{f-x}{\frac{1}{\pi}\int_0^{\pi} v_h^2\,\mathrm d(\omega t)}\qquad \frac{1}{\pi}\int_0^{\pi} v^2\,\mathrm d(\omega t) = \T{f-1}{V_{RMS,f}^2}`, to: S`V_{RMS,h}^2 = \frac12\,\T{f-1}{V_{RMS,f}^2}`, arrows: { 'f-1': 'one full-wave hump' },
        why: 'From 0 to π the half-wave hump is identical to the full-wave hump, and the full-wave output repeats every π, so its mean square is the mean over that one hump.' },
      { kind: 'sub', label: S`$V_{RMS,f} = \frac{V_m}{\sqrt2}$`, from: S`V_{RMS,h}^2 = \frac12\,\T{f-x}{V_{RMS,f}}^2\qquad V_{RMS,f} = \T{f-2}{\frac{V_m}{\sqrt2}}`, to: S`V_{RMS,h}^2 = \frac12\T{f-2}{\left(\frac{V_m}{\sqrt2}\right)}^2`, arrows: { 'f-2': 'full-wave RMS' }, why: 'Derived in the full-wave lesson.' },
      { kind: 'calc', label: S`$\left(\frac{V_m}{\sqrt2}\right)^2 = \frac{V_m^2}{2}$`, to: S`V_{RMS,h}^2 = \frac12\cdot\frac{V_m^2}{2}`, why: S`Square top and bottom: $(\sqrt2)^2 = 2$.` },
      { kind: 'calc', label: 'Multiply the fractions', to: S`V_{RMS,h}^2 = \frac{V_m^2}{4}`, why: S`$\frac12\cdot\frac{V_m^2}{2} = \frac{V_m^2}{4}$.` },
      { kind: 'both', label: 'Square root of both sides', to: S`V_{RMS,h} = \sqrt{\frac{V_m^2}{4}}`, why: 'Undo the squaring of the first step.' },
      { kind: 'result', label: S`$\sqrt{V_m^2} = V_m$ and $\sqrt4 = 2$`, to: S`V_{RMS,h} = \frac{V_m}{2}`, why: S`Half the peak: $0.5\,V_m$, against $0.707\,V_m$ for the full wave.` },
    ] },
    // 3
    { type: 'derive', title: 'With numbers: half-wave RMS on the 230 V mains', given: S`\T{Vm-0}{V_m} = 325.3\text{ V}`, colors: HR, steps: [
      { kind: 'sub', label: S`Put $V_m$ into $V_{RMS,h} = V_m/2$`, from: S`V_{RMS,h} = \frac{\T{Vm-x}{V_m}}{2}\qquad V_m = \T{Vm-1}{325.3}`, to: S`V_{RMS,h} = \frac{\T{Vm-1}{325.3}}{2}`, arrows: { 'Vm-1': 'V_m = 325.3 V' }, why: 'The mains peak.' },
      { kind: 'calc', label: S`$325.3 \div 2$`, to: S`V_{RMS,h} = 162.6\text{ V}`, why: 'A resistor on the half-wave output heats as if it had 162.6 V DC across it.' },
      { kind: 'check', label: S`Back: $V_m = 2\,V_{RMS,h}$?`, from: S`V_m = 2\,V_{RMS,h}`, to: S`V_m = 2\cdot 162.6 = 325.3\text{ V}\ \checkmark`, why: 'The peak comes back.' },
    ] },
    // 4
    { type: 'callout', kind: 'def', title: 'Form factor', html: S`<p>The form factor measures the shape of a rectified waveform: $FF = \dfrac{V_{RMS}}{V_{avg}}$. Pure DC has $V_{RMS} = V_{avg}$, so $FF = 1$; a lower form factor means the waveform is closer to pure DC.</p>` },
    // 5
    { type: 'derive', symbolic: true, title: 'Form factor of the full-wave rectifier', colors: FFC, steps: [
      { kind: 'sub', label: 'Put in the full-wave RMS and average values', from: S`FF = \frac{\T{r-x}{V_{RMS}}}{\T{a-x}{V_{avg}}}\qquad V_{RMS} = \T{r-1}{\frac{V_m}{\sqrt2}},\ V_{avg} = \T{a-1}{\frac{2V_m}{\pi}}`, to: S`FF = \frac{\T{r-1}{V_m/\sqrt2}}{\T{a-1}{2V_m/\pi}}`, arrows: { 'r-1': 'V_RMS', 'a-1': 'V_avg' }, why: 'Both from the full-wave lesson.' },
      { kind: 'calc', label: 'Divide by a fraction: multiply by its reciprocal', to: S`FF = \frac{V_m}{\sqrt2}\cdot\frac{\pi}{2V_m}`, why: S`$\frac{a}{b/c} = a\cdot\frac cb$: the bottom fraction flips.` },
      { kind: 'calc', label: 'Multiply the fractions', to: S`FF = \frac{\pi\,V_m}{2\sqrt2\,V_m}`, why: 'Tops times tops, bottoms times bottoms.' },
      { kind: 'cancel', label: S`$V_m$ cancels`, from: S`FF = \frac{\pi\,\T{Vm-1}{V_m}}{2\sqrt2\,\T{Vm-2}{V_m}}`, to: S`FF = \frac{\pi}{2\sqrt2}`, why: 'The form factor does not depend on the size of the voltage, only on the shape of the waveform.' },
      { kind: 'result', label: S`$3.1416 \div 2.8284$`, to: S`FF = \frac{\pi}{2\sqrt2} = 1.111`, why: S`Closer to 1 than the half-wave $\pi/2 = 1.571$.` },
    ] },
    // 6
    { type: 'derive', title: 'With numbers: the mains values', given: S`\T{r-0}{V_{RMS}} = 230.0\text{ V},\quad \T{a-0}{V_{avg}} = 207.1\text{ V}`, colors: FFC, steps: [
      { kind: 'sub', label: S`Put the values into $FF = V_{RMS}/V_{avg}$`, from: S`FF = \frac{\T{r-x}{V_{RMS}}}{\T{a-x}{V_{avg}}}\qquad V_{RMS} = \T{r-1}{230.0},\ V_{avg} = \T{a-1}{207.1}`, to: S`FF = \frac{\T{r-1}{230.0}}{\T{a-1}{207.1}}`, arrows: { 'r-1': 'V_RMS', 'a-1': 'V_avg' }, why: 'The full-wave values on the 230 V mains.' },
      { kind: 'calc', label: S`$230.0 \div 207.1$`, to: S`FF = 1.111`, why: 'A pure number: volts divided by volts.' },
      { kind: 'check', label: S`Same as $\pi/(2\sqrt2)$?`, from: S`\frac{\pi}{2\sqrt2}`, to: S`\frac{3.1416}{2.8284} = 1.111\ \checkmark`, why: 'The symbolic result and the numbers agree.' },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: the half-wave form factor', problem: S`A half-wave rectifier is fed with a sine of peak $V_m = 100$ V. Find its RMS value, its average value and its form factor.`, steps: [
      { prompt: S`$V_{RMS,h} = V_m/2$, in V.`, ask: { kind: 'numeric', answer: '50', tol: 0.01, label: 'V_RMS,h =' }, hint: S`$100/2$.`, reveal: S`$V_{RMS,h} = 50$ V.` },
      { prompt: S`$V_{avg,h} = V_m/\pi$, in V.`, ask: { kind: 'numeric', answer: '100/pi', tol: 0.01, label: 'V_avg,h =' }, hint: S`$100 / 3.1416$.`, reveal: S`$V_{avg,h} = 31.83$ V.` },
      { prompt: S`$FF = V_{RMS,h}/V_{avg,h}$.`, ask: { kind: 'numeric', answer: 'pi/2', tol: 0.01, label: 'FF =' }, hint: S`$50 / 31.83$.`, reveal: S`$FF = 1.571 = \pi/2$.` },
      { prompt: 'Which rectifier gives an output closer to pure DC?', ask: { kind: 'choice', choices: ['full-wave (FF = 1.111)', 'half-wave (FF = 1.571)', 'they are equally close'], answer: 0 }, hint: 'Pure DC has FF = 1.', reveal: 'The full-wave rectifier: its form factor is closer to 1.' },
    ], finale: S`Symbolically: $FF_h = \frac{V_m/2}{V_m/\pi} = \frac{\pi}{2}$ ✓, again independent of $V_m$.` },
    // 8
    { type: 'quiz', question: 'A lower form factor means that the rectified waveform is', choices: ['closer to pure DC', 'further from pure DC', 'higher in average voltage', 'lower in RMS voltage'], answer: 0,
      explain: S`For pure DC $V_{RMS} = V_{avg}$ and $FF = 1$, the lowest possible value.` },
  ],
  lecture: [
    { say: 'The slides compare the two rectifiers in one table: the average voltage V avg, the R M S voltage V R M S, and the form factor F F. One entry still needs a proof: the half-wave R M S value.', show: 0 },
    { say: 'The half-wave output is the full-wave output with every second hump removed. So its mean square should be exactly half as large.', clear: true, show: 1 },
    { say: 'Square both sides of the R M S definition, to put the root aside for now.', clear: true, show: 2, step: 0 },
    { say: 'From pi to 2 pi the half-wave output v h is 0, so that part adds nothing.', step: 1 },
    { say: 'Write 1 over 2 pi as one half, times 1 over pi.', step: 2 },
    { say: 'One over pi times the integral from 0 to pi is exactly the full-wave mean square, because from 0 to pi the two outputs are the same hump. So the half-wave mean square is one half of the full-wave R M S voltage V R M S f, squared.', step: 3,
      moves: { 'f-1': 'The full-wave R M S voltage V R M S f, squared, takes the place of the integral.' } },
    { say: 'Put in the full-wave R M S voltage: V m over root 2.', step: 4,
      moves: { 'f-2': 'V m over root 2 takes the place of V R M S f.' } },
    { say: 'V m over root 2, squared, is V m squared over 2.', step: 5 },
    { say: 'One half times V m squared over 2 is V m squared over 4.', step: 6 },
    { say: 'Take the square root of both sides.', step: 7 },
    { say: 'The root of V m squared is V m, and the root of 4 is 2. So the half-wave R M S voltage V R M S h is the peak voltage V m over 2.', step: 8 },
    { say: 'On the mains, with a peak voltage V m of 325.3 volts.', clear: true, show: 3, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: '325.3 over 2 is 162.6 volts.', step: 1 },
    { say: 'Check: 2 times 162.6 gives back the peak voltage V m.', step: 2 },
    { say: 'The form factor F F measures the shape of a rectified waveform: the R M S voltage V R M S divided by the average voltage V avg. Pure D C has both equal, a form factor of 1. The lower the form factor, the closer to pure D C.', clear: true,
      show: { type: 'board', title: 'Form factor', tex: S`FF = \frac{V_{RMS}}{V_{avg}}` } },
    { say: 'For the full-wave rectifier, put in the R M S voltage V R M S, V m over root 2, and the average voltage V avg, 2 V m over pi.', show: 5, step: 0,
      moves: { 'r-1': 'V m over root 2 comes in for the R M S voltage.', 'a-1': '2 V m over pi comes in for the average voltage.' } },
    { say: 'Dividing by a fraction is multiplying by its reciprocal: the bottom fraction flips.', step: 1 },
    { say: 'Multiply the two fractions: tops times tops, bottoms times bottoms.', step: 2 },
    { say: 'The peak voltage V m cancels. The form factor does not depend on the size of the voltage, only on its shape.', step: 3 },
    { say: 'Pi over 2 root 2 is 1.111.', step: 4 },
    { say: 'Check it with the mains numbers: 230 volts R M S over 207.1 volts average.', clear: true, show: 6, step: 0,
      moves: { 'r-1': '230 volts comes in for the R M S voltage V R M S.', 'a-1': '207.1 volts comes in for the average voltage V avg.' } },
    { say: '230 divided by 207.1 is 1.111.', step: 1 },
    { say: 'And pi over 2 root 2 gives the same 1.111.', step: 2 },
    { say: 'Your turn: the form factor of the half-wave rectifier.', clear: true, show: 7 },
    { say: 'Well done: pi over 2, or 1.571, for the half-wave rectifier, against 1.111 for the full-wave one.' },
    { say: 'And what does a low form factor tell you?', show: 8 },
    { say: 'Right: the closer the form factor F F is to 1, the closer the output is to pure D C.' },
    { say: 'To sum up: the half-wave R M S voltage is V m over 2, the full-wave one V m over root 2, and the form factor F F is the R M S voltage over the average voltage: 1.57 for half-wave, 1.11 for full-wave.', clear: true,
      show: { type: 'board', title: 'RMS and form factor', tex: S`V_{RMS,h} = \frac{V_m}{2},\quad V_{RMS,f} = \frac{V_m}{\sqrt2},\quad FF_h = \frac{\pi}{2},\quad FF_f = \frac{\pi}{2\sqrt2}` } },
  ],
};

// ───────────── Lesson 8 ─────────────

// Exercise 4, problem 2 model: the capacitor takes over at α = π/2 and discharges with time constant RC (α in units of π on the x axis).
const FILTER_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Bridge with a filter capacitor (Exercise 4 values)',
  functions: [{ expr: '325.3*abs(sin(pi*x))', label: 'without capacitor', dash: true }, { expr: '325.3*max(abs(sin(pi*x)), exp(-mod(pi*x - pi/2, pi)/(15.708*C)))', label: 'with capacitor' }],
  params: { C: { min: 0.3, max: 5, value: 0.3, step: 0.01, label: 'capacitance C (mF)' } },
  hlines: [325.3], animate: { param: 'C', from: 0.3, to: 3.5, duration: 5000 },
  xlim: [0, 2], ylim: [0, 360], xlabel: 'α / π', ylabel: 'v (V)',
  readout: S`$C = {{C}}$ mF: $\omega_0RC = {{15.708*C}}$. A larger $\omega_0RC$ means a slower discharge and a smaller ripple.`,
} };

const DC = { t: 1, a: 2, W: 3, Vp: 4, p: 5, dv: 6 };

const L_DIS = {
  id: 'filter-discharge',
  title: 'The filter capacitor: discharge and the catch-up angle',
  blocks: [
    // 0
    { type: 'text', html: S`<p><b>Filtering.</b> A grid-side inductor smooths the input current and protects against interference and current spikes (too large: slow and lossy; too small: ripple and EMI). A DC-side capacitor smooths the output voltage (too large: resonance; too small: high voltage ripple). The capacitor charges and discharges once every half grid cycle.</p><p>Exercise 4, problem 2: the bridge with $V_p = 230\sqrt2$ V, $\omega_0 = 2\pi\cdot 50$ rad/s, $R = 50\ \Omega$ and a capacitor large enough that from $\alpha = \pi/2$ the load is fed by the discharging capacitor, leaving a ripple $\Delta v = 16.26$ V.</p>` },
    // 1
    { type: 'figure', svg: BRIDGE_C_SVG, caption: 'The bridge with a filter capacitor C across the load.' },
    // 2
    FILTER_PLOT,
    // 3
    { type: 'derive', symbolic: true, title: S`Exercise 4 (2a): the discharge for $\alpha \ge \pi/2$`, colors: DC, steps: [
      { kind: 'sub', label: S`The discharge starts at the peak: $t_0 = \frac{\pi/2}{\omega_0}$`, from: S`v = V_p\,e^{-\frac{1}{RC}(t - \T{t-x}{t_0})}\qquad t_0 = \T{t-1}{\frac{\pi/2}{\omega_0}}`, to: S`v = V_p\,e^{-\frac{1}{RC}\left(t - \T{t-1}{\frac{\pi/2}{\omega_0}}\right)}`, arrows: { 't-1': 't₀' },
        why: S`An RC discharge from the starting voltage $V_p$, with time constant $RC$, counted from the moment $t_0$ it starts: the peak at $\alpha = \omega_0 t_0 = \pi/2$.` },
      { kind: 'sub', label: S`$\alpha = \omega_0 t$, so $t = \frac{\alpha}{\omega_0}$`, from: S`v = V_p\,e^{-\frac{1}{RC}\left(\T{a-x}{t} - \frac{\pi/2}{\omega_0}\right)}\qquad t = \T{a-1}{\frac{\alpha}{\omega_0}}`, to: S`v = V_p\,e^{-\frac{1}{RC}\left(\T{a-1}{\frac{\alpha}{\omega_0}} - \frac{\pi/2}{\omega_0}\right)}`, arrows: { 'a-1': 't = α/ω₀' }, why: 'Write the time as a phase angle, like the rest of the exercise.' },
      { kind: 'factor', label: S`Take $\frac{1}{\omega_0}$ out of the bracket`, to: S`v = V_p\,e^{-\frac{1}{RC}\cdot\frac{1}{\omega_0}\left(\alpha - \frac{\pi}{2}\right)}`, why: S`Both terms are divided by $\omega_0$: $\frac{a}{c} - \frac{b}{c} = \frac1c(a - b)$.` },
      { kind: 'calc', label: S`$\frac{1}{RC}\cdot\frac{1}{\omega_0} = \frac{1}{\omega_0RC}$`, to: S`v = V_p\,e^{-\frac{1}{\omega_0RC}\left(\alpha - \frac{\pi}{2}\right)}`, why: 'Multiply the two fractions.' },
      { kind: 'result', label: 'Move the minus sign into the bracket', to: S`v = V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \alpha\right)}`, why: S`$-(\alpha - \frac\pi2) = \frac\pi2 - \alpha$. Valid from $\pi/2$ until the source catches up at $\pi + \alpha_1$.` },
    ] },
    // 4
    { type: 'derive', title: S`With numbers: $C = 3.5$ mF (the result of part c), at $\alpha = \pi$`, given: S`\T{Vp-0}{V_p} = 325.3\text{ V},\quad \omega_0 = 314.16\text{ rad/s},\quad R = 50\ \Omega,\quad C = 3.5\text{ mF},\quad \T{a-0}{\alpha} = \pi`, colors: DC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`v = \T{Vp-x}{V_p}\,e^{\frac{1}{\T{W-x}{\omega_0RC}}\left(\frac{\pi}{2} - \T{a-x}{\alpha}\right)}\qquad V_p = \T{Vp-1}{325.3},\ \omega_0RC = \T{W-1}{314.16\cdot 50\cdot 0.0035},\ \alpha = \T{a-1}{\pi}`, to: S`v = \T{Vp-1}{325.3}\,e^{\frac{1}{\T{W-1}{314.16\cdot 50\cdot 0.0035}}\left(\frac{\pi}{2} - \T{a-1}{\pi}\right)}`, arrows: { 'Vp-1': 'V_p', 'W-1': 'ω₀RC', 'a-1': 'α' }, why: S`$3.5$ mF $= 0.0035$ F.` },
      { kind: 'calc', label: S`$\omega_0RC = 314.16\cdot 50\cdot 0.0035$`, to: S`v = 325.3\,e^{\frac{1}{54.98}\left(\frac{\pi}{2} - \pi\right)}`, why: S`$\omega_0RC = 54.98$: the time constant measured in radians of phase angle.` },
      { kind: 'calc', label: S`$\frac{\pi}{2} - \pi = -1.5708$`, to: S`v = 325.3\,e^{\frac{-1.5708}{54.98}}`, why: S`Half of $\pi$ minus $\pi$ is minus half of $\pi$.` },
      { kind: 'calc', label: S`$-1.5708 \div 54.98$`, to: S`v = 325.3\,e^{-0.02857}`, why: 'A small exponent: the capacitor has hardly discharged.' },
      { kind: 'calc', label: S`$e^{-0.02857} = 0.9718$`, to: S`v = 325.3\cdot 0.9718`, why: 'The capacitor keeps 97.2 % of its voltage over a quarter period.' },
      { kind: 'result', label: S`$325.3\cdot 0.9718$`, to: S`v = 316.1\text{ V}`, why: 'About 9 V below the peak, while the bare bridge output would already be 0 V at α = π.' },
      { kind: 'check', label: S`The ratio $v/V_p$ is the exponential factor?`, from: S`\frac{v}{V_p}`, to: S`\frac{316.1}{325.3} = 0.9717 \approx 0.9718 = e^{-0.02857}\ \checkmark`, why: 'Equal up to the rounding of 316.1 V.' },
    ] },
    // 5
    { type: 'derive', symbolic: true, title: S`Exercise 4 (2b): the angle $\alpha_1$ where the source catches up`, colors: DC, steps: [
      { kind: 'start', label: 'The source meets the capacitor one ripple below the peak', from: S`v(\alpha_1) = V_p - \Delta v`, to: S`V_p\sin\alpha_1 = V_p - \Delta v`, why: S`At $\alpha_1$ (and at $\pi + \alpha_1$) the rising rectified source reaches the lowest capacitor voltage, $V_p - \Delta v$, and the diodes start conducting again.` },
      { kind: 'both', label: S`Both sides $\div V_p$`, to: S`\frac{V_p\sin\alpha_1}{V_p} = \frac{V_p - \Delta v}{V_p}`, why: S`To free $\sin\alpha_1$.` },
      { kind: 'cancel', label: S`$V_p/V_p = 1$`, from: S`\frac{\T{p-1}{V_p}\sin\alpha_1}{\T{p-2}{V_p}} = \frac{V_p - \Delta v}{V_p}`, to: S`\sin\alpha_1 = \frac{V_p - \Delta v}{V_p}`, why: S`The same $V_p$ on top and below.` },
      { kind: 'result', label: S`Inverse sine of both sides`, to: S`\alpha_1 = \sin^{-1}\frac{V_p - \Delta v}{V_p}`, why: S`$\sin^{-1}(\sin\alpha_1) = \alpha_1$ for $0 \le \alpha_1 \le \pi/2$, the rising part of the hump.` },
    ] },
    // 6
    { type: 'derive', title: 'With numbers: Exercise 4 values', given: S`\T{Vp-0}{V_p} = 325.3\text{ V},\quad \T{dv-0}{\Delta v} = 16.26\text{ V}`, colors: DC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`\alpha_1 = \sin^{-1}\frac{\T{Vp-x}{V_p} - \T{dv-x}{\Delta v}}{\T{Vp-y}{V_p}}\qquad V_p = \T{Vp-1}{325.3},\ \Delta v = \T{dv-1}{16.26}`, to: S`\alpha_1 = \sin^{-1}\frac{\T{Vp-1}{325.3} - \T{dv-1}{16.26}}{\T{Vp-2}{325.3}}`, map: { 'Vp-1': ['Vp-1', 'Vp-2'] }, arrows: { 'Vp-1': 'V_p twice', 'dv-1': 'Δv' }, why: S`$V_p = 230\sqrt2 = 325.3$ V.` },
      { kind: 'calc', label: S`$325.3 - 16.26$`, to: S`\alpha_1 = \sin^{-1}\frac{309.0}{325.3}`, why: 'The lowest capacitor voltage.' },
      { kind: 'calc', label: S`$309.0 \div 325.3$`, to: S`\alpha_1 = \sin^{-1}0.9500`, why: 'The capacitor never falls below 95 % of the peak.' },
      { kind: 'result', label: S`$\sin^{-1}0.95$ (calculator in radians)`, to: S`\alpha_1 = 1.253\text{ rad}\ (71.8^\circ)`, why: S`The exercise's $\alpha_1 \approx 1.25$ rad.` },
      { kind: 'check', label: S`$V_p\sin\alpha_1 = V_p - \Delta v$?`, from: S`V_p\sin\alpha_1`, to: S`325.3\sin 1.253 = 309.0 = 325.3 - 16.26\ \checkmark`, why: 'The source is exactly one ripple below the peak there.' },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: a 120 V, 60 Hz bridge with a filter', problem: S`A bridge rectifier with a filter capacitor is fed with $V_p = 120\sqrt2 = 169.7$ V at $60$ Hz; the load is $R = 40\ \Omega$ and the ripple is $\Delta v = 16.97$ V. As in the exercise, the capacitor takes over at $\alpha = \pi/2$.`, steps: [
      { prompt: S`Which expression gives the output voltage for $\pi/2 \le \alpha < \pi + \alpha_1$?`, ask: { kind: 'choice', choices: [S`$V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \alpha\right)}$`, S`$V_p\sin\alpha$`, S`$V_p\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha\right)}$`, S`$V_p\left(1 - e^{-\alpha/(\omega_0RC)}\right)$`], answer: 0 }, hint: 'From the peak at π/2 the capacitor discharges through R, starting from V_p.', reveal: S`The discharge: $V_p\,e^{\frac{1}{\omega_0RC}(\frac{\pi}{2} - \alpha)}$, equal to $V_p$ at $\alpha = \pi/2$ and decaying after it.` },
      { prompt: S`The ratio $\dfrac{V_p - \Delta v}{V_p}$.`, ask: { kind: 'numeric', answer: '0.9', tol: 0.01, label: 'ratio =' }, hint: S`$(169.7 - 16.97)/169.7$.`, reveal: S`$152.7/169.7 = 0.9$.` },
      { prompt: S`$\alpha_1 = \sin^{-1}(0.9)$, in rad.`, ask: { kind: 'numeric', answer: 'asin(0.9)', tol: 0.01, label: 'α₁ =' }, hint: 'Calculator in radians.', reveal: S`$\alpha_1 = 1.120$ rad $= 64.2^\circ$.` },
    ], finale: S`Check: $169.7\sin 1.120 = 152.7 = 169.7 - 16.97$ ✓.` },
    // 8
    { type: 'quiz', question: 'What happens if the filter capacitor is too small?', choices: ['The output voltage ripple is high', 'The output resonates', 'The diodes never conduct', 'The average output rises above the peak'], answer: 0,
      explain: S`A small $C$ makes $\omega_0RC$ small: the capacitor discharges quickly between peaks, so the voltage dips far (high ripple). Too large a $C$ risks resonance.` },
  ],
  lecture: [
    { say: 'The bridge alone gives humps. Put a capacitor across the load, and the gaps fill in: the capacitor charges near each peak and feeds the load in between. Watch the dips shrink as the capacitance C grows.', show: 2 },
    { say: 'This is problem 2 of Exercise 4: the same bridge, with a filter capacitor C in parallel with the load R. On the slides, an inductor on the grid side also smooths the input current and blocks interference.', clear: true, show: 1 },
    { say: 'The slides\' rules: too small a capacitor C gives a large voltage ripple, too large a capacitor risks resonance, and the capacitor charges and discharges once every half grid cycle.', show: { type: 'board', title: 'Filter capacitor', html: 'C too small → high ripple · C too large → resonance · one charge–discharge per half grid cycle' } },
    { say: 'The data: a peak voltage V p of 230 root 2 volts, an angular frequency omega 0 of 2 pi times 50, a load resistance R of 50 ohms, and a ripple delta v of 16.26 volts. From alpha equal to pi over 2, the capacitor feeds the load instead of the source.', show: { type: 'board', title: 'Exercise 4, problem 2', tex: S`V_p = 230\sqrt2\text{ V},\quad \omega_0 = 2\pi\cdot 50\ \tfrac{\text{rad}}{\text{s}},\quad R = 50\ \Omega,\quad \Delta v = 16.26\text{ V}` } },
    { say: 'Part a. After the peak at pi over 2, the source falls faster than the capacitor can discharge, so the diodes block and the capacitor C discharges alone through the load R. That is the R C discharge: the voltage v is V p times e to the minus 1 over R C, times t minus t 0. It starts at t 0, the time of the peak, pi over 2 divided by omega 0.', clear: true, show: 3, step: 0,
      moves: { 't-1': 'Pi over 2, divided by omega 0, takes the place of the start time t 0.' } },
    { say: 'Time t and the phase angle alpha are linked by alpha equal to omega 0 t, so the time t is alpha over omega 0.', step: 1,
      moves: { 'a-1': 'Alpha over omega 0 takes the place of the time t.' } },
    { say: 'Both terms in the bracket are divided by omega 0. Take 1 over omega 0 out of the bracket.', step: 2 },
    { say: 'Multiply the two fractions: 1 over omega 0 R C.', step: 3 },
    { say: 'Move the minus sign into the bracket: alpha minus pi over 2 becomes pi over 2 minus alpha. That is the discharge piece of the exercise.', step: 4 },
    { say: 'The whole period has four pieces: the source from alpha 1 to pi over 2, and again half a period later; the discharge from pi over 2 until the source catches up at pi plus alpha 1; and the end of the previous discharge from 0 to alpha 1, and from 3 pi over 2 to 2 pi.', clear: true,
      show: { type: 'board', title: 'Exercise 4 (2a)', tex: S`v = \begin{cases} V_p\sin\alpha, & \alpha_1 \le \alpha < \frac{\pi}{2}\ \text{or}\ \pi + \alpha_1 \le \alpha < \frac{3\pi}{2}\\ V_p\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha\right)}, & 0 \le \alpha < \alpha_1\\ V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \alpha\right)}, & \frac{\pi}{2} \le \alpha < \pi + \alpha_1\\ V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{3\pi}{2} - \alpha\right)}, & \frac{3\pi}{2} \le \alpha < 2\pi\end{cases}` } },
    { say: 'A numbers check, with the capacitor C of 3.5 millifarads that part c will give, at the phase angle alpha equal to pi.', clear: true, show: 4, step: 0,
      moves: { 'Vp-1': '325.3 volts comes in for the peak voltage V p.', 'W-1': '314.16 times 50 times 0.0035 comes in for omega 0 R C.', 'a-1': 'Pi comes in for the phase angle alpha.' } },
    { say: 'Omega 0 R C is 54.98: the time constant measured in radians of phase angle.', step: 1 },
    { say: 'Pi over 2 minus pi is minus 1.5708.', step: 2 },
    { say: 'Divide: the exponent is minus 0.02857.', step: 3 },
    { say: 'E to the minus 0.02857 is 0.9718.', step: 4 },
    { say: 'So the output voltage v is still 316.1 volts at pi, where the bare bridge output would be 0.', step: 5 },
    { say: 'Check: 316.1 over 325.3 is 0.9717, the factor e to the minus 0.02857 up to rounding.', step: 6 },
    { say: 'Part b: where does the source catch up? At alpha 1, the rising source voltage V p sine alpha 1 meets the capacitor voltage, which is one ripple delta v below the peak.', clear: true, show: 5, step: 0 },
    { say: 'Divide both sides by the peak voltage V p.', step: 1 },
    { say: 'V p over V p is 1: sine alpha 1 is equal to V p minus delta v, over V p.', step: 2 },
    { say: 'Take the inverse sine of both sides: alpha 1 is the inverse sine of V p minus delta v, over V p.', step: 3 },
    { say: 'With the exercise numbers: a peak voltage V p of 325.3 volts and a ripple delta v of 16.26 volts.', clear: true, show: 6, step: 0,
      moves: { 'Vp-1': '325.3 volts goes on top and underneath.', 'dv-1': '16.26 volts comes in for the ripple delta v.' } },
    { say: '325.3 minus 16.26 is 309.0 volts, the lowest capacitor voltage.', step: 1 },
    { say: '309.0 divided by 325.3 is 0.95.', step: 2 },
    { say: 'The inverse sine of 0.95, in radians, is 1.253: the exercise\'s alpha 1 of about 1.25 radians.', step: 3 },
    { say: 'Check: V p sine alpha 1 is 309.0 volts, exactly one ripple below the peak.', step: 4 },
    { say: 'Your turn: a 120 volt, 60 hertz bridge with a filter capacitor.', clear: true, show: 7 },
    { say: 'Well done. The catch-up angle alpha 1 depends only on the ripple ratio, not on the capacitor.' },
    { say: 'A question on sizing.', show: 8 },
    { say: 'Right: a small capacitor discharges quickly, so the ripple is high.' },
    { say: 'To sum up: after the peak the output voltage v decays as V p times e to the pi over 2 minus alpha, over omega 0 R C, and the source catches up at alpha 1, the inverse sine of V p minus delta v, over V p.', clear: true,
      show: { type: 'board', title: 'Discharge and catch-up', tex: S`v = V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \alpha\right)},\qquad \alpha_1 = \sin^{-1}\frac{V_p - \Delta v}{V_p}` } },
  ],
};

// ───────────── Lesson 9 ─────────────

const CC = { p: 1, L: 2, W: 3, a: 4, k: 5, C: 6, R: 7, w: 8 };

const L_CAP = {
  id: 'filter-capacitor',
  title: 'Sizing the filter capacitor for a given ripple',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 (2c): the capacitor discharges from $V_p$ at $\alpha = \pi/2$ until the source catches up at $\pi + \alpha_1$, a stretch of $\frac{\pi}{2} + \alpha_1$ in phase angle. By then it must not have fallen by more than the ripple $\Delta v$. Solving that condition for $C$ needs the logarithm, the inverse of the exponential.</p>` },
    // 1
    FILTER_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'Exercise 4 (2c): the capacitance for a ripple Δv', colors: CC, steps: [
      { kind: 'start', label: S`At $\alpha = \pi + \alpha_1$ the discharge has fallen by $\Delta v$`, from: S`v(\pi + \alpha_1) = V_p - \Delta v`, to: S`V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \pi - \alpha_1\right)} = V_p - \Delta v`, why: S`Put $\alpha = \pi + \alpha_1$ into the discharge $v = V_p\,e^{\frac{1}{\omega_0RC}(\frac{\pi}{2} - \alpha)}$; it must equal the lowest voltage $V_p - \Delta v$.` },
      { kind: 'calc', label: S`$\frac{\pi}{2} - \pi = -\frac{\pi}{2}$`, to: S`V_p\,e^{\frac{1}{\omega_0RC}\left(-\frac{\pi}{2} - \alpha_1\right)} = V_p - \Delta v`, why: 'Half of π minus π.' },
      { kind: 'calc', label: 'Take the minus sign out of the bracket', to: S`V_p\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha_1\right)} = V_p - \Delta v`, why: S`$-a - b = -(a + b)$. The exponent is negative: the voltage has decayed.` },
      { kind: 'both', label: S`Both sides $\div V_p$`, from: S`\T{p-1}{V_p}\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha_1\right)} = V_p - \Delta v`, to: S`e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha_1\right)} = \frac{V_p - \Delta v}{\T{p-1}{V_p}}`, arrows: { 'p-1': '÷V_p on both sides' }, why: S`On the left $V_p/V_p = 1$; on the right $V_p$ goes underneath.` },
      { kind: 'both', label: S`Natural logarithm of both sides`, to: S`\ln e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha_1\right)} = \ln\frac{V_p - \Delta v}{V_p}`, why: S`$C$ is stuck in an exponent. The logarithm undoes the exponential.` },
      { kind: 'calc', label: S`$\ln e^{x} = x$`, to: S`-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha_1\right) = \ln\frac{V_p - \Delta v}{V_p}`, why: S`The logarithm and the exponential cancel, leaving the exponent.` },
      { kind: 'calc', label: 'Write the left side as one fraction', to: S`-\frac{\frac{\pi}{2} + \alpha_1}{\omega_0RC} = \ln\frac{V_p - \Delta v}{V_p}`, why: S`$\frac1b\cdot a = \frac ab$.` },
      { kind: 'both', label: S`Both sides $\times\,C$`, from: S`-\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\T{C-1}{C}} = \ln\frac{V_p - \Delta v}{V_p}`, to: S`-\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R} = \T{C-1}{C}\,\ln\frac{V_p - \Delta v}{V_p}`, arrows: { 'C-1': '×C on both sides' }, why: S`On the left $C$ cancels from the denominator; on the right it multiplies.` },
      { kind: 'both', label: S`Both sides $\div \ln\frac{V_p - \Delta v}{V_p}$`, from: S`-\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R} = C\,\T{L-1}{\ln\frac{V_p - \Delta v}{V_p}}`, to: S`-\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\T{L-1}{\ln\frac{V_p - \Delta v}{V_p}}} = C`, arrows: { 'L-1': '÷ln on both sides' }, why: 'The logarithm moves underneath on the left and leaves C alone on the right.' },
      { kind: 'result', label: 'Read it right to left', to: S`C = -\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\ln\frac{V_p - \Delta v}{V_p}}`, why: S`$\frac{V_p - \Delta v}{V_p} < 1$, so its logarithm is negative and the minus sign in front makes $C$ positive.` },
    ] },
    // 3
    { type: 'derive', title: 'With numbers: Exercise 4 values', given: S`\T{w-0}{\omega_0} = 314.16\text{ rad/s},\quad \T{R-0}{R} = 50\ \Omega,\quad \T{a-0}{\alpha_1} = 1.253,\quad \T{k-0}{\tfrac{V_p - \Delta v}{V_p}} = 0.9500`, colors: CC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`C = -\frac{\frac{\pi}{2} + \T{a-x}{\alpha_1}}{\T{w-x}{\omega_0}\,\T{R-x}{R}\,\ln\T{k-x}{\frac{V_p - \Delta v}{V_p}}}\qquad \alpha_1 = \T{a-1}{1.253},\ \omega_0 = \T{w-1}{314.16},\ R = \T{R-1}{50},\ \frac{V_p - \Delta v}{V_p} = \T{k-1}{0.9500}`, to: S`C = -\frac{\frac{\pi}{2} + \T{a-1}{1.253}}{\T{w-1}{314.16}\cdot\T{R-1}{50}\cdot\ln\T{k-1}{0.9500}}`, arrows: { 'a-1': 'α₁', 'w-1': 'ω₀', 'R-1': 'R', 'k-1': 'ratio' }, why: S`$\alpha_1$ and the ratio from part b.` },
      { kind: 'calc', label: S`$\frac{\pi}{2} + 1.253 = 2.824$`, to: S`C = -\frac{2.824}{314.16\cdot 50\cdot\ln 0.9500}`, why: S`$1.5708 + 1.253 = 2.824$ rad: how long the capacitor carries the load.` },
      { kind: 'calc', label: S`$\ln 0.9500 = -0.05128$`, to: S`C = -\frac{2.824}{314.16\cdot 50\cdot(-0.05128)}`, why: 'Negative, as the log of a number below 1 must be.' },
      { kind: 'calc', label: 'Multiply the bottom', to: S`C = -\frac{2.824}{-805.5}`, why: S`$314.16\cdot 50 = 15\,708$ and $15\,708\cdot(-0.05128) = -805.5$.` },
      { kind: 'calc', label: S`$-2.824 \div (-805.5)$`, to: S`C = 0.003506\text{ F}`, why: 'Minus divided by minus is plus.' },
      { kind: 'result', label: 'In millifarads', to: S`C = 3.51\text{ mF} \approx 3.5\text{ mF}`, why: S`The exercise's answer, $C \approx 3.5$ mF.` },
      { kind: 'check', label: 'Does it give the 5 % drop?', from: S`e^{-\frac{\pi/2 + \alpha_1}{\omega_0RC}}`, to: S`e^{-\frac{2.824}{314.16\cdot 50\cdot 0.003506}} = e^{-0.05128} = 0.9500\ \checkmark`, why: S`$314.16\cdot 50\cdot 0.003506 = 55.07$ and $2.824/55.07 = 0.05128$: the capacitor ends at 95 % of $V_p$.` },
    ] },
    // 4
    { type: 'guided', title: 'Your turn: size the capacitor of the 120 V, 60 Hz bridge', problem: S`Continue the guided exercise of the previous lesson: $V_p = 169.7$ V, $60$ Hz, $R = 40\ \Omega$, $\Delta v = 16.97$ V, so $\frac{V_p - \Delta v}{V_p} = 0.9$ and $\alpha_1 = 1.120$ rad. Find $C$.`, steps: [
      { prompt: S`$\frac{\pi}{2} + \alpha_1$, in rad.`, ask: { kind: 'numeric', answer: 'pi/2+asin(0.9)', tol: 0.01, label: 'π/2 + α₁ =' }, hint: S`$1.5708 + 1.120$.`, reveal: S`$2.691$ rad.` },
      { prompt: S`$\ln 0.9$.`, ask: { kind: 'numeric', answer: 'log(0.9)', tol: 0.01, label: 'ln 0.9 =' }, hint: 'Natural logarithm: negative for a number below 1.', reveal: S`$\ln 0.9 = -0.1054$.` },
      { prompt: S`$\omega_0R = 2\pi\cdot 60\cdot 40$, in rad/s · Ω.`, ask: { kind: 'numeric', answer: '2*pi*60*40', tol: 0.01, label: 'ω₀R =' }, hint: S`$\omega_0 = 377.0$ rad/s.`, reveal: S`$\omega_0R = 15\,080$.` },
      { prompt: S`$C = -\dfrac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\ln 0.9}$, in mF.`, ask: { kind: 'numeric', answer: '-(pi/2+asin(0.9))/(2*pi*60*40*log(0.9))*1000', tol: 0.01, label: 'C (mF) =' }, hint: S`$-2.691 / (15\,080\cdot(-0.1054))$, then $\times 1000$ for mF.`, reveal: S`$C = 1.693$ mF.` },
    ], finale: S`Check: $\omega_0RC = 15\,080\cdot 0.001693 = 25.54$ and $e^{-2.691/25.54} = e^{-0.1054} = 0.9$ ✓.` },
  ],
  lecture: [
    { say: 'Part c of Exercise 4 asks the design question: how big must the capacitor C be, so that the ripple stays at 16.26 volts? On the graph, a larger capacitance C makes the discharge slower.', show: 1 },
    { say: 'The condition: half a period after the peak, at pi plus alpha 1, the discharge must have fallen by exactly the ripple delta v. Put pi plus alpha 1 into the discharge formula.', clear: true, show: 2, step: 0 },
    { say: 'Pi over 2 minus pi is minus pi over 2.', step: 1 },
    { say: 'Take the minus sign out of the bracket: the exponent is minus 1 over omega 0 R C, times pi over 2 plus alpha 1.', step: 2 },
    { say: 'Divide both sides by the peak voltage V p.', step: 3,
      moves: { 'p-1': 'The peak voltage V p leaves the left side and goes underneath on the right.' } },
    { say: 'The capacitance C is stuck inside an exponent. Take the natural logarithm of both sides.', step: 4 },
    { say: 'The logarithm of e to the x is x: the exponent comes down.', step: 5 },
    { say: 'Write the left side as one fraction: pi over 2 plus alpha 1, over omega 0 R C.', step: 6 },
    { say: 'Multiply both sides by the capacitance C.', step: 7,
      moves: { 'C-1': 'The capacitance C leaves the denominator on the left and multiplies the logarithm on the right.' } },
    { say: 'Divide both sides by the logarithm.', step: 8,
      moves: { 'L-1': 'The logarithm moves underneath on the left, and the capacitance C stands alone.' } },
    { say: 'Read it right to left. The ratio is below 1, so its logarithm is negative, and the minus sign makes the capacitance C positive.', step: 9 },
    { say: 'With the exercise numbers: alpha 1 of 1.253 radians, omega 0 of 314.16 radians per second, a load resistance R of 50 ohms, and the ratio 0.95.', clear: true, show: 3, step: 0,
      moves: { 'a-1': '1.253 comes in for alpha 1.', 'w-1': '314.16 comes in for omega 0.', 'R-1': '50 ohms comes in for the resistance R.', 'k-1': '0.95 comes in for the ratio.' } },
    { say: 'Pi over 2 plus 1.253 is 2.824 radians: how long the capacitor carries the load alone.', step: 1 },
    { say: 'The natural logarithm of 0.95 is minus 0.05128.', step: 2 },
    { say: 'Multiply the bottom: 314.16 times 50 times minus 0.05128 is minus 805.5.', step: 3 },
    { say: 'Minus divided by minus is plus: 0.003506 farads.', step: 4 },
    { say: 'So the capacitance C is 3.5 millifarads, the exercise\'s answer.', step: 5 },
    { say: 'Check: with that capacitor, the discharge ends at exactly 95 percent of the peak.', step: 6 },
    { say: 'Your turn: size the capacitor for the 120 volt, 60 hertz bridge.', clear: true, show: 4 },
    { say: 'Well done. A smaller ripple ratio makes the logarithm smaller, and the capacitor C larger.' },
    { say: 'To sum up: set the discharge at pi plus alpha 1 equal to V p minus delta v, take the logarithm, and solve for the capacitance C.', clear: true,
      show: { type: 'board', title: 'Filter capacitor', tex: S`C = -\frac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\ln\frac{V_p - \Delta v}{V_p}}` } },
  ],
};

// ───────────── Lesson 10 ─────────────

// one repeating piece of the filtered output (C = 3.506 mF, ω0RC = 55.07), shaded from α1 to π + α1
const PIECE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'One repeating piece of the filtered output',
  functions: [{ expr: '325.3*abs(sin(pi*x))', label: 'bridge output', dash: true }, { expr: '325.3*max(abs(sin(pi*x)), exp(-mod(pi*x - pi/2, pi)/55.07))', label: '$v$ with $C = 3.5$ mF' }],
  shade: { expr: '325.3*max(abs(sin(pi*x)), exp(-mod(pi*x - pi/2, pi)/55.07))', from: 0.3989, to: 1.3989 },
  points: [{ x: 0.3989, y: 309.0, label: 'α₁' }, { x: 0.5, y: 325.3, label: 'π/2' }, { x: 1.3989, y: 309.0, label: 'π + α₁' }],
  xlim: [0, 2], ylim: [0, 360], xlabel: 'α / π', ylabel: 'v (V)',
  readout: S`The shaded piece, from $\alpha_1 = 1.253$ rad to $\pi + \alpha_1$, repeats every $\pi$: a source part up to $\pi/2$, then one whole discharge.`,
} };

const VD = { s: 1, e: 2, k: 3, Ia: 4, Ib: 5, Vp: 6, a: 7, W: 8, dv: 9 };

const L_DCV = {
  id: 'filter-dc',
  title: 'The filtered output: average DC voltage',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 (2e): the DC level of the filtered output is its average, $V = \frac{1}{2\pi}\int_0^{2\pi} v(\alpha)\,\mathrm d\alpha$. Because $v$ repeats every $\pi$, one piece from $\alpha_1$ to $\pi + \alpha_1$ (a source part and one whole discharge) is enough, counted twice.</p>` },
    // 1
    PIECE_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'Exercise 4 (2e): the average output voltage', colors: VD, steps: [
      { kind: 'start', label: S`One piece from $\alpha_1$ to $\pi + \alpha_1$, twice`, from: S`V = \frac{1}{2\pi}\int_0^{2\pi} v\,\mathrm d\alpha`, to: S`V = \frac{2}{2\pi}\int_{\alpha_1}^{\pi + \alpha_1} v\,\mathrm d\alpha`, why: S`The output repeats every $\pi$, so one period holds two identical pieces. Any stretch of length $\pi$ covers one piece; from $\alpha_1$ it is a source part followed by one whole discharge.` },
      { kind: 'calc', label: S`$\frac{2}{2\pi} = \frac{1}{\pi}$`, to: S`V = \frac{1}{\pi}\int_{\alpha_1}^{\pi + \alpha_1} v\,\mathrm d\alpha`, why: 'Cancel the 2.' },
      { kind: 'expand', label: S`Split at $\frac{\pi}{2}$`, to: S`V = \frac{1}{\pi}\left(\int_{\alpha_1}^{\pi/2} v\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} v\,\mathrm d\alpha\right)`, why: S`At $\pi/2$ the source hands over to the capacitor.` },
      { kind: 'sub', label: 'The two pieces of the output', from: S`V = \frac{1}{\pi}\left(\int_{\alpha_1}^{\pi/2} \T{s-x}{v}\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} \T{e-x}{v}\,\mathrm d\alpha\right)\qquad v = \T{s-1}{V_p\sin\alpha},\ \T{e-1}{V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}}`, to: S`V = \frac{1}{\pi}\left(\int_{\alpha_1}^{\pi/2} \T{s-1}{V_p\sin\alpha}\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} \T{e-1}{V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}}\,\mathrm d\alpha\right)`, arrows: { 's-1': 'source', 'e-1': 'discharge' }, why: 'From part a.' },
      { kind: 'factor', label: S`Take $V_p$ out of both integrals`, to: S`V = \frac{1}{\pi}\cdot V_p\left(\int_{\alpha_1}^{\pi/2}\sin\alpha\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha\right)`, why: S`$V_p$ is a constant factor of both integrands.` },
      { kind: 'calc', label: S`$\frac{1}{\pi}\cdot V_p = \frac{V_p}{\pi}$`, to: S`V = \frac{V_p}{\pi}\left(\int_{\alpha_1}^{\pi/2}\sin\alpha\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha\right)`, why: 'The number goes on top.' },
      { kind: 'start', label: S`Name the two integrals $I_1$ and $I_2$`, to: S`V = \frac{V_p}{\pi}\left(I_1 + I_2\right)`, why: 'Work them out one at a time.' },
      { kind: 'calculus', label: S`$I_1$: antiderivative of $\sin$ is $-\cos$`, from: S`I_1 = \int_{\alpha_1}^{\pi/2}\sin\alpha\,\mathrm d\alpha`, to: S`I_1 = \Big[-\cos\alpha\Big]_{\alpha_1}^{\pi/2}`, why: S`$\frac{\mathrm d}{\mathrm d\alpha}(-\cos\alpha) = \sin\alpha$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`I_1 = -\cos\frac{\pi}{2} - (-\cos\alpha_1)`, why: S`$F(\frac\pi2) - F(\alpha_1)$.` },
      { kind: 'calc', label: S`$\cos\frac{\pi}{2} = 0$`, to: S`I_1 = 0 + \cos\alpha_1`, why: S`A quarter turn points straight up: cosine 0. Minus a minus is plus.` },
      { kind: 'calc', label: S`$0 + \cos\alpha_1$`, to: S`I_1 = \cos\alpha_1`, why: 'Adding 0 changes nothing.' },
      { kind: 'calculus', label: S`$I_2$: antiderivative of the exponential`, from: S`I_2 = \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha`, to: S`I_2 = \Big[-\omega_0RC\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\Big]_{\pi/2}^{\pi + \alpha_1}`, why: S`The exponent changes at the rate $-\frac{1}{\omega_0RC}$, so divide by it: multiply by $-\omega_0RC$. Check: $\frac{\mathrm d}{\mathrm d\alpha}\left(-\omega_0RC\,e^{\dots}\right) = -\omega_0RC\cdot\left(-\frac{1}{\omega_0RC}\right)e^{\dots} = e^{\dots}$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`I_2 = -\omega_0RC\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\pi-\alpha_1\right)} - \left(-\omega_0RC\,e^{0}\right)`, why: S`At $\alpha = \pi/2$ the exponent is $\frac\pi2 - \frac\pi2 = 0$.` },
      { kind: 'calc', label: S`$e^0 = 1$, and minus a minus is plus`, to: S`I_2 = -\omega_0RC\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2}-\pi-\alpha_1\right)} + \omega_0RC`, why: S`$-(-\omega_0RC\cdot 1) = +\omega_0RC$.` },
      { kind: 'calc', label: S`$\frac{\pi}{2} - \pi - \alpha_1 = -\left(\frac{\pi}{2} + \alpha_1\right)$`, to: S`I_2 = -\omega_0RC\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)} + \omega_0RC`, why: S`$\frac\pi2 - \pi = -\frac\pi2$; then take the minus out of the bracket.` },
      { kind: 'sub', label: 'From part c: the exponential is the ripple ratio', from: S`I_2 = -\omega_0RC\,\T{k-x}{e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)}} + \omega_0RC\qquad e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)} = \T{k-1}{\frac{V_p - \Delta v}{V_p}}`, to: S`I_2 = -\omega_0RC\,\T{k-1}{\frac{V_p - \Delta v}{V_p}} + \omega_0RC`, arrows: { 'k-1': 'part c' }, why: S`Part c set exactly this exponential equal to $\frac{V_p - \Delta v}{V_p}$: the capacitor ends one ripple below the peak.` },
      { kind: 'calc', label: S`Swap the terms; write $\omega_0RC$ as $\omega_0RC\cdot 1$`, to: S`I_2 = \omega_0RC\cdot 1 - \omega_0RC\,\frac{V_p - \Delta v}{V_p}`, why: 'The order of a sum does not matter, and multiplying by 1 changes nothing. Now both terms show the factor ω₀RC.' },
      { kind: 'factor', label: S`Take $\omega_0RC$ out`, to: S`I_2 = \omega_0RC\left(1 - \frac{V_p - \Delta v}{V_p}\right)`, why: S`$aX - aY = a(X - Y)$.` },
      { kind: 'calc', label: S`Write $1$ as $\frac{V_p}{V_p}$`, to: S`I_2 = \omega_0RC\left(\frac{V_p}{V_p} - \frac{V_p - \Delta v}{V_p}\right)`, why: 'Same denominator, so the fractions can be subtracted.' },
      { kind: 'calc', label: 'Subtract the numerators', to: S`I_2 = \omega_0RC\,\frac{V_p - (V_p - \Delta v)}{V_p}`, why: S`Keep the bracket: the whole of $V_p - \Delta v$ is subtracted.` },
      { kind: 'calc', label: S`$V_p - V_p + \Delta v = \Delta v$`, to: S`I_2 = \omega_0RC\,\frac{\Delta v}{V_p}`, why: 'The minus in front of the bracket flips both signs inside.' },
      { kind: 'sub', label: S`Put $I_1$ and $I_2$ back`, from: S`V = \frac{V_p}{\pi}\left(\T{Ia-x}{I_1} + \T{Ib-x}{I_2}\right)\qquad I_1 = \T{Ia-1}{\cos\alpha_1},\ I_2 = \T{Ib-1}{\omega_0RC\,\frac{\Delta v}{V_p}}`, to: S`V = \frac{V_p}{\pi}\left(\T{Ia-1}{\cos\alpha_1} + \T{Ib-1}{\omega_0RC\,\frac{\Delta v}{V_p}}\right)`, arrows: { 'Ia-1': 'I₁', 'Ib-1': 'I₂' }, why: S`The average output voltage of the filtered bridge.` },
    ] },
    // 3
    { type: 'derive', title: 'With numbers: Exercise 4 values', given: S`\T{Vp-0}{V_p} = 325.3\text{ V},\quad \T{a-0}{\alpha_1} = 1.2533,\quad \T{W-0}{\omega_0RC} = 55.07,\quad \T{dv-0}{\Delta v} = 16.26\text{ V}`, colors: VD, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`V = \frac{\T{Vp-x}{V_p}}{\pi}\left(\cos\T{a-x}{\alpha_1} + \T{W-x}{\omega_0RC}\,\frac{\T{dv-x}{\Delta v}}{\T{Vp-y}{V_p}}\right)\qquad V_p = \T{Vp-1}{325.3},\ \alpha_1 = \T{a-1}{1.2533},\ \omega_0RC = \T{W-1}{55.07},\ \Delta v = \T{dv-1}{16.26}`, to: S`V = \frac{\T{Vp-1}{325.3}}{\pi}\left(\cos\T{a-1}{1.2533} + \T{W-1}{55.07}\cdot\frac{\T{dv-1}{16.26}}{\T{Vp-2}{325.3}}\right)`, map: { 'Vp-1': ['Vp-1', 'Vp-2'] }, arrows: { 'Vp-1': 'V_p twice', 'a-1': 'α₁', 'W-1': 'ω₀RC', 'dv-1': 'Δv' }, why: S`$\alpha_1$ from part b, $\omega_0RC = 314.16\cdot 50\cdot 0.003506$ from part c.` },
      { kind: 'calc', label: S`$\cos 1.2533 = 0.3122$`, to: S`V = \frac{325.3}{\pi}\left(0.3122 + 55.07\cdot\frac{16.26}{325.3}\right)`, why: 'Calculator in radians.' },
      { kind: 'calc', label: S`$16.26 \div 325.3 = 0.04999$`, to: S`V = \frac{325.3}{\pi}\left(0.3122 + 55.07\cdot 0.04999\right)`, why: 'The ripple is 5 % of the peak.' },
      { kind: 'calc', label: S`$55.07\cdot 0.04999 = 2.753$`, to: S`V = \frac{325.3}{\pi}\left(0.3122 + 2.753\right)`, why: 'The discharge part dominates: the capacitor carries the load most of the time.' },
      { kind: 'calc', label: 'Add the bracket', to: S`V = \frac{325.3}{\pi}\cdot 3.065`, why: S`$0.3122 + 2.753 = 3.065$.` },
      { kind: 'calc', label: S`$325.3 \div \pi = 103.54$`, to: S`V = 103.54\cdot 3.065`, why: 'The same 103.5 V as the half-wave average.' },
      { kind: 'result', label: S`$103.54\cdot 3.065$`, to: S`V = 317.35\text{ V}`, why: S`The exercise's answer: $V \approx 317.35$ V, against $207.1$ V without the capacitor.` },
      { kind: 'check', label: 'Between the lowest and the highest output?', from: S`V_p - \Delta v < V < V_p`, to: S`309.0 < 317.35 < 325.3\ \checkmark`, why: 'The output only swings between 309.0 V and 325.3 V, so its average must lie in between.' },
    ] },
    // 4
    { type: 'guided', title: 'Your turn: the DC level of the 120 V, 60 Hz bridge', problem: S`Continue the guided bridge: $V_p = 169.7$ V, $\alpha_1 = 1.120$ rad, $\omega_0RC = 25.54$, $\Delta v/V_p = 0.1$. Find the average output voltage $V = \frac{V_p}{\pi}\left(\cos\alpha_1 + \omega_0RC\,\frac{\Delta v}{V_p}\right)$.`, steps: [
      { prompt: S`$\cos\alpha_1$.`, ask: { kind: 'numeric', answer: 'cos(asin(0.9))', tol: 0.01, label: 'cos α₁ =' }, hint: 'Calculator in radians: cos 1.120.', reveal: S`$\cos\alpha_1 = 0.4359$.` },
      { prompt: S`$\omega_0RC\,\frac{\Delta v}{V_p}$.`, ask: { kind: 'numeric', answer: '-(pi/2+asin(0.9))/log(0.9)*0.1', tol: 0.01, label: 'ω₀RC·Δv/V_p =' }, hint: S`$25.54\cdot 0.1$.`, reveal: S`$2.554$.` },
      { prompt: S`$\frac{V_p}{\pi}$, in V.`, ask: { kind: 'numeric', answer: '120*sqrt(2)/pi', tol: 0.01, label: 'V_p/π =' }, hint: S`$169.7/3.1416$.`, reveal: S`$54.02$ V.` },
      { prompt: S`$V$, in V.`, ask: { kind: 'numeric', answer: '120*sqrt(2)/pi*(cos(asin(0.9)) - (pi/2+asin(0.9))/log(0.9)*0.1)', tol: 0.01, label: 'V =' }, hint: S`$54.02\cdot(0.4359 + 2.554)$.`, reveal: S`$V = 54.02\cdot 2.990 = 161.5$ V.` },
    ], finale: S`Check: $152.7 < 161.5 < 169.7$ V ✓, between the lowest and the highest output.` },
  ],
  lecture: [
    { say: 'Part e of Exercise 4: what D C voltage does the filtered output deliver? Its average. The output repeats every pi, so the shaded piece, from alpha 1 to pi plus alpha 1, tells the whole story.', show: 1 },
    { say: 'Start from the average voltage V: 1 over 2 pi, times the integral of the output voltage v over one period. The period holds two identical pieces, so take the piece from alpha 1 to pi plus alpha 1, twice.', clear: true, show: 2, step: 0 },
    { say: '2 over 2 pi is 1 over pi.', step: 1 },
    { say: 'Split the piece at pi over 2, where the source hands over to the capacitor.', step: 2 },
    { say: 'Put in the two pieces of the output voltage v: V p sine alpha before pi over 2, and the discharge after it.', step: 3,
      moves: { 's-1': 'V p sine alpha goes into the first integral.', 'e-1': 'And the discharge goes into the second.' } },
    { say: 'The peak voltage V p is in both integrals. Take it out in front.', step: 4 },
    { say: '1 over pi times V p is V p over pi.', step: 5 },
    { say: 'Give the two integrals names: I 1 and I 2.', step: 6 },
    { say: 'First I 1: the antiderivative of sine alpha is minus cos alpha.', step: 7 },
    { say: 'Upper limit pi over 2, minus lower limit alpha 1.', step: 8 },
    { say: 'Cos pi over 2 is 0, and minus a minus is plus.', step: 9 },
    { say: 'So I 1 is cos alpha 1.', step: 10 },
    { say: 'Now I 2. The exponent changes at the rate minus 1 over omega 0 R C, so the antiderivative is the exponential times minus omega 0 R C. Differentiate it, and you get the exponential back.', step: 11 },
    { say: 'Upper limit pi plus alpha 1, minus lower limit pi over 2. At pi over 2 the exponent is 0.', step: 12 },
    { say: 'E to the 0 is 1, and minus a minus is plus.', step: 13 },
    { say: 'Pi over 2 minus pi minus alpha 1 is minus the bracket pi over 2 plus alpha 1.', step: 14 },
    { say: 'That exponential is exactly the ratio from part c: V p minus delta v, over V p. Put it in.', step: 15,
      moves: { 'k-1': 'V p minus delta v, over V p, takes the place of the exponential.' } },
    { say: 'Swap the two terms, and write the lone omega 0 R C as omega 0 R C times 1.', step: 16 },
    { say: 'Take omega 0 R C out of both terms.', step: 17 },
    { say: 'Write the 1 as V p over V p, so both fractions have the same denominator.', step: 18 },
    { say: 'Subtract the numerators. Keep the bracket: all of V p minus delta v is subtracted.', step: 19 },
    { say: 'V p minus V p is 0, leaving delta v. So I 2 is omega 0 R C times delta v over V p.', step: 20 },
    { say: 'Put I 1 and I 2 back: the average voltage V is V p over pi, times the sum of cos alpha 1 and omega 0 R C times delta v over V p.', step: 21,
      moves: { 'Ia-1': 'Cos alpha 1 takes the place of I 1.', 'Ib-1': 'Omega 0 R C times delta v over V p takes the place of I 2.' } },
    { say: 'With the exercise numbers: a peak voltage V p of 325.3 volts, alpha 1 of 1.2533 radians, omega 0 R C of 55.07, and a ripple delta v of 16.26 volts.', clear: true, show: 3, step: 0,
      moves: { 'Vp-1': '325.3 volts goes in front and under the ripple.', 'a-1': '1.2533 comes in for alpha 1.', 'W-1': '55.07 comes in for omega 0 R C.', 'dv-1': '16.26 volts comes in for the ripple delta v.' } },
    { say: 'Cos 1.2533 is 0.3122.', step: 1 },
    { say: '16.26 divided by 325.3 is 0.04999: the ripple is 5 percent of the peak.', step: 2 },
    { say: '55.07 times 0.04999 is 2.753. The discharge part dominates.', step: 3 },
    { say: 'The bracket adds up to 3.065.', step: 4 },
    { say: '325.3 over pi is 103.54.', step: 5 },
    { say: 'So the average voltage V is 317.35 volts, the exercise\'s answer, against 207.1 volts without the capacitor.', step: 6 },
    { say: 'Check: it lies between the lowest output, 309.0 volts, and the peak, 325.3 volts.', step: 7 },
    { say: 'Your turn: the D C level of the 120 volt, 60 hertz bridge.', clear: true, show: 4 },
    { say: 'Well done. With a 10 percent ripple the D C level is still 95 percent of the peak.' },
    { say: 'To sum up: the average voltage V of the filtered bridge is V p over pi, times cos alpha 1 plus omega 0 R C times delta v over V p.', clear: true,
      show: { type: 'board', title: 'Filtered DC level', tex: S`V = \frac{V_p}{\pi}\left(\cos\alpha_1 + \omega_0RC\,\frac{\Delta v}{V_p}\right)` } },
  ],
};

// ───────────── Lesson 11 ─────────────

const PD = { i: 1, s: 2, e: 3, k: 4, Ja: 5, Jb: 6, Vp: 7, R: 8, a: 9, W: 10 };

const L_POW = {
  id: 'filter-power',
  title: 'The filtered output: average load power',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Exercise 4 (2d): the average power of the load over one source period is $P = \frac1T\int_0^T v\,i\,\mathrm dt = \frac{1}{2\pi}\int_0^{2\pi} v(\alpha)\,i(\alpha)\,\mathrm d\alpha$, with $i = v/R$. The same two pieces as for the DC level, now squared. Bridge-plus-capacitor supplies like this one sit in LED bulb drivers and small motor supplies (hair dryers).</p>` },
    // 1
    PIECE_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'Exercise 4 (2d): the average load power', colors: PD, steps: [
      { kind: 'sub', label: S`Resistive load: $i = \frac{v}{R}$`, from: S`P = \frac{1}{2\pi}\int_0^{2\pi} v\,\T{i-x}{i}\,\mathrm d\alpha\qquad i = \T{i-1}{\frac{v}{R}}`, to: S`P = \frac{1}{2\pi}\int_0^{2\pi} v\,\T{i-1}{\frac{v}{R}}\,\mathrm d\alpha`, arrows: { 'i-1': 'Ohm' }, why: 'The load current follows the load voltage.' },
      { kind: 'calc', label: S`$v\cdot\frac{v}{R} = \frac{v^2}{R}$`, to: S`P = \frac{1}{2\pi}\int_0^{2\pi}\frac{v^2}{R}\,\mathrm d\alpha`, why: 'v times v is v squared.' },
      { kind: 'calc', label: S`One piece from $\alpha_1$ to $\pi + \alpha_1$, twice`, to: S`P = \frac{2}{2\pi}\int_{\alpha_1}^{\pi + \alpha_1}\frac{v^2}{R}\,\mathrm d\alpha`, why: S`$v^2$ repeats every $\pi$ just like $v$.` },
      { kind: 'calc', label: S`$\frac{2}{2\pi} = \frac{1}{\pi}$`, to: S`P = \frac{1}{\pi}\int_{\alpha_1}^{\pi + \alpha_1}\frac{v^2}{R}\,\mathrm d\alpha`, why: 'Cancel the 2.' },
      { kind: 'factor', label: S`Take the constant $\frac{1}{R}$ out of the integral`, to: S`P = \frac{1}{\pi}\cdot\frac{1}{R}\int_{\alpha_1}^{\pi + \alpha_1} v^2\,\mathrm d\alpha`, why: S`$R$ does not depend on $\alpha$.` },
      { kind: 'calc', label: S`$\frac{1}{\pi}\cdot\frac{1}{R} = \frac{1}{\pi R}$`, to: S`P = \frac{1}{\pi R}\int_{\alpha_1}^{\pi + \alpha_1} v^2\,\mathrm d\alpha`, why: 'Multiply the fractions.' },
      { kind: 'expand', label: S`Split at $\frac{\pi}{2}$`, to: S`P = \frac{1}{\pi R}\left(\int_{\alpha_1}^{\pi/2} v^2\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} v^2\,\mathrm d\alpha\right)`, why: 'Source part, then discharge.' },
      { kind: 'sub', label: 'The squares of the two pieces', from: S`P = \frac{1}{\pi R}\left(\int_{\alpha_1}^{\pi/2} \T{s-x}{v^2}\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} \T{e-x}{v^2}\,\mathrm d\alpha\right)\qquad v^2 = \T{s-1}{V_p^2\sin^2\alpha},\ \T{e-1}{V_p^2\,e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}}`, to: S`P = \frac{1}{\pi R}\left(\int_{\alpha_1}^{\pi/2} \T{s-1}{V_p^2\sin^2\alpha}\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} \T{e-1}{V_p^2\,e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}}\,\mathrm d\alpha\right)`, arrows: { 's-1': '(V_p sin α)²', 'e-1': '(V_p eˣ)² = V_p² e²ˣ' },
        why: S`$(V_p\sin\alpha)^2 = V_p^2\sin^2\alpha$, and squaring an exponential doubles its exponent: $(e^x)^2 = e^{2x}$.` },
      { kind: 'factor', label: S`Take $V_p^2$ out of both integrals`, to: S`P = \frac{1}{\pi R}\cdot V_p^2\left(\int_{\alpha_1}^{\pi/2}\sin^2\alpha\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha\right)`, why: S`A constant factor of both integrands.` },
      { kind: 'calc', label: S`$\frac{1}{\pi R}\cdot V_p^2 = \frac{V_p^2}{\pi R}$`, to: S`P = \frac{V_p^2}{\pi R}\left(\int_{\alpha_1}^{\pi/2}\sin^2\alpha\,\mathrm d\alpha + \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha\right)`, why: 'The number goes on top.' },
      { kind: 'start', label: S`Name the integrals $J_1$ and $J_2$`, to: S`P = \frac{V_p^2}{\pi R}\left(J_1 + J_2\right)`, why: 'One at a time.' },
      { kind: 'sub', label: S`$J_1$: $\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}$`, from: S`J_1 = \int_{\alpha_1}^{\pi/2}\T{s-x}{\sin^2\alpha}\,\mathrm d\alpha\qquad \sin^2\alpha = \T{s-2}{\frac{1 - \cos 2\alpha}{2}}`, to: S`J_1 = \int_{\alpha_1}^{\pi/2}\T{s-2}{\frac{1 - \cos 2\alpha}{2}}\,\mathrm d\alpha`, arrows: { 's-2': 'identity' }, why: S`From $\cos 2\alpha = 1 - 2\sin^2\alpha$.` },
      { kind: 'calculus', label: 'Integrate term by term', to: S`J_1 = \Big[\frac{\alpha}{2} - \frac{\sin 2\alpha}{4}\Big]_{\alpha_1}^{\pi/2}`, why: S`$\int\frac12 = \frac\alpha2$; $\int\frac{\cos 2\alpha}{2} = \frac{\sin 2\alpha}{4}$ (the inner 2 divides once more).` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`J_1 = \Big(\frac{\pi}{4} - \frac{\sin\pi}{4}\Big) - \Big(\frac{\alpha_1}{2} - \frac{\sin 2\alpha_1}{4}\Big)`, why: S`At $\frac\pi2$: $\frac{\pi/2}{2} = \frac\pi4$ and $2\cdot\frac\pi2 = \pi$.` },
      { kind: 'calc', label: S`$\sin\pi = 0$`, to: S`J_1 = \Big(\frac{\pi}{4} - 0\Big) - \Big(\frac{\alpha_1}{2} - \frac{\sin 2\alpha_1}{4}\Big)`, why: 'Half a turn: back on the horizontal axis.' },
      { kind: 'calc', label: 'Open the brackets', to: S`J_1 = \frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4}`, why: 'The minus in front of the second bracket flips both signs inside.' },
      { kind: 'calculus', label: S`$J_2$: antiderivative of the exponential`, from: S`J_2 = \int_{\pi/2}^{\pi + \alpha_1} e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\,\mathrm d\alpha`, to: S`J_2 = \Big[-\frac{\omega_0RC}{2}\,e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\alpha\right)}\Big]_{\pi/2}^{\pi + \alpha_1}`, why: S`The exponent changes at the rate $-\frac{2}{\omega_0RC}$; dividing by it multiplies by $-\frac{\omega_0RC}{2}$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`J_2 = -\frac{\omega_0RC}{2}\,e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\pi-\alpha_1\right)} - \Big(-\frac{\omega_0RC}{2}\,e^{0}\Big)`, why: S`At $\frac\pi2$ the exponent is 0.` },
      { kind: 'calc', label: S`$e^0 = 1$, and minus a minus is plus`, to: S`J_2 = -\frac{\omega_0RC}{2}\,e^{\frac{2}{\omega_0RC}\left(\frac{\pi}{2}-\pi-\alpha_1\right)} + \frac{\omega_0RC}{2}`, why: 'Signs.' },
      { kind: 'calc', label: S`$\frac{\pi}{2} - \pi - \alpha_1 = -\left(\frac{\pi}{2} + \alpha_1\right)$`, to: S`J_2 = -\frac{\omega_0RC}{2}\,e^{-\frac{2}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)} + \frac{\omega_0RC}{2}`, why: 'Take the minus out of the bracket.' },
      { kind: 'calc', label: S`$e^{2x} = \left(e^{x}\right)^2$`, to: S`J_2 = -\frac{\omega_0RC}{2}\left(e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)}\right)^2 + \frac{\omega_0RC}{2}`, why: 'Read the exponent rule backwards, so the exponential of part c appears.' },
      { kind: 'sub', label: 'From part c: the ripple ratio', from: S`J_2 = -\frac{\omega_0RC}{2}\T{k-x}{\left(e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)}\right)}^2 + \frac{\omega_0RC}{2}\qquad e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2}+\alpha_1\right)} = \T{k-1}{\frac{V_p - \Delta v}{V_p}}`, to: S`J_2 = -\frac{\omega_0RC}{2}\T{k-1}{\left(\frac{V_p - \Delta v}{V_p}\right)}^2 + \frac{\omega_0RC}{2}`, arrows: { 'k-1': 'part c' }, why: 'The capacitor ends one ripple below the peak.' },
      { kind: 'calc', label: S`Swap the terms; write $\frac{\omega_0RC}{2}$ as $\frac{\omega_0RC}{2}\cdot 1$`, to: S`J_2 = \frac{\omega_0RC}{2}\cdot 1 - \frac{\omega_0RC}{2}\left(\frac{V_p - \Delta v}{V_p}\right)^2`, why: 'Now both terms show the same factor.' },
      { kind: 'factor', label: S`Take $\frac{\omega_0RC}{2}$ out`, to: S`J_2 = \frac{\omega_0RC}{2}\left(1 - \left(\frac{V_p - \Delta v}{V_p}\right)^2\right)`, why: S`$aX - aY = a(X - Y)$.` },
      { kind: 'sub', label: S`Put $J_1$ and $J_2$ back`, from: S`P = \frac{V_p^2}{\pi R}\left(\T{Ja-x}{J_1} + \T{Jb-x}{J_2}\right)\qquad J_1 = \T{Ja-1}{\frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4}},\ J_2 = \T{Jb-1}{\frac{\omega_0RC}{2}\left(1 - \left(\frac{V_p - \Delta v}{V_p}\right)^2\right)}`, to: S`P = \frac{V_p^2}{\pi R}\left(\T{Ja-1}{\frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4}} + \T{Jb-1}{\frac{\omega_0RC}{2}\left(1 - \left(\frac{V_p - \Delta v}{V_p}\right)^2\right)}\right)`, arrows: { 'Ja-1': 'J₁', 'Jb-1': 'J₂' }, why: 'The average load power of the filtered bridge.' },
    ] },
    // 3
    { type: 'derive', title: 'With numbers: Exercise 4 values', given: S`\T{Vp-0}{V_p} = 230\sqrt2\text{ V},\quad \T{R-0}{R} = 50\ \Omega,\quad \T{a-0}{\alpha_1} = 1.2533,\quad \T{W-0}{\omega_0RC} = 55.07,\quad \T{k-0}{\tfrac{V_p - \Delta v}{V_p}} = 0.95`, colors: PD, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`P = \frac{\T{Vp-x}{V_p}^2}{\pi\,\T{R-x}{R}}\left(\frac{\pi}{4} - \frac{\T{a-x}{\alpha_1}}{2} + \frac{\sin 2\T{a-y}{\alpha_1}}{4} + \frac{\T{W-x}{\omega_0RC}}{2}\left(1 - \T{k-x}{\left(\frac{V_p - \Delta v}{V_p}\right)}^2\right)\right)\qquad \T{Vp-1}{230\sqrt2},\ \T{R-1}{50},\ \T{a-1}{1.2533},\ \T{W-1}{55.07},\ \T{k-1}{0.95}`, to: S`P = \frac{(\T{Vp-1}{230\sqrt2})^2}{\pi\cdot\T{R-1}{50}}\left(\frac{\pi}{4} - \frac{\T{a-1}{1.2533}}{2} + \frac{\sin(2\cdot\T{a-2}{1.2533})}{4} + \frac{\T{W-1}{55.07}}{2}\left(1 - \T{k-1}{0.95}^2\right)\right)`, map: { 'a-1': ['a-1', 'a-2'] }, arrows: { 'Vp-1': 'V_p', 'R-1': 'R', 'a-1': 'α₁ twice', 'W-1': 'ω₀RC', 'k-1': 'ratio' }, why: 'All from parts b and c.' },
      { kind: 'calc', label: S`$(230\sqrt2)^2 = 105\,800$ and $\frac{105\,800}{50\pi} = 673.5$`, to: S`P = 673.5\left(\frac{\pi}{4} - \frac{1.2533}{2} + \frac{\sin 2.5066}{4} + \frac{55.07}{2}\left(1 - 0.95^2\right)\right)`, why: S`$230^2\cdot 2 = 105\,800$ V², and $50\pi = 157.08$ Ω.` },
      { kind: 'calc', label: S`Evaluate each term`, to: S`P = 673.5\left(0.7854 - 0.6267 + 0.1483 + 27.54\cdot 0.0975\right)`, why: S`$\pi/4 = 0.7854$; $1.2533/2 = 0.6267$; $\sin 2.5066 = 0.5933$, over 4 is $0.1483$; $55.07/2 = 27.54$; $1 - 0.9025 = 0.0975$.` },
      { kind: 'calc', label: S`$J_1 = 0.3071$ and $J_2 = 2.685$`, to: S`P = 673.5\left(0.3071 + 2.685\right)`, why: S`$0.7854 - 0.6267 + 0.1483 = 0.3071$; $27.54\cdot 0.0975 = 2.685$.` },
      { kind: 'calc', label: 'Add the bracket', to: S`P = 673.5\cdot 2.992`, why: 'Again the discharge part dominates.' },
      { kind: 'result', label: S`$673.5\cdot 2.992$`, to: S`P = 2015\text{ W} \approx 2.01\text{ kW}`, why: S`The exercise's answer, $P \approx 2.01$ kW.` },
      { kind: 'check', label: S`Nearly constant output: $P \approx V^2/R$?`, from: S`\frac{V^2}{R}`, to: S`\frac{317.35^2}{50} = 2014\text{ W} \approx 2015\text{ W}\ \checkmark`, why: 'The ripple is only 5 %, so the load sees almost a constant 317 V: its power is almost V²/R with the DC level of part e.' },
    ] },
    // 4
    { type: 'guided', title: 'Your turn: the load power of the 120 V, 60 Hz bridge', problem: S`Continue the guided bridge: $V_p = 169.7$ V, $R = 40\ \Omega$, $\alpha_1 = 1.120$ rad, $\omega_0RC = 25.54$, ratio $\frac{V_p - \Delta v}{V_p} = 0.9$.`, steps: [
      { prompt: S`Prefactor $\frac{V_p^2}{\pi R}$, in W.`, ask: { kind: 'numeric', answer: '(120*sqrt(2))^2/(pi*40)', tol: 0.01, label: 'V_p²/(πR) =' }, hint: S`$169.7^2 = 28\,800$; divide by $40\pi = 125.66$.`, reveal: S`$229.2$ W.` },
      { prompt: S`$J_1 = \frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4}$.`, ask: { kind: 'numeric', answer: 'pi/4 - asin(0.9)/2 + sin(2*asin(0.9))/4', tol: 0.01, label: 'J₁ =' }, hint: S`$0.7854 - 0.5599 + \frac{\sin 2.240}{4}$, with $\sin 2.240 = 0.7846$.`, reveal: S`$J_1 = 0.4217$.` },
      { prompt: S`$J_2 = \frac{\omega_0RC}{2}\left(1 - 0.9^2\right)$.`, ask: { kind: 'numeric', answer: '-(pi/2+asin(0.9))/log(0.9)/2*(1-0.81)', tol: 0.01, label: 'J₂ =' }, hint: S`$12.77\cdot 0.19$.`, reveal: S`$J_2 = 2.426$.` },
      { prompt: S`$P$, in W.`, ask: { kind: 'numeric', answer: '(120*sqrt(2))^2/(pi*40)*(pi/4 - asin(0.9)/2 + sin(2*asin(0.9))/4 - (pi/2+asin(0.9))/log(0.9)/2*0.19)', tol: 0.01, label: 'P =' }, hint: S`$229.2\cdot(0.4217 + 2.426)$.`, reveal: S`$P = 229.2\cdot 2.848 = 652.6$ W.` },
    ], finale: S`Check: $V^2/R = 161.5^2/40 = 652$ W $\approx 652.6$ W ✓ (DC level from the previous lesson).` },
  ],
  lecture: [
    { say: 'Part d of Exercise 4: how much power does the load take? The average power P is the average, over one period, of the voltage v times the current i. Same shaded piece, now squared.', show: 1 },
    { say: 'Start from the average power P: 1 over 2 pi, times the integral of the voltage v times the current i. The load is a resistor, so the current i is the voltage v over the resistance R.', clear: true, show: 2, step: 0,
      moves: { 'i-1': 'V over R takes the place of the current i.' } },
    { say: 'V times v over R is v squared over R.', step: 1 },
    { say: 'V squared repeats every pi too: take the piece from alpha 1 to pi plus alpha 1, twice.', step: 2 },
    { say: '2 over 2 pi is 1 over pi.', step: 3 },
    { say: 'The resistance R is a constant: take 1 over R out of the integral.', step: 4 },
    { say: '1 over pi times 1 over R is 1 over pi R.', step: 5 },
    { say: 'Split at pi over 2, source part and discharge.', step: 6 },
    { say: 'Put in the squares of the two pieces. Squaring an exponential doubles its exponent.', step: 7,
      moves: { 's-1': 'V p squared sine squared alpha goes into the first integral.', 'e-1': 'V p squared times e to twice the exponent goes into the second.' } },
    { say: 'Take V p squared out of both integrals.', step: 8 },
    { say: '1 over pi R times V p squared is V p squared over pi R.', step: 9 },
    { say: 'Call the two integrals J 1 and J 2.', step: 10 },
    { say: 'J 1: replace sine squared alpha with 1 minus cos 2 alpha, over 2.', step: 11,
      moves: { 's-2': '1 minus cos 2 alpha, over 2, takes the place of sine squared alpha.' } },
    { say: 'Integrate term by term: one half gives alpha over 2, and cos 2 alpha over 2 gives sine 2 alpha over 4.', step: 12 },
    { say: 'Upper limit pi over 2, minus lower limit alpha 1.', step: 13 },
    { say: 'Sine pi is 0.', step: 14 },
    { say: 'Open the brackets: the minus in front of the second one flips both signs inside.', step: 15 },
    { say: 'J 2: the exponent changes at the rate minus 2 over omega 0 R C, so the antiderivative carries the factor minus omega 0 R C over 2.', step: 16 },
    { say: 'Upper limit minus lower limit. At pi over 2 the exponent is 0.', step: 17 },
    { say: 'E to the 0 is 1, and minus a minus is plus.', step: 18 },
    { say: 'Tidy the exponent: minus 2 over omega 0 R C, times pi over 2 plus alpha 1.', step: 19 },
    { say: 'E to twice something is the square of e to that something.', step: 20 },
    { say: 'And that inner exponential is the ripple ratio from part c: V p minus delta v, over V p.', step: 21,
      moves: { 'k-1': 'V p minus delta v, over V p, takes the place of the exponential inside the square.' } },
    { say: 'Swap the terms, and write the lone omega 0 R C over 2 times 1.', step: 22 },
    { say: 'Take omega 0 R C over 2 out of both terms.', step: 23 },
    { say: 'Put J 1 and J 2 back into the average power P.', step: 24,
      moves: { 'Ja-1': 'The result for J 1 takes its place.', 'Jb-1': 'And the result for J 2 takes the place of J 2.' } },
    { say: 'With the exercise numbers: a peak voltage V p of 230 root 2 volts, a load resistance R of 50 ohms, alpha 1 of 1.2533, omega 0 R C of 55.07, and the ratio 0.95.', clear: true, show: 3, step: 0,
      moves: { 'Vp-1': '230 root 2 comes in for the peak voltage V p.', 'R-1': '50 ohms comes in for the resistance R.', 'a-1': '1.2533 comes in for alpha 1, twice.', 'W-1': '55.07 comes in for omega 0 R C.', 'k-1': '0.95 comes in for the ratio.' } },
    { say: '230 root 2, squared, is 105800, and divided by 50 pi that is 673.5 watts.', step: 1 },
    { say: 'Evaluate each term in the bracket.', step: 2 },
    { say: 'J 1 is 0.3071 and J 2 is 2.685.', step: 3 },
    { say: 'The bracket adds up to 2.992.', step: 4 },
    { say: 'So the average power P is 2015 watts, about 2.01 kilowatts: the exercise\'s answer.', step: 5 },
    { say: 'Check: with only 5 percent ripple, the load sees an almost constant 317 volts, and 317.35 squared over 50 ohms is 2014 watts.', step: 6 },
    { say: 'Your turn: the load power of the 120 volt, 60 hertz bridge.', clear: true, show: 4 },
    { say: 'Well done. Again, the power is close to the D C level squared over the resistance R.' },
    { say: 'Where do you meet this circuit? In an L E D bulb driver and in a hair dryer\'s motor supply: four diodes in a bridge, and a capacitor across the output.', show: { type: 'board', title: 'Applications', html: 'LED bulb driver · hair-dryer motor supply · chargers: bridge + filter capacitor' } },
    { say: 'To sum up: the average power P is V p squared over pi R, times the sum of the two integrals J 1 and J 2.', clear: true,
      show: { type: 'board', title: 'Filtered load power', tex: S`P = \frac{V_p^2}{\pi R}\left(\frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4} + \frac{\omega_0RC}{2}\left(1 - \left(\frac{V_p - \Delta v}{V_p}\right)^2\right)\right)` } },
  ],
};

// ───────────── Lesson 12 ─────────────

// Six-pulse bridge: columns for phases a, b, c; D1, D3, D5 on top, D2, D4, D6 below (as on the slides).
function tpSvg(hot, aria) {
  const col = [150, 230, 310], node = [110, 135, 160];
  const wires = col.map((x, k) => `M${x} 40V63M${x} 77V${node[k]}M${x} ${node[k]}V188M${x} 202V230`).join('');
  const dev = col.map((x) => diodeUp(x, 70) + diodeUp(x, 195)).join('');
  const path = hot === 14 ? '<path class="hot" d="M40 110H150V40H400V230H230V135H160a10 10 0 0 0 -20 0H40"/>'
    : hot === 16 ? '<path class="hot2" d="M40 110H150V40H400V230H310V160H240a10 10 0 0 0 -20 0H160a10 10 0 0 0 -20 0H40"/>' : '';
  return `<svg viewBox="0 0 440 250" role="img" aria-label="${aria}">
  <path class="sch" d="${wires}M150 40H400V105M400 165V230H150M40 110H150M40 135H140a10 10 0 0 1 20 0H230M40 160H140a10 10 0 0 1 20 0H220a10 10 0 0 1 20 0H310"/>
  <path class="sch" d="${resV(400, 105)}"/>${dev}${path}
  ${dot(150, 110)}${dot(230, 135)}${dot(310, 160)}${dot(230, 40)}${dot(310, 40)}${dot(230, 230)}${dot(310, 230)}
  <circle class="sch" cx="36" cy="110" r="3"/><circle class="sch" cx="36" cy="135" r="3"/><circle class="sch" cx="36" cy="160" r="3"/>
  ${txt(6, 114, 'va')}${txt(6, 139, 'vb')}${txt(6, 164, 'vc')}
  ${txt(162, 74, 'D1')}${txt(242, 74, 'D3')}${txt(322, 74, 'D5')}${txt(162, 216, 'D2')}${txt(242, 216, 'D4')}${txt(322, 216, 'D6')}
  ${txt(416, 140, 'R')}${txt(372, 110, '+')}${txt(372, 176, '−')}${txt(350, 144, 'VDC')}
</svg>`;
}
const TP_SVG = tpSvg(0, 'Three-phase diode bridge: phase inputs v_a, v_b, v_c on three columns; D1, D3, D5 on top connect the columns to the plus rail, D2, D4, D6 below connect the minus rail to the columns; the load R with V_DC sits between the rails.');
const TP14_SVG = tpSvg(14, 'Three-phase bridge with D1 and D4 conducting: current leaves phase a through D1, flows down the load R, and returns through D4 into phase b.');
const TP16_SVG = tpSvg(16, 'Three-phase bridge with D1 and D6 conducting: current leaves phase a through D1, flows down the load R, and returns through D6 into phase c.');

const LL = [['AB', 30], ['AC', -30], ['BC', -90], ['BA', -150], ['CA', -210], ['CB', -270]];
const TP_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Six-pulse output: the highest line-to-line voltage (400 V system)',
  functions: [...LL.map(([n, ph]) => ({ expr: `565.7*sin((x + (${ph}))*pi/180)`, label: S`$v_{${n}}$`, dash: true })), { expr: '565.7*cos((mod(x - 30, 60) - 30)*pi/180)', label: S`$V_o$` }],
  params: { th: { min: 30, max: 390, value: 30, step: 1, label: S`phase angle $\omega t$ (°)` } },
  points: [{ x: 'th', y: '565.7*cos((mod(th - 30, 60) - 30)*pi/180)' }],
  vlines: ['th'], hlines: [540.2], animate: { param: 'th', from: 30, to: 390, duration: 7000 },
  xlim: [0, 400], ylim: [-600, 620], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`$\omega t = {{th}}^\circ$: interval {{floor(mod(th - 30, 360)/60) + 1}} of 6, $V_o = {{565.7*cos((mod(th - 30, 60) - 30)*pi/180)}}$ V. Average (line): $540.2$ V.`,
} };

const TD = { v: 1, L: 2, c: 3, s: 4 };

const L_3PH = {
  id: 'three-phase-diode',
  title: 'The three-phase six-pulse diode rectifier',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Six diodes in a bridge rectify all three phases. Two diodes in the same column never conduct together; one diode from the top row and one from the bottom row of different columns conduct as a pair, and the output is the line-to-line voltage between their two phases (D1 with D4: $V_{DC} = v_a - v_b = v_{ab}$). The pairs hand over six times per cycle, every $60^\circ$: a <b>six-pulse rectifier</b>. Larger rectifiers use 12, 24 or 48 pulses. A three-phase rectifier is also the input stage of a variable-frequency motor drive (a back-to-back converter: 50 Hz grid → DC → inverter → new AC).</p>` },
    // 1
    { type: 'figure', svg: TP_SVG, caption: 'Three-phase diode rectifier: one column per phase.' },
    // 2
    { type: 'figure', svg: TP14_SVG, caption: S`D1 and D4 conduct: $V_{DC} = v_a - v_b = v_{ab}$.` },
    // 3
    { type: 'figure', svg: TP16_SVG, caption: S`60° later D1 and D6 conduct: $V_{DC} = v_a - v_c = v_{ac}$.` },
    // 4
    { type: 'table', head: ['Interval', S`$\omega t$`, 'Conducting pair', 'Output'], rows: [['1', '30°–90°', 'D1–D4', S`$v_A - v_B = v_{AB}$`], ['2', '90°–150°', 'D1–D6', S`$v_A - v_C = v_{AC}$`], ['3', '150°–210°', 'D3–D6', S`$v_B - v_C = v_{BC}$`], ['4', '210°–270°', 'D3–D2', S`$v_B - v_A = v_{BA}$`], ['5', '270°–330°', 'D5–D2', S`$v_C - v_A = v_{CA}$`], ['6', '330°–390°', 'D5–D4', S`$v_C - v_B = v_{CB}$`]] },
    // 5
    TP_PLOT,
    // 6
    { type: 'derive', symbolic: true, title: 'Average output of the six-pulse rectifier', colors: TD, steps: [
      { kind: 'start', label: S`Six identical $60^\circ$ segments`, from: S`V_{avg} = \frac{1}{2\pi}\int_0^{2\pi} v\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6}^{\pi/6} v\,\mathrm d(\omega t)`,
        why: S`The output repeats every $60^\circ = \frac{\pi}{3}$, so the period holds six equal segments. Measure $\omega t$ from the peak of one segment: it runs from $-\frac\pi6$ to $\frac\pi6$.` },
      { kind: 'sub', label: S`Around its peak the segment is $V_{LL,pk}\cos\omega t$`, from: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6}^{\pi/6} \T{v-x}{v}\,\mathrm d(\omega t)\qquad v = \T{v-1}{V_{LL,pk}\cos\omega t}`, to: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6}^{\pi/6} \T{v-1}{V_{LL,pk}\cos\omega t}\,\mathrm d(\omega t)`, arrows: { 'v-1': 'one line-to-line cap' }, why: 'A sine of amplitude V_LL,pk, seen from its peak, is a cosine.' },
      { kind: 'calc', label: S`$\frac{6}{2\pi} = \frac{3}{\pi}$`, to: S`V_{avg} = \frac{3}{\pi}\int_{-\pi/6}^{\pi/6} V_{LL,pk}\cos\omega t\,\mathrm d(\omega t)`, why: 'Cancel the 2.' },
      { kind: 'factor', label: S`Pull the constant $V_{LL,pk}$ out of the integral`, from: S`V_{avg} = \frac{3}{\pi}\int_{-\pi/6}^{\pi/6} \T{L-1}{V_{LL,pk}}\cos\omega t\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{3}{\pi}\cdot\T{L-1}{V_{LL,pk}}\int_{-\pi/6}^{\pi/6}\cos\omega t\,\mathrm d(\omega t)`, arrows: { 'L-1': 'constant out' }, why: S`$\int c\,f = c\int f$.` },
      { kind: 'calc', label: S`$\frac{3}{\pi}\cdot V_{LL,pk} = \frac{3V_{LL,pk}}{\pi}$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\int_{-\pi/6}^{\pi/6}\cos\omega t\,\mathrm d(\omega t)`, why: 'Into the numerator.' },
      { kind: 'calculus', label: S`Antiderivative of $\cos$ is $\sin$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\Big[\sin\omega t\Big]_{-\pi/6}^{\pi/6}`, why: S`$\frac{\mathrm d}{\mathrm dx}\sin x = \cos x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\sin\frac{\pi}{6} - \sin\left(-\frac{\pi}{6}\right)\right)`, why: S`$F(\frac\pi6) - F(-\frac\pi6)$.` },
      { kind: 'calc', label: S`$\sin\frac{\pi}{6} = \frac12$ and $\sin\left(-\frac{\pi}{6}\right) = -\frac12$`, from: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\T{s-1}{\sin\frac{\pi}{6}} - \T{s-2}{\sin\left(-\frac{\pi}{6}\right)}\right)`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\T{s-1}{\frac12} - \left(\T{s-2}{-\frac12}\right)\right)`, arrows: { 's-1': 'sin 30° = ½', 's-2': 'sin(−30°) = −½' }, why: S`Sine is odd: $\sin(-x) = -\sin x$.` },
      { kind: 'calc', label: S`$\frac12 + \frac12 = 1$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\cdot 1`, why: 'Minus a minus is plus.' },
      { kind: 'result', label: S`Times 1 changes nothing`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}`, why: S`With $V_{LL,pk} = \sqrt2\,V_{LL,rms}$ and $V_{LL,rms} = \sqrt3\,V_{ph,rms} = \sqrt3\,\frac{V_{m,ph}}{\sqrt2}$: $V_{avg} = \frac{3\sqrt2}{\pi}V_{LL,rms} = \frac{3\sqrt3}{\pi}V_{m,ph}$.` },
    ] },
    // 7
    { type: 'derive', title: 'With numbers: a 400 V three-phase supply', given: S`\T{L-0}{V_{LL,rms}} = 400\text{ V}`, colors: TD, steps: [
      { kind: 'sub', label: S`Peak line-to-line voltage $V_{LL,pk} = \sqrt2\,V_{LL,rms}$`, from: S`V_{LL,pk} = \sqrt2\,\T{L-x}{V_{LL,rms}}\qquad V_{LL,rms} = \T{L-1}{400}`, to: S`V_{LL,pk} = \sqrt2\cdot\T{L-1}{400}`, arrows: { 'L-1': 'V_LL,rms = 400 V' }, why: 'The 400 V of an industrial supply is the RMS line-to-line voltage.' },
      { kind: 'calc', label: S`$1.4142\cdot 400$`, to: S`\T{c-1}{V_{LL,pk}} = 565.7\text{ V}`, why: 'The peak of each cap in the output.' },
      { kind: 'sub', label: S`Put it into $V_{avg} = 3V_{LL,pk}/\pi$`, from: S`V_{avg} = \frac{3\,\T{c-x}{V_{LL,pk}}}{\pi}\qquad V_{LL,pk} = \T{c-1}{565.7}`, to: S`V_{avg} = \frac{3\cdot\T{c-1}{565.7}}{\pi}`, arrows: { 'c-1': 'V_LL,pk' }, why: 'The symbolic result.' },
      { kind: 'calc', label: S`$1697.1 \div 3.1416$`, to: S`V_{avg} = 540.2\text{ V}`, why: S`95.5 % of the peak: the six-pulse output is already close to flat.` },
      { kind: 'check', label: S`Same with the phase peak: $\frac{3\sqrt3}{\pi}V_{m,ph}$`, from: S`V_{m,ph} = \frac{565.7}{\sqrt3} = 326.6\text{ V}`, to: S`\frac{3\sqrt3}{\pi}\cdot 326.6 = 540.2\text{ V}\ \checkmark`, why: S`The line peak is $\sqrt3$ times the phase peak; both routes agree.` },
    ] },
    // 8
    { type: 'guided', title: 'Your turn: a 690 V industrial supply', problem: S`A six-pulse diode rectifier is fed from a $690$ V (line-to-line RMS) supply.`, steps: [
      { prompt: S`$V_{LL,pk} = \sqrt2\,V_{LL,rms}$, in V.`, ask: { kind: 'numeric', answer: '690*sqrt(2)', tol: 0.01, label: 'V_LL,pk =' }, hint: S`$1.4142\cdot 690$.`, reveal: S`$V_{LL,pk} = 975.8$ V.` },
      { prompt: S`$V_{avg} = 3V_{LL,pk}/\pi$, in V.`, ask: { kind: 'numeric', answer: '3*690*sqrt(2)/pi', tol: 0.01, label: 'V_avg =' }, hint: S`$3\cdot 975.8 / 3.1416$.`, reveal: S`$V_{avg} = 931.8$ V.` },
      { prompt: S`Which pair conducts at $\omega t = 100^\circ$?`, ask: { kind: 'choice', choices: ['D1–D6', 'D1–D4', 'D3–D6', 'D1–D2'], answer: 0 }, hint: S`$100^\circ$ lies in the interval $90^\circ$–$150^\circ$.`, reveal: S`Interval 2: D1–D6, output $v_{AC}$.` },
      { prompt: S`Which pair conducts at $\omega t = 250^\circ$?`, ask: { kind: 'choice', choices: ['D3–D2', 'D5–D2', 'D3–D6', 'D5–D4'], answer: 0 }, hint: S`$250^\circ$ lies in $210^\circ$–$270^\circ$.`, reveal: S`Interval 4: D3–D2, output $v_{BA}$.` },
    ], finale: S`Check: $V_{avg} = \frac{3\sqrt2}{\pi}\cdot 690 = 1.3505\cdot 690 = 931.8$ V ✓.` },
    // 9
    { type: 'quiz', question: 'In the six-pulse bridge, which two diodes never conduct at the same time?', choices: ['D1 and D2 (same column)', 'D1 and D4', 'D1 and D6', 'D3 and D2'], answer: 0,
      explain: 'D1 and D2 are in the same column (phase a): both on would short-circuit the DC rails through phase a. D1–D4, D1–D6 and D3–D2 are all conducting pairs from the table.' },
  ],
  lecture: [
    { say: 'Industry and high-voltage D C links rectify all three phases at once, with six diodes in a bridge: D 1, D 3 and D 5 on top, D 2, D 4 and D 6 below, one column for each phase voltage v a, v b and v c.', show: 1 },
    { say: 'The rule: two diodes in the same column never conduct together. One diode from the top row and one from the bottom row, in different columns, conduct as a pair.', show: { type: 'board', title: 'Six-pulse bridge', html: 'same column: never together · one top + one bottom, different columns: a pair' } },
    { say: 'Example: D 1 and D 4 conduct. The current leaves phase a through D 1, flows down the load R, and returns through D 4 into phase b.', clear: true, show: 2 },
    { say: 'So the output voltage V D C is the phase voltage v a minus the phase voltage v b: the line-to-line voltage v a b.', write: S`V_{DC} = v_a - v_b = v_{ab}` },
    { say: 'Sixty degrees later, phase c has fallen below phase b. D 4 hands over to D 6, and the output becomes the line-to-line voltage v a c.', show: 3 },
    { say: 'Every 60 degrees one diode hands over to the next: six intervals per cycle, six pulses, a six-pulse rectifier. The first interval starts at 30 degrees, because the line-to-line voltage v A B leads phase a by 30 degrees.', clear: true, show: 4 },
    { say: 'On the graph: the six line-to-line voltages, and the output V o riding on top of whichever is highest. The marker steps through the six intervals.', clear: true, show: 5 },
    { say: 'Each segment is a 60 degree cap of a line-to-line sine, symmetric about its peak, like the one at 60 degrees.', set: { th: 60 } },
    { say: 'The average: six identical segments per period, so take one segment six times. Measure omega t from the peak of the segment: it runs from minus pi over 6 to pi over 6.', clear: true, show: 6, step: 0 },
    { say: 'Seen from its peak, the segment is the peak line-to-line voltage V L L p k times cos omega t.', step: 1,
      moves: { 'v-1': 'V L L p k cos omega t takes the place of the output voltage v.' } },
    { say: '6 over 2 pi is 3 over pi.', step: 2 },
    { say: 'Pull the constant peak V L L p k out of the integral.', step: 3,
      moves: { 'L-1': 'V L L p k slides out in front of the integral.' } },
    { say: '3 over pi times V L L p k is 3 V L L p k over pi.', step: 4 },
    { say: 'The antiderivative of cos is sine.', step: 5 },
    { say: 'Upper limit pi over 6, minus lower limit minus pi over 6.', step: 6 },
    { say: 'Sine pi over 6 is one half, and sine of minus pi over 6 is minus one half.', step: 7,
      moves: { 's-1': 'Sine pi over 6 becomes one half.', 's-2': 'Sine of minus pi over 6 becomes minus one half.' } },
    { say: 'One half minus minus one half is 1.', step: 8 },
    { say: 'So the average voltage V avg is 3 times the peak line-to-line voltage V L L p k, over pi. In R M S terms: 3 root 2 over pi times V L L r m s.', step: 9 },
    { say: 'With numbers: a 400 volt industrial supply. 400 volts is the R M S line-to-line voltage, so the peak V L L p k is root 2 times that.', clear: true, show: 7, step: 0,
      moves: { 'L-1': '400 volts comes in for V L L r m s.' } },
    { say: 'Root 2 times 400 is 565.7 volts.', step: 1 },
    { say: 'Put it into the average: 3 times 565.7, over pi.', step: 2,
      moves: { 'c-1': '565.7 volts comes in for the peak V L L p k.' } },
    { say: '540.2 volts: 95 percent of the peak. The six-pulse output is already close to flat.', step: 3 },
    { say: 'Check with the phase peak: 565.7 over root 3 is 326.6 volts, and 3 root 3 over pi times that is again 540.2 volts.', step: 4 },
    { say: 'Larger converters use 12, 24 or even 48 pulses, with phase-shifting transformers: more, smaller caps, and less ripple. And a six-pulse rectifier is the input stage of a variable-frequency motor drive: grid AC to D C, then an inverter makes new AC.', show: { type: 'board', title: 'Uses', html: '12, 24, 48 pulses: less ripple · motor drive: AC → DC → AC (back-to-back converter)' } },
    { say: 'Your turn: a 690 volt industrial supply.', clear: true, show: 8 },
    { say: 'Well done. Find the interval in the table, and you know the pair.' },
    { say: 'One question on the pairs.', show: 9 },
    { say: 'Right: diodes in the same column would short the D C rails.' },
    { say: 'To sum up: six pairs take turns every 60 degrees, the output is the highest line-to-line voltage, and its average voltage V avg is 3 V L L p k over pi.', clear: true,
      show: { type: 'board', title: 'Six-pulse rectifier', tex: S`V_{avg} = \frac{3V_{LL,pk}}{\pi} = \frac{3\sqrt2}{\pi}V_{LL,rms} = \frac{3\sqrt3}{\pi}V_{m,ph}` } },
  ],
};

// ───────────── Lesson 13 ─────────────

const SCR_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Half-wave thyristor rectifier: firing angle α',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_s$', dash: true }, { expr: '325.3*sin(x*pi/180).*(mod(x, 360) >= al).*(mod(x, 360) < 180)', label: '$v_o$' }],
  params: { al: { min: 0, max: 180, value: 0, step: 1, label: S`firing angle $\alpha$ (°)` } },
  hlines: ['325.3/(2*pi)*(1 + cos(al*pi/180))'], animate: { param: 'al', from: 0, to: 120, duration: 5000 },
  xlim: [0, 720], ylim: [-400, 400], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`$\alpha = {{al}}^\circ$: $V_{avg} = \frac{V_m}{2\pi}(1 + \cos\alpha) = {{325.3/(2*pi)*(1 + cos(al*pi/180))}}$ V (the horizontal line).`,
} };

const SCR_FULL_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Full-wave thyristor bridge: firing angle α',
  functions: [{ expr: '325.3*sin(x*pi/180)', label: '$v_s$', dash: true }, { expr: '325.3*abs(sin(x*pi/180)).*(mod(x, 180) >= al)', label: '$v_o$' }],
  params: { al: { min: 0, max: 180, value: 60, step: 1, label: S`firing angle $\alpha$ (°)` } },
  hlines: ['325.3/pi*(1 + cos(al*pi/180))'], animate: { param: 'al', from: 0, to: 60, duration: 3000 },
  xlim: [0, 720], ylim: [-400, 400], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`$\alpha = {{al}}^\circ$: SCR1,2 fire at $\alpha$, SCR3,4 at $180^\circ + \alpha$. $V_{avg} = \frac{V_m}{\pi}(1 + \cos\alpha) = {{325.3/pi*(1 + cos(al*pi/180))}}$ V.`,
} };

const SC = { v: 1, Vm: 2, c: 3, h: 4, t: 5, a: 6, x: 7 };

const L_SCR1 = {
  id: 'scr-single-phase',
  title: 'Controlled rectifiers: the firing angle (single phase)',
  blocks: [
    // 0
    { type: 'text', html: S`<p>In a <b>controlled rectifier</b> the diodes are replaced by thyristors (SCRs). An SCR does not conduct until a positive gate current $i_g$ is applied, at the <b>firing (delay) angle</b> $\alpha$. Once fired it conducts, and the output equals the input until the current dies when the source crosses zero (<b>line commutation</b>). So $\alpha$ can range from $0^\circ$ (the diode rectifier) to $180^\circ$ (zero output). Thyristor rectifiers give precise voltage and current control and a soft start, at the cost of harmonics, price and complexity; they drive industrial pumps and fans, EV chargers, battery storage and HVDC links.</p><p>On these slides $\omega t$ is the phase angle and $\alpha$ the firing angle.</p>` },
    // 1
    { type: 'figure', svg: SCR_HALF_SVG, caption: 'Single-phase half-wave thyristor rectifier.' },
    // 2
    SCR_PLOT,
    // 3
    { type: 'derive', symbolic: true, title: 'Average output of the half-wave thyristor rectifier', colors: SC, steps: [
      { kind: 'start', label: S`The output is $0$ except from $\alpha$ to $\pi$`, from: S`V_{avg} = \frac{1}{2\pi}\int_0^{2\pi} v_o\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{1}{2\pi}\int_{\alpha}^{\pi} v_o\,\mathrm d(\omega t)`, why: S`Before $\alpha$ the SCR waits for its gate pulse, and after $\pi$ it has commutated off: no area there.` },
      { kind: 'sub', label: S`While it conducts, $v_o = V_m\sin\omega t$`, from: S`V_{avg} = \frac{1}{2\pi}\int_{\alpha}^{\pi} \T{v-x}{v_o}\,\mathrm d(\omega t)\qquad v_o = \T{v-1}{V_m\sin\omega t}`, to: S`V_{avg} = \frac{1}{2\pi}\int_{\alpha}^{\pi} \T{v-1}{V_m\sin\omega t}\,\mathrm d(\omega t)`, arrows: { 'v-1': 'output = input' }, why: 'A conducting ideal SCR is a wire.' },
      { kind: 'factor', label: S`Pull the constant $V_m$ out of the integral`, from: S`V_{avg} = \frac{1}{2\pi}\int_{\alpha}^{\pi} \T{Vm-1}{V_m}\sin\omega t\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{1}{2\pi}\cdot\T{Vm-1}{V_m}\int_{\alpha}^{\pi}\sin\omega t\,\mathrm d(\omega t)`, arrows: { 'Vm-1': 'constant out' }, why: S`$\int c\,f = c\int f$.` },
      { kind: 'calc', label: S`$\frac{1}{2\pi}\cdot V_m = \frac{V_m}{2\pi}$`, to: S`V_{avg} = \frac{V_m}{2\pi}\int_{\alpha}^{\pi}\sin\omega t\,\mathrm d(\omega t)`, why: 'Into the numerator.' },
      { kind: 'calculus', label: S`Antiderivative of $\sin$ is $-\cos$`, to: S`V_{avg} = \frac{V_m}{2\pi}\Big[-\cos\omega t\Big]_{\alpha}^{\pi}`, why: S`$\frac{\mathrm d}{\mathrm dx}(-\cos x) = \sin x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{avg} = \frac{V_m}{2\pi}\big(-\cos\pi - (-\cos\alpha)\big)`, why: S`$F(\pi) - F(\alpha)$: now the lower limit is the firing angle.` },
      { kind: 'calc', label: S`$\cos\pi = -1$`, from: S`V_{avg} = \frac{V_m}{2\pi}\big(-\T{c-1}{\cos\pi} - (-\cos\alpha)\big)`, to: S`V_{avg} = \frac{V_m}{2\pi}\big(-(\T{c-1}{-1}) - (-\cos\alpha)\big)`, arrows: { 'c-1': 'cos π = −1' }, why: 'Half a turn.' },
      { kind: 'result', label: S`Minus a minus, twice`, to: S`V_{avg} = \frac{V_m}{2\pi}(1 + \cos\alpha)`, why: S`$-(-1) = 1$ and $-(-\cos\alpha) = +\cos\alpha$. At $\alpha = 0$: $\frac{V_m}{2\pi}\cdot 2 = \frac{V_m}{\pi}$, the diode rectifier. At $\alpha = 180^\circ$: $1 + (-1) = 0$.` },
    ] },
    // 4
    { type: 'derive', title: S`With numbers: on the 230 V mains at $\alpha = 60^\circ$`, given: S`\T{Vm-0}{V_m} = 325.3\text{ V},\quad \T{a-0}{\alpha} = 60^\circ`, colors: SC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`V_{avg} = \frac{\T{Vm-x}{V_m}}{2\pi}(1 + \cos\T{a-x}{\alpha})\qquad V_m = \T{Vm-1}{325.3},\ \alpha = \T{a-1}{60^\circ}`, to: S`V_{avg} = \frac{\T{Vm-1}{325.3}}{2\pi}(1 + \cos\T{a-1}{60^\circ})`, arrows: { 'Vm-1': 'V_m', 'a-1': 'α' }, why: 'The mains peak and the chosen firing angle.' },
      { kind: 'calc', label: S`$\frac{325.3}{2\pi} = 51.77$`, to: S`V_{avg} = 51.77\,(1 + \cos 60^\circ)`, why: S`$2\pi = 6.2832$.` },
      { kind: 'calc', label: S`$\cos 60^\circ = 0.5$`, to: S`V_{avg} = 51.77\cdot 1.5`, why: S`$1 + 0.5 = 1.5$.` },
      { kind: 'result', label: S`$51.77\cdot 1.5$`, to: S`V_{avg} = 77.65\text{ V}`, why: S`Three quarters of the diode value $103.5$ V.` },
      { kind: 'check', label: S`Back: $\frac{2\pi V_{avg}}{V_m} - 1 = \cos\alpha$?`, from: S`\frac{2\pi\cdot 77.65}{325.3} - 1`, to: S`1.5 - 1 = 0.5 = \cos 60^\circ\ \checkmark`, why: 'Undoing every operation returns the cosine of the firing angle.' },
    ] },
    // 5
    SCR_FULL_PLOT,
    // 6
    { type: 'derive', symbolic: true, title: 'Average output of the full-wave thyristor bridge', colors: SC, steps: [
      { kind: 'start', label: 'Two identical controlled humps per period', from: S`V_{avg,f} = \frac{1}{2\pi}\int_0^{2\pi} v_o\,\mathrm d(\omega t)`, to: S`V_{avg,f} = 2\cdot\frac{1}{2\pi}\int_{\alpha}^{\pi} V_m\sin\omega t\,\mathrm d(\omega t)`, why: S`SCR1,2 pass the hump from $\alpha$ to $\pi$; SCR3,4 pass an identical (flipped) hump from $\pi + \alpha$ to $2\pi$. Two equal areas over the same period.` },
      { kind: 'sub', label: 'The half-wave result', from: S`V_{avg,f} = 2\cdot\T{h-x}{\frac{1}{2\pi}\int_{\alpha}^{\pi} V_m\sin\omega t\,\mathrm d(\omega t)}\qquad \frac{1}{2\pi}\int_{\alpha}^{\pi} V_m\sin\omega t\,\mathrm d(\omega t) = \T{h-1}{\frac{V_m}{2\pi}(1 + \cos\alpha)}`, to: S`V_{avg,f} = 2\cdot\T{h-1}{\frac{V_m}{2\pi}(1 + \cos\alpha)}`, arrows: { 'h-1': 'half-wave average' }, why: 'Exactly the integral worked out for the half-wave thyristor.' },
      { kind: 'calc', label: 'Multiply the 2 into the numerator', to: S`V_{avg,f} = \frac{2V_m}{2\pi}(1 + \cos\alpha)`, why: S`$2\cdot\frac ab = \frac{2a}{b}$.` },
      { kind: 'cancel', label: S`Cancel the $2$`, from: S`V_{avg,f} = \frac{\T{t-1}{2}V_m}{\T{t-2}{2}\pi}(1 + \cos\alpha)`, to: S`V_{avg,f} = \frac{V_m}{\pi}(1 + \cos\alpha)`, why: S`At $\alpha = 0$: $\frac{2V_m}{\pi}$, the diode bridge.` },
    ] },
    // 7
    { type: 'derive', title: S`With numbers: the bridge on the 230 V mains at $\alpha = 60^\circ$`, given: S`\T{Vm-0}{V_m} = 325.3\text{ V},\quad \T{a-0}{\alpha} = 60^\circ`, colors: SC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`V_{avg,f} = \frac{\T{Vm-x}{V_m}}{\pi}(1 + \cos\T{a-x}{\alpha})\qquad V_m = \T{Vm-1}{325.3},\ \alpha = \T{a-1}{60^\circ}`, to: S`V_{avg,f} = \frac{\T{Vm-1}{325.3}}{\pi}(1 + \cos\T{a-1}{60^\circ})`, arrows: { 'Vm-1': 'V_m', 'a-1': 'α' }, why: 'Same source, same firing angle.' },
      { kind: 'calc', label: S`$\frac{325.3}{\pi} = 103.54$ and $1 + \cos 60^\circ = 1.5$`, to: S`V_{avg,f} = 103.54\cdot 1.5`, why: 'Two small evaluations.' },
      { kind: 'result', label: S`$103.54\cdot 1.5$`, to: S`V_{avg,f} = 155.3\text{ V}`, why: S`Twice the half-wave $77.65$ V.` },
      { kind: 'check', label: S`Twice the half-wave value?`, from: S`2\cdot 77.65`, to: S`2\cdot 77.65 = 155.3\text{ V}\ \checkmark`, why: 'Two humps, twice the average.' },
    ] },
    // 8
    { type: 'derive', title: 'Which firing angle gives 180 V from the bridge?', given: S`\T{Vm-0}{V_m} = 325.3\text{ V},\quad \T{x-0}{V_{avg,f}} = 180\text{ V}`, colors: SC, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`\T{x-x}{V_{avg,f}} = \frac{\T{Vm-x}{V_m}}{\pi}(1 + \cos\alpha)\qquad V_{avg,f} = \T{x-1}{180},\ V_m = \T{Vm-1}{325.3}`, to: S`\T{x-1}{180} = \frac{\T{Vm-1}{325.3}}{\pi}(1 + \cos\alpha)`, arrows: { 'x-1': 'target', 'Vm-1': 'V_m' }, why: S`Now $\alpha$ is the unknown.` },
      { kind: 'calc', label: S`$\frac{325.3}{\pi} = 103.54$`, to: S`180 = 103.54\,(1 + \cos\alpha)`, why: 'The diode-bridge half value, Vm/π.' },
      { kind: 'both', label: S`Both sides $\div 103.54$`, to: S`1.7385 = 1 + \cos\alpha`, why: S`$180/103.54 = 1.7385$.` },
      { kind: 'both', label: S`Both sides $-1$`, to: S`0.7385 = \cos\alpha`, why: 'Leaves the cosine alone.' },
      { kind: 'result', label: S`Inverse cosine (calculator in degrees)`, to: S`\alpha = \cos^{-1}0.7385 = 42.4^\circ`, why: S`$\cos^{-1}$ returns an angle between $0^\circ$ and $180^\circ$, exactly the range of a firing angle.` },
      { kind: 'check', label: 'Put it back', from: S`\frac{325.3}{\pi}(1 + \cos 42.4^\circ)`, to: S`103.54\cdot 1.7385 = 180.0\text{ V}\ \checkmark`, why: S`$\cos 42.4^\circ = 0.7385$.` },
    ] },
    // 9
    { type: 'guided', title: 'Your turn: a 120 V supply with thyristors', problem: S`A sine of peak $V_m = 170$ V feeds thyristor rectifiers.`, steps: [
      { prompt: S`Half-wave at $\alpha = 45^\circ$: $V_{avg} = \frac{V_m}{2\pi}(1 + \cos\alpha)$, in V.`, ask: { kind: 'numeric', answer: '170/(2*pi)*(1+cos(pi/4))', tol: 0.01, label: 'V_avg =' }, hint: S`$\frac{170}{2\pi} = 27.06$ and $1 + \cos 45^\circ = 1.7071$.`, reveal: S`$V_{avg} = 46.19$ V.` },
      { prompt: S`Full-wave bridge at $\alpha = 45^\circ$, in V.`, ask: { kind: 'numeric', answer: '170/pi*(1+cos(pi/4))', tol: 0.01, label: 'V_avg,f =' }, hint: 'Twice the half-wave value.', reveal: S`$V_{avg,f} = 92.38$ V.` },
      { prompt: S`Bridge: which $\alpha$ gives $60$ V? First $1 + \cos\alpha = \frac{60\pi}{170}$.`, ask: { kind: 'numeric', answer: '60*pi/170', tol: 0.01, label: '1 + cos α =' }, hint: S`Both sides $\times\frac{\pi}{170}$.`, reveal: S`$1 + \cos\alpha = 1.1088$.` },
      { prompt: S`$\alpha$ in degrees.`, ask: { kind: 'numeric', answer: 'acos(60*pi/170-1)*180/pi', tol: 0.01, label: 'α (°) =' }, hint: S`$\cos\alpha = 0.1088$, then $\cos^{-1}$.`, reveal: S`$\alpha = 83.75^\circ$.` },
    ], finale: S`Check: $\frac{170}{\pi}(1 + \cos 83.75^\circ) = 54.11\cdot 1.1088 = 60.0$ V ✓.` },
    // 10
    { type: 'quiz', question: 'What turns a conducting SCR in a line-commutated rectifier off?', choices: ['The source voltage crossing zero, so its current dies out', 'Removing the gate current', 'A negative gate pulse at the firing angle', 'Nothing: it stays on until the next firing'], answer: 0,
      explain: 'Once fired, an SCR latches on; the gate cannot turn it off. It stops only when its current falls to zero, which the line voltage does at its zero crossing: line commutation.' },
  ],
  lecture: [
    { say: 'A diode rectifier gives a fixed D C voltage. To control it, replace the diode with a thyristor, an S C R. It blocks until its gate gets a current pulse i g, at the firing angle alpha.', show: 1 },
    { say: 'Watch the firing angle alpha grow. The S C R waits until alpha, then conducts, and the output v o follows the source until the source crosses zero at 180 degrees. The later the firing, the less of each hump gets through, and the lower the average.', clear: true, show: 2 },
    { say: 'At alpha equal to 0 the output is the plain half-wave of a diode; at 180 degrees nothing gets through at all.', set: { al: 180 } },
    { say: 'Once fired, the S C R latches on by itself. It turns off only when the source crosses zero and its current dies out: line commutation. So the firing angle alpha ranges from 0 to 180 degrees.', show: { type: 'board', title: 'Line commutation', html: 'fire at α → on until the source crosses zero → off' } },
    { say: 'The average output voltage V avg is 1 over 2 pi times the integral of the output voltage v o. The output is 0 except from alpha to pi.', clear: true, show: 3, step: 0 },
    { say: 'While the S C R conducts, the output voltage v o is V m sine omega t.', step: 1,
      moves: { 'v-1': 'V m sine omega t takes the place of the output voltage v o.' } },
    { say: 'Pull the constant peak voltage V m out of the integral.', step: 2,
      moves: { 'Vm-1': 'The peak voltage V m slides out in front.' } },
    { say: '1 over 2 pi times V m is V m over 2 pi.', step: 3 },
    { say: 'The antiderivative of sine is minus cosine.', step: 4 },
    { say: 'Upper limit pi, minus lower limit: now the lower limit is the firing angle alpha.', step: 5 },
    { say: 'Cos pi is minus 1.', step: 6,
      moves: { 'c-1': 'Cos pi becomes minus 1.' } },
    { say: 'Minus minus 1 is 1, and minus minus cos alpha is plus cos alpha. So the average voltage V avg is V m over 2 pi, times 1 plus cos alpha: at alpha 0 the diode value, V m over pi, and at 180 degrees, 0.', step: 7 },
    { say: 'On the 230 volt mains, with a peak voltage V m of 325.3 volts, fired at alpha equal to 60 degrees.', clear: true, show: 4, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.', 'a-1': '60 degrees comes in for the firing angle alpha.' } },
    { say: '325.3 over 2 pi is 51.77.', step: 1 },
    { say: 'Cos 60 degrees is 0.5, so the bracket is 1.5.', step: 2 },
    { say: '51.77 times 1.5 is 77.65 volts: three quarters of the diode value.', step: 3 },
    { say: 'Check: undo every operation and you get back cos 60 degrees, 0.5.', step: 4 },
    { say: 'With four S C Rs in a bridge, both half-cycles are fired: S C R 1 and 2 at alpha, S C R 3 and 4 at 180 degrees plus alpha. Two controlled humps per period.', clear: true, show: 5 },
    { say: 'Two identical humps over the same period: the bridge average is twice the half-wave integral.', clear: true, show: 6, step: 0 },
    { say: 'And that integral is the half-wave result, V m over 2 pi, times 1 plus cos alpha.', step: 1,
      moves: { 'h-1': 'The half-wave average takes the place of the integral.' } },
    { say: 'Multiply the 2 into the numerator.', step: 2 },
    { say: 'Cancel the 2: the bridge average V avg f is V m over pi, times 1 plus cos alpha.', step: 3 },
    { say: 'Numbers: the same mains, the same firing angle alpha of 60 degrees.', clear: true, show: 7, step: 0,
      moves: { 'Vm-1': '325.3 volts comes in for the peak voltage V m.', 'a-1': '60 degrees comes in for the firing angle alpha.' } },
    { say: '325.3 over pi is 103.54, and 1 plus cos 60 degrees is 1.5.', step: 1 },
    { say: 'So the bridge gives 155.3 volts.', step: 2 },
    { say: 'Check: exactly twice the half-wave 77.65 volts.', step: 3 },
    { say: 'Now the design question: which firing angle alpha gives 180 volts from the bridge? Put in the target and the peak voltage V m.', clear: true, show: 8, step: 0,
      moves: { 'x-1': '180 volts comes in for the average voltage.', 'Vm-1': '325.3 volts comes in for the peak voltage V m.' } },
    { say: '325.3 over pi is 103.54.', step: 1 },
    { say: 'Divide both sides by 103.54: 1.7385 is equal to 1 plus cos alpha.', step: 2 },
    { say: 'Subtract 1 from both sides: cos alpha is 0.7385.', step: 3 },
    { say: 'The inverse cosine gives the firing angle alpha: 42.4 degrees.', step: 4 },
    { say: 'Check: fired at 42.4 degrees, the bridge gives 180.0 volts.', step: 5 },
    { say: 'Your turn: thyristor rectifiers on a 170 volt peak.', clear: true, show: 9 },
    { say: 'Well done. Forwards: put in alpha. Backwards: isolate cos alpha and take the inverse cosine.' },
    { say: 'One question on switching off.', show: 10 },
    { say: 'Right: the gate only turns an S C R on; the line voltage turns it off.' },
    { say: 'To sum up: the half-wave average voltage V avg is V m over 2 pi times 1 plus cos alpha, and the bridge gives twice that.', clear: true,
      show: { type: 'board', title: 'Single-phase thyristor rectifiers', tex: S`V_{avg} = \frac{V_m}{2\pi}(1 + \cos\alpha),\qquad V_{avg,f} = \frac{V_m}{\pi}(1 + \cos\alpha)` } },
  ],
};

// ───────────── Lesson 14 ─────────────

const TPC_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Three-phase thyristor bridge: output at firing angle α (400 V system)',
  functions: [...LL.map(([n, ph]) => ({ expr: `565.7*sin((x + (${ph}))*pi/180)`, label: S`$v_{${n}}$`, dash: true })), { expr: '565.7*cos((mod(x - 30 - al, 60) + al - 30)*pi/180)', label: S`$V_o$` }],
  params: { al: { min: 0, max: 120, value: 0, step: 1, label: S`firing angle $\alpha$ (°)` } },
  hlines: ['540.2*cos(al*pi/180)'], animate: { param: 'al', from: 0, to: 90, duration: 6000 },
  xlim: [0, 400], ylim: [-600, 620], xlabel: 'ωt (°)', ylabel: 'v (V)',
  readout: S`$\alpha = {{al}}^\circ$: each pair is fired at $\omega t = 30^\circ + \alpha + k\cdot 60^\circ$ and conducts for $60^\circ$. $V_{avg} = \frac{3V_{LL,pk}}{\pi}\cos\alpha = {{540.2*cos(al*pi/180)}}$ V.`,
} };

const T3 = { v: 1, L: 2, s: 3, c: 4, a: 5, x: 6 };

const L_SCR3 = {
  id: 'scr-three-phase',
  title: 'Controlled rectifiers: the three-phase thyristor bridge',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Replace the six diodes by six SCRs. They work in the same pairs for six $60^\circ$ intervals, but each pair waits for its gate pulse: it is fired $\alpha$ after the point where the diode pair would have taken over. Rectification starts at $\omega t = 30^\circ$ (the zero crossing that makes $v_{AB}$ the highest line voltage), so $\alpha = 30^\circ$ means the pair D1–D4 starts at $30^\circ + 30^\circ = 60^\circ$ and stays on for the next $60^\circ$. Do not confuse $\omega t$ (phase angle) with $\alpha$ (firing angle).</p><p>$\alpha = 0^\circ$: the diode rectifier. $\alpha = 90^\circ$: $V_{DC} = 0$. $\alpha > 90^\circ$: $V_{DC} < 0$, inverter mode (possible when the DC side keeps the current flowing, e.g. a large inductance or a DC source).</p>` },
    // 1
    TPC_PLOT,
    // 2
    { type: 'derive', symbolic: true, title: 'Average output of the three-phase thyristor bridge', colors: T3, steps: [
      { kind: 'start', label: S`Six identical segments, each delayed by $\alpha$`, from: S`V_{avg} = \frac{1}{2\pi}\int_0^{2\pi} v_o\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha} v_o\,\mathrm d(\omega t)`, why: S`Measured from the peak of the line-to-line voltage, the diode segment ran from $-\frac\pi6$ to $\frac\pi6$; delaying the firing by $\alpha$ shifts both ends by $\alpha$.` },
      { kind: 'sub', label: S`The conducting line voltage: $V_{LL,pk}\cos\omega t$`, from: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha} \T{v-x}{v_o}\,\mathrm d(\omega t)\qquad v_o = \T{v-1}{V_{LL,pk}\cos\omega t}`, to: S`V_{avg} = \frac{6}{2\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha} \T{v-1}{V_{LL,pk}\cos\omega t}\,\mathrm d(\omega t)`, arrows: { 'v-1': 'same line voltage' }, why: 'The pair still connects the same two phases; it just starts and stops later.' },
      { kind: 'calc', label: S`$\frac{6}{2\pi} = \frac{3}{\pi}$`, to: S`V_{avg} = \frac{3}{\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha} V_{LL,pk}\cos\omega t\,\mathrm d(\omega t)`, why: 'Cancel the 2.' },
      { kind: 'factor', label: S`Pull $V_{LL,pk}$ out and into the numerator`, from: S`V_{avg} = \frac{3}{\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha} \T{L-1}{V_{LL,pk}}\cos\omega t\,\mathrm d(\omega t)`, to: S`V_{avg} = \frac{3\,\T{L-1}{V_{LL,pk}}}{\pi}\int_{-\pi/6 + \alpha}^{\pi/6 + \alpha}\cos\omega t\,\mathrm d(\omega t)`, arrows: { 'L-1': 'constant out' }, why: S`A constant factor leaves the integral; $\frac3\pi\cdot V_{LL,pk} = \frac{3V_{LL,pk}}{\pi}$ (as in the diode case).` },
      { kind: 'calculus', label: S`Antiderivative of $\cos$ is $\sin$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\Big[\sin\omega t\Big]_{-\pi/6 + \alpha}^{\pi/6 + \alpha}`, why: S`$\frac{\mathrm d}{\mathrm dx}\sin x = \cos x$.` },
      { kind: 'sub', label: 'Upper limit minus lower limit', to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\sin\left(\alpha + \frac{\pi}{6}\right) - \sin\left(\alpha - \frac{\pi}{6}\right)\right)`, why: S`Each limit written with $\alpha$ first: $-\frac\pi6 + \alpha = \alpha - \frac\pi6$.` },
      { kind: 'expand', label: S`Angle sum: $\sin(x + y) = \sin x\cos y + \cos x\sin y$`, from: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\T{s-1}{\sin\left(\alpha + \frac{\pi}{6}\right)} - \sin\left(\alpha - \frac{\pi}{6}\right)\right)`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\T{s-1}{\left(\sin\alpha\cos\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6}\right)} - \sin\left(\alpha - \frac{\pi}{6}\right)\right)`, arrows: { 's-1': 'sin(x + y)' }, why: S`With $x = \alpha$, $y = \frac\pi6$.` },
      { kind: 'expand', label: S`Angle difference: $\sin(x - y) = \sin x\cos y - \cos x\sin y$`, from: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\left(\sin\alpha\cos\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6}\right) - \T{c-1}{\sin\left(\alpha - \frac{\pi}{6}\right)}\right)`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\left(\sin\alpha\cos\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6}\right) - \T{c-1}{\left(\sin\alpha\cos\frac{\pi}{6} - \cos\alpha\sin\frac{\pi}{6}\right)}\right)`, arrows: { 'c-1': 'sin(x − y)' }, why: 'Keep the bracket: the minus in front applies to all of it.' },
      { kind: 'expand', label: 'Open the second bracket: the minus flips both signs', to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\sin\alpha\cos\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6} - \sin\alpha\cos\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6}\right)`, why: S`$-(a - b) = -a + b$.` },
      { kind: 'cancel', label: S`$+\sin\alpha\cos\frac{\pi}{6} - \sin\alpha\cos\frac{\pi}{6} = 0$`, from: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\T{x-1}{\sin\alpha\cos\frac{\pi}{6}} + \cos\alpha\sin\frac{\pi}{6} \T{x-2}{- \sin\alpha\cos\frac{\pi}{6}} + \cos\alpha\sin\frac{\pi}{6}\right)`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\left(\cos\alpha\sin\frac{\pi}{6} + \cos\alpha\sin\frac{\pi}{6}\right)`, why: 'Equal size, opposite signs.' },
      { kind: 'calc', label: 'Two equal terms', to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\cdot 2\cos\alpha\sin\frac{\pi}{6}`, why: S`$X + X = 2X$.` },
      { kind: 'calc', label: S`$\sin\frac{\pi}{6} = \frac12$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\cdot 2\cos\alpha\cdot\frac12`, why: S`$\sin 30^\circ = \frac12$.` },
      { kind: 'result', label: S`$2\cdot\frac12 = 1$`, to: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\cos\alpha`, why: S`The 2 and the one half cancel. The diode value times $\cos\alpha$. Also $= \frac{3\sqrt2\,V_{LL,rms}}{\pi}\cos\alpha = \frac{3\sqrt3\,V_{m,ph}}{\pi}\cos\alpha$.` },
    ] },
    // 3
    { type: 'derive', title: S`With numbers: a 400 V supply at $\alpha = 30^\circ$`, given: S`\T{L-0}{V_{LL,pk}} = 565.7\text{ V},\quad \T{a-0}{\alpha} = 30^\circ`, colors: T3, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`V_{avg} = \frac{3\,\T{L-x}{V_{LL,pk}}}{\pi}\cos\T{a-x}{\alpha}\qquad V_{LL,pk} = \T{L-1}{565.7},\ \alpha = \T{a-1}{30^\circ}`, to: S`V_{avg} = \frac{3\cdot\T{L-1}{565.7}}{\pi}\cos\T{a-1}{30^\circ}`, arrows: { 'L-1': 'V_LL,pk', 'a-1': 'α' }, why: S`$V_{LL,pk} = \sqrt2\cdot 400$ V.` },
      { kind: 'calc', label: S`$\frac{3\cdot 565.7}{\pi} = 540.2$`, to: S`V_{avg} = 540.2\cos 30^\circ`, why: 'The diode-rectifier value.' },
      { kind: 'calc', label: S`$\cos 30^\circ = 0.8660$`, to: S`V_{avg} = 540.2\cdot 0.8660`, why: S`$\frac{\sqrt3}{2}$.` },
      { kind: 'result', label: S`$540.2\cdot 0.8660$`, to: S`V_{avg} = 467.8\text{ V}`, why: 'Delaying the firing by 30° lowers the output by 13 %.' },
      { kind: 'check', label: S`Ratio to the diode value is $\cos\alpha$?`, from: S`\frac{467.8}{540.2}`, to: S`\frac{467.8}{540.2} = 0.8660 = \cos 30^\circ\ \checkmark`, why: 'Exactly the cosine of the firing angle.' },
    ] },
    // 4
    { type: 'derive', title: 'Which firing angle gives 300 V from the 400 V bridge?', given: S`\T{x-0}{V_{avg}} = 300\text{ V},\quad \T{L-0}{V_{LL,pk}} = 565.7\text{ V}`, colors: T3, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`\T{x-x}{V_{avg}} = \frac{3\,\T{L-x}{V_{LL,pk}}}{\pi}\cos\alpha\qquad V_{avg} = \T{x-1}{300},\ V_{LL,pk} = \T{L-1}{565.7}`, to: S`\T{x-1}{300} = \frac{3\cdot\T{L-1}{565.7}}{\pi}\cos\alpha`, arrows: { 'x-1': 'target', 'L-1': 'V_LL,pk' }, why: S`$\alpha$ is the unknown.` },
      { kind: 'calc', label: S`$\frac{3\cdot 565.7}{\pi} = 540.2$`, to: S`300 = 540.2\cos\alpha`, why: 'The diode value.' },
      { kind: 'both', label: S`Both sides $\div 540.2$`, to: S`0.5554 = \cos\alpha`, why: S`$300/540.2 = 0.5554$.` },
      { kind: 'result', label: S`Inverse cosine (in degrees)`, to: S`\alpha = \cos^{-1}0.5554 = 56.26^\circ`, why: S`Between $0^\circ$ and $90^\circ$: rectifier mode.` },
      { kind: 'check', label: 'Put it back', from: S`540.2\cos 56.26^\circ`, to: S`540.2\cdot 0.5554 = 300.0\text{ V}\ \checkmark`, why: 'The target comes back.' },
    ] },
    // 5
    { type: 'guided', title: 'Your turn: a 690 V thyristor bridge', problem: S`A three-phase thyristor bridge is fed from $690$ V line-to-line RMS ($V_{LL,pk} = 975.8$ V, diode value $931.8$ V).`, steps: [
      { prompt: S`$V_{avg}$ at $\alpha = 45^\circ$, in V.`, ask: { kind: 'numeric', answer: '3*690*sqrt(2)/pi*cos(pi/4)', tol: 0.01, label: 'V_avg =' }, hint: S`$931.8\cdot\cos 45^\circ = 931.8\cdot 0.7071$.`, reveal: S`$V_{avg} = 658.9$ V.` },
      { prompt: S`At $\alpha = 45^\circ$, at which phase angle $\omega t$ does the pair D1–D4 start conducting, in degrees?`, ask: { kind: 'numeric', answer: '75', tol: 0.01, label: 'ωt (°) =' }, hint: S`The diode pair would start at $30^\circ$; the SCRs wait $\alpha$ longer.`, reveal: S`$30^\circ + 45^\circ = 75^\circ$, and it conducts until $135^\circ$.` },
      { prompt: S`Which $\alpha$ gives $465.9$ V? First $\cos\alpha$.`, ask: { kind: 'numeric', answer: '465.9/(3*690*sqrt(2)/pi)', tol: 0.01, label: 'cos α =' }, hint: S`$465.9 / 931.8$.`, reveal: S`$\cos\alpha = 0.5000$.` },
      { prompt: S`$\alpha$ in degrees.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'α (°) =' }, hint: S`$\cos^{-1}0.5$.`, reveal: S`$\alpha = 60.0^\circ$.` },
    ], finale: S`Check: $931.8\cos 60^\circ = 465.9$ V ✓.` },
    // 6
    { type: 'quiz', question: S`A three-phase thyristor bridge with a highly inductive DC side is fired at $\alpha = 120^\circ$. What is the average DC voltage?`, choices: ['Negative: the converter works in inverter mode', 'Zero', 'Equal to the diode value', 'Half the diode value, positive'], answer: 0,
      explain: S`$\cos 120^\circ = -0.5$, so $V_{avg} = -0.5\cdot\frac{3V_{LL,pk}}{\pi} < 0$: power flows from the DC side back to the grid (inverter mode).` },
  ],
  lecture: [
    { say: 'Now the six-pulse bridge with thyristors. Watch the firing angle alpha grow: every pair waits alpha longer before it takes over, the output caps slide down the line-voltage curves, and the average line drops.', show: 1 },
    { say: 'Careful with the angles. Rectification starts at omega t equal to 30 degrees, so a firing angle alpha of 30 degrees means the pair D 1, D 4 starts at 60 degrees and conducts for the next 60.', show: { type: 'board', title: 'Phase angle and firing angle', tex: S`\omega t_{start} = 30^\circ + \alpha` } },
    { say: 'The average: still six identical segments per period, but each one is shifted by the firing angle alpha. It now runs from minus pi over 6 plus alpha to pi over 6 plus alpha.', clear: true, show: 2, step: 0 },
    { say: 'The pair still connects the same two phases: the output voltage v o is V L L p k cos omega t.', step: 1,
      moves: { 'v-1': 'V L L p k cos omega t takes the place of the output voltage v o.' } },
    { say: '6 over 2 pi is 3 over pi.', step: 2 },
    { say: 'Pull the peak V L L p k out of the integral, into the numerator.', step: 3,
      moves: { 'L-1': 'V L L p k slides out and joins the 3 on top.' } },
    { say: 'The antiderivative of cos is sine.', step: 4 },
    { say: 'Upper limit minus lower limit: sine of alpha plus pi over 6, minus sine of alpha minus pi over 6.', step: 5 },
    { say: 'Open the first sine with the angle-sum rule.', step: 6,
      moves: { 's-1': 'Sine of alpha plus pi over 6 opens into sine alpha cos pi over 6, plus cos alpha sine pi over 6.' } },
    { say: 'Open the second with the angle-difference rule, keeping its bracket.', step: 7,
      moves: { 'c-1': 'Sine of alpha minus pi over 6 opens into sine alpha cos pi over 6, minus cos alpha sine pi over 6.' } },
    { say: 'Open the second bracket: the minus in front flips both signs.', step: 8 },
    { say: 'Sine alpha cos pi over 6 appears once with plus and once with minus: they cancel.', step: 9 },
    { say: 'Two equal terms are left: 2 cos alpha sine pi over 6.', step: 10 },
    { say: 'Sine pi over 6 is one half.', step: 11 },
    { say: '2 times one half is 1. So the average voltage V avg is 3 V L L p k over pi, times cos alpha: the diode value, times the cosine of the firing angle.', step: 12 },
    { say: 'Numbers: the 400 volt supply, with a peak V L L p k of 565.7 volts, fired at alpha equal to 30 degrees.', clear: true, show: 3, step: 0,
      moves: { 'L-1': '565.7 volts comes in for V L L p k.', 'a-1': '30 degrees comes in for the firing angle alpha.' } },
    { say: '3 times 565.7 over pi is 540.2 volts, the diode value.', step: 1 },
    { say: 'Cos 30 degrees is 0.866.', step: 2 },
    { say: 'So the average voltage V avg is 467.8 volts.', step: 3 },
    { say: 'Check: 467.8 over 540.2 is exactly cos 30 degrees.', step: 4 },
    { say: 'Backwards: which firing angle alpha gives 300 volts? Put in the target and the peak.', clear: true, show: 4, step: 0,
      moves: { 'x-1': '300 volts comes in for the average voltage V avg.', 'L-1': '565.7 volts comes in for V L L p k.' } },
    { say: 'The front factor is again 540.2.', step: 1 },
    { say: 'Divide both sides by 540.2: cos alpha is 0.5554.', step: 2 },
    { say: 'The inverse cosine gives the firing angle alpha: 56.26 degrees.', step: 3 },
    { say: 'Check: 540.2 times cos 56.26 degrees is 300 volts.', step: 4 },
    { say: 'The cosine tells the whole story. At alpha 0, the diode rectifier. At 90 degrees, cos alpha is 0: zero D C voltage. Beyond 90 degrees, cos alpha is negative: the D C voltage turns negative and power flows back to the grid. That is inverter mode, possible when the D C side keeps the current flowing.', clear: true,
      show: { type: 'board', title: 'Firing angle', html: 'α = 0°: diode rectifier · α = 90°: V_DC = 0 · α > 90°: V_DC < 0, inverter mode' } },
    { say: 'Your turn: a 690 volt thyristor bridge.', clear: true, show: 5 },
    { say: 'Well done. Remember to add the 30 degrees when you turn a firing angle into a phase angle.' },
    { say: 'And past 90 degrees?', show: 6 },
    { say: 'Right: a negative cosine, a negative D C voltage, inverter mode.' },
    { say: 'To sum up: delaying the firing lowers the average voltage V avg, which is 3 V L L p k over pi times cos alpha.', clear: true,
      show: { type: 'board', title: 'Three-phase thyristor bridge', tex: S`V_{avg} = \frac{3V_{LL,pk}}{\pi}\cos\alpha = \frac{3\sqrt2\,V_{LL,rms}}{\pi}\cos\alpha` } },
  ],
};

// ───────────── Assignments ─────────────

const ASSIGNMENTS = [
  {
    id: 'a1-bridge-states',
    title: 'Problem 1 — The bridge, loop by loop',
    difficulty: 'core',
    examples: ['bridge-loops', 'bridge-currents', 'bridge-waveforms'],
    statement: S`<p>The single-phase full-bridge diode rectifier of Exercise 4 (figure) has ideal diodes, a source $v_s = V_p\sin\alpha$ with $V_p = 200$ V ($\alpha = \omega_0 t$ the phase angle) and a resistive load $R = 25\ \Omega$. This time, start the loop analysis from diode D4.</p>`,
    blocks: [{ type: 'figure', svg: BRIDGE_SVG, caption: 'The bridge of Problem 1 (same topology as Exercise 4).' }],
    parts: [
      { label: '(a)', prompt: 'Starting from node N, list the loops in the forward direction of D4. Which loop can carry a forward current through D4?', kind: 'choice',
        choices: [S`$N \xrightarrow{D_4} B \xrightarrow{v_s} A \xrightarrow{D_1} P \xrightarrow{R} N$`, S`$N \xrightarrow{D_4} B \xrightarrow{D_2} P \xrightarrow{R} N$`, S`$N \xrightarrow{D_4} B \xrightarrow{v_s} A \xrightarrow{D_3} N$`, S`$N \xrightarrow{D_4} B \xrightarrow{D_2} P \xrightarrow{D_1} A \xrightarrow{D_3} N$`], answer: 0,
        hints: ['A loop needs a source to drive the current, and no diode crossed from cathode to anode.', 'Check each diode crossing: A to N through D3 is backwards (D3 points from N up to A); P to A through D1 is backwards too.', S`The loop via D2 back to N has no source. Only $N \to B \to A \to P \to N$ is left.`] },
      { label: '(b)', prompt: 'Can D3 and D4 conduct at the same time?', kind: 'choice', choices: ['No: they are in different loops (D3 with D2, D4 with D1)', 'Yes: both anodes are at N', 'Yes, during the positive half-cycle', 'Only when the load is removed'], answer: 0,
        hints: ['Which diode conducts together with D4? Which with D3?', S`D1 and D4 need $v_s > 0$; D2 and D3 need $v_s < 0$. Both D3 and D4 on would join A and B to N and short the source.`] },
      { label: '(c)', prompt: 'Which description of state circuit 2 is right?', kind: 'choice', choices: ['D2 and D3 drawn as wires, D1 and D4 open; the current flows down through R from P to N', 'D1 and D4 drawn as wires, D2 and D3 open; the current flows up through R from N to P', 'All four diodes drawn as wires', 'D2 and D3 open, D1 and D4 wires; no current in R'], answer: 0,
        hints: ['State 2 is the loop through D2 and D3.', 'Forward-biased diodes become wires; the load current keeps its direction in both states.'] },
      { label: '(d1)', prompt: S`Load current in state 1 at $\alpha = \pi/3$, in A.`, kind: 'numeric', answer: '8*sin(pi/3)', tol: 0.01,
        hints: [S`KVL in state 1 gives $i = \frac{V_p}{R}\sin\alpha$.`, S`$\frac{V_p}{R} = \frac{200}{25} = 8$ A.`, S`$8\sin\frac{\pi}{3} = 8\cdot 0.8660$.`],
        walkthrough: [{ do: S`$i = \dfrac{V_p}{R}\sin\alpha$`, why: 'State 1: the load sees the source (KVL with the ideal diode drops set to 0).' }, { do: S`$\dfrac{V_p}{R} = \dfrac{200}{25} = 8$ A`, why: 'The peak load current.' }, { do: S`$i = 8\sin\dfrac{\pi}{3} = 8\cdot 0.8660 = 6.928$ A`, why: S`$\pi/3$ lies in $(0, \pi)$, so state 1 really holds.` }] },
      { label: '(d2)', prompt: S`Load current in state 2 at $\alpha = 5\pi/4$, in A.`, kind: 'numeric', answer: '-8*sin(5*pi/4)', tol: 0.01,
        hints: [S`KVL in state 2 gives $i = -\frac{V_p}{R}\sin\alpha$.`, S`$\sin\frac{5\pi}{4} = -0.7071$.`, S`$-8\cdot(-0.7071)$.`],
        walkthrough: [{ do: S`$i = -\dfrac{V_p}{R}\sin\alpha$`, why: 'State 2: the load sees the source turned upside down.' }, { do: S`$\sin\dfrac{5\pi}{4} = -0.7071$`, why: S`$225^\circ$ is in the third quadrant.` }, { do: S`$i = -8\cdot(-0.7071) = 5.657$ A`, why: 'Positive: a forward current, as it must be.' }] },
      { label: '(d3)', prompt: 'In state 2, the forward current of D2 is', kind: 'choice', choices: [S`equal to the load current $i$`, S`half the load current`, S`zero`, S`$-i$`], answer: 0,
        hints: ['Which elements form the state-2 loop?', 'D2, the load and D3 are in series: one current.'] },
      { label: '(e1)', prompt: S`At which phase angle (in rad, $0 \le \alpha < 2\pi$) does state 2 begin?`, kind: 'numeric', answer: 'pi', tol: 0.01,
        hints: [S`State 2 needs $-\frac{V_p}{R}\sin\alpha > 0$.`, S`Dividing by the negative $-\frac{V_p}{R}$ flips the inequality: $\sin\alpha < 0$.`, S`$\sin\alpha < 0$ for $\pi < \alpha < 2\pi$.`],
        walkthrough: [{ do: S`$-\dfrac{V_p}{R}\sin\alpha > 0$`, why: 'A diode current must be positive.' }, { do: S`$\sin\alpha < 0$`, why: 'Divide by a negative number: the inequality flips.' }, { do: S`$\pi < \alpha < 2\pi$, so state 2 begins at $\alpha = \pi = 3.142$ rad`, why: 'The negative half-cycle.' }] },
      { label: '(e2)', prompt: S`Load voltage $v$ at $\alpha = 3\pi/2$, in V.`, kind: 'numeric', answer: '200', tol: 0.01,
        hints: [S`At $3\pi/2$ the bridge is in state 2, where $v = -v_s$.`, S`$v_s = 200\sin\frac{3\pi}{2} = -200$ V.`],
        walkthrough: [{ do: S`$\pi < \dfrac{3\pi}{2} < 2\pi$: state 2`, why: 'Find the state first.' }, { do: S`$v = -v_s = -200\sin\dfrac{3\pi}{2}$`, why: 'State 2 flips the source.' }, { do: S`$v = -200\cdot(-1) = 200$ V`, why: S`The peak of the second hump: $v = |V_p\sin\alpha|$.` }] },
      { label: '(e3)', prompt: 'On the aligned waveforms, the D2, D3 trace is', kind: 'choice', choices: [S`off from $0$ to $\pi$, on from $\pi$ to $2\pi$`, S`on from $0$ to $\pi$, off from $\pi$ to $2\pi$`, 'on for the whole period', S`on only near $\alpha = \pi/2$`], answer: 0,
        hints: ['D2 and D3 form state 2.', S`State 2 lasts from $\pi$ to $2\pi$.`] },
    ],
  },
  {
    id: 'a2-filter',
    title: 'Problem 2 — Filter capacitor, DC level and power',
    difficulty: 'core',
    examples: ['filter-discharge', 'filter-capacitor', 'filter-dc', 'filter-power'],
    statement: S`<p>A bridge rectifier with a filter capacitor (figure) is fed with $V_p = 100$ V at $f = 50$ Hz ($\omega_0 = 2\pi\cdot 50$) and drives $R = 25\ \Omega$. The ripple must be $\Delta v = 8$ V. As in Exercise 4, assume the capacitor feeds the load from $\alpha = \pi/2$ until the source catches up, and the diodes are ideal.</p>`,
    blocks: [{ type: 'figure', svg: BRIDGE_C_SVG, caption: 'The filtered bridge of Problem 2.' }],
    parts: [
      { label: '(a)', prompt: S`Which expression gives the output voltage for $0 \le \alpha < \alpha_1$?`, kind: 'choice',
        choices: [S`$V_p\,e^{-\frac{1}{\omega_0RC}\left(\frac{\pi}{2} + \alpha\right)}$`, S`$V_p\sin\alpha$`, S`$V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{\pi}{2} - \alpha\right)}$`, S`$V_p\,e^{\frac{1}{\omega_0RC}\left(\frac{3\pi}{2} - \alpha\right)}$`], answer: 0,
        hints: [S`Before $\alpha_1$ the capacitor is still finishing the discharge that started at the previous peak.`, S`The previous peak was at $\alpha = -\pi/2$: the discharge has lasted $\alpha + \frac{\pi}{2}$.`, S`$V_p\,e^{-\frac{1}{\omega_0RC}(\alpha - (-\frac{\pi}{2}))}$.`] },
      { label: '(b)', prompt: S`The catch-up angle $\alpha_1$, in rad.`, kind: 'numeric', answer: 'asin(0.92)', tol: 0.01,
        hints: [S`At $\alpha_1$: $V_p\sin\alpha_1 = V_p - \Delta v$.`, S`$\alpha_1 = \sin^{-1}\frac{V_p - \Delta v}{V_p}$.`, S`$\frac{100 - 8}{100} = 0.92$.`],
        walkthrough: [{ do: S`$\alpha_1 = \sin^{-1}\dfrac{V_p - \Delta v}{V_p}$`, why: 'The source meets the capacitor one ripple below the peak.' }, { do: S`$\dfrac{100 - 8}{100} = 0.92$`, why: 'The ripple ratio.' }, { do: S`$\alpha_1 = \sin^{-1}0.92 = 1.168$ rad $(66.9^\circ)$`, why: 'Calculator in radians.' }] },
      { label: '(c)', prompt: S`The capacitance $C$, in mF.`, kind: 'numeric', answer: '-(pi/2+asin(0.92))/(2*pi*50*25*log(0.92))*1000', tol: 0.01,
        hints: [S`$C = -\dfrac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\ln\frac{V_p - \Delta v}{V_p}}$.`, S`$\frac{\pi}{2} + \alpha_1 = 2.739$, $\omega_0R = 7854$, $\ln 0.92 = -0.08338$.`, S`$C = -\frac{2.739}{7854\cdot(-0.08338)}$ F, then $\times 1000$.`],
        walkthrough: [{ do: S`$C = -\dfrac{\frac{\pi}{2} + \alpha_1}{\omega_0R\,\ln\frac{V_p - \Delta v}{V_p}}$`, why: 'From setting the discharge at π + α₁ equal to V_p − Δv and taking the logarithm.' }, { do: S`$\dfrac{\pi}{2} + \alpha_1 = 1.5708 + 1.1681 = 2.739$, $\omega_0R = 314.16\cdot 25 = 7854$, $\ln 0.92 = -0.08338$`, why: 'The three ingredients.' }, { do: S`$C = -\dfrac{2.739}{7854\cdot(-0.08338)} = \dfrac{2.739}{654.9} = 0.004182$ F $= 4.182$ mF`, why: S`Check: $\omega_0RC = 32.85$ and $e^{-2.739/32.85} = 0.92$ ✓.` }] },
      { label: '(d)', prompt: S`The average load power $P$, in W.`, kind: 'numeric', answer: '100^2/(pi*25)*(pi/4 - asin(0.92)/2 + sin(2*asin(0.92))/4 - (pi/2+asin(0.92))/log(0.92)/2*(1-0.92^2))', tol: 0.01,
        hints: [S`$P = \dfrac{V_p^2}{\pi R}\left(\frac{\pi}{4} - \frac{\alpha_1}{2} + \frac{\sin 2\alpha_1}{4} + \frac{\omega_0RC}{2}\left(1 - \left(\frac{V_p - \Delta v}{V_p}\right)^2\right)\right)$.`, S`$\frac{V_p^2}{\pi R} = 127.3$ W, $\omega_0RC = 32.85$, $0.92^2 = 0.8464$.`, S`$J_1 = 0.7854 - 0.5840 + 0.1803 = 0.3816$, $J_2 = 16.42\cdot 0.1536 = 2.523$.`],
        walkthrough: [{ do: S`$\dfrac{V_p^2}{\pi R} = \dfrac{10\,000}{25\pi} = 127.3$ W`, why: 'The prefactor.' }, { do: S`$J_1 = \dfrac{\pi}{4} - \dfrac{1.1681}{2} + \dfrac{\sin 2.3362}{4} = 0.7854 - 0.5840 + 0.1803 = 0.3816$`, why: S`The source part; $\sin 2.3362 = 0.7211$.` }, { do: S`$J_2 = \dfrac{32.85}{2}(1 - 0.8464) = 16.42\cdot 0.1536 = 2.523$`, why: 'The discharge part, using the ripple ratio squared.' }, { do: S`$P = 127.3\cdot(0.3816 + 2.523) = 127.3\cdot 2.904 = 369.8$ W`, why: S`Check: $V^2/R \approx 96.1^2/25 = 369.6$ W ✓ (DC level from (e)).` }] },
      { label: '(e)', prompt: S`The average DC voltage $V$, in V.`, kind: 'numeric', answer: '100/pi*(cos(asin(0.92)) - (pi/2+asin(0.92))/log(0.92)*0.08)', tol: 0.01,
        hints: [S`$V = \dfrac{V_p}{\pi}\left(\cos\alpha_1 + \omega_0RC\,\dfrac{\Delta v}{V_p}\right)$.`, S`$\cos 1.1681 = 0.3919$, $\omega_0RC = 32.85$, $\Delta v/V_p = 0.08$.`, S`$31.83\cdot(0.3919 + 2.628)$.`],
        walkthrough: [{ do: S`$V = \dfrac{V_p}{\pi}\left(\cos\alpha_1 + \omega_0RC\,\dfrac{\Delta v}{V_p}\right)$`, why: 'The average of the two pieces from α₁ to π + α₁.' }, { do: S`$\cos 1.1681 = 0.3919$ and $32.85\cdot 0.08 = 2.628$`, why: 'The two terms of the bracket.' }, { do: S`$V = 31.83\cdot 3.020 = 96.12$ V`, why: S`Between $V_p - \Delta v = 92$ V and $V_p = 100$ V ✓.` }] },
    ],
  },
  {
    id: 'a3-averages',
    title: 'Problem 3 — Average, RMS and form factor of a 24 V supply',
    difficulty: 'core',
    examples: ['ac-systems', 'half-wave', 'full-wave-values', 'form-factor'],
    statement: S`<p>A transformer delivers $24$ V rms (sinusoidal) to a diode rectifier. Compare the half-wave and the full-wave bridge connection; the full-wave bridge drives $R = 12\ \Omega$.</p>`,
    parts: [
      { label: '(a)', prompt: S`Peak voltage $V_m$, in V.`, kind: 'numeric', answer: '24*sqrt(2)', tol: 0.01,
        hints: [S`$V_{RMS} = V_m/\sqrt2$.`, S`$V_m = \sqrt2\cdot 24$.`],
        walkthrough: [{ do: S`$V_{RMS} = \dfrac{V_m}{\sqrt2}$`, why: 'A sine.' }, { do: S`$V_m = \sqrt2\,V_{RMS}$`, why: S`Both sides $\times\sqrt2$.` }, { do: S`$V_m = 1.4142\cdot 24 = 33.94$ V`, why: 'Arithmetic.' }] },
      { label: '(b)', prompt: S`Half-wave average voltage, in V.`, kind: 'numeric', answer: '24*sqrt(2)/pi', tol: 0.01,
        hints: [S`$V_{avg} = V_m/\pi$.`, S`$33.94/3.1416$.`],
        walkthrough: [{ do: S`$V_{avg} = \dfrac{1}{2\pi}\displaystyle\int_0^{\pi}V_m\sin\omega t\,\mathrm d(\omega t) = \dfrac{V_m}{\pi}$`, why: 'One hump per period.' }, { do: S`$V_{avg} = \dfrac{33.94}{\pi}$`, why: 'Substitute.' }, { do: S`$V_{avg} = 10.80$ V`, why: 'Arithmetic.' }] },
      { label: '(c)', prompt: S`Half-wave RMS voltage, in V.`, kind: 'numeric', answer: '24*sqrt(2)/2', tol: 0.01,
        hints: [S`$V_{RMS,h} = V_m/2$.`, S`Half of $33.94$.`],
        walkthrough: [{ do: S`$V_{RMS,h}^2 = \tfrac12 V_{RMS,f}^2 = \tfrac12\cdot\dfrac{V_m^2}{2}$`, why: 'Half the squares of the full wave.' }, { do: S`$V_{RMS,h} = \dfrac{V_m}{2}$`, why: 'Square root.' }, { do: S`$V_{RMS,h} = 16.97$ V`, why: 'Arithmetic.' }] },
      { label: '(d)', prompt: S`Full-wave average voltage, in V.`, kind: 'numeric', answer: '2*24*sqrt(2)/pi', tol: 0.01,
        hints: [S`$V_{avg} = 2V_m/\pi$.`, S`Twice the half-wave value.`],
        walkthrough: [{ do: S`$V_{avg} = \dfrac{1}{\pi}\displaystyle\int_0^{\pi}V_m\sin\omega t\,\mathrm d(\omega t) = \dfrac{2V_m}{\pi}$`, why: 'The output repeats every π.' }, { do: S`$V_{avg} = \dfrac{2\cdot 33.94}{\pi}$`, why: 'Substitute.' }, { do: S`$V_{avg} = 21.61$ V`, why: 'Twice 10.80 V.' }] },
      { label: '(e)', prompt: S`Full-wave form factor $FF = V_{RMS}/V_{avg}$.`, kind: 'numeric', answer: 'pi/(2*sqrt(2))', tol: 0.01,
        hints: [S`The full-wave RMS value is $V_m/\sqrt2 = 24$ V.`, S`$FF = 24/21.61$.`],
        walkthrough: [{ do: S`$V_{RMS,f} = \dfrac{V_m}{\sqrt2} = 24.00$ V`, why: 'The RMS value of the sine itself.' }, { do: S`$FF = \dfrac{24.00}{21.61}$`, why: 'Definition.' }, { do: S`$FF = 1.111 = \dfrac{\pi}{2\sqrt2}$`, why: 'Independent of the voltage level.' }] },
      { label: '(f)', prompt: S`Power in the $12\ \Omega$ load on the full-wave bridge, in W.`, kind: 'numeric', answer: '48', tol: 0.01,
        hints: ['Power needs the RMS value, not the average.', S`$P = V_{RMS}^2/R = 24^2/12$.`],
        walkthrough: [{ do: S`$P = \dfrac{V_{RMS}^2}{R}$`, why: 'The RMS value is the DC equivalent for heating.' }, { do: S`$P = \dfrac{24^2}{12} = \dfrac{576}{12}$`, why: 'Substitute.' }, { do: S`$P = 48$ W`, why: S`Not $21.61^2/12 = 38.9$ W: the average would underestimate the power.` }] },
    ],
  },
  {
    id: 'a4-thyristor-1ph',
    title: 'Problem 4 — Single-phase thyristor rectifiers',
    difficulty: 'core',
    examples: ['scr-single-phase'],
    statement: S`<p>A $110$ V rms, $60$ Hz supply feeds single-phase thyristor rectifiers with a resistive load ($\omega t$ is the phase angle, $\alpha$ the firing angle).</p>`,
    parts: [
      { label: '(a)', prompt: S`Half-wave thyristor rectifier at $\alpha = 90^\circ$: $V_{avg}$ in V.`, kind: 'numeric', answer: '110*sqrt(2)/(2*pi)', tol: 0.01,
        hints: [S`$V_{avg} = \frac{V_m}{2\pi}(1 + \cos\alpha)$ with $V_m = \sqrt2\cdot 110$.`, S`$\cos 90^\circ = 0$.`, S`$\frac{155.56}{2\pi}\cdot 1$.`],
        walkthrough: [{ do: S`$V_m = \sqrt2\cdot 110 = 155.56$ V`, why: 'Peak from RMS.' }, { do: S`$V_{avg} = \dfrac{155.56}{2\pi}(1 + \cos 90^\circ) = 24.76\cdot 1$`, why: S`$\cos 90^\circ = 0$.` }, { do: S`$V_{avg} = 24.76$ V`, why: 'Half the diode value: half of each hump gets through.' }] },
      { label: '(b)', prompt: S`Full-wave thyristor bridge at $\alpha = 30^\circ$: $V_{avg}$ in V.`, kind: 'numeric', answer: '110*sqrt(2)/pi*(1+cos(pi/6))', tol: 0.01,
        hints: [S`$V_{avg,f} = \frac{V_m}{\pi}(1 + \cos\alpha)$.`, S`$\frac{155.56}{\pi} = 49.52$ and $1 + \cos 30^\circ = 1.8660$.`],
        walkthrough: [{ do: S`$V_{avg,f} = \dfrac{V_m}{\pi}(1 + \cos\alpha)$`, why: 'Twice the half-wave average.' }, { do: S`$= 49.52\cdot(1 + 0.8660)$`, why: 'Substitute.' }, { do: S`$= 92.40$ V`, why: 'Arithmetic.' }] },
      { label: '(c)', prompt: S`Which firing angle makes the bridge give $70$ V? Answer in degrees.`, kind: 'numeric', answer: 'acos(70*pi/(110*sqrt(2))-1)*180/pi', tol: 0.01,
        hints: [S`$70 = 49.52\,(1 + \cos\alpha)$.`, S`$1 + \cos\alpha = 1.4136$, so $\cos\alpha = 0.4136$.`, S`$\alpha = \cos^{-1}0.4136$.`],
        walkthrough: [{ do: S`$70 = 49.52\,(1 + \cos\alpha)$`, why: 'Target in, α unknown.' }, { do: S`$1 + \cos\alpha = \dfrac{70}{49.52} = 1.4136$, so $\cos\alpha = 0.4136$`, why: S`Both sides $\div 49.52$, then $-1$.` }, { do: S`$\alpha = \cos^{-1}0.4136 = 65.57^\circ$`, why: S`Check: $49.52\cdot(1 + \cos 65.57^\circ) = 70.0$ V ✓.` }] },
      { label: '(d)', prompt: S`What does the bridge deliver at $\alpha = 180^\circ$?`, kind: 'choice', choices: ['0 V: the SCRs are fired just as the source crosses zero', 'the diode-bridge value', 'half the diode-bridge value', 'a negative voltage'], answer: 0,
        hints: [S`$1 + \cos 180^\circ = ?$`, S`$\cos 180^\circ = -1$, so the bracket is 0.`] },
      { label: '(e)', kind: 'writeup', prompt: S`Write a Live Script that derives $V_{avg,f} = \frac{V_m}{\pi}(1 + \cos\alpha)$ for the full-wave thyristor bridge step by step (a sentence before each step), and checks (b) numerically in MATLAB with <code>integral</code>.` },
    ],
    writeup: true,
    solution: [
      { type: 'heading', content: 'Problem 4: average output of the thyristor bridge' },
      { type: 'text', content: 'The bridge passes two identical humps per period, from $\\alpha$ to $\\pi$ and from $\\pi + \\alpha$ to $2\\pi$, so the average over the period equals the average over one half-period $\\pi$.' },
      { type: 'equation', content: S`V_{avg,f} = \frac{1}{\pi}\int_{\alpha}^{\pi} V_m\sin\omega t\,\mathrm d(\omega t)` },
      { type: 'text', content: 'We pull the constant $V_m$ out of the integral and integrate the sine.' },
      { type: 'equation', content: S`V_{avg,f} = \frac{V_m}{\pi}\Big[-\cos\omega t\Big]_{\alpha}^{\pi} = \frac{V_m}{\pi}\big(-\cos\pi + \cos\alpha\big)` },
      { type: 'text', content: 'With $\\cos\\pi = -1$ the bracket becomes $1 + \\cos\\alpha$.' },
      { type: 'equation', content: S`V_{avg,f} = \frac{V_m}{\pi}(1 + \cos\alpha)` },
      { type: 'text', content: 'For $V_m = \\sqrt2\\cdot 110$ V and $\\alpha = 30^\\circ$ this gives $92.40$ V; MATLAB integrates the same hump numerically.' },
      { type: 'code', content: "Vm = 110*sqrt(2);\nalpha = 30*pi/180;\nVavg = Vm/pi*(1 + cos(alpha))\nVnum = integral(@(x) Vm*sin(x), alpha, pi)/pi" },
    ],
  },
  {
    id: 'a5-three-phase',
    title: 'Problem 5 — Three-phase diode and thyristor bridges',
    difficulty: 'core',
    examples: ['ac-systems', 'three-phase-diode', 'scr-three-phase'],
    statement: S`<p>A North American industrial supply has a phase voltage of $277$ V rms. It feeds a six-pulse bridge, first with diodes, then with thyristors (inductive DC side, so each pair conducts its full $60^\circ$).</p>`,
    parts: [
      { label: '(a)', prompt: S`Line-to-line RMS voltage, in V.`, kind: 'numeric', answer: '277*sqrt(3)', tol: 0.01,
        hints: [S`$V_{LL,rms} = \sqrt3\,V_{ph,rms}$.`, S`$1.7321\cdot 277$.`],
        walkthrough: [{ do: S`$v_{AB} = \sqrt3\,V_m\sin(\omega t + 30^\circ)$`, why: 'The line-to-line voltage is √3 times the phase voltage.' }, { do: S`$V_{LL,rms} = \sqrt3\cdot 277$`, why: 'The same ratio holds for RMS values.' }, { do: S`$V_{LL,rms} = 479.8$ V $\approx 480$ V`, why: 'The "480 V" system.' }] },
      { label: '(b)', prompt: S`Using $V_{LL,rms} = 480$ V: the average output of the diode bridge, in V.`, kind: 'numeric', answer: '3*480*sqrt(2)/pi', tol: 0.01,
        hints: [S`$V_{avg} = \frac{3V_{LL,pk}}{\pi}$ with $V_{LL,pk} = \sqrt2\,V_{LL,rms}$.`, S`$V_{LL,pk} = 678.8$ V.`, S`$3\cdot 678.8/\pi$.`],
        walkthrough: [{ do: S`$V_{LL,pk} = \sqrt2\cdot 480 = 678.8$ V`, why: 'Peak from RMS.' }, { do: S`$V_{avg} = \dfrac{3\cdot 678.8}{\pi}$`, why: 'Six caps of the line-to-line voltage per period.' }, { do: S`$V_{avg} = 648.2$ V`, why: 'Arithmetic.' }] },
      { label: '(c)', prompt: S`Thyristor bridge at $\alpha = 40^\circ$: $V_{avg}$ in V.`, kind: 'numeric', answer: '3*480*sqrt(2)/pi*cos(40*pi/180)', tol: 0.01,
        hints: [S`$V_{avg} = \frac{3V_{LL,pk}}{\pi}\cos\alpha$.`, S`$648.2\cdot\cos 40^\circ$.`],
        walkthrough: [{ do: S`$V_{avg} = \dfrac{3V_{LL,pk}}{\pi}\cos\alpha$`, why: 'The diode value times cos α.' }, { do: S`$= 648.2\cdot 0.7660$`, why: S`$\cos 40^\circ = 0.7660$.` }, { do: S`$= 496.6$ V`, why: 'Arithmetic.' }] },
      { label: '(d)', prompt: S`Which firing angle halves the diode-bridge output? Answer in degrees.`, kind: 'numeric', answer: '60', tol: 0.01,
        hints: [S`$\frac12\cdot 648.2 = 648.2\cos\alpha$.`, S`$\cos\alpha = 0.5$.`],
        walkthrough: [{ do: S`$324.1 = 648.2\cos\alpha$`, why: 'Half the diode value as the target.' }, { do: S`$\cos\alpha = 0.5$`, why: S`Both sides $\div 648.2$.` }, { do: S`$\alpha = \cos^{-1}0.5 = 60^\circ$`, why: 'Independent of the supply voltage.' }] },
      { label: '(e)', prompt: S`At $\alpha = 40^\circ$, at which phase angle $\omega t$ (in degrees) does the pair D1–D4 start conducting?`, kind: 'numeric', answer: '70', tol: 0.01,
        hints: ['The diode pair D1–D4 would start at 30°.', S`$30^\circ + \alpha$.`],
        walkthrough: [{ do: S`Diode pair D1–D4 starts at $\omega t = 30^\circ$`, why: S`Where $v_{AB}$ becomes the highest line voltage.` }, { do: S`$\omega t_{start} = 30^\circ + \alpha$`, why: 'The SCRs wait α longer.' }, { do: S`$\omega t_{start} = 70^\circ$, conducting until $130^\circ$`, why: 'One 60° interval.' }] },
      { label: '(f)', prompt: S`At $\alpha = 120^\circ$ the converter`, kind: 'choice', choices: ['gives a negative average voltage: inverter mode', 'gives zero voltage', 'gives the diode value', 'cannot be fired'], answer: 0,
        hints: [S`$\cos 120^\circ = ?$`, S`$\cos 120^\circ = -0.5$, so $V_{avg} = -324.1$ V.`] },
      { label: '(g)', prompt: S`Which diode pair conducts in the diode bridge at $\omega t = 300^\circ$?`, kind: 'choice', choices: ['D5–D2', 'D5–D4', 'D3–D2', 'D1–D6'], answer: 0,
        hints: ['Find the 60° interval that contains 300°.', S`Interval 5: $270^\circ$–$330^\circ$.`] },
    ],
  },
];

// ═════════════ module ═════════════

export default {
  id: 'pe-l5',
  number: 7,
  part: 'pe-ac',
  title: 'Lecture 5: AC-DC converters (rectifiers)',
  summary: 'Lecture 5 and Exercise 4: the AC supply (single and three phase, RMS, power), rectifier classification, half-wave and full-bridge diode rectifiers (conduction loops, state circuits, phase intervals, waveforms), average and RMS values and the form factor, the capacitor filter (discharge, ripple, capacitor size, average power and DC voltage), the six-pulse three-phase diode rectifier, and single- and three-phase thyristor rectifiers controlled by the firing angle.',
  intro: S`<p>A rectifier turns the AC grid into DC. This module follows Lecture 5 and Exercise 4: first the AC supply and the half-wave diode rectifier, then the single-phase bridge of Exercise 4 taken apart loop by loop, its average and RMS values, the filter capacitor that smooths it, the six-pulse three-phase bridge, and finally thyristor rectifiers whose output is set by the firing angle $\alpha$.</p><p>Careful with one letter: in Exercise 4, $\alpha = \omega_0 t$ is the <b>phase angle</b> of the source; on the thyristor slides, $\alpha$ is the <b>firing angle</b> and the phase angle is written $\omega t$.</p>`,
  lessons: [L_AC, L_HALF, L_LOOPS, L_CURRENTS, L_WAVES, L_FULL, L_FF, L_DIS, L_CAP, L_DCV, L_POW, L_3PH, L_SCR1, L_SCR3],
  matlab: [],
  assignments: ASSIGNMENTS,
};
