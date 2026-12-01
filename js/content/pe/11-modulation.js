// Power Electronics (EE.PEE.210) — Lecture 8: Modulation and control, with Exercise 6 problem 1 and problem 2(d).
// Numbers computed in the scratchpad (pee/pe-l8-numbers.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Horizontal parts are 60 px long, vertical parts 60 px tall.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const capV = (x, y) => `M${x} ${y}v25M${x - 12} ${y + 25}h24M${x - 12} ${y + 35}h24M${x} ${y + 35}v25`;
const boxH = (x, y) => `<path class="sch" d="M${x} ${y}h10M${x + 50} ${y}h10"/><rect class="sch" style="fill:none" x="${x + 10}" y="${y - 8}" width="40" height="16"/>`;
const vsrc = (cx, cy) => `<circle class="sch" style="fill:none" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const term = (x, y, name) => `<circle class="sch" style="fill:none" cx="${x}" cy="${y}" r="4"/><text class="sch-t" x="${x + 8}" y="${y + 5}">${name}</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/>`;
// switches: a vertical one 60 px tall from (x, y) down, a horizontal one 60 px long from (x, y) to the right; closed = blade along the wire
const swV = (x, y) => `<path class="sch" d="M${x} ${y}v18M${x} ${y + 42}v18M${x} ${y + 42}L${x - 14} ${y + 20}"/>`;
const swH = (x, y) => `<path class="sch" d="M${x} ${y}h18M${x + 42} ${y}h18M${x + 18} ${y}L${x + 40} ${y - 12}"/>`;
// block diagrams: a box with a centred label, and arrow heads (tip at x, y)
const blk = (x, y, w, h, s) => `<rect class="sch" style="fill:none" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text class="sch-t" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${s}</text>`;
const head = (x, y, dir = 'r') => {
  const p = { r: [[-8, -5], [-8, 5]], l: [[8, -5], [8, 5]], u: [[-5, 8], [5, 8]], d: [[-5, -8], [5, -8]] }[dir];
  return `<polygon class="dot" points="${x},${y} ${x + p[0][0]},${y + p[0][1]} ${x + p[1][0]},${y + p[1][1]}"/>`;
};
const sum = (cx, cy) => `<circle class="sch" style="fill:none" cx="${cx}" cy="${cy}" r="11"/>`;

// ── Lesson 1 figures ──
const RES_SVG = `<svg viewBox="0 0 470 185" role="img" aria-label="Two ways to control the load power. Left: source V_s, variable resistor R_v in series with the load R_L; the resistor wastes the difference as heat. Right: source V_s, switch S in series with the load R_L; the switch either carries current with no voltage or blocks voltage with no current, so it wastes nothing.">
  <path class="sch" d="M40 40V77M40 113V150H170M40 40H70M130 40H170M170 40V65M170 125V150"/>
  <path class="sch" d="${resH(70, 40)} ${resV(170, 65)}"/>${vsrc(40, 95)}
  <path class="sch" d="M84 62L116 22"/><polygon class="dot" points="116,22 107,26 113,31"/>
  ${txt(0, 100, 'V_s')}${txt(66, 76, 'R_v')}${txt(184, 100, 'R_L')}${txt(30, 176, 'resistor: heat', 'sch-m')}
  <path class="sch" d="M290 40V77M290 113V150H420M290 40H320M380 40H420M420 40V65M420 125V150"/>${swH(320, 40)}
  <path class="sch" d="${resV(420, 65)}"/>${vsrc(290, 95)}
  ${txt(250, 100, 'V_s')}${txt(344, 24, 'S')}${txt(434, 100, 'R_L')}${txt(280, 176, 'switch: v·i = 0', 'sch-m')}
</svg>`;

const PULSE_SVG = `<svg viewBox="0 0 440 200" role="img" aria-label="One PWM signal: pulses of height V_max lasting t_on, repeating every period T; the average V_0 is a dashed line below V_max.">
  <path class="sch" d="M40 130H425M40 135V22"/>
  <path class="sa" style="stroke-width:2.5;fill:none" d="M40 130V40H100V130H190V40H250V130H340V40H400V130H420"/>
  <path class="sc" style="stroke-width:2;fill:none;stroke-dasharray:7 5" d="M40 94H420"/>
  <path class="dim" d="M40 150H100M40 145V155M100 145V155M40 178H190M40 173V183M190 173V183"/>
  ${txt(2, 45, 'Vmax')}${txt(10, 98, 'V0')}${txt(58, 168, 'ton')}${txt(108, 196, 'T')}${txt(428, 134, 't')}
</svg>`;

// ── Lesson 2 figure ──
const COMP_SVG = `<svg viewBox="0 0 440 150" role="img" aria-label="Carrier-based PWM: the duty cycle D and the carrier c(t) enter a comparator (greater than or equal); its output, the PWM signal, drives the switch of a buck converter.">
  <path class="sch" d="M40 60H150M40 100H150M220 80H310"/>
  <polygon class="sch" style="fill:none" points="150,40 150,120 220,80"/>${head(150, 60)}${head(150, 100)}${head(310, 80)}
  <path class="sa" style="stroke-width:2;fill:none" d="M238 66h8v-16h12v16h8v-16h12v16h8"/>
  ${blk(310, 55, 110, 50, 'buck')}
  ${txt(44, 52, 'D')}${txt(44, 92, 'c(t)')}${txt(160, 86, '≥')}${txt(236, 98, 'PWM')}${txt(146, 142, 'comparator', 'sch-m')}
</svg>`;

// ── Lesson 3 figure ──
const HB_SVG = `<svg viewBox="0 0 330 215" role="img" aria-label="Two-level half-bridge inverter: a DC source V_DC with two series capacitors, each holding V_DC/2, midpoint n; a leg of two switches S1 (upper) and S2 (lower) with midpoint a; the load voltage v_o is taken between a and n.">
  <path class="sch" d="M40 30V92M40 128V190M40 30H260M40 190H260M120 30V40M120 100V120M120 180V190M260 30V40M260 100V120M260 180V190M120 110H160M220 110H260"/>
  <path class="sch" d="${capV(120, 40)} ${capV(120, 120)}"/>${vsrc(40, 110)}${swV(260, 40)}${swV(260, 120)}${boxH(160, 110)}${dot(120, 110)}${dot(260, 110)}
  ${txt(0, 115, 'VDC')}${txt(138, 74, 'VDC/2')}${txt(138, 160, 'VDC/2')}${txt(106, 128, 'n')}${txt(268, 126, 'a')}${txt(274, 74, 'S1')}${txt(274, 156, 'S2')}${txt(180, 96, 'vo')}
</svg>`;

// ── Lesson 4 figure ──
const FB_SVG = `<svg viewBox="0 0 360 215" role="img" aria-label="Two-level full-bridge inverter (Exercise 6, figure 1): DC source V_DC; leg A with switches S1 (upper) and S3 (lower), midpoint A; leg B with switches S2 (upper) and S4 (lower), midpoint B; the load voltage v_AB is taken between A and B.">
  <path class="sch" d="M40 30V92M40 128V190M40 30H300M40 190H300M150 30V40M150 100V120M150 180V190M300 30V40M300 100V120M300 180V190M150 110H195M255 110H300"/>
  ${vsrc(40, 110)}${swV(150, 40)}${swV(150, 120)}${swV(300, 40)}${swV(300, 120)}${boxH(195, 110)}${dot(150, 110)}${dot(300, 110)}
  ${txt(0, 115, 'VDC')}${txt(162, 74, 'S1')}${txt(162, 156, 'S3')}${txt(312, 74, 'S2')}${txt(312, 156, 'S4')}${txt(132, 128, 'A')}${txt(306, 128, 'B')}${txt(208, 96, 'vAB')}
</svg>`;

// ── Lesson 6 figures ──
const INV3_SVG = `<svg viewBox="0 0 420 215" role="img" aria-label="Three-phase two-level inverter: DC source V_DC; three legs with upper switches S1, S2, S3 and lower switches S4, S5, S6; the leg midpoints are the phase outputs a, b and c.">
  <path class="sch" d="M40 30V92M40 128V190M40 30H320M40 190H320M120 30V40M120 100V120M120 180V190M220 30V40M220 100V120M220 180V190M320 30V40M320 100V120M320 180V190M120 110H140M220 110H240M320 110H340"/>
  ${vsrc(40, 110)}${swV(120, 40)}${swV(120, 120)}${swV(220, 40)}${swV(220, 120)}${swV(320, 40)}${swV(320, 120)}${dot(120, 110)}${dot(220, 110)}${dot(320, 110)}
  ${term(144, 110, 'a')}${term(244, 110, 'b')}${term(344, 110, 'c')}
  ${txt(0, 115, 'VDC')}${txt(130, 74, 'S1')}${txt(230, 74, 'S2')}${txt(330, 74, 'S3')}${txt(130, 156, 'S4')}${txt(230, 156, 'S5')}${txt(330, 156, 'S6')}
</svg>`;

const HEX_SVG = (() => {
  const cx = 210, cy = 150, R = 110, P = (deg, r = R) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)].map((v) => v.toFixed(1));
  const vs = [0, 60, 120, 180, 240, 300].map((a) => P(a));
  const names = ['V1 (100)', 'V2 (110)', 'V3 (010)', 'V4 (011)', 'V5 (001)', 'V6 (101)'];
  const off = [[8, 5], [4, -8], [-70, -8], [-80, 5], [-70, 20], [4, 20]];
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const tip = P(40, 88);
  return `<svg viewBox="0 0 420 300" role="img" aria-label="Space-vector hexagon: six active vectors V1 (100) at 0 degrees, V2 (110) at 60, V3 (010) at 120, V4 (011) at 180, V5 (001) at 240, V6 (101) at 300 degrees; zero vectors 000 and 111 at the centre; six sectors I to VI of 60 degrees; the reference vector V_ref at 40 degrees lies in sector I.">
  <polygon class="sch" style="fill:none" points="${vs.map((v) => v.join(',')).join(' ')}"/>
  <path class="dim" d="${vs.map((v) => `M${cx} ${cy}L${v[0]} ${v[1]}`).join('')}"/>
  ${vs.map((v, k) => txt(Number(v[0]) + off[k][0], Number(v[1]) + off[k][1], names[k])).join('')}
  ${roman.map((r, k) => { const q = P(30 + 60 * k, 62); return txt(Number(q[0]) - 6, Number(q[1]) + 5, r, 'sch-m'); }).join('')}
  <path class="sa" style="stroke-width:3;fill:none" d="M${cx} ${cy}L${tip[0]} ${tip[1]}"/><circle class="fa" cx="${tip[0]}" cy="${tip[1]}" r="4"/>
  ${txt(Number(tip[0]) + 6, Number(tip[1]) - 6, 'Vref', 'ca')}${txt(cx - 30, cy + 22, '000, 111', 'sch-m')}
</svg>`;
})();

// ── Lesson 7 figures ──
const NUT_SVG = `<svg viewBox="0 0 440 110" role="img" aria-label="A control system in a nutshell: the reference setpoint enters the controller, the controller sends a command signal to the plant, and the plant gives the output.">
  <path class="sch" d="M10 50H120M220 50H290M370 50H430"/>${head(120, 50)}${head(290, 50)}${head(430, 50)}
  ${blk(120, 30, 100, 40, 'controller')}${blk(290, 30, 80, 40, 'plant')}
  ${txt(10, 40, 'reference')}${txt(226, 40, 'command')}${txt(376, 40, 'output')}
</svg>`;

const OPEN_SVG = `<svg viewBox="0 0 440 110" role="img" aria-label="Open-loop control of a buck converter: a fixed duty cycle D goes into the PWM modulator, whose switching signal drives the buck converter, which gives the output voltage v_o. Nothing is measured.">
  <path class="sch" d="M20 50H100M180 50H260M360 50H430"/>${head(100, 50)}${head(260, 50)}${head(430, 50)}
  ${blk(100, 30, 80, 40, 'PWM')}${blk(260, 30, 100, 40, 'buck')}
  ${txt(30, 40, 'D')}${txt(184, 40, 'switching')}${txt(390, 40, 'vo')}${txt(150, 100, 'no feedback', 'sch-m')}
</svg>`;

const CLOSED_SVG = `<svg viewBox="0 0 460 140" role="img" aria-label="Closed-loop control: the reference r enters a summing junction with plus; the measured output y is fed back with minus; the error e goes to the controller, whose duty cycle D goes to the PWM modulator, whose switching signal drives the converter, which gives the output y.">
  <path class="sch" d="M10 50H49M71 50H110M200 50H230M290 50H320M410 50H450M430 50V110H60V61"/>
  ${sum(60, 50)}${head(49, 50)}${head(110, 50)}${head(230, 50)}${head(320, 50)}${head(450, 50)}${head(60, 61, 'u')}
  ${blk(110, 30, 90, 40, 'controller')}${blk(230, 30, 60, 40, 'PWM')}${blk(320, 30, 90, 40, 'converter')}
  ${txt(14, 40, 'r')}${txt(42, 38, '+')}${txt(70, 80, '−')}${txt(84, 40, 'e')}${txt(208, 40, 'D')}${txt(438, 40, 'y')}${txt(200, 128, 'feedback y', 'sch-m')}
</svg>`;

// ── Lesson 8 figures ──
const CASC_SVG = `<svg viewBox="0 0 470 150" role="img" aria-label="Cascaded control: the reference voltage v_ref and the measured voltage enter the voltage controller, which outputs the reference current i_ref; it and the measured current enter the current controller, which drives the PWM and the power converter; the converter gives the output voltage v and current i.">
  <path class="sch" d="M10 50H31M49 50H70M150 50H181M199 50H220M300 50H320M370 50H390M450 50H465M455 50V125H40V61M440 50V100H190V61"/>
  ${sum(40, 50)}${sum(190, 50)}${head(31, 50)}${head(70, 50)}${head(181, 50)}${head(220, 50)}${head(320, 50)}${head(390, 50)}${head(40, 61, 'u')}${head(190, 61, 'u')}
  ${blk(70, 30, 80, 40, 'voltage')}${blk(220, 30, 80, 40, 'current')}${blk(320, 30, 50, 40, 'PWM')}${blk(390, 30, 60, 40, 'conv.')}
  ${txt(2, 40, 'vref')}${txt(156, 40, 'iref')}${txt(300, 116, 'measured i', 'sch-m')}${txt(300, 141, 'measured v', 'sch-m')}${txt(84, 88, 'outer', 'sch-m')}${txt(236, 88, 'inner', 'sch-m')}
</svg>`;

// Exercise 6, figures 5 and 6: PV – DC/DC – DC bus (battery) – DC/AC – AC bus with loads – switch – transformer – grid.
function gridSvg(island) {
  const ctrl = island ? 'v' : 'i';
  const aria = island
    ? 'Island mode: the switch to the grid is open. The solar panel converter (DC/DC) controls the panel voltage v; the battery inverter (DC/AC) controls the AC bus voltage v, 230 V 50 Hz, for the loads.'
    : 'Grid-connected mode: the switch to the grid is closed and the grid fixes the 230 V 50 Hz AC bus voltage through the transformer. The solar panel converter controls the panel voltage v; the battery inverter controls its output current i.';
  const sw = island ? 'M390 150V132M390 108V90M390 108L376 128' : 'M390 150V90';
  return `<svg viewBox="0 0 470 225" role="img" aria-label="${aria}">
  ${blk(10, 40, 50, 30, 'PV')}${blk(90, 40, 64, 30, 'DC/DC')}${blk(240, 40, 64, 30, 'DC/AC')}${blk(160, 100, 64, 26, 'battery')}${blk(360, 6, 60, 26, 'grid')}
  <path class="sch" d="M60 55H90M154 55H240M192 100V82M272 70V150"/>
  <path class="sch" style="stroke-width:4" d="M192 28V82M40 150H430"/>
  <path class="sch" d="M90 150V172M150 150V172M210 150V172M390 32V58${sw}"/>
  ${[90, 150, 210].map((x) => `<circle class="sch" style="fill:none" cx="${x}" cy="184" r="12"/><path class="sch" d="M${x - 8} 176l16 16M${x + 8} 176l-16 16"/>`).join('')}
  <circle class="sch" style="fill:none" cx="390" cy="66" r="9"/><circle class="sch" style="fill:none" cx="390" cy="80" r="9"/>
  <path class="${island ? 'sb' : 'sa'}" style="stroke-width:2;fill:none" d="M282 150H320V55H304M40 40V22H122V40"/>
  ${txt(318, 140, '230 V, 50 Hz', 'sch-m')}${txt(80, 18, 'v', 'cb')}${txt(326, 100, ctrl, island ? 'cb' : 'ca')}${txt(400, 125, island ? 'open' : 'closed', 'sch-m')}
