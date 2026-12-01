// Power Electronics 1 (EE.PEE.210) — Lecture 3: Power semiconductors, and Exercise 2.
// Numbers computed in the scratchpad (pe-l3/pe-l3-numbers.py).

const S = String.raw;

// ───────────────────────────── drawing helpers ─────────────────────────────
// Device figures are drawn flat and schematic, not to scale.
const arrow = (x1, x2, y, c) => (x2 > x1
  ? `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x1} ${y} H${x2 - 8}"/><polygon class="f${c}" points="${x2 - 9},${y - 5} ${x2},${y} ${x2 - 9},${y + 5}"/>`
  : `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x1} ${y} H${x2 + 8}"/><polygon class="f${c}" points="${x2 + 9},${y - 5} ${x2},${y} ${x2 + 9},${y + 5}"/>`);
const hole = (x, y) => `<circle class="sa" style="fill:none;stroke-width:1.6" cx="${x}" cy="${y}" r="4"/>`;
const elec = (x, y) => `<circle class="fb" cx="${x}" cy="${y}" r="3.5"/>`;
const t = (x, y, s, cls = 'sch-t', a = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}"${cls[0] === 'c' ? ' style="font-size:12px"' : ''}>${s}</text>`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;

// Layers side by side between the terminals left and right; layers: [{ name, w, fill }], fill a/b/c/g.
// opt: dep [[x, w]] depletion zones, junctions [[x, label]], top [[x, label]] terminal taken off the top of a layer, extra svg.
function stackSvg(layers, opt) {
  const X0 = 70, Y0 = 50, H = 70;
  let x = X0, body = '';
  for (const L of layers) {
    body += `<rect class="f${L.fill}" fill-opacity="0.2" x="${x}" y="${Y0}" width="${L.w}" height="${H}"/><rect class="sch" style="stroke-width:1.5" x="${x}" y="${Y0}" width="${L.w}" height="${H}"/>`;
    body += t(x + L.w / 2, Y0 + H - 10, L.name, 'svgtxt-i');
    x += L.w;
  }
  const X1 = x;
  for (const [dx, dw] of opt.dep || []) body += `<rect style="fill:var(--muted);fill-opacity:0.28" x="${dx}" y="${Y0}" width="${dw}" height="${H}"/>`;
  for (const [jx, jl] of opt.junctions || []) body += t(jx, Y0 + H + 18, jl, 'svgtxt');
  for (const [tx, tl] of opt.top || []) body += `<path class="sch" d="M${tx} ${Y0} V${Y0 - 26}"/>` + t(tx, Y0 - 32, tl);
  const W = X1 + 70;
  return S`<svg viewBox="0 0 ${W} ${opt.h || 170}" role="img" aria-label="${opt.aria}">
  <path class="sch" d="M20 ${Y0 + H / 2} H${X0} M${X1} ${Y0 + H / 2} H${W - 20}"/>${t(20, Y0 + H / 2 - 8, opt.left, 'sch-t', 'start')}${t(W - 20, Y0 + H / 2 - 8, opt.right, 'sch-t', 'end')}
  ${body}${opt.extra || ''}
</svg>`;
}

// PN junction: P (holes) left, N (electrons) right, depletion layer of width w around the junction at x = 220.
function pnSvg(mode) {
  const w = { zero: 44, fwd: 10, rev: 110 }[mode], J = 220, Y0 = 50;
  let c = '';
  for (let x = 82; x < 356; x += 22) for (const [k, y] of [[0, Y0 + 14], [1, Y0 + 34]]) {
    const xx = x + k * 11;
    if (xx < J - w / 2 - 4) c += hole(xx, y);
    else if (xx > J + w / 2 + 4) c += elec(xx, y);
    else c += t(xx, y + 4, xx < J ? '−' : '+', 'svgtxt-i');
  }
  const bias = { zero: 'no voltage', fwd: 'forward bias: + to P', rev: 'reverse bias: + to N' }[mode];
  let extra = c + t(220, 160, bias, 'svgtxt');
  if (mode === 'zero') extra += arrow(150, 200, 26, 'a') + t(150, 20, 'holes', 'ca', 'end') + arrow(290, 240, 26, 'b') + t(290, 20, 'electrons', 'cb', 'start');
  if (mode !== 'fwd') extra += arrow(J + 14, J - 14, Y0 + 50, 'g') + t(J + 18, Y0 + 54, 'E', 'cg', 'start');
  if (mode === 'fwd') extra += arrow(110, 330, 26, 'g') + t(220, 20, 'current flows, A to K', 'cg');
  return stackSvg([{ name: 'P', w: 150, fill: 'a' }, { name: 'N', w: 150, fill: 'b' }], {
    left: mode === 'fwd' ? 'A (+)' : mode === 'rev' ? 'A (−)' : 'A', right: mode === 'fwd' ? 'K (−)' : mode === 'rev' ? '(+) K' : 'K',
    dep: [[J - w / 2, w]], extra, h: 172,
    aria: `PN junction, ${bias}: holes in the P side, electrons in the N side, and a ${mode === 'rev' ? 'wide' : mode === 'fwd' ? 'very thin' : 'thin'} depletion layer of fixed charges at the junction.`,
  });
}

// Silicon crystal drawn flat: 3 by 3 atoms, two shared electrons per bond; the middle atom may be a dopant.
function latticeSvg(dop) {
  const P = (i) => 80 + 90 * i, Q = (j) => 40 + 70 * j;
  let s = '';
  const bond = (x1, y1, x2, y2, gap = false) => {
    s += `<path class="dim" d="M${x1} ${y1} L${x2} ${y2}"/>`;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = y1 === y2;
    const a = h ? [mx - 6, my] : [mx, my - 6], b = h ? [mx + 6, my] : [mx, my + 6];
    s += elec(...a) + (gap ? hole(...b) : elec(...b));
  };
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = P(i), y = Q(j);
    if (i < 2) bond(x + 16, y, x + 74, y, dop === 'B' && i === 1 && j === 1);
    if (j < 2) bond(x, y + 16, x, y + 54);
    if (i === 0) s += `<path class="dim" d="M${x - 16} ${y} H${x - 44}"/>`;
    if (i === 2) s += `<path class="dim" d="M${x + 16} ${y} H${x + 44}"/>`;
    if (j === 0) s += `<path class="dim" d="M${x} ${y - 16} V${y - 34}"/>`;
    if (j === 2) s += `<path class="dim" d="M${x} ${y + 16} V${y + 34}"/>`;
  }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const mid = i === 1 && j === 1 && dop !== 'Si';
    s += `<circle class="${mid ? 'fc' : 'fa'}" fill-opacity="0.2" cx="${P(i)}" cy="${Q(j)}" r="16"/><circle class="sch" style="stroke-width:1.5" cx="${P(i)}" cy="${Q(j)}" r="16"/>` + t(P(i), Q(j) + 4, mid ? dop : 'Si', 'svgtxt-i');
  }
  if (dop === 'B') s += t(20, 236, 'ring next to B: a hole, one electron missing', 'ca', 'start');
  if (dop === 'P') s += elec(194, 92) + t(20, 236, 'extra dot next to P: the free electron', 'cb', 'start');
  const what = { Si: 'pure silicon', B: 'silicon with one boron atom', P: 'silicon with one phosphorus atom' }[dop];
  return S`<svg viewBox="0 0 360 244" role="img" aria-label="Silicon crystal drawn flat, ${what}: each atom shares two electrons with each of its four neighbours${dop === 'B' ? '; one bond next to the boron atom is missing an electron, a hole' : dop === 'P' ? '; the phosphorus atom has one electron left over' : ''}.">
  ${s}
</svg>`;
}

// Three kinds of switch: a push button, a relay and a MOSFET.
const SWITCHES_SVG = S`<svg viewBox="0 0 480 160" role="img" aria-label="Three switches: a push button (mechanical), a relay whose coil pulls a contact (electromechanical), and a MOSFET symbol with gate G, drain D and source S (electrical).">
  <path class="sch" d="M20 110 H52 M108 110 H140 M48 92 H112 M80 92 V70 M68 70 H92"/><circle class="sch" cx="55" cy="110" r="3"/><circle class="sch" cx="105" cy="110" r="3"/>
  ${t(80, 148, 'button')}
  <rect class="sch" x="172" y="62" width="20" height="56"/><path class="sch" d="M172 62 L192 118 M182 62 V40 M182 118 V140 M215 110 H235 L265 92 M270 110 H292"/><circle class="sch" cx="270" cy="110" r="3"/>
  <path class="dim" style="stroke-dasharray:4 3" d="M194 90 H248"/>${t(232, 148, 'relay')}
  <path class="sch" d="M330 110 H362 M362 72 V112 M372 68 V80 M372 84 V96 M372 100 V112 M372 74 H400 V36 M372 106 H400 V140 M372 90 H400 V106"/><polygon class="sch" points="380,85 372,90 380,95"/>
  ${t(322, 115, 'G', 'sch-t', 'end')}${t(408, 42, 'D', 'sch-t', 'start')}${t(408, 140, 'S', 'sch-t', 'start')}${t(380, 158, 'MOSFET')}
</svg>`;

// A battery driving a resistor: conventional current one way, electron flow the other.
const CURRENT_SVG = S`<svg viewBox="0 0 420 210" role="img" aria-label="A battery drives a resistor R. Conventional current (amber arrow, top) leaves the plus terminal and goes round to the minus terminal; electron flow (blue arrow, bottom) goes the opposite way, from minus to plus.">
  <path class="sch" d="M70 82 V44 H330 V70 M330 130 V160 H70 V118 ${resV(330, 70)}"/>${vsrc(70, 100)}
  ${t(350, 104, 'R', 'sch-t', 'start')}
  ${arrow(120, 280, 26, 'c')}${t(200, 16, 'conventional current: + to −', 'cc')}
  ${arrow(280, 120, 180, 'b')}${t(200, 202, 'electron flow: − to +', 'cb')}
</svg>`;

// P against N, with the diode symbol below.
const PN_STRUCT_SVG = stackSvg([{ name: 'P', w: 150, fill: 'a' }, { name: 'N', w: 150, fill: 'b' }], {
  left: 'A', right: 'K', h: 200,
  extra: `<path class="sch" d="M150 165 H205 M229 165 H290 M229 151 V179"/><polygon class="sch" style="fill:none" points="205,151 205,179 229,165"/>` + t(220, 196, 'symbol: current only from A to K', 'svgtxt'),
  aria: 'PN junction diode: P-type silicon on the anode side A against N-type silicon on the cathode side K, and below it the diode symbol, a triangle pointing from A to K against a bar.' });

const SCHOTTKY_SVG = stackSvg([{ name: 'metal', w: 120, fill: 'c' }, { name: 'N', w: 150, fill: 'b' }], {
  left: 'A', right: 'K', junctions: [[190, 'metal–N junction: small barrier']],
  aria: 'Schottky diode: a metal layer on the anode side directly against N-type silicon on the cathode side.' });
const PIN_SVG = (rev) => stackSvg([{ name: 'p+', w: 60, fill: 'a' }, { name: 'i (n−)', w: 180, fill: 'b' }, { name: 'n+', w: 60, fill: 'b' }], {
  left: rev ? 'A (−)' : 'A', right: rev ? '(+) K' : 'K', dep: rev ? [[118, 204]] : [[118, 24], [298, 24]],
  junctions: rev ? [[220, 'reverse bias: one wide merged depletion layer']] : [[130, 'depletion'], [310, 'depletion']],
  aria: rev ? 'PIN diode, reverse biased: the depletion layer spreads over the whole intrinsic layer.' : 'PIN diode: heavily doped p plus, a wide lightly doped intrinsic n minus layer, heavily doped n plus; a thin depletion layer at each side of the intrinsic layer.' });

const Y = 120 + 36; // under the stack
const bjtSvg = (on) => stackSvg([{ name: 'N', w: 110, fill: 'b' }, { name: 'P', w: 40, fill: 'a' }, { name: 'N', w: 140, fill: 'b' }], {
  left: 'E', right: 'C', top: [[200, 'B']], h: 190,
  dep: on ? [[212, 34]] : [[168, 24], [212, 34]],
  junctions: [[170, on ? 'BE forward' : 'BE reverse'], [262, 'CB reverse']],
  extra: on ? arrow(90, 340, Y, 'b') + t(215, Y + 18, 'electrons: emitter → thin base → collector', 'cb') : '',
  aria: on ? 'NPN BJT on: emitter N, a thin base P, collector N; the base-emitter depletion layer is gone and electrons injected from the emitter cross the thin base into the collector.'
    : 'NPN BJT off: emitter N, a thin base P, collector N; depletion layers at both junctions block the current.' });

// SCR: P N P N; the bias of each junction under it. mode fb (forward blocking), rb (reverse blocking), on (latched).
function scrSvg(mode) {
  const bias = { fb: ['forward', 'reverse', 'forward'], rb: ['reverse', 'forward', 'reverse'], on: ['forward', 'forward', 'forward'] }[mode];
  const xs = [140, 210, 280];
  let extra = xs.map((x, k) => t(x, 156, bias[k], bias[k] === 'forward' ? 'cg' : 'cb')).join('');
  if (mode === 'on') extra += arrow(90, 350, 180, 'c') + t(220, 198, 'latched: current from A to K', 'cc');
  return stackSvg(['P', 'N', 'P', 'N'].map((name, i) => ({ name, w: 70, fill: i % 2 ? 'b' : 'a' })), {
    left: mode === 'rb' ? 'A (−)' : 'A (+)', right: mode === 'rb' ? '(+) K' : '(−) K', top: [[245, mode === 'on' ? 'G (pulse)' : 'G']],
    junctions: xs.map((x, k) => [x, `J${k + 1}`]), dep: mode === 'fb' ? [[198, 24]] : mode === 'rb' ? [[128, 24], [268, 24]] : [], extra, h: mode === 'on' ? 208 : 170,
    aria: `SCR, four layers P N P N between anode A and cathode K, gate G on the P layer next to the cathode; ${mode === 'fb' ? 'forward blocking: J1 and J3 forward biased, J2 reverse biased and blocking' : mode === 'rb' ? 'reverse blocking: J1 and J3 reverse biased and blocking, J2 forward biased' : 'after a gate pulse all junctions conduct and the device is latched on'}.` });
}

// N-channel MOSFET cross-section, off (depletion layers) or on (inversion channel).
const mosXs = (on) => S`<svg viewBox="0 0 400 220" role="img" aria-label="N-channel MOSFET cross-section: n plus source and drain wells in a p body, a thin oxide and the gate between them on top. ${on ? 'Gate positive: holes pushed down, an n-type channel of electrons under the oxide joins source and drain.' : 'Gate at zero volts: depletion layers around the wells block the current.'}">
  <rect class="fa" fill-opacity="0.18" x="50" y="80" width="300" height="100"/><rect class="sch" style="stroke-width:1.5" x="50" y="80" width="300" height="100"/>
  <rect class="fb" fill-opacity="0.28" x="80" y="80" width="70" height="34"/><rect class="sch" style="stroke-width:1.5" x="80" y="80" width="70" height="34"/>
  <rect class="fb" fill-opacity="0.28" x="250" y="80" width="70" height="34"/><rect class="sch" style="stroke-width:1.5" x="250" y="80" width="70" height="34"/>
  <rect style="fill:var(--muted);fill-opacity:0.35" x="140" y="70" width="120" height="10"/>
  <rect class="fc" fill-opacity="0.5" x="140" y="54" width="120" height="16"/><rect class="sch" style="stroke-width:1.5" x="140" y="54" width="120" height="16"/>
  <path class="sch" d="M115 80 V24 M285 80 V24 M200 54 V24 M200 180 V196 H30 V40 H115"/>
  ${on ? `<path class="sb" style="stroke-width:2.5;stroke-dasharray:6 4;fill:none" d="M150 86 H250"/>${t(200, 100, 'channel', 'cb')}${t(200, 66, '+ + + +', 'svgtxt-i')}${t(200, 140, '↓ holes pushed away', 'svgtxt')}`
    : `<rect style="fill:var(--muted);fill-opacity:0.35" x="150" y="80" width="10" height="44"/><rect style="fill:var(--muted);fill-opacity:0.35" x="240" y="80" width="10" height="44"/>${t(200, 104, 'depletion', 'svgtxt')}`}
  ${t(115, 18, 'S')}${t(200, 18, on ? 'G (+)' : 'G (0 V)')}${t(285, 18, 'D')}
  ${t(115, 102, 'n+', 'svgtxt-i')}${t(285, 102, 'n+', 'svgtxt-i')}
  ${t(200, 166, 'p body', 'svgtxt-i')}
  ${t(296, 66, 'oxide', 'svgtxt', 'start')}
  ${t(36, 214, 'body tied to source', 'svgtxt', 'start')}
</svg>`;

const IGBT_SVG = stackSvg([{ name: 'n+', w: 60, fill: 'b' }, { name: 'p', w: 60, fill: 'a' }, { name: 'n− drift', w: 130, fill: 'b' }, { name: 'p+', w: 60, fill: 'a' }], {
  left: 'E', right: 'C', top: [[160, 'G (MOS gate)']], h: 215,
  extra: arrow(100, 250, Y, 'b') + t(256, Y + 4, 'electrons via the channel', 'cb', 'start') + arrow(350, 260, Y + 30, 'a') + t(254, Y + 34, 'holes from p+', 'ca', 'end'),
  aria: 'IGBT: n plus emitter, p body under a MOS gate, a wide n minus drift layer and a p plus collector; electrons come in through the channel and holes are injected from the p plus layer into the drift layer.' });

// Band gaps to scale (36 px per eV): valence band at the bottom, conduction band above the gap.
const BANDGAP_SVG = (() => {
  const cols = [['Si', 140, 1.1], ['SiC', 250, 3.3], ['GaN', 360, 3.4]];
  let s = '';
  for (const [name, x, eg] of cols) {
    const top = 180 - eg * 36;
    s += `<rect class="fa" fill-opacity="0.35" x="${x - 35}" y="180" width="70" height="16"/><rect class="fc" fill-opacity="0.35" x="${x - 35}" y="${top - 16}" width="70" height="16"/>`;
    s += `<path class="dim" d="M${x} ${top + 2} V178"/>` + t(x, (top + 180) / 2 + 4, `${eg} eV`, 'svgtxt') + t(x, 216, name);
  }
  return S`<svg viewBox="0 0 420 225" role="img" aria-label="Band gaps to scale: silicon 1.1 electron volts, silicon carbide 3.3, gallium nitride 3.4. Each column shows the valence band at the bottom and the conduction band above the gap.">
  ${t(8, 140, 'conduction band', 'svgtxt', 'start')}${t(8, 192, 'valence band', 'svgtxt', 'start')}
  ${s}
</svg>`;
})();

