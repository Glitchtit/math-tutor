// Power Electronics (EE.PEE.210) — Lecture 6: DC-AC converters (inverters), with Exercise 5 (a)(b).
// Numbers computed in the scratchpad (pe-l6-numbers.py); figures checked by rendering them (pe-l6/render.mjs).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Horizontal parts are 60 px long, vertical parts 60 px tall.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resHr = (x, y) => `M${x + 60} ${y}h-10l-4 -8l-8 16l-8 -16l-8 16l-8 -16l-4 8h-10`; // the same resistor, traced right to left
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const indH = (x, y) => `M${x} ${y}h10a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0h10`;
const indV = (x, y) => `M${x} ${y}v10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10v10`;
const capV = (x, y) => `M${x} ${y}v25M${x - 12} ${y + 25}h24M${x - 12} ${y + 35}h24M${x} ${y + 35}v25`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const acsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><path class="sch" d="M${cx - 9} ${cy}c3 -9 6 -9 9 0s6 9 9 0"/>`;
const term = (x, y, name) => `<circle class="sch" cx="${x}" cy="${y}" r="4"/><text class="sch-t" x="${x + 8}" y="${y + 5}">${name}</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/>`;
// A switch, vertical, 60 px tall from (x, y): closed (on) or with its blade open; label to the right.
const sw = (x, y, on, lab) => `<path class="sch" d="M${x} ${y}v18M${x} ${y + 42}v18${on ? `M${x} ${y + 18}V${y + 42}` : `M${x} ${y + 42}L${x - 14} ${y + 21}`}"/><circle class="sch" cx="${x}" cy="${y + 18}" r="2.5"/><circle class="sch" cx="${x}" cy="${y + 42}" r="2.5"/>${txt(x + 9, y + 36, lab)}`;
// A diode, vertical, 60 px tall from (x, y), conducting upwards (anode at the bottom, cathode at the top).
const diode = (x, y1, y2) => { const m = (y1 + y2) / 2; return `<path class="sch" d="M${x} ${y1}V${m - 8}M${x - 9} ${m - 8}h18M${x} ${m - 8}l-9 15h18zM${x} ${m + 7}V${y2}"/>`; };
// small filled arrowheads along a current path: r, l, u, d
const arr = (x, y, d) => {
  const p = { r: [[-5, -5], [5, 0], [-5, 5]], l: [[5, -5], [-5, 0], [5, 5]], u: [[-5, 5], [0, -5], [5, 5]], d: [[-5, -5], [0, 5], [5, -5]] }[d];
  return `<polygon class="fa" points="${p.map(([a, b]) => `${x + a},${y + b}`).join(' ')}"/>`;
};
// an inverter block: a box with = top left, ~ bottom right and a diagonal
const invBox = (x, y, w = 60, h = 50) => `<rect class="sch" x="${x}" y="${y}" width="${w}" height="${h}"/><path class="sch" d="M${x} ${y + h}L${x + w} ${y}M${x + 8} ${y + 12}h14M${x + 8} ${y + 18}h14M${x + w - 24} ${y + h - 12}c3 -6 5 -6 7 0s4 6 7 0"/>`;

// ── Two-level half-bridge: source, split capacitors C1/C2 with midpoint n, one leg S1/S2, load R from n to a.
function hbSvg(state, aria) {
  const hot = state === 1 ? `<path class="hot" d="M120 65V30H240V115H210 ${resHr(150, 115)} M150 115H120V75"/>${arr(180, 30, 'r')}${arr(240, 60, 'd')}${arr(136, 115, 'l')}`
    : state === 2 ? `<path class="hot" d="M120 155V115H150 ${resH(150, 115)} M210 115H240V200H120V165"/>${arr(136, 115, 'r')}${arr(240, 170, 'd')}${arr(180, 200, 'l')}` : '';
  return `<svg viewBox="-16 0 346 225" role="img" aria-label="${aria}">
  <path class="sch" d="M50 30V97M50 133V200M50 30H240M50 200H240M120 30V40M120 100V130M120 190V200M240 90V140M120 115H150M210 115H240"/>
  <path class="sch" d="${capV(120, 40)} ${capV(120, 130)} ${resH(150, 115)}"/>${vsrc(50, 115)}
  ${sw(240, 30, state === 1, 'S1')}${sw(240, 140, state === 2, 'S2')}
  ${dot(120, 30)}${dot(120, 200)}${dot(120, 115)}${dot(240, 115)}
  ${txt(-12, 120, 'V_dc')}${txt(138, 74, 'C1')}${txt(138, 164, 'C2')}${txt(104, 136, 'n')}${txt(248, 120, 'a')}${txt(174, 98, 'R')}
  ${txt(146, 140, '−', 'sch-m')}${txt(206, 140, '+', 'sch-m')}${txt(166, 144, 'v_o', 'sch-m')}
  ${hot}
</svg>`;
}

// ── Two-level full-bridge (H-bridge): legs S1/S3 (point a) and S2/S4 (point b), load R from a to b.
function fbSvg(state, aria) {
  const hot = state === 1 ? `<path class="hot" d="M50 97V30H130V115H150 ${resH(150, 115)} M210 115H240V200H50V133"/>${arr(90, 30, 'r')}${arr(130, 60, 'd')}${arr(140, 115, 'r')}${arr(240, 170, 'd')}${arr(140, 200, 'l')}`
    : state === 2 ? `<path class="hot" d="M50 97V30H240V115H210 ${resHr(150, 115)} M150 115H130V200H50V133"/>${arr(185, 30, 'r')}${arr(240, 60, 'd')}${arr(140, 115, 'l')}${arr(130, 170, 'd')}${arr(90, 200, 'l')}` : '';
  return `<svg viewBox="-16 0 346 225" role="img" aria-label="${aria}">
  <path class="sch" d="M50 30V97M50 133V200M50 30H240M50 200H240M130 90V140M240 90V140M130 115H150M210 115H240"/>
  <path class="sch" d="${resH(150, 115)}"/>${vsrc(50, 115)}
  ${sw(130, 30, state === 1, 'S1')}${sw(240, 30, state === 2, 'S2')}${sw(130, 140, state === 2, 'S3')}${sw(240, 140, state === 1, 'S4')}
  ${dot(130, 30)}${dot(130, 200)}${dot(130, 115)}${dot(240, 115)}
  ${txt(-12, 120, 'V_dc')}${txt(114, 120, 'a')}${txt(250, 120, 'b')}${txt(174, 98, 'R')}
  ${txt(146, 140, '+', 'sch-m')}${txt(206, 140, '−', 'sch-m')}${txt(166, 144, 'v_o', 'sch-m')}
  ${hot}
</svg>`;
}

// ── Full-bridge as a rectifier: transistors off, current through the anti-parallel diodes D1 and D4 into C.
const swd = (x, y, lab, dl) => `${sw(x, y, false, '')}${txt(x - 36, y + 36, lab)}<path class="sch" d="M${x} ${y + 6}H${x + 26}M${x} ${y + 54}H${x + 26}"/>${diode(x + 26, y + 6, y + 54)}${txt(x + 36, y + 34, dl, 'sch-m')}`;
const RECT_SVG_BODY = (aria) => `<svg viewBox="0 0 380 225" role="img" aria-label="${aria}">
  <path class="sch" d="M60 30V65M60 125V200M60 30H260M60 200H260M130 90V140M260 90V140M130 115H170M230 115H260"/>
  <path class="sch" d="${capV(60, 65)}"/>${acsrc(200, 115)}<path class="sch" d="M170 115H182M218 115H230"/>
  ${swd(130, 30, 'S1', 'D1')}${swd(260, 30, 'S2', 'D2')}${swd(130, 140, 'S3', 'D3')}${swd(260, 140, 'S4', 'D4')}
  ${dot(130, 30)}${dot(130, 200)}${dot(130, 115)}${dot(260, 115)}
  ${txt(30, 100, 'C')}${txt(184, 92, 'v_ac')}${txt(114, 120, 'a')}${txt(300, 120, 'b')}
  <path class="hot" d="M182 115H130V84H156V36H130V30H60V90M60 100V200H260V194H286V146H260V115H218"/>${arr(155, 115, 'l')}${arr(156, 66, 'u')}${arr(100, 30, 'l')}${arr(200, 200, 'r')}${arr(286, 176, 'u')}
</svg>`;

// ── Three-phase two-level inverter with a star (Y) load: legs a (S1/S4), b (S2/S5), c (S3/S6).
function tpSvg(st, aria) {
  const [A, B, C] = st || [null, null, null];
  const hot = st ? (() => {
    // the phase on the + rail feeds the star point, the others return to the − rail (only states with one phase up are drawn)
    return `<path class="hot" d="M50 97V30H130V110H350 ${resH(350, 110)} M410 110V160 ${resHr(350, 135)} M350 135H210V240 ${resHr(350, 160)} M350 160H290V240H50V133"/>${arr(90, 30, 'r')}${arr(130, 70, 'd')}${arr(250, 110, 'r')}${arr(280, 135, 'l')}${arr(320, 160, 'l')}${arr(210, 210, 'd')}${arr(290, 210, 'd')}${arr(120, 240, 'l')}`;
  })() : '';
  return `<svg viewBox="-16 0 476 260" role="img" aria-label="${aria}">
  <path class="sch" d="M50 30V97M50 133V240M50 30H290M50 240H290M130 90V180M210 90V180M290 90V180M130 110H350M210 135H350M290 160H350M410 110V160"/>
  <path class="sch" d="${resH(350, 110)} ${resH(350, 135)} ${resH(350, 160)}"/>${vsrc(50, 115)}
  ${sw(130, 30, A === 1, 'S1')}${sw(210, 30, B === 1, 'S2')}${sw(290, 30, C === 1, 'S3')}
  ${sw(130, 180, A === 0, 'S4')}${sw(210, 180, B === 0, 'S5')}${sw(290, 180, C === 0, 'S6')}
  ${dot(130, 30)}${dot(210, 30)}${dot(130, 240)}${dot(210, 240)}${dot(130, 110)}${dot(210, 135)}${dot(290, 160)}${dot(410, 135)}
  ${txt(-12, 120, 'V_dc')}${txt(116, 106, 'a')}${txt(196, 131, 'b')}${txt(276, 156, 'c')}${txt(418, 140, 'N')}
  ${txt(372, 96, 'R')}
  ${hot}
</svg>`;
}

// ── Equivalent circuit of state 1 0 0: R (phase a) in series with R ∥ R (phases b and c).
const EQ_SVG_BODY = (aria) => `<svg viewBox="-16 0 346 225" role="img" aria-label="${aria}">
  <path class="sch" d="M50 30V97M50 133V200M50 30H180V40M180 100V110M150 110H210M150 110V120M210 110V120M150 180V190M210 180V190M150 190H210M180 190V200H50"/>
  <path class="sch" d="${resV(180, 40)} ${resV(150, 120)} ${resV(210, 120)}"/>${vsrc(50, 115)}${dot(180, 110)}${dot(180, 190)}
  ${txt(-12, 120, 'V_dc')}${txt(196, 64, 'R_a')}${txt(108, 156, 'R_b')}${txt(224, 156, 'R_c')}${txt(190, 128, 'N', 'sch-m')}
  ${txt(166, 50, '+', 'sch-m')}${txt(166, 104, '−', 'sch-m')}${txt(196, 92, 'v_aN', 'sch-m')}
</svg>`;

// ── Three-level NPC half-bridge: C1/C2 with midpoint n, S1–S4 stacked, clamp diodes D1, D2, load R from a to n.
function npcSvg(state, aria) {
  const on = { 1: [1, 1, 0, 0], 2: [0, 1, 0, 0] }[state] || [0, 0, 0, 0];
  const hot = state === 1 ? `<path class="hot" d="M120 85V30H270V165H320 ${resV(320, 165)} M120 165V95"/>${arr(195, 30, 'r')}${arr(270, 75, 'd')}${arr(300, 165, 'r')}${arr(120, 130, 'u')}`
    : state === 2 ? `<path class="hot" d="M120 165H210V90H270V165H320 ${resV(320, 165)}"/>${arr(165, 165, 'r')}${arr(210, 125, 'u')}${arr(270, 130, 'd')}${arr(300, 165, 'r')}` : '';
  return `<svg viewBox="-16 0 396 320" role="img" aria-label="${aria}">
  <path class="sch" d="M50 30V147M50 183V300M50 30H270M50 300H270M120 30V60M120 120V210M120 270V300M120 165H210M210 90H270M210 240H270M270 150V180M270 165H320"/>
  <path class="sch" d="${capV(120, 60)} ${capV(120, 210)} ${resV(320, 165)}"/>${diode(210, 90, 165)}${diode(210, 165, 240)}${vsrc(50, 165)}
  ${sw(270, 30, on[0], 'S1')}${sw(270, 90, on[1], 'S2')}${sw(270, 180, on[2], 'S3')}${sw(270, 240, on[3], 'S4')}
  ${term(320, 236, 'n')}
  ${dot(120, 30)}${dot(120, 300)}${dot(120, 165)}${dot(210, 165)}${dot(270, 90)}${dot(270, 240)}${dot(270, 165)}
  ${txt(-12, 170, 'V_dc')}${txt(138, 94, 'C1')}${txt(138, 244, 'C2')}${txt(104, 186, 'n')}${txt(170, 134, 'D1')}${txt(170, 210, 'D2')}${txt(278, 160, 'a')}${txt(334, 200, 'R')}
  ${hot}
</svg>`;
}

// ── Conceptual leg selectors: a leg connects its output to one of k DC levels (2, 3 or many).
function selector(x0, k, pos, lab) {
  const ys = Array.from({ length: k }, (_, i) => 40 + (i * 140) / (k - 1));
  const py = ys[pos];
  return `<path class="sch" d="M${x0} 40V180"/>${ys.map((y) => `<path class="sch" d="M${x0} ${y}H${x0 + 30}"/><circle class="sch" cx="${x0 + 34}" cy="${y}" r="4"/>`).join('')}
  <path class="sch" d="M${x0 + 80} 110L${x0 + 38} ${py}M${x0 + 80} 110H${x0 + 100}"/><circle class="sch" cx="${x0 + 80}" cy="110" r="3"/>${txt(x0 + 10, 210, lab)}`;
}
const SEL_SVG_BODY = (aria) => `<svg viewBox="0 0 460 225" role="img" aria-label="${aria}">
  ${selector(20, 2, 0, '2-level')}${txt(4, 36, '+', 'sch-m')}${txt(4, 186, '−', 'sch-m')}
  ${selector(170, 3, 1, '3-level')}${txt(154, 36, '+', 'sch-m')}${txt(154, 115, '0', 'sch-m')}${txt(154, 186, '−', 'sch-m')}
  ${selector(320, 8, 2, 'multilevel')}${txt(304, 36, '+', 'sch-m')}${txt(304, 186, '−', 'sch-m')}
</svg>`;

// ── 3L full-bridge as two three-position legs a and b (each picks +V_dc/2, 0 or −V_dc/2), the load R between them.
function selectorR(x0, k, pos, lab) {
  const ys = Array.from({ length: k }, (_, i) => 40 + (i * 140) / (k - 1));
  return `<path class="sch" d="M${x0 + 100} 40V180"/>${ys.map((y) => `<path class="sch" d="M${x0 + 100} ${y}H${x0 + 70}"/><circle class="sch" cx="${x0 + 66}" cy="${y}" r="4"/>`).join('')}
  <path class="sch" d="M${x0 + 20} 110L${x0 + 62} ${ys[pos]}M${x0 + 20} 110H${x0}"/><circle class="sch" cx="${x0 + 20}" cy="110" r="3"/>${txt(x0 + 40, 210, lab)}`;
}
function fb3Svg(pa, pb, aria) {
  return `<svg viewBox="0 0 390 225" role="img" aria-label="${aria}">
  ${selector(30, 3, pa, 'leg a')}${txt(4, 45, '+', 'sch-m')}${txt(4, 115, '0', 'sch-m')}${txt(4, 186, '−', 'sch-m')}
  ${selectorR(240, 3, pb, 'leg b')}${txt(352, 45, '+', 'sch-m')}${txt(352, 115, '0', 'sch-m')}${txt(352, 186, '−', 'sch-m')}
  <path class="sch" d="M130 110H165M225 110H240 ${resH(165, 110)}"/>${txt(190, 96, 'R')}${txt(112, 100, 'a')}${txt(262, 100, 'b')}
</svg>`;
}

// ── One phase leg of a modular multilevel converter: N submodules and an arm inductor per arm.
const MMC_SVG_BODY = (aria) => {
  const sm = (y, lab) => `<rect class="sch" x="170" y="${y}" width="60" height="24"/>${txt(178, y + 17, lab, 'sch-m')}`;
  return `<svg viewBox="-16 0 376 375" role="img" aria-label="${aria}">
  <path class="sch" d="M60 20V172M60 208V360M60 20H200V30M200 54V64M200 124V130M200 250V256M200 316V326M200 350V360H60M200 190H300"/>
  <path class="grid" d="M200 88V100M200 280V292"/>
  ${sm(30, 'SM-1')}${sm(64, 'SM-2')}${sm(100, 'SM-N')}<path class="sch" d="${indV(200, 130)} ${indV(200, 190)}"/>
  ${sm(256, 'SM-N')}${sm(292, 'SM-2')}${sm(326, 'SM-1')}
  ${vsrc(60, 190)}${dot(200, 190)}${term(300, 190, 'A')}
  ${txt(-6, 196, 'V_dc')}${txt(214, 166, 'L_arm', 'sch-m')}${txt(214, 222, 'L_arm', 'sch-m')}${txt(244, 70, 'upper arm', 'sch-m')}${txt(244, 312, 'lower arm', 'sch-m')}
</svg>`;
};


// ── Overview figures
const CONV_SVG = `<svg viewBox="-16 -14 450 200" role="img" aria-label="DC to AC conversion: a DC source V_dc feeds an inverter block, which feeds an AC side v_ac. The arrow above, pointing from DC to AC, is labelled inversion; the arrow below, pointing back from AC to DC, is labelled rectification.">
  <path class="sch" d="M50 67V40H170M50 103V130H170M250 40H360V67M250 130H360V103"/>${vsrc(50, 85)}${invBox(170, 30, 80, 110)}${acsrc(360, 85)}
  <path class="sa" style="stroke-width:2;fill:none" d="M130 4H290"/><polygon class="fa" points="290,-1 300,4 290,9"/>${txt(170, -2, 'inversion', 'ca')}
  <path class="sb" style="stroke-width:2;fill:none" d="M300 164H140"/><polygon class="fb" points="140,159 130,164 140,169"/>${txt(152, 184, 'rectification', 'cb')}
  ${txt(-12, 90, 'V_dc')}${txt(386, 90, 'v_ac')}${txt(40, 26, 'DC')}${txt(350, 26, 'AC')}
</svg>`;

const FLOW_SVG = `<svg viewBox="-10 0 460 170" role="img" aria-label="Two-bus system: bus 1 with voltage V1 at angle delta 1 on the left, bus 2 with voltage V2 at angle delta 2 on the right, joined by a line reactance X_L. The arrow P shows active power flowing from bus 1 to bus 2.">
  <path class="sch" d="M90 72V40H170M230 40H340V72M90 108V140H340V108"/><path class="sch" d="${indH(170, 40)}"/>${acsrc(90, 90)}${acsrc(340, 90)}
  ${txt(184, 26, 'X_L')}${txt(-6, 96, 'V1∠δ1')}${txt(366, 96, 'V2∠δ2')}${txt(66, 164, 'bus 1')}${txt(316, 164, 'bus 2')}
  <path class="sa" style="stroke-width:2;fill:none" d="M190 70H250"/><polygon class="fa" points="250,65 260,70 250,75"/>${txt(212, 94, 'P', 'ca')}
</svg>`;

const VSI_SVG = `<svg viewBox="-16 0 456 260" role="img" aria-label="Top: voltage source inverter, VSI: DC source V_dc with a large DC-link capacitor C_DC across it, then the inverter block and a load. Bottom: current source inverter, CSI: DC source with a large series inductor L_DC, then the inverter block and a load.">
  <path class="sch" d="M50 42V30H170M50 78V90H170M230 30H300M230 90H300"/><path class="sch" d="${capV(110, 30)} ${resV(300, 30)}"/>${vsrc(50, 60)}${invBox(170, 25, 60, 70)}${dot(110, 30)}${dot(110, 90)}
  ${txt(-12, 66, 'V_dc')}${txt(126, 66, 'C_DC')}${txt(318, 66, 'VSI')}
  <path class="sch" d="M50 172V160H80M140 160H170M50 208V220H170M230 160H300M230 220H300"/><path class="sch" d="${indH(80, 160)} ${resV(300, 160)}"/>${vsrc(50, 190)}${invBox(170, 155, 60, 70)}
  ${txt(-12, 196, 'V_dc')}${txt(92, 146, 'L_DC')}${txt(318, 196, 'CSI')}
</svg>`;

// ── Practical half-bridge module: one leg; two legs make a full bridge, three a three-phase bridge.
const leg = (x, y) => `${sw(x, y, false, '')}${sw(x, y + 60, false, '')}<path class="sch" d="M${x} ${y + 60}H${x + 20}"/>${dot(x, y + 60)}`;
const MODULE_SVG = `<svg viewBox="0 0 460 190" role="img" aria-label="Building blocks: one half-bridge module is one leg of two switches; two modules make a full bridge; three modules make a three-phase bridge.">
  <path class="sch" d="M40 20H60M40 140H60"/>${leg(50, 20)}${txt(20, 176, '1 module')}
  <path class="sch" d="M150 20H240M150 140H240"/>${leg(170, 20)}${leg(220, 20)}${txt(140, 176, '2: full bridge')}
  <path class="sch" d="M300 20H440M300 140H440"/>${leg(320, 20)}${leg(370, 20)}${leg(420, 20)}${txt(310, 176, '3: three-phase')}
</svg>`;

// ── AC-side filters
const gnd = (x, y) => `<path class="sch" d="M${x - 12} ${y}h24M${x - 8} ${y + 5}h16M${x - 4} ${y + 10}h8"/>`;
const LPF_SVG = `<svg viewBox="-16 0 476 110" role="img" aria-label="An inverter connected to the AC grid through a low-pass filter: DC source V_dc, inverter block, LPF block, grid voltage v_ac.">
  <path class="sch" d="M68 55H120M180 55H230M310 55H372"/>${vsrc(50, 55)}${invBox(120, 30, 60, 50)}<rect class="sch" x="230" y="35" width="80" height="40"/>${txt(250, 61, 'LPF')}${acsrc(390, 55)}
  ${txt(-12, 30, 'V_dc')}${txt(370, 100, 'v_ac')}