</svg>`;
}
const ISLAND_SVG = gridSvg(true);
const GRID_SVG = gridSvg(false);

// ── Plot widgets (MATLAB element-wise expressions in x) ──
const TRI = '(2*abs(2*mod(mf*x,1)-1)-1)';       // triangle carrier between −1 and 1, mf periods per unit of x
const REF = 'ma*sin(2*pi*x)';                    // sine reference, one period per unit of x
const SW1 = `(${REF}>=${TRI})`;                  // switching signal: 1 while the reference is at or above the carrier
const SWB = `(-${REF}>=${TRI})`;                 // leg B in unipolar PWM: the reference shifted by 180 degrees
const MA = { min: 0, max: 1.4, value: 0.8, step: 0.01, label: S`amplitude modulation index $m_a$` };
const MF = { min: 3, max: 31, value: 9, step: 1, label: S`frequency modulation ratio $m_f$` };
const LS = [0, 1, 2, 3].map((k) => `(${REF}>=(${-0.75 + 0.5 * k}+0.25*${TRI}))`).join('+');   // carriers the reference is above

const MOD_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Signal modulation: message, carrier and modulated signal',
  functions: [
    { expr: '2.4+0.6*sin(2*pi*x)', label: 'modulating signal (message)' },
    { expr: '0.6*sin(2*pi*15*x)', label: 'carrier' },
    { expr: '-2.4+0.5*(1+m*sin(2*pi*x)).*sin(2*pi*15*x)', label: 'modulated signal' },
  ],
  params: { m: { min: 0, max: 1, value: 0.2, step: 0.05, label: S`modulation depth $m$` } },
  xlim: [0, 2], ylim: [-3.6, 3.3], xlabel: 't (ms)',
} };

const PULSE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Controlling power by pulse width (12 V pulses)',
  functions: [
    { expr: '12*(mod(x,1)<D)', label: S`load voltage $v_o(t)$` },
    { expr: '12*D+0*x', label: S`average $V_0$`, dash: true },
  ],
  params: { D: { min: 0.05, max: 0.95, value: 0.25, step: 0.01, label: S`duty cycle $D$` } },
  xlim: [0, 3], ylim: [-1, 14], xlabel: 't / T',
  readout: S`$V_0 = D\cdot 12$ V $=$ {{12*D}} V`,
} };

const SAW_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Carrier-based PWM with a sawtooth carrier',
  functions: [
    { expr: 'mod(x,1)', label: S`carrier $c(t)$` },
    { expr: 'D+0*x', label: S`duty cycle $D$ (modulating signal)` },
    { expr: '-1.3+0.9*(D>=mod(x,1))', label: S`switching signal $S$ (low $-1.3$, high $-0.4$)` },
  ],
  params: { D: { min: 0, max: 1, value: 0.25, step: 0.01, label: S`duty cycle $D$` } },
  xlim: [0, 3], ylim: [-1.5, 1.2], xlabel: 't / T',
} };

const HYST_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Hysteresis PWM of a buck converter (band 4.9–5.1 V)',
  functions: [
    { expr: '5+0.1*(2*abs(2*mod(f*x,1)-1)-1)', label: S`output voltage $v_{out}$ (V)` },
    { expr: '4.45+0.25*(mod(f*x,1)>=0.5)', label: 'switch drive (on = high)' },
  ],
  params: { f: { min: 2, max: 10, value: 4, step: 0.5, label: S`switching frequency $f$ (kHz)` } },
  hlines: [5.1, 4.9], xlim: [0, 1], ylim: [4.35, 5.25], xlabel: 't (ms)',
} };

const SPWM_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Sinusoidal PWM: reference against a triangle carrier',
  functions: [
    { expr: TRI, label: S`carrier $v_c$` },
    { expr: REF, label: S`reference $v^*$` },
    { expr: `-2.7+0.9*${SW1}`, label: S`switching signal $S_1$` },
  ],
  params: { ma: MA, mf: MF },
  xlim: [0, 1], ylim: [-2.9, 1.5], xlabel: 't / T (one reference period)',
} };

const HB_OUT_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Half-bridge output voltage',
  functions: [
    { expr: `0.5*(2*${SW1}-1)`, label: S`$v_o / V_{DC}$` },
    { expr: '0.5*ma*sin(2*pi*x)', label: S`$\tfrac12 m_a \sin\omega t$ (the fundamental while $m_a \le 1$)`, dash: true },
  ],
  params: { ma: MA, mf: MF },
  xlim: [0, 1], ylim: [-0.75, 0.75], xlabel: 't / T',
} };

const BIP1_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Bipolar SPWM: the two switch pairs',
  functions: [
    { expr: TRI, label: S`carrier $v_c$` },
    { expr: REF, label: S`reference $v^*$` },
    { expr: `-2.5+0.8*${SW1}`, label: S`$S_1, S_4$` },
    { expr: `-3.7+0.8*(1-${SW1})`, label: S`$S_2, S_3$` },
  ],
  params: { ma: MA, mf: MF },
  xlim: [0, 1], ylim: [-3.9, 1.4], xlabel: 't / T',
} };

const BIP2_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Bipolar SPWM: output voltage of the full bridge',
  functions: [
    { expr: `2*${SW1}-1`, label: S`$v_{AB} / V_{DC}$` },
    { expr: REF, label: S`$m_a \sin\omega t$ (the fundamental while $m_a \le 1$)`, dash: true },
  ],
  params: { ma: MA, mf: MF },
  xlim: [0, 1], ylim: [-1.3, 1.3], xlabel: 't / T',
} };

const UNI_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Unipolar SPWM: two references, one carrier, three output levels',
  functions: [
    { expr: TRI, label: S`carrier $v_c$` },
    { expr: REF, label: S`reference $v^*_A$ (leg A)` },
    { expr: `-${REF}`, label: S`reference $v^*_B$ (leg B, shifted $180^\circ$)` },
    { expr: `-3+(${SW1}-${SWB})`, label: S`$v_{AB} / V_{DC}$ (drawn around $-3$)` },
  ],
  params: { ma: MA, mf: MF },
  xlim: [0, 1], ylim: [-4.3, 1.4], xlabel: 't / T',
} };

const ML_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Level-shifted PWM (phase disposition) for a five-level inverter',
  functions: [
    ...[0, 1, 2, 3].map((k) => ({ expr: `${-0.75 + 0.5 * k}+0.25*${TRI}`, label: k === 0 ? 'four carriers' : undefined })),
    { expr: REF, label: S`reference $v^*$` },
    { expr: `-2.3+0.35*(${LS}-2)`, label: S`output level, $-2$ to $+2$ (drawn around $-2.3$)` },
  ],
  params: { ma: { ...MA, value: 0.9 }, mf: { ...MF, value: 6 } },
  xlim: [0, 1], ylim: [-3.2, 1.3], xlabel: 't / T',
} };

const STEP_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Step response with P, PI and PID control (same gain K)',
  functions: [
    { expr: 'K./(1+K).*(1-exp(-x).*(cos(sqrt(K).*x)+sin(sqrt(K).*x)./sqrt(K)))', label: 'P' },
    { expr: '1-exp(-x/2).*(cos(sqrt(K-0.25).*x)+0.5*sin(sqrt(K-0.25).*x)./sqrt(K-0.25))', label: 'PI' },
    { expr: '1-exp(-K.*x)', label: 'PID' },
  ],
  params: { K: { min: 1, max: 10, value: 4, step: 0.5, label: S`controller gain $K$` } },
  hlines: [1], xlim: [0, 8], ylim: [0, 1.7], xlabel: 't (ms)', ylabel: 'output / reference',
  readout: S`P settles at $K/(1+K) =$ {{K/(1+K)}}; PI and PID settle at 1.`,
} };

const PHASOR_REF = { type: 'widget', name: 'phasor', config: { phasors: [{ amp: 1, phase: 0, label: 'Vref' }], omega: 2, showSum: false } };

// derive colour maps
const AVG = { Vm: 1, ton: 2, T: 3, D: 4, fs: 5 };
const SAW = { Vc: 1, ta: 2, T: 3, vr: 4, D: 5 };
const HBC = { Vf: 1, ma: 2, Vd: 3, two: 4, fc: 5, f: 6 };
const BIP = { d: 1, Vd: 2, vs: 3, ma: 4, Vf: 5, om: 6, fc: 7, f: 8, Tc: 7 };
const UNI = { fc: 1, f: 2, mf: 3, N: 4, nc: 5 };
const SVC = { va: 1, vb: 2, vc: 3, Ts: 4, Ta: 5, Tb: 6, Vd: 7 };
const PIC = { Kp: 1, Ki: 2, E: 3, t: 4 };
const CAS = { to: 1 };

export default {
  id: 'pe-l8',
  number: 10,
  part: 'pe-control',
  title: 'Lecture 8: Modulation and control',
  summary: 'Lecture 8 and Exercise 6 (problems 1 and 2d): signal modulation and why power electronics uses only PWM; the average V0 = D·Vmax; carrier-based PWM for DC-DC converters (D = v_ref / V_c) and hysteresis PWM; sinusoidal PWM with m_a and m_f for the half-bridge (V1 = m_a·VDC/2) and the full bridge (bipolar V1 = m_a·VDC, the switch on-time per carrier period, unipolar three-level PWM with harmonics at 2m_f); multicarrier PWM for multilevel inverters; space-vector PWM (8 states, sectors, T0 = Ts − (T1 + T2), 15 % more voltage); open- and closed-loop control, P/PI/PID, cascaded loops, and voltage (island) versus current (grid-connected) control of a battery inverter.',
  intro: S`<p>Power converters are controlled by switching. <b>Modulation</b> turns a slow reference (a duty cycle, a DC voltage, a sine) into the fast on/off commands of the switches: a comparator lets the switch conduct while the reference is above a high-frequency carrier. That is <b>pulse-width modulation (PWM)</b>, the one modulation method power electronics uses.</p>