// Si against SiC MOSFET: the same cells on top, a thick or a thin drift layer.
const SIC_SVG = S`<svg viewBox="0 0 440 232" role="img" aria-label="A silicon MOSFET with a thick, lightly doped n minus drift layer next to a silicon carbide MOSFET with a thin, more heavily doped drift layer for the same voltage.">
  <rect class="fc" fill-opacity="0.5" x="90" y="28" width="40" height="12"/><rect class="fa" fill-opacity="0.25" x="40" y="40" width="140" height="20"/><rect class="fb" fill-opacity="0.12" x="40" y="60" width="140" height="120"/><rect class="fb" fill-opacity="0.35" x="40" y="180" width="140" height="20"/>
  <path class="sch" style="stroke-width:1.5;fill:none" d="M40 40 H180 V200 H40 Z M40 60 H180 M40 180 H180"/>
  ${t(110, 24, 'G')}${t(110, 124, 'n− drift', 'svgtxt-i')}${t(110, 194, 'n+ substrate', 'svgtxt')}${t(110, 222, 'Si MOSFET')}
  <rect class="fc" fill-opacity="0.5" x="310" y="28" width="40" height="12"/><rect class="fa" fill-opacity="0.25" x="260" y="40" width="140" height="20"/><rect class="fb" fill-opacity="0.3" x="260" y="60" width="140" height="30"/><rect class="fb" fill-opacity="0.35" x="260" y="90" width="140" height="20"/>
  <path class="sch" style="stroke-width:1.5;fill:none" d="M260 40 H400 V110 H260 Z M260 60 H400 M260 90 H400"/>
  ${t(330, 24, 'G')}${t(330, 80, 'n− drift', 'svgtxt-i')}${t(330, 104, 'SiC substrate', 'svgtxt')}${t(330, 136, 'SiC MOSFET')}
  ${t(330, 160, 'thin, more doped drift', 'cg')}${t(330, 176, '→ lower on-resistance', 'cg')}
</svg>`;

// GaN HEMT: AlGaN on GaN, the 2DEG at the interface, on a Si or SiC substrate.
const GAN_SVG = S`<svg viewBox="0 0 520 200" role="img" aria-label="Gallium nitride transistor: a thin aluminium gallium nitride layer on gallium nitride, with the two-dimensional electron gas at the interface, on a silicon or silicon carbide substrate; source, gate and drain on top.">
  <rect class="fc" fill-opacity="0.25" x="50" y="60" width="300" height="24"/><rect class="sch" style="stroke-width:1.5" x="50" y="60" width="300" height="24"/>
  <rect class="fa" fill-opacity="0.18" x="50" y="84" width="300" height="60"/><rect class="sch" style="stroke-width:1.5" x="50" y="84" width="300" height="60"/>
  <rect style="fill:var(--muted);fill-opacity:0.3" x="50" y="144" width="300" height="30"/><rect class="sch" style="stroke-width:1.5" x="50" y="144" width="300" height="30"/>
  <rect class="sch" x="70" y="44" width="40" height="16"/><rect class="sch" x="180" y="44" width="40" height="16"/><rect class="sch" x="290" y="44" width="40" height="16"/>
  ${t(90, 36, 'S')}${t(200, 36, 'G')}${t(310, 36, 'D')}
  ${t(360, 77, 'AlGaN', 'svgtxt-i', 'start')}${t(360, 122, 'GaN', 'svgtxt-i', 'start')}${t(360, 164, 'Si or SiC substrate', 'svgtxt-i', 'start')}
  <path class="sb" style="stroke-width:3;fill:none" d="M50 88 H350"/>${t(200, 108, '2DEG: electrons at the interface', 'cb')}
</svg>`;

// Where each material is heading (after the Navitas chart in the lecture): voltage rating along, power up.
const TREND_SVG = S`<svg viewBox="0 0 480 244" role="img" aria-label="Application power against voltage rating. Silicon keeps the low-voltage, low-power corner; gallium nitride covers up to 650 volts and a few kilowatts; gallium nitride and silicon carbide share up to about 100 kilowatts; silicon carbide covers 1200 volts and above, up to megawatts.">
  <rect class="fg" fill-opacity="0.22" x="60" y="20" width="400" height="190"/><rect class="fa" fill-opacity="0.18" x="60" y="70" width="300" height="140"/><rect class="fa" fill-opacity="0.3" x="60" y="110" width="240" height="100"/><rect style="fill:var(--muted);fill-opacity:0.5" x="60" y="172" width="50" height="38"/>
  <path class="sch" d="M60 210 H470 M60 210 V12"/>
  ${t(400, 46, 'SiC', 'sch-m')}${t(400, 64, 'EV drive, rail, grid', 'svgtxt')}${t(210, 90, 'GaN / SiC', 'sch-m')}${t(180, 132, 'GaN', 'sch-m')}${t(180, 150, 'chargers, adapters', 'svgtxt')}${t(85, 194, 'Si', 'sch-m')}
  ${t(110, 226, '36 V', 'svgtxt')}${t(300, 226, '650 V', 'svgtxt')}${t(362, 226, '1200 V', 'svgtxt')}${t(456, 226, '6500 V', 'svgtxt')}
  ${t(54, 176, '100 W', 'svgtxt', 'end')}${t(54, 114, '1 kW', 'svgtxt', 'end')}${t(54, 74, '100 kW', 'svgtxt', 'end')}${t(54, 24, '10 MW', 'svgtxt', 'end')}
  ${t(265, 242, 'voltage rating', 'svgtxt')}${t(64, 10, 'power', 'svgtxt', 'start')}
</svg>`;

// ───────────────────────────── plots ─────────────────────────────
const PLOT_RECT = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: 'sin(2*pi*x/20)', label: S`source voltage $v_s$`, dash: true }, { expr: 'abs(sin(2*pi*x/20))', label: S`rectified output $v_o$` }],
  xlim: [0, 40], ylim: [-1.2, 1.4], xlabel: 't (ms)',
  caption: 'A full-wave diode rectifier: its diodes switch every half cycle and flip the negative halves up.',
} };
const PLOT_PWM = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '(mod(x,1)<D)', label: S`switched voltage (in units of $V_s$)` }, { expr: 'D + 0*x', label: S`average output $V_o = D\,V_s$`, dash: true }],
  params: { D: { min: 0.1, max: 0.9, value: 0.5, step: 0.01, label: S`duty cycle $D$` } },
  xlim: [0, 4], ylim: [-0.2, 1.3], xlabel: 't / Ts (switching periods)',
  readout: S`Duty cycle $D = {{D}}$: the average output is $V_o = {{D}}\,V_s$.`,
  caption: 'A DC power supply chops its input into pulses; the average of the pulses is the output.',
} };
const PLOT_DRIVE = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: 'sign(m*sin(2*pi*x/20) - (2*abs(2*mod(x/2,1)-1)-1))', label: 'switched output' }, { expr: 'm*sin(2*pi*x/20)', label: 'the sine the motor sees', dash: true }],
  params: { m: { min: 0.2, max: 1, value: 0.9, step: 0.01, label: S`modulation index $m$` } },
  xlim: [0, 20], ylim: [-1.3, 1.3], xlabel: 't (ms)',
  caption: 'A variable-frequency motor drive: pulse widths that follow a sine.',
} };
const PLOT_DIFF = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '0.5*erfc(x/s)', label: 'holes (from the P side)' }, { expr: '0.5*erfc(-x/s)', label: 'free electrons (from the N side)' }],
  params: { s: { min: 0.05, max: 1.5, value: 0.05, step: 0.01, label: 'spread' } },
  animate: { param: 's', from: 0.05, to: 1.2, duration: 5000 },
  xlim: [-4, 4], ylim: [0, 1.2], vlines: [0], xlabel: 'position (junction at 0)', ylabel: 'carrier concentration',
  caption: 'Diffusion: holes spread from P into N, electrons from N into P.',
} };
const PLOT_FORM = { type: 'widget', name: 'plot', config: {
  functions: [
    { expr: '(x < -f)', label: 'holes' },
    { expr: '(x > f)', label: 'free electrons' },
    { expr: '-0.5*(x > -f & x < 0) + 0.5*(x > 0 & x < f)', label: 'fixed ion charge', dash: true },
    { expr: '0.6*f*(1 - abs(x)/f).*(abs(x) < f)', label: S`field $E$` },
  ],
  params: { f: { min: 0.01, max: 1, value: 0.01, step: 0.01, label: 'layer formed' } },
  xlim: [-3, 3], ylim: [-0.7, 1.2], vlines: [0], xlabel: 'position (junction at 0)',
  caption: 'As carriers recombine, the carrier-free gap widens, fixed charge is uncovered and the field E grows.',
} };
const HALF = 'sqrt(abs(0.7-V)/0.7)'; // half-width of the depletion layer, 1 at zero bias (abs: V stays below 0.7 on the slider)
const PLOT_BIAS = { type: 'widget', name: 'plot', config: {
  functions: [
    { expr: `-0.5*(x > -${HALF} & x < 0) + 0.5*(x > 0 & x < ${HALF})`, label: 'fixed ion charge', dash: true },
    { expr: `0.6*${HALF}*(1 - abs(x)/${HALF}).*(abs(x) < ${HALF})`, label: S`field $E$` },
  ],
  shade: { expr: `0.6*${HALF}*(1 - abs(x)/${HALF}).*(abs(x) < ${HALF})`, from: `-${HALF}`, to: HALF },
  params: { V: { min: -12, max: 0.65, value: 0, step: 0.01, label: S`bias voltage $V$ (V)` } },
  xlim: [-5, 5], ylim: [-0.8, 2.8], vlines: [0], xlabel: 'position (junction at 0)',
  readout: S`Bias $V = {{V}}$ V: the voltage across the depletion layer (the shaded area) is $0.7 - V = {{0.7-V}}$ V.`,
  caption: 'Forward bias narrows the depletion layer; reverse bias widens it and strengthens its field.',
} };
const PLOT_VI_FWD = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '(x>0.7).*(x-0.7)*12', label: 'silicon' }, { expr: '(x>0.3).*(x-0.3)*12', label: 'germanium', dash: true }],
  points: [{ x: 0.7, y: 0, label: '0.7 V' }, { x: 0.3, y: 0, label: '0.3 V' }],
  xlim: [-0.4, 1.4], ylim: [-0.3, 3], xlabel: 'diode voltage v (V)', ylabel: 'current i',
  caption: 'Forward characteristics: no current until the knee voltage.',
} };
const PLOT_VI_REV = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '(x>0.7).*(x-0.7)*8 - 0.1*(x<0 & x>-25) - (x<=-25).*(0.1 + (-25-x)*1.2)', label: 'PN diode' }],
  points: [{ x: -25, y: -0.1, label: 'breakdown' }],
  xlim: [-30, 2], ylim: [-3, 2], xlabel: 'diode voltage v (V)', ylabel: 'current i',
  caption: 'Reverse characteristic: a small leakage (drawn far larger than scale), then avalanche breakdown.',
} };
const PLOT_RR = { type: 'widget', name: 'plot', config: {
  functions: [
    { expr: '(x<0) + (x>=0 & x<(1+q)/2).*(1-2*x) + (x>=(1+q)/2).*(-q).*exp(-(x-(1+q)/2)/0.3)', label: 'PN diode current' },
    { expr: '(x<0) + (x>=0 & x<0.5).*(1-2*x)', label: 'Schottky diode current', dash: true },
  ],
  shade: { expr: '(x>=0 & x<(1+q)/2).*(1-2*x) + (x>=(1+q)/2).*(-q).*exp(-(x-(1+q)/2)/0.3)', from: 0.5, to: 2.5 },
  params: { q: { min: 0, max: 0.6, value: 0.3, step: 0.01, label: 'charge stored in the PN diode' } },
  xlim: [-0.5, 2.5], ylim: [-0.8, 1.3], xlabel: 'time after turn-off starts', ylabel: 'diode current',
  caption: 'Turn-off: the PN current swings negative while its stored charge is pulled out (shaded); the Schottky current just stops.',
} };
const PLOT_VI3 = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '(x>0.7).*(x-0.7)*10', label: 'PN' }, { expr: '(x>0.3).*(x-0.3)*16', label: 'Schottky' }, { expr: '(x>0.9).*(x-0.9)*5', label: 'PIN', dash: true }],
  xlim: [-0.2, 2], ylim: [-0.2, 4], xlabel: 'forward voltage (V)', ylabel: 'current',
  caption: 'Forward characteristics: the Schottky starts lowest and climbs steepest; the PIN starts highest and climbs slowest.',
} };
const PLOT_DRIFT = { type: 'widget', name: 'plot', config: {
  functions: [
    { expr: '(x>=0).*sqrt(12*VR).*(1 - x./sqrt(VR/3)).*(x < sqrt(VR/3))', label: 'thin, heavily doped (PN)' },
    { expr: '(x>=0).*(VR/10 + 0.5 - 0.1*x).*(x < 10)', label: 'thick, lightly doped drift layer (PIN)' },
  ],
  params: { VR: { min: 10, max: 300, value: 30, step: 1, label: S`reverse voltage $V_R$ (V)` } },
  hlines: [30], points: [{ x: 7, y: 30, label: 'breakdown field' }],
  xlim: [0, 12], ylim: [0, 40], xlabel: 'depth into the device (µm)', ylabel: 'field (V/µm)',
  readout: S`$V_R = {{VR}}$ V. Peak field: thin layer {{sqrt(12*VR)}} V/µm, drift layer {{VR/10+0.5}} V/µm (breakdown at 30).`,
  caption: 'Field profiles at the same reverse voltage (illustrative doping). The area under each line is the reverse voltage.',
} };
const PLOT_SCR = { type: 'widget', name: 'plot', config: {
  functions: [
    { expr: '(1.4*(x<1) + 0.1*(x>=1 & x<7) - 1.4*(x>=7)).*(x<t)', label: S`anode–cathode voltage $v_{AK}$`, dash: true },
    { expr: '0.6*(x>1 & x<1.6).*(x<t)', label: S`gate current $i_G$` },
    { expr: '(x>1 & x<7).*(x<t)', label: S`anode current $i_A$` },
  ],
  params: { t: { min: 0, max: 10, value: 0.9, step: 0.01, label: 'time (ms)' } },
  xlim: [0, 10], ylim: [-1.6, 1.8], xlabel: 't (ms)',
  caption: 'An SCR in time: a short gate pulse turns it on, it stays on, and only the reversed voltage turns it off.',
} };
const PLOT_MOS = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '2*(x>3).*(x-3).^2', label: S`drain current $I_D$ (A)` }],
  params: { g: { min: 0, max: 8, value: 0, step: 0.1, label: S`$V_{GS}$ (V)` } },
  points: [{ x: 'g', y: '2*(g>3)*(g-3)^2', label: 'operating point' }],
  vlines: [3], xlim: [0, 8], ylim: [0, 55], xlabel: 'gate-source voltage (V)',
  readout: S`$V_{GS} = {{g}}$ V, threshold $V_{th} = 3$ V: $I_D = {{2*(g>3)*(g-3)^2}}$ A.`,
  caption: 'No drain current until the gate-source voltage passes the threshold and the channel forms.',
} };
const PLOT_SW = (() => {
  const v = '(x<50+ts/2) + (x>=50+ts/2 & x<50+ts).*(1-(x-50-ts/2)./(ts/2)) + (x>=400 & x<400+ts/2).*(x-400)./(ts/2) + (x>=400+ts/2)';
  const i = '(x>=50 & x<50+ts/2).*(x-50)./(ts/2) + (x>=50+ts/2 & x<400+ts/2) + (x>=400+ts/2 & x<400+ts).*(1-(x-400-ts/2)./(ts/2))';
  const p = '(abs(x-50-ts/2)<ts/2).*(1-abs(x-50-ts/2)./(ts/2)) + (abs(x-400-ts/2)<ts/2).*(1-abs(x-400-ts/2)./(ts/2))';
  return { type: 'widget', name: 'plot', config: {
    functions: [{ expr: v, label: S`voltage $v$ (in units of $V$)` }, { expr: i, label: S`current $i$ (in units of $I$)`, dash: true }, { expr: p, label: S`power $p = v\,i$ (in units of $V I$)` }],
    shade: { expr: p, from: 0, to: 750 },
    params: { ts: { min: 20, max: 300, value: 150, step: 1, label: 'transition time (ns)' } },
    xlim: [0, 750], ylim: [-0.1, 1.3], xlabel: 't (ns)',
    readout: S`Each transition lasts {{ts}} ns: each shaded triangle has the height $V I$ and the area $\frac{1}{2}\,V I \cdot$ {{ts}} ns.`,
    caption: 'One switching period of a real switch: turn-on at 50 ns, turn-off at 400 ns. The shaded triangles are the energy lost.',
  } };
})();
const PLOT_COND = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: 'R*x.^2', label: S`MOSFET: $R_{DS}\,I^2$` }, { expr: 'Vce*x', label: S`IGBT: $V_{CE}\,I$` }],
  params: { R: { min: 0.01, max: 0.1, value: 0.05, step: 0.005, label: S`$R_{DS}$ (Ω)` }, Vce: { min: 0.8, max: 2.5, value: 1.5, step: 0.1, label: S`$V_{CE}$ (V)` } },
  points: [{ x: 'Vce/R', y: 'Vce^2/R', label: 'crossover' }],
  xlim: [0, 100], ylim: [0, 250], xlabel: 'current I (A)', ylabel: 'on-state power (W)',
  readout: S`Crossover at $I = V_{CE}/R_{DS} = {{Vce/R}}$ A: below it the MOSFET loses less, above it the IGBT.`,
  caption: 'On-state power against current: a parabola for the MOSFET, a straight line for the IGBT.',
} };
const PLOT_MARKET = { type: 'widget', name: 'plot', config: {
  functions: [{ expr: '3.92*1.16.^(x-2025)', label: 'GaN and SiC power devices (billion USD)' }],
  points: [{ x: 2025, y: 3.92, label: '3.92' }, { x: 2034, y: 14.91, label: '14.91 (forecast)' }],
  xlim: [2023, 2035], ylim: [0, 17], xlabel: 'year',
  caption: 'Market for GaN and SiC power semiconductors: about 16 % growth a year (Growth Market Reports, in the lecture).',
} };

// ───────────────────────────── derive colours ─────────────────────────────
const SW = { V: 1, I: 2, ton: 3, toff: 4, f: 5, E: 6, pm: 7, c: 8, Eon: 3, Eoff: 4, ts: 7, P: 6, n: 8 };
const CD = { v: 1, R: 2, I: 3, D: 4, P: 5, V: 6, x: 7, n: 8 };