</svg>`;
const FILTER_SVG = `<svg viewBox="0 0 440 330" role="img" aria-label="Three low-pass filters between the inverter and the grid. L-type: one series inductor L. LC-type: series inductor L and shunt capacitor C. LCL-type: inductor L1, shunt capacitor C, inductor L2.">
  ${invBox(10, 20, 50, 40)}<path class="sch" d="M60 40H90M150 40H302"/><path class="sch" d="${indH(90, 40)}"/>${acsrc(320, 40)}${txt(108, 26, 'L')}${txt(350, 46, 'L-type')}
  ${invBox(10, 120, 50, 40)}<path class="sch" d="M60 140H90M150 140H302"/><path class="sch" d="${indH(90, 140)} ${capV(190, 140)}"/>${gnd(190, 200)}${dot(190, 140)}${acsrc(320, 140)}${txt(108, 126, 'L')}${txt(206, 180, 'C')}${txt(350, 146, 'LC-type')}
  ${invBox(10, 220, 50, 40)}<path class="sch" d="M60 240H90M150 240H220M280 240H302"/><path class="sch" d="${indH(90, 240)} ${indH(220, 240)} ${capV(185, 240)}"/>${gnd(185, 300)}${dot(185, 240)}${acsrc(320, 240)}${txt(104, 226, 'L1')}${txt(234, 226, 'L2')}${txt(200, 280, 'C')}${txt(350, 246, 'LCL-type')}
</svg>`;

// ── Circuit figures (built by the generators above)
const HB_SVG = hbSvg(0, 'Two-level half-bridge inverter: DC source V_dc; two equal capacitors C1 and C2 in series across it, meeting at the midpoint n; one leg of two switches, S1 on top and S2 at the bottom, meeting at point a; the load R between n and a, with v_o positive at a.');
const HB1_SVG = hbSvg(1, 'Half-bridge, state 1: S1 is on, S2 off. Current leaves the top of capacitor C1, runs along the top rail and down through S1 to point a, then through the load R from a to n and back to C1. The output voltage v_o equals the voltage of C1.');
const HB2_SVG = hbSvg(2, 'Half-bridge, state 2: S2 is on, S1 off. Current leaves capacitor C2 at the midpoint n, runs through the load R from n to a, down through S2 and back along the bottom rail to C2. The output voltage v_o equals minus the voltage of C2.');
const FB_SVG = fbSvg(0, 'Two-level full-bridge (H-bridge) inverter: DC source V_dc; left leg S1 on top and S3 at the bottom, meeting at point a; right leg S2 on top and S4 at the bottom, meeting at point b; the load R between a and b, with v_o positive at a.');
const FB1_SVG = fbSvg(1, 'Full-bridge, state 1: S1 and S4 are on. Current leaves the plus terminal of V_dc, goes through S1 to a, through the load R from a to b, down through S4 and back to the minus terminal. v_o equals plus V_dc.');
const FB2_SVG = fbSvg(2, 'Full-bridge, state 2: S2 and S3 are on. Current goes through S2 to b, through the load R from b to a, down through S3 and back. v_o equals minus V_dc.');
const RECT_SVG = RECT_SVG_BODY('Full-bridge working as a rectifier: all four transistors S1 to S4 are off; an AC source v_ac sits between a and b, a capacitor C on the DC side. Current from a flows up through the anti-parallel diode D1 to the top rail, into the capacitor, along the bottom rail and up through diode D4 into b.');
const TP_SVG = tpSvg(null, 'Three-phase two-level inverter: DC source V_dc; three legs: S1 over S4 meeting at a, S2 over S5 meeting at b, S3 over S6 meeting at c; three equal resistors R from a, b and c to the star point N.');
const TP1_SVG = tpSvg([1, 0, 0], 'Three-phase inverter in switch state 1 0 0: S1, S5 and S6 are on. Current flows from the plus rail through S1 to a, through the resistor of phase a to the star point N, then splits through the resistors of phases b and c, and returns through S5 and S6 to the minus rail.');
const EQ_SVG = EQ_SVG_BODY('Equivalent circuit of state 1 0 0: V_dc drives R_a in series with R_b and R_c in parallel; N is the star point between them; v_aN is the voltage across R_a.');
const NPC_SVG = npcSvg(0, 'Three-level neutral point clamped half-bridge: DC source V_dc; capacitors C1 and C2 in series with midpoint n; one leg of four switches S1, S2, S3, S4 from top to bottom with the output a between S2 and S3; clamping diode D1 from n up to the node between S1 and S2, clamping diode D2 from the node between S3 and S4 up to n; the load R from a to n.');
const NPC1_SVG = npcSvg(1, 'NPC state 1: S1 and S2 are on. Current leaves the top of C1, runs along the top rail, down through S1 and S2 to a, and through the load R to n, back to the midpoint of the capacitors. v_o equals plus V_dc over 2.');
const NPC2_SVG = npcSvg(2, 'NPC state 2: only S2 is on. Current leaves the midpoint n, goes up through the clamping diode D1, down through S2 to a, and through the load R back to n. v_o equals zero.');
const SEL_SVG = SEL_SVG_BODY('Leg models: a two-level leg connects its output to plus or minus only; a three-level leg to plus, the midpoint 0, or minus; a multilevel leg to one of many levels between plus and minus.');
const FB3_SVG = fb3Svg(0, 2, 'Three-level full-bridge drawn as two three-position legs: leg a set to plus V_dc over 2, leg b set to minus V_dc over 2, the load R between their outputs a and b.');
const MMC_SVG = MMC_SVG_BODY('One phase leg of a modular multilevel converter: from the plus rail down, submodules SM-1, SM-2 to SM-N in the upper arm, an arm inductor L_arm, the phase output A, a second arm inductor L_arm, and submodules SM-N to SM-1 in the lower arm to the minus rail. The DC source V_dc is on the left.');

// ── Plots (MATLAB expressions in x; `./(x<=th)` hides the curve beyond the cursor th, so a set on th draws it on)
const upTo = (e) => `(${e})./(x<=th)`;
const HB_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Half-bridge: switching sequence and output voltage',
  functions: [
    { expr: upTo('2.0 + 0.6*(mod(x,360)<180)'), label: '$S_1$ (high = on)' },
    { expr: upTo('1.1 + 0.6*(mod(x,360)>=180)'), label: '$S_2$ (high = on)' },
    { expr: upTo('0.5*(2*(mod(x,360)<180) - 1)'), label: S`$v_o / V_{dc}$` },
  ],
  params: { th: { min: 0, max: 720, value: 0, step: 1, label: S`drawn up to $\omega t$ (degrees)` } },
  vlines: ['th'], hlines: [0.5, -0.5],
  xlim: [0, 720], ylim: [-0.9, 2.9], xlabel: 'ωt (degrees)',
  readout: S`At $\omega t = {{th}}^\circ$: $S_1 = {{mod(th,360)<180}}$, $S_2 = {{mod(th,360)>=180}}$, $v_o = {{0.5*(2*(mod(th,360)<180)-1)}}\,V_{dc}$.`,
} };
const FB_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Full-bridge (Exercise 5): switching sequence and load voltage',
  functions: [
    { expr: upTo('2.4 + 0.6*(mod(x,20)<10)'), label: '$S_1, S_4$ (high = on)' },
    { expr: upTo('1.5 + 0.6*(mod(x,20)>=10)'), label: '$S_2, S_3$ (high = on)' },
    { expr: upTo('2*(mod(x,20)<10) - 1'), label: S`$v / V_{dc}$` },
  ],
  params: { th: { min: 0, max: 40, value: 0, step: 0.1, label: 'drawn up to $t$ (ms)' } },
  vlines: ['th'], hlines: [1, -1],
  xlim: [0, 40], ylim: [-1.4, 3.3], xlabel: 't (ms)',
  readout: S`At $t = {{th}}$ ms: $v = {{2*(mod(th,20)<10)-1}}\,V_{dc}$, so with $V_{dc} = 400$ V and $R = 20\ \Omega$: $v = {{400*(2*(mod(th,20)<10)-1)}}$ V, $i = {{20*(2*(mod(th,20)<10)-1)}}$ A.`,
} };
const SA = 'mod(x,360)<180', SB = 'mod(x-120,360)<180', SC = 'mod(x-240,360)<180';
const TP_PLOT = { type: 'widget', name: 'plot', config: {
  title: '180° conduction: gate signals of the upper switches and the line voltage',
  functions: [
    { expr: upTo(`4.5 + 0.6*(${SA})`), label: S`$S_1$ (high = on, $S_4$ = opposite)` },
    { expr: upTo(`3.5 + 0.6*(${SB})`), label: S`$S_2$ ($S_5$ = opposite)` },
    { expr: upTo(`2.5 + 0.6*(${SC})`), label: S`$S_3$ ($S_6$ = opposite)` },
    { expr: upTo(`(${SA}) - (${SB})`), label: S`$v_{ab} / V_{dc}$` },
  ],
  params: { th: { min: 0, max: 360, value: 0, step: 1, label: S`drawn up to $\omega t$ (degrees)` } },
  vlines: [60, 120, 180, 240, 300, 'th'], hlines: [1, -1],
  xlim: [0, 360], ylim: [-1.4, 5.4], xlabel: 'ωt (degrees): six 60° sectors',
  readout: S`At $\omega t = {{th}}^\circ$: $S_1 S_2 S_3 = {{mod(th,360)<180}}\,{{mod(th-120,360)<180}}\,{{mod(th-240,360)<180}}$, $v_{ab} = {{(mod(th,360)<180)-(mod(th-120,360)<180)}}\,V_{dc}$.`,
} };
const SIX_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Six-step phase voltage and line voltage (180° conduction, star load)',
  functions: [
    { expr: upTo(`(2*(${SA}) - (${SB}) - (${SC}))/3`), label: S`$v_{aN} / V_{dc}$ (six steps)` },
    { expr: upTo(`(${SA}) - (${SB})`), label: S`$v_{ab} / V_{dc}$`, dash: true },
    { expr: upTo('(2/pi)*sin(x*pi/180)'), label: S`fundamental of $v_{aN}$`, dash: true },
  ],
  params: { th: { min: 0, max: 720, value: 0, step: 1, label: S`drawn up to $\omega t$ (degrees)` } },
  vlines: ['th'], hlines: [2 / 3, 1 / 3, -1 / 3, -2 / 3],
  animate: { param: 'th', from: 0, to: 720, duration: 6000 },
  xlim: [0, 720], ylim: [-1.2, 1.2], xlabel: 'ωt (degrees)',
  readout: S`At $\omega t = {{th}}^\circ$: $v_{aN} = {{(2*(mod(th,360)<180)-(mod(th-120,360)<180)-(mod(th-240,360)<180))/3}}\,V_{dc}$.`,
} };
const NPC_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Three-level half-bridge (NPC): output voltage',
  functions: [
    { expr: upTo('0.5*((mod(x,360)>=20)&(mod(x,360)<160)) - 0.5*((mod(x,360)>=200)&(mod(x,360)<340))'), label: S`$v_o / V_{dc}$` },
    { expr: '0.5*sin(x*pi/180)', label: 'the sine it approximates', dash: true },
  ],
  params: { th: { min: 0, max: 720, value: 0, step: 1, label: S`drawn up to $\omega t$ (degrees)` } },
  vlines: ['th'], hlines: [0.5, -0.5],
  xlim: [0, 720], ylim: [-0.8, 0.8], xlabel: 'ωt (degrees)',
} };
const FIVE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Three-level full-bridge: five-level line voltage',
  functions: [
    { expr: upTo('round(2*sin(x*pi/180))/2'), label: S`$v_{ab} / V_{dc}$` },
    { expr: 'sin(x*pi/180)', label: 'the sine it approximates', dash: true },
  ],
  params: { th: { min: 0, max: 720, value: 0, step: 1, label: S`drawn up to $\omega t$ (degrees)` } },
  vlines: ['th'], hlines: [1, 0.5, -0.5, -1],
  animate: { param: 'th', from: 0, to: 720, duration: 5000 },
  xlim: [0, 720], ylim: [-1.2, 1.2], xlabel: 'ωt (degrees)',
} };
// n levels between −1 and +1 (in units of V_dc / 2): 2 = square wave, 3 = three-level, 9 = nine-level staircase
const levelsPlot = (n) => ({ type: 'widget', name: 'plot', config: {
  title: 'Number of voltage levels and the waveform',
  functions: [
    { expr: 'round((sin(x*pi/180) + 1)*max(n - 1, 1)/2)*2/max(n - 1, 1) - 1', label: S`leg output $/ (V_{dc}/2)$` },
    { expr: 'sin(x*pi/180)', label: 'the sine it approximates', dash: true },
  ],
  params: { n: { min: 2, max: 11, value: n, step: 1, label: 'number of levels' } },
  xlim: [0, 720], ylim: [-1.3, 1.3], xlabel: 'ωt (degrees)',
  readout: 'Levels: {{n}}; step between levels: {{2/(n-1)}} × V_dc/2.',
} });
const PWM_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Square wave or pulse-width modulation (PWM)',
  functions: [
    { expr: 'sign(ma*sin(x*pi/180) - (2/pi)*asin(sin(15*x*pi/180)))', label: S`PWM output $/ V_{dc}$` },
    { expr: 'ma*sin(x*pi/180)', label: S`reference $m_a \sin\omega t$`, dash: true },
  ],
  params: { ma: { min: 0.1, max: 1, value: 1, step: 0.01, label: 'modulation index $m_a$' } },
  xlim: [0, 720], ylim: [-1.3, 1.3], xlabel: 'ωt (degrees)',
} };
const FILTER_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Influence of the AC filter',
  functions: [
    { expr: 'sin(2*pi*x/20) + 0.3*sign(sin(4*pi*x))', label: 'unfiltered inverter voltage (pu)' },
    { expr: 'sin(2*pi*x/20) + 0.3*att*sin(4*pi*x)', label: 'after the low-pass filter (pu)' },
  ],
  params: { att: { min: 0, max: 1, value: 1, step: 0.01, label: 'ripple left after the filter' } },
  xlim: [0, 20], ylim: [-1.5, 1.5], xlabel: 't (ms)',
} };

const PF = { V: 1, W: 2, d: 3, X: 4, P: 5, n: 8 };
const HBC = { C: 1, VC: 2, s: 3, vo: 4, V: 5, R: 6, i: 7, n: 8 };
const FBC = { s: 1, vo: 2, V: 3, R: 4, i: 5, P: 6, n: 8 };
const LLC = { a: 1, b: 2, vab: 3, V: 4, n: 8 };
const SIXC = { R: 1, Rp: 2, vaN: 3, vbN: 4, vab: 5, V: 6, I: 7, n: 8 };
const TLC = { a: 1, b: 2, vab: 3, V: 4, N: 5, n: 8 };

// ───────────────────────────── Lesson 1 ─────────────────────────────
const L1 = {
  id: 'inverter-basics',
  title: 'Inverters: power flow, applications and types',
  blocks: [
    // 0
    { type: 'text', html: S`<p>An <b>inverter</b> converts DC power into AC power (<b>inversion</b>). Its transistors conduct current in both directions, so the same circuit can also work as a rectifier (AC → DC). Single-phase inverters run UPS units and home solar systems; three-phase inverters connect wind and solar plants to the grid and run STATCOMs and motor drives.</p>` },
    // 1
    { type: 'figure', svg: CONV_SVG, caption: 'Inversion (DC → AC) and rectification (AC → DC) through the same converter.' },
    // 2
    { type: 'figure', svg: FLOW_SVG, caption: S`Two buses joined by a line reactance $X_L$.` },
    // 3
    { type: 'callout', kind: 'def', title: 'Power flow between two AC buses', html: S`$$P_{12} = \frac{V_1 V_2\sin(\delta_1 - \delta_2)}{X_L},\qquad Q_{12} = \frac{V_1^2 - V_1V_2\cos(\delta_1 - \delta_2)}{X_L}$$<p>Active power $P$ is set by the <b>phase-angle difference</b>: $\delta_1 > \delta_2$ sends it from bus 1 to bus 2 (grid-connected solar). Reactive power $Q$ is set mainly by the <b>voltage magnitudes</b>: $V_1 > V_2$ sends it from bus 1 to bus 2 (STATCOM).</p>` },
    // 4
    { type: 'derive', title: S`Active power: $V_1 = V_2 = 400$ V, $\delta_1 - \delta_2 = 30^\circ$, $X_L = 4\ \Omega$`, given: S`\T{V-0}{V_1} = 400\text{ V},\quad \T{W-0}{V_2} = 400\text{ V},\quad \T{d-0}{\delta_1 - \delta_2} = 30^\circ,\quad \T{X-0}{X_L} = 4\ \Omega`, colors: PF, steps: [
      { kind: 'sub', label: 'Put the values into the power-flow formula', from: S`P_{12} = \frac{\T{V-x}{V_1}\,\T{W-x}{V_2}\,\sin(\T{d-x}{\delta_1 - \delta_2})}{\T{X-x}{X_L}}\qquad V_1 = \T{V-1}{400},\ V_2 = \T{W-1}{400},\ \delta_1 - \delta_2 = \T{d-1}{30^\circ},\ X_L = \T{X-1}{4}`,
        to: S`P_{12} = \frac{\T{V-1}{400}\cdot\T{W-1}{400}\cdot\sin\T{d-1}{30^\circ}}{\T{X-1}{4}}`, arrows: { 'V-1': 'V₁', 'W-1': 'V₂', 'd-1': 'δ₁ − δ₂', 'X-1': 'X_L' },
        why: 'Each value keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$400\cdot 400$`, to: S`P_{12} = \frac{\T{n-1}{160000}\cdot\sin 30^\circ}{4}`, why: S`$400\cdot 400 = 160000$ (volts squared).` },
      { kind: 'calc', label: S`$\sin 30^\circ = 0.5$`, to: S`P_{12} = \frac{160000\cdot\T{n-2}{0.5}}{4}`, why: 'The sine of 30 degrees is exactly one half.' },
      { kind: 'calc', label: S`$160000\cdot 0.5$`, to: S`P_{12} = \frac{\T{n-3}{80000}}{4}`, why: 'Half of 160000.' },
      { kind: 'result', label: S`$80000 \div 4$`, to: S`P_{12} = 20000\text{ W} = 20\text{ kW}`, why: S`Positive, because $\delta_1 > \delta_2$: the power flows from bus 1 to bus 2.` },
      { kind: 'check', label: 'Solve the formula backwards for the sine', from: S`\sin(\delta_1 - \delta_2) = \frac{P_{12}\,X_L}{V_1\,V_2}`, to: S`\sin(\delta_1 - \delta_2) = \frac{20000\cdot 4}{400\cdot 400} = \frac{80000}{160000} = 0.5\ \checkmark`,
        why: S`$0.5$ is the sine of $30^\circ$, the angle we started from.` },
    ] },
    // 5
    { type: 'derive', title: S`Reactive power: $V_1 = 420$ V, $V_2 = 400$ V, $\delta_1 = \delta_2$, $X_L = 4\ \Omega$`, given: S`\T{V-0}{V_1} = 420\text{ V},\quad \T{W-0}{V_2} = 400\text{ V},\quad \T{d-0}{\delta_1 - \delta_2} = 0^\circ,\quad \T{X-0}{X_L} = 4\ \Omega`, colors: PF, steps: [
      { kind: 'sub', label: 'Put the values into the reactive-power formula', from: S`Q_{12} = \frac{\T{V-x}{V_1^2} - \T{V-y}{V_1}\,\T{W-x}{V_2}\,\cos(\T{d-x}{\delta_1 - \delta_2})}{\T{X-x}{X_L}}\qquad V_1 = \T{V-1}{420},\ V_2 = \T{W-1}{400},\ \delta_1 - \delta_2 = \T{d-1}{0^\circ},\ X_L = \T{X-1}{4}`,
        to: S`Q_{12} = \frac{\T{V-1}{420^2} - \T{V-2}{420}\cdot\T{W-1}{400}\cdot\cos\T{d-1}{0^\circ}}{\T{X-1}{4}}`, map: { 'V-1': ['V-1', 'V-2'] }, arrows: { 'V-1': 'V₁ twice', 'W-1': 'V₂', 'd-1': '0°', 'X-1': 'X_L' },
        why: S`$V_1$ appears twice: squared, and in the product with $V_2$.` },
      { kind: 'calc', label: S`$\cos 0^\circ = 1$`, to: S`Q_{12} = \frac{420^2 - 420\cdot 400\cdot\T{n-1}{1}}{4}`, why: 'With equal angles the cosine is 1.' },
      { kind: 'calc', label: S`$420^2$`, to: S`Q_{12} = \frac{\T{n-2}{176400} - 420\cdot 400\cdot 1}{4}`, why: S`$420\cdot 420 = 176400$.` },
      { kind: 'calc', label: S`$420\cdot 400\cdot 1$`, to: S`Q_{12} = \frac{176400 - \T{n-3}{168000}}{4}`, why: S`$420\cdot 400 = 168000$, and times 1 changes nothing.` },
      { kind: 'calc', label: S`$176400 - 168000$`, to: S`Q_{12} = \frac{\T{n-4}{8400}}{4}`, why: 'Subtract.' },
      { kind: 'result', label: S`$8400 \div 4$`, to: S`Q_{12} = 2100\text{ var}`, why: S`Positive: reactive power flows from bus 1, the bus with the higher voltage, to bus 2. With equal angles there is no active power ($\sin 0^\circ = 0$).` },
      { kind: 'check', label: S`With $\cos 0^\circ = 1$, factor out $V_1$`, from: S`Q_{12} = \frac{V_1\,(V_1 - V_2)}{X_L}`, to: S`Q_{12} = \frac{420\cdot 20}{4} = \frac{8400}{4} = 2100\text{ var}\ \checkmark`,
        why: S`$V_1^2 - V_1 V_2 = V_1(V_1 - V_2)$: the same number by a shorter route.` },
    ] },
    // 6
    { type: 'guided', title: 'Your turn: power flow between two buses', problem: S`Two buses are joined by a line reactance $X_L = 3\ \Omega$. $V_1 = V_2 = 300$ V and $\delta_1 - \delta_2 = 30^\circ$. Find the active power and its direction. Then the angles are made equal and bus 1 is raised to $V_1 = 310$ V: find the reactive power.`, steps: [
      { prompt: S`The product $V_1 V_2$, in V².`, ask: { kind: 'numeric', answer: '90000', tol: 0.01, label: 'V₁V₂ =' }, hint: S`$300\cdot 300$.`, reveal: S`$V_1V_2 = 90000$ V².` },
      { prompt: S`$P_{12} = \dfrac{V_1V_2\sin(\delta_1 - \delta_2)}{X_L}$, in W.`, ask: { kind: 'numeric', answer: '15000', tol: 0.01, label: 'P₁₂ =' }, hint: S`$\sin 30^\circ = 0.5$: $\dfrac{90000\cdot 0.5}{3}$.`, reveal: S`$P_{12} = \dfrac{45000}{3} = 15000$ W $= 15$ kW.` },
      { prompt: 'Which way does the active power flow?', ask: { kind: 'choice', choices: ['From bus 1 to bus 2', 'From bus 2 to bus 1', 'It does not flow at all'], answer: 0 }, hint: S`$P_{12}$ came out positive, because $\delta_1 > \delta_2$.`, reveal: S`From bus 1 to bus 2: the bus whose voltage angle leads sends the active power.` },
      { prompt: S`Now $\delta_1 = \delta_2$, $V_1 = 310$ V, $V_2 = 300$ V. $Q_{12} = \dfrac{V_1(V_1 - V_2)}{X_L}$, in var.`, ask: { kind: 'numeric', answer: '310*10/3', tol: 0.01, label: 'Q₁₂ =' }, hint: S`With $\cos 0^\circ = 1$: $\dfrac{310\cdot(310 - 300)}{3}$.`, reveal: S`$Q_{12} = \dfrac{3100}{3} = 1033.3$ var, from bus 1 (higher voltage) to bus 2.` },
    ], finale: S`Angle difference → active power $P$; voltage difference → reactive power $Q$. An inverter controls both by setting the angle and size of its AC voltage.` },
    // 7
    { type: 'figure', svg: VSI_SVG, caption: 'Classification by input source: voltage source inverter (VSI, large DC capacitor) and current source inverter (CSI, large DC inductor).' },
    // 8
    { type: 'callout', kind: 'def', title: 'VSI and CSI', html: S`<p><b>VSI</b>: constant DC voltage at the input, held by a large DC-link capacitor. The inverter sets the output voltage; the load sets the current. Excellent voltage control, but needs short-circuit protection. Used in motor drives, solar PV inverters, UPS.</p><p><b>CSI</b>: constant DC current, held by a large DC inductor. The inverter sets the output current; the load sets the voltage. Inherently short-circuit proof, but large inductors, higher switching losses and voltage spikes. Used in high-power industrial drives and induction heating.</p>` },
    // 9
    { type: 'table', head: ['Classified by', 'Types'], rows: [
      ['Input source', 'voltage source (VSI), current source (CSI)'],
      ['Connection', 'half-bridge, full-bridge'],
      ['Phases', 'single-phase, three-phase'],
      ['Topology', S`2-level ($\pm V_{dc}/2$), 3-level ($\pm V_{dc}/2$, 0), multilevel`],
      ['Output waveform', 'square wave, sine wave by PWM'],
    ] },
    // 10
    { type: 'figure', svg: SEL_SVG, caption: 'Topology: a leg connects its output to one of two, three or many DC levels.' },
    // 11
    levelsPlot(2),
    // 12
    PWM_PLOT,
    // 13
    { type: 'callout', kind: 'note', title: 'Square-wave versus PWM', html: S`<p><b>Square wave</b>: simple, frequency controllable, but THD about 45 %, no control of amplitude or harmonics, large filter. Its Fourier series is $v_o(t) = \frac{4V_{dc}}{\pi}\sum_{n = 1,3,5,\dots}\frac{1}{n}\sin(n\omega_o t)$ (Lecture 7).</p><p><b>PWM</b>: many pulses per period at a high switching frequency; the pulse widths set the amplitude and shape the harmonics. Costs switching losses and a more complex control (SPWM, SVM, SHE, OPP; Lecture 8).</p>` },
    // 14
    { type: 'quiz', question: 'Which inverter has a large DC-link capacitor and sets its output voltage, while the load decides the current?', choices: ['Voltage source inverter (VSI)', 'Current source inverter (CSI)', 'A diode rectifier', 'A buck converter'], answer: 0,
      explain: 'The VSI holds a constant DC voltage with its capacitor and controls the output voltage. The CSI holds a constant DC current with an inductor and controls the output current.' },
    // 15
    { type: 'quiz', question: 'A square-wave inverter switches once per half period. What can it control?', choices: ['Only the output frequency', 'Only the output amplitude', 'Both the amplitude and the frequency', 'The harmonic content'], answer: 0,
      explain: S`The levels are fixed by $V_{dc}$ and the harmonics by the square shape (THD about 45 %). Only the period can be changed. PWM adds control of the amplitude and the harmonics.` },
  ],
  lecture: [
    { say: 'A solar panel or a battery gives you DC, but your home, the grid and most motors run on AC. The circuit that turns DC into AC is the inverter, and it is the topic of this lecture.', show: 1 },
    { say: 'Turning DC power into AC power is called inversion. Because the transistors of an inverter conduct both ways, the same circuit can run backwards as a rectifier and send AC power into the DC side.',
      write: S`\text{inversion: DC} \to \text{AC},\qquad \text{rectification: AC} \to \text{DC}` },
    { say: 'Why does the direction of power matter? Here are two AC buses, with voltages V 1 and V 2 at angles delta 1 and delta 2, joined by a line reactance X L.', clear: true, show: 2 },
    { say: 'The active power P 1 2 from bus 1 to bus 2 is equal to the voltage V 1 times the voltage V 2, times the sine of the angle difference delta 1 minus delta 2, divided by the line reactance X L.',
      show: { type: 'board', title: 'Active power', tex: S`P_{12} = \frac{V_1 V_2\sin(\delta_1 - \delta_2)}{X_L}` } },
    { say: 'So when the angle delta 1 is ahead of the angle delta 2, the sine is positive and active power flows from bus 1 to bus 2. A grid-connected solar inverter pushes its voltage angle ahead of the grid to deliver power.', mark: 'δ1−δ2' },
    { say: 'The reactive power Q 1 2 is equal to the voltage V 1 squared, minus V 1 times V 2 times the cosine of the angle difference, all divided by the line reactance X L. It is set mainly by the voltage magnitudes: a STATCOM raises its voltage to send reactive power.',
      write: S`Q_{12} = \frac{V_1^2 - V_1V_2\cos(\delta_1 - \delta_2)}{X_L}` },
    { say: 'An example with numbers: two 400 volt buses, an angle difference of 30 degrees, and a line reactance X L of 4 ohms. Put each value into the formula.', clear: true, show: 4, step: 0,
      moves: { 'V-1': '400 volts goes in for the voltage V 1.', 'W-1': '400 volts goes in for the voltage V 2.', 'd-1': '30 degrees goes in for the angle difference delta 1 minus delta 2.', 'X-1': 'And 4 ohms goes in for the line reactance X L.' } },
    { say: '400 times 400 is 160000.', step: 1 },
    { say: 'The sine of 30 degrees is exactly 0.5.', step: 2 },
    { say: 'Half of 160000 is 80000.', step: 3 },
    { say: 'Divide by 4: the active power P 1 2 is 20000 watts, 20 kilowatts, from bus 1 to bus 2.', step: 4 },
    { say: 'Check: solve the formula backwards. 20000 times 4, divided by 400 times 400, is 0.5, the sine of 30 degrees.', step: 5 },
    { say: 'Now reactive power. Bus 1 is raised to 420 volts, bus 2 stays at 400 volts, and the angles are equal. The voltage V 1 goes in twice: squared, and times the voltage V 2.', clear: true, show: 5, step: 0,
      moves: { 'V-1': '420 goes in for the voltage V 1, once squared and once in the product.', 'W-1': '400 goes in for the voltage V 2.', 'd-1': 'The angle difference is 0 degrees.', 'X-1': 'And 4 ohms for the line reactance X L.' } },
    { say: 'The cosine of 0 degrees is 1.', step: 1 },
    { say: '420 squared is 176400.', step: 2 },
    { say: '420 times 400 times 1 is 168000.', step: 3 },
    { say: '176400 minus 168000 is 8400.', step: 4 },
    { say: 'Divide by 4: the reactive power Q 1 2 is 2100 var, flowing from bus 1, the bus with the higher voltage.', step: 5 },
    { say: 'Check: with a cosine of 1, factor out the voltage V 1. 420 times the 20 volt difference, divided by 4, is again 2100 var.', step: 6 },
    { say: 'Your turn: the same two formulas with new numbers. One small step at a time.', clear: true, show: 6 },
    { say: 'Well done. The angle difference sets the active power P, the voltage difference sets the reactive power Q.' },
    { say: 'Inverters are sorted in five ways: by input source, by connection, by number of phases, by topology, and by output waveform.', clear: true, show: 9 },
    { say: 'By input source. A voltage source inverter, V S I, has a constant DC voltage V d c, held by a large DC-link capacitor C D C. It sets the output voltage, and the load decides the current.', show: 7 },
    { say: 'A current source inverter, C S I, has a constant DC current instead, held by a large DC inductor L D C. It sets the output current, and the load decides the voltage. It survives a short circuit, but the inductor is big and the switches see voltage spikes.',
      write: S`\text{VSI: } V_{dc}\ \text{fixed},\qquad \text{CSI: } I_{dc}\ \text{fixed}` },
    { say: 'A quick check on the two input types.', show: 14 },
    { say: 'Right: the capacitor holds the voltage, so it is a voltage source inverter.' },
    { say: 'By topology: a two-level leg connects its output to plus or minus half of the DC voltage V d c, a three-level leg adds the midpoint zero, and a multilevel leg chooses among many levels.', clear: true, show: 10 },
    { say: 'Here is what the output looks like for two levels: a square wave jumping between plus and minus half of the DC voltage V d c.', show: 11 },
    { say: 'Three levels: the output now rests at zero between the positive and negative pulses.', set: { n: 3 } },
    { say: 'Nine levels: the staircase already follows the sine closely. More levels, better waveform.', set: { n: 9 } },
    { say: 'By output waveform: square-wave mode, or pulse-width modulation, P W M. In P W M the output is chopped into many pulses at a high switching frequency, following a sine reference.', clear: true, show: 12 },
    { say: 'Lower the modulation index m a and the pulses get narrower, so the fundamental gets smaller. P W M controls the amplitude; square-wave mode cannot.', set: { ma: 0.5 } },
    { say: 'One more question, about square-wave mode.', show: 15 },
    { say: 'Right: with a square wave only the frequency is free. The amplitude is fixed by the DC voltage V d c.' },
    { say: 'To sum up: active power follows the angle difference, reactive power the voltage difference, and inverters are classified by input, connection, phases, topology and waveform.', clear: true,
      show: { type: 'board', title: 'Lecture 6 in one board', tex: S`P_{12} = \frac{V_1V_2\sin(\delta_1 - \delta_2)}{X_L},\qquad \text{VSI} \leftrightarrow \text{CSI},\qquad 2\text{L},\ 3\text{L},\ \text{multilevel}` } },
  ],
};