<p>This module follows Lecture 8: PWM for DC-DC converters (sawtooth carrier, hysteresis), sinusoidal PWM for half- and full-bridge inverters with the indices $m_a$ and $m_f$ (Exercise 6.1), bipolar and unipolar switching, multicarrier PWM, space-vector PWM, and then the control system around the modulator: open and closed loop, P, PI and PID controllers, cascaded loops, and which variable a battery inverter controls with and without the grid (Exercise 6.2d).</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'pwm-power',
      title: 'Modulation, and controlling power by pulse width',
      blocks: [
        { type: 'text', html: S`<p><b>Modulation</b> changes a property of a signal (amplitude, frequency or phase). A low-frequency <b>modulating signal</b> (the message: speech, data, a reference) is superimposed on a high-frequency <b>carrier signal</b>. In communication this lets many messages share one channel without mixing (multiplexing).</p>` },
        MOD_PLOT,
        { type: 'table', head: ['Continuous-wave modulation', 'Pulse modulation'], rows: [['Amplitude modulation (AM)', 'Pulse amplitude modulation (PAM)'], ['Frequency modulation (FM)', '<b>Pulse width modulation (PWM)</b>'], ['Phase modulation (PM)', 'Pulse position modulation (PPM)']] },
        { type: 'callout', kind: 'key', title: 'Only PWM in power electronics', html: S`<p>Communication systems use almost all of these. Power electronics uses only <b>PWM</b>, to control the power flow: the switch is fully on or fully off, and the width of the on-pulse sets the average voltage.</p>` },
        { type: 'figure', svg: RES_SVG, caption: S`A variable resistor controls the load power by burning the difference as heat (inefficient and physically large). A switch applies the full voltage in pulses; an ideal switch has $v = 0$ or $i = 0$, so it loses nothing.` },
        PULSE_PLOT,
        { type: 'figure', svg: PULSE_SVG, caption: S`A PWM signal: height $V_{max}$, on-time $t_{on}$, period $T$. The amplitude stays constant; the width changes the average $V_0$.` },
        { type: 'callout', kind: 'def', title: 'PWM: duty cycle and switching frequency', html: S`<p><b>Duty cycle</b> $D = t_{on}/T$: how long the voltage stays on. <b>Switching frequency</b> $f_s = 1/T$: how fast the device is turned on and off. Longer on-time = more power. Advantages of PWM: low power loss and precise control.</p><p>A PWM signal is generated by comparing a low-frequency or constant <b>reference</b> (modulating signal: a duty-cycle or DC-voltage reference in DC-DC converters, a sinusoidal voltage or current reference in inverters) with a high-frequency <b>carrier</b>: a <b>sawtooth</b> (linear rise, sudden drop; usual in DC-DC converters) or a <b>triangle</b> (symmetrical; usual in inverters).</p>` },
        { type: 'derive', symbolic: true, title: S`The average of a PWM signal: $V_0 = D\,V_{max}$`, colors: AVG, steps: [
          { kind: 'expand', label: S`Split the period at $t_{on}$`, from: S`V_0 = \frac{1}{T}\int_0^T v\,\mathrm dt`, to: S`V_0 = \frac{1}{\T{T-1}{T}}\left(\int_0^{t_{on}} \T{Vm-1}{V_{max}}\,\mathrm dt + \int_{t_{on}}^{T} 0\,\mathrm dt\right)`,
            why: S`The average is the area under one period divided by the period. The signal is $V_{max}$ from $0$ to $t_{on}$ and $0$ for the rest, so the integral splits into these two pieces.` },
          { kind: 'calculus', label: 'Integrate each piece', to: S`V_0 = \frac{1}{\T{T-1}{T}}\left(\T{Vm-1}{V_{max}}\,\T{ton-1}{t_{on}} + 0\right)`,
            why: S`A constant integrated over an interval is the constant times its length: $V_{max}\cdot(t_{on} - 0)$. The integral of $0$ is $0$.` },
          { kind: 'calc', label: S`Drop the $+\,0$`, to: S`V_0 = \frac{1}{\T{T-1}{T}}\,\T{Vm-1}{V_{max}}\,\T{ton-1}{t_{on}}`, why: S`Adding zero changes nothing.` },
          { kind: 'factor', label: S`Write $\frac1T\,V_{max}t_{on}$ as $V_{max}\cdot\frac{t_{on}}{T}$`, to: S`V_0 = \T{Vm-1}{V_{max}}\,\frac{\T{ton-1}{t_{on}}}{\T{T-1}{T}}`, arrows: { 'Vm-1': 'to the front' },
            why: S`The order of a product does not matter, and $\frac1T\cdot t_{on} = \frac{t_{on}}{T}$.` },
          { kind: 'sub', label: S`$D = t_{on}/T$`, from: S`V_0 = V_{max}\,\T{D-1}{\frac{t_{on}}{T}}`, to: S`V_0 = V_{max}\,\T{D-1}{D}`, arrows: { 'D-1': 'D = t_on / T' },
            why: S`The fraction of the period the switch is on is the duty cycle. The average is the peak scaled by the duty cycle.` },
        ] },
        { type: 'derive', title: S`With numbers: $V_{max} = 24$ V, $f_s = 20$ kHz, $t_{on} = 20\ \mu$s`, given: S`\T{Vm-0}{V_{max}} = 24\text{ V},\quad \T{fs-0}{f_s} = 20\text{ kHz},\quad \T{ton-0}{t_{on}} = 20\ \mu\text{s}`, colors: AVG, steps: [
          { kind: 'sub', label: S`Period $T = 1/f_s$`, from: S`T = \frac{1}{\T{fs-x}{f_s}}\qquad f_s = \T{fs-1}{20\,000\text{ Hz}}`, to: S`T = \frac{1}{\T{fs-1}{20\,000\text{ Hz}}}`, arrows: { 'fs-1': 'f_s' },
            why: S`$20$ kHz $= 20\,000$ Hz: twenty thousand periods every second.` },
          { kind: 'calc', label: S`$1 \div 20\,000$`, to: S`\T{T-1}{T} = 50\ \mu\text{s}`, why: S`$1/20\,000 = 0.000\,05$ s $= 50\ \mu$s.` },
          { kind: 'sub', label: 'Put the values into the average', from: S`V_0 = \frac{\T{Vm-x}{V_{max}}\,\T{ton-x}{t_{on}}}{\T{T-x}{T}}\qquad V_{max} = \T{Vm-1}{24},\ t_{on} = \T{ton-1}{20\ \mu\text{s}},\ T = \T{T-1}{50\ \mu\text{s}}`,
            to: S`V_0 = \frac{\T{Vm-1}{24}\cdot\T{ton-1}{20\ \mu\text{s}}}{\T{T-1}{50\ \mu\text{s}}}`, arrows: { 'Vm-1': 'V_max', 'ton-1': 't_on', 'T-1': 'T' },
            why: S`Each number keeps the colour of the symbol it replaces.` },
          { kind: 'calc', label: S`$20\ \mu\text{s} \div 50\ \mu\text{s}$`, to: S`V_0 = 24\cdot 0.4`, why: S`The microseconds cancel; $20/50 = 0.4$ is the duty cycle $D$.` },
          { kind: 'calc', label: S`$24\cdot 0.4$`, to: S`V_0 = 9.6\text{ V}`, why: S`The load sees an average of $9.6$ V although every pulse is $24$ V tall.` },
          { kind: 'check', label: S`Check with $V_0 = D\,V_{max}$`, from: S`D = \frac{t_{on}}{T} = \frac{20}{50} = 0.4`, to: S`V_0 = D\,V_{max} = 0.4\cdot 24 = 9.6\text{ V}\ \checkmark`, why: 'The formula gives the same average.' },
        ] },
        { type: 'guided', title: 'Your turn: dimming an LED driver', problem: S`An LED driver switches a $48$ V supply at $f_s = 25$ kHz. Each pulse lasts $t_{on} = 30\ \mu$s. Find the period, the duty cycle and the average voltage.`, steps: [
          { prompt: S`Period $T = 1/f_s$, in $\mu$s.`, ask: { kind: 'numeric', answer: '40', tol: 0.01, label: 'T =' }, hint: S`$1/25\,000$ s, then $\times 10^6$ for microseconds.`, reveal: S`$T = 1/25\,000 = 0.000\,04$ s $= 40\ \mu$s.` },
          { prompt: S`Duty cycle $D = t_{on}/T$.`, ask: { kind: 'numeric', answer: '0.75', tol: 0.01, label: 'D =' }, hint: S`$30\ \mu$s over $40\ \mu$s.`, reveal: S`$D = 30/40 = 0.75$.` },
          { prompt: S`Average voltage $V_0 = D\,V_{max}$, in V.`, ask: { kind: 'numeric', answer: '36', tol: 0.01, label: 'V0 =' }, hint: S`$0.75\cdot 48$.`, reveal: S`$V_0 = 0.75\cdot 48 = 36$ V.` },
          { prompt: 'Check with the area:', show: S`$V_0 = \dfrac{V_{max}\,t_{on}}{T} = \dfrac{48\cdot 30}{40} = 36$ V ✓`, why: 'Area of one pulse divided by the period.' },
        ], finale: S`Period from the frequency, duty cycle from the on-time, average $= D\cdot V_{max}$.` },
        { type: 'table', head: ['DC-DC converter', 'Two-level inverter', 'Multilevel inverter'], rows: [['Carrier-based PWM: fixed frequency', 'Carrier-based: sinusoidal PWM (SPWM)', 'Multi-carrier PWM'], ['Variable-frequency (hysteresis) PWM', 'Space-vector PWM (SVM)', 'Phase-shifted PWM'], ['', 'Third-harmonic injection PWM', 'Selective harmonic elimination']] },
        { type: 'quiz', question: 'Which modulation method does power electronics use to control the power flow?', choices: ['Amplitude modulation', 'Frequency modulation', 'Pulse-width modulation', 'Pulse position modulation'], answer: 2,
          explain: S`Only PWM: the switch is fully on or off and the pulse width sets the average voltage $V_0 = D\,V_{max}$. The others are used to carry information in communication systems.` },
      ],
      lecture: [
        { say: 'A fan that changes speed, an L E D that dims, an assembly line that stops on the millimetre: all of them control power by switching. This lecture is about how the switching commands are made, and how a controller keeps the output where you want it.',
          show: { type: 'board', title: 'Lecture 8', tex: S`\text{reference} \;\longrightarrow\; \text{modulator} \;\longrightarrow\; \text{switching signal}` } },
        { say: 'Modulation means changing a property of a signal: its amplitude, its frequency or its phase. A slow modulating signal, the message, rides on a fast carrier signal, and the result is the modulated signal.', clear: true, show: 1 },
        { say: 'Turn up the modulation depth m, and the envelope of the modulated signal follows the message more and more strongly. In radio, each message gets its own carrier frequency, so many can share the air without mixing.', set: { m: 0.9 } },
        { say: 'There are two families. Continuous-wave modulation: amplitude, frequency and phase modulation. And pulse modulation: pulse amplitude, pulse width and pulse position modulation. Communication uses almost all of them.', clear: true, show: 2 },
        { say: 'Power electronics uses only one of them, pulse-width modulation. Here is why. On the left, a variable resistor R v in series with the load R L sets the power, but it burns the difference as heat.', clear: true, show: 4 },
        { say: 'On the right, a switch S applies the full voltage in pulses. An ideal switch has either no voltage across it or no current through it, so the switch power, the voltage times the current, is zero.',
          write: S`P_S = v_S\,i_S = 0` },
        { say: 'Here is the pulse train across the load. The load voltage v o is 12 volts while the switch is on and zero while it is off. Its average V 0 is the dashed line.', clear: true, show: 5 },
        { say: 'Make the pulses longer: the duty cycle D goes from one quarter to three quarters, and the average V 0 rises from 3 to 9 volts, while the pulse height stays at 12 volts.', set: { D: 0.75 } },
        { say: 'Shorter on-time, less power: back to half, and the average V 0 is 6 volts. Changing the pulse width, not the height: that is pulse-width modulation.', set: { D: 0.5 } },
        { say: 'Here is one period of the signal, labelled: the pulse height V max, the on-time t on, the period T, and the average V 0.', clear: true, show: 6 },
        { say: 'Two numbers describe it. The duty cycle D is the on-time t on divided by the period T. The switching frequency f s is 1 divided by the period T.',
          show: { type: 'board', title: 'PWM in two numbers', tex: S`D = \frac{t_{on}}{T},\qquad f_s = \frac{1}{T}` } },
        { say: 'Now the key result, the average voltage V 0. The average is the area under one period, divided by the period T. Split the period at the on-time t on.', clear: true, show: 8, step: 0 },
        { say: 'Integrate each piece. The constant V max over the on-time t on gives the area V max times t on, and the integral of zero is zero.', step: 1 },
        { say: 'Adding zero changes nothing, so drop it.', step: 2 },
        { say: 'Write 1 over the period T, times V max times t on, as V max times t on over T.', step: 3,
          moves: { 'Vm-1': 'The pulse height V max moves to the front, and the on-time t on goes over the period T.' } },
        { say: 'The on-time t on over the period T is the duty cycle D. So the average voltage V 0 is equal to the pulse height V max times the duty cycle D.', step: 4,
          moves: { 'D-1': 'The fraction t on over T is replaced by the duty cycle D.' } },
        { say: 'With numbers: a pulse height V max of 24 volts, a switching frequency f s of 20 kilohertz, and an on-time t on of 20 microseconds. First, the period T is 1 over the switching frequency f s.', clear: true, show: 9, step: 0,
          moves: { 'fs-1': 'The switching frequency, 20 000 hertz, goes under the 1.' } },
        { say: '1 over 20 000 is 0.000 05 seconds: the period T is 50 microseconds.', step: 1 },
        { say: 'Put the pulse height V max, the on-time t on and the period T into the average.', step: 2,
          moves: { 'Vm-1': 'The pulse height, 24 volts, goes on top.', 'ton-1': 'The on-time, 20 microseconds, joins it on top.', 'T-1': 'The period, 50 microseconds, goes underneath.' } },
        { say: '20 microseconds over 50 microseconds is 0.4. The microseconds cancel, and 0.4 is the duty cycle D.', step: 3 },
        { say: '24 times 0.4 is 9.6 volts.', step: 4 },
        { say: 'Check with the formula: the duty cycle D is 0.4, and 0.4 times the pulse height V max of 24 volts is 9.6 volts.', step: 5 },
        { say: 'Your turn: an L E D driver on a 48 volt supply. Same recipe, new numbers.', clear: true, show: 10 },
        { say: 'Well done. On for three quarters of the time gives three quarters of the voltage: 36 volts.' },
        { say: 'Every P W M signal in power electronics is made the same way: a slow reference is compared with a fast carrier. D C to D C converters usually use a sawtooth carrier, inverters a triangle carrier.', clear: true,
          show: { type: 'board', title: 'How PWM is made', tex: S`S = \begin{cases}1, & \text{reference} \ge \text{carrier}\\ 0, & \text{reference} < \text{carrier}\end{cases}` } },
        { say: 'Which P W M you choose depends on the converter: here are the families for D C to D C converters, two-level inverters and multilevel inverters. The choice trades waveform quality against switching losses and control complexity, and depends on the application.', show: 11 },
        { say: 'A quick check.', clear: true, show: 12 },
        { say: 'Right: only pulse-width modulation controls the power flow. The other methods carry information.' },
        { say: 'To sum up: the average voltage V 0 is the duty cycle D times the pulse height V max. The duty cycle D is the on-time t on over the period T, and the switching frequency f s is 1 over the period T.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`V_0 = D\,V_{max},\qquad D = \frac{t_{on}}{T},\qquad f_s = \frac{1}{T}` } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'pwm-dcdc',
      title: 'PWM for DC-DC converters: the comparator and hysteresis control',
      blocks: [
        { type: 'text', html: S`<p>In the buck converter lab, a function generator gave the PWM signal. In a real converter a modulator makes it: the duty-cycle reference (the modulating signal) is compared with a sawtooth carrier, and the comparator output is the switching signal.</p>` },
        { type: 'figure', svg: COMP_SVG, caption: S`PWM implementation: the comparator outputs high (switch on) while $D \ge c(t)$.` },
        SAW_PLOT,
        { type: 'callout', kind: 'def', title: 'Carrier-based (fixed-frequency) PWM', html: S`<p>$S = 1$ (on) if $D \ge c(t)$, $S = 0$ (off) if $D < c(t)$. One pulse per carrier period, so the switching frequency is constant. With a carrier rising from $0$ to the peak $V_c$ and a control voltage $v_{ref}$: $D = v_{ref}/V_c$.</p><p><b>Advantages:</b> easy to implement, constant switching frequency, works with advanced control. <b>Disadvantages:</b> slower dynamic response, limited by switching-loss constraints.</p>` },
        { type: 'derive', symbolic: true, title: S`Duty cycle from the comparison: $D = v_{ref}/V_c$`, colors: SAW, steps: [
          { kind: 'start', label: S`The rising carrier reaches $v_{ref}$ at $t_1$`, from: S`c(t) = V_c\,\frac{t}{T}`, to: S`\T{Vc-1}{V_c}\,\frac{\T{ta-1}{t_1}}{\T{T-1}{T}} = \T{vr-1}{v_{ref}}`,
            why: S`The sawtooth rises linearly from $0$ to $V_c$ in one period $T$. The switch is on while $v_{ref} \ge c(t)$ and turns off at $t_1$, where the carrier has risen to $v_{ref}$.` },
          { kind: 'both', label: S`Both sides $\times T$`, to: S`\T{Vc-1}{V_c}\,\T{ta-1}{t_1} = \T{vr-1}{v_{ref}}\,\T{T-1}{T}`, arrows: { 'T-1': '× T on both sides' },
            why: S`$\frac{t_1}{T}\cdot T = t_1$ on the left; the right side gets the factor $T$.` },
          { kind: 'both', label: S`Both sides $\div V_c$`, to: S`\T{ta-1}{t_1} = \frac{\T{vr-1}{v_{ref}}\,\T{T-1}{T}}{\T{Vc-1}{V_c}}`, arrows: { 'Vc-1': '÷ V_c on both sides' },
            why: S`$\frac{V_c}{V_c} = 1$ on the left. This is the turn-off instant.` },
          { kind: 'both', label: S`Both sides $\div T$`, to: S`\frac{\T{ta-1}{t_1}}{\T{T-1}{T}} = \frac{\T{vr-1}{v_{ref}}}{\T{Vc-1}{V_c}}`, arrows: { 'T-1': '÷ T on both sides' },
            why: S`$\frac{T}{T} = 1$ on the right. The left side is now the fraction of the period the switch is on.` },
          { kind: 'sub', label: S`$D = t_1/T$`, from: S`\T{D-1}{\frac{t_1}{T}} = \frac{v_{ref}}{V_c}`, to: S`\T{D-1}{D} = \frac{v_{ref}}{V_c}`, arrows: { 'D-1': 'D = t₁ / T' },
            why: S`The switch is on from $0$ to $t_1$, so $t_1/T$ is the duty cycle. With $V_c = 1$ this is the slide's rule: the reference <i>is</i> the duty cycle.` },
        ] },
        { type: 'derive', title: S`With numbers: $V_c = 5$ V, $v_{ref} = 2$ V, $f_s = 50$ kHz`, given: S`\T{Vc-0}{V_c} = 5\text{ V},\quad \T{vr-0}{v_{ref}} = 2\text{ V},\quad f_s = 50\text{ kHz}`, colors: SAW, steps: [
          { kind: 'sub', label: 'Put the voltages into the formula', from: S`D = \frac{\T{vr-x}{v_{ref}}}{\T{Vc-x}{V_c}}\qquad v_{ref} = \T{vr-1}{2\text{ V}},\ V_c = \T{Vc-1}{5\text{ V}}`, to: S`D = \frac{\T{vr-1}{2\text{ V}}}{\T{Vc-1}{5\text{ V}}}`, arrows: { 'vr-1': 'v_ref', 'Vc-1': 'V_c' },
            why: 'Both are voltages, so the volts cancel: the duty cycle has no unit.' },
          { kind: 'calc', label: S`$2 \div 5$`, to: S`\T{D-1}{D} = 0.4`, why: S`$2/5 = 0.4$.` },
          { kind: 'sub', label: S`Period $T = 1/f_s$`, from: S`T = \frac{1}{f_s}`, to: S`T = \frac{1}{50\,000\text{ Hz}}`, why: S`$50$ kHz $= 50\,000$ Hz.` },
          { kind: 'calc', label: S`$1 \div 50\,000$`, to: S`\T{T-1}{T} = 20\ \mu\text{s}`, why: S`$1/50\,000 = 0.000\,02$ s $= 20\ \mu$s.` },
          { kind: 'sub', label: S`Turn-off instant $t_1 = D\,T$`, from: S`t_1 = \T{D-x}{D}\,\T{T-x}{T}\qquad D = \T{D-1}{0.4},\ T = \T{T-1}{20\ \mu\text{s}}`, to: S`t_1 = \T{D-1}{0.4}\cdot\T{T-1}{20\ \mu\text{s}}`, arrows: { 'D-1': 'D', 'T-1': 'T' },
            why: S`$D = t_1/T$ multiplied on both sides by $T$ gives $t_1 = D\,T$.` },
          { kind: 'calc', label: S`$0.4\cdot 20$`, to: S`t_1 = 8\ \mu\text{s}`, why: S`On for $8\ \mu$s, off for the remaining $12\ \mu$s of every period.` },
          { kind: 'check', label: S`The carrier at $t_1$ equals $v_{ref}$?`, from: S`c(t_1) = V_c\,\frac{t_1}{T}`, to: S`c(t_1) = 5\cdot\frac{8}{20} = 2\text{ V} = v_{ref}\ \checkmark`, why: 'The carrier crosses the reference exactly at the turn-off instant.' },
        ] },
        { type: 'guided', title: 'Your turn: a PWM chip with a 10 V carrier', problem: S`A PWM modulator compares a control voltage $v_{ref} = 6.5$ V with a sawtooth carrier rising from $0$ to $V_c = 10$ V at $f_s = 25$ kHz. It drives a buck converter from $V_s = 48$ V.`, steps: [
          { prompt: S`Duty cycle $D = v_{ref}/V_c$.`, ask: { kind: 'numeric', answer: '0.65', tol: 0.01, label: 'D =' }, hint: S`$6.5$ V over $10$ V.`, reveal: S`$D = 6.5/10 = 0.65$.` },
          { prompt: S`Period $T = 1/f_s$, in $\mu$s.`, ask: { kind: 'numeric', answer: '40', tol: 0.01, label: 'T =' }, hint: S`$1/25\,000$ s.`, reveal: S`$T = 40\ \mu$s.` },
          { prompt: S`Turn-off instant $t_1 = D\,T$, in $\mu$s.`, ask: { kind: 'numeric', answer: '26', tol: 0.01, label: 't1 =' }, hint: S`$0.65\cdot 40$.`, reveal: S`$t_1 = 26\ \mu$s; check: $c(t_1) = 10\cdot 26/40 = 6.5$ V $= v_{ref}$.` },
          { prompt: 'The buck output:', show: S`$V_o = D\,V_s = 0.65\cdot 48 = 31.2$ V`, why: 'The buck converter averages the pulses (Lecture 4).' },
        ], finale: S`$D = v_{ref}/V_c$, then $t_1 = D\,T$: the comparator turns a voltage into a pulse width.` },
        HYST_PLOT,
        { type: 'callout', kind: 'def', title: 'Variable-frequency (hysteresis) PWM', html: S`<p>No carrier: a band is set around the reference, and the switch toggles whenever the feedback signal (usually the output voltage of a DC-DC converter) reaches the upper or lower limit. <b>Advantages:</b> very fast dynamic response, naturally limits the ripple, extremely simple and inherently stable. <b>Disadvantages:</b> the switching frequency varies with load and input voltage, it is sensitive to noise and needs accurate sensing. Inverters use the same method with the output current as feedback.</p>` },
        { type: 'quiz', question: 'What happens to the switching frequency of a hysteresis-controlled buck converter when the load current increases?', choices: ['It stays fixed: the carrier sets it', 'It changes: the output reaches the band limits at a different rate', 'It drops to zero', 'It always doubles'], answer: 1,
          explain: S`There is no carrier. The output voltage moves through the band faster or slower depending on load and input voltage, so the switching frequency varies.` },
      ],
      lecture: [
        { say: 'In the buck converter lab you set the duty cycle on a function generator. In a real converter a modulator makes the P W M signal itself, from a single number, the duty cycle D. Here is the circuit.',
          show: 1 },
        { say: 'Two signals go into a comparator: the duty cycle D and a sawtooth carrier c of t. While the duty cycle D is greater than or equal to the carrier c of t, its output is high and the buck switch is on.',
          write: S`D \;\ge\; c(t) \;\Rightarrow\; \text{ON}` },
        { say: 'Watch it work. The carrier c of t rises from 0 to 1 every period and drops back. The duty cycle D is the flat line at one quarter, and the switching signal S is drawn underneath.', clear: true, show: 2 },
        { say: 'Raise the duty cycle D to 0.4. While the duty cycle D is above the carrier, the switching signal S is high; where the carrier crosses it, the switch turns off. Each pulse is now 40 percent of the period.', set: { D: 0.4 } },
        { say: 'Raise it to 0.8: the crossing comes later, the pulses get wider. The frequency never changes, one pulse per carrier period. That is fixed-frequency, carrier-based P W M.', set: { D: 0.8 } },
        { say: 'The rule: the switching signal S is 1 while the duty cycle D is greater than or equal to the carrier c of t, and 0 while it is smaller.', clear: true,
          show: { type: 'board', title: 'Carrier-based PWM', tex: S`S = \begin{cases}1, & D \ge c(t)\\ 0, & D < c(t)\end{cases}` } },
        { say: 'In a real chip the carrier rises to a carrier peak V c, and the reference is a control voltage v ref. The switch turns off at the instant t 1, where the rising carrier, V c times t 1 over the period T, reaches the reference v ref.', clear: true, show: 4, step: 0 },
        { say: 'Multiply both sides by the period T, to clear the fraction.', step: 1,
          moves: { 'T-1': 'The period T leaves the denominator on the left and appears on the right, multiplying the reference v ref.' } },
        { say: 'Divide both sides by the carrier peak V c.', step: 2,
          moves: { 'Vc-1': 'The carrier peak V c leaves the left side and goes under the right side.' } },
        { say: 'Divide both sides by the period T, to make the fraction t 1 over T.', step: 3,
          moves: { 'T-1': 'The period T leaves the right side and goes under the turn-off instant t 1 on the left.' } },
        { say: 'The turn-off instant t 1 over the period T is the duty cycle D. So the duty cycle D is equal to the reference v ref divided by the carrier peak V c.', step: 4,
          moves: { 'D-1': 'The fraction t 1 over T is replaced by the duty cycle D.' } },
        { say: 'With numbers: the carrier peak V c is 5 volts, the reference v ref is 2 volts, and the switching frequency f s is 50 kilohertz. Put both voltages into the formula.', clear: true, show: 5, step: 0,
          moves: { 'vr-1': 'The reference, 2 volts, goes on top.', 'Vc-1': 'The carrier peak, 5 volts, goes underneath.' } },
        { say: '2 volts over 5 volts is 0.4: the volts cancel, so the duty cycle D is 0.4.', step: 1 },
        { say: 'Now the period T is 1 over the switching frequency f s, 1 over 50 000 hertz.', step: 2 },
        { say: '1 over 50 000 is 20 microseconds.', step: 3 },
        { say: 'The turn-off instant t 1 is the duty cycle D times the period T.', step: 4,
          moves: { 'D-1': 'The duty cycle, 0.4, takes the place of D.', 'T-1': 'The period, 20 microseconds, takes the place of T.' } },
        { say: '0.4 times 20 microseconds is 8 microseconds: on for 8, off for 12.', step: 5 },
        { say: 'Check: at 8 microseconds the carrier c is 5 volts times 8 over 20, which is 2 volts, exactly the reference v ref.', step: 6 },
        { say: 'Your turn: a carrier peak V c of 10 volts and a reference v ref of 6.5 volts.', clear: true, show: 6 },
        { say: 'Well done: the duty cycle D is simply the reference v ref as a fraction of the carrier peak V c.' },
        { say: 'A second way needs no carrier at all: hysteresis control. The output voltage v out is kept inside a band around the reference, here 4.9 to 5.1 volts. At the lower limit the switch turns on and the output rises; at the upper limit it turns off and the output falls.', clear: true, show: 7 },
        { say: 'Now load the converter harder. The output voltage v out moves through the band faster, reaches the limits sooner, and the switching frequency f goes up. The frequency is not fixed: it follows the load and the input voltage.', set: { f: 8 } },
        { say: 'Hysteresis control responds very fast, limits the ripple by itself, and is simple and stable. But its switching frequency varies, and it is sensitive to noise on the measurement. Inverters use the same idea on their output current.', clear: true,
          show: { type: 'board', title: 'Two kinds of PWM', tex: S`\text{carrier: } f_s \text{ fixed}\qquad \text{hysteresis: } f_s \text{ varies}` } },
        { say: 'A quick check.', show: 9 },
        { say: 'Right: with hysteresis control the switching frequency changes with the load.' },
        { say: 'To sum up: with a carrier rising to the carrier peak V c, the duty cycle D is the reference v ref divided by V c, and the switch turns off at t 1, equal to the duty cycle D times the period T.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`D = \frac{v_{ref}}{V_c},\qquad t_1 = D\,T` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'spwm-half-bridge',
      title: S`Sinusoidal PWM: the half-bridge, $m_a$ and $m_f$`,
      blocks: [
        { type: 'text', html: S`<p><b>Sinusoidal PWM (SPWM)</b> compares a sinusoidal reference $v^*(t)$ (the modulating or control signal, at the wanted output frequency) with a high-frequency triangle carrier $v_c(t)$: $S_w = 1$ while $v^*(t) \ge v_c(t)$, else $0$. A three-phase inverter uses three references $120^\circ$ apart.</p>` },
        SPWM_PLOT,
        { type: 'figure', svg: HB_SVG, caption: S`Two-level half-bridge inverter. The capacitor midpoint $n$ is the reference of the output $v_o$.` },
        { type: 'table', head: ['State', S`$S_1$`, S`$S_2$`, S`$v_o$`], rows: [['1', '1', '0', S`$+V_{DC}/2$`], ['2', '0', '1', S`$-V_{DC}/2$`]] },
        HB_OUT_PLOT,
        { type: 'callout', kind: 'def', title: 'Amplitude and frequency modulation indices', html: S`<p>Amplitude modulation index $m_a = \dfrac{V_{ref}}{V_c}$ (reference peak over carrier peak). Frequency modulation ratio $m_f = \dfrac{f_c}{f}$ (carrier frequency over reference frequency).</p><p>Half-bridge: fundamental amplitude $V_1 = m_a\,\dfrac{V_{DC}}{2}$ for $0 \le m_a \le 1$ (linear). For $m_a > 1$ the output still grows, but not linearly: <b>over-modulation</b>.</p>` },
        { type: 'derive', symbolic: true, title: S`Solve the half-bridge for $m_a$`, colors: HBC, steps: [
          { kind: 'start', label: 'Fundamental of the half-bridge output', from: S`V_1 = m_a\,\frac{V_{DC}}{2}`, to: S`\T{Vf-1}{V_1} = \T{ma-1}{m_a}\,\frac{\T{Vd-1}{V_{DC}}}{\T{two-1}{2}}`,
            why: S`Each output pulse is $\pm V_{DC}/2$; with the triangle carrier, the local average follows $m_a\sin\omega t$ times $V_{DC}/2$.` },
          { kind: 'both', label: S`Both sides $\times 2$`, to: S`\T{two-1}{2}\,\T{Vf-1}{V_1} = \T{ma-1}{m_a}\,\T{Vd-1}{V_{DC}}`, arrows: { 'two-1': '× 2 on both sides' },
            why: S`$\frac{V_{DC}}{2}\cdot 2 = V_{DC}$ on the right; the left gets the factor 2.` },
          { kind: 'both', label: S`Both sides $\div V_{DC}$`, to: S`\frac{\T{two-1}{2}\,\T{Vf-1}{V_1}}{\T{Vd-1}{V_{DC}}} = \T{ma-1}{m_a}`, arrows: { 'Vd-1': '÷ V_DC on both sides' },
            why: S`$\frac{V_{DC}}{V_{DC}} = 1$ on the right, leaving $m_a$ alone.` },
          { kind: 'result', label: 'Swap the sides', to: S`\T{ma-1}{m_a} = \frac{\T{two-1}{2}\,\T{Vf-1}{V_1}}{\T{Vd-1}{V_{DC}}}`, arrows: { 'ma-1': 'swap sides' },
            why: S`If $a = b$ then $b = a$. Valid while $m_a \le 1$, i.e. $V_1 \le V_{DC}/2$.` },
        ] },
        { type: 'derive', title: S`With numbers: $V_{DC} = 400$ V, $V_1 = 150$ V, $f_c = 2.5$ kHz, $f = 50$ Hz`, given: S`\T{Vd-0}{V_{DC}} = 400\text{ V},\quad \T{Vf-0}{V_1} = 150\text{ V},\quad \T{fc-0}{f_c} = 2.5\text{ kHz},\quad \T{f-0}{f} = 50\text{ Hz}`, colors: HBC, steps: [
          { kind: 'sub', label: S`Put $V_1$ and $V_{DC}$ in`, from: S`m_a = \frac{2\,\T{Vf-x}{V_1}}{\T{Vd-x}{V_{DC}}}\qquad V_1 = \T{Vf-1}{150},\ V_{DC} = \T{Vd-1}{400}`, to: S`m_a = \frac{2\cdot\T{Vf-1}{150}}{\T{Vd-1}{400}}`, arrows: { 'Vf-1': 'V_1', 'Vd-1': 'V_DC' },
            why: 'Volts over volts: the index has no unit.' },
          { kind: 'calc', label: S`$2\cdot 150$`, to: S`m_a = \frac{300}{400}`, why: S`$2\cdot 150 = 300$.` },
          { kind: 'calc', label: S`$300 \div 400$`, to: S`\T{ma-1}{m_a} = 0.75`, why: S`Below 1: linear modulation.` },
          { kind: 'sub', label: S`Frequency ratio $m_f = f_c/f$`, from: S`m_f = \frac{\T{fc-x}{f_c}}{\T{f-x}{f}}\qquad f_c = \T{fc-1}{2500},\ f = \T{f-1}{50}`, to: S`m_f = \frac{\T{fc-1}{2500}}{\T{f-1}{50}}`, arrows: { 'fc-1': 'f_c', 'f-1': 'f' },
            why: S`$2.5$ kHz $= 2500$ Hz; hertz over hertz.` },
          { kind: 'calc', label: S`$2500 \div 50$`, to: S`m_f = 50`, why: S`Fifty carrier periods in each $20$ ms period of the sine.` },
          { kind: 'check', label: S`Back into $V_1 = m_a V_{DC}/2$`, from: S`V_1 = m_a\,\frac{V_{DC}}{2}`, to: S`V_1 = 0.75\cdot\frac{400}{2} = 0.75\cdot 200 = 150\text{ V}\ \checkmark`, why: 'The wanted fundamental comes back.' },
        ] },
        { type: 'guided', title: 'Your turn: a half-bridge from 600 V', problem: S`A half-bridge inverter has $V_{DC} = 600$ V and should give a fundamental amplitude $V_1 = 240$ V. The triangle carrier has a peak of $V_c = 5$ V and runs at $f_c = 3$ kHz; the reference frequency is $f = 50$ Hz.`, steps: [
          { prompt: S`$m_a = 2V_1/V_{DC}$.`, ask: { kind: 'numeric', answer: '0.8', tol: 0.01, label: 'm_a =' }, hint: S`$2\cdot 240 = 480$, over $600$.`, reveal: S`$m_a = 480/600 = 0.8$.` },
          { prompt: S`Reference peak $V_{ref} = m_a V_c$, in V.`, ask: { kind: 'numeric', answer: '4', tol: 0.01, label: 'V_ref =' }, hint: S`$m_a = V_{ref}/V_c$, so $V_{ref} = m_a\cdot V_c$.`, reveal: S`$V_{ref} = 0.8\cdot 5 = 4$ V.` },
          { prompt: S`$m_f = f_c/f$.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'm_f =' }, hint: S`$3000/50$.`, reveal: S`$m_f = 60$.` },
          { prompt: 'Check:', show: S`$V_1 = m_a\,V_{DC}/2 = 0.8\cdot 300 = 240$ V ✓`, why: 'Back into the half-bridge formula.' },
        ], finale: S`$m_a$ from the wanted amplitude, $V_{ref}$ from the carrier peak, $m_f$ from the two frequencies.` },
        { type: 'quiz', question: S`A half-bridge runs with $m_a = 1.2$. What happens?`, choices: [S`Over-modulation: $V_1$ still rises, but no longer in proportion to $m_a$`, S`$V_1 = 1.2\,V_{DC}/2$ exactly`, 'The output becomes zero', S`The switching frequency becomes $1.2\,f_c$`], answer: 0,
          explain: S`For $m_a > 1$ the reference stays above the carrier near its peaks and pulses go missing, so $V_1$ grows less than linearly (towards a square wave).` },
      ],
      lecture: [
        { say: 'An inverter must make a sine wave from a D C voltage, with switches that can only be on or off. The trick: compare a sine reference v star with a fast triangle carrier v c. That is sinusoidal P W M.',
          show: 1 },
        { say: 'Where the reference v star is above the carrier v c, the switching signal S 1 is 1. Near the positive peak of the sine the pulses are wide; near the negative peak they are narrow.', set: { ma: 0.95 } },
        { say: 'Shrink the reference: the pulse widths now vary less around one half, so the sine you get out will be smaller.', set: { ma: 0.4 } },
        { say: 'Speed up the carrier: more pulses in every sine period. The carrier frequency divided by the reference frequency is the frequency modulation ratio m f.', set: { mf: 21 } },
        { say: 'The rule is the same as for D C to D C: the switching signal S w is 1 while the reference v star is greater than or equal to the carrier v c, and 0 otherwise. A three-phase inverter uses three references, 120 degrees apart.', clear: true,
          show: { type: 'board', title: 'Sinusoidal PWM', tex: S`S_w = \begin{cases}1, & v^*(t) \ge v_c(t)\\ 0, & v^*(t) < v_c(t)\end{cases}` } },
        { say: 'Now the half-bridge inverter. Two capacitors split the D C voltage V D C into two halves. The output v o is taken between the midpoint a of switches S 1 and S 2, and the capacitor midpoint n.', clear: true, show: 2 },
        { say: 'Two states. S 1 on and S 2 off puts plus V D C over 2 on the output. S 2 on and S 1 off puts minus V D C over 2. The two switches of one leg are never on together: that would short the D C source.', show: 3 },
        { say: 'Here is the output v o, jumping between plus and minus half of the D C voltage V D C. The dashed sine is its fundamental component.', clear: true, show: 4 },
        { say: 'Lower the amplitude modulation index m a: the fundamental shrinks in proportion.', set: { ma: 0.4 } },
        { say: 'Push the amplitude modulation index m a above 1, and the reference no longer crosses the carrier near its peaks: pulses go missing. The output still grows, but no longer in proportion. That is over-modulation.', set: { ma: 1.3 } },
        { say: 'Two indices describe sinusoidal P W M. The amplitude modulation index m a is the reference peak V ref divided by the carrier peak V c. The frequency modulation ratio m f is the carrier frequency f c divided by the reference frequency f.', clear: true,
          show: { type: 'board', title: 'Two indices', tex: S`m_a = \frac{V_{ref}}{V_c},\qquad m_f = \frac{f_c}{f}` } },
        { say: 'For the half-bridge, the fundamental amplitude V 1 is equal to the amplitude modulation index m a times half the D C voltage V D C, as long as m a stays between 0 and 1.',
          write: S`V_1 = m_a\,\frac{V_{DC}}{2},\qquad 0 \le m_a \le 1` },
        { say: 'Usually you know the voltage you want, so solve for the amplitude modulation index m a. Start from: the fundamental amplitude V 1 is equal to m a times the D C voltage V D C over 2.', clear: true, show: 6, step: 0 },
        { say: 'Multiply both sides by 2.', step: 1,
          moves: { 'two-1': 'The 2 under the D C voltage V D C leaves the right side and multiplies the fundamental amplitude V 1 on the left.' } },
        { say: 'Divide both sides by the D C voltage V D C.', step: 2,
          moves: { 'Vd-1': 'The D C voltage V D C leaves the right side and goes under 2 times V 1 on the left.' } },
        { say: 'Swap the two sides: the amplitude modulation index m a is equal to 2 times the fundamental amplitude V 1, divided by the D C voltage V D C.', step: 3,
          moves: { 'ma-1': 'The amplitude modulation index m a moves over to the left side.' } },
        { say: 'With numbers: a D C voltage V D C of 400 volts and a wanted fundamental amplitude V 1 of 150 volts. Substitute.', clear: true, show: 7, step: 0,
          moves: { 'Vf-1': 'The fundamental amplitude, 150 volts, goes on top, next to the 2.', 'Vd-1': 'The D C voltage, 400 volts, goes underneath.' } },
        { say: '2 times 150 is 300.', step: 1 },
        { say: '300 over 400 is 0.75: the amplitude modulation index m a is 0.75, below 1, so the modulation is linear.', step: 2 },
        { say: 'The carrier runs at a carrier frequency f c of 2.5 kilohertz, the reference at a frequency f of 50 hertz. Substitute them into the frequency modulation ratio m f.', step: 3,
          moves: { 'fc-1': 'The carrier frequency, 2500 hertz, goes on top.', 'f-1': 'The reference frequency, 50 hertz, goes underneath.' } },
        { say: '2500 over 50 is 50: fifty carrier periods in every sine period.', step: 4 },
        { say: 'Check: 0.75 times 400 over 2 is 0.75 times 200, which is 150 volts, the fundamental amplitude V 1 we wanted.', step: 5 },
        { say: 'Your turn: a half-bridge on 600 volts. Same recipe, new numbers.', clear: true, show: 8 },
        { say: 'Well done. The reference peak is just the amplitude modulation index m a times the carrier peak V c.' },
        { say: 'A question about over-modulation.', show: 9 },
        { say: 'Right: above an amplitude modulation index m a of 1, pulses go missing and the output is no longer proportional.' },
        { say: 'To sum up: the amplitude modulation index m a is the reference peak over the carrier peak, the frequency modulation ratio m f is the carrier frequency over the reference frequency, and the half-bridge gives a fundamental amplitude V 1 of m a times half the D C voltage V D C.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`m_a = \frac{V_{ref}}{V_c} = \frac{2V_1}{V_{DC}},\qquad m_f = \frac{f_c}{f}` } },
      ],
    },
    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'bipolar-full-bridge',
      title: 'Bipolar SPWM in the full bridge (Exercise 6, problem 1)',
      blocks: [
        { type: 'text', html: S`<p>In <b>bipolar SPWM</b> the full bridge is modulated exactly like the half-bridge, with one reference and one carrier. The switches work in diagonal pairs, so the output $v_{AB}$ jumps between two values, $+V_{DC}$ and $-V_{DC}$: twice the half-bridge swing.</p>` },
        { type: 'figure', svg: FB_SVG, caption: S`Full-bridge inverter (Exercise 6, figure 1). Leg A: $S_1$ above $S_3$; leg B: $S_2$ above $S_4$.` },
        { type: 'table', head: ['State', S`$S_1, S_4$`, S`$S_2, S_3$`, S`$v_{AB}$`], rows: [['1', '1', '0', S`$+V_{DC}$`], ['2', '0', '1', S`$-V_{DC}$`]] },
        BIP1_PLOT,
        BIP2_PLOT,
        { type: 'callout', kind: 'def', title: 'Bipolar full bridge', html: S`<p>$v_o = v_{AB}$ has the fundamental amplitude $V_1 = m_a\,V_{DC}$ ($0 \le m_a \le 1$), so $m_a = V_1/V_{DC}$. Within one carrier period $T_c = 1/f_c$ the pair $S_1, S_4$ is on for the fraction $d = \frac{1 + v^*}{2}$ (carrier between $-1$ and $1$), and the local average is $v^*\,V_{DC}$.</p>` },
        { type: 'derive', symbolic: true, title: S`Why $V_1 = m_a V_{DC}$: one carrier period at a time`, colors: BIP, steps: [
          { kind: 'start', label: S`Fraction of $T_c$ with $v^* \ge v_c$`, from: S`d = \frac{v^* - (-1)}{1 - (-1)}`, to: S`d = \frac{v^* + 1}{1 + 1}`,
            why: S`In one short carrier period the reference is nearly constant. The triangle sweeps evenly between $-1$ and $1$, so it is below $v^*$ for the share $\frac{v^* - (-1)}{1 - (-1)}$ of the time. Minus minus 1 is plus 1.` },
          { kind: 'calc', label: S`$1 + 1 = 2$`, to: S`\T{d-1}{d} = \frac{\T{vs-1}{v^*} + 1}{2}`, why: S`The on-fraction of $S_1, S_4$. Example: $v^* = 0$ gives $d = \frac12$.` },
          { kind: 'expand', label: S`Average over $T_c$: multiply $(1 - d)$ by $-V_{DC}$`, from: S`v_{av} = d\,V_{DC} + \T{om-1}{(1 - d)}\,(-V_{DC})`, to: S`v_{av} = d\,V_{DC} \T{om-1}{- V_{DC}} \T{om-2}{+ d\,V_{DC}}`, map: { 'om-1': ['om-1', 'om-2'] }, arrows: { 'om-1': '× (−V_DC)' },
            why: S`$v_{AB} = +V_{DC}$ for the fraction $d$ and $-V_{DC}$ for the rest, $1 - d$. Then $1\cdot(-V_{DC}) = -V_{DC}$ and $-d\cdot(-V_{DC}) = +d\,V_{DC}$.` },
          { kind: 'calc', label: S`$d\,V_{DC} + d\,V_{DC} = 2d\,V_{DC}$`, to: S`v_{av} = 2d\,V_{DC} - V_{DC}`, why: 'Collect the two equal terms.' },
          { kind: 'calc', label: S`Write $V_{DC}$ as $1\cdot V_{DC}$`, to: S`v_{av} = 2d\,\T{Vd-1}{V_{DC}} - 1\cdot\T{Vd-2}{V_{DC}}`, why: S`Multiplying by 1 changes nothing; now both terms visibly contain the factor $V_{DC}$.` },
          { kind: 'factor', label: S`Take $V_{DC}$ out`, to: S`v_{av} = (2\,\T{d-1}{d} - 1)\,\T{Vd-1}{V_{DC}}`, why: S`$2d\,V_{DC} - 1\cdot V_{DC} = (2d - 1)\,V_{DC}$.` },
          { kind: 'sub', label: S`Put in $d = \frac{v^* + 1}{2}$`, from: S`v_{av} = (2\,\T{d-1}{d} - 1)\,V_{DC}\qquad d = \T{d-2}{\frac{v^* + 1}{2}}`, to: S`v_{av} = \left(2\cdot\T{d-2}{\frac{v^* + 1}{2}} - 1\right)V_{DC}`, arrows: { 'd-2': 'd' },
            why: 'The on-fraction from the first two steps.' },
          { kind: 'cancel', label: S`$2\cdot\frac{\cdots}{2}$: the 2s cancel`, to: S`v_{av} = (v^* + 1 - 1)\,V_{DC}`, why: S`$2\cdot\frac{x}{2} = x$.` },
          { kind: 'calc', label: S`$+1 - 1 = 0$`, to: S`v_{av} = \T{vs-1}{v^*}\,\T{Vd-1}{V_{DC}}`, why: S`The local average follows the reference: a sine reference gives a sine average.` },
          { kind: 'sub', label: S`At the peak: $v^* = m_a$, $v_{av} = V_1$`, from: S`v_{av} = \T{vs-1}{v^*}\,\T{Vd-1}{V_{DC}}`, to: S`\T{Vf-1}{V_1} = \T{ma-1}{m_a}\,\T{Vd-1}{V_{DC}}`, map: { 'vs-1': 'ma-1' }, arrows: { 'vs-1': 'v* = m_a' },
            why: S`With the carrier peak 1, the reference peaks at $m_a$; the average there is the fundamental amplitude.` },
          { kind: 'both', label: S`Both sides $\div V_{DC}$`, to: S`\frac{\T{Vf-1}{V_1}}{\T{Vd-1}{V_{DC}}} = \T{ma-1}{m_a}`, arrows: { 'Vd-1': '÷ V_DC' }, why: S`$\frac{V_{DC}}{V_{DC}} = 1$ on the right.` },
          { kind: 'result', label: 'Swap the sides', to: S`\T{ma-1}{m_a} = \frac{\T{Vf-1}{V_1}}{\T{Vd-1}{V_{DC}}}`, arrows: { 'ma-1': 'swap sides' }, why: S`Twice the half-bridge result for the same $m_a$: the full bridge swings $\pm V_{DC}$.` },
        ] },
        { type: 'derive', title: S`Exercise 6.1: $V_{DC} = 400$ V, $V_1 = 230\sqrt2$ V, $f_c = 10$ kHz, $f = 50$ Hz`, given: S`\T{Vd-0}{V_{DC}} = 400\text{ V},\quad \T{Vf-0}{V_1} = 230\sqrt2\text{ V},\quad \T{fc-0}{f_c} = 10\text{ kHz},\quad \T{f-0}{f} = 50\text{ Hz}`, colors: BIP, steps: [
          { kind: 'sub', label: S`(a) $m_a = V_1/V_{DC}$`, from: S`m_a = \frac{\T{Vf-x}{V_1}}{\T{Vd-x}{V_{DC}}}\qquad V_1 = \T{Vf-1}{230\sqrt2},\ V_{DC} = \T{Vd-1}{400}`, to: S`m_a = \frac{\T{Vf-1}{230\sqrt2}}{\T{Vd-1}{400}}`, arrows: { 'Vf-1': 'V_1', 'Vd-1': 'V_DC' },
            why: S`$230\sqrt2$ V is the peak of a 230 V rms sine.` },
          { kind: 'calc', label: S`$230\sqrt2 = 325.27$`, to: S`m_a = \frac{325.27}{400}`, why: S`$\sqrt2 = 1.4142$, $230\cdot 1.4142 = 325.27$.` },
          { kind: 'calc', label: S`$325.27 \div 400$`, to: S`\T{ma-1}{m_a} = 0.8132`, why: 'Below 1: linear modulation. This is the answer to (a).' },
          { kind: 'sub', label: S`$m_f = f_c/f$`, from: S`m_f = \frac{\T{fc-x}{f_c}}{\T{f-x}{f}}\qquad f_c = \T{fc-1}{10\,000},\ f = \T{f-1}{50}`, to: S`m_f = \frac{\T{fc-1}{10\,000}}{\T{f-1}{50}}`, arrows: { 'fc-1': 'f_c', 'f-1': 'f' }, why: S`Both in hertz.` },
          { kind: 'calc', label: S`$10\,000 \div 50$`, to: S`m_f = 200`, why: S`200 carrier periods in each $20$ ms period: far too many to draw, so a sketch shows about a dozen.` },
          { kind: 'sub', label: S`On-fraction at the peak, $v^* = m_a$`, from: S`d = \frac{\T{vs-x}{v^*} + 1}{2}\qquad v^* = \T{vs-1}{0.8132}`, to: S`d = \frac{\T{vs-1}{0.8132} + 1}{2}`, arrows: { 'vs-1': 'v* = m_a' }, why: 'At the top of the sine the reference equals the modulation index.' },
          { kind: 'calc', label: S`$0.8132 + 1$`, to: S`d = \frac{1.8132}{2}`, why: 'Add first.' },
          { kind: 'calc', label: S`$1.8132 \div 2$`, to: S`\T{d-1}{d} = 0.9066`, why: S`At the peak, $S_1, S_4$ are on for 90.66 % of the carrier period.` },
          { kind: 'calc', label: S`Carrier period $T_c = 1/f_c$`, from: S`T_c = \frac{1}{f_c}`, to: S`\T{Tc-1}{T_c} = \frac{1}{10\,000\text{ Hz}} = 100\ \mu\text{s}`, why: S`$1/10\,000 = 0.0001$ s.` },
          { kind: 'sub', label: S`On-time $t_{on} = d\,T_c$`, from: S`t_{on} = \T{d-x}{d}\,\T{Tc-x}{T_c}\qquad d = \T{d-1}{0.9066},\ T_c = \T{Tc-1}{100\ \mu\text{s}}`, to: S`t_{on} = \T{d-1}{0.9066}\cdot\T{Tc-1}{100\ \mu\text{s}}`, arrows: { 'd-1': 'd', 'Tc-1': 'T_c' }, why: S`The on-fraction times the length of the carrier period.` },
          { kind: 'calc', label: S`$0.9066\cdot 100$`, to: S`t_{on} = 90.66\ \mu\text{s}`, why: S`$S_2, S_3$ are on for the remaining $100 - 90.66 = 9.34\ \mu$s.` },
          { kind: 'check', label: S`Local average at the peak`, from: S`v_{av} = (2d - 1)\,V_{DC}`, to: S`v_{av} = (2\cdot 0.9066 - 1)\cdot 400 = 0.8132\cdot 400 = 325.3\text{ V} = 230\sqrt2\ \checkmark`, why: 'The pulses average to exactly the target peak.' },
        ] },
        { type: 'guided', title: 'Your turn: the Exercise 6.1 type with new numbers', problem: S`A full-bridge inverter with bipolar SPWM has $V_{DC} = 350$ V. The target fundamental amplitude is $V_1 = 280$ V. The triangle carrier runs at $f_c = 6$ kHz, the sinusoidal reference at $f = 50$ Hz.`, steps: [
          { prompt: S`$m_a = V_1/V_{DC}$.`, ask: { kind: 'numeric', answer: '0.8', tol: 0.01, label: 'm_a =' }, hint: S`$280/350$.`, reveal: S`$m_a = 0.8$.` },
          { prompt: S`$m_f = f_c/f$.`, ask: { kind: 'numeric', answer: '120', tol: 0.01, label: 'm_f =' }, hint: S`$6000/50$.`, reveal: S`$m_f = 120$.` },
          { prompt: S`On-fraction of $S_1, S_4$ at the reference peak, $d = (1 + m_a)/2$.`, ask: { kind: 'numeric', answer: '0.9', tol: 0.01, label: 'd =' }, hint: S`$(1 + 0.8)/2$.`, reveal: S`$d = 1.8/2 = 0.9$.` },
          { prompt: S`On-time of $S_1, S_4$ in that carrier period, in $\mu$s ($T_c = 1/f_c$).`, ask: { kind: 'numeric', answer: '150', tol: 0.01, label: 't_on =' }, hint: S`$T_c = 1/6000$ s $= 166.7\ \mu$s; multiply by $0.9$.`, reveal: S`$t_{on} = 0.9\cdot 166.7 = 150\ \mu$s; $S_2, S_3$ get $16.7\ \mu$s.` },
          { prompt: S`Which values does $v_{AB}$ take?`, ask: { kind: 'choice', choices: [S`$+350$ V and $-350$ V`, S`$+350$ V, $0$ and $-350$ V`, S`$+175$ V and $-175$ V`, S`$0$ and $+350$ V`], answer: 0 }, hint: 'Bipolar: one diagonal pair or the other is always on.', reveal: S`Two levels, $\pm V_{DC} = \pm 350$ V.` },
        ], finale: S`Check: $v_{av} = (2\cdot 0.9 - 1)\cdot 350 = 280$ V $= V_1$ ✓.` },
        { type: 'quiz', question: S`With bipolar SPWM in a full bridge, what is the output $v_{AB}$ while $S_2$ and $S_3$ are on?`, choices: [S`$+V_{DC}$`, S`$0$`, S`$-V_{DC}$`, S`$-V_{DC}/2$`], answer: 2,
          explain: S`$S_3$ ties A to the negative rail and $S_2$ ties B to the positive rail: $v_{AB} = v_A - v_B = -V_{DC}$.` },
      ],
      lecture: [
        { say: 'Exercise 6, problem 1: a full-bridge inverter with bipolar switching, a D C voltage V D C of 400 volts, and a target fundamental amplitude of 230 root 2 volts. Here is the circuit.',
          show: 1 },
        { say: 'Four switches. S 1 and S 3 form leg A, S 2 and S 4 form leg B. The load sits between the two leg midpoints, so the output v A B is the leg voltage v A minus the leg voltage v B.',
          write: S`v_{AB} = v_A - v_B` },
        { say: 'Bipolar switching works the switches in diagonal pairs. S 1 with S 4 puts plus V D C on the load; S 2 with S 3 puts minus V D C. Only two levels.', show: 2 },
        { say: 'The modulation is exactly as in the half-bridge: one sine reference v star, one triangle carrier v c. Where the reference wins, S 1 and S 4 are on; the pair S 2 and S 3 does the opposite.', clear: true, show: 3 },
        { say: 'With a faster carrier there are more pulses per period. In the exercise the frequency modulation ratio m f is 200, far too many to draw, so a sketch shows about a dozen.', set: { mf: 15 } },
        { say: 'Here is the output v A B: plus or minus the full D C voltage V D C, twice the half-bridge swing. Its fundamental, dashed, has the amplitude m a times V D C.', show: 4 },
        { say: 'Lower the amplitude modulation index m a and watch the fundamental shrink with it.', set: { ma: 0.4 } },
        { say: 'So for the bipolar full bridge, the fundamental amplitude V 1 is equal to the amplitude modulation index m a times the D C voltage V D C. Let us see why, one carrier period at a time.', clear: true,
          show: { type: 'board', title: 'Bipolar full bridge', tex: S`V_1 = m_a\,V_{DC}` } },
        { say: 'Within one short carrier period the reference v star is almost constant. The triangle sweeps evenly from minus 1 to plus 1, so it is below the reference for the fraction d: v star minus minus 1, over 1 minus minus 1. Minus minus 1 is plus 1.', clear: true, show: 6, step: 0 },
        { say: '1 plus 1 is 2. So the on-fraction d of the pair S 1 and S 4 is the reference v star plus 1, over 2.', step: 1 },
        { say: 'The average v av over that period: plus V D C for the fraction d, and minus V D C for the rest, 1 minus d. Multiply out the second product.', step: 2,
          moves: { 'om-1': 'The bracket 1 minus d meets minus V D C: it becomes minus V D C, plus d times V D C.' } },
        { say: 'd times V D C, plus d times V D C, is 2 d times V D C.', step: 3 },
        { say: 'Write the lone minus V D C as minus 1 times V D C, so both terms show the D C voltage V D C.', step: 4 },
        { say: 'Take the D C voltage V D C out as a common factor: 2 d minus 1, times V D C.', step: 5 },
        { say: 'Substitute the on-fraction d.', step: 6,
          moves: { 'd-2': 'v star plus 1, over 2, slides in where the on-fraction d was.' } },
        { say: '2 times something over 2: the 2s cancel.', step: 7 },
        { say: 'Plus 1 minus 1 is zero. The local average v av is the reference v star times the D C voltage V D C: the output follows the sine.', step: 8 },
        { say: 'At the peak of the sine, the reference v star equals the amplitude modulation index m a, and the average there is the fundamental amplitude V 1.', step: 9,
          moves: { 'vs-1': 'The reference v star becomes the amplitude modulation index m a.' } },
        { say: 'Divide both sides by the D C voltage V D C.', step: 10,
          moves: { 'Vd-1': 'The D C voltage V D C leaves the right side and goes under the fundamental amplitude V 1.' } },
        { say: 'Read it right to left: the amplitude modulation index m a is equal to the fundamental amplitude V 1 divided by the D C voltage V D C.', step: 11,
          moves: { 'ma-1': 'The amplitude modulation index m a moves to the left side.' } },
        { say: 'Now Exercise 6, problem 1 a. Substitute the fundamental amplitude V 1, 230 root 2 volts, and the D C voltage V D C, 400 volts.', clear: true, show: 7, step: 0,
          moves: { 'Vf-1': '230 root 2 goes on top.', 'Vd-1': '400 goes underneath.' } },
        { say: '230 times root 2 is 325.27 volts.', step: 1 },
        { say: 'Divided by 400: the amplitude modulation index m a is 0.8132. That is part a.', step: 2 },
        { say: 'The frequency modulation ratio m f is the carrier frequency f c, 10 kilohertz, divided by the reference frequency f, 50 hertz.', step: 3,
          moves: { 'fc-1': '10 000 hertz goes on top.', 'f-1': '50 hertz goes underneath.' } },
        { say: 'That is 200 carrier periods in every 20 millisecond sine period.', step: 4 },
        { say: 'For the switching sequence in part b: how long is the pair S 1 and S 4 on at the peak? Substitute the reference v star, equal to m a, 0.8132, into the on-fraction d.', step: 5,
          moves: { 'vs-1': '0.8132 takes the place of the reference v star.' } },
        { say: '0.8132 plus 1 is 1.8132.', step: 6 },
        { say: 'Halved: the on-fraction d is 0.9066.', step: 7 },
        { say: 'The carrier period T c is 1 over the carrier frequency f c, 1 over 10 000 hertz, which is 100 microseconds.', step: 8 },
        { say: 'The on-time t on is the on-fraction d times the carrier period T c.', step: 9,
          moves: { 'd-1': 'The on-fraction, 0.9066, takes the place of d.', 'Tc-1': 'The carrier period, 100 microseconds, takes the place of T c.' } },
        { say: '0.9066 times 100 microseconds is 90.66 microseconds for S 1 and S 4; S 2 and S 3 get the remaining 9.34 microseconds.', step: 10 },
        { say: 'Check: the local average, 2 times 0.9066 minus 1, times 400 volts, is 325.3 volts, the target peak.', step: 11 },
        { say: 'For part b you draw exactly these: the carrier between minus 1 and plus 1 with the reference peaking at 0.81, the two complementary switching sequences, and the output v A B jumping between plus and minus 400 volts.', clear: true, show: 3 },
        { say: 'Set the amplitude modulation index m a to the exercise value, 0.81: the widest pulses of S 1 and S 4 sit at the positive peak of the reference.', set: { ma: 0.81 } },
        { say: 'Your turn: the same problem type with new numbers.', clear: true, show: 8 },
        { say: 'Well done. The modulation index, the frequency ratio, the on-fraction at the peak, and two output levels: that is the whole exercise.' },
        { say: 'One more check on the switch pairs.', show: 9 },
        { say: 'Right: S 2 and S 3 put the negative rail on A and the positive rail on B, so the output v A B is minus V D C.' },
        { say: 'To sum up: the bipolar full bridge gives a fundamental amplitude V 1 of m a times V D C. At the reference peak, the pair S 1 and S 4 is on for the fraction d, 1 plus m a over 2, of each carrier period T c.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`m_a = \frac{V_1}{V_{DC}},\qquad m_f = \frac{f_c}{f},\qquad d = \frac{1 + v^*}{2}` } },
      ],
    },
    // ───────────────────────────── Lesson 5 ─────────────────────────────
    {
      id: 'unipolar-multilevel',
      title: 'Unipolar SPWM and multicarrier PWM for multilevel inverters',
      blocks: [
        { type: 'text', html: S`<p><b>Unipolar SPWM</b> uses two sinusoidal references: leg A uses $v^*_A = m_a\sin\omega t$, leg B the same sine shifted by $180^\circ$. Each leg is compared with the carrier separately, and $v_{AB} = v_A - v_B$ switches between $+V_{DC}$, $0$ and $-V_{DC}$.</p>` },
        UNI_PLOT,
        { type: 'table', head: ['State', S`$S_1$`, S`$S_2$`, S`$S_3$`, S`$S_4$`, S`$v_{AB}$`], rows: [['1', '1', '0', '0', '1', S`$+V_{DC}$`], ['2', '1', '1', '0', '0', S`$0$`], ['3', '0', '0', '1', '1', S`$0$`], ['4', '0', '1', '1', '0', S`$-V_{DC}$`]] },
        { type: 'table', head: ['', 'Bipolar SPWM', 'Unipolar SPWM'], rows: [['References', 'one', S`two, $180^\circ$ apart`], ['Output levels', S`$+V_{DC}$, $-V_{DC}$`, S`$+V_{DC}$, $0$, $-V_{DC}$`], ['First harmonics near', S`$m_f$`, S`$2m_f$ (effective switching frequency doubles)`], ['THD, switching loss', 'higher', 'much lower THD, reduced loss'], ['Implementation', 'simple', 'more complex switching']] },
        { type: 'derive', title: S`Where the first harmonics sit: $f_c = 4$ kHz, $f = 50$ Hz`, given: S`\T{fc-0}{f_c} = 4\text{ kHz},\quad \T{f-0}{f} = 50\text{ Hz}`, colors: UNI, steps: [
          { kind: 'sub', label: S`$m_f = f_c/f$`, from: S`m_f = \frac{\T{fc-x}{f_c}}{\T{f-x}{f}}\qquad f_c = \T{fc-1}{4000},\ f = \T{f-1}{50}`, to: S`m_f = \frac{\T{fc-1}{4000}}{\T{f-1}{50}}`, arrows: { 'fc-1': 'f_c', 'f-1': 'f' }, why: 'Both in hertz.' },
          { kind: 'calc', label: S`$4000 \div 50$`, to: S`\T{mf-1}{m_f} = 80`, why: S`80 carrier periods per sine period.` },
          { kind: 'sub', label: S`Bipolar: first harmonics at $m_f\,f$`, from: S`f_{h} = \T{mf-x}{m_f}\,\T{f-x}{f}\qquad m_f = \T{mf-1}{80},\ f = \T{f-1}{50}`, to: S`f_{h} = \T{mf-1}{80}\cdot\T{f-1}{50}`, arrows: { 'mf-1': 'm_f', 'f-1': 'f' }, why: S`In the bipolar spectrum the first cluster sits around harmonic order $k = m_f$.` },
          { kind: 'calc', label: S`$80\cdot 50$`, to: S`f_{h} = 4000\text{ Hz}`, why: 'Around the carrier frequency itself.' },
          { kind: 'sub', label: S`Unipolar: first harmonics at $2m_f\,f$`, from: S`f_{h} = 2\,\T{mf-x}{m_f}\,\T{f-x}{f}\qquad m_f = \T{mf-1}{80},\ f = \T{f-1}{50}`, to: S`f_{h} = 2\cdot\T{mf-1}{80}\cdot\T{f-1}{50}`, arrows: { 'mf-1': 'm_f', 'f-1': 'f' }, why: S`With unipolar PWM the first cluster sits around $k = 2m_f$.` },
          { kind: 'calc', label: S`$2\cdot 80\cdot 50$`, to: S`f_{h} = 8000\text{ Hz}`, why: S`Twice as far from the 50 Hz fundamental, although each leg still switches at $4$ kHz: a smaller filter is enough.` },
        ] },
        ML_PLOT,
        { type: 'callout', kind: 'def', title: 'Multicarrier PWM for multilevel inverters', html: S`<p>An $N$-level inverter needs $N - 1$ carriers. <b>Level-shifted (LS-PWM):</b> carriers stacked vertically in equal bands; lower line-to-line THD; preferred in NPC inverters. Phase disposition (PD): all in phase; phase opposition disposition (POD): those below zero shifted $180^\circ$; alternative phase opposition disposition (APOD): each neighbour shifted $180^\circ$. <b>Phase-shifted (PS-PWM):</b> full-height carriers, each shifted by $360^\circ/(N - 1)$; equal power sharing and voltage balancing; preferred in CHB and MMC.</p>` },
        { type: 'derive', title: S`Carriers for a five-level inverter, $N = 5$`, given: S`\T{N-0}{N} = 5`, colors: UNI, steps: [
          { kind: 'sub', label: S`Number of carriers $N - 1$`, from: S`n_c = \T{N-x}{N} - 1\qquad N = \T{N-1}{5}`, to: S`n_c = \T{N-1}{5} - 1`, arrows: { 'N-1': 'N' }, why: S`Five levels need four comparisons, one between each pair of neighbouring levels.` },
          { kind: 'calc', label: S`$5 - 1$`, to: S`\T{nc-1}{n_c} = 4`, why: 'Four carriers.' },
          { kind: 'sub', label: S`PS-PWM shift $360^\circ/n_c$`, from: S`\Delta\varphi = \frac{360^\circ}{\T{nc-x}{n_c}}\qquad n_c = \T{nc-1}{4}`, to: S`\Delta\varphi = \frac{360^\circ}{\T{nc-1}{4}}`, arrows: { 'nc-1': 'n_c' }, why: 'The carriers are spread evenly over one carrier period.' },
          { kind: 'calc', label: S`$360 \div 4$`, to: S`\Delta\varphi = 90^\circ`, why: S`Carriers at $0^\circ$, $90^\circ$, $180^\circ$, $270^\circ$.` },
          { kind: 'sub', label: S`LS-PWM band height $2/n_c$`, from: S`h = \frac{2}{\T{nc-x}{n_c}}\qquad n_c = \T{nc-1}{4}`, to: S`h = \frac{2}{\T{nc-1}{4}}`, arrows: { 'nc-1': 'n_c' }, why: S`The range from $-1$ to $1$ (height 2) is cut into $n_c$ equal bands.` },
          { kind: 'calc', label: S`$2 \div 4$`, to: S`h = 0.5`, why: S`Bands $-1$ to $-\frac12$, $-\frac12$ to $0$, $0$ to $\frac12$, $\frac12$ to $1$: as on the lecture slide.` },
        ] },
        { type: 'guided', title: 'Your turn: unipolar harmonics and a seven-level inverter', problem: S`(i) A unipolar SPWM full bridge has $f_c = 3$ kHz and $f = 50$ Hz. (ii) A seven-level cascaded H-bridge inverter uses phase-shifted PWM.`, steps: [
          { prompt: S`(i) $m_f = f_c/f$.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'm_f =' }, hint: S`$3000/50$.`, reveal: S`$m_f = 60$.` },
          { prompt: S`(i) Frequency of the first harmonic cluster with unipolar PWM, $2m_f f$, in Hz.`, ask: { kind: 'numeric', answer: '6000', tol: 0.01, label: 'f_h =' }, hint: S`$2\cdot 60\cdot 50$.`, reveal: S`$f_h = 6000$ Hz (bipolar would give $3000$ Hz).` },
          { prompt: S`(ii) Number of carriers $N - 1$.`, ask: { kind: 'numeric', answer: '6', tol: 0.01, label: 'n_c =' }, hint: S`$N = 7$.`, reveal: S`$n_c = 6$.` },
          { prompt: S`(ii) Phase shift between neighbouring carriers, in degrees.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'Δφ =' }, hint: S`$360^\circ/6$.`, reveal: S`$\Delta\varphi = 60^\circ$.` },
        ], finale: S`Unipolar: harmonics near $2m_f$. Multilevel: $N - 1$ carriers, shifted $360^\circ/(N - 1)$ (PS) or stacked in bands of $2/(N - 1)$ (LS).` },
        { type: 'quiz', question: S`Which output voltages does unipolar SPWM give across the load of a full bridge?`, choices: [S`$+V_{DC}$ and $-V_{DC}$ only`, S`$+V_{DC}$, $0$ and $-V_{DC}$`, S`$+V_{DC}/2$ and $-V_{DC}/2$`, S`$+V_{DC}$ and $0$ only`], answer: 1,
          explain: S`When both upper (or both lower) switches are on, both legs sit on the same rail and $v_{AB} = 0$: three levels.` },
      ],
      lecture: [
        { say: 'Bipolar switching is simple, but every pulse swings the full 2 times V D C, from plus to minus. Unipolar switching adds a zero level. Here is how it is made.',
          show: 1 },
        { say: 'Two references this time: v star A for leg A, and v star B, the same sine shifted by 180 degrees, for leg B. Each is compared with the same carrier v c separately.', set: { ma: 0.9 } },
        { say: 'The output v A B is the leg voltage v A minus the leg voltage v B. In the positive half it switches between plus V D C and zero; in the negative half between zero and minus V D C. Three levels.', set: { mf: 15 } },
        { say: 'Four states. S 1 and S 4 on: plus V D C. Both upper switches S 1 and S 2, or both lower switches S 3 and S 4: zero, because both legs sit on the same rail. S 2 and S 3: minus V D C.', clear: true, show: 2 },
        { say: 'In short, the output v A B is v A minus v B, and it takes three values.',
          write: S`v_{AB} = v_A - v_B \in \{+V_{DC},\ 0,\ -V_{DC}\}` },
        { say: 'Why bother? Each leg still switches at the carrier frequency f c, but the output pulses come twice as often. The first harmonics move from around m f to around 2 m f, the T H D is much lower, and switching losses drop. The price is more complex switching.', clear: true, show: 3 },
        { say: 'With numbers: a carrier frequency f c of 4 kilohertz and a reference frequency f of 50 hertz. First the frequency modulation ratio m f.', clear: true, show: 4, step: 0,
          moves: { 'fc-1': '4000 hertz goes on top.', 'f-1': '50 hertz goes underneath.' } },
        { say: '4000 over 50 is 80.', step: 1 },
        { say: 'With bipolar switching, the first harmonic cluster sits at the frequency f h equal to m f times the reference frequency f.', step: 2,
          moves: { 'mf-1': 'The frequency modulation ratio, 80, comes in.', 'f-1': 'The reference frequency, 50 hertz, joins it.' } },
        { say: '80 times 50 is 4000 hertz: around the carrier frequency itself.', step: 3 },
        { say: 'With unipolar switching, it sits at 2 times m f, times the reference frequency f.', step: 4,
          moves: { 'mf-1': '80 goes in after the 2.', 'f-1': 'And 50 hertz joins them.' } },
        { say: '2 times 80 times 50 is 8000 hertz: twice as far from the 50 hertz fundamental, so a smaller filter removes it.', step: 5 },
        { say: 'Multilevel inverters have more levels, and an N-level inverter needs N minus 1 carriers. This is a five-level one: four triangle carriers stacked between minus 1 and plus 1, each half a unit tall.', clear: true, show: 5 },
        { say: 'The output level counts how many carriers the reference v star is above. Turn the amplitude modulation index m a down, and only the inner carriers are crossed: fewer levels are used.', set: { ma: 0.45 } },
        { say: 'Stacking the carriers is level-shifted P W M. In phase disposition all carriers are in phase; in phase opposition disposition the ones below zero are inverted; in alternative phase opposition disposition every neighbour is inverted. It gives a low line-to-line T H D and suits neutral-point-clamped inverters.', set: { ma: 0.9 } },
        { say: 'Phase-shifted P W M instead gives all N minus 1 carriers the full height and shifts each one by 360 degrees divided by N minus 1. It shares the power equally between the cells, which suits cascaded H-bridges and modular multilevel converters.', clear: true,
          show: { type: 'board', title: 'Phase-shifted PWM', tex: S`\Delta\varphi = \frac{360^\circ}{N - 1}` } },
        { say: 'Five levels: how many carriers, and which shift? The number of carriers n c is the number of levels N minus 1.', clear: true, show: 7, step: 0,
          moves: { 'N-1': 'The number of levels, 5, takes the place of N.' } },
        { say: '5 minus 1 is 4 carriers.', step: 1 },
        { say: 'Phase-shifted: 360 degrees divided by the number of carriers n c.', step: 2,
          moves: { 'nc-1': 'The 4 carriers go under the 360 degrees.' } },
        { say: '360 over 4 is 90 degrees between neighbouring carriers.', step: 3 },
        { say: 'Level-shifted: the height 2, from minus 1 to plus 1, divided by the number of carriers n c.', step: 4,
          moves: { 'nc-1': 'The 4 carriers go under the 2.' } },
        { say: '2 over 4 is 0.5: four bands, each half a unit tall, exactly as on the plot.', step: 5 },
        { say: 'Your turn: unipolar harmonics, then a seven-level inverter.', clear: true, show: 8 },
        { say: 'Well done. Seven levels, six carriers, 60 degrees apart.' },
        { say: 'And a check on unipolar switching.', show: 9 },
        { say: 'Right: plus V D C, zero and minus V D C. The zero comes from both legs sitting on the same rail.' },
        { say: 'To sum up: unipolar switching gives three levels and pushes the first harmonics to 2 m f times the reference frequency f. An N-level inverter needs N minus 1 carriers, stacked in level-shifted P W M, or shifted by 360 degrees over N minus 1 in phase-shifted P W M.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`f_h = 2m_f\,f,\qquad n_c = N - 1,\qquad \Delta\varphi = \frac{360^\circ}{N - 1}` } },
      ],
    },
    // ───────────────────────────── Lesson 6 ─────────────────────────────
    {
      id: 'space-vector',
      title: 'Space-vector PWM',
      blocks: [
        { type: 'text', html: S`<p>A three-phase two-level inverter has three legs. The upper switches $(S_1, S_2, S_3)$ decide the state: 1 puts that phase on the positive rail, 0 on the negative rail. That gives $2^3 = 8$ states: 6 active and 2 zero states.</p>` },
        { type: 'figure', svg: INV3_SVG, caption: S`Three-phase two-level inverter. $S_4, S_5, S_6$ are the complements of $S_1, S_2, S_3$.` },
        { type: 'table', head: ['Vector', S`$(S_1, S_2, S_3)$`, S`$v_{ab}$`, S`$v_{bc}$`, S`$v_{ca}$`], rows: [['0', '000', '0', '0', '0'], ['1', '100', S`$V_{DC}$`, '0', S`$-V_{DC}$`], ['2', '110', '0', S`$V_{DC}$`, S`$-V_{DC}$`], ['3', '010', S`$-V_{DC}$`, S`$V_{DC}$`, '0'], ['4', '011', S`$-V_{DC}$`, '0', S`$V_{DC}$`], ['5', '001', '0', S`$-V_{DC}$`, S`$V_{DC}$`], ['6', '101', S`$V_{DC}$`, S`$-V_{DC}$`, '0'], ['7', '111', '0', '0', '0']] },
        { type: 'derive', title: S`Line voltages of state 100 with $V_{DC} = 600$ V`, given: S`\T{va-0}{v_a} = 600\text{ V},\quad \T{vb-0}{v_b} = 0,\quad \T{vc-0}{v_c} = 0`, colors: SVC, steps: [
          { kind: 'sub', label: S`$v_{ab} = v_a - v_b$`, from: S`v_{ab} = \T{va-x}{v_a} - \T{vb-x}{v_b}\qquad v_a = \T{va-1}{600},\ v_b = \T{vb-1}{0}`, to: S`v_{ab} = \T{va-1}{600} - \T{vb-1}{0}`, arrows: { 'va-1': 'v_a', 'vb-1': 'v_b' },
            why: S`State 100: phase a on the positive rail ($600$ V against the negative rail), phases b and c on the negative rail ($0$).` },
          { kind: 'calc', label: S`$600 - 0$`, to: S`v_{ab} = 600\text{ V}`, why: S`$= +V_{DC}$, as in the table.` },
          { kind: 'sub', label: S`$v_{bc} = v_b - v_c$`, from: S`v_{bc} = v_b - v_c`, to: S`v_{bc} = 0 - 0`, why: 'Both on the negative rail.' },
          { kind: 'calc', label: S`$0 - 0$`, to: S`v_{bc} = 0`, why: 'No voltage between b and c.' },
          { kind: 'sub', label: S`$v_{ca} = v_c - v_a$`, from: S`v_{ca} = v_c - v_a`, to: S`v_{ca} = 0 - 600`, why: 'Phase c minus phase a.' },
          { kind: 'check', label: S`$0 - 600$`, to: S`v_{ca} = -600\text{ V}\quad\text{and}\quad v_{ab} + v_{bc} + v_{ca} = 0\ \checkmark`, why: S`$= -V_{DC}$. The three line voltages always add to zero.` },
        ] },
        { type: 'figure', svg: HEX_SVG, caption: S`The six active vectors form a hexagon; the zero vectors sit at the centre. Sectors I–VI are $60^\circ$ wide.` },
        PHASOR_REF,
        { type: 'table', head: ['Sector', 'Angle', 'Active vectors', 'Sequence'], rows: [['I', S`$0$–$60^\circ$`, 'V1 (100), V2 (110)', '000 100 110 111 110 100 000'], ['II', S`$60$–$120^\circ$`, 'V2 (110), V3 (010)', '000 010 110 111 110 010 000'], ['III', S`$120$–$180^\circ$`, 'V3 (010), V4 (011)', '000 010 011 111 011 010 000'], ['IV', S`$180$–$240^\circ$`, 'V4 (011), V5 (001)', '000 001 011 111 011 001 000'], ['V', S`$240$–$300^\circ$`, 'V5 (001), V6 (101)', '000 001 101 111 101 001 000'], ['VI', S`$300$–$360^\circ$`, 'V6 (101), V1 (100)', '000 100 101 111 101 100 000']] },
        { type: 'callout', kind: 'def', title: 'Space-vector PWM', html: S`<p>SV-PWM works in the two-dimensional stationary $\alpha\beta$ frame: instead of three separate voltages there is one reference vector $V_{ref}$ rotating in the plane. In each switching period $T_s$ it is built from the two active vectors at the edges of its sector (for sector I: $V_1$ for $T_1$, $V_2$ for $T_2$) and the zero vectors for $T_0 = T_s - (T_1 + T_2)$, in a symmetrical sequence in which each step changes one switch.</p><p><b>Advantages:</b> reaches the circle inside the hexagon, $V_{DC}/\sqrt3$ instead of $V_{DC}/2$ (15 % more voltage), precise control, lower switching losses, lower THD. <b>Disadvantages:</b> complex algorithm, more computation, harder for multilevel. <b>Used in:</b> grid-connected VSIs, STATCOMs, UPS, motor drives.</p>` },
        { type: 'derive', title: S`Zero-vector time: $T_s = 100\ \mu$s, $T_1 = 30\ \mu$s, $T_2 = 45\ \mu$s`, given: S`\T{Ts-0}{T_s} = 100\ \mu\text{s},\quad \T{Ta-0}{T_1} = 30\ \mu\text{s},\quad \T{Tb-0}{T_2} = 45\ \mu\text{s}`, colors: SVC, steps: [
          { kind: 'sub', label: S`$T_0 = T_s - (T_1 + T_2)$`, from: S`T_0 = \T{Ts-x}{T_s} - (\T{Ta-x}{T_1} + \T{Tb-x}{T_2})\qquad T_s = \T{Ts-1}{100},\ T_1 = \T{Ta-1}{30},\ T_2 = \T{Tb-1}{45}`, to: S`T_0 = \T{Ts-1}{100} - (\T{Ta-1}{30} + \T{Tb-1}{45})`, arrows: { 'Ts-1': 'T_s', 'Ta-1': 'T_1', 'Tb-1': 'T_2' }, why: S`All times in microseconds.` },
          { kind: 'calc', label: 'Bracket first', to: S`T_0 = 100 - 75`, why: S`$30 + 45 = 75$.` },
          { kind: 'calc', label: S`$100 - 75$`, to: S`T_0 = 25\ \mu\text{s}`, why: S`The zero vectors 000 and 111 share these $25\ \mu$s.` },
          { kind: 'check', label: 'The pieces fill the period', from: S`T_1 + T_2 + T_0`, to: S`30 + 45 + 25 = 100\ \mu\text{s} = T_s\ \checkmark`, why: 'Active and zero times together make one switching period.' },
        ] },
        { type: 'derive', symbolic: true, title: S`15 % more voltage: SV-PWM against SPWM`, colors: SVC, steps: [
          { kind: 'calc', label: S`Write $\frac{a}{b}$ as $a\cdot\frac1b$`, from: S`\frac{V_{SV}}{V_{SP}} = \frac{V_{DC}/\sqrt3}{V_{DC}/2}`, to: S`\frac{V_{SV}}{V_{SP}} = \frac{\T{Vd-1}{V_{DC}}\cdot\frac{1}{\sqrt3}}{\T{Vd-2}{V_{DC}}\cdot\frac12}`,
            why: S`The largest phase amplitudes: SPWM reaches $V_{DC}/2$ (at $m_a = 1$), SV-PWM the circle inside the hexagon, $V_{DC}/\sqrt3$. Dividing by a number is multiplying by its reciprocal.` },
          { kind: 'cancel', label: S`$V_{DC}$ cancels`, to: S`\frac{V_{SV}}{V_{SP}} = \frac{1/\sqrt3}{1/2}`, why: S`$\frac{V_{DC}}{V_{DC}} = 1$: the ratio does not depend on the DC voltage.` },
          { kind: 'calc', label: S`Dividing by $\frac12$ is multiplying by $\frac21$`, to: S`\frac{V_{SV}}{V_{SP}} = \frac{1}{\sqrt3}\cdot\frac{2}{1}`, why: S`$\frac{x}{1/2} = x\cdot\frac{2}{1}$.` },
          { kind: 'calc', label: 'Multiply', to: S`\frac{V_{SV}}{V_{SP}} = \frac{2}{\sqrt3}`, why: S`$1\cdot 2 = 2$ on top, $\sqrt3\cdot 1 = \sqrt3$ below.` },
          { kind: 'result', label: S`$2 \div 1.732$`, to: S`\frac{V_{SV}}{V_{SP}} \approx 1.155`, why: S`About $15\ \%$ more voltage from the same DC link.` },
        ] },
        { type: 'derive', title: S`With numbers: $V_{DC} = 600$ V`, given: S`\T{Vd-0}{V_{DC}} = 600\text{ V}`, colors: SVC, steps: [
          { kind: 'sub', label: S`SPWM: $V_{SP} = V_{DC}/2$`, from: S`V_{SP} = \frac{\T{Vd-x}{V_{DC}}}{2}\qquad V_{DC} = \T{Vd-1}{600}`, to: S`V_{SP} = \frac{\T{Vd-1}{600}}{2}`, arrows: { 'Vd-1': 'V_DC' }, why: S`Sinusoidal PWM at $m_a = 1$.` },
          { kind: 'calc', label: S`$600 \div 2$`, to: S`V_{SP} = 300\text{ V}`, why: 'Largest linear phase amplitude with SPWM.' },
          { kind: 'sub', label: S`SV-PWM: $V_{SV} = V_{DC}/\sqrt3$`, from: S`V_{SV} = \frac{V_{DC}}{\sqrt3}`, to: S`V_{SV} = \frac{600}{\sqrt3}`, why: 'The circle that fits inside the hexagon.' },
          { kind: 'calc', label: S`$600 \div 1.732$`, to: S`V_{SV} = 346.4\text{ V}`, why: S`$\sqrt3 = 1.732$.` },
          { kind: 'check', label: 'Ratio', from: S`\frac{V_{SV}}{V_{SP}}`, to: S`\frac{346.4}{300} = 1.155\ \checkmark`, why: 'The same ratio as the symbolic result.' },
        ] },
        { type: 'guided', title: 'Your turn: a reference in sector IV', problem: S`An SV-PWM inverter with $V_{DC} = 800$ V has its reference vector at $200^\circ$. In one switching period $T_s = 100\ \mu$s the active vectors get $T_1 = 20\ \mu$s and $T_2 = 50\ \mu$s.`, steps: [
          { prompt: S`Which sector is $200^\circ$ in?`, ask: { kind: 'choice', choices: ['III', 'IV', 'V', 'VI'], answer: 1 }, hint: S`Sectors are $60^\circ$ wide: IV is $180^\circ$–$240^\circ$.`, reveal: S`Sector IV.` },
          { prompt: 'Which active vectors are used?', ask: { kind: 'choice', choices: ['V3 (010) and V4 (011)', 'V4 (011) and V5 (001)', 'V5 (001) and V6 (101)', 'V1 (100) and V2 (110)'], answer: 1 }, hint: S`The vectors at the edges of sector IV, at $180^\circ$ and $240^\circ$.`, reveal: S`V4 (011) and V5 (001); sequence 000 → 001 → 011 → 111 → 011 → 001 → 000.` },
          { prompt: S`$T_0 = T_s - (T_1 + T_2)$, in $\mu$s.`, ask: { kind: 'numeric', answer: '30', tol: 0.01, label: 'T0 =' }, hint: S`$100 - (20 + 50)$.`, reveal: S`$T_0 = 30\ \mu$s.` },
          { prompt: S`$v_{ab}$ in state 011, in V.`, ask: { kind: 'numeric', answer: '-800', tol: 0.01, label: 'v_ab =' }, hint: S`011: phase a on the negative rail, b and c on the positive rail. $v_{ab} = v_a - v_b$.`, reveal: S`$v_{ab} = 0 - 800 = -800$ V.` },
          { prompt: 'Largest phase amplitude with SV-PWM:', show: S`$V_{SV} = 800/\sqrt3 = 461.9$ V (SPWM: $400$ V)`, why: S`$800/1.732 = 461.9$.` },
        ], finale: S`Sector from the angle, the two edge vectors, $T_0$ from the rest of the period.` },
        { type: 'quiz', question: S`Why does SV-PWM give about 15 % more output voltage than SPWM from the same $V_{DC}$?`, choices: [S`It uses the vectors up to the hexagon, so its circle has radius $V_{DC}/\sqrt3$ instead of $V_{DC}/2$`, 'It switches faster', 'It uses more switches', 'It removes the zero vectors'], answer: 0,
          explain: S`$\frac{V_{DC}/\sqrt3}{V_{DC}/2} = \frac{2}{\sqrt3} = 1.155$.` },
      ],
      lecture: [
        { say: 'Three-phase inverters in drives, grid converters, STATCOMs and U P S systems often use space-vector P W M. It gets about 15 percent more voltage out of the same D C link. Here is the inverter.',
          show: 1 },
        { say: 'Each leg has an upper and a lower switch, and the upper switches S 1, S 2 and S 3 decide everything: a 1 means that phase sits on the positive rail, a 0 means it sits on the negative rail.',
          write: S`(S_1, S_2, S_3):\ 2^3 = 8\text{ states}` },
        { say: 'Two to the power 3 is 8 states: six active states, and two zero states, 000 and 111, where all three phases sit on the same rail and every line voltage is zero.', clear: true, show: 2 },
        { say: 'Take state 100 with a D C voltage V D C of 600 volts: phase a is at 600 volts, phases b and c are at 0. The line voltage v a b is v a minus v b.', clear: true, show: 3, step: 0,
          moves: { 'va-1': 'The phase voltage v a, 600 volts, comes in first.', 'vb-1': 'The phase voltage v b, 0, is subtracted.' } },
        { say: '600 minus 0 is 600 volts: plus V D C.', step: 1 },
        { say: 'The line voltage v b c is v b minus v c, 0 minus 0.', step: 2 },
        { say: 'Zero.', step: 3 },
        { say: 'The line voltage v c a is v c minus v a, 0 minus 600.', step: 4 },
        { say: 'Minus 600 volts. And the three line voltages add to zero, as they must.', step: 5 },
        { say: 'Draw each active state as a vector. They point 60 degrees apart and form a hexagon: V 1, 100, along phase a, V 2, 110, at 60 degrees, and so on round to V 6, 101. The two zero vectors sit at the centre.', clear: true, show: 4 },
        { say: 'The six vectors cut the plane into six sectors of 60 degrees each, numbered I to VI.',
          write: S`\frac{360^\circ}{6} = 60^\circ\text{ per sector}` },
        { say: 'The wanted three-phase voltage is one reference vector V ref, rotating once per period in the two-dimensional alpha beta plane. Three separate sines become one rotating arrow.', show: 5 },
        { say: 'In each sector, the reference V ref is built from the two active vectors at the sector edges, plus the zero vectors. In sector I that is V 1, 100, and V 2, 110.', clear: true, show: 6 },
        { say: 'Inside each switching period T s, vector V 1 is applied for the time T 1 and V 2 for the time T 2. The zero vectors fill the rest: the time T 0 is equal to T s minus the sum of T 1 and T 2.', clear: true,
          show: { type: 'board', title: 'Timing in one switching period', tex: S`T_0 = T_s - (T_1 + T_2)` } },
        { say: 'The switching sequence in sector I is symmetrical: 000, 100, 110, 111, and back again. Each step changes only one switch, which keeps the switching losses low.',
          write: S`000 \to 100 \to 110 \to 111 \to 110 \to 100 \to 000` },
        { say: 'With numbers: a switching period T s of 100 microseconds, a time T 1 of 30 microseconds and a time T 2 of 45 microseconds. Substitute.', clear: true, show: 8, step: 0,
          moves: { 'Ts-1': 'The switching period, 100 microseconds, comes in first.', 'Ta-1': 'The time T 1, 30, goes into the bracket.', 'Tb-1': 'The time T 2, 45, joins it.' } },
        { say: 'The bracket first: 30 plus 45 is 75.', step: 1 },
        { say: '100 minus 75 is 25 microseconds for the zero vectors.', step: 2 },
        { say: 'Check: 30 plus 45 plus 25 is 100 microseconds, the whole switching period T s.', step: 3 },
        { say: 'Now the 15 percent. Sinusoidal P W M reaches a phase amplitude of V D C over 2; space-vector P W M reaches the circle inside the hexagon, V D C over root 3. Write each as the D C voltage V D C times a fraction.', clear: true, show: 9, step: 0 },
        { say: 'The D C voltage V D C cancels, top and bottom.', step: 1 },
        { say: 'Dividing by one half is the same as multiplying by 2 over 1.', step: 2 },
        { say: '1 over root 3, times 2, is 2 over root 3.', step: 3 },
        { say: 'That is about 1.155: 15 percent more voltage from the same D C link.', step: 4 },
        { say: 'With a D C voltage V D C of 600 volts. Sinusoidal P W M first: V D C over 2.', clear: true, show: 10, step: 0,
          moves: { 'Vd-1': 'The D C voltage, 600 volts, goes on top.' } },
        { say: '600 over 2 is 300 volts.', step: 1 },
        { say: 'Space-vector P W M: 600 over root 3.', step: 2 },
        { say: 'That is 346.4 volts.', step: 3 },
        { say: 'Check: 346.4 over 300 is 1.155, the same ratio.', step: 4 },
        { say: 'Your turn: a reference vector at 200 degrees.', clear: true, show: 11 },
        { say: 'Well done. 200 degrees lies in sector IV, between V 4 and V 5.' },
        { say: 'And the reason for the extra voltage.', show: 12 },
        { say: 'Right: the hexagon lets the reference reach a circle of V D C over root 3.' },
        { say: 'To sum up: eight states, a hexagon of six active vectors, and in each sector two active vectors plus zero vectors, with the zero time T 0 equal to T s minus T 1 plus T 2. The reward is 2 over root 3, about 15 percent, more voltage.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`T_0 = T_s - (T_1 + T_2),\qquad \frac{V_{DC}/\sqrt3}{V_{DC}/2} = \frac{2}{\sqrt3} \approx 1.155` } },
      ],
    },
    // ───────────────────────────── Lesson 7 ─────────────────────────────
    {
      id: 'control-loops',
      title: 'Control: open loop, closed loop, and P, PI and PID controllers',
      blocks: [
        { type: 'text', html: S`<p>A control system keeps a device at the desired value by correcting any deviation automatically. The controller takes a reference setpoint and sends a command to the plant (the converter), which produces the output. In power electronics it keeps a voltage or a current at the desired level.</p>` },
        { type: 'figure', svg: NUT_SVG, caption: 'A control system in a nutshell.' },
        { type: 'figure', svg: OPEN_SVG, caption: 'Open-loop control of a buck converter: only a modulator, no feedback.' },
        { type: 'figure', svg: CLOSED_SVG, caption: S`Closed-loop control: the error $e = r - y$ drives the controller.` },
        { type: 'table', head: ['', 'Open loop', 'Closed loop'], rows: [['Information flow', 'one way', 'both ways (feedback)'], ['Advantages', 'simple, low cost, fast', 'corrects errors automatically, accurate, robust to disturbances, adaptive'], ['Disadvantages', 'unreliable under changes, prone to disturbance, less accurate', 'higher cost, slower, complex design, may become unstable if poorly tuned']] },
        { type: 'callout', kind: 'def', title: 'Controllers in power electronics', html: S`<p>Objective: regulate the converter output by adjusting the switching: compare the reference with the measured value and minimize the error while generating the duty cycle. A good controller keeps the controlled variable at the desired level, rejects disturbances, stabilizes the system and is fast and robust. Types: linear (PI, PID, proportional-resonant), non-linear (hysteresis, sliding mode), digital (model predictive, repetitive, deadbeat), AI (fuzzy logic, neural networks), adaptive.</p>` },
        STEP_PLOT,
        { type: 'callout', kind: 'def', title: 'P, PI and PID', html: S`<p>P: $u = K_p\,e$ (simple and fast; a steady-state error remains). PI: $u = K_p\,e + K_i\int e\,\mathrm dt$ (the integral sums the error, so the steady-state error goes to zero; can oscillate). PID: $u = K_p\,e + K_i\int e\,\mathrm dt + K_d\,\frac{\mathrm de}{\mathrm dt}$ (the derivative predicts the error: fast, less overshoot, but sensitive to noise). PI is the usual choice in power electronics.</p><p>Tuning is a trade-off: larger $K_p$ reacts faster but overshoots more; larger $K_i$ removes the error faster but oscillates more; larger $K_d$ damps overshoot but amplifies noise.</p>` },
        { type: 'derive', symbolic: true, title: 'Why the integral removes the error: a constant error E', colors: PIC, steps: [
          { kind: 'sub', label: S`Constant error: $e = E$`, from: S`u = K_p\,e + K_i\int_0^t e\,\mathrm d\tau`, to: S`u = \T{Kp-1}{K_p}\,\T{E-1}{E} + \T{Ki-1}{K_i}\int_0^t \T{E-2}{E}\,\mathrm d\tau`,
            why: S`Suppose the output stays $E$ volts below the reference. ($\tau$ is the integration variable, running from $0$ to the present time $t$.)` },
          { kind: 'factor', label: S`Pull the constant $E$ out of the integral`, to: S`u = \T{Kp-1}{K_p}\,\T{E-1}{E} + \T{Ki-1}{K_i}\,\T{E-2}{E}\int_0^t \mathrm d\tau`, arrows: { 'E-2': 'constant out' },
            why: S`A constant factor can be taken outside an integral: $\int_0^t E\,\mathrm d\tau = E\int_0^t \mathrm d\tau$.` },
          { kind: 'calculus', label: S`$\int_0^t \mathrm d\tau = t - 0$`, to: S`u = \T{Kp-1}{K_p}\,\T{E-1}{E} + \T{Ki-1}{K_i}\,\T{E-2}{E}\,(\T{t-1}{t} - 0)`, why: S`The antiderivative of $1$ is $\tau$; evaluated from $0$ to $t$ it gives $t - 0$.` },
          { kind: 'calc', label: S`$t - 0 = t$`, to: S`u = \T{Kp-1}{K_p}\,\T{E-1}{E} + \T{Ki-1}{K_i}\,\T{E-2}{E}\,\T{t-1}{t}`, why: S`The P part stays constant, the I part grows with time for as long as $E \neq 0$: the controller keeps pushing until the error is gone.` },
        ] },
        { type: 'derive', title: S`With numbers: $E = 0.5$ V for $10$ ms`, given: S`\T{Kp-0}{K_p} = 0.05\ \tfrac{1}{\text{V}},\quad \T{Ki-0}{K_i} = 20\ \tfrac{1}{\text{V s}},\quad \T{E-0}{E} = 0.5\text{ V},\quad \T{t-0}{t} = 10\text{ ms}`, colors: PIC, steps: [
          { kind: 'sub', label: 'Put the values in', from: S`u = \T{Kp-x}{K_p}\,\T{E-x}{E} + \T{Ki-x}{K_i}\,\T{E-y}{E}\,\T{t-x}{t}\qquad K_p = \T{Kp-1}{0.05},\ K_i = \T{Ki-1}{20},\ E = \T{E-1}{0.5},\ t = \T{t-1}{0.01}`,
            to: S`u = \T{Kp-1}{0.05}\cdot\T{E-1}{0.5} + \T{Ki-1}{20}\cdot\T{E-2}{0.5}\cdot\T{t-1}{0.01}`, map: { 'E-1': ['E-1', 'E-2'] }, arrows: { 'Kp-1': 'K_p', 'Ki-1': 'K_i', 'E-1': 'E twice', 't-1': 't = 0.01 s' },
            why: S`A buck converter should give 12 V but gives 11.5 V: $E = 0.5$ V. The time in seconds: $10$ ms $= 0.01$ s. $u$ is the duty-cycle correction (no unit).` },
          { kind: 'calc', label: S`P part: $0.05\cdot 0.5$`, to: S`u = 0.025 + 20\cdot 0.5\cdot 0.01`, why: S`$0.05\cdot 0.5 = 0.025$.` },
          { kind: 'calc', label: S`I part: $20\cdot 0.5\cdot 0.01$`, to: S`u = 0.025 + 0.1`, why: S`$20\cdot 0.5 = 10$, $10\cdot 0.01 = 0.1$.` },
          { kind: 'calc', label: 'Add', to: S`u = 0.125`, why: 'After 10 ms the integral part is already four times the proportional part, and still growing.' },
          { kind: 'check', label: 'The I part back to the time', from: S`u - K_p E = K_i\,E\,t`, to: S`0.125 - 0.025 = 0.1 = 20\cdot 0.5\cdot 0.01\ \checkmark`, why: S`Subtracting the P part leaves exactly $K_i E t$.` },
        ] },
        { type: 'guided', title: 'Your turn: a PI controller on a 48 V converter', problem: S`A converter should give $r = 48$ V but the measured output is $y = 47.2$ V, and the error stays constant. The PI controller has $K_p = 0.1\ \tfrac{1}{\text{V}}$ and $K_i = 50\ \tfrac{1}{\text{V s}}$. Find its output after $t = 4$ ms.`, steps: [
          { prompt: S`Error $E = r - y$, in V.`, ask: { kind: 'numeric', answer: '0.8', tol: 0.01, label: 'E =' }, hint: S`$48 - 47.2$.`, reveal: S`$E = 0.8$ V.` },
          { prompt: S`P part $K_p E$.`, ask: { kind: 'numeric', answer: '0.08', tol: 0.01, label: 'K_p E =' }, hint: S`$0.1\cdot 0.8$.`, reveal: S`$K_p E = 0.08$.` },
          { prompt: S`I part $K_i E t$ (with $t$ in seconds).`, ask: { kind: 'numeric', answer: '0.16', tol: 0.01, label: 'K_i E t =' }, hint: S`$4$ ms $= 0.004$ s; $50\cdot 0.8\cdot 0.004$.`, reveal: S`$K_i E t = 0.16$.` },
          { prompt: S`Controller output $u$.`, ask: { kind: 'numeric', answer: '0.24', tol: 0.01, label: 'u =' }, hint: 'Add the two parts.', reveal: S`$u = 0.08 + 0.16 = 0.24$.` },
        ], finale: S`The P part is fixed by the error; the I part keeps growing with time until the error is zero.` },
        { type: 'quiz', question: 'Which controller removes the steady-state error of a converter output?', choices: ['P only', 'PI (and PID)', 'Open-loop control', 'A larger proportional gain'], answer: 1,
          explain: S`The integral term $K_i\int e\,\mathrm dt$ keeps growing while any error remains, so the output is pushed until $e = 0$. A P controller always leaves a remainder.` },
      ],
      lecture: [
        { say: 'Modulation turns a duty cycle into switching. But who chooses the duty cycle? If the load or the input voltage changes, a fixed duty cycle gives the wrong output. That is the job of the control system.',
          show: 1 },
        { say: 'In a nutshell: a controller takes a reference setpoint, sends a command signal to the plant, here the converter, and the plant produces the output.',
          write: S`\text{reference} \to \text{controller} \to \text{plant} \to \text{output}` },
        { say: 'Open loop is the simplest: a fixed duty cycle D goes to the P W M modulator, which switches the buck converter. Information flows one way only.', clear: true, show: 2 },
        { say: 'It is simple, cheap and fast, but nothing notices when the input voltage V s drops: the output voltage v o, equal to the duty cycle D times V s, drops with it.',
          write: S`V_s \downarrow\;\Rightarrow\; v_o = D\,V_s \downarrow` },
        { say: 'Closed loop measures the output y and feeds it back. At the summing junction, the error e is the reference r minus the measured output y. The controller turns the error into the duty cycle D.', clear: true, show: 3 },
        { say: 'Write it down: the error e of t is equal to the reference r of t minus the actual output y of t.',
          write: S`e(t) = r(t) - y(t)` },
        { say: 'Closed loop corrects errors automatically, it is accurate and it rejects disturbances. The price is cost, complexity, a slower response, and it can go unstable if it is badly tuned.', clear: true, show: 4 },
        { say: 'Three controllers do most of the work. Here is a step in the reference, and the output with a P controller, a P I controller and a P I D controller, all with the same controller gain K of 4.', clear: true, show: 6 },
        { say: 'The P controller settles at 0.8, not at 1: a steady-state error remains. Raise the gain K to 9: faster and closer, but more overshoot, and still not 1.', set: { K: 9 } },
        { say: 'The P I controller always ends exactly at 1, because its integral keeps adding up the error until the error is zero. Back at a gain K of 4, look how it overshoots and rings on the way.', set: { K: 4 } },
        { say: 'The P I D controller adds a derivative, which reacts to how fast the error changes. Lower the gain K to 2: it still rises cleanly, with no overshoot.', set: { K: 2 } },
        { say: 'In formulas: the controller output u is the proportional gain K p times the error e, plus the integral gain K i times the integral of the error, plus the derivative gain K d times the derivative of the error with respect to time t. Drop the last term for P I, and the last two for P.', clear: true,
          show: { type: 'board', title: 'P, PI, PID', tex: S`u = K_p\,e + K_i\int e\,\mathrm dt + K_d\,\frac{\mathrm de}{\mathrm dt}` } },
        { say: 'Tuning is a trade-off. A larger proportional gain K p reacts faster but overshoots more; a larger integral gain K i removes the error faster but oscillates more; a larger derivative gain K d damps the overshoot but amplifies noise. In power electronics, P I is the usual choice.',
          write: S`K_p\uparrow:\ \text{faster},\quad K_i\uparrow:\ \text{error gone sooner},\quad K_d\uparrow:\ \text{less overshoot}` },
        { say: 'Why does the integral remove the error? Suppose the error stays at a constant value E. Substitute it into the P I law, with tau as the variable of integration.', clear: true, show: 8, step: 0 },
        { say: 'The constant error E comes out of the integral.', step: 1,
          moves: { 'E-2': 'The constant error E slides out in front of the integral sign.' } },
        { say: 'The integral of d tau from 0 to t is tau evaluated between 0 and t: t minus 0.', step: 2 },
        { say: 't minus 0 is t. So the integral part, the integral gain K i times the error E times the time t, grows for as long as any error remains. It only stops growing when the error is zero.', step: 3 },
        { say: 'With numbers: a buck converter should give 12 volts but gives 11.5, so the error E is 0.5 volts. The proportional gain K p is 0.05 per volt, the integral gain K i is 20 per volt-second, and we look after a time t of 10 milliseconds.', clear: true, show: 9, step: 0,
          moves: { 'Kp-1': 'The proportional gain, 0.05, comes in.', 'Ki-1': 'The integral gain, 20, takes its place.', 'E-1': 'The error, 0.5 volts, goes into both terms.', 't-1': 'And the time, 0.01 seconds, joins the integral part.' } },
        { say: 'The P part: 0.05 times 0.5 is 0.025.', step: 1 },
        { say: 'The I part: 20 times 0.5 times 0.01 is 0.1.', step: 2 },
        { say: 'The duty-cycle correction u is 0.125. The integral part is already four times the proportional part, and still growing.', step: 3 },
        { say: 'Check: subtract the P part from the controller output u, and 0.1 is left, exactly the integral gain K i times the error E times the time t.', step: 4 },
        { say: 'Your turn: a P I controller on a 48 volt converter.', clear: true, show: 10 },
        { say: 'Well done. The P part was fixed at 0.08; the I part had grown to twice that after 4 milliseconds.' },
        { say: 'A quick check.', show: 11 },
        { say: 'Right: only the integral removes the steady-state error.' },
        { say: 'To sum up: closed loop feeds back the output y, and the error e is the reference r minus y. A P I controller adds the integral gain K i times the integral of the error, which keeps growing until the error is zero.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`e = r - y,\qquad u = K_p\,e + K_i\int e\,\mathrm dt` } },
      ],
    },
    // ───────────────────────────── Lesson 8 ─────────────────────────────
    {
      id: 'cascaded-modes',
      title: 'Cascaded control, and island versus grid-connected operation (Exercise 6, problem 2d)',
      blocks: [
        { type: 'text', html: S`<p>A <b>cascaded controller</b> regulates more than one variable with loops inside loops: an outer voltage (or power) loop produces the reference current for an inner current loop, which drives the PWM. It improves the dynamic response, stability, flexibility and accuracy.</p>` },
        { type: 'figure', svg: CASC_SVG, caption: 'Cascaded control structure: outer voltage loop, inner current loop.' },
        { type: 'callout', kind: 'def', title: 'Control loops from fast to slow', html: S`<p><b>Inner loop:</b> current controller, fast (µs). <b>Outer loop:</b> voltage or power controller, slower (ms). <b>Outer-outer loop:</b> speed or torque (drives), even slower. <b>Further-outer loop:</b> position (robotics), slowest. Typically the inner loop is tuned 5–10 times faster than the outer loop.</p>` },
        { type: 'derive', title: S`How fast must the inner loop be? Outer loop $t_o = 10$ ms`, given: S`\T{to-0}{t_o} = 10\text{ ms}`, colors: CAS, steps: [
          { kind: 'sub', label: S`Slowest allowed: $t_o/5$`, from: S`t_{i,max} = \frac{\T{to-x}{t_o}}{5}\qquad t_o = \T{to-1}{10\text{ ms}}`, to: S`t_{i,max} = \frac{\T{to-1}{10\text{ ms}}}{5}`, arrows: { 'to-1': 't_o' }, why: 'Five times faster than the outer loop.' },
          { kind: 'calc', label: S`$10 \div 5$`, to: S`t_{i,max} = 2\text{ ms}`, why: S`$10/5 = 2$.` },
          { kind: 'sub', label: S`Fastest needed: $t_o/10$`, from: S`t_{i,min} = \frac{t_o}{10}`, to: S`t_{i,min} = \frac{10\text{ ms}}{10}`, why: 'Ten times faster than the outer loop.' },
          { kind: 'calc', label: S`$10 \div 10$`, to: S`t_{i,min} = 1\text{ ms}`, why: S`Aim for an inner current loop that responds in $1$–$2$ ms.` },
          { kind: 'check', label: 'Ratios', from: S`\frac{t_o}{t_{i,max}},\ \frac{t_o}{t_{i,min}}`, to: S`\frac{10}{2} = 5,\quad \frac{10}{1} = 10\ \checkmark`, why: 'Both ends of the 5–10 range.' },
        ] },
        { type: 'figure', svg: ISLAND_SVG, caption: S`Exercise 6, figure 5: island mode. The grid switch is open; the battery inverter controls the AC voltage $v$.` },
        { type: 'figure', svg: GRID_SVG, caption: S`Exercise 6, figure 6: grid-connected mode. The grid fixes the AC voltage; the battery inverter controls its current $i$.` },
        { type: 'steps', title: 'Exercise 6.2(d): which variable does the battery converter control?', problem: S`A hospital has solar panels (DC-DC converter), a battery and a battery inverter (DC-AC) on its 230 V / 50 Hz mains bus, and a switchable grid connection. What must the battery inverter control during a grid outage, and what when it runs together with the grid?`, steps: [
          { do: 'Outage: the grid switch is open; nothing else sets the bus voltage.', why: 'The loads still need 230 V at 50 Hz, and only the inverter can provide it.' },
          { do: S`Island mode: the inverter controls its output <b>voltage</b> $v$ (amplitude 230 V rms, frequency 50 Hz): it forms the grid.`, why: 'Voltage control (grid-forming): the inverter acts as a voltage source for the building.' },
          { do: 'Grid-connected: the utility fixes the bus voltage through the transformer.', why: 'Two voltage controllers on one bus would fight each other.' },
          { do: S`Grid-connected mode: the inverter controls its output <b>current</b> $i$, and with the voltage fixed, the current sets the power it delivers (to save energy cost).`, why: S`Current control (grid-following). The PV converter controls the panel voltage $v$ in both modes.` },
        ] },
        { type: 'guided', title: 'Your turn: a farm with solar and a battery', problem: S`A farm has PV panels with a DC-DC converter, a battery and a battery inverter on its 230 V / 50 Hz bus, and a grid connection that can be opened. Its outer DC-link voltage loop settles in $6$ ms.`, steps: [
          { prompt: 'A storm opens the grid connection. What must the battery inverter control?', ask: { kind: 'choice', choices: ['Its output current', 'Its output voltage (230 V, 50 Hz)', 'Nothing: the loads keep the voltage', 'Only the PV panel voltage'], answer: 1 }, hint: 'Who sets the bus voltage when the grid is gone?', reveal: S`Its output voltage: in island mode the inverter must form the 230 V / 50 Hz bus.` },
          { prompt: 'The grid is back and the switch closes. What does the inverter control now?', ask: { kind: 'choice', choices: ['Its output voltage', 'Its output current (and so its power)', 'The grid frequency', 'The transformer ratio'], answer: 1 }, hint: 'The grid already fixes the voltage.', reveal: S`Its output current $i$: grid-connected, current-controlled mode.` },
          { prompt: S`The inner current loop should be 5–10 times faster than the outer loop. Slowest allowed inner loop response, in ms?`, ask: { kind: 'numeric', answer: '1.2', tol: 0.01, label: 't_i,max =' }, hint: S`$t_o/5$ with $t_o = 6$ ms.`, reveal: S`$6/5 = 1.2$ ms (and $6/10 = 0.6$ ms at the fast end).` },
        ], finale: 'No grid: control the voltage. With the grid: control the current. Inner loops 5–10 times faster than outer loops.' },
        { type: 'quiz', question: 'Why does a battery inverter not control its output voltage while connected to the grid?', choices: ['The grid already fixes the bus voltage; two voltage controllers on one bus would fight', 'Current control needs no measurement', 'Voltage control is not possible with PWM', 'The battery voltage is too low'], answer: 0,
          explain: S`The utility sets the voltage through the transformer, so the inverter follows it and controls its current, i.e. its power.` },
      ],
      lecture: [
        { say: 'One loop is often not enough. A converter must keep its output voltage right, and at the same time keep its current safe. The answer is cascaded control: loops inside loops.',
          show: 1 },
        { say: 'The outer loop compares the reference voltage v ref with the measured voltage and outputs a reference current i ref. The inner loop compares that reference current i ref with the measured current and drives the P W M.',
          write: S`v_{ref} \;\to\; i_{ref} \;\to\; D` },
        { say: 'The inner current loop is fast, microseconds. The outer voltage or power loop is slower, milliseconds. Drives add a speed or torque loop outside that, and robots a position loop outside that.', clear: true,
          show: { type: 'board', title: 'Inner fast, outer slow', tex: S`\text{current} \;<\; \text{voltage, power} \;<\; \text{speed} \;<\; \text{position}` } },
        { say: 'The rule of thumb: tune the inner loop 5 to 10 times faster than the outer loop, so the outer loop sees a current that simply follows its reference.',
          write: S`t_i = \frac{t_o}{10}\ \text{to}\ \frac{t_o}{5}` },
        { say: 'With numbers: the outer loop settles in a time t o of 10 milliseconds. The slowest allowed inner loop responds in t o over 5.', clear: true, show: 3, step: 0,
          moves: { 'to-1': 'The outer loop time, 10 milliseconds, goes over the 5.' } },
        { say: '10 over 5 is 2 milliseconds.', step: 1 },
        { say: 'The fastest you need is t o over 10.', step: 2 },
        { say: '10 over 10 is 1 millisecond. So aim for an inner loop between 1 and 2 milliseconds.', step: 3 },
        { say: 'Check: 10 over 2 is 5, and 10 over 1 is 10: both ends of the range.', step: 4 },
        { say: 'Now Exercise 6, problem 2 d: a hospital with solar panels, a battery and a connection to the grid. During a grid outage the switch to the grid is open, and nobody else sets the voltage of the building.', clear: true, show: 4 },
        { say: 'So the battery inverter must form the mains itself, 230 volts at 50 hertz. Its controlled variable is its output voltage v. The solar converter controls the voltage v at the panels.',
          write: S`\text{island: inverter controls } v\ (230\text{ V},\ 50\text{ Hz})` },
        { say: 'With the grid connected, the utility already fixes the voltage through the transformer. Two voltage sources in parallel would fight, so the battery inverter switches to controlling its current i.', clear: true, show: 5 },
        { say: 'In grid-connected mode the controlled variable is the current i, and with the voltage fixed, the current sets the power P the battery delivers.',
          write: S`\text{grid-connected: inverter controls } i\ \Rightarrow\ P` },
        { say: 'Here is the whole answer, step by step. First: during the outage the grid switch is open, so nothing else sets the bus voltage.', clear: true, show: 6, step: 0 },
        { say: 'So in island mode the inverter controls its output voltage: amplitude 230 volts, frequency 50 hertz. It forms the grid.', step: 1 },
        { say: 'With the grid connected, the utility fixes the bus voltage through the transformer.', step: 2 },
        { say: 'So the inverter controls its output current, and through it the power it delivers. The solar converter keeps controlling the panel voltage in both modes.', step: 3 },
        { say: 'Your turn: a farm with solar and a battery.', clear: true, show: 7 },
        { say: 'Well done. No grid, control the voltage; with the grid, control the current.' },
        { say: 'One more check.', show: 8 },
        { say: 'Right: the grid holds the voltage, so the inverter follows it and controls its current.' },
        { say: 'To sum up: cascaded loops, with the inner current loop 5 to 10 times faster than the outer voltage loop. In island mode the inverter controls the voltage v; connected to the grid it controls the current i. From here, Power Electronics 2 and the courses on drives, design and control go deeper.', clear: true,
          show: { type: 'board', title: 'Summary', tex: S`t_i = \frac{t_o}{10}\ \text{to}\ \frac{t_o}{5},\qquad \text{island: } v,\qquad \text{grid: } i` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-dcdc-pwm',
      title: 'Problem 1 — PWM for a buck converter',
      difficulty: 'core',
      examples: ['pwm-dcdc', 'pwm-power'],
      statement: S`<p>The PWM chip of a buck converter compares a control voltage $v_{ref} = 1.4$ V with a sawtooth carrier that rises from $0$ to $V_c = 4$ V at $f_s = 40$ kHz. The converter input is $V_s = 36$ V.</p>`,
      parts: [
        { label: '(a)', prompt: S`Switching period $T$, in $\mu$s.`, kind: 'numeric', answer: '25', tol: 0.01,
          hints: [S`The period is the reciprocal of the switching frequency.`, S`$T = 1/f_s = 1/40\,000$ s.`],
          walkthrough: [{ do: S`$T = \dfrac{1}{f_s}$`, why: 'One period per switching cycle.' }, { do: S`$T = \dfrac{1}{40\,000\text{ Hz}} = 0.000\,025$ s`, why: S`$40$ kHz $= 40\,000$ Hz.` }, { do: S`$T = 25\ \mu$s`, why: S`$\times 10^6$ for microseconds.` }] },
        { label: '(b)', prompt: S`Duty cycle $D$.`, kind: 'numeric', answer: '0.35', tol: 0.01,
          hints: [S`The switch is on while $v_{ref}$ is above the rising carrier.`, S`$D = v_{ref}/V_c$.`, S`$1.4/4$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We put the two voltages into the duty-cycle formula derived from the comparison.</p>` },
            { type: 'derive', colors: SAW, steps: [
              { kind: 'sub', label: 'Put the voltages in', from: S`D = \frac{\T{vr-x}{v_{ref}}}{\T{Vc-x}{V_c}}\qquad v_{ref} = \T{vr-1}{1.4\text{ V}},\ V_c = \T{Vc-1}{4\text{ V}}`, to: S`D = \frac{\T{vr-1}{1.4\text{ V}}}{\T{Vc-1}{4\text{ V}}}`, arrows: { 'vr-1': '', 'Vc-1': '' }, why: 'The volts cancel.' },
              { kind: 'calc', label: S`$1.4 \div 4$`, to: S`D = 0.35`, why: S`$1.4/4 = 0.35$.` },
              { kind: 'check', label: S`Carrier at $t_1 = D\,T$`, from: S`c(t_1) = V_c\,\frac{t_1}{T}`, to: S`c(t_1) = 4\cdot 0.35 = 1.4\text{ V} = v_{ref}\ \checkmark`, why: S`$t_1/T = D$.` },
            ] },
          ] },
        { label: '(c)', prompt: S`Turn-off instant $t_1$ in each period, in $\mu$s.`, kind: 'numeric', answer: '8.75', tol: 0.01,
          hints: [S`The switch is on from $0$ to $t_1$, and $t_1/T = D$.`, S`$t_1 = D\,T = 0.35\cdot 25\ \mu$s.`],
          walkthrough: [{ do: S`$D = \dfrac{t_1}{T}$`, why: 'Definition of the duty cycle.' }, { do: S`$t_1 = D\,T$`, why: S`Both sides $\times T$.` }, { do: S`$t_1 = 0.35\cdot 25 = 8.75\ \mu$s`, why: S`From (a) and (b). Off for the remaining $16.25\ \mu$s.` }] },
        { label: '(d)', prompt: S`Average output voltage $V_o = D\,V_s$ of the buck converter, in V.`, kind: 'numeric', answer: '12.6', tol: 0.01,
          hints: [S`The output averages the pulses of height $V_s$.`, S`$V_o = D\,V_s = 0.35\cdot 36$.`],
          walkthrough: [{ do: S`$V_o = D\,V_s$`, why: 'Average of pulses of height V_s with duty cycle D.' }, { do: S`$V_o = 0.35\cdot 36$`, why: 'Values from (b) and the statement.' }, { do: S`$V_o = 12.6$ V`, why: 'Arithmetic.' }] },
      ],
    },
    {
      id: 'a2-bipolar-spwm',
      title: 'Problem 2 — Bipolar SPWM of a full bridge (Exercise 6.1 type)',
      difficulty: 'exam',
      examples: ['bipolar-full-bridge', 'spwm-half-bridge'],
      statement: S`<p>A full-bridge inverter (switches $S_1$, $S_3$ in leg A and $S_2$, $S_4$ in leg B) is controlled with bipolar SPWM. The DC voltage is $V_{DC} = 480$ V and the target fundamental amplitude of the load voltage is $V_1 = 360$ V. The triangle carrier (between $-1$ and $1$) runs at $f_c = 8$ kHz, the sinusoidal reference at $f = 50$ Hz.</p>`,
      blocks: [{ type: 'figure', svg: FB_SVG, caption: 'The full-bridge inverter.' }],
      parts: [
        { label: '(a)', prompt: S`Amplitude modulation index $m_a$.`, kind: 'numeric', answer: '0.75', tol: 0.01,
          hints: [S`Bipolar full bridge: $V_1 = m_a\,V_{DC}$.`, S`$m_a = V_1/V_{DC}$.`, S`$360/480$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We solve $V_1 = m_a V_{DC}$ for $m_a$ and substitute.</p>` },
            { type: 'derive', colors: BIP, steps: [
              { kind: 'sub', label: S`$m_a = V_1/V_{DC}$`, from: S`m_a = \frac{\T{Vf-x}{V_1}}{\T{Vd-x}{V_{DC}}}\qquad V_1 = \T{Vf-1}{360},\ V_{DC} = \T{Vd-1}{480}`, to: S`m_a = \frac{\T{Vf-1}{360}}{\T{Vd-1}{480}}`, arrows: { 'Vf-1': '', 'Vd-1': '' }, why: 'Volts over volts.' },
              { kind: 'calc', label: S`$360 \div 480$`, to: S`m_a = 0.75`, why: 'Below 1: linear modulation.' },
              { kind: 'check', label: 'Back in', from: S`V_1 = m_a\,V_{DC}`, to: S`V_1 = 0.75\cdot 480 = 360\text{ V}\ \checkmark`, why: 'The target comes back.' },
            ] },
          ] },
        { label: '(b)', prompt: S`Frequency modulation ratio $m_f$.`, kind: 'numeric', answer: '160', tol: 0.01,
          hints: [S`Carrier frequency over reference frequency.`, S`$m_f = 8000/50$.`],
          walkthrough: [{ do: S`$m_f = \dfrac{f_c}{f}$`, why: 'Definition.' }, { do: S`$m_f = \dfrac{8000}{50}$`, why: S`$8$ kHz $= 8000$ Hz.` }, { do: S`$m_f = 160$`, why: S`160 carrier periods per $20$ ms sine period.` }] },
        { label: '(c)', prompt: S`Which values does the output voltage $v_{AB}$ take?`, kind: 'choice', choices: [S`$+480$ V and $-480$ V`, S`$+480$ V, $0$ and $-480$ V`, S`$+240$ V and $-240$ V`, S`$0$ and $+480$ V`], answer: 0,
          hints: ['In bipolar switching one diagonal pair is always on.', S`$S_1, S_4$ on gives $+V_{DC}$; $S_2, S_3$ on gives $-V_{DC}$.`] },
        { label: '(d)', prompt: S`At the positive peak of the reference, for how long is the pair $S_1, S_4$ on within one carrier period? Answer in $\mu$s.`, kind: 'numeric', answer: '109.375', tol: 0.01,
          hints: [S`At the peak the reference equals $m_a$.`, S`On-fraction $d = (1 + v^*)/2$, carrier period $T_c = 1/f_c$.`, S`$d = (1 + 0.75)/2 = 0.875$; $T_c = 125\ \mu$s.`],
          walkthrough: [
            { type: 'text', html: S`<p>We find the on-fraction at $v^* = m_a$ and multiply by the carrier period.</p>` },
            { type: 'derive', colors: BIP, steps: [
              { kind: 'sub', label: S`$d = (v^* + 1)/2$ with $v^* = 0.75$`, from: S`d = \frac{\T{vs-x}{v^*} + 1}{2}\qquad v^* = \T{vs-1}{0.75}`, to: S`d = \frac{\T{vs-1}{0.75} + 1}{2}`, arrows: { 'vs-1': '' }, why: 'At the peak the reference is m_a.' },
              { kind: 'calc', label: 'Add, then halve', to: S`d = \frac{1.75}{2} = 0.875`, why: S`$0.75 + 1 = 1.75$.` },
              { kind: 'calc', label: S`$T_c = 1/f_c$`, from: S`T_c = \frac{1}{f_c}`, to: S`T_c = \frac{1}{8000\text{ Hz}} = 125\ \mu\text{s}`, why: S`$1/8000 = 0.000\,125$ s.` },
              { kind: 'result', label: S`$t_{on} = d\,T_c$`, from: S`t_{on} = d\,T_c`, to: S`t_{on} = 0.875\cdot 125 = 109.375\ \mu\text{s}`, why: S`$S_2, S_3$ are on for the remaining $15.625\ \mu$s.` },
            ] },
          ] },
        { label: '(e)', prompt: S`At $\omega t = 30^\circ$ the reference is $v^* = m_a\sin 30^\circ$. For how long is $S_1, S_4$ on in that carrier period? Answer in $\mu$s.`, kind: 'numeric', answer: '85.9375', tol: 0.01,
          hints: [S`$\sin 30^\circ = 0.5$.`, S`$v^* = 0.375$, $d = (1 + 0.375)/2$.`, S`$d = 0.6875$; multiply by $T_c = 125\ \mu$s.`],
          walkthrough: [{ do: S`$v^* = 0.75\cdot\sin 30^\circ = 0.75\cdot 0.5 = 0.375$`, why: 'The reference at that instant.' }, { do: S`$d = \dfrac{0.375 + 1}{2} = 0.6875$`, why: 'On-fraction of S1, S4.' }, { do: S`$t_{on} = 0.6875\cdot 125 = 85.94\ \mu$s`, why: 'Times the carrier period.' }] },
        { label: '(f)', prompt: S`Local average of $v_{AB}$ over that carrier period, in V.`, kind: 'numeric', answer: '180', tol: 0.01,
          hints: [S`$v_{av} = (2d - 1)\,V_{DC} = v^*\,V_{DC}$.`, S`$0.375\cdot 480$.`],
          walkthrough: [{ do: S`$v_{av} = (2d - 1)\,V_{DC}$`, why: S`$+V_{DC}$ for $d$, $-V_{DC}$ for $1 - d$.` }, { do: S`$v_{av} = (2\cdot 0.6875 - 1)\cdot 480 = 0.375\cdot 480$`, why: S`$2d - 1 = v^*$.` }, { do: S`$v_{av} = 180$ V $= 360\sin 30^\circ$`, why: 'The local average follows the fundamental.' }] },
        { label: '(g)', kind: 'writeup', prompt: S`Describe the three waveform sketches of Exercise 6.1(b) for this inverter: the carrier and reference, the switching sequences of both pairs, and the output voltage, with values labelled.` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 2: bipolar SPWM' },
        { type: 'text', content: 'First we find the modulation indices from the target amplitude and the two frequencies.' },
        { type: 'equation', content: S`m_a = \frac{V_1}{V_{DC}} = \frac{360}{480} = 0.75,\qquad m_f = \frac{f_c}{f} = \frac{8000}{50} = 160` },
        { type: 'text', content: '- **Carrier and reference:** a triangle between $-1$ and $+1$ with period $T_c = 125\\ \\mu$s, and a sine of amplitude $0.75$ and period $20$ ms (160 carrier periods per sine period; a sketch shows fewer).\n- **Switching sequences:** $S_1, S_4$ are 1 while $v^* \\ge v_c$, else 0; $S_2, S_3$ are the complement. The $S_1, S_4$ pulses are widest at the positive peak ($87.5\\ \\%$ of $T_c$) and narrowest at the negative peak ($12.5\\ \\%$).\n- **Output:** $v_{AB}$ jumps between $+480$ V and $-480$ V; its fundamental is a sine of amplitude $360$ V at 50 Hz.' },
        { type: 'text', content: 'Within one carrier period the on-fraction of $S_1, S_4$ is $d = (1 + v^*)/2$, so the local average is $(2d - 1)V_{DC} = v^* V_{DC}$.' },
        { type: 'equation', content: S`d_{peak} = \frac{1 + 0.75}{2} = 0.875,\qquad t_{on} = 0.875\cdot 125\ \mu\text{s} = 109.4\ \mu\text{s}` },
      ],
    },
    {
      id: 'a3-unipolar-svpwm',
      title: 'Problem 3 — Unipolar, multicarrier and space-vector PWM',
      difficulty: 'core',
      examples: ['unipolar-multilevel', 'space-vector'],
      statement: S`<p>(i) A full-bridge inverter uses unipolar SPWM with $f_c = 2.5$ kHz and $f = 50$ Hz. (ii) A nine-level modular multilevel converter uses multicarrier PWM. (iii) A three-phase inverter with $V_{DC} = 700$ V uses space-vector PWM with $T_s = 125\ \mu$s; at one instant the reference vector is at $250^\circ$ and the active vectors get $T_1 = 40\ \mu$s and $T_2 = 35\ \mu$s.</p>`,
      parts: [
        { label: '(a)', prompt: S`(i) Which output voltages does the unipolar full bridge give?`, kind: 'choice', choices: [S`$\pm V_{DC}$ only`, S`$+V_{DC}$, $0$, $-V_{DC}$`, S`$\pm V_{DC}/2$`, S`$0$ and $+V_{DC}$ only`], answer: 1,
          hints: ['Look at the states with both upper or both lower switches on.', S`Both legs on the same rail gives $v_{AB} = 0$.`] },
        { label: '(b)', prompt: S`(i) Frequency of the first harmonic cluster, in Hz.`, kind: 'numeric', answer: '5000', tol: 0.01,
          hints: [S`Unipolar PWM: the first harmonics sit near $2m_f$.`, S`$m_f = 2500/50 = 50$; $f_h = 2m_f f$.`],
          walkthrough: [{ do: S`$m_f = \dfrac{f_c}{f} = \dfrac{2500}{50} = 50$`, why: 'Frequency modulation ratio.' }, { do: S`$f_h = 2\,m_f\,f = 2\cdot 50\cdot 50$`, why: 'Unipolar: around harmonic order 2m_f.' }, { do: S`$f_h = 5000$ Hz`, why: S`Twice the carrier frequency (bipolar: $2500$ Hz).` }] },
        { label: '(c)', prompt: S`(ii) Number of carriers.`, kind: 'numeric', answer: '8', tol: 0.01,
          hints: [S`An $N$-level inverter needs one carrier fewer than levels.`, S`$N - 1 = 9 - 1$.`],
          walkthrough: [{ do: S`$n_c = N - 1$`, why: 'One comparison between each pair of neighbouring levels.' }, { do: S`$n_c = 9 - 1$`, why: S`$N = 9$.` }, { do: S`$n_c = 8$`, why: 'Eight carriers.' }] },
        { label: '(d)', prompt: S`(ii) With phase-shifted PWM, the phase shift between neighbouring carriers, in degrees.`, kind: 'numeric', answer: '45', tol: 0.01,
          hints: [S`Spread the carriers evenly over $360^\circ$.`, S`$360^\circ/(N - 1) = 360^\circ/8$.`],
          walkthrough: [{ do: S`$\Delta\varphi = \dfrac{360^\circ}{N - 1}$`, why: 'PS-PWM.' }, { do: S`$\Delta\varphi = \dfrac{360^\circ}{8}$`, why: 'From (c).' }, { do: S`$\Delta\varphi = 45^\circ$`, why: 'Arithmetic.' }] },
        { label: '(e)', prompt: S`(iii) Which sector and active vectors does the reference at $250^\circ$ use?`, kind: 'choice', choices: ['Sector IV: V4 (011), V5 (001)', 'Sector V: V5 (001), V6 (101)', 'Sector VI: V6 (101), V1 (100)', 'Sector III: V3 (010), V4 (011)'], answer: 1,
          hints: [S`Sectors are $60^\circ$ wide, starting with sector I at $0^\circ$–$60^\circ$.`, S`Sector V covers $240^\circ$–$300^\circ$, between V5 at $240^\circ$ and V6 at $300^\circ$.`] },
        { label: '(f)', prompt: S`(iii) Zero-vector time $T_0$, in $\mu$s.`, kind: 'numeric', answer: '50', tol: 0.01,
          hints: [S`The zero vectors fill the rest of the switching period.`, S`$T_0 = T_s - (T_1 + T_2) = 125 - (40 + 35)$.`],
          walkthrough: [{ do: S`$T_0 = T_s - (T_1 + T_2)$`, why: 'Time left for 000 and 111.' }, { do: S`$T_0 = 125 - 75$`, why: S`$40 + 35 = 75$.` }, { do: S`$T_0 = 50\ \mu$s`, why: 'Arithmetic.' }] },
        { label: '(g)', prompt: S`(iii) Largest phase amplitude with SV-PWM, in V.`, kind: 'numeric', answer: '700/sqrt(3)', tol: 0.01,
          hints: [S`SV-PWM reaches the circle inside the hexagon.`, S`$V_{SV} = V_{DC}/\sqrt3 = 700/1.732$.`],
          walkthrough: [{ do: S`$V_{SV} = \dfrac{V_{DC}}{\sqrt3}$`, why: 'The inscribed circle of the hexagon.' }, { do: S`$V_{SV} = \dfrac{700}{1.732}$`, why: S`$V_{DC} = 700$ V.` }, { do: S`$V_{SV} = 404.1$ V (SPWM: $350$ V)`, why: S`$404.1/350 = 1.155$.` }] },
      ],
    },
    {
      id: 'a4-control-modes',
      title: 'Problem 4 — Controlling a backup battery inverter (Exercise 6.2d type)',
      difficulty: 'core',
      examples: ['cascaded-modes', 'control-loops'],
      statement: S`<p>A school has rooftop PV with a DC-DC converter, a battery, and a battery inverter on its 230 V / 50 Hz bus, and a switch to the utility grid. The inverter uses cascaded control with a PI controller in the outer loop.</p>`,
      parts: [
        { label: '(a)', prompt: 'The grid switch opens during an outage. Which variable must the battery inverter control?', kind: 'choice', choices: ['Its output current', 'Its output voltage (230 V, 50 Hz)', 'The PV panel current', 'Nothing'], answer: 1,
          hints: ['With the grid gone, who sets the bus voltage?', 'The inverter must form the grid: it acts as the voltage source.'] },
        { label: '(b)', prompt: 'The grid is connected and the battery is used to save energy cost. Which variable does the inverter control?', kind: 'choice', choices: ['Its output voltage', 'Its output current (and so its power)', 'The grid frequency', 'The PV panel voltage'], answer: 1,
          hints: ['The utility already fixes the bus voltage.', 'It follows the grid voltage and sets how much current, and so power, it delivers.'] },
        { label: '(c)', prompt: S`The outer loop sees a constant error $E = 0.4$ V. With $K_p = 0.2\ \tfrac{1}{\text{V}}$ and $K_i = 30\ \tfrac{1}{\text{V s}}$, what is the PI output after $t = 5$ ms?`, kind: 'numeric', answer: '0.14', tol: 0.01,
          hints: [S`With a constant error, $u = K_p E + K_i E t$.`, S`P part $0.2\cdot 0.4$; I part $30\cdot 0.4\cdot 0.005$.`, S`$0.08 + 0.06$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We use the PI law for a constant error and substitute.</p>` },
            { type: 'derive', colors: PIC, steps: [
              { kind: 'sub', label: 'Put the values in', from: S`u = \T{Kp-x}{K_p}\,\T{E-x}{E} + \T{Ki-x}{K_i}\,\T{E-y}{E}\,\T{t-x}{t}\qquad K_p = \T{Kp-1}{0.2},\ K_i = \T{Ki-1}{30},\ E = \T{E-1}{0.4},\ t = \T{t-1}{0.005}`,
                to: S`u = \T{Kp-1}{0.2}\cdot\T{E-1}{0.4} + \T{Ki-1}{30}\cdot\T{E-2}{0.4}\cdot\T{t-1}{0.005}`, map: { 'E-1': ['E-1', 'E-2'] }, arrows: { 'Kp-1': '', 'Ki-1': '', 'E-1': '', 't-1': '' }, why: S`$5$ ms $= 0.005$ s.` },
              { kind: 'calc', label: 'P part', to: S`u = 0.08 + 30\cdot 0.4\cdot 0.005`, why: S`$0.2\cdot 0.4 = 0.08$.` },
              { kind: 'calc', label: 'I part', to: S`u = 0.08 + 0.06`, why: S`$30\cdot 0.4 = 12$, $12\cdot 0.005 = 0.06$.` },
              { kind: 'result', label: 'Add', to: S`u = 0.14`, why: 'The I part keeps growing while the error remains.' },
            ] },
          ] },
        { label: '(d)', prompt: S`The outer voltage loop settles in $8$ ms. Slowest allowed inner current loop response (5 times faster), in ms.`, kind: 'numeric', answer: '1.6', tol: 0.01,
          hints: ['The inner loop is tuned 5–10 times faster than the outer loop.', S`$t_o/5 = 8/5$.`],
          walkthrough: [{ do: S`$t_{i,max} = \dfrac{t_o}{5}$`, why: 'Five times faster is the slow end of the rule.' }, { do: S`$t_{i,max} = \dfrac{8}{5}$`, why: S`$t_o = 8$ ms.` }, { do: S`$t_{i,max} = 1.6$ ms (fast end: $0.8$ ms)`, why: 'Arithmetic.' }] },
        { label: '(e)', kind: 'writeup', prompt: 'Explain in a few sentences, as in Exercise 6.2(d), which variable each converter controls in island mode and in grid-connected mode, and why.' },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 4: control variables' },
        { type: 'text', content: 'During an outage the grid switch is open, so nothing else sets the voltage of the school bus. The battery inverter must provide regulated 230 V / 50 Hz mains voltage: its controlled variable is its **output voltage** (island mode, grid-forming).' },
        { type: 'text', content: 'With the grid connected, the utility fixes the bus voltage through the transformer; two voltage controllers on one bus would fight. The battery inverter therefore runs **current-controlled**: it controls its output current, and so the power it delivers (grid-connected mode, grid-following).' },
        { type: 'text', content: 'In both modes the PV DC-DC converter controls the voltage at the panels.' },
        { type: 'equation', content: S`u = K_pE + K_iEt = 0.2\cdot 0.4 + 30\cdot 0.4\cdot 0.005 = 0.14` },
      ],
    },
  ],
};