export default {
  id: 'pe-l3',
  number: 5,
  part: 'pe-devices',
  title: 'Lecture 3: Power semiconductors',
  summary: 'Switches in power electronics, silicon and doping, the PN junction (depletion layer, field, bias), Schottky and PIN diodes and the drift layer, BJT, SCR, MOSFET and IGBT, switching and conduction losses, and wide band-gap SiC/GaN devices; Exercise 2.',
  intro: S`<p>Every converter is built around switches. This module follows Lecture 3: what a semiconductor switch is made of, how the PN junction blocks and conducts, why a Schottky diode is fast and a drift layer blocks high voltage, how the BJT, SCR, MOSFET and IGBT work, and what their switching and conduction losses cost: $P_{sw} = \frac12 V I\,t_{sw}\,f_s$, $P_{cond} = D\,R_{DS}\,I^2$ or $D\,V_{CE}\,I$. It ends with wide band-gap devices and the market. The assignments mirror Exercise 2, plus a loss comparison.</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'switches-silicon',
      title: 'Switches, silicon and doping',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>A switch can be mechanical (a push button), electromechanical (a relay) or electrical (a MOSFET). In power electronics, switches make diode rectifiers, active rectifiers, switch-mode DC power supplies and variable-frequency motor drives.</p>` },
        /* 1 */ { type: 'figure', svg: SWITCHES_SVG, caption: 'Mechanical, electromechanical and electrical switches.' },
        /* 2 */ PLOT_RECT,
        /* 3 */ PLOT_PWM,
        /* 4 */ PLOT_DRIVE,
        /* 5 */ { type: 'text', html: S`<ul>
<li>A <b>semiconductor</b> conducts between a conductor (copper) and an insulator (glass). Its conductivity changes with doping, applied voltage or temperature. Examples: Si, Ge, GaAs.</li>
<li><b>Silicon</b> is the most used; it is the second most abundant element after oxygen. Its 4 valence electrons form covalent bonds with 4 neighbours in a diamond-like crystal.</li>
<li><b>Group-3 dopant</b> (B, Ga, In, Al) → adds <b>holes</b> → <b>P-type</b>. <b>Group-5 dopant</b> (P, As, Sb) → adds <b>free electrons</b> → <b>N-type</b>. Holes and free electrons are the <i>mobile charge carriers</i>.</li>
</ul>` },
        /* 6 */ { type: 'figure', svg: latticeSvg('Si'), caption: 'Silicon drawn flat: each bond holds two shared electrons. The real crystal is three-dimensional, diamond-like.' },
        /* 7 */ { type: 'figure', svg: latticeSvg('B'), caption: 'Group 3 dopant: one electron short → a hole → P-type.' },
        /* 8 */ { type: 'figure', svg: latticeSvg('P'), caption: 'Group 5 dopant: one electron extra → a free electron → N-type.' },
        /* 9 */ { type: 'callout', kind: 'key', title: 'Memory aid', html: S`<p>Silicon has 4. Group 3 brings one too few (a hole, a Positive gap); group 5 one too many (an extra electron, Negative).</p>` },
        /* 10 */ { type: 'figure', svg: CURRENT_SVG, caption: 'Conventional current and electron flow in the same circuit.' },
        /* 11 */ { type: 'callout', kind: 'def', title: 'Conventional current vs electron flow', html: S`<p><b>Conventional current</b> flows from + to −, as if positive carriers moved (Franklin, 18th century). <b>Electron flow</b> is from − to + (Thomson found the electron in 1897). Circuit diagrams use conventional current. In semiconductors both holes (+) and electrons (−) carry current.</p>` },
        /* 12 */ { type: 'quiz', question: 'Doping silicon with phosphorus (group 5) produces', choices: ['P-type, majority holes', 'N-type, majority electrons', 'Intrinsic silicon', 'P-type, majority electrons'], answer: 1,
          explain: 'Group 5 (P, As, Sb) has one more valence electron than Si → extra free electrons → N-type. Group 3 (B, Ga, In, Al) → holes → P-type.' },
        /* 13 */ { type: 'quiz', question: 'In the wires of a battery circuit, electrons move', choices: ['from the − terminal through the load to the + terminal', 'from the + terminal through the load to the − terminal', 'both ways equally', 'only inside the battery'], answer: 0,
          explain: 'Electron flow is from − to +, opposite to the conventional current that circuit diagrams draw from + to −.' },
      ],
      lecture: [
        { say: 'Every converter in this course is built around a switch. This lecture is about the switches themselves: power semiconductors.',
          show: { type: 'board', title: 'Power semiconductors', html: 'the switch inside every converter' } },
        { say: 'A switch can be mechanical, like a push button, electromechanical, like a relay, or fully electrical, like a MOSFET.', show: 1 },
        { say: 'The MOSFET is the one power electronics needs: no moving parts, and a voltage on its gate G turns it on and off thousands of times a second.',
          write: { html: 'electrical switch: no moving parts, thousands of times a second' } },
        { say: 'Where do switches sit in power electronics? The dashed sine is a source voltage v s. A full-wave diode rectifier flips every negative half up, and its output voltage v o is the solid curve.', clear: true, show: 2 },
        { say: 'Transistor switches go further. A DC power supply chops its input voltage V s into pulses, and the average of the pulses, the dashed line, is the output voltage V o.', clear: true, show: 3 },
        { say: 'Make the duty cycle D smaller, so the switch is on for a shorter part of each period, and the average output drops with it.', set: { D: 0.25 } },
        { say: 'Make the duty cycle D larger, and the average rises. That is a switch-mode converter: control the switching, and you control the output.', set: { D: 0.75 } },
        { say: 'A motor drive does the same with a sine: the pulse widths follow the dashed sine, so the motor sees an AC voltage whose size you can set.', clear: true, show: 4 },
        { say: 'Turn the modulation index m down, and the sine the motor sees shrinks.', set: { m: 0.4 } },
        { say: 'All of these need switches that turn on and off fast, with little loss. They are made of semiconductor: a material that conducts between a conductor like copper and an insulator like glass.', clear: true,
          show: { type: 'board', title: 'Semiconductor', html: 'between a conductor (copper) and an insulator (glass) · Si, Ge, GaAs' } },
        { say: 'The useful part: you can change its conductivity, by adding impurities, which is called doping, by applying a voltage, or by changing its temperature.',
          write: { html: 'conductivity changes with doping, voltage, temperature' } },
        { say: 'Silicon is by far the most used. It is the second most abundant element on Earth, after oxygen. Each silicon atom has 4 valence electrons and shares them with 4 neighbours in covalent bonds: the two dots on every bond.', clear: true, show: 6 },
        { say: 'That gives a strong, diamond-like crystal with every electron locked in a bond and no spare carriers. Pure silicon conducts poorly.',
          write: { html: 'every electron in a bond → no free carriers' } },
        { say: 'Doping adds a few atoms of another element. Add a group 3 atom, such as boron, gallium, indium or aluminium. It has only 3 valence electrons, so one bond misses an electron: the ring next to the boron atom B. That gap is a hole, and the silicon is P-type.', clear: true, show: 7 },
        { say: 'Add a group 5 atom instead, such as phosphorus, arsenic or antimony. It has 5 valence electrons, one more than the bonds need, so one is left free: the extra dot next to the phosphorus atom P. That silicon is N-type.', clear: true, show: 8 },
        { say: 'Holes in P-type and free electrons in N-type are the mobile charge carriers: they are what carries the current.',
          show: { type: 'board', title: 'Doping', html: 'group 3 (B, Ga, In, Al) → holes → <b>P-type</b><br>group 5 (P, As, Sb) → free electrons → <b>N-type</b>' } },
        { say: 'Your turn. Silicon doped with phosphorus: what do you get?', clear: true, show: 12 },
        { say: 'Phosphorus is group 5, one electron too many, so N-type with electrons as the majority carriers.' },
        { say: 'One more thing before the diode: which way does current flow? Conventional current, from Franklin, flows out of the plus terminal, through the resistor R, into the minus terminal: the amber arrow.', clear: true, show: 10 },
        { say: 'Real electrons, found by Thomson in 1897, flow the other way, from minus to plus: the lower arrow. Circuit diagrams always use conventional current.',
          write: { html: 'diagrams use conventional current, + to −' } },
        { say: 'In a semiconductor both carriers exist: holes move with the conventional current, electrons against it.',
          write: { html: 'holes (+) move with it · electrons (−) against it' } },
        { say: 'Quick check on the electrons.', show: 13 },
        { say: 'Right: electrons leave the minus terminal and go round to the plus terminal, opposite to the conventional current arrow.' },
        { say: 'To sum up: a semiconductor switch is doped silicon. Group 3 gives holes and P-type, group 5 gives free electrons and N-type. Next, a P region meets an N region.', clear: true,
          show: { type: 'board', title: 'In one line', html: 'group 3 → holes → P · group 5 → electrons → N · current drawn from + to −' } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'pn-junction',
      title: 'The PN junction: depletion layer, field and bias',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>Joining P-type and N-type silicon makes a <b>PN junction diode</b> (Russell Ohl, Bell Labs, 1939; commercial around 1947). Anode A on the P side, cathode K on the N side.</p>` },
        /* 1 */ { type: 'figure', svg: PN_STRUCT_SVG, caption: 'PN junction diode and its symbol.' },
        /* 2 */ PLOT_DIFF,
        /* 3 */ { type: 'figure', svg: pnSvg('zero'), caption: 'Zero bias: holes diffuse P → N, electrons N → P, and leave fixed charges behind at the junction.' },
        /* 4 */ PLOT_FORM,
        /* 5 */ { type: 'steps', title: 'Exercise 2(a) worked: how the depletion layer forms, and why it holds no free carriers', steps: [
          { do: 'Holes diffuse from P into N; free electrons diffuse from N into P.', why: 'Each side has many of one carrier and few of the other, so carriers spread from crowded to empty. An electron that meets a hole drops into the missing bond: a stable covalent bond is a lower-energy state, and the energy leaves as heat.' },
          { do: 'Each electron–hole pair that meets recombines: both carriers disappear.', why: 'The electron fills the bond. Near the junction the mobile carriers are used up.' },
          { do: 'Fixed ions are left behind: negative on the P side, positive on the N side.', why: 'A boron atom that gained an electron is a negative ion; a phosphorus atom that lost its spare electron is a positive ion. Ions are locked in the crystal and cannot move.' },
          { do: S`The ions set up an electric field $E$ pointing from the N side to the P side.`, why: 'Field lines run from positive to negative charge. The voltage across the layer is the potential barrier, about 0.7 V in silicon.' },
          { do: 'The field pushes any free carrier out of the layer: electrons back to N, holes back to P.', why: 'This is why the layer has no free carriers. Diffusion and field balance: thermal equilibrium.' },
        ] },
        /* 6 */ PLOT_BIAS,
        /* 7 */ { type: 'figure', svg: pnSvg('fwd'), caption: 'Forward bias, above the knee: the depletion layer is almost gone and current flows from A to K.' },
        /* 8 */ PLOT_VI_FWD,
        /* 9 */ { type: 'figure', svg: pnSvg('rev'), caption: 'Reverse bias: the depletion layer is wide and its field blocks both carriers.' },
        /* 10 */ PLOT_VI_REV,
        /* 11 */ { type: 'table', head: ['Bias', 'What happens'], rows: [
          ['Zero', 'Holes diffuse P → N, electrons N → P and recombine. Fixed ions remain: the <b>depletion layer</b>, whose field stops further diffusion: the <b>potential barrier</b>. Its width depends on the doping.'],
          ['Forward (+ to P)', 'No current until the <b>knee voltage</b> (Si 0.7 V, Ge 0.3 V). Then holes injected into P and electrons into N collapse the depletion layer and current flows A → K.'],
          ['Reverse (+ to N)', 'The layer widens; the whole reverse voltage sits across it and its counter field blocks. A small <b>leakage</b> flows (Si &lt; 20 µA, Ge &lt; 50 µA). At the <b>breakdown voltage</b> (about 20–30 V for common diodes), <b>avalanche breakdown</b>.'],
        ] },
        /* 12 */ { type: 'guided', title: 'Your turn: one silicon diode, three bias states', problem: S`A silicon PN diode is first left with no voltage, then given $+0.9$ V on the anode, then $-150$ V on the anode. Follow its depletion layer.`, steps: [
          { prompt: S`<b>Zero bias.</b> What is inside the depletion layer?`, ask: { kind: 'choice', choices: ['Only fixed ions: negative on the P side, positive on the N side', 'A mix of free holes and free electrons', 'Only free electrons', 'Nothing at all, not even ions'], answer: 0 },
            hint: 'The carriers that crossed recombined. What did they leave behind?', reveal: 'Only fixed ions. Their field sweeps out any free carrier, so none stay.' },
          { prompt: S`<b>Forward bias, $+0.9$ V.</b> What happens to the depletion layer?`, ask: { kind: 'choice', choices: ['It shrinks almost to nothing and current flows from A to K', 'It widens and the diode blocks', 'It stays the same', 'It turns into an inversion layer'], answer: 0 },
            hint: '0.9 V is above the 0.7 V knee; the source pushes holes into P and electrons into N.', reveal: 'Injected holes and electrons refill the layer: it collapses and current flows. Recombination at the junction still turns the barrier energy into heat.' },
          { prompt: S`<b>Reverse bias, $-150$ V.</b> About how large is the voltage across the depletion layer?`, ask: { kind: 'choice', choices: ['About 150 V: the reverse voltage plus the 0.7 V barrier', 'About 0.7 V, as at zero bias', 'Zero', 'About 75 V'], answer: 0 },
            hint: 'The diode blocks, so almost no current flows and no voltage drops anywhere else in the diode.', reveal: S`$0.7 + 150 = 150.7$ V, about 150 V: the whole reverse voltage sits across the depletion layer, so its field is strong.` },
          { prompt: 'What stops holes and electrons from crossing now?', ask: { kind: 'choice', choices: ['The strong counter field in the depletion layer, which holds no mobile carriers', 'The metal contacts', 'The heat of the diode', 'Nothing: a large current flows'], answer: 0 },
            hint: 'Which way does the field push holes, and which way electrons?', reveal: 'The field pushes holes back to P and electrons back to N, and inside the layer there are no mobile carriers to carry a current. Only a tiny leakage flows.' },
        ], finale: 'Zero bias builds the barrier, forward bias collapses it, reverse bias stretches it across the whole reverse voltage.' },
        /* 13 */ { type: 'quiz', question: 'Knee voltage of a silicon PN diode', choices: ['0.3 V', '0.5 V', '0.7 V', '1.2 V'], answer: 2, explain: 'Si 0.7 V, Ge 0.3 V.' },
        /* 14 */ { type: 'quiz', question: 'The depletion layer in an unbiased PN junction forms because', choices: ['Carriers diffuse across the junction and recombine, leaving fixed ions whose field stops further diffusion', 'The metal contact repels electrons', 'Avalanche breakdown occurs', 'The gate oxide charges up'], answer: 0,
          explain: 'Holes diffuse P → N and electrons N → P; the uncovered ions create a field and the potential barrier.' },
      ],
      lecture: [
        { say: 'Put P-type silicon against N-type, and you get the simplest power semiconductor: the PN junction diode. Anode A on the P side, cathode K on the N side, and current flows only one way, along the arrow of its symbol.', show: 1 },
        { say: 'Russell Ohl found it at Bell Labs in 1939, and it went on sale around 1947. To see why it conducts only one way, follow the carriers.',
          write: { html: 'Russell Ohl, Bell Labs, 1939 · on sale about 1947' } },
        { say: 'Here are the holes on the P side and the free electrons on the N side, just after the two pieces touch. Watch them spread: holes diffuse from P into N, electrons from N into P.', clear: true, show: 2 },
        { say: 'This is diffusion: carriers move from where they are crowded to where they are few. But a free electron that meets a hole drops into the empty bond. They recombine, and both are gone.',
          write: { html: 'electron + hole → recombine → both gone' } },
        { say: 'Each recombination leaves fixed ions behind: minus signs on the P side, plus signs on the N side. The grey strip, emptied of carriers, is the depletion layer.', clear: true, show: 3 },
        { say: 'The ions set up an electric field E, the green arrow, pointing from the plus ions to the minus ions. It pushes holes back to P and electrons back to N.',
          write: { html: 'field E: from the + ions (N side) to the − ions (P side)' } },
        { say: 'Here is the same story as a graph. The step lines are the holes and the electrons, the dashed bars the fixed ion charge, and the triangle the field E. Right now the two pieces have only just touched.', clear: true, show: 4 },
        { say: 'Let the layer form. As carriers recombine, the gap in the middle widens, more fixed charge is uncovered, and the field E grows. Diffusion stops when the field is strong enough to push back every carrier.', set: { f: 1 } },
        { say: 'That equilibrium field forms a potential barrier: the barrier voltage V barrier, about 0.7 volts in silicon. How wide the layer is depends on how heavily each side is doped.',
          write: S`V_{barrier} \approx 0.7\text{ V (Si)}` },
        { say: 'This is Exercise 2 a, worked. First, holes diffuse from P into N, and electrons from N into P.', clear: true, show: 5, step: 0 },
        { say: 'Each pair that meets recombines, and both carriers disappear.', step: 1 },
        { say: 'Fixed ions stay behind: negative on the P side, positive on the N side.', step: 2 },
        { say: 'The ions set up the electric field E, from the N side to the P side.', step: 3 },
        { say: 'And that field pushes every free carrier out of the layer. That is why the depletion layer holds no free carriers.', step: 4 },
        { say: 'Now apply a bias voltage V to the diode. The slider is the bias voltage V, and the shaded area under the field E is the voltage across the depletion layer.', clear: true, show: 6 },
        { say: 'Forward bias: plus on the anode. Raise the bias voltage V to 0.6 volts, and the layer narrows: the source pushes holes into P and electrons into N, and they refill the gap.', set: { V: 0.6 } },
        { say: 'Here it is in the device: above the knee voltage the depletion layer is almost gone, and current flows from A to K.', clear: true, show: 7 },
        { say: 'The current only starts at the knee voltage: about 0.7 volts for silicon, 0.3 for germanium. The recombination at the junction still turns that barrier energy into heat.', clear: true, show: 8 },
        { say: 'Reverse bias: minus on the anode. Back to the graph of the field E.', clear: true, show: 6 },
        { say: 'Take the bias voltage V down to minus 10 volts. The layer widens, more fixed charge is uncovered, and the field E gets much stronger. The shaded area is now the barrier plus the whole reverse voltage.', set: { V: -10 } },
        { say: 'That answers the first part of Exercise 2 c. With a reverse voltage V R of 10 volts, the voltage across the layer V dep is 0.7 plus 10, about 10.7 volts: the whole reverse voltage sits across the depletion layer.',
          write: S`V_{dep} = 0.7\text{ V} + V_R \approx V_R` },
        { say: 'And the second part: what blocks the carriers? The strong counter field E pushes holes back to P and electrons back to N, and inside the layer there are no mobile carriers to carry a current.', clear: true, show: 9 },
        { say: 'Not perfectly: a few minority carriers leak through, under 20 microamps for silicon and under 50 for germanium. Here the leakage is drawn far larger than scale.', clear: true, show: 10 },
        { say: 'Push the reverse voltage to the breakdown voltage, about 20 to 30 volts for a common diode, and avalanche breakdown lets a large reverse current flow.',
          write: { html: 'breakdown: about 20–30 V for common diodes → avalanche' } },
        { say: 'Your turn: one diode, three bias states. Answer one step at a time.', clear: true, show: 12 },
        { say: 'Zero bias builds the barrier, forward bias collapses it, and reverse bias stretches it across the whole reverse voltage.' },
        { say: 'Quick check: the knee voltage of a silicon diode.', show: 13 },
        { say: 'It is 0.7 volts. Germanium is the 0.3 volt one.' },
        { say: 'And one on why the depletion layer forms at all.', show: 14 },
        { say: 'Carriers diffuse across and recombine, the fixed ions they leave set up a field, and that field stops further diffusion.' },
        { say: 'To sum up: zero bias builds a barrier of about 0.7 volts, forward bias above the knee collapses it, and reverse bias widens it until the whole reverse voltage sits across it.', clear: true, show: 11 },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'schottky-pin',
      title: 'Schottky and PIN diodes, and the drift layer',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p><b>Schottky diode</b> (theory: Walter Schottky 1938; commercial 1960s): the P-type side is replaced by a metal (Al, W, Mo, Pt, Cr), forming a metal–semiconductor junction with a much smaller <b>Schottky barrier</b>: only electrons are majority carriers. <b>PIN diode</b> (Jun-ichi Nishizawa 1950; commercial around 1952): p+ (heavy), a wide lightly doped n− "intrinsic" layer, n+ (heavy). Zero bias: two depletion layers. Forward: carriers injected into the intrinsic layer, a low-resistance switch. Reverse: the depletion regions widen and merge into one large layer, a high-resistance switch.</p>` },
        /* 1 */ PLOT_RR,
        /* 2 */ { type: 'figure', svg: SCHOTTKY_SVG, caption: 'Schottky diode: metal on the anode side, directly against N-type silicon.' },
        /* 3 */ PLOT_VI3,
        /* 4 */ { type: 'steps', title: 'Exercise 2(d) worked: why a Schottky diode switches faster than a PN diode', steps: [
          { do: 'In a conducting PN diode, holes are injected into the N side and electrons into the P side.', why: 'There they are minority carriers, and they pile up near the junction: forward conduction stores charge.' },
          { do: 'To block again, that stored charge must be removed.', why: 'It is pulled out as a reverse current (the negative lobe) or recombines. Until it is gone the diode cannot block: this is reverse recovery.' },
          { do: 'A Schottky diode is metal on N-type: only electrons carry the current.', why: 'Only majority carriers flow; the metal has no covalent bonds, so no minority carriers are injected and no charge builds up.' },
          { do: 'Nothing stored, nothing to remove: it blocks almost at once.', why: 'Its reverse recovery is far shorter, so it switches faster.' },
        ] },
        /* 5 */ { type: 'figure', svg: PIN_SVG(false), caption: 'PIN diode at zero bias: p+, the wide intrinsic n− layer, n+, and a thin depletion layer at each side of it.' },
        /* 6 */ { type: 'figure', svg: PIN_SVG(true), caption: 'PIN diode, reverse biased: one wide merged depletion layer.' },
        /* 7 */ PLOT_DRIFT,
        /* 8 */ { type: 'steps', title: 'Exercise 2(e) worked: why power devices have a thick, lightly doped drift layer', steps: [
          { do: 'The voltage across a depletion layer is the area under its field profile.', why: 'Field is voltage per metre, so field times distance, added across the layer, is the voltage.' },
          { do: 'Breakdown starts where the peak field reaches the critical field.', why: 'A strong enough field accelerates carriers until they knock electrons out of covalent bonds: avalanche breakdown.' },
          { do: 'Heavily doped silicon: the field rises steeply and the layer stays thin.', why: 'Many ions per micrometre build the field over a short distance, so the peak reaches the critical field at a low voltage.' },
          { do: 'Lightly doped silicon: the depletion layer spreads deep and the field stays nearly flat.', why: 'Few ions per micrometre: the same voltage is spread over a long distance with a low peak.' },
          { do: 'Thick: there is room for that wide layer.', why: 'A thick, lightly doped drift layer holds a large area under the field before the peak reaches the critical value: a high blocking voltage. The heavily doped outer layers need only thin depletion zones. The price is resistance when conducting: the higher forward drop of the PIN diode.' },
        ] },
        /* 9 */ { type: 'table', head: ['Compared with a PN diode', 'Schottky', 'PIN'], rows: [
          ['Switching speed', 'Faster', 'Slower'],
          ['Forward voltage drop', 'Lower', 'Higher'],
          ['On-state resistance', 'Lower', 'Higher'],
          ['Reverse breakdown voltage', 'Lower', 'Higher'],
          ['Reverse leakage current', 'Higher', 'Lower'],
        ] },
        /* 10 */ { type: 'guided', title: 'Your turn: choosing and designing diodes', problem: 'Two jobs: the output rectifier of a 5 V supply switching at 500 kHz, and a diode that must block 1200 V.', steps: [
          { prompt: 'For the 500 kHz, 5 V rectifier, which diode?', ask: { kind: 'choice', choices: ['Schottky: fast recovery and a low forward drop, and 5 V is easy to block', 'PIN: highest breakdown voltage', 'PN: its knee is lowest', 'Any: speed does not matter'], answer: 0 },
            hint: 'At 500 kHz the diode turns off 500 000 times a second. What costs time at each turn-off?', reveal: 'Schottky: only majority carriers, no stored charge, no slow recovery, and the lowest forward drop. Its low breakdown voltage is no problem at 5 V.' },
          { prompt: 'Why does a PN diode lose time at every turn-off?', ask: { kind: 'choice', choices: ['Stored minority charge must be removed before it can block', 'Its metal contact must cool down', 'Its depletion layer is too wide', 'The knee voltage must be reached first'], answer: 0 },
            hint: 'Look at the negative lobe of the PN current.', reveal: 'Forward conduction stores minority carriers near the junction; the reverse-recovery current must remove them first.' },
          { prompt: 'For 1200 V blocking, which layer do you make thick?', ask: { kind: 'choice', choices: ['A lightly doped n− drift layer between p+ and n+', 'A heavily doped p+ layer', 'A metal layer', 'None: make the diode thin'], answer: 0 },
            hint: 'The voltage is the area under the field. Where can the field spread out with a low peak?', reveal: 'A thick, lightly doped drift layer spreads the depletion layer and its field over a long distance, so 1200 V fit under the breakdown field.' },
          { prompt: 'What do you pay for that drift layer?', ask: { kind: 'choice', choices: ['A higher forward voltage drop and on-state resistance', 'A lower breakdown voltage', 'More leakage', 'Faster switching'], answer: 0 },
            hint: 'Lightly doped silicon has few carriers of its own.', reveal: 'A thick, lightly doped layer is a resistance when conducting: the PIN diode has a higher on-state resistance and forward drop.' },
        ], finale: 'Speed comes from having no stored charge; blocking voltage comes from a thick, lightly doped drift layer.' },
        /* 11 */ { type: 'quiz', question: 'Compared with a PN diode, a Schottky diode has', choices: ['Higher forward drop and lower leakage', 'Higher breakdown voltage', 'Slower switching', 'Lower forward drop but higher reverse leakage'], answer: 3,
          explain: 'Schottky: faster, lower drop, lower on-resistance, lower breakdown, higher leakage. Metal–N junction, majority carriers only.' },
        /* 12 */ { type: 'quiz', question: 'The main benefit of the lightly doped intrinsic layer in a PIN diode is', choices: ['Lower forward voltage drop', 'Higher reverse breakdown voltage', 'Faster switching than Schottky', 'Higher leakage current'], answer: 1,
          explain: 'Under reverse bias the two depletion regions merge into one wide layer: high breakdown, low leakage. Cost: higher on-resistance and forward drop.' },
      ],
      lecture: [
        { say: 'A diode in a converter turns off thousands of times a second. Here is the current of an ordinary PN diode at turn-off, the solid line. It does not just stop: it swings negative first.', show: 1 },
        { say: 'That negative lobe, shaded, is stored charge being pulled back out: reverse recovery. While it lasts the diode cannot block, and it wastes energy every time. The more charge was stored, the bigger the lobe.', set: { q: 0.6 } },
        { say: 'The dashed line is a Schottky diode: it just stops. With no stored charge, there is no lobe at all.', set: { q: 0 } },
        { say: 'The Schottky diode: Walter Schottky worked out the theory in 1938, and the devices became commercial in the 1960s. The P-type side is replaced by a metal, such as aluminium, tungsten, molybdenum, platinum or chromium.', clear: true, show: 2 },
        { say: 'Where the metal meets the N-type silicon, a Schottky barrier forms. With no P-type, only electrons are majority carriers, and the barrier is much smaller than a PN barrier.',
          write: { html: 'metal–N junction: Schottky barrier, much smaller than PN' } },
        { say: 'Forward bias, plus on the metal: once the voltage passes the small Schottky barrier, the depletion layer disappears and current flows from A to K. Reverse bias blocks, until avalanche breakdown, as in a PN diode.',
          write: { html: 'forward: conducts above the barrier · reverse: blocks until avalanche' } },
        { say: 'Here are the forward curves. The Schottky starts conducting at a lower voltage and climbs more steeply: a lower forward drop and a lower on-state resistance.', clear: true, show: 3 },
        { say: 'The PIN curve, which we meet in a moment, starts later and climbs more slowly.',
          write: { html: 'forward drop: Schottky lowest · PIN highest' } },
        { say: 'Exercise 2 d, worked: why is the Schottky faster? First, in a conducting PN diode, holes are injected into the N side and electrons into the P side, where they pile up as minority carriers.', clear: true, show: 4, step: 0 },
        { say: 'To block again, that stored charge must be removed: that is the negative lobe, the reverse recovery.', step: 1 },
        { say: 'A Schottky diode is metal on N-type, so only electrons, the majority carriers, carry the current. Nothing is injected, nothing builds up.', step: 2 },
        { say: 'Nothing stored means nothing to remove, so it blocks almost at once. That is why it switches faster.', step: 3 },
        { say: 'Now the PIN diode. Jun-ichi Nishizawa invented it in 1950, and it was commercial around 1952. Three layers: heavily doped p plus, a wide, lightly doped n minus layer called intrinsic, and heavily doped n plus.', clear: true, show: 5 },
        { say: 'At zero bias there are two depletion layers, the grey strips at each side of the intrinsic layer.',
          write: { html: 'zero bias: two depletion layers' } },
        { say: 'Forward biased, holes and electrons are injected into the intrinsic layer and fill it: the depletion regions shrink and it becomes a low-resistance switch.',
          write: { html: 'forward: carriers injected → low resistance' } },
        { say: 'Reverse biased, the two depletion regions widen and merge into one large layer across the whole middle: a high-resistance switch. The intrinsic layer works like a resistor controlled by the voltage.', clear: true, show: 6 },
        { say: 'Why make that middle layer thick and lightly doped? This graph shows the field across the device at a reverse voltage V R. The steep triangle is a thin, heavily doped junction; the flat line is a thick, lightly doped drift layer. The horizontal line is the breakdown field.', clear: true, show: 7 },
        { say: 'Raise the reverse voltage V R to 75 volts. The area under each line is that voltage, and the steep triangle already reaches the breakdown field: avalanche.', set: { VR: 75 } },
        { say: 'Take the reverse voltage V R to 280 volts. The drift layer spreads the same voltage over a long distance, and its peak field is still below breakdown.', set: { VR: 280 } },
        { say: 'Exercise 2 e, worked. The voltage across a depletion layer is the area under its field.', clear: true, show: 8, step: 0 },
        { say: 'Breakdown starts when the peak field reaches the critical field and knocks electrons out of their bonds.', step: 1 },
        { say: 'Heavy doping packs many ions into a short distance, so the field rises steeply, and the peak hits the critical field at a low voltage.', step: 2 },
        { say: 'Light doping spreads the depletion layer deep, with a nearly flat field and a low peak.', step: 3 },
        { say: 'And a thick layer gives that wide depletion layer room. The price: a thick, lightly doped layer is a resistance when the device conducts.', step: 4 },
        { say: 'So the two diodes are mirror images of each other, compared with a PN diode.', clear: true, show: 9 },
        { say: 'The Schottky trades blocking for speed and low loss: low-voltage, high-frequency work. The PIN trades conduction loss for blocking: high voltage.',
          write: { html: 'Schottky: fast, low drop, low blocking · PIN: high blocking, higher drop' } },
        { say: 'Your turn: pick a diode for a fast job, and design one for 1200 volts.', clear: true, show: 10 },
        { say: 'A Schottky for the fast, low-voltage job, and a thick, lightly doped drift layer for the 1200 volt one.' },
        { say: 'Quick check on the Schottky.', show: 11 },
        { say: 'Lower forward drop but higher reverse leakage: speed and low loss, paid for in blocking.' },
        { say: 'And the PIN diode: what does its intrinsic layer buy you?', show: 12 },
        { say: 'A higher reverse breakdown voltage: the merged depletion layer is wide, so it blocks a lot of voltage.' },
        { say: 'To sum up: majority carriers only make the Schottky fast, and a thick, lightly doped drift layer lets a device block a high voltage.', clear: true,
          show: { type: 'board', title: 'Two diodes, two trades', html: 'Schottky: no stored charge → fast · drift layer: wide, flat field → high blocking' } },
      ],
    },
    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'bjt-scr',
      title: 'Controlled switches: the BJT and the SCR',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p><b>BJT</b> (William Shockley, Bell Labs, 1948): emitter E, base B, collector C in an NPN (electrons are the majority carriers) or PNP (holes) structure. A small base current controls a much larger emitter–collector current; the symbol's arrow points along the current. <b>On:</b> base–emitter forward biased, collector–base reverse biased; carriers injected from the emitter cross the thin base into the collector. <b>Off:</b> base–emitter reverse biased.</p>` },
        /* 1 */ { type: 'figure', svg: bjtSvg(true), caption: 'NPN BJT, on: electrons cross the thin base into the collector.' },
        /* 2 */ { type: 'figure', svg: bjtSvg(false), caption: 'NPN BJT, off: both junctions are blocked by depletion layers.' },
        /* 3 */ { type: 'text', html: S`<p><b>SCR</b> or thyristor (General Electric, 1956): four layers P N P N, three junctions J1–J3, anode A on the heavily doped P layer, gate G on the P layer next to the cathode K. <b>Forward blocking</b> (anode +): J1, J3 forward, J2 reverse → blocks. <b>Reverse blocking</b> (anode −): J1, J3 reverse, J2 forward → blocks, gate or not. <b>Forward conduction:</b> a gate–cathode current pulse injects holes, the middle depletion layer breaks down and the device conducts; the outer layers then keep supplying carriers: <b>latched</b>. Turn-off needs reverse bias across A–K.</p>` },
        /* 4 */ { type: 'figure', svg: scrSvg('fb'), caption: 'SCR, forward blocking: J2 is reverse biased and blocks.' },
        /* 5 */ { type: 'figure', svg: scrSvg('rb'), caption: 'SCR, reverse blocking: J1 and J3 are reverse biased and block.' },
        /* 6 */ { type: 'figure', svg: scrSvg('on'), caption: 'SCR after a gate pulse: all junctions conduct, and it stays latched.' },
        /* 7 */ PLOT_SCR,
        /* 8 */ { type: 'quiz', question: 'In SCR forward blocking mode (anode positive, no gate current)', choices: ['All three junctions are reverse biased', 'J1 and J3 reverse, J2 forward', 'J1 and J3 forward, J2 reverse', 'Only J1 is reverse biased'], answer: 2,
          explain: 'The middle junction J2 blocks the forward voltage. In reverse blocking it is the other way round.' },
        /* 9 */ { type: 'quiz', question: 'Once an SCR is latched on, it turns off when', choices: ['The anode–cathode voltage is reversed', 'The gate current is removed', 'A negative gate pulse is applied', S`$V_{GS}$ drops below threshold`], answer: 0,
          explain: 'After latching, the gate has lost control; the outer layers keep supplying carriers. Reverse bias across A–K is needed.' },
        /* 10 */ { type: 'callout', kind: 'warn', title: 'Date conflicts between L1 and L3', html: S`<p>SCR 1957 vs 1956, MOSFET 1960 vs 1959, IGBT 1982 vs 1977 (the L1 timeline gives the first year, this L3 lecture the second). If an exam offers both years, the question probably comes from the lecture on that topic (L3 for devices).</p>` },
      ],
      lecture: [
        { say: 'A diode switches by itself, whenever the voltage across it changes sign. A converter needs a switch you control: on and off when you choose. Four controllable devices matter.',
          show: { type: 'board', title: 'Controlled switches', html: 'BJT (1948) · SCR (1956) · MOSFET (1959) · IGBT (1977)' } },
        { say: 'A warning about those years: the first lecture gives 1957 for the SCR, 1960 for the MOSFET and 1982 for the IGBT. If an exam offers both, the question probably comes from this device lecture.',
          write: { html: 'Lecture 1: SCR 1957 · MOSFET 1960 · IGBT 1982' } },
        { say: 'The bipolar junction transistor, or BJT, was invented by William Shockley at Bell Labs in 1948. Three doped regions, emitter E, base B and collector C. This one is N P N, with electrons as majority carriers; in a P N P, holes are.', clear: true, show: 2 },
        { say: 'Off state: the base-emitter junction is reverse biased, its depletion layer blocks, and no current flows from emitter to collector.',
          write: { html: 'off: base–emitter reverse biased → no current' } },
        { say: 'On state: forward bias the base-emitter junction, and keep the collector-base junction reverse biased. The base-emitter depletion layer collapses, and electrons are injected from the emitter into the base.', clear: true, show: 1 },
        { say: 'The base is thin, so most of them shoot straight on, through the collector-base depletion layer, into the collector, along the arrow. A small base current controls a much larger collector current.',
          write: { html: 'small base current → large collector current' } },
        { say: 'Remember that the electrons injected into the base are minority carriers there. That stored charge is what makes a BJT slow to turn off, as you will see in the loss lessons.',
          write: { html: 'minority carriers stored in the base → slow turn-off' } },
        { say: 'Next, the silicon controlled rectifier, the SCR or thyristor, from General Electric in 1956. Four layers, P N P N, so three junctions, J 1, J 2 and J 3. The anode A is on the heavily doped P layer, and the gate G on the P layer next to the cathode K.', clear: true, show: 4 },
        { say: 'Forward blocking: anode positive, no gate current. The outer junctions J 1 and J 3 are forward biased, but the middle one, J 2, is reverse biased: its depletion layer blocks the voltage.',
          write: { html: 'forward blocking: J2 reverse biased → blocks' } },
        { say: 'Reverse blocking: anode negative. Now J 1 and J 3 are reverse biased and J 2 is forward biased. It blocks again, and a gate signal does not help.', clear: true, show: 5 },
        { say: 'Forward conduction: with the anode positive, send a large enough gate current pulse. It injects holes, the middle depletion layer breaks down, and the device conducts.', clear: true, show: 6 },
        { say: 'Now the key point: the outer, heavily doped layers keep feeding carriers into the middle ones, whatever the gate does. The SCR is latched on.',
          write: { html: 'latched: the outer layers keep it on' } },
        { say: 'Here is an SCR in time. The dashed line is the anode-cathode voltage v A K: positive, so the SCR blocks. The gate current i G and the anode current i A are still zero.', clear: true, show: 7 },
        { say: 'At 1 millisecond a short gate pulse i G arrives. The anode current i A starts, and the voltage v A K drops to almost zero. The gate pulse ends, and the anode current keeps flowing: latched.', set: { t: 6.5 } },
        { say: 'The only way off: reverse the anode-cathode voltage v A K. At 7 milliseconds it goes negative, and the anode current i A stops.', set: { t: 10 } },
        { say: 'Check yourself on forward blocking.', clear: true, show: 8 },
        { say: 'The outer junctions are forward biased; the middle junction J 2 does the blocking.' },
        { say: 'And how does a latched SCR turn off?', show: 9 },
        { say: 'Only by reversing the anode-cathode voltage. Removing the gate current does nothing once it has latched.' },
        { say: 'To sum up: a BJT is on while base current flows and stores minority charge; an SCR turns on with a gate pulse, latches, and turns off only when its voltage reverses.', clear: true,
          show: { type: 'board', title: 'Control', html: 'BJT: base current, stores minority charge · SCR: gate pulse → latched → off by reverse voltage' } },
      ],
    },
    // ───────────────────────────── Lesson 5 ─────────────────────────────
    {
      id: 'mosfet-igbt',
      title: 'The MOSFET and the IGBT',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p><b>MOSFET</b> (Mohamed Atalla and Dawon Kahng, Bell Labs, 1959): gate G, drain D, source S and body B; the body is tied to the source, leaving three terminals. The gate is insulated from the p body by silicon dioxide, so gate, oxide and body form a capacitor. N-channel: n+ drain and source in a p substrate; P-channel: the reverse. <b>Off:</b> $V_{GS} \le 0$, the junctions are blocked by depletion layers. <b>On:</b> $V_{GS} > 0$ pushes holes away from under the oxide and draws electrons in from the n+ regions: an <b>inversion n layer</b>, the channel. Electrons then flow through n-type silicon all the way: majority carriers only, no diffusion current. Enhancement mode is normally open, depletion mode normally closed.</p>` },
        /* 1 */ { type: 'figure', svg: mosXs(false), caption: 'N-channel MOSFET, off: depletion layers block both junctions.' },
        /* 2 */ { type: 'figure', svg: mosXs(true), caption: 'N-channel MOSFET, on: a positive gate draws in an n-type channel of electrons.' },
        /* 3 */ PLOT_MOS,
        /* 4 */ { type: 'table', head: ['MOSFET compared with the BJT', ''], rows: [
          ['✓ Faster switching', '✗ Higher on-state resistance (conduction loss)'],
          ['✓ Higher input impedance (less switching loss)', '✗ Lower current rating'],
          ['✓ No built-in forward drop (no potential barrier)', '✗ More expensive'],
          ['✓ Smaller (higher power density)', 'Uses: switch-mode supplies, consumer and automotive electronics'],
        ] },
        /* 5 */ { type: 'text', html: S`<p><b>IGBT</b> (Bantval Jayant Baliga, General Electric, 1977): four layers (NPNP) under a MOS gate, terminals gate G, emitter E, collector C, working as a combination of MOSFET, BJT and SCR. <b>Off:</b> $V_{GE} \le 0$, junctions blocked. <b>On:</b> $V_{GE} > 0$ forms the N channel (MOSFET mechanism); that electron current drives hole injection from the outer p+ layer into the n− drift layer, which removes the inner depletion layer and adds a hole current (BJT mechanism).</p>` },
        /* 6 */ { type: 'figure', svg: IGBT_SVG, caption: 'IGBT: n+ emitter, p body under the MOS gate, a wide n− drift layer, p+ collector.' },
        /* 7 */ { type: 'steps', title: 'Exercise 2(h) worked: why the IGBT has less conduction loss than the MOSFET at high current', steps: [
          { do: S`A conducting MOSFET is a channel of N-type silicon: a resistor $R_{DS(on)}$.`, why: S`Its on-state voltage grows with the current, $v = R_{DS(on)}\,I$, so its loss grows with $I^2$. In a high-voltage device the drift layer is thick and lightly doped, so this resistance is large.` },
          { do: 'The IGBT has the same MOS channel, plus the p+ collector layer.', why: 'The electron current through the channel makes the p+ layer inject holes into the n− drift layer.' },
          { do: 'The drift layer fills with holes and electrons: a second, bipolar current path with a much lower resistance.', why: 'Many carriers make lightly doped silicon a good conductor, as in a BJT.' },
          { do: 'The price is a forward drop from the potential barrier of the p+ junction.', why: S`At high current the resistive part dominates: $R I^2$ grows faster than a fixed drop times $I$. So at high current the IGBT has less conduction loss, despite its barrier drop.` },
        ] },
        /* 8 */ { type: 'guided', title: 'Your turn: follow the carriers in a MOSFET and an IGBT', problem: 'An N-channel MOSFET and an IGBT are off, then turned on with a positive gate voltage, and finally carry 300 A.', steps: [
          { prompt: S`Off, $V_{GS} = 0$: what blocks the MOSFET?`, ask: { kind: 'choice', choices: ['Depletion layers at its PN junctions', 'The gate oxide alone', 'A metal contact', 'Nothing: it conducts'], answer: 0 },
            hint: 'Without a channel, drain and source are n+ wells in a p body: two PN junctions back to back.', reveal: 'Depletion layers at the n+/p junctions: one of them is always reverse biased.' },
          { prompt: S`On, $V_{GS} > V_{th}$: what carries the drain current?`, ask: { kind: 'choice', choices: ['Electrons in an inversion layer under the oxide: majority carriers only', 'Holes injected from the gate', 'A base current', 'Minority carriers stored in the body'], answer: 0 },
            hint: 'The positive gate pushes holes away and draws electrons in.', reveal: 'An n-type inversion layer, the channel: electrons in n-type silicon all the way, so nothing is stored.' },
          { prompt: 'What does the IGBT add that the MOSFET does not have?', ask: { kind: 'choice', choices: ['Holes injected from the p+ collector into the drift layer: a second, low-resistance path', 'A thicker gate oxide', 'A Schottky barrier', 'A gate current that must keep flowing'], answer: 0 },
            hint: 'Look at the layer next to the collector.', reveal: 'The p+ layer injects holes; the drift layer fills with carriers and conducts far better.' },
          { prompt: 'At 300 A, whose conduction loss is lower?', ask: { kind: 'choice', choices: [S`The IGBT: its loss grows like $I$, the MOSFET's like $I^2$`, 'The MOSFET: it has no barrier drop', 'They are equal', 'Neither conducts at 300 A'], answer: 0 },
            hint: S`Compare $R\,I^2$ with a fixed drop times $I$ when $I$ is large.`, reveal: 'The IGBT. At high current the resistive loss of the MOSFET dominates.' },
        ], finale: 'MOSFET: a channel of majority carriers. IGBT: the same channel plus injected holes, so less loss at high current.' },
        /* 9 */ { type: 'quiz', question: 'What forms the conducting channel of an N-channel MOSFET?', choices: ['Electrons drawn under the oxide by a positive gate voltage', 'Holes injected by a gate current', 'A heavily doped n+ layer built into the chip', 'Avalanche breakdown of the body'], answer: 0,
          explain: 'A positive gate–source voltage pushes holes away and draws electrons in from the n+ regions: an inversion layer.' },
        /* 10 */ { type: 'quiz', question: 'The IGBT is best described as', choices: ['A MOS gate driving a bipolar device: MOSFET, BJT and SCR combined', 'A Schottky diode with a gate', 'A BJT with a metal base', 'A PIN diode'], answer: 0,
          explain: 'Its gate works like a MOSFET; the hole injection from p+ is the BJT mechanism; the four layers are the SCR structure.' },
      ],
      lecture: [
        { say: 'The BJT needs a base current all the time it is on, and it stores charge. The MOSFET fixes both: it is switched by a voltage, through an insulated gate.',
          show: { type: 'board', title: 'MOSFET', html: 'Atalla and Kahng, Bell Labs, 1959 · gate G, drain D, source S, body tied to S' } },
        { say: 'Here is an N-channel MOSFET in cross-section. Source S and drain D are heavily doped n plus regions in a p-type body, and the gate G sits on a thin layer of silicon dioxide between them.', clear: true, show: 1 },
        { say: 'The body is tied to the source, so you see three terminals. Gate, oxide and body form a capacitor.',
          write: { html: 'gate, oxide and body form a capacitor' } },
        { say: 'Off: with zero or negative gate-source voltage V G S, depletion layers around the n plus regions block both junctions. No current flows from drain to source.',
          write: { html: 'off: V<sub>GS</sub> ≤ 0 → junctions blocked' } },
        { say: 'On: make the gate-source voltage V G S positive. Holes under the oxide are pushed down into the body, and electrons are drawn in from the n plus regions: an inversion layer of n type, the channel.', clear: true, show: 2 },
        { say: 'Now a drain-source voltage drives electrons along a path that is n type all the way. Only majority carriers, no diffusion current, and nothing stored.',
          write: { html: 'channel: majority carriers only, nothing stored' } },
        { say: 'The channel forms only above a threshold voltage V t h, here 3 volts. The point on this curve is the drain current I D at the present gate-source voltage V G S, zero for now.', clear: true, show: 3 },
        { say: 'Take the gate-source voltage V G S to 2.5 volts: still below the threshold, and the drain current I D stays zero.', set: { g: 2.5 } },
        { say: 'Now to 6 volts: the channel has formed, and the drain current I D climbs steeply with the gate-source voltage V G S.', set: { g: 6 } },
        { say: 'An N-channel MOSFET has n plus drain and source in a p body; a P-channel one is the reverse. Enhancement mode is normally open, off at zero gate voltage; depletion mode is normally closed.',
          write: { html: 'enhancement: normally open · depletion: normally closed' } },
        { say: 'Compared with the BJT, the MOSFET switches faster, its high input impedance means little drive and switching loss, it has no built-in forward drop, and it is smaller.', clear: true, show: 4 },
        { say: 'The price: a higher on-state resistance, so more conduction loss, a lower current rating, and a higher cost. It suits switch-mode supplies, consumer and automotive electronics.',
          write: { html: 'MOSFET: fast, but its on-state resistance costs conduction loss' } },
        { say: 'The IGBT, the insulated gate bipolar transistor, was invented by Jayant Baliga at General Electric in 1977. Four layers, N P N P, under a MOS gate. Terminals: gate G, emitter E and collector C.', clear: true, show: 6 },
        { say: 'Off: with zero or negative gate-emitter voltage, depletion layers block its junctions, just like the MOSFET.',
          write: { html: 'off: V<sub>GE</sub> ≤ 0 → blocked' } },
        { say: 'On: a positive gate-emitter voltage forms the N channel, the MOSFET mechanism. Electrons flow in through the channel, along the upper arrow.',
          write: { html: 'on: the channel forms (MOSFET part)' } },
        { say: 'That electron current makes the outer p plus layer inject holes into the n minus drift layer, along the lower arrow. The inner depletion layer disappears, and holes flow through the device too: the BJT mechanism.',
          write: { html: 'holes injected from p+ (BJT part)' } },
        { say: 'Exercise 2 h, worked: why does that give less conduction loss at high current? First, a conducting MOSFET is a resistor, the on-state resistance R D S on.', clear: true, show: 7, step: 0 },
        { say: 'The IGBT has the same channel, plus the p plus layer that injects holes into the drift layer.', step: 1 },
        { say: 'The drift layer fills with holes and electrons and conducts far better: a second current path with a much lower resistance.', step: 2 },
        { say: 'The price is a forward drop from the barrier of the p plus junction. At high current the resistive loss dominates, so the IGBT wins.', step: 3 },
        { say: 'Your turn: follow the carriers inside both devices.', clear: true, show: 8 },
        { say: 'MOSFET: majority carriers in a channel. IGBT: the same channel plus injected holes, so a lower resistance at high current.' },
        { say: 'Quick check: what forms the MOSFET channel?', show: 9 },
        { say: 'Electrons drawn under the oxide by a positive gate voltage: an inversion layer.' },
        { say: 'And the IGBT in one sentence.', show: 10 },
        { say: 'A MOS gate driving a bipolar device: the MOSFET, BJT and SCR structures combined.' },
        { say: 'To sum up: the MOSFET is voltage-driven and fast but resistive; the IGBT adds hole injection for a low conduction loss at high current.', clear: true,
          show: { type: 'board', title: 'MOSFET and IGBT', html: 'MOSFET: V<sub>GS</sub> → channel, majority carriers · IGBT: channel + injected holes → low loss at high current' } },
      ],
    },
    // ───────────────────────────── Lesson 6 ─────────────────────────────
    {
      id: 'switching-loss',
      title: 'Switching loss: why the MOSFET beats the BJT',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>An ideal switch wastes nothing: off, $i = 0$; on, $v = 0$; so $p = v\,i = 0$. A real switch needs time to change state. At turn-on (inductive load) the current rises at full voltage, then the voltage falls at full current: the power $p = v\,i$ is a triangle of height $V I$ and base $t_{on}$. Turn-off makes a second triangle of base $t_{off}$. The energy lost per period is the area of both triangles, and the switch repeats it $f_s$ times a second.</p>` },
        /* 1 */ PLOT_SW,
        /* 2 */ { type: 'derive', symbolic: true, title: 'Switching loss: from the triangle to a formula', colors: SW, steps: [
          { kind: 'sub', label: S`Peak power $p_{max} = V I$`, from: S`E_{on} = \frac{1}{2}\,\T{ton-1}{t_{on}}\cdot\T{pm-1}{p_{max}}\qquad p_{max} = \T{pm-2}{V\,I}`, to: S`E_{on} = \frac{1}{2}\,\T{ton-1}{t_{on}}\cdot\T{pm-2}{V\,I}`, arrows: { 'pm-2': 'p_max = V I' },
            why: S`The turn-on energy is the area of the power triangle: one half times the base $t_{on}$ times the height. The height is the peak power, reached when the full voltage $V$ and the full current $I$ are on the switch at the same moment.` },
          { kind: 'calc', label: 'Reorder the factors', to: S`E_{on} = \frac{1}{2}\,\T{pm-2}{V\,I}\,\T{ton-1}{t_{on}}`, arrows: { 'ton-1': 'to the end' },
            why: S`Multiplication can be done in any order. Writing $V I$ first makes the turn-on and turn-off energies look alike.` },
          { kind: 'sub', label: S`$E_{sw} = E_{on} + E_{off}$`, from: S`E_{sw} = \T{Eon-1}{E_{on}} + \T{Eoff-1}{E_{off}}\qquad E_{on} = \T{Eon-2}{\frac{1}{2}V I\,t_{on}},\ E_{off} = \T{Eoff-2}{\frac{1}{2}V I\,t_{off}}`,
            to: S`E_{sw} = \T{Eon-2}{\frac{1}{2}V I\,t_{on}} + \T{Eoff-2}{\frac{1}{2}V I\,t_{off}}`, arrows: { 'Eon-2': 'E_on', 'Eoff-2': 'E_off' },
            why: S`One period has one turn-on and one turn-off. The turn-off triangle has the same height $V I$ and the base $t_{off}$.` },
          { kind: 'factor', label: S`Take out the common factor $\frac{1}{2}V I$`, from: S`E_{sw} = \T{c-1}{\frac{1}{2}V I}\,\T{ton-1}{t_{on}} + \T{c-2}{\frac{1}{2}V I}\,\T{toff-1}{t_{off}}`, to: S`E_{sw} = \T{c-1}{\frac{1}{2}V I}\,(\T{ton-1}{t_{on}} + \T{toff-1}{t_{off}})`,
            map: { 'c-2': ['c-1'] }, arrows: { 'c-2': 'common factor' },
            why: S`Both terms contain $\frac{1}{2}V I$. Multiplying the bracket back out gives the line before, so the two lines are equal.` },
          { kind: 'sub', label: S`Switching time $t_{sw} = t_{on} + t_{off}$`, from: S`E_{sw} = \frac{1}{2}V I\,\T{ts-1}{(t_{on} + t_{off})}\qquad t_{on} + t_{off} = \T{ts-2}{t_{sw}}`, to: S`E_{sw} = \frac{1}{2}V I\,\T{ts-2}{t_{sw}}`, arrows: { 'ts-2': 't_sw' },
            why: S`The total transition time per period is called the switching time $t_{sw}$.` },
          { kind: 'sub', label: S`$P_{sw} = E_{sw}\,f_s$`, from: S`P_{sw} = \T{E-1}{E_{sw}}\,f_s\qquad E_{sw} = \T{E-2}{\frac{1}{2}V I\,t_{sw}}`, to: S`P_{sw} = \T{E-2}{\frac{1}{2}V I\,t_{sw}}\,f_s`, arrows: { 'E-2': 'E_sw' },
            why: S`The switch goes through $f_s$ periods every second, each costing $E_{sw}$. Energy per second is power: the switching loss.` },
        ] },
        /* 3 */ { type: 'derive', title: 'With numbers: 400 V, 10 A, 100 ns and 200 ns, at 20 kHz', colors: SW,
          given: S`\T{V-0}{V} = 400\text{ V},\ \T{I-0}{I} = 10\text{ A},\ \T{ton-0}{t_{on}} = 100\text{ ns},\ \T{toff-0}{t_{off}} = 200\text{ ns},\ \T{f-0}{f_s} = 20\text{ kHz}`, steps: [
          { kind: 'sub', label: 'Put the values into the switching energy', from: S`E_{sw} = \frac{1}{2}\,\T{V-x}{V}\,\T{I-x}{I}\,(\T{ton-x}{t_{on}} + \T{toff-x}{t_{off}})\qquad V = \T{V-1}{400},\ I = \T{I-1}{10},\ t_{on} = \T{ton-1}{100\text{ ns}},\ t_{off} = \T{toff-1}{200\text{ ns}}`,
            to: S`E_{sw} = \frac{1}{2}\cdot\T{V-1}{400}\cdot\T{I-1}{10}\cdot(\T{ton-1}{100\text{ ns}} + \T{toff-1}{200\text{ ns}})`, arrows: { 'V-1': 'V', 'I-1': 'I', 'ton-1': 't_on', 'toff-1': 't_off' },
            why: S`Each number keeps the colour of the symbol it replaces. Volts times amps times seconds gives joules.` },
          { kind: 'calc', label: S`$100 + 200 = 300$ ns`, to: S`E_{sw} = \frac{1}{2}\cdot 400\cdot 10\cdot \T{n-1}{300\cdot 10^{-9}}\text{ J}`, why: S`One nanosecond is $10^{-9}$ s, so $300$ ns $= 300\cdot 10^{-9}$ s.` },
          { kind: 'calc', label: S`$\frac{1}{2}\cdot 400\cdot 10 = 2000$`, to: S`E_{sw} = \T{n-2}{2000}\cdot 300\cdot 10^{-9}\text{ J}`, why: S`$400\cdot 10 = 4000$ W is the peak power $V I$; half of it is $2000$ W.` },
          { kind: 'calc', label: S`$2000\cdot 300 = 600\,000$`, to: S`E_{sw} = 600\,000\cdot 10^{-9}\text{ J}`, why: 'Multiply the plain numbers first; the power of ten stays.' },
          { kind: 'calc', label: 'Tidy the power of ten', to: S`E_{sw} = 0.6\cdot 10^{-3}\text{ J} = 0.6\text{ mJ}`, why: S`$600\,000 = 0.6\cdot 10^{6}$, and $10^{6}\cdot 10^{-9} = 10^{-3}$. One millijoule is $10^{-3}$ J.` },
          { kind: 'sub', label: S`$P_{sw} = E_{sw}\,f_s$`, from: S`P_{sw} = \T{E-x}{E_{sw}}\,\T{f-x}{f_s}\qquad E_{sw} = \T{E-1}{0.6\cdot 10^{-3}\text{ J}},\ f_s = \T{f-1}{20\cdot 10^{3}\text{ Hz}}`,
            to: S`P_{sw} = \T{E-1}{0.6\cdot 10^{-3}}\cdot\T{f-1}{20\cdot 10^{3}}`, arrows: { 'E-1': 'E_sw', 'f-1': 'f_s' }, why: S`$20$ kHz $= 20\cdot 10^{3}$ periods per second.` },
          { kind: 'calc', label: S`$0.6\cdot 20 = 12$, $10^{-3}\cdot 10^{3} = 1$`, to: S`P_{sw} = 12\text{ W}`, why: 'Joules per second are watts.' },
          { kind: 'check', label: 'Put the answer back in', from: S`E_{sw} = \frac{\T{P-x}{P_{sw}}}{\T{f-x}{f_s}}\qquad P_{sw} = \T{P-1}{12},\ f_s = \T{f-2}{20\,000}`, to: S`E_{sw} = \frac{\T{P-1}{12}}{\T{f-2}{20\,000}} = 0.0006\text{ J} = 0.6\text{ mJ}\ \checkmark`, arrows: { 'P-1': '', 'f-2': '' },
            why: S`Dividing the loss by the frequency gives back the energy per period.` },
        ] },
        /* 4 */ { type: 'steps', title: 'Exercises 2(f) and 2(g) worked: why the MOSFET switches faster, and with less switching loss, than the BJT', steps: [
          { do: 'A conducting BJT holds minority carriers in its base.', why: 'The base current keeps injecting electrons into the P base of an NPN; there they are minority carriers and recombine slowly.' },
          { do: 'To turn it off, that stored charge must be removed first.', why: 'Like the reverse recovery of a PN diode: microseconds during which voltage and current overlap.' },
          { do: 'A conducting MOSFET has only majority carriers in its channel.', why: 'No recombination and no stored charge: turning it off only discharges the gate capacitance, in nanoseconds. That is why it switches faster (2f).' },
          { do: 'The MOSFET is switched by an electric field, not by injecting a current.', why: 'Its insulated gate (high input impedance) needs no base current, so the drive takes little energy.' },
          { do: S`Shorter transitions give smaller triangles: $P_{sw} = \frac{1}{2}V I\,t_{sw}\,f_s$ is smaller.`, why: S`With the same $V$, $I$ and $f_s$, the switching loss is proportional to $t_{sw}$. That is why the MOSFET has less switching loss (2g).` },
        ] },
        /* 5 */ { type: 'guided', title: 'Your turn: switching loss with new numbers', problem: S`A MOSFET switches $V = 600$ V and $I = 20$ A with $t_{on} = 50$ ns and $t_{off} = 150$ ns at $f_s = 50$ kHz. Find its switching loss.`, steps: [
          { prompt: S`Switching time $t_{sw} = t_{on} + t_{off}$, in ns.`, ask: { kind: 'numeric', answer: '200', tol: 1e-3, label: 't_sw (ns) =' }, hint: S`$50 + 150$.`, reveal: S`$t_{sw} = 200$ ns $= 200\cdot 10^{-9}$ s.` },
          { prompt: S`Half the peak power, $\frac{1}{2}V I$, in W.`, ask: { kind: 'numeric', answer: '6000', tol: 1e-3, label: '½VI (W) =' }, hint: S`$V I = 600\cdot 20 = 12\,000$ W.`, reveal: S`$\frac{1}{2}\cdot 12\,000 = 6000$ W.` },
          { prompt: S`Switching energy $E_{sw} = \frac{1}{2}V I\,t_{sw}$, in mJ.`, ask: { kind: 'numeric', answer: '1.2', tol: 1e-3, label: 'E_sw (mJ) =' }, hint: S`$6000\cdot 200\cdot 10^{-9}$ J, then multiply by 1000 for millijoules.`, reveal: S`$E_{sw} = 1\,200\,000\cdot 10^{-9} = 1.2\cdot 10^{-3}$ J $= 1.2$ mJ.` },
          { prompt: S`Switching loss $P_{sw} = E_{sw}\,f_s$, in W.`, ask: { kind: 'numeric', answer: '60', tol: 1e-3, label: 'P_sw (W) =' }, hint: S`$1.2\cdot 10^{-3}\cdot 50\cdot 10^{3}$.`, reveal: S`$P_{sw} = 1.2\cdot 50 = 60$ W.` },
          { prompt: 'Check by putting the answer back.', show: S`$E_{sw} = P_{sw}/f_s = 60/50\,000 = 0.0012$ J $= 1.2$ mJ ✓`, why: 'Loss divided by frequency is the energy per period.' },
        ], finale: S`One formula: $P_{sw} = \frac{1}{2}V I\,t_{sw}\,f_s = \frac{1}{2}\cdot 600\cdot 20\cdot 200\cdot 10^{-9}\cdot 50\,000 = 60$ W.` },
        /* 6 */ { type: 'quiz', question: S`A MOSFET loses $P_{sw} = 12$ W at 20 kHz. With the same voltage, current and switching times at 60 kHz, its switching loss is`, choices: ['36 W', '12 W', '4 W', '108 W'], answer: 0,
          explain: S`$P_{sw} = E_{sw}\,f_s$: the energy per period stays the same and there are three times as many periods per second.` },
      ],
      lecture: [
        { say: 'Why do converters get hot? An ideal switch never wastes power: when it is off, the current i is zero; when it is on, the voltage v is zero. The power p, equal to v times i, is zero either way.',
          show: { type: 'board', title: 'Ideal switch', tex: S`p = v\,i = 0`, html: 'off: i = 0 · on: v = 0' } },
        { say: 'A real switch needs time to change state. Here is one switching period: the voltage v across the switch, and the current i through it, dashed, both drawn as fractions of their full values V and I.', clear: true, show: 1 },
        { say: 'At turn-on, the current i rises first while the voltage v is still full; then the voltage falls. For a moment both are large, and the power p, equal to v times i, peaks: the shaded triangle is the energy lost. Turn-off makes a second triangle.',
          write: { html: 'shaded: energy lost at each transition' } },
        { say: 'Make the transitions slower, as in a BJT, and the triangles grow.', set: { ts: 300 } },
        { say: 'Make them fast, as in a MOSFET, and they shrink. The loss is set by how long the transitions take.', set: { ts: 40 } },
        { say: 'Let us turn the triangle into a formula. The turn-on energy E on is one half, times the base, the turn-on time t on, times the height, the peak power p max. The peak power p max is the full voltage V times the full current I.', clear: true, show: 2, step: 0,
          moves: { 'pm-2': 'The peak power p max is replaced by the voltage V times the current I.' } },
        { say: 'Reorder the factors, so the voltage V and the current I come first.', step: 1,
          moves: { 'ton-1': 'The turn-on time t on moves to the end.' } },
        { say: 'One period has one turn-on and one turn-off, so the switching energy E s w is the turn-on energy E on plus the turn-off energy E off. The turn-off triangle has the same height and the base t off.', step: 2,
          moves: { 'Eon-2': 'The turn-on energy E on is replaced by one half V I times t on.', 'Eoff-2': 'The turn-off energy E off is replaced by one half V I times t off.' } },
        { say: 'Both terms share the factor one half V I. Take it out in front of a bracket.', step: 3,
          moves: { 'c-2': 'The second copy of one half V I joins the first, in front of the bracket.' } },
        { say: 'Call the total transition time the switching time t s w: the turn-on time t on plus the turn-off time t off.', step: 4,
          moves: { 'ts-2': 'The bracket, t on plus t off, becomes the switching time t s w.' } },
        { say: 'The switch goes through f s periods every second, where f s is the switching frequency. Energy per second is power, so the switching loss P s w is equal to the switching energy E s w times the switching frequency f s.', step: 5,
          moves: { 'E-2': 'The switching energy E s w is replaced by one half V I times t s w.' } },
        { say: 'Now numbers: a voltage V of 400 volts, a current I of 10 amps, a turn-on time of 100 nanoseconds and a turn-off time of 200 nanoseconds, at a switching frequency of 20 kilohertz. Put them into the switching energy E s w.', clear: true, show: 3, step: 0,
          moves: { 'V-1': '400 volts replaces the voltage V.', 'I-1': '10 amps replaces the current I.', 'ton-1': '100 nanoseconds replaces the turn-on time t on.', 'toff-1': '200 nanoseconds replaces the turn-off time t off.' } },
        { say: 'Add the times: 100 plus 200 nanoseconds is 300 nanoseconds, and a nanosecond is 10 to the minus 9 seconds.', step: 1 },
        { say: 'One half times 400 times 10 is 2000.', step: 2 },
        { say: '2000 times 300 is 600 thousand.', step: 3 },
        { say: '600 thousand times 10 to the minus 9 is 0.6 times 10 to the minus 3: the switching energy E s w is 0.6 millijoules per period.', step: 4 },
        { say: 'The switching loss P s w is that switching energy E s w times the switching frequency f s.', step: 5,
          moves: { 'E-1': '0.6 millijoules replaces the switching energy E s w.', 'f-1': '20 kilohertz replaces the switching frequency f s.' } },
        { say: '0.6 times 20 is 12, and 10 to the minus 3 times 10 to the 3 is 1: the switching loss P s w is 12 watts.', step: 6 },
        { say: 'Check: the switching loss P s w divided by the switching frequency f s, 12 over 20 thousand, gives back the 0.6 millijoules of the switching energy E s w.', step: 7,
          moves: { 'P-1': '12 watts replaces the switching loss P s w.', 'f-2': '20 thousand replaces the switching frequency f s.' } },
        { say: 'A BJT in the same job takes microseconds: say a turn-on time of 1 microsecond and a turn-off time of 2. That is a switching time t s w of 3 microseconds, ten times longer, so ten times the loss: 120 watts.',
          write: S`\text{BJT: } t_{sw} = 3\ \mu\text{s} \;\Rightarrow\; P_{sw} = 120\text{ W}` },
        { say: 'Exercises 2 f and g, worked: why is the MOSFET so much faster? First, a conducting BJT holds minority carriers in its base.', clear: true, show: 4, step: 0 },
        { say: 'To turn it off, that stored charge must be removed first, which takes microseconds.', step: 1 },
        { say: 'A conducting MOSFET has only majority carriers in its channel. Nothing is stored; turning it off only discharges the gate capacitance, in nanoseconds. That is why it switches faster.', step: 2 },
        { say: 'It is switched by an electric field through an insulated gate, not by injecting a current, so the drive takes little energy.', step: 3 },
        { say: 'And shorter transitions mean smaller triangles: with the same voltage V, current I and switching frequency f s, the switching loss P s w is proportional to the switching time t s w. That is why the MOSFET has less switching loss.', step: 4 },
        { say: 'Your turn: the same recipe with new numbers.', clear: true, show: 5 },
        { say: 'Same steps: add the times, take half the peak power, multiply for the energy, then by the frequency for the loss.' },
        { say: 'Quick check on the frequency.', show: 6 },
        { say: 'Three times the frequency means three times as many triangles every second: 36 watts.' },
        { say: 'To sum up: the switching loss P s w is one half, times the voltage V, times the current I, times the switching time t s w, times the switching frequency f s.', clear: true,
          show: { type: 'board', title: 'Switching loss', tex: S`P_{sw} = \frac{1}{2}\,V I\,t_{sw}\,f_s` } },
      ],
    },
    // ───────────────────────────── Lesson 7 ─────────────────────────────
    {
      id: 'conduction-loss',
      title: 'Conduction loss: why the IGBT wins at high current',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>While a switch is on it still has a small voltage $v$ across it, so it burns $P_{on} = v\,I$. A MOSFET channel is a resistor: $v = R_{DS(on)}\,I$, so $P_{on} = R_{DS}\,I^2$. An IGBT has a nearly constant on-state voltage $V_{CE(on)}$, so $P_{on} = V_{CE}\,I$. Conducting only a fraction $D$ (the duty cycle) of each period, the average conduction loss is $P_{cond} = D\,P_{on}$. The two are equal at the crossover current $I_x = V_{CE}/R_{DS}$.</p>` },
        /* 1 */ PLOT_COND,
        /* 2 */ { type: 'derive', symbolic: true, title: 'Conduction loss of a MOSFET', colors: CD, steps: [
          { kind: 'sub', label: S`Ohm's law: $v = R_{DS}\,I$`, from: S`P_{on} = \T{v-1}{v}\cdot I\qquad v = \T{v-2}{R_{DS}\,I}`, to: S`P_{on} = \T{v-2}{R_{DS}\,I}\cdot I`, arrows: { 'v-2': 'v = R_DS I' },
            why: S`While the MOSFET is on, its channel is a resistor $R_{DS(on)}$: the voltage across it is that resistance times the current.` },
          { kind: 'calc', label: S`$I\cdot I = I^2$`, from: S`P_{on} = R_{DS}\,\T{I-1}{I}\cdot\T{I-2}{I}`, to: S`P_{on} = R_{DS}\,\T{I-1}{I^2}`, map: { 'I-2': ['I-1'] }, arrows: { 'I-2': '× I' },
            why: 'A number times itself is its square.' },
          { kind: 'sub', label: S`Average over the period: $P_{cond} = D\,P_{on}$`, from: S`P_{cond} = \T{D-1}{D}\,\T{P-1}{P_{on}}\qquad P_{on} = \T{P-2}{R_{DS}\,I^2}`, to: S`P_{cond} = \T{D-1}{D}\,\T{P-2}{R_{DS}\,I^2}`, arrows: { 'P-2': 'P_on' },
            why: S`The switch conducts only during its on-time, a fraction $D$ of each period, so the average conduction loss is $D$ times the on-state power.` },
        ] },
        /* 3 */ { type: 'derive', title: 'With numbers: 0.05 Ω at 60 A, D = 0.5', colors: CD, given: S`\T{R-0}{R_{DS}} = 0.05\ \Omega,\ \T{I-0}{I} = 60\text{ A},\ \T{D-0}{D} = 0.5`, steps: [
          { kind: 'sub', label: 'Put the values in', from: S`P_{cond} = \T{D-x}{D}\,\T{R-x}{R_{DS}}\,\T{I-x}{I^2}\qquad D = \T{D-1}{0.5},\ R_{DS} = \T{R-1}{0.05},\ I = \T{I-1}{60}`, to: S`P_{cond} = \T{D-1}{0.5}\cdot\T{R-1}{0.05}\cdot\T{I-1}{60^2}`,
            arrows: { 'D-1': 'D', 'R-1': 'R_DS', 'I-1': 'I, still squared' }, why: 'Ohms times amps squared gives watts.' },
          { kind: 'calc', label: S`$60^2 = 3600$`, to: S`P_{cond} = 0.5\cdot 0.05\cdot 3600`, why: S`$60\cdot 60 = 3600$.` },
          { kind: 'calc', label: S`$0.05\cdot 3600 = 180$`, to: S`P_{cond} = 0.5\cdot 180`, why: S`The on-state power: $P_{on} = 180$ W.` },
          { kind: 'calc', label: S`$0.5\cdot 180 = 90$`, to: S`P_{cond} = 90\text{ W}`, why: 'On half the time, so half the on-state power on average.' },
          { kind: 'check', label: 'Another way: through the voltage', from: S`P_{cond} = D\,v\,I,\qquad v = R_{DS}\,I = 0.05\cdot 60 = 3\text{ V}`, to: S`P_{cond} = 0.5\cdot 3\cdot 60 = 90\text{ W}\ \checkmark`,
            why: S`The on-state voltage is 3 V; $3\cdot 60 = 180$ W while on, half of it on average.` },
        ] },
        /* 4 */ { type: 'derive', symbolic: true, title: 'Conduction loss of an IGBT', colors: CD, steps: [
          { kind: 'sub', label: S`Fixed on-state voltage $v = V_{CE}$`, from: S`P_{on} = \T{v-1}{v}\cdot I\qquad v = \T{v-2}{V_{CE}}`, to: S`P_{on} = \T{v-2}{V_{CE}}\,I`, arrows: { 'v-2': 'v = V_CE' },
            why: S`The IGBT's on-state voltage $V_{CE(on)}$ comes mostly from the barrier of its p+ junction and barely changes with current.` },
          { kind: 'sub', label: S`Average over the period: $P_{cond} = D\,P_{on}$`, from: S`P_{cond} = \T{D-1}{D}\,\T{P-1}{P_{on}}\qquad P_{on} = \T{P-2}{V_{CE}\,I}`, to: S`P_{cond} = \T{D-1}{D}\,\T{P-2}{V_{CE}\,I}`, arrows: { 'P-2': 'P_on' },
            why: S`On a fraction $D$ of each period, as for the MOSFET.` },
        ] },
        /* 5 */ { type: 'derive', title: 'With numbers: 1.5 V at 60 A, D = 0.5', colors: CD, given: S`\T{V-0}{V_{CE}} = 1.5\text{ V},\ \T{I-0}{I} = 60\text{ A},\ \T{D-0}{D} = 0.5`, steps: [
          { kind: 'sub', label: 'Put the values in', from: S`P_{cond} = \T{D-x}{D}\,\T{V-x}{V_{CE}}\,\T{I-x}{I}\qquad D = \T{D-1}{0.5},\ V_{CE} = \T{V-1}{1.5},\ I = \T{I-1}{60}`, to: S`P_{cond} = \T{D-1}{0.5}\cdot\T{V-1}{1.5}\cdot\T{I-1}{60}`,
            arrows: { 'D-1': 'D', 'V-1': 'V_CE', 'I-1': 'I' }, why: 'Volts times amps gives watts.' },
          { kind: 'calc', label: S`$1.5\cdot 60 = 90$`, to: S`P_{cond} = 0.5\cdot 90`, why: S`The on-state power: $P_{on} = 90$ W.` },
          { kind: 'calc', label: S`$0.5\cdot 90 = 45$`, to: S`P_{cond} = 45\text{ W}`, why: 'Half of the MOSFET loss at the same current.' },
          { kind: 'check', label: 'Put the answer back in', from: S`V_{CE} = \frac{P_{cond}}{D\,I}`, to: S`V_{CE} = \frac{45}{0.5\cdot 60} = \frac{45}{30} = 1.5\text{ V}\ \checkmark`, why: 'The on-state voltage comes back.' },
        ] },
        /* 6 */ { type: 'derive', symbolic: true, title: 'Where the two losses are equal: the crossover current', colors: CD, steps: [
          { kind: 'both', label: S`Both sides $\div D$`, from: S`\T{D-1}{D}\,R_{DS}\,\T{I-1}{I^2} = \T{D-2}{D}\,V_{CE}\,\T{I-2}{I}`, to: S`R_{DS}\,\T{I-1}{I^2} = V_{CE}\,\T{I-2}{I}`,
            why: S`Set the MOSFET loss equal to the IGBT loss at the same duty cycle. $D$ is on both sides; dividing by it leaves $1$ on each.` },
          { kind: 'expand', label: S`Write $I^2$ as $I\cdot I$`, to: S`R_{DS}\,\T{I-1}{I}\cdot\T{I-3}{I} = V_{CE}\,\T{I-2}{I}`, map: { 'I-1': ['I-1', 'I-3'] },
            why: 'A square is the number times itself; writing both factors shows the I that the right side also has.' },
          { kind: 'both', label: S`Both sides $\div I$`, to: S`R_{DS}\,\T{I-1}{I} = V_{CE}`, why: S`$I$ is not zero at the crossover, so dividing by it is allowed; $\frac{I}{I} = 1$ on each side.` },
          { kind: 'both', label: S`Both sides $\div R_{DS}$`, from: S`\T{R-1}{R_{DS}}\,I = V_{CE}`, to: S`I = \frac{V_{CE}}{\T{R-1}{R_{DS}}}`, arrows: { 'R-1': '÷ R_DS' },
            why: S`Dividing both sides by $R_{DS}$ leaves $I$ alone on the left.` },
          { kind: 'result', label: 'Name it the crossover current', to: S`I_x = \frac{V_{CE}}{R_{DS}}`, why: 'Below this current the MOSFET loses less; above it the IGBT does.' },
        ] },
        /* 7 */ { type: 'derive', title: 'With numbers: 1.5 V and 0.05 Ω', colors: CD, given: S`\T{V-0}{V_{CE}} = 1.5\text{ V},\ \T{R-0}{R_{DS}} = 0.05\ \Omega`, steps: [
          { kind: 'sub', label: 'Put the values in', from: S`I_x = \frac{\T{V-x}{V_{CE}}}{\T{R-x}{R_{DS}}}\qquad V_{CE} = \T{V-1}{1.5},\ R_{DS} = \T{R-1}{0.05}`, to: S`I_x = \frac{\T{V-1}{1.5}}{\T{R-1}{0.05}}`, arrows: { 'V-1': 'V_CE', 'R-1': 'R_DS' }, why: 'Volts over ohms gives amps.' },
          { kind: 'calc', label: S`$1.5 \div 0.05 = 30$`, to: S`I_x = 30\text{ A}`, why: S`$0.05\cdot 30 = 1.5$.` },
          { kind: 'check', label: 'Both losses at 30 A', from: S`D\,R_{DS}\,I_x^2 = D\,V_{CE}\,I_x`, to: S`0.5\cdot 0.05\cdot 30^2 = 22.5\text{ W} = 0.5\cdot 1.5\cdot 30\ \checkmark`, why: S`$0.05\cdot 900 = 45$ and $1.5\cdot 30 = 45$; half of each is 22.5 W.` },
        ] },
        /* 8 */ { type: 'guided', title: 'Your turn: a MOSFET and an IGBT at 50 A', problem: S`A switch carries $I = 50$ A with duty cycle $D = 0.4$. MOSFET: $R_{DS(on)} = 0.08\ \Omega$. IGBT: $V_{CE(on)} = 2.0$ V. Compare their conduction losses.`, steps: [
          { prompt: S`MOSFET on-state power $P_{on} = R_{DS}\,I^2$, in W.`, ask: { kind: 'numeric', answer: '200', tol: 1e-3, label: 'P_on (W) =' }, hint: S`$I^2 = 50^2 = 2500$.`, reveal: S`$0.08\cdot 2500 = 200$ W.` },
          { prompt: S`MOSFET conduction loss $P_{cond} = D\,P_{on}$, in W.`, ask: { kind: 'numeric', answer: '80', tol: 1e-3, label: 'P_cond (W) =' }, hint: S`$0.4\cdot 200$.`, reveal: S`$P_{cond} = 80$ W.` },
          { prompt: S`IGBT conduction loss $P_{cond} = D\,V_{CE}\,I$, in W.`, ask: { kind: 'numeric', answer: '40', tol: 1e-3, label: 'P_cond (W) =' }, hint: S`$V_{CE}\,I = 2.0\cdot 50 = 100$ W while on.`, reveal: S`$0.4\cdot 100 = 40$ W.` },
          { prompt: S`Crossover current $I_x = V_{CE}/R_{DS}$, in A.`, ask: { kind: 'numeric', answer: '25', tol: 1e-3, label: 'I_x (A) =' }, hint: S`$2.0 \div 0.08$.`, reveal: S`$I_x = 25$ A.` },
          { prompt: 'Which has less conduction loss at 50 A?', ask: { kind: 'choice', choices: ['The IGBT', 'The MOSFET', 'They are equal'], answer: 0 }, hint: S`Is 50 A above or below the crossover current?`, reveal: S`50 A is above $I_x = 25$ A, so the IGBT: 40 W against 80 W.` },
        ], finale: S`Check at the crossover: $0.4\cdot 0.08\cdot 25^2 = 20$ W $= 0.4\cdot 2.0\cdot 25$ ✓.` },
        /* 9 */ { type: 'quiz', question: 'Doubling the current through a conducting MOSFET multiplies its conduction loss by', choices: ['4', '2', '1', '√2'], answer: 0,
          explain: S`$P_{cond} = D\,R_{DS}\,I^2$: twice the current gives $2^2 = 4$ times the loss. An IGBT's loss ($D\,V_{CE}\,I$) would only double.` },
      ],
      lecture: [
        { say: 'The second loss happens while the switch is fully on. It still has a small voltage v across it, and the current I flows through it, so it burns the on-state power P on, equal to v times I. That is conduction loss.',
          show: { type: 'board', title: 'Conduction loss', tex: S`P_{on} = v\,I`, html: 'on, but not quite zero volts' } },
        { say: 'Here is the on-state power of a MOSFET and of an IGBT against the current I. The MOSFET curve bends upward like a parabola; the IGBT line is straight. They cross.', clear: true, show: 1 },
        { say: 'Lower the MOSFET on-state resistance R D S, and its curve flattens: the crossover moves to a higher current.', set: { R: 0.025 } },
        { say: 'Raise the IGBT on-state voltage V C E, and its line gets steeper: the crossover moves up again. Where they cross decides which switch wins.', set: { Vce: 2 } },
        { say: 'First the MOSFET. While it is on, its channel is a resistor, the on-state resistance R D S. By Ohm’s law, the voltage v across it is equal to the on-state resistance R D S times the current I.', clear: true, show: 2, step: 0,
          moves: { 'v-2': 'The voltage v is replaced by the on-state resistance R D S times the current I.' } },
        { say: 'The current I times the current I is the current I squared.', step: 1,
          moves: { 'I-2': 'The second current I joins the first, as the square.' } },
        { say: 'The switch conducts only a fraction D of each period, the duty cycle D. So the conduction loss P cond is equal to the duty cycle D times the on-state power P on.', step: 2,
          moves: { 'P-2': 'The on-state power P on is replaced by R D S times I squared.' } },
        { say: 'With numbers: an on-state resistance R D S of 0.05 ohms, a current I of 60 amps and a duty cycle D of 0.5.', clear: true, show: 3, step: 0,
          moves: { 'D-1': '0.5 replaces the duty cycle D.', 'R-1': '0.05 ohms replaces the on-state resistance R D S.', 'I-1': '60 amps replaces the current I, still squared.' } },
        { say: '60 squared is 3600.', step: 1 },
        { say: '0.05 times 3600 is 180: the on-state power P on is 180 watts.', step: 2 },
        { say: 'Half of that: the conduction loss P cond is 90 watts.', step: 3 },
        { say: 'Check another way: the voltage v is 0.05 times 60, which is 3 volts; 3 volts times 60 amps is 180 watts, and half of that is 90 watts.', step: 4 },
        { say: 'Now the IGBT. Its on-state voltage barely changes with current: it is a fixed drop, the on-state voltage V C E. So the voltage v is replaced by the on-state voltage V C E.', clear: true, show: 4, step: 0,
          moves: { 'v-2': 'The voltage v is replaced by the fixed on-state voltage V C E.' } },
        { say: 'Average over the period: the conduction loss P cond is equal to the duty cycle D times the on-state power P on.', step: 1,
          moves: { 'P-2': 'The on-state power P on is replaced by V C E times I.' } },
        { say: 'With numbers: an on-state voltage V C E of 1.5 volts, the same current I of 60 amps and the same duty cycle D of 0.5.', clear: true, show: 5, step: 0,
          moves: { 'D-1': '0.5 replaces the duty cycle D.', 'V-1': '1.5 volts replaces the on-state voltage V C E.', 'I-1': '60 amps replaces the current I.' } },
        { say: '1.5 times 60 is 90: the on-state power P on is 90 watts.', step: 1 },
        { say: 'Half of 90: the conduction loss P cond of the IGBT is 45 watts, half that of the MOSFET.', step: 2 },
        { say: 'Check: 45 watts divided by 0.5 times 60 gives back the 1.5 volts of the on-state voltage V C E.', step: 3 },
        { say: 'Where are the two losses equal? Set the MOSFET loss equal to the IGBT loss, and divide both sides by the duty cycle D.', clear: true, show: 6, step: 0 },
        { say: 'Write the current I squared as the current I times the current I.', step: 1 },
        { say: 'Divide both sides by the current I.', step: 2 },
        { say: 'Divide both sides by the on-state resistance R D S.', step: 3,
          moves: { 'R-1': 'The on-state resistance R D S moves under the on-state voltage V C E.' } },
        { say: 'This current is the crossover current I x: the on-state voltage V C E divided by the on-state resistance R D S.', step: 4 },
        { say: 'With our numbers: 1.5 volts divided by 0.05 ohms.', clear: true, show: 7, step: 0,
          moves: { 'V-1': '1.5 volts replaces the on-state voltage V C E.', 'R-1': '0.05 ohms replaces the on-state resistance R D S.' } },
        { say: 'The crossover current I x is 30 amps. Below it the MOSFET wins; above it the IGBT wins.', step: 1 },
        { say: 'Check at 30 amps: both conduction losses come out at 22.5 watts.', step: 2 },
        { say: 'That is Exercise 2 h in numbers: at high current the MOSFET loss grows with the current squared, the IGBT loss only with the current.',
          write: { html: 'below I<sub>x</sub>: MOSFET wins · above I<sub>x</sub>: IGBT wins' } },
        { say: 'Your turn: a MOSFET and an IGBT at 50 amps.', clear: true, show: 8 },
        { say: '50 amps is above the 25 amp crossover, so the IGBT has half the loss.' },
        { say: 'Quick check on the square.', show: 9 },
        { say: 'Four times: the loss in a resistance goes with the current squared.' },
        { say: 'To sum up: the MOSFET conduction loss is D times R D S times I squared, the IGBT one D times V C E times I, and they cross at the crossover current I x, V C E divided by R D S.', clear: true,
          show: { type: 'board', title: 'Conduction loss', tex: S`D\,R_{DS}\,I^2 \quad\text{vs}\quad D\,V_{CE}\,I,\qquad I_x = \frac{V_{CE}}{R_{DS}}` } },
      ],
    },
    // ───────────────────────────── Lesson 8 ─────────────────────────────
    {
      id: 'wbg-trends',
      title: 'Picking a switch, wide band-gap devices and trends',
      blocks: [
        /* 0 */ { type: 'table', head: ['Parameter', 'BJT', 'MOSFET', 'IGBT'], rows: [
          ['Switching speed', 'Slow (µs)', 'Fast (ns)', 'Medium-fast'],
          ['On-state resistance', 'Low', 'Medium', 'Low'],
          ['Switching loss', 'High', 'Low', 'Low'],
          ['Breakdown voltage', 'High (&lt; 1 kV)', 'High (&lt; 1 kV)', 'Very high (&gt; 1 kV)'],
          ['Current rating', 'High (&lt; 500 A)', 'Low (&lt; 200 A)', 'Very high (&gt; 500 A)'],
          ['Unit cost', 'Low', 'Medium', 'High'],
        ] },
        /* 1 */ { type: 'text', html: S`<p>IGBT uses: high-power switch-mode supplies, high-power consumer and automotive electronics, EV charging, motor control, fast-switching high-power applications.</p>` },
        /* 2 */ { type: 'quiz', question: 'For a 1.2 kV, 600 A motor-drive switch, the table points to', choices: ['IGBT', 'MOSFET', 'BJT', 'Schottky diode'], answer: 0,
          explain: 'IGBT: breakdown &gt; 1 kV, current &gt; 500 A, low on-resistance.' },
        /* 3 */ { type: 'figure', svg: BANDGAP_SVG, caption: 'Band gaps to scale: wide band-gap materials need about three times the energy to free an electron.' },
        /* 4 */ { type: 'text', html: S`<ul>
<li><b>Wide band gap (WBG)</b>: 2–3 times the band gap of silicon. Materials: GaN, SiC. Benefits: higher temperature and voltage tolerance, higher efficiency, more compact.</li>
<li><b>SiC MOSFET</b>: the same MOS structure as a Si MOSFET on a SiC substrate; the drift layer is much thinner and more heavily doped → lower on-resistance.</li>
<li><b>GaN</b>: no doped regions. A heterojunction of AlGaN and GaN; because the band gaps differ, electrons gather at the interface as a <b>2DEG</b> (two-dimensional electron gas), a nanometre-thin channel with very high electron mobility. Usually GaN-on-Si or GaN-on-SiC.</li>
<li>Trend: SiC MOSFETs and GaN devices are replacing Si transistors; MOSFET and IGBT remain the most used so far. GaN + SiC market: USD 3.92 B (2025) → 14.91 B (2034 forecast), about 16 % a year; SiC holds about 86 %.</li>
</ul>` },
        /* 5 */ { type: 'figure', svg: SIC_SVG, caption: 'Silicon against silicon carbide MOSFET for the same voltage (not to scale).' },
        /* 6 */ { type: 'figure', svg: GAN_SVG, caption: 'Gallium nitride transistor: AlGaN on GaN, the 2DEG at the interface, on a Si or SiC substrate.' },
        /* 7 */ { type: 'figure', svg: TREND_SVG, caption: 'Where each material is heading (after the Navitas chart in the lecture; axes not to scale).' },
        /* 8 */ PLOT_MARKET,
        /* 9 */ { type: 'quiz', question: 'Conduction in a GaN device happens in', choices: ['A heavily doped p+ region', 'An inversion layer under SiO₂', 'A 2DEG at the AlGaN/GaN heterojunction', 'The depletion layer'], answer: 2,
          explain: 'GaN has no doped regions; the band-gap difference gathers electrons at the interface into a very high-mobility 2D electron gas.' },
        /* 10 */ { type: 'quiz', question: 'Why can a SiC MOSFET use a thinner, more heavily doped drift layer than a Si MOSFET for the same voltage?', choices: ['SiC withstands a much stronger field before breakdown', 'SiC has no doped regions', 'SiC conducts with holes only', 'SiC is a metal'], answer: 0,
          explain: 'The wide band gap raises the critical field about tenfold, so the same voltage fits under the field profile of a much thinner layer, which has a much lower resistance.' },
      ],
      lecture: [
        { say: 'You have met the three transistors. Which one do you pick for a converter? This table from the lecture compares them.', show: 0 },
        { say: 'Switching speed: the BJT is slow, microseconds; the MOSFET fast, nanoseconds; the IGBT in between. Switching loss is high only for the BJT.',
          write: { html: 'speed: BJT µs · MOSFET ns · IGBT medium-fast' } },
        { say: 'On-state resistance is low for the BJT and the IGBT, medium for the MOSFET: exactly the conduction-loss story of the last lesson.',
          write: { html: 'on-state resistance: BJT, IGBT low · MOSFET medium' } },
        { say: 'Ratings: the IGBT blocks above 1 kilovolt and carries above 500 amps; the MOSFET stays under about 200 amps. The IGBT costs the most.',
          write: { html: 'IGBT: above 1 kV and 500 A · MOSFET: under 200 A' } },
        { say: 'So IGBTs run high-power supplies, EV chargers and motor drives. Try it: a switch for 1.2 kilovolts and 600 amps.', clear: true, show: 2 },
        { say: 'The IGBT: the only one rated above 1 kilovolt and above 500 amps.' },
        { say: 'The newest switches are not silicon at all. The band gap is the energy an electron needs to break out of its bond and conduct: the gap between the valence band and the conduction band in this drawing.', clear: true, show: 3 },
        { say: 'Silicon has a band gap of about 1.1 electron volts. Silicon carbide and gallium nitride have about 3.3 and 3.4: about three times wider. These are the wide band-gap materials.',
          write: { html: 'wide band gap: SiC, GaN ≈ 3 × Si' } },
        { say: 'A wide gap means the material survives a higher temperature and a much stronger electric field before breakdown, about ten times stronger. The devices get more efficient and more compact.',
          write: { html: 'higher temperature and field · more efficient · compact' } },
        { say: 'Silicon carbide first. A silicon carbide MOSFET has the same MOS structure as a silicon one, on a silicon carbide substrate.', clear: true, show: 5 },
        { say: 'Because it withstands about ten times the field, its drift layer can be much thinner and more heavily doped for the same voltage, and its on-state resistance drops: the lecture figure quotes a 90 percent reduction.',
          write: { html: 'thinner, more doped drift layer → lower on-resistance' } },
        { say: 'Gallium nitride is different: it has no doped regions. A thin layer of aluminium gallium nitride sits on gallium nitride: a heterojunction.', clear: true, show: 6 },
        { say: 'Because the two band gaps differ, electrons from the aluminium gallium nitride gather at the interface, the line here. They form a two-dimensional electron gas, a channel only nanometres thick with a very high electron mobility.',
          write: { html: '2DEG: a nanometre-thin channel, very high mobility' } },
        { say: 'For cost and heat, gallium nitride is grown on a silicon or silicon carbide substrate.',
          write: { html: 'GaN-on-Si, GaN-on-SiC' } },
        { say: 'Where each one is heading: voltage rating along the bottom, application power up the side. Silicon keeps the low-voltage corner. Gallium nitride takes chargers, adapters and data-centre supplies, up to 650 volts.', clear: true, show: 7 },
        { say: 'Silicon carbide takes the high-voltage, high-power region: 800 volt EV drives, rail, solar and grid power, up to megawatts.',
          write: { html: 'Si: low voltage · GaN: up to 650 V · SiC: 1200 V and up' } },
        { say: 'And the market: about 3.92 billion dollars for gallium nitride and silicon carbide power devices in 2025, growing about 16 percent a year to a forecast 14.91 billion in 2034.', clear: true, show: 8 },
        { say: 'Silicon carbide holds most of it. Even so, MOSFETs and IGBTs are still the most used switches today.',
          write: { html: 'SiC: largest share · MOSFET, IGBT: still most used' } },
        { say: 'Your call: where does a gallium nitride device conduct?', clear: true, show: 9 },
        { say: 'In the two-dimensional electron gas at the heterojunction: no doping, no oxide inversion layer.' },
        { say: 'And why can silicon carbide use a thinner drift layer?', show: 10 },
        { say: 'It withstands a much stronger field, so the same voltage fits in a thinner layer.' },
        { say: 'To sum up: a MOSFET for fast, moderate power, an IGBT above a kilovolt and 500 amps, and silicon carbide and gallium nitride are taking over.', clear: true,
          show: { type: 'board', title: 'Picking a switch', html: 'fast, moderate power: MOSFET · above 1 kV, 500 A: IGBT · next: SiC, GaN' } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-pn-junction',
      title: 'Problem 1 — The PN junction at zero, forward and reverse bias (Exercise 2 a–c)',
      difficulty: 'core',
      examples: ['pn-junction'],
      statement: S`<p>A silicon PN diode. Answer each part with the depletion-layer picture in mind.</p>`,
      parts: [
        { label: '(a)', prompt: 'At zero bias, holes and free electrons cross the junction. Why?', kind: 'choice',
          choices: ['They diffuse from where they are crowded, and an electron that meets a hole recombines into a stable covalent bond', 'The anode voltage pushes them', 'The metal contacts attract them', 'The electric field of the depletion layer pulls them across'], answer: 0,
          hints: ['Right after P and N touch, what is crowded on each side?', 'Diffusion: from crowded to few. What happens when an electron meets a hole?'],
          solution: 'Diffusion, and recombination: a filled covalent bond is a lower-energy state, the energy leaves as heat.' },
        { label: '(b)', prompt: 'Why does the depletion layer hold no free carriers?', kind: 'choice',
          choices: ['The field of the fixed ions sweeps any free carrier out: electrons back to N, holes back to P', 'Free carriers are too heavy to enter it', 'It is made of oxide', 'The ions absorb carriers for ever'], answer: 0,
          hints: ['What do the recombined carriers leave behind?', 'Fixed ions set up a field. Which way does it push electrons, and which way holes?'],
          solution: 'The uncovered ions create a field pointing from N to P; it pushes electrons back to N and holes back to P, so the layer stays empty.' },
        { label: '(c)', prompt: S`The diode is forward biased with $+1.0$ V on the anode. The depletion layer`, kind: 'choice',
          choices: ['shrinks close to zero: holes are injected into P and electrons into N, and current flows from A to K', 'widens and blocks', 'stays as at zero bias', 'turns into an inversion layer'], answer: 0,
          hints: ['1.0 V is above the 0.7 V knee voltage.', 'The source pushes holes into the P side and electrons into the N side.'],
          solution: 'It collapses: injected carriers refill it and current flows; recombination at the junction turns the barrier energy into heat.' },
        { label: '(d)', prompt: S`Now $-400$ V is applied to the anode (reverse bias). About how large is the voltage across the depletion layer?`, kind: 'choice',
          choices: ['About 400 V', 'About 0.7 V', 'About 200 V', 'Zero'], answer: 0,
          hints: ['The diode blocks: almost no current, so no voltage drops anywhere else in it.', S`$0.7\text{ V} + V_R$.`],
          solution: S`$0.7 + 400 \approx 400$ V: the whole reverse voltage sits across the depletion layer, a strong counter field.` },
        { label: '(e)', prompt: S`What prevents holes and electrons from crossing the depletion layer at $-400$ V?`, kind: 'choice',
          choices: ['The strong counter field, and the layer has no mobile carriers to carry a current', 'The knee voltage', 'The anode metal', 'The leakage current'], answer: 0,
          hints: ['Which way does the field push each carrier?', 'And what is inside the layer that could carry a current?'],
          solution: 'The counter field pushes holes back to P and electrons back to N, and the layer holds no mobile carriers: only a tiny minority-carrier leakage flows.' },
        { label: '(f)', kind: 'writeup', prompt: 'In a few sentences, with a sketch, describe how the depletion layer forms at zero bias and why it holds no free carriers.',
          solution: S`<p>Right after P and N touch, holes diffuse from P into N and free electrons from N into P; where they meet they recombine into covalent bonds (a lower-energy state, the energy leaves as heat). Near the junction the carriers are used up, and fixed ions remain: negative acceptor ions on the P side, positive donor ions on the N side. These charges create an electric field pointing from N to P, which pushes electrons back to N and holes back to P. Diffusion stops when the field balances it (thermal equilibrium): the potential barrier, about 0.7 V in silicon. Any carrier that enters the layer is swept out by the field, so the depletion layer holds no free carriers.</p><p>Sketch: P block left, N block right, minus signs on the P side and plus signs on the N side of the junction, the arrow E from N to P.</p>` },
      ],
    },
    {
      id: 'a2-diodes',
      title: 'Problem 2 — Schottky speed and the drift layer (Exercise 2 d–e)',
      difficulty: 'core',
      examples: ['schottky-pin'],
      statement: S`<p>Diodes for two very different jobs.</p>`,
      parts: [
        { label: '(a)', prompt: 'Why does a Schottky diode generally switch faster than a PN diode?', kind: 'choice',
          choices: ['Only majority carriers flow, so no minority charge is stored and its reverse recovery is very short', 'Its metal conducts heat better', 'Its depletion layer is wider', 'It has a higher breakdown voltage'], answer: 0,
          hints: ['What slows a PN diode down at every turn-off?', 'Stored minority charge. Does a metal–N junction inject minority carriers?'],
          solution: 'Metal on N-type: only electrons carry current, nothing is stored, so there is almost no reverse recovery.' },
        { label: '(b)', prompt: 'The output rectifier of a 3.3 V supply switching at 1 MHz should be a', kind: 'choice',
          choices: ['Schottky diode', 'PIN diode', 'slow PN rectifier diode', 'any diode; speed is irrelevant'], answer: 0,
          hints: ['1 MHz: a million turn-offs a second.', 'Low voltage and high speed: which diode trades blocking for speed?'],
          solution: 'Schottky: fast, the lowest forward drop, and 3.3 V is easy to block.' },
        { label: '(c)', prompt: 'Why do many power devices have a thick, lightly doped n− drift layer between heavily doped p+ and n+ layers?', kind: 'choice',
          choices: ['It spreads the depletion layer and its field over a long distance, so a high reverse voltage is blocked before the peak field causes avalanche', 'It lowers the forward voltage drop', 'It makes the device switch faster', 'It stores charge for the next turn-on'], answer: 0,
          hints: ['The reverse voltage is the area under the field profile.', 'Breakdown comes when the peak field is too high. How does light doping change the shape of the field?'],
          solution: 'Light doping: a nearly flat, low field; thickness: room for it. A large area under a low field means a high blocking voltage.' },
        { label: '(d)', prompt: 'What does that drift layer cost when the device conducts?', kind: 'choice',
          choices: ['A higher on-state resistance and forward drop', 'A lower breakdown voltage', 'Higher leakage', 'Nothing'], answer: 0,
          hints: ['Lightly doped silicon has few carriers of its own.', 'Compare the PIN row of the performance table.'],
          solution: 'Higher on-state resistance and forward drop, as in the PIN diode.' },
        { label: '(e)', kind: 'writeup', prompt: 'Explain, with a sketch of the field profile, why a thick, lightly doped drift layer raises the blocking voltage.',
          solution: S`<p>Under reverse bias the voltage across the depletion layer is the area under its field profile, and avalanche breakdown starts when the peak field reaches the critical field (carriers then knock electrons out of covalent bonds). In heavily doped silicon many ions per micrometre build the field steeply over a thin layer, so the peak reaches the critical field at a low voltage. In a lightly doped drift layer the depletion layer spreads deep and the field is nearly flat; a thick layer gives it room. The same voltage then sits under a long, low field, and a much higher voltage is needed before the peak reaches the critical value. The heavily doped p+ and n+ layers have only thin depletion zones. The price is resistance when conducting.</p><p>Sketch: field against depth, a tall narrow triangle (heavy doping) crossing the breakdown line, and a long low trapezoid (drift layer) of the same area staying under it.</p>` },
      ],
    },
    {
      id: 'a3-transistors',
      title: 'Problem 3 — MOSFET, BJT and IGBT (Exercise 2 f–h)',
      difficulty: 'core',
      examples: ['mosfet-igbt', 'switching-loss', 'conduction-loss'],
      statement: S`<p>Compare the three transistors by what goes on inside them.</p>`,
      parts: [
        { label: '(a)', prompt: 'Why does the MOSFET switch faster than the BJT?', kind: 'choice',
          choices: ['Only majority carriers flow in its channel, so no stored minority charge must be removed or recombine', 'Its gate current is larger', 'It has a thinner base', 'It latches on'], answer: 0,
          hints: ['What does a conducting BJT hold in its base?', 'Minority carriers. Does the MOSFET channel hold any?'],
          solution: 'The MOSFET channel is n-type all the way: no recombination, no stored charge, no long recovery.' },
        { label: '(b)', prompt: 'Why does the MOSFET have less switching loss than the BJT?', kind: 'choice',
          choices: [S`It is switched by an electric field (no base current) and has almost no recovery time, so its transitions, and the $v\,i$ triangles, are short`, 'Its on-state resistance is lower', 'It has a forward drop of 0.7 V', 'It blocks a higher voltage'], answer: 0,
          hints: [S`$P_{sw} = \frac12 V I\,t_{sw}\,f_s$: which factor differs between the two?`, S`$t_{sw}$. What makes the BJT transition long?`],
          solution: S`No current injection into a body and no stored charge: nanosecond transitions, so a small $t_{sw}$ and a small $P_{sw}$.` },
        { label: '(c)', prompt: 'Why does the IGBT have less conduction loss than the MOSFET at high current?', kind: 'choice',
          choices: ['Besides the MOS channel it has a bipolar path: holes injected from p+ flood the drift layer and give a much lower on-state resistance, which dominates the loss at high current', 'It has no forward voltage drop', 'Its gate oxide is thicker', 'It switches faster'], answer: 0,
          hints: [S`MOSFET: $R_{DS}\,I^2$. IGBT: $V_{CE}\,I$. Which grows faster with $I$?`, 'Where does the IGBT get its low resistance from?'],
          solution: 'Hole injection from the p+ collector makes the drift layer a good conductor; the IGBT pays a barrier drop, but at high current the resistive loss of the MOSFET is larger.' },
        { label: '(d)', kind: 'writeup', prompt: 'Explain (a), (b) and (c) in your own words, naming the carriers involved in each device.',
          solution: S`<p>(a) A conducting BJT is kept on by a base current that injects minority carriers into its base; before it can turn off, this stored charge must be removed or recombine, which takes microseconds. A MOSFET conducts through an inversion channel of n-type silicon: only majority carriers (electrons), no recombination and no stored charge, so it turns off as fast as its gate capacitance can be discharged, in nanoseconds.</p><p>(b) The MOSFET is switched by an electric field across an insulated gate, not by injecting a current into the body, and it has almost no recovery time. Its transitions are short, so the overlap of voltage and current, $P_{sw} = \frac12 V I\,t_{sw}\,f_s$, is small.</p><p>(c) A conducting MOSFET is a resistor, so its loss grows like $R_{DS}\,I^2$. The IGBT has the same channel, but the electron current makes its p+ layer inject holes into the drift layer, a bipolar path with a much lower resistance. It pays a forward drop from the p+ barrier, so its loss grows like $V_{CE}\,I$. At high current the resistive term dominates, so the IGBT loses less.</p>` },
      ],
    },
    {
      id: 'a4-losses',
      title: 'Problem 4 — Losses of a MOSFET and an IGBT at 100 A',
      difficulty: 'challenge',
      examples: ['switching-loss', 'conduction-loss'],
      statement: S`<p>A converter switch blocks $V = 400$ V, carries $I = 100$ A while on, has duty cycle $D = 0.5$ and switches at $f_s = 5$ kHz. Two candidates:</p><ul><li>MOSFET: $t_{on} = 40$ ns, $t_{off} = 60$ ns, $R_{DS(on)} = 0.03\ \Omega$.</li><li>IGBT: $t_{on} = 150$ ns, $t_{off} = 250$ ns, $V_{CE(on)} = 1.5$ V.</li></ul>`,
      parts: [
        { label: '(a)', prompt: S`MOSFET switching energy per period $E_{sw}$, in mJ.`, kind: 'numeric', answer: '2', tol: 1e-3,
          hints: [S`$E_{sw} = \frac12 V I\,t_{sw}$ with $t_{sw} = t_{on} + t_{off}$.`, S`$t_{sw} = 100$ ns and $\frac12 V I = 20\,000$ W.`, S`$20\,000\cdot 100\cdot 10^{-9}$ J.`],
          walkthrough: [
            { type: 'text', html: S`<p>We add the transition times and take the area of the two power triangles.</p>` },
            { type: 'derive', colors: SW, steps: [
              { kind: 'sub', label: 'Put the values in', from: S`E_{sw} = \frac{1}{2}\,\T{V-x}{V}\,\T{I-x}{I}\,(\T{ton-x}{t_{on}} + \T{toff-x}{t_{off}})\qquad V = \T{V-1}{400},\ I = \T{I-1}{100},\ t_{on} = \T{ton-1}{40\text{ ns}},\ t_{off} = \T{toff-1}{60\text{ ns}}`,
                to: S`E_{sw} = \frac{1}{2}\cdot\T{V-1}{400}\cdot\T{I-1}{100}\cdot(\T{ton-1}{40\text{ ns}} + \T{toff-1}{60\text{ ns}})`, arrows: { 'V-1': '', 'I-1': '', 'ton-1': '', 'toff-1': '' }, why: 'The switching energy per period.' },
              { kind: 'calc', label: S`$40 + 60 = 100$ ns`, to: S`E_{sw} = \frac{1}{2}\cdot 400\cdot 100\cdot 100\cdot 10^{-9}\text{ J}`, why: S`$100$ ns $= 100\cdot 10^{-9}$ s.` },
              { kind: 'calc', label: S`$\frac{1}{2}\cdot 400\cdot 100 = 20\,000$`, to: S`E_{sw} = 20\,000\cdot 100\cdot 10^{-9}\text{ J}`, why: 'Half the peak power.' },
              { kind: 'result', label: S`$2\cdot 10^{6}\cdot 10^{-9} = 2\cdot 10^{-3}$`, to: S`E_{sw} = 0.002\text{ J} = 2\text{ mJ}`, why: S`$20\,000\cdot 100 = 2\,000\,000$.` },
            ] },
          ] },
        { label: '(b)', prompt: S`MOSFET switching loss $P_{sw}$, in W.`, kind: 'numeric', answer: '10', tol: 1e-3,
          hints: [S`$P_{sw} = E_{sw}\,f_s$.`, S`$2\cdot 10^{-3}\cdot 5\cdot 10^{3}$.`],
          walkthrough: [{ do: S`$P_{sw} = E_{sw}\,f_s$`, why: 'One switching energy per period, f_s periods per second.' }, { do: S`$P_{sw} = 2\cdot 10^{-3}\text{ J}\cdot 5\cdot 10^{3}\text{ Hz}$`, why: 'Substitute.' }, { do: S`$P_{sw} = 10$ W`, why: S`$2\cdot 5 = 10$ and $10^{-3}\cdot 10^{3} = 1$.` }] },
        { label: '(c)', prompt: S`MOSFET conduction loss $P_{cond}$, in W.`, kind: 'numeric', answer: '150', tol: 1e-3,
          hints: [S`$P_{cond} = D\,R_{DS}\,I^2$.`, S`$I^2 = 10\,000$.`, S`$0.5\cdot 0.03\cdot 10\,000$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We use the MOSFET conduction-loss formula.</p>` },
            { type: 'derive', colors: CD, steps: [
              { kind: 'sub', label: 'Put the values in', from: S`P_{cond} = \T{D-x}{D}\,\T{R-x}{R_{DS}}\,\T{I-x}{I^2}\qquad D = \T{D-1}{0.5},\ R_{DS} = \T{R-1}{0.03},\ I = \T{I-1}{100}`, to: S`P_{cond} = \T{D-1}{0.5}\cdot\T{R-1}{0.03}\cdot\T{I-1}{100^2}`, arrows: { 'D-1': '', 'R-1': '', 'I-1': '' }, why: 'Duty cycle times on-state power.' },
              { kind: 'calc', label: S`$100^2 = 10\,000$`, to: S`P_{cond} = 0.5\cdot 0.03\cdot 10\,000`, why: S`$100\cdot 100$.` },
              { kind: 'calc', label: S`$0.03\cdot 10\,000 = 300$`, to: S`P_{cond} = 0.5\cdot 300`, why: 'On-state power 300 W.' },
              { kind: 'result', label: S`$0.5\cdot 300 = 150$`, to: S`P_{cond} = 150\text{ W}`, why: 'On half the time.' },
            ] },
          ] },
        { label: '(d)', prompt: S`IGBT switching loss $P_{sw}$, in W.`, kind: 'numeric', answer: '40', tol: 1e-3,
          hints: [S`Same recipe: $t_{sw} = 150 + 250 = 400$ ns.`, S`$E_{sw} = 20\,000\cdot 400\cdot 10^{-9} = 8$ mJ.`, S`$8\cdot 10^{-3}\cdot 5000$.`],
          walkthrough: [{ do: S`$t_{sw} = 150 + 250 = 400$ ns`, why: 'Add the transition times.' }, { do: S`$E_{sw} = \frac12\cdot 400\cdot 100\cdot 400\cdot 10^{-9} = 20\,000\cdot 400\cdot 10^{-9} = 8\cdot 10^{-3}$ J`, why: 'Half the peak power times the switching time.' }, { do: S`$P_{sw} = 8\cdot 10^{-3}\cdot 5\cdot 10^{3} = 40$ W`, why: 'Times the switching frequency.' }] },
        { label: '(e)', prompt: S`IGBT conduction loss $P_{cond}$, in W.`, kind: 'numeric', answer: '75', tol: 1e-3,
          hints: [S`$P_{cond} = D\,V_{CE}\,I$.`, S`$0.5\cdot 1.5\cdot 100$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We use the IGBT conduction-loss formula.</p>` },
            { type: 'derive', colors: CD, steps: [
              { kind: 'sub', label: 'Put the values in', from: S`P_{cond} = \T{D-x}{D}\,\T{V-x}{V_{CE}}\,\T{I-x}{I}\qquad D = \T{D-1}{0.5},\ V_{CE} = \T{V-1}{1.5},\ I = \T{I-1}{100}`, to: S`P_{cond} = \T{D-1}{0.5}\cdot\T{V-1}{1.5}\cdot\T{I-1}{100}`, arrows: { 'D-1': '', 'V-1': '', 'I-1': '' }, why: 'Duty cycle times on-state power.' },
              { kind: 'calc', label: S`$1.5\cdot 100 = 150$`, to: S`P_{cond} = 0.5\cdot 150`, why: 'On-state power 150 W.' },
              { kind: 'result', label: S`$0.5\cdot 150 = 75$`, to: S`P_{cond} = 75\text{ W}`, why: 'On half the time.' },
            ] },
          ] },
        { label: '(f)', prompt: S`Crossover current $I_x$ of the two conduction losses, in A.`, kind: 'numeric', answer: '50', tol: 1e-3,
          hints: [S`$I_x = V_{CE}/R_{DS}$.`, S`$1.5 \div 0.03$.`],
          walkthrough: [{ do: S`$I_x = \dfrac{V_{CE}}{R_{DS}}$`, why: 'Where D R_DS I² = D V_CE I.' }, { do: S`$I_x = \dfrac{1.5}{0.03}$`, why: 'Substitute.' }, { do: S`$I_x = 50$ A`, why: S`At 100 A we are above it: the IGBT has the lower conduction loss (75 W against 150 W).` }] },
        { label: '(g)', prompt: 'Which switch has the lower total loss (switching plus conduction) in this converter?', kind: 'choice',
          choices: ['The IGBT', 'The MOSFET', 'They are equal'], answer: 0,
          hints: ['Add (b) and (c) for the MOSFET, (d) and (e) for the IGBT.', 'MOSFET: 10 + 150. IGBT: 40 + 75.'],
          solution: 'MOSFET 160 W, IGBT 115 W: at high current and a low switching frequency the IGBT wins, despite its slower switching.' },
      ],
    },
  ],
};