// ───────────────────────────── Lesson 2 ─────────────────────────────
const L2 = {
  id: 'half-bridge',
  title: 'Two-level half-bridge inverter',
  blocks: [
    // 0
    { type: 'text', html: S`<p>The <b>half-bridge</b> has one leg of two switches, $S_1$ on top and $S_2$ at the bottom, and two equal capacitors that split the DC voltage. The load sits between the capacitor midpoint $n$ and the leg output $a$. The switches take turns (never both on, which would short the DC link), so there are exactly two states.</p>` },
    // 1
    { type: 'figure', svg: HB_SVG, caption: 'Single-phase two-level half-bridge inverter.' },
    // 2
    { type: 'figure', svg: HB1_SVG, caption: S`State 1: $S_1$ on. The load is across $C_1$: $v_o = +V_{dc}/2$.` },
    // 3
    { type: 'figure', svg: HB2_SVG, caption: S`State 2: $S_2$ on. The load is across $C_2$, reversed: $v_o = -V_{dc}/2$.` },
    // 4
    HB_PLOT,
    // 5
    { type: 'table', head: ['State', '$S_1$', '$S_2$', '$v_o$'], rows: [['1', '1', '0', S`$+V_{dc}/2$`], ['2', '0', '1', S`$-V_{dc}/2$`]] },
    // 6
    { type: 'callout', kind: 'def', title: 'Half-bridge: properties', html: S`<p>Two switches, two states, output $\pm V_{dc}/2$. Very simple and cheap, but it needs large DC capacitors and has a high ripple and THD. Because the output never exceeds $V_{dc}/2$, the DC voltage must be <b>at least twice the peak AC voltage</b>. Used for small UPS units (now obsolete) and laboratory work.</p>` },
    // 7
    { type: 'derive', symbolic: true, title: 'Half-bridge output levels from KVL', colors: HBC, steps: [
      { kind: 'sub', label: S`Equal capacitors share equally: $V_{C1} = V_{C2} = V_C$`, from: S`\T{C-1}{V_{C1}} + \T{C-2}{V_{C2}} = V_{dc}`, to: S`\T{VC-1}{V_C} + \T{VC-2}{V_C} = V_{dc}`, map: { 'C-1': 'VC-1', 'C-2': 'VC-2' }, arrows: { 'C-1': 'V_C', 'C-2': 'V_C' },
        why: S`The two capacitors in series carry the whole DC voltage (KVL around source and capacitors). Equal capacitors charge to equal voltages, so call both $V_C$.` },
      { kind: 'calc', label: S`$V_C + V_C = 2V_C$`, to: S`\T{VC-3}{2V_C} = V_{dc}`, map: { 'VC-1': 'VC-3', 'VC-2': 'VC-3' }, why: 'Two equal terms add to twice one of them.' },
      { kind: 'both', label: S`Both sides $\div 2$`, from: S`\T{n-1}{2}\,V_C = V_{dc}`, to: S`V_C = \frac{V_{dc}}{\T{n-1}{2}}`, arrows: { 'n-1': '÷ 2 on both sides' },
        why: S`Dividing both sides by 2 leaves $V_C$ alone: each capacitor holds half the DC voltage.` },
      { kind: 'sub', label: S`State 1, KVL around the loop; ideal switch $v_{S1} = 0$`, from: S`V_C - \T{s-1}{v_{S1}} - v_o = 0\qquad v_{S1} = \T{s-2}{0}`, to: S`V_C - \T{s-2}{0} - v_o = 0`, arrows: { 's-2': 'closed switch' },
        why: S`Around the loop $C_1 \to S_1 \to a \to R \to n$: up through $C_1$ is $+V_C$, through $S_1$ is $-v_{S1}$, from $a$ to $n$ through the load is $-v_o$ ($v_o$ is positive at $a$). A closed ideal switch has no voltage across it.` },
      { kind: 'calc', label: S`Drop the $-0$`, to: S`V_C - \T{vo-1}{v_o} = 0`, why: 'Subtracting 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $+v_o$`, to: S`V_C = \T{vo-1}{v_o}`, arrows: { 'vo-1': '+v_o on both sides' },
        why: S`Adding $v_o$ to both sides cancels it on the left and makes it appear on the right with a plus.` },
      { kind: 'both', label: 'Swap the two sides', from: S`\T{VC-1}{V_C} = \T{vo-1}{v_o}`, to: S`\T{vo-1}{v_o} = \T{VC-1}{V_C}`, arrows: { 'vo-1': 'swap', 'VC-1': 'swap' }, why: 'An equation reads the same both ways; we want the output on the left.' },
      { kind: 'sub', label: S`Put in $V_C = V_{dc}/2$`, from: S`v_o = \T{VC-1}{V_C}\qquad V_C = \T{VC-2}{\frac{V_{dc}}{2}}`, to: S`v_o = +\T{VC-2}{\frac{V_{dc}}{2}}`, arrows: { 'VC-2': 'V_C = V_dc / 2' },
        why: S`State 1: the load sits across $C_1$, so the output is plus half the DC voltage.` },
      { kind: 'sub', label: S`State 2, KVL around the other loop; $v_{S2} = 0$`, from: S`V_C + v_o - \T{s-1}{v_{S2}} = 0\qquad v_{S2} = \T{s-2}{0}`, to: S`V_C + v_o - \T{s-2}{0} = 0`, arrows: { 's-2': 'closed switch' },
        why: S`Around the loop $C_2 \to n \to R \to a \to S_2$: up through $C_2$ is $+V_C$, from $n$ to $a$ through the load is $+v_o$ (we now walk from its minus end to its plus end), through $S_2$ is $-v_{S2}$.` },
      { kind: 'calc', label: S`Drop the $-0$`, to: S`\T{VC-1}{V_C} + v_o = 0`, why: 'Subtracting 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $-V_C$`, to: S`v_o = -\T{VC-1}{V_C}`, arrows: { 'VC-1': '−V_C on both sides' },
        why: S`Subtracting $V_C$ from both sides cancels it on the left; on the right $0 - V_C = -V_C$.` },
      { kind: 'sub', label: S`Put in $V_C = V_{dc}/2$`, from: S`v_o = -\T{VC-1}{V_C}\qquad V_C = \T{VC-2}{\frac{V_{dc}}{2}}`, to: S`v_o = -\T{VC-2}{\frac{V_{dc}}{2}}`, arrows: { 'VC-2': 'V_C = V_dc / 2' },
        why: S`State 2: the load sits across $C_2$ the other way round. The output swings between $+V_{dc}/2$ and $-V_{dc}/2$: two levels.` },
    ] },
    // 8
    { type: 'derive', title: S`With numbers: $V_{dc} = 400$ V, $R = 10\ \Omega$`, given: S`\T{V-0}{V_{dc}} = 400\text{ V},\quad \T{R-0}{R} = 10\ \Omega`, colors: HBC, steps: [
      { kind: 'sub', label: 'Output levels', from: S`v_o = \pm\frac{\T{V-x}{V_{dc}}}{2}\qquad V_{dc} = \T{V-1}{400}`, to: S`v_o = \pm\frac{\T{V-1}{400}}{2}`, arrows: { 'V-1': 'V_dc' }, why: S`The two results of the derivation: $+V_{dc}/2$ in state 1, $-V_{dc}/2$ in state 2.` },
      { kind: 'calc', label: S`$400 \div 2$`, to: S`v_o = \pm 200\text{ V}`, why: 'Each capacitor holds 200 V.' },
      { kind: 'sub', label: "Ohm's law for the load", from: S`i_o = \frac{\T{vo-x}{v_o}}{\T{R-x}{R}}\qquad v_o = \T{vo-1}{\pm 200},\ R = \T{R-1}{10}`, to: S`i_o = \frac{\T{vo-1}{\pm 200}}{\T{R-1}{10}}`, arrows: { 'vo-1': 'v_o', 'R-1': 'R' }, why: 'A resistor passes a current proportional to its voltage, with the same sign.' },
      { kind: 'calc', label: S`$200 \div 10$`, to: S`i_o = \pm 20\text{ A}`, why: 'The load current is a square wave too.' },
      { kind: 'sub', label: S`Load power $P = v_o^2/R$`, from: S`P = \frac{\T{vo-x}{v_o^2}}{\T{R-x}{R}}\qquad v_o = \T{vo-1}{\pm 200},\ R = \T{R-1}{10}`, to: S`P = \frac{\T{vo-1}{(\pm 200)^2}}{\T{R-1}{10}}`, arrows: { 'vo-1': 'v_o', 'R-1': 'R' }, why: 'Power in a resistor: voltage squared over resistance.' },
      { kind: 'calc', label: S`$(\pm 200)^2 = 40000$`, to: S`P = \frac{\T{n-1}{40000}}{10}`, why: 'The square of a negative number is positive: both states deliver the same power.' },
      { kind: 'result', label: S`$40000 \div 10$`, to: S`P = 4000\text{ W}`, why: 'Constant power, although the voltage keeps flipping.' },
      { kind: 'check', label: S`$P = v_o\,i_o$ in both states`, from: S`P = v_o\,i_o`, to: S`P = 200\cdot 20 = (-200)\cdot(-20) = 4000\text{ W}\ \checkmark`, why: 'Voltage times current gives the same power.' },
    ] },
    // 9
    { type: 'callout', kind: 'note', title: 'With PWM: the modulation index', html: S`<p>With PWM the fundamental of the output is $v_o = m_a\,\dfrac{V_{dc}}{2}$, $0 \le m_a \le 1$: the modulation index $m_a$ sets the amplitude. Since $v_o$ can never exceed $V_{dc}/2$, a half-bridge needs $V_{dc} \ge 2\,\hat V_{ac}$.</p>` },
    // 10
    { type: 'figure', svg: MODULE_SVG, caption: 'A practical half-bridge power module (e.g. a SiC MOSFET building block) is one leg. One module: 1-ph inverter, 1-ph rectifier, or a buck/boost DC-DC converter. Two: a full bridge. Three: a three-phase inverter or rectifier. What it does depends only on how the switches are driven.' },
    // 11
    { type: 'guided', title: 'Your turn: half-bridge levels, current and power', problem: S`A half-bridge inverter has $V_{dc} = 300$ V (two equal capacitors) and a load $R = 15\ \Omega$ between the midpoint $n$ and the leg output $a$.`, steps: [
      { prompt: S`Each capacitor voltage $V_C$, in V.`, ask: { kind: 'numeric', answer: '150', tol: 0.01, label: 'V_C =' }, hint: S`Equal capacitors share $V_{dc}$ equally: $V_C = V_{dc}/2$.`, reveal: S`$V_C = 300/2 = 150$ V.` },
      { prompt: S`Output voltage $v_o$ while $S_1$ is on, in V.`, ask: { kind: 'numeric', answer: '150', tol: 0.01, label: 'v_o =' }, hint: S`With $S_1$ on, the load sits across $C_1$, plus at $a$.`, reveal: S`$v_o = +V_C = +150$ V.` },
      { prompt: S`Which switch is on while $v_o = -150$ V?`, ask: { kind: 'choice', choices: ['$S_2$', '$S_1$', 'Both', 'Neither'], answer: 0 }, hint: 'The negative level needs the load across the lower capacitor.', reveal: S`$S_2$: the load is across $C_2$, reversed. Both on would short the DC link.` },
      { prompt: S`Amplitude of the load current $i_o$, in A.`, ask: { kind: 'numeric', answer: '10', tol: 0.01, label: '|i_o| =' }, hint: S`$i_o = v_o/R = 150/15$.`, reveal: S`$i_o = \pm 10$ A.` },
      { prompt: S`Load power $P$, in W.`, ask: { kind: 'numeric', answer: '1500', tol: 0.01, label: 'P =' }, hint: S`$P = v_o^2/R = 150^2/15$.`, reveal: S`$P = 22500/15 = 1500$ W, the same in both states.` },
    ], finale: S`Check: $P = v_o\,i_o = 150\cdot 10 = 1500$ W ✓.` },
    // 12
    { type: 'quiz', question: S`A half-bridge must make a 230 V rms sine, peak $\sqrt 2\cdot 230 = 325$ V. What DC voltage does it need at least?`, choices: ['About 650 V', 'About 325 V', 'About 230 V', 'About 163 V'], answer: 0,
      explain: S`The output only reaches $\pm V_{dc}/2$, so $V_{dc}/2 \ge 325$ V: $V_{dc} \ge 650$ V. A full-bridge reaches $\pm V_{dc}$ and needs only 325 V.` },
  ],
  lecture: [
    { say: 'The simplest inverter has one leg of two switches: the half-bridge. Here it is, with the DC source V d c, two capacitors C 1 and C 2, the switches S 1 and S 2, and a load resistor R.', show: 1 },
    { say: 'The two capacitor voltages V C 1 and V C 2 add up to the DC voltage V d c, and their midpoint n is the reference for the load.', write: S`V_{C1} + V_{C2} = V_{dc}` },
    { say: 'State 1: switch S 1 is on and S 2 is off. Current leaves the top of capacitor C 1, runs down through S 1 to point a, and back through the load R to the midpoint n.', clear: true, show: 2 },
    { say: 'So the load sits directly across capacitor C 1: the output voltage v o is the capacitor voltage V C 1.', write: S`\text{state 1: } v_o = +V_{C1}` },
    { say: 'State 2: switch S 1 turns off and switch S 2 turns on. Now current leaves capacitor C 2 at the midpoint n, flows through the load from n to a, the other way round, and down through S 2.', show: 3 },
    { say: 'The load is across capacitor C 2 the other way round: the output voltage v o is minus the capacitor voltage V C 2.', write: S`\text{state 2: } v_o = -V_{C2}` },
    { say: 'Never both at once: switches S 1 and S 2 on together would short the DC link. So the half-bridge has exactly two states.', show: 5 },
    { say: 'Now the switching sequence in time: switch S 1 on top, switch S 2 below it, and the output voltage v o at the bottom.', clear: true, show: 4 },
    { say: 'For the first half period switch S 1 is on and switch S 2 is off: the output voltage v o sits at plus V d c over 2.', set: { th: 180 } },
    { say: 'Then they swap: switch S 2 on, switch S 1 off, and the output voltage v o drops to minus V d c over 2.', set: { th: 360 } },
    { say: 'And it repeats every period: a square wave between two levels. That is why this is called a two-level inverter.', set: { th: 720 } },
    { say: 'Now the levels exactly. The capacitor voltages V C 1 and V C 2 add up to the DC voltage V d c, and equal capacitors share it equally, so call both the capacitor voltage V C.', clear: true, show: 7, step: 0,
      moves: { 'C-1': 'The capacitor voltage V C 1 becomes V C.', 'C-2': 'And V C 2 becomes V C as well.' } },
    { say: 'The capacitor voltage V C plus V C is 2 V C.', step: 1 },
    { say: 'Divide both sides by 2: each capacitor voltage V C is half of the DC voltage V d c.', step: 2,
      moves: { 'n-1': 'The 2 leaves the left side and goes under the DC voltage V d c.' } },
    { say: 'State 1: walk around the current loop with Kirchhoff’s voltage law. Up through capacitor C 1 is plus V C, through switch S 1 is minus its voltage v S 1, through the load is minus the output voltage v o. A closed ideal switch has no voltage.', step: 3,
      moves: { 's-2': 'A 0 slides in for the switch voltage v S 1.' } },
    { say: 'Minus 0 changes nothing, so drop it.', step: 4 },
    { say: 'Add the output voltage v o to both sides.', step: 5,
      moves: { 'vo-1': 'The output voltage v o crosses the equals sign and arrives on the right with a plus.' } },
    { say: 'Swap the two sides, so the output voltage v o stands on the left.', step: 6,
      moves: { 'vo-1': 'The output voltage v o moves to the left.', 'VC-1': 'The capacitor voltage V C moves to the right.' } },
    { say: 'Put in the capacitor voltage V C, equal to V d c over 2: in state 1 the output voltage v o is plus V d c over 2.', step: 7,
      moves: { 'VC-2': 'V d c over 2 slides in where the capacitor voltage V C was.' } },
    { say: 'State 2: the loop runs through capacitor C 2, the load and switch S 2. Kirchhoff gives V C plus the output voltage v o, minus the switch voltage v S 2, equal to 0, and the closed switch S 2 has no voltage.', step: 8,
      moves: { 's-2': 'A 0 slides in for the switch voltage v S 2.' } },
    { say: 'Drop the minus 0.', step: 9 },
    { say: 'Subtract the capacitor voltage V C from both sides: the output voltage v o is minus V C.', step: 10,
      moves: { 'VC-1': 'The capacitor voltage V C crosses the equals sign and becomes minus V C.' } },
    { say: 'Put in V C equal to V d c over 2: in state 2 the output voltage v o is minus V d c over 2.', step: 11,
      moves: { 'VC-2': 'V d c over 2 slides in, with the minus sign in front.' } },
    { say: 'With numbers: a DC voltage V d c of 400 volts and a load resistance R of 10 ohms. Put 400 volts into the output voltage v o.', clear: true, show: 8, step: 0,
      moves: { 'V-1': '400 volts goes in for the DC voltage V d c.' } },
    { say: '400 divided by 2 is 200: the output voltage v o jumps between plus and minus 200 volts.', step: 1 },
    { say: 'The load current i o is the output voltage v o divided by the load resistance R.', step: 2,
      moves: { 'vo-1': 'Plus or minus 200 volts goes on top.', 'R-1': 'And 10 ohms goes underneath.' } },
    { say: '200 divided by 10: the load current i o is plus or minus 20 amps.', step: 3 },
    { say: 'The load power P is the output voltage v o squared, divided by the load resistance R.', step: 4,
      moves: { 'vo-1': 'Plus or minus 200 goes in, squared.', 'R-1': '10 ohms goes underneath.' } },
    { say: 'Plus or minus 200 squared is 40000 either way: the sign disappears, so both states deliver the same power.', step: 5 },
    { say: '40000 divided by 10: the load power P is 4000 watts.', step: 6 },
    { say: 'Check: the output voltage v o times the load current i o, 200 times 20, is 4000 watts, and minus 200 times minus 20 gives the same.', step: 7 },
    { say: 'With P W M instead of a square wave, the fundamental of the output voltage v o is the modulation index m a times V d c over 2. It can never exceed half the DC voltage V d c, so the DC voltage must be at least twice the peak AC voltage.', clear: true,
      show: { type: 'board', title: 'Half-bridge with PWM', tex: S`v_o = m_a\,\frac{V_{dc}}{2},\qquad 0 \le m_a \le 1`, html: S`so $V_{dc} \ge 2\,\hat V_{ac}$` } },
    { say: 'A quick check on that requirement.', show: 12 },
    { say: 'Right: a peak of 325 volts needs at least 650 volts of DC voltage V d c in a half-bridge.' },
    { say: 'In the lab, this leg is a ready-made power module. One module is a half-bridge inverter, a rectifier, or a buck or boost converter, depending only on how its switches are driven. Two modules make a full bridge, and three make a three-phase bridge.', clear: true, show: 10 },
    { say: 'Your turn: a half-bridge with new numbers.', clear: true, show: 11 },
    { say: 'Well done: half the DC voltage, then Ohm’s law, then the power.' },
    { say: 'To sum up: two switches, two states, and the output voltage v o is plus or minus half the DC voltage V d c.', clear: true,
      show: { type: 'board', title: 'Half-bridge', tex: S`v_o = \pm\frac{V_{dc}}{2},\qquad i_o = \frac{v_o}{R},\qquad P = \frac{v_o^2}{R}` } },
  ],
};

// ───────────────────────────── Lesson 3 ─────────────────────────────
const FB_REVEAL_PLOT = { ...FB_PLOT, config: { ...FB_PLOT.config, params: { th: { ...FB_PLOT.config.params.th, value: 40 } } } };
const L3 = {
  id: 'full-bridge',
  title: 'Two-level full-bridge inverter (Exercise 5)',
  blocks: [
    // 0
    { type: 'text', html: S`<p>The <b>full-bridge</b> (H-bridge) uses two legs: $S_1$/$S_3$ meet at point $a$, $S_2$/$S_4$ at point $b$, and the load sits between $a$ and $b$. The switches work in diagonal pairs: $S_1S_4$ gives $v_o = +V_{dc}$, $S_2S_3$ gives $v_o = -V_{dc}$. There is only one DC capacitor and no midpoint, so the load sees the full DC voltage: twice the output of a half-bridge.</p>` },
    // 1
    { type: 'figure', svg: FB_SVG, caption: 'Single-phase two-level full-bridge inverter (the Exercise 5 circuit).' },
    // 2
    { type: 'figure', svg: FB1_SVG, caption: S`State 1: $S_1$, $S_4$ on, $v_o = +V_{dc}$.` },
    // 3
    { type: 'figure', svg: FB2_SVG, caption: S`State 2: $S_2$, $S_3$ on, $v_o = -V_{dc}$.` },
    // 4
    FB_PLOT,
    // 5
    { type: 'table', head: ['State', '$S_1, S_4$', '$S_2, S_3$', '$v_o$'], rows: [['1', '1', '0', S`$+V_{dc}$`], ['2', '0', '1', S`$-V_{dc}$`]] },
    // 6
    { type: 'callout', kind: 'def', title: 'Full-bridge: properties', html: S`<p>Four switches in two pairs, output $\pm V_{dc}$ (with PWM: $v_o = m_aV_{dc}$). The DC voltage only has to equal the peak AC voltage. Better waveform and efficiency than the half-bridge, double the output voltage, at the cost of more switches. Used in computer UPS units, single-phase solar inverters and auxiliary AC systems of electric vehicles.</p>` },
    // 7
    { type: 'derive', symbolic: true, title: 'Full-bridge output levels from KVL', colors: FBC, steps: [
      { kind: 'sub', label: S`State 1, KVL around the loop; ideal switches $v_{S1} = v_{S4} = 0$`, from: S`V_{dc} - \T{s-1}{v_{S1}} - \T{vo-1}{v_o} - \T{s-2}{v_{S4}} = 0\qquad v_{S1} = v_{S4} = \T{s-3}{0}`, to: S`V_{dc} - \T{s-3}{0} - \T{vo-1}{v_o} - \T{s-4}{0} = 0`, map: { 's-3': ['s-3', 's-4'] }, arrows: { 's-3': 'closed switches' },
        why: S`Around the loop $+ \to S_1 \to a \to R \to b \to S_4 \to -$: the source gives $+V_{dc}$; each switch $-v_S$; from $a$ to $b$ through the load is $-v_o$ ($v_o$ is positive at $a$). Closed ideal switches have no voltage.` },
      { kind: 'calc', label: S`Drop the two $-0$`, to: S`V_{dc} - \T{vo-1}{v_o} = 0`, why: 'Subtracting 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $+v_o$`, to: S`V_{dc} = \T{vo-1}{v_o}`, arrows: { 'vo-1': '+v_o on both sides' }, why: S`Adding $v_o$ to both sides cancels it on the left and makes it appear on the right with a plus.` },
      { kind: 'both', label: 'Swap the two sides', from: S`\T{V-1}{V_{dc}} = \T{vo-1}{v_o}`, to: S`\T{vo-1}{v_o} = +\T{V-1}{V_{dc}}`, arrows: { 'vo-1': 'swap', 'V-1': 'swap' }, why: S`State 1: the load sees the full DC voltage.` },
      { kind: 'sub', label: S`State 2, KVL around the other loop; $v_{S2} = v_{S3} = 0$`, from: S`V_{dc} - \T{s-1}{v_{S2}} + \T{vo-1}{v_o} - \T{s-2}{v_{S3}} = 0\qquad v_{S2} = v_{S3} = \T{s-3}{0}`, to: S`V_{dc} - \T{s-3}{0} + \T{vo-1}{v_o} - \T{s-4}{0} = 0`, map: { 's-3': ['s-3', 's-4'] }, arrows: { 's-3': 'closed switches' },
        why: S`Around the loop $+ \to S_2 \to b \to R \to a \to S_3 \to -$ we now pass the load from $b$ to $a$, from its minus end to its plus end, so $v_o$ enters with a plus.` },
      { kind: 'calc', label: S`Drop the two $-0$`, to: S`\T{V-1}{V_{dc}} + v_o = 0`, why: 'Subtracting 0 changes nothing.' },
      { kind: 'both', label: S`Both sides $-V_{dc}$`, to: S`v_o = -\T{V-1}{V_{dc}}`, arrows: { 'V-1': '−V_dc on both sides' }, why: S`State 2: the load is flipped across the source. The output swings between $+V_{dc}$ and $-V_{dc}$, double the half-bridge levels from the same DC voltage.` },
    ] },
    // 8
    { type: 'derive', title: S`Exercise 5 with numbers: $V_{dc} = 400$ V, $R = 20\ \Omega$`, given: S`\T{V-0}{V_{dc}} = 400\text{ V},\quad \T{R-0}{R} = 20\ \Omega,\quad T_0 = 20\text{ ms}`, colors: FBC, steps: [
      { kind: 'sub', label: 'Output levels', from: S`v_o = \pm\T{V-x}{V_{dc}}\qquad V_{dc} = \T{V-1}{400}`, to: S`v_o = \pm\T{V-1}{400}\text{ V}`, arrows: { 'V-1': 'V_dc' }, why: S`$+400$ V while $S_1, S_4$ are on (0 to 10 ms), $-400$ V while $S_2, S_3$ are on (10 to 20 ms).` },
      { kind: 'sub', label: "Ohm's law for the load", from: S`i_o = \frac{\T{vo-x}{v_o}}{\T{R-x}{R}}\qquad v_o = \T{vo-1}{\pm 400},\ R = \T{R-1}{20}`, to: S`i_o = \frac{\T{vo-1}{\pm 400}}{\T{R-1}{20}}`, arrows: { 'vo-1': 'v_o', 'R-1': 'R' }, why: 'The resistor current follows its voltage.' },
      { kind: 'calc', label: S`$400 \div 20$`, to: S`i_o = \pm 20\text{ A}`, why: 'A square-wave current in phase with the voltage.' },
      { kind: 'sub', label: S`Load power $P = v_o^2/R$`, from: S`P = \frac{\T{vo-x}{v_o^2}}{\T{R-x}{R}}\qquad v_o = \T{vo-1}{\pm 400},\ R = \T{R-1}{20}`, to: S`P = \frac{\T{vo-1}{(\pm 400)^2}}{\T{R-1}{20}}`, arrows: { 'vo-1': 'v_o', 'R-1': 'R' }, why: 'Power in a resistor: voltage squared over resistance.' },
      { kind: 'calc', label: S`$(\pm 400)^2 = 160000$`, to: S`P = \frac{\T{n-1}{160000}}{20}`, why: 'The sign disappears when squared.' },
      { kind: 'result', label: S`$160000 \div 20$`, to: S`P = 8000\text{ W}`, why: 'The same in both states: a constant 8 kW.' },
      { kind: 'sub', label: S`Battery current $I_{dc} = P/V_{dc}$`, from: S`I_{dc} = \frac{\T{P-x}{P}}{\T{V-x}{V_{dc}}}\qquad P = \T{P-1}{8000},\ V_{dc} = \T{V-1}{400}`, to: S`I_{dc} = \frac{\T{P-1}{8000}}{\T{V-1}{400}}`, arrows: { 'P-1': 'P', 'V-1': 'V_dc' }, why: 'Ideal switches lose nothing: the battery delivers the load power.' },
      { kind: 'calc', label: S`$8000 \div 400$`, to: S`I_{dc} = 20\text{ A}`, why: 'Constant: the bridge flips the load every half period, so the battery always sees the same 20 A.' },
      { kind: 'check', label: S`$P = v_o\,i_o$ in both states`, from: S`P = v_o\,i_o`, to: S`P = 400\cdot 20 = (-400)\cdot(-20) = 8000\text{ W}\ \checkmark`, why: 'Voltage times current gives the same power.' },
    ] },
    // 9
    { type: 'reveal', prompt: S`<b>Exercise 5 (a) and (b) on paper.</b> Draw the two switching-state circuits of the full-bridge square-wave inverter ($V_{dc} = 400$ V, $R = 20\ \Omega$, $S_1, S_4$ on for $0 \le t < 10$ ms): mark the closed switches and the current path. Then draw the load voltage over one period $T_0 = 20$ ms.`,
      blocks: [{ type: 'figure', svg: FB1_SVG, caption: 'State 1.' }, { type: 'figure', svg: FB2_SVG, caption: 'State 2.' }, FB_REVEAL_PLOT],
      checklist: [S`State 1: $S_1$ and $S_4$ closed, $S_2$ and $S_3$ open; current from $a$ to $b$ through $R$`, S`State 2: $S_2$ and $S_3$ closed; current from $b$ to $a$`, S`$v = +400$ V for $0 \le t < 10$ ms, $-400$ V for $10 \le t < 20$ ms`, 'Never both switches of one leg closed at the same time'] },
    // 10
    { type: 'guided', title: 'Your turn: a full-bridge square-wave inverter', problem: S`A full-bridge inverter converts a 48 V battery into a 50 Hz square wave across a load $R = 4\ \Omega$. $S_1$ and $S_4$ are on for the first half of each period, $S_2$ and $S_3$ for the second half.`, steps: [
      { prompt: 'Which switches conduct during the first half period?', ask: { kind: 'choice', choices: ['$S_1$ and $S_4$', '$S_1$ and $S_3$', '$S_2$ and $S_4$', '$S_1$ and $S_2$'], answer: 0 }, hint: S`Diagonal pairs; $S_1$ and $S_3$ are in the same leg.`, reveal: S`$S_1$ and $S_4$: $a$ to the plus rail, $b$ to the minus rail.` },
      { prompt: S`Load voltage $v$ in the first half period, in V.`, ask: { kind: 'numeric', answer: '48', tol: 0.01, label: 'v =' }, hint: S`The load sees the whole battery voltage.`, reveal: S`$v = +V_{dc} = +48$ V.` },
      { prompt: S`Load voltage $v$ in the second half period, in V.`, ask: { kind: 'numeric', answer: '-48', tol: 0.01, label: 'v =' }, hint: S`$S_2$, $S_3$ flip the load across the battery.`, reveal: S`$v = -V_{dc} = -48$ V.` },
      { prompt: S`At what time does $v$ first switch from $+48$ V to $-48$ V, in ms?`, ask: { kind: 'numeric', answer: '10', tol: 0.01, label: 't =' }, hint: S`$T_0 = 1/f = 1/50$ s $= 20$ ms; the switch-over is at half a period.`, reveal: S`$t = T_0/2 = 10$ ms.` },
      { prompt: S`Amplitude of the load current, in A.`, ask: { kind: 'numeric', answer: '12', tol: 0.01, label: '|i| =' }, hint: S`$i = v/R = 48/4$.`, reveal: S`$i = \pm 12$ A.` },
      { prompt: S`Load power $P$, in W.`, ask: { kind: 'numeric', answer: '576', tol: 0.01, label: 'P =' }, hint: S`$P = v^2/R = 48^2/4$.`, reveal: S`$P = 2304/4 = 576$ W.` },
    ], finale: S`The battery current is constant: $I_{dc} = P/V_{dc} = 576/48 = 12$ A.` },
    // 11
    { type: 'figure', svg: RECT_SVG, caption: 'Rectification mode (uncontrolled): with the transistors off, current flows through the anti-parallel diodes D1 and D4 into the DC capacitor.' },
    // 12
    { type: 'callout', kind: 'def', title: 'Rectification mode', html: S`<p><b>Uncontrolled:</b> all transistors off; the current cannot flow through the channels, only through the anti-parallel (free-wheeling) diodes: exactly a diode rectifier.</p><p><b>Controlled:</b> the pairs switch in the same sequence as for inversion; the transistors block forward voltage only but conduct both ways when on, so with the current reversed power flows from AC to DC. Used for regenerative braking and power factor correction.</p>` },
    // 13
    { type: 'quiz', question: 'The full-bridge works as an uncontrolled rectifier. Through which parts does the current flow?', choices: ['The anti-parallel diodes', 'The transistor channels', 'Only the DC capacitor', 'It cannot flow'], answer: 0,
      explain: 'With the transistors off their channels are blocked, so only the anti-parallel diodes can conduct: the bridge behaves exactly like a diode rectifier.' },
    // 14
    { type: 'callout', kind: 'note', title: 'Exercise 5 (c)–(e): the next module', html: S`<p>The square wave of amplitude $V_{dc}$ has the Fourier series $v(t) = \dfrac{4V_{dc}}{\pi}\displaystyle\sum_{n = 1,3,5,\dots}\dfrac{1}{n}\sin(n\omega_0 t)$. Its fundamental amplitude, spectrum and THD (Exercise 5 parts (c)–(e)) are worked in Lecture 7: Fourier analysis.</p>` },
  ],
  lecture: [
    { say: 'Put two half-bridge legs side by side and you get the full-bridge, also called the H-bridge. Exercise 5 is built on it: a 400 volt battery feeding a 20 ohm load resistor.', show: 1 },
    { say: 'Four switches: S 1 and S 3 form the left leg with midpoint a, S 2 and S 4 the right leg with midpoint b, and the load R sits between a and b. They work in diagonal pairs: S 1 with S 4, and S 2 with S 3.',
      write: S`(S_1, S_4)\ \text{or}\ (S_2, S_3)` },
    { say: 'State 1: switches S 1 and S 4 are on. Current leaves the plus terminal of the battery, runs through S 1 to point a, through the load R from a to b, and down through S 4 back to the minus terminal.', clear: true, show: 2 },
    { say: 'Point a is tied to the plus rail and point b to the minus rail, so the output voltage v o is plus V d c, the full battery voltage.', write: S`\text{state 1: } v_o = +V_{dc}` },
    { say: 'State 2: switches S 2 and S 3 are on. Now the current runs through S 2 to point b, through the load R from b to a, the other way round, and down through S 3.', show: 3 },
    { say: 'The load is flipped across the battery: the output voltage v o is minus V d c, and the load current i o reverses.', write: S`\text{state 2: } v_o = -V_{dc}` },
    { say: 'Those two circuits are Exercise 5 part a, the switching-state circuits. Switches S 1 and S 3 are never on together, and neither are switches S 2 and S 4: either pair would short the battery.', show: 5 },
    { say: 'Part b is the waveform. On top the switch pair S 1 and S 4, below it the switch pair S 2 and S 3, and at the bottom the load voltage v divided by the DC voltage V d c.', clear: true, show: 4 },
    { say: 'For the first 10 milliseconds switches S 1 and S 4 are on: the load voltage v is plus V d c, 400 volts.', set: { th: 10 } },
    { say: 'From 10 to 20 milliseconds switches S 2 and S 3 take over: the load voltage v is minus 400 volts.', set: { th: 20 } },
    { say: 'Then it repeats every 20 milliseconds: a square wave of amplitude V d c at 50 hertz. That is the answer to part b.', set: { th: 40 } },
    { say: 'Now the levels with Kirchhoff’s voltage law. In state 1, go around the current loop: plus the DC voltage V d c, minus the switch voltage v S 1, minus the output voltage v o, minus the switch voltage v S 4, equal to 0. Closed ideal switches have no voltage.', clear: true, show: 7, step: 0,
      moves: { 's-3': 'A 0 slides in for each switch voltage, v S 1 and v S 4.' } },
    { say: 'Minus 0 changes nothing: drop both.', step: 1 },
    { say: 'Add the output voltage v o to both sides.', step: 2,
      moves: { 'vo-1': 'The output voltage v o crosses the equals sign and arrives on the right with a plus.' } },
    { say: 'Swap the sides: in state 1 the output voltage v o is plus V d c.', step: 3,
      moves: { 'vo-1': 'The output voltage v o moves to the left.', 'V-1': 'The DC voltage V d c moves to the right.' } },
    { say: 'State 2: around the other loop we pass the load the other way, so the output voltage v o enters with a plus. Again the switch voltages v S 2 and v S 3 are 0.', step: 4,
      moves: { 's-3': 'A 0 slides in for each switch voltage, v S 2 and v S 3.' } },
    { say: 'Drop the two zeros: the DC voltage V d c plus the output voltage v o is 0.', step: 5 },
    { say: 'Subtract V d c from both sides: in state 2 the output voltage v o is minus V d c. Double the half-bridge levels, from the same DC voltage.', step: 6,
      moves: { 'V-1': 'The DC voltage V d c crosses the equals sign and becomes minus V d c.' } },
    { say: 'Exercise 5 with numbers: the DC voltage V d c is 400 volts and the load resistance R is 20 ohms. The output voltage v o is plus or minus 400 volts.', clear: true, show: 8, step: 0,
      moves: { 'V-1': '400 volts goes in for the DC voltage V d c.' } },
    { say: 'The load current i o is the output voltage v o divided by the load resistance R.', step: 1,
      moves: { 'vo-1': 'Plus or minus 400 volts goes on top.', 'R-1': 'And 20 ohms goes underneath.' } },
    { say: '400 divided by 20: the load current i o is a square wave of plus or minus 20 amps.', step: 2 },
    { say: 'The load power P is the output voltage v o squared, divided by the load resistance R.', step: 3,
      moves: { 'vo-1': 'Plus or minus 400 goes in, squared.', 'R-1': '20 ohms goes underneath.' } },
    { say: '400 squared is 160000, with either sign.', step: 4 },
    { say: 'Divided by 20: the load power P is 8000 watts, the same in both states.', step: 5 },
    { say: 'The battery current I d c is the power P divided by the DC voltage V d c.', step: 6,
      moves: { 'P-1': '8000 watts goes on top.', 'V-1': '400 volts goes underneath.' } },
    { say: 'That is 20 amps, and it is constant: the bridge flips the load every half period, but the battery always sees the same current I d c.', step: 7 },
    { say: 'Check: the output voltage v o times the load current i o, 400 times 20, is 8000 watts in both states.', step: 8 },
    { say: 'Now draw parts a and b yourself, on paper: both state circuits and one period of the load voltage. Then reveal and compare.', clear: true, show: 9 },
    { say: 'The key: diagonal pairs, and the load sees the whole DC voltage V d c in both directions.' },
    { say: 'Your turn: the same circuit with a 48 volt battery and a 4 ohm load at 50 hertz.', show: 10 },
    { say: 'Well done: plus and minus 48 volts, 12 amps, and 576 watts.' },
    { say: 'The full-bridge also runs backwards. With all transistors off, current from the AC side finds the anti-parallel diodes: up through diode D 1 into the DC capacitor C, and back through diode D 4. That is an uncontrolled diode rectifier.', clear: true, show: 11 },
    { say: 'Switch the pairs in the same sequence as for inverting, and current can also flow backwards through the transistor channels: controlled rectification, power from AC to DC. Regenerative braking and power factor correction use it.',
      write: S`\text{rectification: } P_{ac} \to P_{dc}` },
    { say: 'A question on the rectifier mode.', show: 13 },
    { say: 'Right: with the transistors off, only the diodes can conduct.' },
    { say: 'Exercise 5 continues in parts c to e with the spectrum of this square wave. Its Fourier series is 4 V d c over pi, times the sum over odd n of 1 over n times the sine of n omega nought t. That is the next module, Lecture 7.', clear: true,
      show: { type: 'board', title: 'Next: Exercise 5 (c)–(e)', tex: S`v(t) = \frac{4V_{dc}}{\pi}\sum_{n = 1,3,5,\dots}\frac{1}{n}\sin(n\omega_0 t)` } },
    { say: 'To sum up: switches S 1 and S 4 give plus V d c, switches S 2 and S 3 give minus V d c, and a resistive load R takes the power P, V d c squared over R.', clear: true,
      show: { type: 'board', title: 'Full-bridge', tex: S`v_o = \pm V_{dc},\qquad i_o = \pm\frac{V_{dc}}{R},\qquad P = \frac{V_{dc}^2}{R}` } },
  ],
};

// ───────────────────────────── Lesson 4 ─────────────────────────────
const L4 = {
  id: 'three-phase-2l',
  title: 'Three-phase two-level inverter: 180° conduction',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Three half-bridge legs make the <b>three-phase two-level inverter</b>: six switches, $S_1$/$S_4$ for phase $a$, $S_2$/$S_5$ for $b$, $S_3$/$S_6$ for $c$. Switches of one leg are complementary (one on, the other off). In <b>180° conduction</b> every switch is on for half a period and the legs are shifted by 120°, so exactly one switch changes every 60°.</p>` },
    // 1
    { type: 'figure', svg: TP_SVG, caption: 'Two-level three-phase inverter with a star-connected resistive load.' },
    // 2
    { type: 'callout', kind: 'def', title: '180° conduction', html: S`<p>$S_1$–$S_4$, $S_2$–$S_5$, $S_3$–$S_6$ are complementary. The pole voltage $v_a$ (phase $a$ to the DC midpoint) is $+V_{dc}/2$ when $S_1$ is on and $-V_{dc}/2$ when $S_4$ is on. Line voltages: $v_{ab} = v_a - v_b$, $v_{bc} = v_b - v_c$, $v_{ca} = v_c - v_a$.</p>` },
    // 3
    TP_PLOT,
    // 4
    { type: 'table', head: ['Sector', '$S_1S_2S_3$', '$v_{ab}$', '$v_{bc}$', '$v_{ca}$'], rows: [
      ['1 (0–60°)', '1 0 1', S`$V_{dc}$`, S`$-V_{dc}$`, '0'], ['2 (60–120°)', '1 0 0', S`$V_{dc}$`, '0', S`$-V_{dc}$`], ['3 (120–180°)', '1 1 0', '0', S`$V_{dc}$`, S`$-V_{dc}$`],
      ['4 (180–240°)', '0 1 0', S`$-V_{dc}$`, S`$V_{dc}$`, '0'], ['5 (240–300°)', '0 1 1', S`$-V_{dc}$`, '0', S`$V_{dc}$`], ['6 (300–360°)', '0 0 1', '0', S`$-V_{dc}$`, S`$V_{dc}$`],
      ['zero states', '1 1 1, 0 0 0', '0', '0', '0'],
    ] },
    // 5
    { type: 'derive', symbolic: true, title: 'Line-voltage levels from the pole voltages', colors: LLC, steps: [
      { kind: 'sub', label: S`State 1 0 0: $v_a = +V_{dc}/2$, $v_b = -V_{dc}/2$`, from: S`v_{ab} = \T{a-x}{v_a} - \T{b-x}{v_b}\qquad v_a = \T{a-1}{\frac{V_{dc}}{2}},\ v_b = \T{b-1}{-\frac{V_{dc}}{2}}`, to: S`v_{ab} = \T{a-1}{\frac{V_{dc}}{2}} - \left(\T{b-1}{-\frac{V_{dc}}{2}}\right)`, arrows: { 'a-1': 'v_a', 'b-1': 'v_b' },
        why: S`$S_1$ is on (phase $a$ on the plus rail), $S_5$ is on (phase $b$ on the minus rail). The negative value goes in brackets.` },
      { kind: 'calc', label: 'Minus a minus is a plus', to: S`v_{ab} = \frac{V_{dc}}{2} + \frac{V_{dc}}{2}`, why: S`$-(-x) = +x$.` },
      { kind: 'calc', label: 'Add the two halves', to: S`v_{ab} = \frac{2V_{dc}}{2}`, why: 'Same denominator: add the numerators.' },
      { kind: 'cancel', label: S`$2 \div 2 = 1$`, to: S`v_{ab} = V_{dc}`, why: 'Phase a on the plus rail, phase b on the minus rail: the line sees the whole DC voltage.' },
      { kind: 'sub', label: S`State 1 1 0: $v_a = v_b = +V_{dc}/2$`, from: S`v_{ab} = \T{a-x}{v_a} - \T{b-x}{v_b}\qquad v_a = \T{a-1}{\frac{V_{dc}}{2}},\ v_b = \T{b-1}{\frac{V_{dc}}{2}}`, to: S`v_{ab} = \T{a-1}{\frac{V_{dc}}{2}} - \T{b-1}{\frac{V_{dc}}{2}}`, arrows: { 'a-1': 'v_a', 'b-1': 'v_b' },
        why: S`$S_1$ and $S_2$ are both on: phases $a$ and $b$ sit on the same rail.` },
      { kind: 'result', label: 'Equal values cancel', to: S`v_{ab} = 0`, why: S`So a line voltage has three levels only: $+V_{dc}$, $0$, $-V_{dc}$.` },
    ] },
    // 6
    { type: 'derive', title: S`With numbers: $V_{dc} = 600$ V`, given: S`\T{V-0}{V_{dc}} = 600\text{ V}`, colors: LLC, steps: [
      { kind: 'sub', label: 'Pole voltage', from: S`v_a = \pm\frac{\T{V-x}{V_{dc}}}{2}\qquad V_{dc} = \T{V-1}{600}`, to: S`v_a = \pm\frac{\T{V-1}{600}}{2}`, arrows: { 'V-1': 'V_dc' }, why: 'Each leg connects its phase to one half of the DC link.' },
      { kind: 'calc', label: S`$600 \div 2$`, to: S`v_a = \pm 300\text{ V}`, why: S`$+300$ V with $S_1$ on, $-300$ V with $S_4$ on.` },
      { kind: 'sub', label: 'State 1 0 0', from: S`v_{ab} = \T{a-x}{v_a} - \T{b-x}{v_b}\qquad v_a = \T{a-1}{300},\ v_b = \T{b-1}{-300}`, to: S`v_{ab} = \T{a-1}{300} - (\T{b-1}{-300})`, arrows: { 'a-1': 'v_a', 'b-1': 'v_b' }, why: 'Phase a up, phase b down.' },
      { kind: 'calc', label: 'Minus a minus is a plus', to: S`v_{ab} = 300 + 300`, why: S`$-(-300) = +300$.` },
      { kind: 'result', label: S`$300 + 300$`, to: S`v_{ab} = 600\text{ V}`, why: 'The full DC voltage.' },
      { kind: 'check', label: S`Compare with $v_{ab} = V_{dc}$`, from: S`v_{ab} = V_{dc}`, to: S`v_{ab} = 600\text{ V}\ \checkmark`, why: 'The symbolic result gives the same number.' },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: pole and line voltages of a three-phase inverter', problem: S`A two-level three-phase inverter in 180° conduction has $V_{dc} = 540$ V.`, steps: [
      { prompt: S`Size of the pole voltage $|v_a|$, in V.`, ask: { kind: 'numeric', answer: '270', tol: 0.01, label: '|v_a| =' }, hint: S`$v_a = \pm V_{dc}/2$.`, reveal: S`$v_a = \pm 270$ V.` },
      { prompt: S`$v_{ab}$ in sector 2 (switches $S_1S_2S_3 = 1\,0\,0$), in V.`, ask: { kind: 'numeric', answer: '540', tol: 0.01, label: 'v_ab =' }, hint: S`$v_a = +270$, $v_b = -270$: $270 - (-270)$.`, reveal: S`$v_{ab} = 540$ V $= V_{dc}$.` },
      { prompt: S`$v_{ab}$ in sector 3 ($1\,1\,0$), in V.`, ask: { kind: 'numeric', answer: '0', tol: 0.01, label: 'v_ab =' }, hint: S`Both $a$ and $b$ are on the plus rail.`, reveal: S`$v_{ab} = 270 - 270 = 0$.` },
      { prompt: S`$v_{ab}$ in sector 5 ($0\,1\,1$), in V.`, ask: { kind: 'numeric', answer: '-540', tol: 0.01, label: 'v_ab =' }, hint: S`$a$ is down, $b$ is up: $-270 - 270$.`, reveal: S`$v_{ab} = -540$ V.` },
      { prompt: S`Which three switches are on in sector 4 ($S_1S_2S_3 = 0\,1\,0$)?`, ask: { kind: 'choice', choices: ['$S_4$, $S_2$, $S_6$', '$S_1$, $S_5$, $S_3$', '$S_2$, $S_5$, $S_6$', '$S_4$, $S_5$, $S_6$'], answer: 0 }, hint: S`A 0 for an upper switch means its complement is on: $S_1 = 0 \Rightarrow S_4$ on.`, reveal: S`$S_4$ (phase $a$ down), $S_2$ (phase $b$ up), $S_6$ (phase $c$ down).` },
      { prompt: 'How many switch patterns does the bridge have in total, including the two zero states?', ask: { kind: 'numeric', answer: '8', tol: 0.01, label: 'patterns =' }, hint: S`Three legs, each up or down: $2\cdot 2\cdot 2$.`, reveal: S`$2^3 = 8$: six active patterns and the zero states 1 1 1 and 0 0 0.` },
    ], finale: S`Line voltage: $+V_{dc}$ when its first phase is up and the second down, $-V_{dc}$ the other way, 0 when both share a rail.` },
    // 8
    { type: 'quiz', question: S`Why are $S_1$ and $S_4$ never on at the same time?`, choices: ['They would short-circuit the DC source through leg a', 'The load would see zero voltage', 'The output frequency would double', S`Phase $a$ would get $2V_{dc}$`], answer: 0,
      explain: S`$S_1$ and $S_4$ are in series across the DC link: both on is a short circuit (shoot-through). That is why the switches of a leg are complementary.` },
  ],
  lecture: [
    { say: 'For three-phase loads, take three half-bridge legs: six switches, S 1 to S 6. The legs a, b and c feed a star-connected load of three resistors R with star point N.', show: 1 },
    { say: 'Switches in the same leg are complementary: S 1 and S 4, S 2 and S 5, S 3 and S 6. When one is on the other is off, so a leg never shorts the DC source.',
      write: S`S_1 \leftrightarrow S_4,\qquad S_2 \leftrightarrow S_5,\qquad S_3 \leftrightarrow S_6` },
    { say: 'In 180 degree conduction each switch is on for half a period. Leg b starts 120 degrees after leg a, and leg c another 120 degrees later.',
      write: S`\text{each switch on for } 180^\circ,\ \text{legs shifted by } 120^\circ` },
    { say: 'The pole voltage v a of leg a, measured from the DC midpoint, is plus V d c over 2 while switch S 1 is on, and minus V d c over 2 while switch S 4 is on.', write: S`v_a = \pm\frac{V_{dc}}{2}` },
    { say: 'Here are the gate signals of the upper switches S 1, S 2 and S 3, and at the bottom the line voltage v a b. The dashed lines cut the period into six sectors of 60 degrees.', clear: true, show: 3 },
    { say: 'Sector 1, from 0 to 60 degrees: switches S 1 and S 3 are on, switch S 2 is off. Phase a is up and phase b is down, so the line voltage v a b is plus V d c.', set: { th: 60 } },
    { say: 'Sector 2: switch S 3 turns off. The pattern is 1 0 0, and the line voltage v a b stays at plus V d c.', set: { th: 120 } },
    { say: 'Sector 3: switch S 2 turns on, pattern 1 1 0. Phases a and b are both up, so the line voltage v a b is 0.', set: { th: 180 } },
    { say: 'Sector 4: switch S 1 turns off, pattern 0 1 0. Now b is up and a is down: the line voltage v a b is minus V d c.', set: { th: 240 } },
    { say: 'Sector 5, pattern 0 1 1: still minus V d c.', set: { th: 300 } },
    { say: 'Sector 6, pattern 0 0 1: a and b are both down, and the line voltage v a b is 0 again. Exactly one switch changes at every 60 degree step.', set: { th: 360 } },
    { say: 'The table lists all eight patterns. The six active ones build the waveform; 1 1 1 and 0 0 0 put every phase on the same rail and give zero line voltage.', show: 4 },
    { say: 'Now the line voltage levels. The line voltage v a b is the pole voltage v a minus the pole voltage v b. In state 1 0 0, v a is plus V d c over 2 and v b is minus V d c over 2.', clear: true, show: 5, step: 0,
      moves: { 'a-1': 'Plus V d c over 2 goes in for the pole voltage v a.', 'b-1': 'Minus V d c over 2 goes in for the pole voltage v b, in brackets.' } },
    { say: 'Minus a minus is a plus.', step: 1 },
    { say: 'Two halves of the DC voltage V d c make 2 V d c over 2.', step: 2 },
    { say: '2 over 2 is 1: the line voltage v a b is the full DC voltage V d c.', step: 3 },
    { say: 'In state 1 1 0, both pole voltages v a and v b are plus V d c over 2.', step: 4,
      moves: { 'a-1': 'Plus V d c over 2 goes in for the pole voltage v a.', 'b-1': 'And the same goes in for the pole voltage v b.' } },
    { say: 'They cancel: the line voltage v a b is 0. A line voltage has only three levels: plus V d c, 0 and minus V d c.', step: 5 },
    { say: 'With a DC voltage V d c of 600 volts: the pole voltage v a is plus or minus 600 over 2.', clear: true, show: 6, step: 0,
      moves: { 'V-1': '600 volts goes in for the DC voltage V d c.' } },
    { say: 'That is plus or minus 300 volts.', step: 1 },
    { say: 'In state 1 0 0 the pole voltage v a is 300 volts and the pole voltage v b is minus 300 volts.', step: 2,
      moves: { 'a-1': '300 goes in for the pole voltage v a.', 'b-1': 'Minus 300 goes in for the pole voltage v b.' } },
    { say: 'Minus minus 300 is plus 300.', step: 3 },
    { say: 'So the line voltage v a b is 600 volts.', step: 4 },
    { say: 'Check: the formula said the line voltage v a b equals the DC voltage V d c, and that is 600 volts.', step: 5 },
    { say: 'Your turn: a 540 volt DC link. Pole voltages, line voltages, and which switches are on.', clear: true, show: 7 },
    { say: 'Well done: the line voltage v a b only ever takes plus V d c, 0 or minus V d c.' },
    { say: 'And why the complementary pairs?', show: 8 },
    { say: 'Right: switches S 1 and S 4 together would short the DC source through leg a.' },
    { say: 'To sum up: 180 degree conduction, legs shifted by 120 degrees, six sectors, and a line voltage v a b stepping between plus V d c, 0 and minus V d c.', clear: true,
      show: { type: 'board', title: '180° conduction', tex: S`v_{ab} = v_a - v_b \in \left\{+V_{dc},\ 0,\ -V_{dc}\right\}` } },
  ],
};

// ───────────────────────────── Lesson 5 ─────────────────────────────
const L5 = {
  id: 'six-step',
  title: 'Six-step phase voltages of the three-phase inverter',
  blocks: [
    // 0
    { type: 'text', html: S`<p>The <b>phase voltage</b> $v_{aN}$ is the voltage across the load resistor of phase $a$, measured to the star point $N$. In every active state one phase is alone on one rail and the other two share the other rail, so the load is $R$ in series with $R \parallel R$: a voltage divider. The result is a <b>six-step</b> waveform with levels $\pm V_{dc}/3$ and $\pm 2V_{dc}/3$.</p>` },
    // 1
    { type: 'figure', svg: TP1_SVG, caption: S`State 1 0 0: $S_1$, $S_5$, $S_6$ on.` },
    // 2
    { type: 'figure', svg: EQ_SVG, caption: S`The same state as a circuit: $R_a$ in series with $R_b \parallel R_c$.` },
    // 3
    { type: 'derive', symbolic: true, title: S`Phase voltages in state 1 0 0 (equal resistors $R$)`, colors: SIXC, steps: [
      { kind: 'sub', label: S`$R_b \parallel R_c$, both equal to $R$`, from: S`R_p = \frac{\T{Rb-x}{R_b}\,\T{Rc-x}{R_c}}{\T{Rb-y}{R_b} + \T{Rc-y}{R_c}}\qquad R_b = R_c = \T{R-1}{R}`, to: S`R_p = \frac{\T{R-1}{R}\cdot\T{R-2}{R}}{\T{R-3}{R} + \T{R-4}{R}}`, map: { 'R-1': ['R-1', 'R-2', 'R-3', 'R-4'] }, arrows: { 'R-1': 'R everywhere' },
        why: 'Two resistors in parallel: product over sum. Phases b and c are both on the minus rail, so their resistors are in parallel.' },
      { kind: 'calc', label: S`$R\cdot R = R^2$`, to: S`R_p = \frac{\T{R-5}{R^2}}{R + R}`, why: 'A number times itself is its square.' },
      { kind: 'calc', label: S`$R + R = 2R$`, to: S`R_p = \frac{R^2}{\T{R-6}{2R}}`, why: 'Two equal terms add to twice one of them.' },
      { kind: 'cancel', label: S`One $R$ cancels`, to: S`R_p = \frac{R}{2}`, why: S`$\frac{R\cdot R}{2\cdot R}$: one $R$ on top and the $R$ underneath divide to 1. Two equal resistors in parallel make half of one.` },
      { kind: 'sub', label: S`Voltage divider, with $R_p = R/2$`, from: S`v_{aN} = V_{dc}\,\frac{R}{R + \T{Rp-1}{R_p}}\qquad R_p = \T{Rp-2}{\frac{R}{2}}`, to: S`v_{aN} = V_{dc}\,\frac{R}{R + \T{Rp-2}{\frac{R}{2}}}`, arrows: { 'Rp-2': 'R_p = R/2' },
        why: S`$R_a$ and $R_p$ are in series across $V_{dc}$; $R_a$ takes the share $R/(R + R_p)$ of the voltage.` },
      { kind: 'expand', label: S`Write $R$ as $\frac{2R}{2}$`, from: S`v_{aN} = V_{dc}\,\frac{R}{\T{R-1}{R} + \frac{R}{2}}`, to: S`v_{aN} = V_{dc}\,\frac{R}{\T{R-1}{\frac{2R}{2}} + \frac{R}{2}}`, why: S`To add $R$ and $\frac{R}{2}$ they need the same denominator; $\frac{2R}{2}$ is just $R$.` },
      { kind: 'calc', label: S`$\frac{2R}{2} + \frac{R}{2} = \frac{3R}{2}$`, to: S`v_{aN} = V_{dc}\,\frac{R}{\T{R-2}{\frac{3R}{2}}}`, why: 'Same denominator: add the numerators.' },
      { kind: 'calc', label: 'Dividing by a fraction: multiply by its reciprocal', to: S`v_{aN} = V_{dc}\cdot R\cdot\T{R-3}{\frac{2}{3R}}`, why: S`$\dfrac{R}{3R/2} = R\cdot\dfrac{2}{3R}$.` },
      { kind: 'cancel', label: S`$R$ cancels`, from: S`v_{aN} = V_{dc}\cdot\T{R-4}{R}\cdot\frac{2}{3\T{R-5}{R}}`, to: S`v_{aN} = V_{dc}\cdot\frac{2}{3}`, why: S`$R$ on top and $R$ underneath divide to 1: the result does not depend on $R$.` },
      { kind: 'result', label: 'Write as one fraction', to: S`v_{aN} = \frac{2V_{dc}}{3}`, why: 'The phase alone on its rail gets two thirds of the DC voltage.' },
      { kind: 'sub', label: S`Phase $a$ on $+$, phase $b$ on $-$: $v_{ab} = V_{dc}$`, from: S`v_{ab} = v_{aN} - v_{bN}\qquad v_{ab} = \T{V-1}{V_{dc}}`, to: S`\T{V-1}{V_{dc}} = v_{aN} - v_{bN}`, arrows: { 'V-1': 'v_ab = V_dc' },
        why: S`The line voltage is the difference of the two phase voltages (both measured to $N$), and in this state it is the whole DC voltage.` },
      { kind: 'both', label: S`Both sides $+v_{bN}$`, from: S`V_{dc} = v_{aN} - \T{vbN-1}{v_{bN}}`, to: S`V_{dc} + \T{vbN-1}{v_{bN}} = v_{aN}`, arrows: { 'vbN-1': '+v_bN on both sides' }, why: S`Adding $v_{bN}$ cancels it on the right and makes it appear on the left with a plus.` },
      { kind: 'both', label: S`Both sides $-V_{dc}$`, from: S`\T{V-1}{V_{dc}} + v_{bN} = v_{aN}`, to: S`v_{bN} = v_{aN} - \T{V-1}{V_{dc}}`, arrows: { 'V-1': '−V_dc on both sides' }, why: S`Subtracting $V_{dc}$ leaves $v_{bN}$ alone on the left; the sides are written the other way round.` },
      { kind: 'sub', label: S`Put in $v_{aN} = \frac{2V_{dc}}{3}$`, from: S`v_{bN} = \T{vaN-1}{v_{aN}} - V_{dc}\qquad v_{aN} = \T{vaN-2}{\frac{2V_{dc}}{3}}`, to: S`v_{bN} = \T{vaN-2}{\frac{2V_{dc}}{3}} - V_{dc}`, arrows: { 'vaN-2': 'v_aN' }, why: 'The result from above.' },
      { kind: 'expand', label: S`Write $V_{dc}$ as $\frac{3V_{dc}}{3}$`, from: S`v_{bN} = \frac{2V_{dc}}{3} - \T{V-1}{V_{dc}}`, to: S`v_{bN} = \frac{2V_{dc}}{3} - \T{V-1}{\frac{3V_{dc}}{3}}`, why: 'Same denominator before subtracting.' },
      { kind: 'result', label: S`$2 - 3 = -1$`, to: S`v_{bN} = -\frac{V_{dc}}{3}`, why: S`Phases $b$ and $c$ share the minus rail and get one third each: $v_{bN} = v_{cN} = -V_{dc}/3$. Check: $v_{aN} + v_{bN} + v_{cN} = \frac{2}{3} - \frac{1}{3} - \frac{1}{3} = 0$ (times $V_{dc}$), as for any balanced star.` },
    ] },
    // 4
    { type: 'derive', title: S`With numbers: $V_{dc} = 600$ V, $R = 10\ \Omega$`, given: S`\T{V-0}{V_{dc}} = 600\text{ V},\quad \T{R-0}{R} = 10\ \Omega`, colors: SIXC, steps: [
      { kind: 'sub', label: 'Parallel pair', from: S`R_p = \frac{\T{R-x}{R}}{2}\qquad R = \T{R-1}{10}`, to: S`R_p = \frac{\T{R-1}{10}}{2}`, arrows: { 'R-1': 'R' }, why: 'Two equal resistors in parallel.' },
      { kind: 'calc', label: S`$10 \div 2$`, to: S`R_p = 5\ \Omega`, why: 'Half of 10 Ω.' },
      { kind: 'sub', label: 'Phase voltage of the lone phase', from: S`v_{aN} = \frac{2\,\T{V-x}{V_{dc}}}{3}\qquad V_{dc} = \T{V-1}{600}`, to: S`v_{aN} = \frac{2\cdot\T{V-1}{600}}{3}`, arrows: { 'V-1': 'V_dc' }, why: 'Phase a is alone on the plus rail.' },
      { kind: 'calc', label: S`$2\cdot 600$`, to: S`v_{aN} = \frac{1200}{3}`, why: 'Multiply the top.' },
      { kind: 'result', label: S`$1200 \div 3$`, to: S`v_{aN} = 400\text{ V}`, why: 'Two thirds of 600 V.' },
      { kind: 'sub', label: 'Phase voltage of the paired phases', from: S`v_{bN} = -\frac{\T{V-x}{V_{dc}}}{3}\qquad V_{dc} = \T{V-1}{600}`, to: S`v_{bN} = -\frac{\T{V-1}{600}}{3}`, arrows: { 'V-1': 'V_dc' }, why: 'Phases b and c share the minus rail.' },
      { kind: 'result', label: S`$600 \div 3$`, to: S`v_{bN} = v_{cN} = -200\text{ V}`, why: S`Check the sum: $400 - 200 - 200 = 0$.` },
      { kind: 'sub', label: S`Phase current $i_a = V_{dc}/(R + R_p)$`, from: S`i_a = \frac{\T{V-x}{V_{dc}}}{\T{R-x}{R} + \T{Rp-x}{R_p}}\qquad V_{dc} = \T{V-1}{600},\ R = \T{R-1}{10},\ R_p = \T{Rp-1}{5}`, to: S`i_a = \frac{\T{V-1}{600}}{\T{R-1}{10} + \T{Rp-1}{5}}`, arrows: { 'V-1': 'V_dc', 'R-1': 'R', 'Rp-1': 'R_p' }, why: S`The whole DC current flows through $R_a$, then through the parallel pair.` },
      { kind: 'calc', label: S`$10 + 5$`, to: S`i_a = \frac{600}{15}`, why: 'Series resistances add.' },
      { kind: 'result', label: S`$600 \div 15$`, to: S`i_a = 40\text{ A}`, why: S`It splits equally: $i_b = i_c = 20$ A, flowing back to the minus rail.` },
      { kind: 'check', label: "Ohm's law on phase a", from: S`v_{aN} = i_a\,R`, to: S`v_{aN} = 40\cdot 10 = 400\text{ V}\ \checkmark`, why: 'The current through R_a gives back the phase voltage.' },
    ] },
    // 5
    SIX_PLOT,
    // 6
    { type: 'table', head: ['Sector', '$S_1S_2S_3$', '$v_{aN}$', '$v_{bN}$', '$v_{cN}$', '$v_{ab}$'], rows: [
      ['1', '1 0 1', S`$+V_{dc}/3$`, S`$-2V_{dc}/3$`, S`$+V_{dc}/3$`, S`$+V_{dc}$`], ['2', '1 0 0', S`$+2V_{dc}/3$`, S`$-V_{dc}/3$`, S`$-V_{dc}/3$`, S`$+V_{dc}$`],
      ['3', '1 1 0', S`$+V_{dc}/3$`, S`$+V_{dc}/3$`, S`$-2V_{dc}/3$`, '0'], ['4', '0 1 0', S`$-V_{dc}/3$`, S`$+2V_{dc}/3$`, S`$-V_{dc}/3$`, S`$-V_{dc}$`],
      ['5', '0 1 1', S`$-2V_{dc}/3$`, S`$+V_{dc}/3$`, S`$+V_{dc}/3$`, S`$-V_{dc}$`], ['6', '0 0 1', S`$-V_{dc}/3$`, S`$-V_{dc}/3$`, S`$+2V_{dc}/3$`, '0'],
    ] },
    // 7
    { type: 'guided', title: 'Your turn: six-step phase voltages', problem: S`A three-phase two-level inverter with $V_{dc} = 540$ V in 180° conduction feeds a star load of three $9\ \Omega$ resistors.`, steps: [
      { prompt: S`State 1 0 0: resistance $R_p$ of phases $b$ and $c$ in parallel, in Ω.`, ask: { kind: 'numeric', answer: '4.5', tol: 0.01, label: 'R_p =' }, hint: S`Two equal resistors in parallel: $R/2$.`, reveal: S`$R_p = 9/2 = 4.5\ \Omega$.` },
      { prompt: S`Phase voltage $v_{aN}$ in state 1 0 0, in V.`, ask: { kind: 'numeric', answer: '360', tol: 0.01, label: 'v_aN =' }, hint: S`The lone phase gets $\frac{2}{3}V_{dc}$, or use the divider $540\cdot\frac{9}{9 + 4.5}$.`, reveal: S`$v_{aN} = \frac{2\cdot 540}{3} = 360$ V.` },
      { prompt: S`Phase voltage $v_{bN}$ in state 1 0 0, in V.`, ask: { kind: 'numeric', answer: '-180', tol: 0.01, label: 'v_bN =' }, hint: S`$v_{bN} = v_{aN} - V_{dc}$.`, reveal: S`$v_{bN} = 360 - 540 = -180$ V $= -V_{dc}/3$.` },
      { prompt: S`Phase current $i_a$ in state 1 0 0, in A.`, ask: { kind: 'numeric', answer: '40', tol: 0.01, label: 'i_a =' }, hint: S`$i_a = \dfrac{V_{dc}}{R + R_p} = \dfrac{540}{13.5}$.`, reveal: S`$i_a = 40$ A (check: $40\cdot 9 = 360$ V).` },
      { prompt: S`Phase voltage $v_{aN}$ in state 1 1 0 (phases $a$ and $b$ share the plus rail), in V.`, ask: { kind: 'numeric', answer: '180', tol: 0.01, label: 'v_aN =' }, hint: S`A phase that shares its rail gets one third of $V_{dc}$.`, reveal: S`$v_{aN} = V_{dc}/3 = +180$ V, and $v_{cN} = -360$ V.` },
    ], finale: S`Alone on a rail: $\pm\frac{2}{3}V_{dc}$. Sharing a rail: $\pm\frac{1}{3}V_{dc}$.` },
  ],
  lecture: [
    { say: 'The line voltage was easy. Now the voltage across each load resistor, the phase voltage, measured from the star point N. Take state 1 0 0: switches S 1, S 5 and S 6 are on.', show: 1 },
    { say: 'The current flows in through phase a, splits at the star point N, and returns through phases b and c.', write: S`1\,0\,0:\quad a \to +,\qquad b,\ c \to -` },
    { say: 'Redraw it as a circuit: the resistor R a of phase a in series with R b and R c in parallel, across the DC voltage V d c. The phase voltage v a N is the voltage across R a.', show: 2 },
    { say: 'First the parallel pair: product over sum, with resistors R b and R c both equal to R.', clear: true, show: 3, step: 0,
      moves: { 'R-1': 'R goes into all four places: twice on top, twice in the sum.' } },
    { say: 'The resistance R times R is R squared.', step: 1 },
    { say: 'The resistance R plus R is 2 R.', step: 2 },
    { say: 'One R cancels top and bottom: the parallel resistance R p is R over 2.', step: 3 },
    { say: 'Now the voltage divider: the phase voltage v a N is the DC voltage V d c times R, over R plus the parallel resistance R p. Put in R over 2.', step: 4,
      moves: { 'Rp-2': 'R over 2 slides in where the parallel resistance R p was.' } },
    { say: 'To add the resistance R and R over 2, write R as 2 R over 2.', step: 5 },
    { say: '2 R over 2 plus R over 2 is 3 R over 2.', step: 6 },
    { say: 'Dividing by a fraction is multiplying by its reciprocal: the resistance R times 2 over 3 R.', step: 7 },
    { say: 'The resistance R on top and R underneath cancel.', step: 8 },
    { say: 'So the phase voltage v a N is 2 V d c over 3: two thirds of the DC voltage.', step: 9 },
    { say: 'Now phase b. The line voltage v a b is the phase voltage v a N minus the phase voltage v b N, and in this state it is the full DC voltage V d c.', step: 10,
      moves: { 'V-1': 'The DC voltage V d c takes the place of the line voltage v a b.' } },
    { say: 'Add the phase voltage v b N to both sides.', step: 11,
      moves: { 'vbN-1': 'The phase voltage v b N crosses the equals sign and arrives on the left with a plus.' } },
    { say: 'Subtract the DC voltage V d c from both sides.', step: 12,
      moves: { 'V-1': 'The DC voltage V d c crosses to the right and becomes minus V d c.' } },
    { say: 'Put in the phase voltage v a N, 2 V d c over 3.', step: 13,
      moves: { 'vaN-2': '2 V d c over 3 slides in for the phase voltage v a N.' } },
    { say: 'To subtract, write the DC voltage V d c as 3 V d c over 3.', step: 14 },
    { say: '2 minus 3 is minus 1: the phase voltage v b N is minus V d c over 3, and v c N is the same.', step: 15 },
    { say: 'With numbers: a DC voltage V d c of 600 volts and a resistance R of 10 ohms per phase. The parallel resistance R p is R over 2.', clear: true, show: 4, step: 0,
      moves: { 'R-1': '10 ohms goes in for the resistance R.' } },
    { say: '10 over 2: the parallel resistance R p is 5 ohms.', step: 1 },
    { say: 'The phase voltage v a N is 2 times the DC voltage V d c, over 3.', step: 2,
      moves: { 'V-1': '600 volts goes in for the DC voltage V d c.' } },
    { say: '2 times 600 is 1200.', step: 3 },
    { say: '1200 over 3: the phase voltage v a N is 400 volts.', step: 4 },
    { say: 'The phase voltage v b N is minus the DC voltage V d c over 3.', step: 5,
      moves: { 'V-1': '600 volts goes in for the DC voltage V d c.' } },
    { say: 'Minus 600 over 3: the phase voltages v b N and v c N are minus 200 volts.', step: 6 },
    { say: 'The phase current i a is the DC voltage V d c divided by the total resistance, R plus R p.', step: 7,
      moves: { 'V-1': '600 volts goes on top.', 'R-1': '10 ohms goes underneath.', 'Rp-1': 'And 5 ohms joins it.' } },
    { say: '10 plus 5 is 15.', step: 8 },
    { say: '600 over 15: the phase current i a is 40 amps, which splits into 20 amps in each of phases b and c.', step: 9 },
    { say: 'Check with Ohm’s law: the phase current i a times the resistance R, 40 times 10, is 400 volts, the phase voltage v a N.', step: 10 },
    { say: 'Do this for all six sectors and the phase voltage v a N takes six steps per period: one third, two thirds, one third of the DC voltage V d c, then the same below zero. The dashed curves are the line voltage v a b and the fundamental.', clear: true, show: 5 },
    { say: 'The rule in one line: the phase that is alone on its rail gets two thirds of the DC voltage V d c, and the two that share a rail get one third each.', show: 6 },
    { say: 'Your turn: a 540 volt DC link and 9 ohm resistors.', clear: true, show: 7 },
    { say: 'Well done: alone on a rail, two thirds; sharing a rail, one third.' },
    { say: 'To sum up: the phase voltage v a N steps through plus and minus V d c over 3 and 2 V d c over 3, and the line voltage v a b through plus and minus V d c and 0.', clear: true,
      show: { type: 'board', title: 'Six-step', tex: S`v_{aN} \in \left\{\pm\frac{V_{dc}}{3},\ \pm\frac{2V_{dc}}{3}\right\},\qquad v_{ab} \in \left\{\pm V_{dc},\ 0\right\}` } },
  ],
};

// ───────────────────────────── Lesson 6 ─────────────────────────────
const L6 = {
  id: 'ac-filter',
  title: 'The AC-side low-pass filter',
  blocks: [
    // 0
    { type: 'text', html: S`<p>The inverter output is a square wave or a train of PWM pulses: a fundamental plus harmonics and switching ripple far above 50 Hz. A <b>low-pass filter</b> between the inverter and the grid lets the fundamental through and attenuates the high frequencies.</p>` },
    // 1
    { type: 'figure', svg: LPF_SVG, caption: 'An inverter connected to the AC grid through a low-pass filter.' },
    // 2
    FILTER_PLOT,
    // 3
    { type: 'figure', svg: FILTER_SVG, caption: 'L-, LC- and LCL-type filters.' },
    // 4
    { type: 'callout', kind: 'def', title: 'Filter types', html: S`<p><b>L</b>: one series inductor. Reduces the switching ripple; simple and cheap, but limited attenuation, so it must be large.</p><p><b>LC</b>: series inductor and shunt capacitor. Better attenuation with a smaller inductor; the capacitor can resonate, so damping is needed.</p><p><b>LCL</b>: two inductors and a shunt capacitor. Very high attenuation with much smaller inductors, needs damping; the best choice for grid-connected inverters.</p><p>The size follows the operating conditions, the load and the grid code (e.g. voltage THD below 5 % for low voltage, below 1 kV): a smaller filter costs less but attenuates less.</p>` },
    // 5
    { type: 'quiz', question: 'Which filter gives the strongest attenuation of the switching ripple with the smallest inductors, and is the usual choice for grid-connected inverters?', choices: ['LCL', 'L', 'LC', 'No filter: the grid absorbs the ripple'], answer: 0,
      explain: 'The LCL filter (two inductors around a shunt capacitor) attenuates most for its size; like the LC filter it needs damping of its resonance.' },
    // 6
    { type: 'quiz', question: 'A grid-connected inverter on a low-voltage grid (below 1 kV) must keep its voltage THD below about:', choices: ['5 %', '45 %', '0.05 %', '25 %'], answer: 0,
      explain: 'A typical grid-code limit for low voltage is 5 %. An unfiltered square wave has about 45 %, which is why a filter (or PWM plus a filter) is needed.' },
  ],
  lecture: [
    { say: 'The inverter delivers a square wave or a train of P W M pulses, but the grid wants a clean sine. Between them sits a low-pass filter, L P F.', show: 1 },
    { say: 'The switching ripple sits at the switching frequency f s w, kilohertz, far above the 50 hertz fundamental f 1. A low-pass filter passes the low frequency and blocks the high one.', write: S`f_{sw} \gg f_1 = 50\text{ Hz}` },
    { say: 'Here is the problem. The first curve is an unfiltered inverter voltage: a 50 hertz sine with a fast switching ripple on top. The second curve shows what is left after the filter; with no filter yet, the two are the same.', clear: true, show: 2 },
    { say: 'Add a low-pass filter: the 50 hertz fundamental passes, and the fast ripple shrinks.', set: { att: 0.3 } },
    { say: 'Three filter types. The L-type is a single series inductor L: simple and cheap, but its attenuation is limited, so it has to be large.', show: 3 },
    { say: 'The L C type adds a shunt capacitor C: better attenuation with a smaller inductor, but the capacitor can resonate, so it needs damping.', write: S`\text{attenuation: L} < \text{LC} < \text{LCL}` },
    { say: 'The L C L type puts two inductors L 1 and L 2 around the capacitor: very high attenuation with small inductors, again with damping. It is the usual choice for grid-connected inverters.', mark: 'LCL' },
    { say: 'A bigger filter attenuates more, but it costs more and takes more space: attenuation against size.', set: { att: 0.08 } },
    { say: 'The size is set by the operating conditions, the load and the grid code. For low voltage, below 1 kilovolt, the voltage T H D must stay below 5 percent.', write: S`\mathrm{THD}_v < 5\,\%\quad (\text{below } 1\text{ kV})` },
    { say: 'T H D, the total harmonic distortion, compares the harmonics V 2, V 3 and so on with the fundamental V 1. You will compute it for the square wave in Lecture 7.', write: S`\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots}}{V_1}` },
    { say: 'Which filter would you pick for a grid-connected inverter?', clear: true, show: 5 },
    { say: 'Right: the L C L filter attenuates most for its size.' },
    { say: 'And the grid-code limit.', show: 6 },
    { say: 'Right: 5 percent for low voltage, against about 45 percent for a raw square wave.' },
    { say: 'To sum up: a low-pass filter passes the fundamental and blocks the switching ripple; L, L C and L C L in order of attenuation, sized by the grid code.', clear: true,
      show: { type: 'board', title: 'AC filter', tex: S`\text{L} < \text{LC} < \text{LCL},\qquad \mathrm{THD}_v < 5\,\%` } },
  ],
};

// ───────────────────────────── Lesson 7 ─────────────────────────────
const L7 = {
  id: 'three-level',
  title: 'Three-level and multilevel inverters',
  blocks: [
    // 0
    { type: 'text', html: S`<p>A <b>three-level</b> leg can also connect its output to the DC midpoint $n$, so the pole voltage takes three levels $+V_{dc}/2$, $0$, $-V_{dc}/2$. The classic circuit is the <b>neutral point clamped (NPC)</b> leg: four switches and two clamping diodes. Other three-level structures are the flying capacitor (FC) and the cascaded H-bridge (CHB). <b>Multilevel</b> converters such as the MMC take this further.</p>` },
    // 1
    { type: 'figure', svg: NPC_SVG, caption: 'Three-level NPC half-bridge inverter.' },
    // 2
    { type: 'figure', svg: NPC1_SVG, caption: S`State 1: $S_1$, $S_2$ on, $v_o = +V_{dc}/2$.` },
    // 3
    { type: 'figure', svg: NPC2_SVG, caption: S`State 2: $S_2$ on, current through $D_1$, $v_o = 0$.` },
    // 4
    { type: 'table', head: ['State', '$S_1$', '$S_2$', '$S_3$', '$S_4$', '$v_o$'], rows: [['1', '1', '1', '0', '0', S`$+V_{dc}/2$`], ['2', '0', '1', '0', '0', '0'], ['3', '0', '0', '1', '0', '0'], ['4', '0', '0', '1', '1', S`$-V_{dc}/2$`]] },
    // 5
    NPC_PLOT,
    // 6
    { type: 'callout', kind: 'def', title: 'Three-level NPC', html: S`<p>Half-bridge: 4 switches, 2 clamping diodes, pole voltage $+V_{dc}/2$, $0$, $-V_{dc}/2$. Each switch blocks only $V_{dc}/2$, so smaller-rated switches suffice, and the harmonic content improves; the price is complexity and twice the switches.</p><p>Full-bridge: two NPC legs, $4\times 4 = 16$ switch combinations, line voltage with five levels $\pm V_{dc}$, $\pm V_{dc}/2$, $0$. Three-phase NPC: $3^3 = 27$ combinations, much lower THD and a smaller filter; used in medium-voltage drives, wind turbines (DFIG) and STATCOMs.</p>` },
    // 7
    { type: 'figure', svg: FB3_SVG, caption: S`Three-level full-bridge: each leg picks $+V_{dc}/2$, $0$ or $-V_{dc}/2$; here leg a is up and leg b down.` },
    // 8
    { type: 'derive', symbolic: true, title: 'Line-voltage levels of the three-level full-bridge', colors: TLC, steps: [
      { kind: 'sub', label: S`Leg a up, leg b down`, from: S`v_{ab} = \T{a-x}{v_{an}} - \T{b-x}{v_{bn}}\qquad v_{an} = \T{a-1}{\frac{V_{dc}}{2}},\ v_{bn} = \T{b-1}{-\frac{V_{dc}}{2}}`, to: S`v_{ab} = \T{a-1}{\frac{V_{dc}}{2}} - \left(\T{b-1}{-\frac{V_{dc}}{2}}\right)`, arrows: { 'a-1': 'v_an', 'b-1': 'v_bn' },
        why: S`The pole voltages $v_{an}$, $v_{bn}$ are measured from the DC midpoint $n$; the line voltage is their difference.` },
      { kind: 'calc', label: 'Minus a minus is a plus', to: S`v_{ab} = \frac{V_{dc}}{2} + \frac{V_{dc}}{2}`, why: S`$-(-x) = +x$.` },
      { kind: 'calc', label: 'Add the two halves', to: S`v_{ab} = \frac{2V_{dc}}{2}`, why: 'Same denominator: add the numerators.' },
      { kind: 'cancel', label: S`$2 \div 2 = 1$`, to: S`v_{ab} = V_{dc}`, why: 'The top level: the full DC voltage.' },
      { kind: 'sub', label: S`Leg a up, leg b at the midpoint`, from: S`v_{ab} = \T{a-x}{v_{an}} - \T{b-x}{v_{bn}}\qquad v_{an} = \T{a-1}{\frac{V_{dc}}{2}},\ v_{bn} = \T{b-1}{0}`, to: S`v_{ab} = \T{a-1}{\frac{V_{dc}}{2}} - \T{b-1}{0}`, arrows: { 'a-1': 'v_an', 'b-1': 'v_bn' }, why: 'Leg b is clamped to n.' },
      { kind: 'result', label: S`Minus 0 changes nothing`, to: S`v_{ab} = \frac{V_{dc}}{2}`, why: S`A middle level the two-level bridge does not have. With the mirror cases, $v_{ab}$ takes five levels: $\pm V_{dc}$, $\pm V_{dc}/2$, $0$.` },
    ] },
    // 9
    { type: 'derive', title: S`With numbers: $V_{dc} = 800$ V`, given: S`\T{V-0}{V_{dc}} = 800\text{ V}`, colors: TLC, steps: [
      { kind: 'sub', label: 'Pole voltage levels', from: S`v_{an} = \pm\frac{\T{V-x}{V_{dc}}}{2}\ \text{or}\ 0\qquad V_{dc} = \T{V-1}{800}`, to: S`v_{an} = \pm\frac{\T{V-1}{800}}{2}\ \text{or}\ 0`, arrows: { 'V-1': 'V_dc' }, why: 'Up, midpoint or down.' },
      { kind: 'calc', label: S`$800 \div 2$`, to: S`v_{an} = +400,\ 0,\ -400\text{ V}`, why: 'Each switch blocks at most 400 V (a two-level leg: 800 V).' },
      { kind: 'sub', label: 'Leg a up, leg b down', from: S`v_{ab} = \T{a-x}{v_{an}} - \T{b-x}{v_{bn}}\qquad v_{an} = \T{a-1}{400},\ v_{bn} = \T{b-1}{-400}`, to: S`v_{ab} = \T{a-1}{400} - (\T{b-1}{-400})`, arrows: { 'a-1': 'v_an', 'b-1': 'v_bn' }, why: 'The top level.' },
      { kind: 'calc', label: S`$400 + 400$`, to: S`v_{ab} = 800\text{ V}`, why: 'Minus a minus is a plus.' },
      { kind: 'sub', label: 'Leg a up, leg b at the midpoint', from: S`v_{ab} = \T{a-x}{v_{an}} - \T{b-x}{v_{bn}}\qquad v_{an} = \T{a-1}{400},\ v_{bn} = \T{b-1}{0}`, to: S`v_{ab} = \T{a-1}{400} - \T{b-1}{0}`, arrows: { 'a-1': 'v_an', 'b-1': 'v_bn' }, why: 'The middle level.' },
      { kind: 'calc', label: S`$400 - 0$`, to: S`v_{ab} = 400\text{ V}`, why: S`Half the DC voltage.` },
      { kind: 'check', label: 'All five levels', from: S`v_{ab} \in \left\{\pm V_{dc},\ \pm\frac{V_{dc}}{2},\ 0\right\}`, to: S`v_{ab} \in \left\{\pm 800,\ \pm 400,\ 0\right\}\text{ V}\ \checkmark`, why: 'The mirror cases give the negative levels.' },
    ] },
    // 10
    FIVE_PLOT,
    // 11
    { type: 'table', head: ['Inverter', 'Switches per leg', 'Pole levels', 'Combinations'], rows: [
      ['2L full-bridge (1-ph)', '2', S`$\pm V_{dc}/2$`, S`$2\times 2 = 4$ (2 used)`], ['2L three-phase', '2', S`$\pm V_{dc}/2$`, S`$2^3 = 8$`],
      ['3L NPC full-bridge (1-ph)', '4', S`$\pm V_{dc}/2$, 0`, S`$4\times 4 = 16$`], ['3L NPC three-phase', '4', S`$\pm V_{dc}/2$, 0`, S`$3^3 = 27$`],
    ] },
    // 12
    { type: 'figure', svg: MMC_SVG, caption: 'One phase leg of a modular multilevel converter (three legs for three phases).' },
    // 13
    { type: 'derive', title: S`MMC with numbers: $N = 8$ submodules per arm, $V_{dc} = 800$ V`, given: S`\T{N-0}{N} = 8,\quad \T{V-0}{V_{dc}} = 800\text{ V}`, colors: TLC, steps: [
      { kind: 'sub', label: S`$N$ submodules give $N + 1$ levels`, from: S`n_L = \T{N-x}{N} + 1\qquad N = \T{N-1}{8}`, to: S`n_L = \T{N-1}{8} + 1`, arrows: { 'N-1': 'N' }, why: S`Each arm can insert $0, 1, \dots, N$ submodules: $N + 1$ voltage levels per phase leg.` },
      { kind: 'calc', label: S`$8 + 1$`, to: S`n_L = 9`, why: 'A nine-level converter.' },
      { kind: 'sub', label: S`Step between levels $\Delta V = V_{dc}/N$`, from: S`\Delta V = \frac{\T{V-x}{V_{dc}}}{\T{N-x}{N}}\qquad V_{dc} = \T{V-1}{800},\ N = \T{N-1}{8}`, to: S`\Delta V = \frac{\T{V-1}{800}}{\T{N-1}{8}}`, arrows: { 'V-1': 'V_dc', 'N-1': 'N' }, why: 'N equal steps span the DC voltage.' },
      { kind: 'calc', label: S`$800 \div 8$`, to: S`\Delta V = 100\text{ V}`, why: 'Each submodule capacitor holds 100 V.' },
      { kind: 'check', label: 'The steps span the DC voltage', from: S`(n_L - 1)\,\Delta V = V_{dc}`, to: S`(9 - 1)\cdot 100 = 800\text{ V}\ \checkmark`, why: 'Eight steps of 100 V between the lowest and the highest level.' },
    ] },
    // 14
    levelsPlot(2),
    // 15
    { type: 'guided', title: 'Your turn: three-level and multilevel levels', problem: S`A three-level NPC full-bridge has $V_{dc} = 1200$ V. An MMC on the same DC link has $N = 4$ submodules per arm.`, steps: [
      { prompt: S`Size of the non-zero pole voltage $|v_{an}|$, in V.`, ask: { kind: 'numeric', answer: '600', tol: 0.01, label: '|v_an| =' }, hint: S`$V_{dc}/2$.`, reveal: S`$v_{an} = \pm 600$ V or 0.` },
      { prompt: S`$v_{ab}$ with leg a up and leg b down, in V.`, ask: { kind: 'numeric', answer: '1200', tol: 0.01, label: 'v_ab =' }, hint: S`$600 - (-600)$.`, reveal: S`$v_{ab} = 1200$ V $= V_{dc}$.` },
      { prompt: S`$v_{ab}$ with leg a up and leg b at the midpoint, in V.`, ask: { kind: 'numeric', answer: '600', tol: 0.01, label: 'v_ab =' }, hint: S`$600 - 0$.`, reveal: S`$v_{ab} = 600$ V $= V_{dc}/2$.` },
      { prompt: 'Voltage each NPC switch has to block, in V.', ask: { kind: 'numeric', answer: '600', tol: 0.01, label: 'blocked =' }, hint: S`Half the DC voltage (a two-level switch blocks all of it).`, reveal: S`$V_{dc}/2 = 600$ V.` },
      { prompt: S`Number of voltage levels per phase leg of the MMC ($N = 4$).`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: 'n_L =' }, hint: S`$n_L = N + 1$.`, reveal: S`$n_L = 5$.` },
      { prompt: S`Step $\Delta V$ between MMC levels, in V.`, ask: { kind: 'numeric', answer: '300', tol: 0.01, label: 'ΔV =' }, hint: S`$\Delta V = V_{dc}/N = 1200/4$.`, reveal: S`$\Delta V = 300$ V.` },
    ], finale: S`More levels → smaller steps → a smoother waveform, lower THD and a smaller filter, at the price of more parts and more complex control.` },
    // 16
    { type: 'quiz', question: S`In the NPC half-bridge, which switch state gives $v_o = 0$ with a positive load current?`, choices: [S`Only $S_2$ on (current through $D_1$)`, S`$S_1$ and $S_2$ on`, S`$S_3$ and $S_4$ on`, S`$S_1$ and $S_4$ on`], answer: 0,
      explain: S`With only $S_2$ on, the current flows from the midpoint $n$ up through $D_1$ and down through $S_2$ to $a$: the output is clamped to $n$. $S_1S_2$ gives $+V_{dc}/2$, $S_3S_4$ gives $-V_{dc}/2$.` },
    // 17
    { type: 'callout', kind: 'note', title: 'MMC in practice', html: S`<p>$N$ submodules (each a 2L half-bridge or full-bridge with its own capacitor) give $N + 1$ levels per phase leg; the arm inductor limits the circulating current between the phases and the DC link. Superior waveform, high efficiency, modular and scalable; but complex control, many components and a capacitor in every submodule. Used in STATCOMs (MW range), HVDC transmission, battery energy storage and solar/wind integration, e.g. an MMC-based STATCOM compensating flicker at a steel mill.</p>` },
  ],
  lecture: [
    { say: 'Three-level inverters add a third level, zero, so the output can rest at the DC midpoint. The classic circuit is the neutral point clamped, N P C, half-bridge: four switches S 1 to S 4 in one leg and two clamping diodes D 1 and D 2 tied to the midpoint n.', show: 1 },
    { say: 'Each switch only ever blocks half the DC voltage V d c, so smaller-rated switches can be used.', write: S`\text{each switch blocks } \frac{V_{dc}}{2}` },
    { say: 'State 1: switches S 1 and S 2 are on. Current leaves capacitor C 1, flows down through S 1 and S 2 to point a, and through the load R to the midpoint n. The output voltage v o is plus V d c over 2.', clear: true, show: 2 },
    { say: 'State 2: only switch S 2 is on. Current starts at the midpoint n, climbs through the clamping diode D 1, goes down through S 2 to point a and through the load R back to n. The output is clamped to the midpoint: the output voltage v o is 0.', show: 3 },
    { say: 'States 3 and 4 mirror these: switch S 3 alone with diode D 2 gives 0 again, and switches S 3 and S 4 together give minus V d c over 2. Three levels from four states.', show: 4 },
    { say: 'In time: the output voltage v o rests at 0, rises to plus V d c over 2, rests at 0 again, then drops to minus V d c over 2.', clear: true, show: 5 },
    { say: 'The first half period: 0, then plus V d c over 2 for most of it, then 0 again.', set: { th: 180 } },
    { say: 'The second half mirrors it below zero. The pauses at zero bring the staircase closer to the sine than the two-level square wave.', set: { th: 720 } },
    { say: 'Two such legs make the three-level full-bridge. Each leg picks plus V d c over 2, 0 or minus V d c over 2, so there are 4 times 4, 16 switch combinations, and the line voltage v a b gets five levels.', clear: true, show: 7 },
    { say: 'Leg a up and leg b down, as drawn. The line voltage v a b is the pole voltage v a n minus the pole voltage v b n.', show: 8, step: 0,
      moves: { 'a-1': 'Plus V d c over 2 goes in for the pole voltage v a n.', 'b-1': 'Minus V d c over 2 goes in for the pole voltage v b n, in brackets.' } },
    { say: 'Minus a minus is a plus.', step: 1 },
    { say: 'Two halves of the DC voltage V d c make 2 V d c over 2.', step: 2 },
    { say: 'So the line voltage v a b reaches the full DC voltage V d c.', step: 3 },
    { say: 'Now leg b sits at the midpoint: the pole voltage v b n is 0.', step: 4,
      moves: { 'a-1': 'Plus V d c over 2 goes in for the pole voltage v a n.', 'b-1': '0 goes in for the pole voltage v b n.' } },
    { say: 'The line voltage v a b is V d c over 2: a middle level that the two-level bridge does not have.', step: 5 },
    { say: 'With a DC voltage V d c of 800 volts: each pole voltage v a n is plus or minus 800 over 2, or 0.', clear: true, show: 9, step: 0,
      moves: { 'V-1': '800 volts goes in for the DC voltage V d c.' } },
    { say: 'So the pole voltage v a n is plus 400, 0 or minus 400 volts.', step: 1 },
    { say: 'Leg a up at 400 volts, leg b down at minus 400 volts.', step: 2,
      moves: { 'a-1': '400 goes in for the pole voltage v a n.', 'b-1': 'Minus 400 goes in for the pole voltage v b n.' } },
    { say: 'The line voltage v a b is 800 volts.', step: 3 },
    { say: 'Leg a up, leg b at the midpoint.', step: 4,
      moves: { 'a-1': '400 goes in for the pole voltage v a n.', 'b-1': '0 goes in for the pole voltage v b n.' } },
    { say: 'The line voltage v a b is 400 volts.', step: 5 },
    { say: 'Check: five levels, plus and minus 800, plus and minus 400, and 0 volts.', step: 6 },
    { say: 'Here is that five-level line voltage over two periods: much closer to a sine.', clear: true, show: 10 },
    { say: 'For three phases the three-level N P C bridge has 3 to the power 3, 27 switch combinations, against 8 for the two-level bridge. It runs medium-voltage motor drives, wind turbines and STATCOMs.', show: 11 },
    { say: 'Push the idea further and you get the modular multilevel converter, M M C. Each arm is a stack of N submodules, each a small bridge with its own capacitor, and an arm inductor L arm limits the circulating current. M M Cs run STATCOMs, H V D C links and battery storage.', clear: true, show: 12 },
    { say: 'N submodules give N plus 1 voltage levels per phase leg. With 8 submodules, the number of levels n L is 8 plus 1.', show: 13, step: 0,
      moves: { 'N-1': '8 goes in for the number of submodules N.' } },
    { say: 'That is 9 levels.', step: 1 },
    { say: 'The step between levels, delta V, is the DC voltage V d c divided by the number of submodules N.', step: 2,
      moves: { 'V-1': '800 volts goes on top.', 'N-1': '8 goes underneath.' } },
    { say: '800 over 8: each step delta V is 100 volts.', step: 3 },
    { say: 'Check: 8 steps of 100 volts span the whole 800 volt DC voltage V d c.', step: 4 },
    { say: 'Compare the waveforms: a two-level inverter jumps between two levels.', clear: true, show: 14 },
    { say: 'Three levels.', set: { n: 3 } },
    { say: 'And nine levels, like an M M C with 8 submodules: almost a sine. More levels mean lower T H D and a smaller filter, but more parts and more complex control.', set: { n: 9 } },
    { say: 'Your turn: three-level and multilevel numbers.', clear: true, show: 15 },
    { say: 'Well done: half the DC voltage per pole level, and N plus 1 levels for N submodules.' },
    { say: 'One last check on the N P C states.', show: 16 },
    { say: 'Right: only switch S 2 on, with the current through diode D 1, clamps the output to the midpoint.' },
    { say: 'To sum up: two levels give plus and minus V d c over 2; three levels add 0 and a five-level line voltage; N submodules give N plus 1 levels.', clear: true,
      show: { type: 'board', title: 'Levels', tex: S`2\text{L}: \pm\frac{V_{dc}}{2},\qquad 3\text{L}: \pm\frac{V_{dc}}{2},\ 0,\qquad \text{MMC}: n_L = N + 1` } },
    { say: 'Next, Lecture 7 takes these waveforms apart into sine waves: the Fourier series, the spectrum and the T H D of the square wave from Exercise 5, parts c to e.',
      write: S`\text{Next: Lecture 7, Fourier analysis (Exercise 5 (c)–(e))}` },
  ],
};

// ───────────────────────────── Module ─────────────────────────────
export default {
  id: 'pe-l6',
  number: 8,
  part: 'pe-ac',
  title: 'Lecture 6: DC-AC converters (inverters)',
  summary: 'Lecture 6 and Exercise 5 (a)(b): power flow between AC buses, inverter applications and classification (VSI/CSI, half/full bridge, single/three phase, 2-level/3-level/multilevel, square wave/PWM); the two-level half-bridge (±V_dc/2) and full-bridge (±V_dc) with their switching states, waveforms, load current and power; rectification mode; the three-phase two-level inverter in 180° conduction (line voltage ±V_dc, 0; six-step phase voltage ±V_dc/3, ±2V_dc/3); L, LC and LCL filters; three-level NPC half-bridge, full-bridge (five-level line voltage) and three-phase NPC; the modular multilevel converter (N+1 levels).',
  intro: S`<p>An <b>inverter</b> turns DC into AC: a solar panel or battery feeding a home, the grid or a motor. This module follows Lecture 6 from the power-flow equations and the ways inverters are classified, through the two-level half-bridge and full-bridge (Exercise 5 (a) and (b): the switching-state circuits and the square-wave load voltage), to the three-phase bridge in 180° conduction, the AC-side filter, and three-level and multilevel inverters.</p><p>Every circuit is drawn with its conducting switches and current path, synced with the output waveform. The Fourier part of Exercise 5 (c)–(e) continues in the next module, Lecture 7.</p>`,
  lessons: [L1, L2, L3, L4, L5, L6, L7],
  matlab: [],
  assignments: [
    {
      id: 'a1-ex5',
      title: 'Problem 1 — Exercise 5 (a)(b) type: a full-bridge square-wave inverter',
      difficulty: 'core',
      examples: ['full-bridge'],
      statement: S`<p>A single-phase full-bridge inverter (left leg $S_1$ over $S_3$ meeting at $a$, right leg $S_2$ over $S_4$ meeting at $b$, load $R$ from $a$ to $b$ with $v$ positive at $a$) converts a <b>300 V</b> battery into a square-wave load voltage across <b>$R = 12\ \Omega$</b>. $S_1$ and $S_4$ are on for the first half of every period $T_0 = 40$ ms; $S_2$ and $S_3$ always have the opposite state.</p>`,
      parts: [
        { label: '(a)', prompt: S`State 1 ($S_1$ and $S_4$ on): which path does the current take?`, kind: 'choice', choices: [
          S`battery $+$ → $S_1$ → $a$ → $R$ → $b$ → $S_4$ → battery $-$`, S`battery $+$ → $S_2$ → $b$ → $R$ → $a$ → $S_3$ → battery $-$`, S`battery $+$ → $S_1$ → $a$ → $S_3$ → battery $-$`, S`battery $+$ → $S_1$ → $a$ → $R$ → $b$ → $S_2$ → battery $+$`], answer: 0,
          hints: ['Follow only the closed switches.', S`$S_1$ ties $a$ to the plus rail, $S_4$ ties $b$ to the minus rail; the only way between them is through $R$.`] },
        { label: '(b)', prompt: S`State 2: which switches conduct, and which way does the current pass through $R$?`, kind: 'choice', choices: [S`$S_2$ and $S_3$; from $b$ to $a$`, S`$S_2$ and $S_3$; from $a$ to $b$`, S`$S_1$ and $S_3$; from $a$ to $b$`, S`$S_2$ and $S_4$; from $b$ to $a$`], answer: 0,
          hints: [S`$S_2$ and $S_3$ have the opposite state of $S_1$ and $S_4$.`, S`$S_2$ ties $b$ to the plus rail, $S_3$ ties $a$ to the minus rail.`] },
        { label: '(c)', kind: 'writeup', prompt: S`Draw (or describe) both switching-state circuits: which switches are open and closed, the current path with its direction, and the polarity of the load voltage.`,
          solution: S`<p><b>State 1</b> ($0 \le t < 20$ ms): $S_1$, $S_4$ closed, $S_2$, $S_3$ open. Current: battery $+$ → $S_1$ → $a$ → $R$ (from $a$ to $b$) → $S_4$ → battery $-$. $a$ sits at the plus rail, $b$ at the minus rail: $v = +300$ V.</p><p><b>State 2</b> ($20 \le t < 40$ ms): $S_2$, $S_3$ closed, $S_1$, $S_4$ open. Current: battery $+$ → $S_2$ → $b$ → $R$ (from $b$ to $a$) → $S_3$ → battery $-$: $v = -300$ V. Never are both switches of one leg closed (that would short the battery).</p>` },
        { label: '(d)', prompt: S`Load voltage $v$ in state 1, in V.`, kind: 'numeric', answer: '300', tol: 0.01,
          hints: ['Which rails are points a and b tied to?', S`KVL around the loop: $V_{dc} - v = 0$ with ideal switches.`],
          walkthrough: [{ do: S`$V_{dc} - v_{S1} - v - v_{S4} = 0$`, why: 'KVL around the state-1 current loop.' }, { do: S`$V_{dc} - v = 0$`, why: 'Closed ideal switches have no voltage.' }, { do: S`$v = V_{dc} = 300$ V`, why: 'The load sees the full battery voltage.' }] },
        { label: '(e)', prompt: S`Load voltage $v$ in state 2, in V.`, kind: 'numeric', answer: '-300', tol: 0.01,
          hints: ['The load is flipped across the battery.', S`KVL around the state-2 loop: $V_{dc} + v = 0$.`],
          walkthrough: [{ do: S`$V_{dc} - v_{S2} + v - v_{S3} = 0$`, why: 'KVL; the load is passed from b to a, from its minus end to its plus end.' }, { do: S`$V_{dc} + v = 0$`, why: 'Ideal switches.' }, { do: S`$v = -V_{dc} = -300$ V`, why: 'Both sides minus V_dc.' }] },
        { label: '(f)', prompt: S`At what time $t$ does the load voltage first switch from $+300$ V to $-300$ V, in ms?`, kind: 'numeric', answer: '20', tol: 0.01,
          hints: [S`$S_1$, $S_4$ are on for the first half of the period.`, S`$T_0/2$.`],
          walkthrough: [{ do: S`$T_0 = 40$ ms`, why: 'Given period (25 Hz).' }, { do: S`$t = T_0/2$`, why: 'The pairs swap at half a period.' }, { do: S`$t = 20$ ms`, why: S`Then $v = -300$ V until 40 ms, and the square wave repeats.` }] },
        { label: '(g)', prompt: S`Amplitude of the load current, in A.`, kind: 'numeric', answer: '25', tol: 0.01,
          hints: ["Ohm's law for the load resistor.", S`$i = v/R = 300/12$.`],
          walkthrough: [{ do: S`$i = \dfrac{v}{R}$`, why: "Ohm's law." }, { do: S`$i = \dfrac{\pm 300}{12}$`, why: 'The two load-voltage levels.' }, { do: S`$i = \pm 25$ A`, why: 'A square-wave current.' }] },
        { label: '(h)', prompt: S`Power delivered to the load, in W.`, kind: 'numeric', answer: '7500', tol: 0.01,
          hints: [S`$P = v^2/R$ is the same in both states.`, S`$300^2/12 = 90000/12$.`],
          walkthrough: [{ do: S`$P = \dfrac{v^2}{R} = \dfrac{(\pm 300)^2}{12}$`, why: 'Power in a resistor; the sign disappears.' }, { do: S`$P = \dfrac{90000}{12}$`, why: S`$300^2 = 90000$.` }, { do: S`$P = 7500$ W`, why: S`Check: $v\,i = 300\cdot 25 = 7500$ W.` }] },
      ],
    },
    {
      id: 'a2-half-bridge',
      title: 'Problem 2 — A half-bridge inverter',
      difficulty: 'core',
      examples: ['half-bridge'],
      statement: S`<p>A two-level half-bridge inverter has a DC voltage $V_{dc} = 480$ V split by two equal capacitors $C_1$ and $C_2$, and a resistive load $R = 12\ \Omega$ between the capacitor midpoint $n$ and the leg output $a$ ($v_o$ positive at $a$).</p>`,
      parts: [
        { label: '(a)', prompt: S`Each capacitor voltage $V_C$, in V.`, kind: 'numeric', answer: '240', tol: 0.01,
          hints: [S`$V_{C1} + V_{C2} = V_{dc}$ and the capacitors are equal.`, S`$2V_C = 480$.`],
          walkthrough: [{ do: S`$V_C + V_C = V_{dc}$`, why: 'Equal capacitors share the DC voltage equally.' }, { do: S`$2V_C = 480$`, why: 'Collect.' }, { do: S`$V_C = 240$ V`, why: 'Both sides divided by 2.' }] },
        { label: '(b)', prompt: S`Output voltage $v_o$ while $S_1$ is on, in V.`, kind: 'numeric', answer: '240', tol: 0.01,
          hints: [S`With $S_1$ on, the load is across $C_1$.`, S`KVL: $V_C - v_o = 0$.`],
          walkthrough: [{ do: S`$V_C - v_{S1} - v_o = 0$`, why: 'KVL around C1, S1 and the load.' }, { do: S`$v_o = V_C$`, why: 'Ideal switch, then rearrange.' }, { do: S`$v_o = +240$ V`, why: S`$+V_{dc}/2$.` }] },
        { label: '(c)', prompt: S`Output voltage $v_o$ while $S_2$ is on, in V.`, kind: 'numeric', answer: '-240', tol: 0.01,
          hints: [S`With $S_2$ on, the load is across $C_2$, reversed.`, S`KVL: $V_C + v_o = 0$.`],
          walkthrough: [{ do: S`$V_C + v_o - v_{S2} = 0$`, why: 'KVL around C2, the load and S2.' }, { do: S`$v_o = -V_C$`, why: 'Ideal switch; both sides minus V_C.' }, { do: S`$v_o = -240$ V`, why: S`$-V_{dc}/2$.` }] },
        { label: '(d)', prompt: S`Amplitude of the load current $i_o$, in A.`, kind: 'numeric', answer: '20', tol: 0.01,
          hints: ["Ohm's law.", S`$240/12$.`],
          walkthrough: [{ do: S`$i_o = v_o/R$`, why: "Ohm's law for the load." }, { do: S`$i_o = \pm 240/12$`, why: 'The two output levels.' }, { do: S`$i_o = \pm 20$ A`, why: 'Arithmetic.' }] },
        { label: '(e)', prompt: S`Load power $P$, in W.`, kind: 'numeric', answer: '4800', tol: 0.01,
          hints: [S`$P = v_o^2/R$.`, S`$240^2/12 = 57600/12$.`],
          walkthrough: [{ do: S`$P = \dfrac{(\pm 240)^2}{12}$`, why: 'Power in a resistor, the same in both states.' }, { do: S`$P = \dfrac{57600}{12}$`, why: S`$240^2 = 57600$.` }, { do: S`$P = 4800$ W`, why: S`Check: $240\cdot 20 = 4800$ W.` }] },
        { label: '(f)', prompt: S`The same 480 V DC link must produce a sine of peak 325 V (230 V rms). Which bridge can do it?`, kind: 'choice', choices: [S`Only the full-bridge: it reaches $\pm 480$ V, the half-bridge only $\pm 240$ V`, 'Only the half-bridge', 'Both', 'Neither'], answer: 0,
          hints: [S`Compare the largest output of each bridge with 325 V.`, S`Half-bridge: $V_{dc}/2$; full-bridge: $V_{dc}$.`] },
      ],
    },
    {
      id: 'a3-three-phase',
      title: 'Problem 3 — Three-phase inverter in 180° conduction',
      difficulty: 'core',
      examples: ['three-phase-2l', 'six-step'],
      statement: S`<p>A two-level three-phase inverter with $V_{dc} = 750$ V runs in 180° conduction and feeds a star-connected load of three equal resistors $R = 25\ \Omega$ (star point $N$). Switch patterns are written $S_1S_2S_3$ (1 = upper switch on, 0 = its complement $S_4$, $S_5$ or $S_6$ on).</p>`,
      parts: [
        { label: '(a)', prompt: S`Size of the pole voltage $|v_a|$ (phase $a$ to the DC midpoint), in V.`, kind: 'numeric', answer: '375', tol: 0.01,
          hints: ['Each leg connects its phase to one half of the DC link.', S`$v_a = \pm V_{dc}/2$.`],
          walkthrough: [{ do: S`$v_a = \pm\dfrac{V_{dc}}{2}$`, why: 'Pole voltage of a two-level leg.' }, { do: S`$v_a = \pm\dfrac{750}{2}$`, why: 'Substitute.' }, { do: S`$|v_a| = 375$ V`, why: 'Arithmetic.' }] },
        { label: '(b)', prompt: S`Line voltage $v_{ab}$ in state 1 0 0, in V.`, kind: 'numeric', answer: '750', tol: 0.01,
          hints: [S`$v_{ab} = v_a - v_b$.`, S`$375 - (-375)$.`],
          walkthrough: [{ do: S`$v_{ab} = v_a - v_b = 375 - (-375)$`, why: 'Phase a up, phase b down.' }, { do: S`$v_{ab} = 375 + 375$`, why: 'Minus a minus is a plus.' }, { do: S`$v_{ab} = 750$ V $= V_{dc}$`, why: 'Arithmetic.' }] },
        { label: '(c)', prompt: S`Line voltage $v_{ab}$ in state 1 1 0, in V.`, kind: 'numeric', answer: '0', tol: 0.01,
          hints: ['Where are phases a and b connected?', S`$375 - 375$.`],
          walkthrough: [{ do: S`$v_a = v_b = +375$ V`, why: 'Both on the plus rail.' }, { do: S`$v_{ab} = 375 - 375$`, why: 'Line voltage = difference of pole voltages.' }, { do: S`$v_{ab} = 0$`, why: 'Equal values cancel.' }] },
        { label: '(d)', prompt: S`Which three switches are on in state 1 1 0?`, kind: 'choice', choices: [S`$S_1$, $S_2$, $S_6$`, S`$S_1$, $S_2$, $S_3$`, S`$S_4$, $S_5$, $S_3$`, S`$S_1$, $S_5$, $S_6$`], answer: 0,
          hints: ['A 1 means the upper switch of that leg, a 0 its complement.', S`Leg c: $S_3 = 0$, so $S_6$ is on.`] },
        { label: '(e)', prompt: S`State 1 0 0: resistance $R_p$ of the phase-$b$ and phase-$c$ resistors in parallel, in Ω.`, kind: 'numeric', answer: '12.5', tol: 0.01,
          hints: ['Phases b and c are both on the minus rail.', S`Two equal resistors in parallel: $R/2$.`],
          walkthrough: [{ do: S`$R_p = \dfrac{R\cdot R}{R + R}$`, why: 'Product over sum.' }, { do: S`$R_p = \dfrac{R}{2}$`, why: 'One R cancels.' }, { do: S`$R_p = 25/2 = 12.5\ \Omega$`, why: 'Substitute.' }] },
        { label: '(f)', prompt: S`Phase voltage $v_{aN}$ in state 1 0 0, in V.`, kind: 'numeric', answer: '500', tol: 0.01,
          hints: [S`Voltage divider: $v_{aN} = V_{dc}\,\dfrac{R}{R + R_p}$.`, S`The lone phase gets $\frac{2}{3}V_{dc}$.`],
          walkthrough: [{ do: S`$v_{aN} = 750\cdot\dfrac{25}{25 + 12.5}$`, why: 'Divider of R_a and R_p.' }, { do: S`$v_{aN} = 750\cdot\dfrac{25}{37.5} = 750\cdot\dfrac{2}{3}$`, why: S`$25/37.5 = 2/3$.` }, { do: S`$v_{aN} = 500$ V`, why: 'Two thirds of the DC voltage.' }] },
        { label: '(g)', prompt: S`Phase voltage $v_{bN}$ in state 1 0 0, in V.`, kind: 'numeric', answer: '-250', tol: 0.01,
          hints: [S`$v_{ab} = v_{aN} - v_{bN} = V_{dc}$.`, S`$v_{bN} = v_{aN} - V_{dc}$.`],
          walkthrough: [{ do: S`$V_{dc} = v_{aN} - v_{bN}$`, why: 'In this state the line voltage is the full DC voltage.' }, { do: S`$v_{bN} = v_{aN} - V_{dc} = 500 - 750$`, why: 'Rearrange and substitute.' }, { do: S`$v_{bN} = -250$ V $= -V_{dc}/3$`, why: S`Check: $500 - 250 - 250 = 0$.` }] },
        { label: '(h)', prompt: S`Phase current $i_a$ in state 1 0 0, in A.`, kind: 'numeric', answer: '20', tol: 0.01,
          hints: ['The whole DC current flows through R_a and then the parallel pair.', S`$i_a = \dfrac{V_{dc}}{R + R_p}$.`],
          walkthrough: [{ do: S`$i_a = \dfrac{V_{dc}}{R + R_p} = \dfrac{750}{25 + 12.5}$`, why: 'Ohm’s law for the series circuit.' }, { do: S`$i_a = \dfrac{750}{37.5}$`, why: 'Series resistances add.' }, { do: S`$i_a = 20$ A`, why: S`Check: $20\cdot 25 = 500$ V $= v_{aN}$.` }] },
        { label: '(i)', prompt: S`Phase voltage $v_{aN}$ in state 1 1 0, in V.`, kind: 'numeric', answer: '250', tol: 0.01,
          hints: [S`Now phase $a$ shares the plus rail with phase $b$.`, S`A phase that shares its rail gets $\frac{1}{3}V_{dc}$.`],
          walkthrough: [{ do: S`$R_a \parallel R_b = 12.5\ \Omega$ on the plus side, $R_c = 25\ \Omega$ on the minus side`, why: 'Now a and b are in parallel.' }, { do: S`$v_{aN} = 750\cdot\dfrac{12.5}{12.5 + 25}$`, why: 'The parallel pair takes its share of the divider.' }, { do: S`$v_{aN} = 750/3 = 250$ V`, why: S`One third of $V_{dc}$; $v_{cN} = -500$ V.` }] },
      ],
    },
    {
      id: 'a4-three-level',
      title: 'Problem 4 — Three-level and multilevel inverters',
      difficulty: 'core',
      examples: ['three-level'],
      statement: S`<p>A three-level NPC inverter runs from $V_{dc} = 1500$ V (two equal capacitors, midpoint $n$). For comparison, a modular multilevel converter on the same DC link has $N = 6$ submodules per arm.</p>`,
      parts: [
        { label: '(a)', prompt: S`Size of the non-zero pole voltage $|v_{an}|$, in V.`, kind: 'numeric', answer: '750', tol: 0.01,
          hints: ['The leg picks +, the midpoint, or −.', S`$V_{dc}/2$.`],
          walkthrough: [{ do: S`$v_{an} \in \{+V_{dc}/2,\ 0,\ -V_{dc}/2\}$`, why: 'Three pole levels.' }, { do: S`$V_{dc}/2 = 1500/2$`, why: 'Substitute.' }, { do: S`$|v_{an}| = 750$ V`, why: 'Arithmetic.' }] },
        { label: '(b)', prompt: S`Full-bridge NPC: $v_{ab}$ with leg a up and leg b down, in V.`, kind: 'numeric', answer: '1500', tol: 0.01,
          hints: [S`$v_{ab} = v_{an} - v_{bn}$.`, S`$750 - (-750)$.`],
          walkthrough: [{ do: S`$v_{ab} = 750 - (-750)$`, why: 'Difference of the pole voltages.' }, { do: S`$v_{ab} = 750 + 750$`, why: 'Minus a minus is a plus.' }, { do: S`$v_{ab} = 1500$ V`, why: 'The full DC voltage.' }] },
        { label: '(c)', prompt: S`$v_{ab}$ with leg a up and leg b at the midpoint, in V.`, kind: 'numeric', answer: '750', tol: 0.01,
          hints: [S`$v_{bn} = 0$.`, S`$750 - 0$.`],
          walkthrough: [{ do: S`$v_{ab} = v_{an} - v_{bn}$`, why: 'Line voltage.' }, { do: S`$v_{ab} = 750 - 0$`, why: 'Leg b clamped to n.' }, { do: S`$v_{ab} = 750$ V`, why: 'The middle level.' }] },
        { label: '(d)', prompt: S`How many different levels does $v_{ab}$ of the three-level full-bridge have?`, kind: 'numeric', answer: '5', tol: 0.01,
          hints: [S`List the differences of two values from $\{+750, 0, -750\}$.`, S`$\pm 1500$, $\pm 750$, $0$.`],
          walkthrough: [{ do: S`$v_{ab} = v_{an} - v_{bn}$ with each from $\{+750,\ 0,\ -750\}$`, why: 'All combinations.' }, { do: S`$v_{ab} \in \{+1500,\ +750,\ 0,\ -750,\ -1500\}$`, why: 'The distinct differences.' }, { do: '5 levels', why: 'A five-level line voltage.' }] },
        { label: '(e)', prompt: 'Voltage each NPC switch has to block, in V.', kind: 'numeric', answer: '750', tol: 0.01,
          hints: ['Compare with a two-level leg, whose switches block the whole DC voltage.', S`$V_{dc}/2$.`],
          walkthrough: [{ do: 'Two series switches share the off-state voltage of each half', why: 'The clamping diodes tie the middle node to n.' }, { do: S`$V_{dc}/2 = 1500/2$`, why: 'Half the DC voltage.' }, { do: '750 V (a two-level switch: 1500 V)', why: 'Smaller-rated switches.' }] },
        { label: '(f)', prompt: 'Number of switch combinations of the three-phase NPC inverter.', kind: 'numeric', answer: '27', tol: 0.01,
          hints: ['Each leg has three useful states.', S`$3^3$.`],
          walkthrough: [{ do: '3 states per leg (+, 0, −)', why: 'Three-level legs.' }, { do: S`$3\cdot 3\cdot 3$`, why: 'Three independent legs.' }, { do: '27', why: 'Against 8 for the two-level bridge.' }] },
        { label: '(g)', prompt: S`Number of voltage levels per phase leg of the MMC ($N = 6$).`, kind: 'numeric', answer: '7', tol: 0.01,
          hints: [S`$N$ submodules give $N + 1$ levels.`, S`$6 + 1$.`],
          walkthrough: [{ do: S`$n_L = N + 1$`, why: 'MMC rule.' }, { do: S`$n_L = 6 + 1$`, why: 'Substitute.' }, { do: S`$n_L = 7$`, why: 'A seven-level converter.' }] },
        { label: '(h)', prompt: S`Step $\Delta V$ between MMC levels, in V.`, kind: 'numeric', answer: '250', tol: 0.01,
          hints: [S`$\Delta V = V_{dc}/N$.`, S`$1500/6$.`],
          walkthrough: [{ do: S`$\Delta V = V_{dc}/N$`, why: 'N equal steps span the DC voltage.' }, { do: S`$\Delta V = 1500/6$`, why: 'Substitute.' }, { do: S`$\Delta V = 250$ V`, why: S`Check: $6\cdot 250 = 1500$ V.` }] },
        { label: '(i)', prompt: S`Which NPC half-bridge state gives $v_o = -V_{dc}/2$?`, kind: 'choice', choices: [S`$S_3$ and $S_4$ on`, S`Only $S_2$ on`, S`$S_1$ and $S_2$ on`, S`Only $S_3$ on`], answer: 0,
          hints: ['The output must be connected to the bottom of C2.', 'Both lower switches.'] },
      ],
    },
    {
      id: 'a5-power-flow',
      title: 'Problem 5 — Power flow and inverter types',
      difficulty: 'core',
      examples: ['inverter-basics'],
      statement: S`<p>Two AC buses with $V_1 = V_2 = 500$ V are joined by a line reactance $X_L = 5\ \Omega$; the angle of bus 1 leads by $\delta_1 - \delta_2 = 30^\circ$.</p>`,
      parts: [
        { label: '(a)', prompt: S`Active power $P_{12}$ from bus 1 to bus 2, in W.`, kind: 'numeric', answer: '25000', tol: 0.01,
          hints: [S`$P_{12} = \dfrac{V_1V_2\sin(\delta_1 - \delta_2)}{X_L}$.`, S`$\dfrac{500\cdot 500\cdot 0.5}{5}$.`],
          walkthrough: [{ do: S`$P_{12} = \dfrac{500\cdot 500\cdot\sin 30^\circ}{5}$`, why: 'Substitute.' }, { do: S`$P_{12} = \dfrac{250000\cdot 0.5}{5}$`, why: S`$500\cdot 500 = 250000$, $\sin 30^\circ = 0.5$.` }, { do: S`$P_{12} = \dfrac{125000}{5} = 25000$ W`, why: '25 kW from bus 1 to bus 2.' }] },
        { label: '(b)', prompt: S`If instead bus 2 leads by $30^\circ$, the active power is:`, kind: 'choice', choices: ['25 kW from bus 2 to bus 1', '25 kW from bus 1 to bus 2', 'zero', '50 kW from bus 1 to bus 2'], answer: 0,
          hints: [S`$\sin(-30^\circ) = -0.5$.`, 'A negative P₁₂ means the power flows the other way.'] },
        { label: '(c)', prompt: S`Now the angles are equal, $V_1 = 500$ V and $V_2 = 480$ V. Reactive power $Q_{12}$, in var.`, kind: 'numeric', answer: '2000', tol: 0.01,
          hints: [S`With $\cos 0^\circ = 1$: $Q_{12} = \dfrac{V_1(V_1 - V_2)}{X_L}$.`, S`$\dfrac{500\cdot 20}{5}$.`],
          walkthrough: [{ do: S`$Q_{12} = \dfrac{500^2 - 500\cdot 480\cdot 1}{5}$`, why: 'Substitute; cos 0° = 1.' }, { do: S`$Q_{12} = \dfrac{250000 - 240000}{5}$`, why: 'Square and product.' }, { do: S`$Q_{12} = \dfrac{10000}{5} = 2000$ var`, why: 'From the higher-voltage bus 1 to bus 2.' }] },
        { label: '(d)', prompt: 'An inverter for a high-power induction heater must survive a short circuit on its output by itself. Which input type fits?', kind: 'choice', choices: ['Current source inverter (CSI)', 'Voltage source inverter (VSI)', 'Either, it makes no difference', 'Neither'], answer: 0,
          hints: ['Which one has a large DC inductor that limits the current?', 'The CSI is inherently protected against short circuits.'] },
        { label: '(e)', prompt: 'The THD of an unfiltered square-wave inverter output is about:', kind: 'choice', choices: ['45 %', '5 %', '0 %', '100 %'], answer: 0,
          hints: ['It is far above the 5 % grid-code limit.', 'Square-wave mode: no control over the harmonics.'] },
      ],
    },
  ],
};
