// Power Electronics (EE.PEE.210) — Putting it together: a backup power system (Exercise 6, question 2 (a)–(c)).
// Numbers computed in the scratchpad (pe-system/pe-system.py).

const S = String.raw;

// ── Schematic helpers (.pefig classes) ──
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
// a converter: square cut by a diagonal; a = input corner (top left), b = output corner (bottom right)
const conv = (x, y, a, b, s = 44) => `<rect class="sch" x="${x}" y="${y}" width="${s}" height="${s}"/><path class="sch" d="M${x} ${y + s}L${x + s} ${y}"/>${txt(x + 5, y + 17, a)}${txt(x + s - 16, y + s - 6, b)}`;
const pv = (x, y) => `<path class="sch" d="M${x} ${y + 30}L${x + 14} ${y}H${x + 64}L${x + 50} ${y + 30}Z M${x + 4.7} ${y + 20}H${x + 54.7} M${x + 9.3} ${y + 10}H${x + 59.3} M${x + 16.7} ${y + 30}L${x + 30.7} ${y} M${x + 33.3} ${y + 30}L${x + 47.3} ${y} M${x + 14} ${y + 30}V${y + 42} M${x + 40} ${y + 30}V${y + 42} M${x + 8} ${y + 42}H${x + 46}"/>`;
const batt = (cx, cy) => `<ellipse class="sch" cx="${cx}" cy="${cy - 14}" rx="18" ry="5"/><path class="sch" d="M${cx - 18} ${cy - 14}V${cy + 14}A18 5 0 0 0 ${cx + 18} ${cy + 14}V${cy - 14}M${cx - 18} ${cy}A18 5 0 0 0 ${cx + 18} ${cy}"/>`;
const lamp = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="11"/><path class="sch" d="M${cx - 7.8} ${cy - 7.8}l15.6 15.6M${cx + 7.8} ${cy - 7.8}l-15.6 15.6"/>`;
const bus = (d) => `<path class="sch" style="stroke-width:5" d="${d}"/>`;
const pylon = (x, y) => `<path class="sch" d="M${x - 13} ${y + 44}L${x} ${y}L${x + 13} ${y + 44}M${x - 16} ${y + 12}H${x + 16}M${x - 12} ${y + 22}H${x + 12}M${x - 8} ${y + 28}L${x + 9} ${y + 40}M${x + 8} ${y + 28}L${x - 9} ${y + 40}"/>`;
const xfmr = (x, y) => `<circle class="sch" cx="${x}" cy="${y}" r="10"/><circle class="sch" cx="${x}" cy="${y + 15}" r="10"/>`;
const sw = (x, y) => `<circle class="sch" cx="${x}" cy="${y}" r="3"/><circle class="sch" cx="${x}" cy="${y + 26}" r="3"/><path class="sch" d="M${x} ${y + 23}L${x - 13} ${y + 6}"/>`;
const turbine = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="15"/>${txt(cx - 5, cy + 5, 'G')}<path class="sch" d="M${cx} ${cy - 15}V${cy - 30}M${cx} ${cy - 30}l-14 -10M${cx} ${cy - 30}l14 -10M${cx} ${cy - 30}v16"/>`;
const arrowR = (x, y, len, cls = 'sa') => `<path class="${cls}" style="stroke-width:2;fill:none" d="M${x} ${y}h${len - 8}"/><polygon class="${cls.replace('s', 'f')}" points="${x + len - 9},${y - 5} ${x + len},${y} ${x + len - 9},${y + 5}"/>`;

// The backup system (Exercise 6, Fig. 2), drawn in groups so the lecture can draw it piece by piece.
// groups: pv, wind, batt, inv, grid; vb crops the view to the pieces shown.
function sysSvg(groups, vb, aria) {
  const g = new Set(groups);
  let s = '';
  if (g.has('pv')) s += `${pv(14, 64)}<path class="sch" d="M78 79H110M154 85H198"/>${conv(110, 63, '=', '=')}${txt(30, 130, 'PV')}${txt(112, 56, 'boost')}`;
  if (g.has('wind')) s += `${turbine(50, 86)}<path class="sch" d="M65 86H110M154 85H198"/>${conv(110, 63, '~', '=')}${txt(28, 130, 'wind')}${txt(104, 56, 'rectifier')}`;
  if (g.has('pv') || g.has('wind') || g.has('batt') || g.has('battc') || g.has('inv')) s += `${bus(`M200 ${g.has('battc') ? 30 : 52}V120`)}${txt(170, 140, 'DC link')}`;
  if (g.has('batt')) s += `${batt(236, 30)}<path class="sch" d="M236 49V66H202"/>${txt(260, 26, 'battery')}`;
  if (g.has('battc')) s += `<path class="sch" d="M202 40H226M262 40H282"/>${conv(226, 24, '=', '=', 36)}${batt(300, 40)}${txt(324, 36, 'battery')}`;
  if (g.has('inv')) s += `<path class="sch" d="M202 95H250M272 117V178"/>${conv(250, 73, '=', '~')}${txt(302, 92, 'inverter')}${bus('M40 180H520')}${txt(330, 172, '230 V, 50 Hz')}
    <path class="sch" d="M80 180V219M170 180V219M260 180V219M350 180V219"/>${lamp(80, 230)}${lamp(170, 230)}${lamp(260, 230)}${lamp(350, 230)}${txt(196, 268, 'loads')}`;
  if (g.has('grid')) s += `${g.has('inv') ? '' : `${bus('M380 180H520')}${txt(392, 172, '230 V, 50 Hz')}`}<path class="sch" d="M470 180V153M470 127V105M470 75V58H508"/>${sw(470, 127)}${xfmr(470, 80)}${pylon(520, 14)}${txt(486, 146, 'switch')}${txt(488, 96, 'transformer')}${txt(540, 40, 'grid')}`;
  return `<svg viewBox="${vb}" role="img" aria-label="${aria}">${s}</svg>`;
}
const SYS_ARIA = 'Backup power system: PV panels feed a boost DC-DC converter onto the DC link; the battery sits on the DC link; an inverter (DC to AC) feeds the 230 V, 50 Hz AC bus with the loads; the AC bus connects to the grid through a switch and a transformer.';
const SYS_SVG = sysSvg(['pv', 'batt', 'inv', 'grid'], '0 0 600 280', SYS_ARIA);
const WIND_SVG = sysSvg(['wind', 'battc', 'inv', 'grid'], '0 0 600 280', 'Farm backup system: a wind generator G feeds a rectifier (AC to DC) onto the DC link; the battery connects to the DC link through a bidirectional DC-DC converter; an inverter feeds the 230 V, 50 Hz AC bus with the loads; a switch and a transformer connect the bus to the grid.');
const PIECE_PV = sysSvg(['pv'], '0 40 600 110', 'Piece 1: PV panels, a boost DC-DC converter, and the DC link bus bar.');
const PIECE_BATT = sysSvg(['batt'], '0 0 600 150', 'Piece 2: the battery connected straight to the DC link bus bar.');
const PIECE_INV = sysSvg(['inv'], '0 50 600 230', 'Piece 3: the DC link feeds an inverter (DC to AC) onto the 230 V, 50 Hz AC bus, with the loads hanging from it.');
const PIECE_GRID = sysSvg(['grid'], '0 0 600 200', 'Piece 4: the AC bus connects through a switch and a transformer to the grid.');
const BIDIR_SVG = `<svg viewBox="0 0 460 120" role="img" aria-label="Battery through a bidirectional DC-DC converter to the DC link: discharging, it boosts (power flows to the link); charging, it bucks (power flows back to the battery).">
  ${batt(50, 60)}<path class="sch" d="M68 60H190M234 60H330"/>${conv(190, 38, '=', '=')}${bus('M332 25V95')}
  ${txt(28, 104, 'battery')}${txt(166, 30, 'bidirectional')}${txt(304, 114, 'DC link')}
  ${arrowR(90, 40, 80, 'sa')}${txt(84, 30, 'boost', 'ca')}
  <path class="sb" style="stroke-width:2;fill:none" d="M170 84H98"/><polygon class="fb" points="99,79 90,84 99,89"/>${txt(96, 104, 'buck', 'cb')}
</svg>`;
const SYMBOLS_SVG = `<svg viewBox="0 0 470 120" role="img" aria-label="Converter symbols: a square cut by a diagonal, input in the top-left corner and output in the bottom-right; a straight line means DC, a wave means AC. Rectifier: AC to DC. DC-DC converter: DC to DC. Inverter: DC to AC.">
  ${conv(40, 20, '~', '=', 56)}${conv(206, 20, '=', '=', 56)}${conv(372, 20, '=', '~', 56)}
  ${txt(30, 104, 'rectifier')}${txt(206, 104, 'DC-DC')}${txt(364, 104, 'inverter')}
</svg>`;
const CHAIN_SVG = `<svg viewBox="0 0 560 120" role="img" aria-label="Efficiency chain: the PV power P_pv enters the boost converter with efficiency eta_b; the DC-link power P_dc enters the inverter with efficiency eta_inv; the AC power P_ac reaches the loads.">
  ${pv(10, 34)}${arrowR(80, 52, 70)}${conv(156, 30, '=', '=')}${arrowR(206, 52, 80)}${conv(292, 30, '=', '~')}${arrowR(342, 52, 80)}${lamp(448, 52)}
  ${txt(96, 40, 'P_pv', 'ca')}${txt(226, 40, 'P_dc', 'ca')}${txt(362, 40, 'P_ac', 'ca')}
  ${txt(166, 98, 'η_b')}${txt(298, 98, 'η_inv')}${txt(434, 86, 'loads')}
</svg>`;

// A daily profile chart: blocks [[P, t0, t1], …] in kW and hours, drawn as a step line.
// opts: ymax, yticks (kW levels to label), xticks (hours to label), pv: [t0, t1] draws a P_gen pulse instead.
function profileSvg(blocks, { ymax, yticks, xticks, aria, ylabel = 'P (kW)', pulse = null }) {
  const X = (t) => 60 + (t * 420) / 24, Y = (p) => 170 - (p * 140) / ymax;
  let line = '';
  if (pulse) line = `M${X(0)} ${Y(0)}H${X(pulse[0])}V${Y(ymax * 0.8)}H${X(pulse[1])}V${Y(0)}H${X(24)}`;
  else blocks.forEach(([p, t0, t1], k) => { line += `${k ? 'V' : `M${X(t0)} `}${Y(p)}H${X(t1)}`; });
  const yl = pulse ? `<path class="grid" d="M${X(0)} ${Y(ymax * 0.8)}H${X(pulse[0])}"/>${txt(10, Y(ymax * 0.8) + 4, 'P_gen', 'svgtxt-i')}`
    : yticks.map((p) => `<path class="grid" d="M${X(0)} ${Y(p)}H${X(24)}"/>${txt(18, Y(p) + 4, p, 'svgtxt')}`).join('');
  const xl = xticks.map((t) => `<path class="grid" d="M${X(t)} ${Y(0)}V30"/>${txt(X(t) - 14, 188, `${t}:00`, 'svgtxt')}`).join('');
  return `<svg viewBox="0 0 520 200" role="img" aria-label="${aria}">
  <path class="ax" d="M${X(0)} 176V20M54 ${Y(0)}H${X(24) + 16}"/>${yl}${xl}${txt(4, 16, ylabel, 'svgtxt')}${txt(X(24) + 20, Y(0) + 4, 't', 'svgtxt')}
  <path class="hot" d="${line}"/>
</svg>`;
}
const LIB_BLOCKS = [[150, 0, 6], [350, 6, 18], [250, 18, 24]];
const LIB_SVG = profileSvg(LIB_BLOCKS, { ymax: 450, yticks: [150, 250, 350], xticks: [0, 6, 18, 24], aria: 'Library daily load: 150 kW from 0:00 to 6:00, 350 kW from 6:00 to 18:00, 250 kW from 18:00 to 24:00.' });
const LIB_PV_SVG = profileSvg([], { ymax: 450, xticks: [9, 15], pulse: [9, 15], ylabel: 'Power', aria: 'Library PV output: P_gen from 9:00 to 15:00, zero otherwise.' });
const A2_SVG = profileSvg([[400, 0, 7], [600, 7, 17], [900, 17, 21], [400, 21, 24]], { ymax: 1100, yticks: [400, 600, 900], xticks: [0, 7, 17, 21, 24], aria: 'Sports centre daily load: 400 kW from 0:00 to 7:00, 600 kW from 7:00 to 17:00, 900 kW from 17:00 to 21:00, 400 kW from 21:00 to 24:00.' });
const A3_SVG = profileSvg([], { ymax: 1100, xticks: [7, 17], pulse: [7, 17], ylabel: 'Power', aria: 'Sports centre PV output: P_gen from 7:00 to 17:00, zero otherwise.' });
const A4_SVG = profileSvg([[300, 0, 8], [500, 8, 16], [700, 16, 20], [300, 20, 24]], { ymax: 900, yticks: [300, 500, 700], xticks: [0, 8, 16, 20, 24], aria: 'Clinic daily load: 300 kW from 0:00 to 8:00, 500 kW from 8:00 to 16:00, 700 kW from 16:00 to 20:00, 300 kW from 20:00 to 24:00.' });


// Lecture-only graphs. Hospital load (Exercise 6, Fig. 3): 500 kW except 750 kW from 16:00 to 21:00.
const LOAD = '500 + 250*(x>=16 & x<21)';
const PROFILE_PLOT = { functions: [{ expr: LOAD, label: 'building load $P(t)$ in kW' }], xlim: [0, 24], ylim: [0, 900], vlines: [16, 21],
  params: { T: { min: 0, max: 24, value: 0, step: 0.25, label: 'area up to $t$ (h)' } }, shade: { expr: LOAD, from: 0, to: 'T' },
  readout: 'Energy so far: {{500*min(T,16) + 750*max(0, min(T,21) - 16) + 500*max(0, T - 21)}} kWh' };
const PV_PLOT = { functions: [{ expr: LOAD, label: 'building load (kW)', dash: true }, { expr: 'G*(x>=8 & x<16)', label: 'PV output $P_{gen}$ (kW)' }], xlim: [0, 24], ylim: [0, 3200],
  params: { G: { min: 0, max: 3000, value: 0, step: 10, label: '$P_{gen}$ (kW)' } }, shade: { expr: 'max(G*(x>=8 & x<16), 500)', lower: '500', from: 8, to: 16 },
  readout: 'Surplus stored: {{8*max(G - 500, 0)}} kWh' };
const NIGHT_PLOT = { functions: [{ expr: LOAD, label: 'building load (kW)' }], xlim: [0, 24], ylim: [0, 900], vlines: [8, 16],
  shade: { expr: `(${LOAD}).*((x<8) | (x>=16))`, from: 0, to: 24 } };

const CH = { Pp: 1, Pd: 2, Pa: 3, eb: 4, ei: 5, et: 6 };
const EN = { P: 1, t: 2, E: 3, m: 4, o: 8 };
const PV = { Po: 1, T: 2, E: 3, L: 4, C: 5, m: 6 };

export default {
  id: 'pe-system',
  number: 11,
  part: 'pe-control',
  title: 'Putting it together: a backup power system',
  summary: 'Exercise 6, question 2: the network diagram of a PV-battery backup system with converter symbols (boost DC-DC, DC link with battery, inverter, grid switch), efficiency along a conversion chain as a product, battery capacity E_max as the area under a daily power profile plus a margin, the maximum discharge power P_max, and the PV power P_gen from an energy balance over the sunny hours.',
  intro: S`<p>This module puts the converters of Lectures 1, 4, 5 and 6 to work in one system: the backup power supply of a hospital (Exercise 6, question 2). You draw the network diagram with converter symbols and a grid switch, follow the power through the conversion chain (efficiencies multiply), size the battery from the building's daily power profile (energy = area under the power curve, plus a margin), and size the solar array from an energy balance over the sunny hours.</p>
<p>Part (d) of the question, which variable each converter controls, is taught with closed-loop control in Lecture 8.</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'system-diagram',
      title: 'The backup system: converter symbols, the network diagram and the efficiency chain',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>A hospital needs power even when the grid fails. The backup system of Exercise 6 combines solar panels (PV), a battery and power converters on the building's 230 V, 50 Hz network, with a switch that disconnects the building from a failed grid. Drawing it means choosing the right converter for every link: the form of the electricity (AC or DC) on each side decides which one.</p>` },
        /* 1 */ { type: 'figure', svg: SYMBOLS_SVG, caption: S`Converter symbols: a square cut by a diagonal, input in the upper-left corner, output in the lower-right. A straight line (=) means DC, a wave (~) means AC.` },
        /* 2 */ { type: 'table', head: ['Link', 'From → to', 'Converter (lecture)'], rows: [
          ['PV → DC link', 'low, varying DC → fixed DC', 'boost DC-DC converter (L4)'],
          ['battery ↔ DC link', 'DC ↔ DC', 'directly on the link, or a bidirectional buck-boost DC-DC converter (L4): boost to discharge, buck to charge'],
          ['DC link → building', 'DC → AC 230 V, 50 Hz', 'inverter (L6)'],
          ['wind generator → DC link', 'AC of varying frequency → DC', 'rectifier (L5)'],
          ['grid → building', 'AC → AC', 'transformer, plus a switch for island operation'],
        ] },
        /* 3 */ { type: 'figure', svg: SYS_SVG, caption: S`The backup system (Exercise 6, Fig. 2): PV → boost DC-DC → DC link with the battery → inverter → 230 V, 50 Hz bus with the loads; the bus reaches the grid through a switch and a transformer.` },
        /* 4 */ { type: 'steps', title: 'Drawing the network diagram, link by link', problem: S`Exercise 6, Q2 (a): a DC-DC boost converter, a battery and PV form the backup supply of a hospital whose mains are 230 V AC, 50 Hz. Draw the network diagram with converter symbols and a switch that can disconnect the building from the grid.`, steps: [
          { do: S`Sources: PV (DC), battery (DC), grid (AC). Loads: AC, 230 V, 50 Hz.`, why: S`Mark every source and load AC or DC first: the converter on each link follows from what is on its two sides.` },
          { do: S`PV → boost DC-DC → DC link`, why: S`The PV voltage is low and changes with the sunlight. The boost converter steps it up, $V_o = V_s/(1-D)$, onto one fixed DC-link voltage (Lecture 4: boost converters in PV grid integration).` },
          { do: S`battery ⇄ DC link`, why: S`The battery is DC, so it sits on the DC link and charges or discharges with it. If its voltage differs from the link voltage, a bidirectional buck-boost converter goes in between: boost while discharging, buck while charging.` },
          { do: S`DC link → inverter (DC/AC) → AC bus, 230 V, 50 Hz → loads`, why: S`The loads need AC at mains voltage and frequency, so an inverter (Lecture 6) builds it from the DC link.` },
          { do: S`AC bus — switch — transformer — grid`, why: S`The transformer adapts the grid voltage to 230 V. The switch opens during an outage: the building then runs as an island on the battery and the PV.` },
        ] },
        /* 5 */ { type: 'guided', title: 'Your turn: a farm with a wind turbine', problem: S`A farm builds a backup supply for its 230 V, 50 Hz network from a small wind turbine (its generator gives AC whose frequency changes with the wind speed), a battery whose voltage is lower than the DC-link voltage, and the grid connection. Choose the converter for every link of the network diagram.`, steps: [
          { prompt: S`Which converter puts the wind generator's power on the DC link?`, ask: { kind: 'choice', choices: ['a rectifier (AC → DC)', 'a boost DC-DC converter (DC → DC)', 'an inverter (DC → AC)', 'a transformer'], answer: 0 }, hint: S`What does the generator give, and what does the DC link need?`, reveal: S`A <b>rectifier</b>: the generator gives AC (of varying frequency), the DC link is DC.` },
          { prompt: S`The battery voltage is lower than the DC-link voltage. What connects the battery to the link?`, ask: { kind: 'choice', choices: ['a plain wire', 'a rectifier', 'a bidirectional DC-DC converter', 'an inverter'], answer: 2 }, hint: S`Both sides are DC, but at different voltages, and power must flow both ways.`, reveal: S`A <b>bidirectional DC-DC converter</b>: boost while the battery discharges, buck while it charges.` },
          { prompt: S`Which converter feeds the farm's 230 V, 50 Hz network from the DC link?`, ask: { kind: 'choice', choices: ['a rectifier', 'a boost DC-DC converter', 'a transformer', 'an inverter'], answer: 3 }, hint: S`DC in, AC out.`, reveal: S`An <b>inverter</b> (DC → AC).` },
          { prompt: S`The grid fails. What does the switch to the grid do?`, ask: { kind: 'choice', choices: ['it opens, and the farm runs as an island', 'it closes, to keep the grid voltage', 'it short-circuits the bus', 'nothing: the switch is only for maintenance'], answer: 0 }, hint: S`The farm must keep its own network alive without feeding the dead grid.`, reveal: S`It <b>opens</b>: the farm network is islanded and runs on the battery and the wind turbine.` },
        ], finale: S`Wind generator → rectifier → DC link ⇄ bidirectional converter ⇄ battery; DC link → inverter → 230 V bus; bus — switch — transformer — grid.` },
        /* 6 */ { type: 'figure', svg: CHAIN_SVG, caption: S`The conversion chain from the sun to the loads. Each converter passes on its efficiency times its input power.` },
        /* 7 */ { type: 'derive', symbolic: true, title: 'Efficiency of a conversion chain', colors: CH, steps: [
          { kind: 'sub', label: S`Put $P_{dc} = \eta_b P_{pv}$ into the inverter equation`, from: S`\T{Pa-1}{P_{ac}} = \T{ei-1}{\eta_{inv}}\,\T{Pd-1}{P_{dc}}\qquad P_{dc} = \T{Pd-2}{\eta_b\,P_{pv}}`, to: S`\T{Pa-1}{P_{ac}} = \T{ei-1}{\eta_{inv}}\,\T{Pd-2}{(\eta_b\,P_{pv})}`, arrows: { 'Pd-2': 'replaces P_dc' },
            why: S`Each converter delivers its efficiency times its input: $\eta = P_{out}/P_{in}$ means $P_{out} = \eta\,P_{in}$. The inverter's input is the DC-link power $P_{dc}$, which is the boost converter's output.` },
          { kind: 'calc', label: 'Drop the bracket', from: S`P_{ac} = \T{ei-1}{\eta_{inv}}\,(\T{eb-1}{\eta_b}\,\T{Pp-1}{P_{pv}})`, to: S`P_{ac} = \T{ei-1}{\eta_{inv}}\,\T{eb-1}{\eta_b}\,\T{Pp-1}{P_{pv}}`,
            why: S`A bracket around a product inside a product changes nothing: $a\,(b\,c) = a\,b\,c$.` },
          { kind: 'both', label: S`Both sides $\div P_{pv}$`, to: S`\frac{P_{ac}}{\T{Pp-2}{P_{pv}}} = \frac{\T{ei-1}{\eta_{inv}}\,\T{eb-1}{\eta_b}\,\T{Pp-1}{P_{pv}}}{\T{Pp-3}{P_{pv}}}`,
            why: S`We want the ratio of output to input power, so divide both sides by the input $P_{pv}$.` },
          { kind: 'cancel', label: S`$P_{pv}/P_{pv} = 1$`, to: S`\frac{P_{ac}}{\T{Pp-2}{P_{pv}}} = \T{ei-1}{\eta_{inv}}\,\T{eb-1}{\eta_b}`,
            why: S`On the right $P_{pv}$ is on top and underneath: they divide to 1.` },
          { kind: 'result', label: S`Output over input is the overall efficiency $\eta$`, from: S`\T{et-1}{\frac{P_{ac}}{P_{pv}}} = \eta_{inv}\,\eta_b`, to: S`\T{et-1}{\eta} = \eta_{inv}\,\eta_b`,
            why: S`The overall efficiency of the chain is the <b>product</b> of the stage efficiencies. Every extra stage multiplies by a number below 1, so it always costs a little.` },
        ] },
        /* 8 */ { type: 'derive', title: 'With numbers: 500 kW of PV through the boost converter and the inverter', given: S`\T{eb-0}{\eta_b} = 0.96,\quad \T{ei-0}{\eta_{inv}} = 0.95,\quad \T{Pp-0}{P_{pv}} = 500\text{ kW}`, colors: CH, steps: [
          { kind: 'sub', label: 'Put the given values into the chain', from: S`P_{ac} = \T{ei-x}{\eta_{inv}}\,\T{eb-x}{\eta_b}\,\T{Pp-x}{P_{pv}}\qquad \eta_{inv} = \T{ei-1}{0.95},\ \eta_b = \T{eb-1}{0.96},\ P_{pv} = \T{Pp-1}{500}`, to: S`P_{ac} = \T{ei-1}{0.95}\cdot\T{eb-1}{0.96}\cdot\T{Pp-1}{500}`, arrows: { 'ei-1': 'η_inv', 'eb-1': 'η_b', 'Pp-1': 'P_pv' },
            why: S`$P_{ac} = \eta_{inv}\,\eta_b\,P_{pv}$ from the derivation; each number keeps the colour of its symbol.` },
          { kind: 'calc', label: S`$0.95\cdot 0.96 = 0.912$`, to: S`P_{ac} = 0.912\cdot 500`, why: S`The overall efficiency is $\eta = 0.912$, i.e. $91.2\,\%$.` },
          { kind: 'calc', label: S`$0.912\cdot 500$`, to: S`P_{ac} = 456\text{ kW}`, why: S`The other $500 - 456 = 44$ kW are lost as heat in the two converters.` },
          { kind: 'check', label: 'Output over input gives back the overall efficiency', from: S`\eta = \frac{P_{ac}}{P_{pv}}`, to: S`\frac{456}{500} = 0.912 = 0.95\cdot 0.96\ \checkmark`, why: 'The ratio of the powers equals the product of the efficiencies.' },
        ] },
        /* 9 */ { type: 'guided', title: 'Your turn: the night path from the battery', problem: S`At night the battery delivers $P_{bat} = 400$ kW. Its bidirectional DC-DC converter (discharging, so in boost mode) has efficiency $\eta_c = 0.98$; the inverter has $\eta_{inv} = 0.95$.`, steps: [
          { prompt: S`Overall efficiency $\eta = \eta_{inv}\,\eta_c$ of the path from the battery to the AC bus.`, ask: { kind: 'numeric', answer: '0.98*0.95', tol: 0.001, label: 'η =' }, hint: S`Efficiencies along a chain multiply.`, reveal: S`$\eta = 0.95\cdot 0.98 = 0.931$.` },
          { prompt: S`AC power $P_{ac} = \eta\,P_{bat}$ that reaches the loads, in kW.`, ask: { kind: 'numeric', answer: '0.931*400', tol: 0.001, label: 'P_ac =' }, hint: S`$0.931\cdot 400$.`, reveal: S`$P_{ac} = 0.931\cdot 400 = 372.4$ kW.` },
          { prompt: S`Power lost as heat in the two converters, in kW.`, ask: { kind: 'numeric', answer: '400-372.4', tol: 0.001, label: 'P_loss =' }, hint: S`Input minus output.`, reveal: S`$400 - 372.4 = 27.6$ kW.` },
          { prompt: 'Check:', show: S`$372.4/400 = 0.931 = 0.98\cdot 0.95$ ✓`, why: 'Output over input equals the product of the efficiencies.' },
        ], finale: S`About 7 % of the battery's power never reaches the loads: another reason to size the battery with a margin.` },
        /* 10 */ { type: 'quiz', question: S`Three converters in a row each have an efficiency of $95\,\%$. The overall efficiency is closest to`, choices: [S`$95\,\%$`, S`$90\,\%$`, S`$85.7\,\%$`, S`$285\,\%$`], answer: 2,
          explain: S`Efficiencies multiply: $0.95\cdot 0.95\cdot 0.95 = 0.857$.` },
        /* 11 */ { type: 'callout', kind: 'note', title: 'Part (d): the control variable', html: S`<p>During an outage the switch is open and the inverter alone must hold the bus at 230 V, 50 Hz: it is <b>voltage-controlled</b>. With the grid connected, the grid holds the voltage and the inverter only sets how much power it feeds: it is <b>current-controlled</b>. Closed-loop control is taught in Lecture 8.</p>` },
      ],
      lecture: [
        { say: 'A hospital cannot lose its power, not even for a minute. In this lesson you design its backup system: solar panels, a battery, power converters, and a switch that cuts the building loose from a failed grid.', show: 3 },
        { say: 'Exercise 6, question 2 asks for three things: draw this system, size its battery, and size its solar array. This lesson is the drawing; the next two do the sizing.',
          show: { type: 'board', title: 'Exercise 6, question 2', html: '(a) draw it · (b) battery size · (c) solar array size' } },
        { say: 'Every converter is drawn as the same box: a square cut by a diagonal. The upper-left corner shows what goes in, the lower-right corner what comes out.', clear: true, show: 1 },
        { say: 'A straight line means D C, a wave means A C. So a box with a wave in and a line out is a rectifier: A C to D C, from Lecture 5.', write: { html: 'AC → DC: rectifier (Lecture 5)' } },
        { say: 'Line in and line out is a D C D C converter, a buck or a boost, from Lecture 4.', write: { html: 'DC → DC: buck or boost (Lecture 4)' } },
        { say: 'And line in, wave out, is an inverter: D C to A C, from Lecture 6.', write: { html: 'DC → AC: inverter (Lecture 6)' } },
        { say: 'Now build the hospital system, one piece at a time. Start with the solar panels, P V. They give D C, but their voltage is low, and it changes with the sunlight.', clear: true, show: { type: 'figure', svg: PIECE_PV } },
        { say: 'So a boost converter lifts it onto one fixed D C voltage, the D C link. From Lecture 4: the output voltage V o is equal to the source voltage V s divided by 1 minus the duty cycle D, always higher than the input.', write: S`V_o = \frac{V_s}{1 - D}` },
        { say: 'Next the battery. It stores D C, so it can sit right on the D C link, charging when there is spare power and discharging when there is not.', show: { type: 'figure', svg: PIECE_BATT } },
        { say: 'If the battery voltage is different from the D C link voltage, a bidirectional D C D C converter goes in between. It boosts while the battery discharges, and bucks while it charges.', show: { type: 'figure', svg: BIDIR_SVG } },
        { say: 'Then the building itself. Its loads want 230 volts A C at 50 hertz, so an inverter turns the D C link into the A C bus that feeds them.', show: { type: 'figure', svg: PIECE_INV } },
        { say: 'Last, the grid, through a transformer and a switch. When the grid fails, the switch opens, and the building runs as an island on its battery and the sun.', show: { type: 'figure', svg: PIECE_GRID } },
        { say: 'Put the four pieces together, and you have the answer to part a: the diagram of the course solution.', clear: true, show: 3 },
        { say: 'Here is the recipe behind it, link by link. First, list every source and every load, and mark each one A C or D C.', show: 4, step: 0 },
        { say: 'The P V gives a low, changing D C voltage, so a boost converter lifts it onto the D C link.', step: 1 },
        { say: 'The battery is D C as well: straight onto the D C link, or through a bidirectional converter if the voltages differ.', step: 2 },
        { say: 'The loads need A C, so an inverter feeds the A C bus at 230 volts and 50 hertz.', step: 3 },
        { say: 'Finally, the grid connects to the A C bus through a transformer and a switch that opens during an outage.', step: 4 },
        { say: 'Your turn: a farm, with a small wind turbine instead of solar panels, and a battery at a lower voltage than the D C link. Pick the converter for each link.', clear: true, show: 5 },
        { say: 'Well done. The wind generator gives A C of changing frequency, so a rectifier puts it on the D C link, and the battery needs its bidirectional converter. Everything after the D C link stays the same.', show: { type: 'figure', svg: WIND_SVG } },
        { say: 'Every converter also loses a little power as heat. Its efficiency eta is the output power P out divided by the input power P in.', clear: true,
          show: { type: 'board', title: 'Efficiency', tex: S`\eta = \frac{P_{out}}{P_{in}}` } },
        { say: 'Follow the power from the sun to the loads. The P V power P p v enters the boost converter, with efficiency eta b. The D C link power P d c enters the inverter, with efficiency eta inv. The A C power P a c reaches the loads.', show: 6 },
        { say: 'Each converter gives out its efficiency times its input. The A C power P a c is equal to eta inv times the D C link power P d c, and P d c is equal to eta b times the P V power P p v. Put the second into the first.', clear: true, show: 7, step: 0,
          moves: { 'Pd-2': 'Eta b times the P V power P p v slides into the place of the D C link power P d c.' } },
        { say: 'A bracket around a product is not needed, so drop it.', step: 1 },
        { say: 'Divide both sides by the P V power P p v.', step: 2 },
        { say: 'On the right, the P V power P p v over itself is 1, so it cancels.', step: 3 },
        { say: 'The A C power P a c divided by the P V power P p v is the overall efficiency eta. So the overall efficiency eta is equal to eta inv times eta b: efficiencies along a chain multiply.', step: 4 },
        { say: 'With numbers: a boost efficiency eta b of 0.96, an inverter efficiency eta inv of 0.95, and a P V power P p v of 500 kilowatts.', clear: true, show: 8, step: 0,
          moves: { 'ei-1': '0.95 goes in for the inverter efficiency eta inv.', 'eb-1': '0.96 goes in for the boost efficiency eta b.', 'Pp-1': '500 goes in for the P V power P p v.' } },
        { say: '0.95 times 0.96 is 0.912: that is the overall efficiency eta.', step: 1 },
        { say: '0.912 times 500 gives an A C power P a c of 456 kilowatts. The other 44 kilowatts become heat.', step: 2 },
        { say: 'Check: 456 divided by 500 is 0.912, the same overall efficiency eta.', step: 3 },
        { say: 'Your turn: the night path, from the battery through its converter and the inverter.', clear: true, show: 9 },
        { say: 'Right. Even with two good converters, about 7 percent of the battery power never reaches the loads.' },
        { say: 'A quick one: three converters in a row.', show: 10 },
        { say: 'Right: 0.95 times 0.95 times 0.95 is about 0.857. Every extra stage costs efficiency.' },
        { say: 'Part d of the exercise asks what each converter controls. During an outage the inverter alone must hold the bus voltage v at 230 volts and 50 hertz. With the grid connected, the grid holds the voltage, and the inverter only sets its current i. Control is taught in the Lecture 8 lessons.', clear: true,
          show: { type: 'board', title: 'Part (d): what the inverter controls', html: 'island: the voltage $v$ · grid-connected: the current $i$' } },
        { say: 'To sum up: P V, boost converter, D C link with the battery, inverter, A C bus, and a switch to the grid. Along the chain, the overall efficiency eta is the product of the converter efficiencies.', clear: true,
          show: { type: 'board', title: 'The backup system', tex: S`\eta = \eta_{inv}\,\eta_b`, html: 'PV → boost → DC link + battery → inverter → AC bus — switch — grid' } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'battery-sizing',
      title: 'Battery capacity from a daily power profile',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>A battery stores <b>energy</b>; a load profile shows <b>power</b> over time. Energy is power times time, $E = P\,\Delta t$, so on the graph it is the <b>area under the power curve</b>. For a profile made of flat blocks, that area is a sum of rectangles, height times width, block by block. Kilowatts times hours give kilowatt-hours (kWh); $1\text{ MWh} = 1000\text{ kWh}$.</p>` },
        /* 1 */ { type: 'widget', name: 'plot', config: PROFILE_PLOT },
        /* 2 */ { type: 'callout', kind: 'def', title: 'Battery sizing (Exercise 6, Q2 (b))', html: S`<p>Daily energy: $E_{day} = \sum_k P_k\,\Delta t_k$ (each flat block of the profile: power $P_k$ for a duration $\Delta t_k$).</p><p>Capacity with an energy margin $m$: $E_{max} = (1 + m)\,E_{day}$. Maximum discharge power with a power margin $m_P$: $P_{max} = (1 + m_P)\,P_{peak}$, where $P_{peak}$ is the highest power in the profile.</p>` },
        /* 3 */ { type: 'derive', symbolic: true, title: 'Energy of a block profile: the area under the curve', colors: EN, steps: [
          { kind: 'calculus', label: 'Split the integral where the power jumps (16 h and 21 h)', from: S`E_{day} = \int_0^{24} P(t)\,dt`, to: S`E_{day} = \int_0^{16} P(t)\,dt + \int_{16}^{21} P(t)\,dt + \int_{21}^{24} P(t)\,dt`,
            why: S`Energy is the integral of power over time, the area under $P(t)$ from 0 to 24 h. An integral can be cut into neighbouring pieces, and the areas add.` },
          { kind: 'sub', label: 'On each piece the power is a constant', to: S`E_{day} = \int_0^{16} \T{P-1}{P_1}\,dt + \int_{16}^{21} \T{P-2}{P_2}\,dt + \int_{21}^{24} \T{P-3}{P_3}\,dt`,
            why: S`On each piece the curve is flat: $P(t) = P_1$ from 0 to 16 h, $P_2$ from 16 to 21 h, $P_3$ from 21 to 24 h.` },
          { kind: 'calculus', label: 'A constant comes out in front of its integral', to: S`E_{day} = \T{P-1}{P_1}\int_0^{16} dt + \T{P-2}{P_2}\int_{16}^{21} dt + \T{P-3}{P_3}\int_{21}^{24} dt`, arrows: { 'P-1': 'out in front', 'P-2': 'out in front', 'P-3': 'out in front' },
            why: S`$\int_a^b c\,dt = c\int_a^b dt$ for any constant $c$.` },
          { kind: 'calculus', label: S`$\int_a^b dt = b - a$, the width`, from: S`E_{day} = \T{P-1}{P_1}\,\T{t-1}{\int_0^{16} dt} + \T{P-2}{P_2}\,\T{t-2}{\int_{16}^{21} dt} + \T{P-3}{P_3}\,\T{t-3}{\int_{21}^{24} dt}`, to: S`E_{day} = \T{P-1}{P_1}\,\T{t-1}{(16 - 0)} + \T{P-2}{P_2}\,\T{t-2}{(21 - 16)} + \T{P-3}{P_3}\,\T{t-3}{(24 - 21)}`,
            why: S`The antiderivative of $1$ is $t$: $\int_a^b dt = b - a$, the length of the interval.` },
          { kind: 'result', label: S`Name each width $\Delta t_k$`, to: S`E_{day} = \T{P-1}{P_1}\,\T{t-1}{\Delta t_1} + \T{P-2}{P_2}\,\T{t-2}{\Delta t_2} + \T{P-3}{P_3}\,\T{t-3}{\Delta t_3}`,
            why: S`$\Delta t_1 = 16$ h, $\Delta t_2 = 5$ h, $\Delta t_3 = 3$ h. Each term is a rectangle, height $P_k$ times width $\Delta t_k$: the energy of a block profile is the sum of its rectangles.` },
        ] },
        /* 4 */ { type: 'derive', title: 'With numbers: the hospital of Exercise 6', given: S`P_1 = \T{P-a}{500}\text{ kW},\ P_2 = \T{P-b}{750}\text{ kW},\ P_3 = \T{P-c}{500}\text{ kW};\quad \Delta t_1 = \T{t-a}{16}\text{ h},\ \Delta t_2 = \T{t-b}{5}\text{ h},\ \Delta t_3 = \T{t-c}{3}\text{ h}`, colors: EN, steps: [
          { kind: 'sub', label: 'Put in the heights', from: S`E_{day} = \T{P-x}{P_1}\,\Delta t_1 + \T{P-y}{P_2}\,\Delta t_2 + \T{P-z}{P_3}\,\Delta t_3\qquad P_1 = \T{P-1}{500},\ P_2 = \T{P-2}{750},\ P_3 = \T{P-3}{500}`, to: S`E_{day} = \T{P-1}{500}\,\Delta t_1 + \T{P-2}{750}\,\Delta t_2 + \T{P-3}{500}\,\Delta t_3`, arrows: { 'P-1': 'P₁', 'P-2': 'P₂', 'P-3': 'P₃' },
            why: S`Read the heights off Fig. 3: 500 kW, 750 kW in the evening, then 500 kW again.` },
          { kind: 'sub', label: 'Put in the widths', from: S`E_{day} = 500\,\T{t-x}{\Delta t_1} + 750\,\T{t-y}{\Delta t_2} + 500\,\T{t-z}{\Delta t_3}\qquad \Delta t_1 = \T{t-1}{16},\ \Delta t_2 = \T{t-2}{5},\ \Delta t_3 = \T{t-3}{3}`, to: S`E_{day} = 500\cdot\T{t-1}{16} + 750\cdot\T{t-2}{5} + 500\cdot\T{t-3}{3}`, arrows: { 't-1': 'Δt₁', 't-2': 'Δt₂', 't-3': 'Δt₃' },
            why: S`0:00 to 16:00 is 16 h, 16:00 to 21:00 is 5 h, 21:00 to 24:00 is 3 h; together 24 h.` },
          { kind: 'calc', label: 'Multiply each block (kW · h = kWh)', to: S`E_{day} = 8000 + 3750 + 1500`, why: S`$500\cdot 16 = 8000$, $750\cdot 5 = 3750$, $500\cdot 3 = 1500$, all in kWh.` },
          { kind: 'calc', label: 'Add the blocks', to: S`E_{day} = 13250\text{ kWh}`, why: S`$8000 + 3750 + 1500 = 13250$.` },
          { kind: 'check', label: 'Group the hours like the course solution', from: S`E_{day} = 500\cdot(16 + 3) + 750\cdot 5`, to: S`E_{day} = 500\cdot 19 + 750\cdot 5 = 9500 + 3750 = 13250\text{ kWh}\ \checkmark`,
            why: S`The course counts 21:00 to 16:00 as 19 h at 500 kW. The same area, so the same energy.` },
        ] },
        /* 5 */ { type: 'derive', symbolic: true, title: 'Adding a margin', colors: EN, steps: [
          { kind: 'factor', label: S`Write $E_{day}$ as $E_{day}\cdot 1$`, from: S`E_{max} = \T{E-1}{E_{day}} + \T{m-1}{m}\,\T{E-2}{E_{day}}`, to: S`E_{max} = \T{E-1}{E_{day}}\cdot\T{o-1}{1} + \T{m-1}{m}\,\T{E-2}{E_{day}}`,
            why: S`The capacity is the daily energy plus a share $m$ of it (20 % means $m = 0.2$). Multiplying by 1 changes nothing, but now both terms are "$E_{day}$ times something", ready to factor.` },
          { kind: 'factor', label: S`Factor out $E_{day}$`, to: S`E_{max} = \T{E-1}{E_{day}}\,(\T{o-1}{1} + \T{m-1}{m})`, map: { 'E-2': 'E-1' }, arrows: { 'E-2': 'factored out' },
            why: S`$a\cdot 1 + m\cdot a = a\,(1 + m)$: the common factor goes in front, what is left goes in the bracket.` },
          { kind: 'result', label: 'Write the bracket first', to: S`E_{max} = (\T{o-1}{1} + \T{m-1}{m})\,\T{E-1}{E_{day}}`,
            why: S`Multiplication can be done in either order. The same recipe gives the power: $P_{max} = (1 + m_P)\,P_{peak}$.` },
        ] },
        /* 6 */ { type: 'derive', title: 'With numbers: 20 % on the hospital battery', given: S`\T{m-0}{m} = 20\,\% = 0.2,\quad \T{E-0}{E_{day}} = 13250\text{ kWh}`, colors: EN, steps: [
          { kind: 'sub', label: 'Put in the margin and the daily energy', from: S`E_{max} = (1 + \T{m-x}{m})\,\T{E-x}{E_{day}}\qquad m = \T{m-1}{0.2},\ E_{day} = \T{E-1}{13250}`, to: S`E_{max} = (1 + \T{m-1}{0.2})\cdot\T{E-1}{13250}`, arrows: { 'm-1': 'm', 'E-1': 'E_day' },
            why: S`A percentage is a share of 100: $20\,\% = 0.2$.` },
          { kind: 'calc', label: S`$1 + 0.2 = 1.2$`, to: S`E_{max} = 1.2\cdot 13250`, why: 'Add inside the bracket.' },
          { kind: 'calc', label: S`$1.2\cdot 13250$`, to: S`E_{max} = 15900\text{ kWh}`, why: S`$13250 + 2650 = 15900$.` },
          { kind: 'calc', label: S`$1\text{ MWh} = 1000\text{ kWh}$`, to: S`E_{max} = 15.9\text{ MWh}`, why: 'The course answer.' },
          { kind: 'check', label: 'The extra is 20 % of the daily energy', from: S`E_{max} - E_{day} = m\,E_{day}`, to: S`15900 - 13250 = 2650 = 0.2\cdot 13250\ \checkmark`, why: 'The margin is exactly a fifth of the daily energy.' },
        ] },
        /* 7 */ { type: 'derive', title: 'With numbers: the maximum discharge power', given: S`\T{P-0}{P_{peak}} = 750\text{ kW},\quad \T{m-0}{m_P} = 10\,\% = 0.1`, colors: EN, steps: [
          { kind: 'sub', label: 'Put in the power margin and the peak', from: S`P_{max} = (1 + \T{m-x}{m_P})\,\T{P-x}{P_{peak}}\qquad m_P = \T{m-1}{0.1},\ P_{peak} = \T{P-1}{750}`, to: S`P_{max} = (1 + \T{m-1}{0.1})\cdot\T{P-1}{750}`, arrows: { 'm-1': 'm_P', 'P-1': 'P_peak' },
            why: S`The battery must deliver the highest power the building draws, the 750 kW of the evening block, plus 10 %.` },
          { kind: 'calc', label: S`$1 + 0.1 = 1.1$`, to: S`P_{max} = 1.1\cdot 750`, why: 'Add inside the bracket.' },
          { kind: 'calc', label: S`$1.1\cdot 750$`, to: S`P_{max} = 825\text{ kW}`, why: S`$750 + 75 = 825$: the course answer.` },
          { kind: 'check', label: 'The extra is 10 % of the peak', from: S`P_{max} - P_{peak} = m_P\,P_{peak}`, to: S`825 - 750 = 75 = 0.1\cdot 750\ \checkmark`, why: 'A tenth of the peak.' },
        ] },
        /* 8 */ { type: 'figure', svg: LIB_SVG, caption: 'Daily load of a library (guided exercise).' },
        /* 9 */ { type: 'guided', title: 'Your turn: the battery of a library', problem: S`A library's backup battery must carry the daily profile in the figure: 150 kW from 0:00 to 6:00, 350 kW from 6:00 to 18:00, 250 kW from 18:00 to 24:00. Add a 20 % margin to the capacity and a 10 % margin to the discharge power.`, steps: [
          { prompt: S`Energy of the first block (0:00–6:00), in kWh.`, ask: { kind: 'numeric', answer: '150*6', tol: 0.001, label: 'E₁ =' }, hint: S`Height times width: $150\text{ kW}\cdot 6\text{ h}$.`, reveal: S`$150\cdot 6 = 900$ kWh.` },
          { prompt: S`Energy of the second block (6:00–18:00), in kWh.`, ask: { kind: 'numeric', answer: '350*12', tol: 0.001, label: 'E₂ =' }, hint: S`The block lasts $18 - 6 = 12$ h.`, reveal: S`$350\cdot 12 = 4200$ kWh.` },
          { prompt: S`Energy of the third block (18:00–24:00), in kWh.`, ask: { kind: 'numeric', answer: '250*6', tol: 0.001, label: 'E₃ =' }, hint: S`$24 - 18 = 6$ h.`, reveal: S`$250\cdot 6 = 1500$ kWh.` },
          { prompt: S`Daily energy $E_{day}$, in kWh.`, ask: { kind: 'numeric', answer: '6600', tol: 0.001, label: 'E_day =' }, hint: 'Add the three blocks.', reveal: S`$E_{day} = 900 + 4200 + 1500 = 6600$ kWh.` },
          { prompt: S`Capacity $E_{max} = (1 + m)\,E_{day}$ with $m = 0.2$, in kWh.`, ask: { kind: 'numeric', answer: '1.2*6600', tol: 0.001, label: 'E_max =' }, hint: S`$1 + 0.2 = 1.2$.`, reveal: S`$E_{max} = 1.2\cdot 6600 = 7920$ kWh $= 7.92$ MWh.` },
          { prompt: S`Maximum discharge power $P_{max} = (1 + m_P)\,P_{peak}$ with $m_P = 0.1$, in kW.`, ask: { kind: 'numeric', answer: '1.1*350', tol: 0.001, label: 'P_max =' }, hint: S`The peak of the profile is 350 kW.`, reveal: S`$P_{max} = 1.1\cdot 350 = 385$ kW.` },
        ], finale: S`Area block by block, add, then the margins: $E_{max} = 7920$ kWh, $P_{max} = 385$ kW.` },
        /* 10 */ { type: 'quiz', question: S`A fully charged battery stores 2000 kWh. The building draws a steady 500 kW. How long can the battery carry it?`, choices: ['4 h', '0.25 h', '2500 h', '1500 h'], answer: 0,
          explain: S`$E = P\,\Delta t$, so $\Delta t = E/P = 2000\text{ kWh} / 500\text{ kW} = 4$ h.` },
      ],
      lecture: [
        { say: 'Part b: how big must the hospital battery be? The answer hides in this graph: the power P that the building draws, hour by hour, over one day.', show: 1 },
        { say: 'The power P is 500 kilowatts all day, except from 16:00 to 21:00, when it rises to 750 kilowatts.', write: S`P = 500\text{ kW},\quad 750\text{ kW from 16:00 to 21:00}` },
        { say: 'A battery stores energy, not power. The energy E is the power P times the time it flows, delta t. 500 kilowatts for one hour is 500 kilowatt hours.', write: S`E = P\,\Delta t` },
        { say: 'On the graph, power times time is height times width: the area under the curve. Watch the area fill as the day goes by, up to 16:00.', set: { T: 16 } },
        { say: 'The first block: 500 kilowatts for 16 hours, from midnight to 16:00. That is 8000 kilowatt hours.', write: S`500\cdot 16 = 8000\text{ kWh}` },
        { say: 'The evening peak: 750 kilowatts for 5 hours adds 3750 kilowatt hours.', set: { T: 21 }, write: S`750\cdot 5 = 3750\text{ kWh}` },
        { say: 'And the last 3 hours, back at 500 kilowatts, add 1500 kilowatt hours.', set: { T: 24 }, write: S`500\cdot 3 = 1500\text{ kWh}` },
        { say: 'Add the three areas: the daily energy E day is 13250 kilowatt hours.', write: S`E_{day} = 8000 + 3750 + 1500 = 13250\text{ kWh}` },
        { say: 'Why a sum of rectangles? The energy is the integral of the power P of t over time, from 0 to 24 hours. Split that integral where the power jumps, at 16 and at 21 hours.', clear: true, show: 3, step: 0 },
        { say: 'On each piece the power is a constant: P 1, then P 2, then P 3.', step: 1 },
        { say: 'A constant comes out in front of its integral.', step: 2,
          moves: { 'P-1': 'The power P 1 moves out in front of the first integral.', 'P-2': 'The power P 2 moves out in front of the second.', 'P-3': 'And the power P 3 moves out in front of the third.' } },
        { say: 'The integral of d t over an interval is just its width: 16 minus 0, 21 minus 16, and 24 minus 21.', step: 3 },
        { say: 'Call each width delta t. The daily energy E day is the power P 1 times delta t 1, plus P 2 times delta t 2, plus P 3 times delta t 3: height times width, block by block.', step: 4 },
        { say: 'Now the hospital numbers. First the heights: the powers P 1 and P 3 are 500 kilowatts, and P 2 is 750 kilowatts.', clear: true, show: 4, step: 0,
          moves: { 'P-1': '500 goes in for the power P 1.', 'P-2': '750 goes in for the power P 2.', 'P-3': '500 goes in for the power P 3.' } },
        { say: 'Then the widths: delta t 1 is 16 hours, delta t 2 is 5 hours, and delta t 3 is 3 hours.', step: 1,
          moves: { 't-1': '16 goes in for delta t 1.', 't-2': '5 goes in for delta t 2.', 't-3': '3 goes in for delta t 3.' } },
        { say: 'Multiply each block. Kilowatts times hours gives kilowatt hours: 8000, 3750 and 1500.', step: 2 },
        { say: 'Add them: the daily energy E day is 13250 kilowatt hours.', step: 3 },
        { say: 'Check it the way the course solution groups it: 19 hours at 500 kilowatts and 5 hours at 750 kilowatts give the same 13250.', step: 4 },
        { say: 'Now the margin. A battery should never be emptied completely, and it loses capacity as it ages. So the capacity E max is the daily energy E day, plus the margin m times E day.', clear: true,
          show: { type: 'board', title: 'Add a margin m', tex: S`E_{max} = E_{day} + m\,E_{day}` } },
        { say: 'Write the daily energy E day as E day times 1. Multiplying by 1 changes nothing, but now both terms have the same shape.', show: 5, step: 0 },
        { say: 'Factor out the daily energy E day: what is left in the bracket is 1 plus the margin m.', step: 1,
          moves: { 'E-2': 'The second E day joins the first one in front of the bracket.' } },
        { say: 'Write the bracket first: the capacity E max is equal to 1 plus the margin m, times the daily energy E day.', step: 2 },
        { say: 'With numbers: a margin m of 20 percent, which is 0.2, and a daily energy E day of 13250 kilowatt hours.', clear: true, show: 6, step: 0,
          moves: { 'm-1': '0.2 goes in for the margin m.', 'E-1': '13250 goes in for the daily energy E day.' } },
        { say: '1 plus 0.2 is 1.2.', step: 1 },
        { say: '1.2 times 13250 is 15900 kilowatt hours.', step: 2 },
        { say: 'A megawatt hour is 1000 kilowatt hours, so the capacity E max is 15.9 megawatt hours: exactly the course answer.', step: 3 },
        { say: 'Check: the capacity E max minus the daily energy E day is 2650, and that is 0.2 times 13250.', step: 4 },
        { say: 'The battery must also deliver the highest power the building ever draws: the peak power P peak of 750 kilowatts, plus a power margin m P of 10 percent. Same recipe: put both in.', clear: true, show: 7, step: 0,
          moves: { 'm-1': '0.1 goes in for the power margin m P.', 'P-1': '750 goes in for the peak power P peak.' } },
        { say: '1 plus 0.1 is 1.1.', step: 1 },
        { say: '1.1 times 750: the maximum discharge power P max is 825 kilowatts.', step: 2 },
        { say: 'Check: 825 minus 750 is 75, which is 0.1 times 750.', step: 3 },
        { say: 'Your turn. A library draws 150 kilowatts at night, 350 kilowatts from 6:00 to 18:00, and 250 kilowatts in the evening.', clear: true, show: 8 },
        { say: 'Size its battery, block by block, with the same margins.', show: 9 },
        { say: 'Well done: 6600 kilowatt hours a day, 7920 with the margin, and 385 kilowatts of discharge power.' },
        { say: 'A quick check on the units.', show: 10 },
        { say: 'Right: energy divided by power is time. 2000 kilowatt hours divided by 500 kilowatts is 4 hours.' },
        { say: 'To sum up: the daily energy E day is the area under the power curve, power times duration, block by block. The capacity E max is 1 plus the margin m, times E day. The maximum power P max is 1 plus the power margin m P, times the peak power P peak.', clear: true,
          show: { type: 'board', title: 'Battery sizing', tex: S`E_{max} = (1 + m)\sum_k P_k\,\Delta t_k,\qquad P_{max} = (1 + m_P)\,P_{peak}` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'pv-sizing',
      title: 'Sizing the PV array: an energy balance over the sunny hours',
      blocks: [
        /* 0 */ { type: 'text', html: S`<p>During an outage the battery can only be refilled by the sun. While the panels produce (the sunny window $T_{sun}$), they must supply the building <b>and</b> charge the battery at the same time. The energy the PV makes in that window must equal the energy the battery has to store plus the energy the building uses meanwhile.</p>` },
        /* 1 */ { type: 'widget', name: 'plot', config: PV_PLOT },
        /* 2 */ { type: 'callout', kind: 'key', title: 'PV sizing (Exercise 6, Q2 (c))', html: S`<p>Energy balance over the sunny hours: $P_0\,T_{sun} = E_{max} + P_{load}\,T_{sun}$.</p><p>Charging power $P_{charge} = E_{max}/T_{sun}$; with a margin $m$: $P_{gen} = (1 + m)\,(P_{charge} + P_{load})$.</p><p>Lighter variant: store only the energy of the hours without sun, $E_{night}$, in place of $E_{max}$.</p>` },
        /* 3 */ { type: 'derive', symbolic: true, title: 'The PV power from the energy balance', colors: PV, steps: [
          { kind: 'both', label: S`Both sides $\div T_{sun}$`, from: S`\T{Po-1}{P_0}\,\T{T-1}{T_{sun}} = \T{E-1}{E_{max}} + \T{L-1}{P_{load}}\,\T{T-2}{T_{sun}}`, to: S`\frac{\T{Po-1}{P_0}\,\T{T-1}{T_{sun}}}{\T{T-3}{T_{sun}}} = \frac{\T{E-1}{E_{max}}}{\T{T-4}{T_{sun}}} + \frac{\T{L-1}{P_{load}}\,\T{T-2}{T_{sun}}}{\T{T-5}{T_{sun}}}`,
            why: S`The balance: what the PV makes at power $P_0$ during $T_{sun}$ equals what the battery stores, $E_{max}$, plus what the building uses at $P_{load}$ meanwhile. Dividing both sides by $T_{sun}$ divides every term.` },
          { kind: 'cancel', label: S`$T_{sun}/T_{sun} = 1$`, to: S`\T{Po-1}{P_0} = \frac{\T{E-1}{E_{max}}}{\T{T-4}{T_{sun}}} + \T{L-1}{P_{load}}`,
            why: S`$T_{sun}$ on top and underneath divide to 1, on the left and in the last term.` },
          { kind: 'sub', label: S`Name the charging power $P_{charge} = E_{max}/T_{sun}$`, from: S`P_0 = \T{C-1}{\frac{E_{max}}{T_{sun}}} + P_{load}`, to: S`P_0 = \T{C-1}{P_{charge}} + P_{load}`,
            why: S`$E_{max}/T_{sun}$ is the power that fills the battery in exactly $T_{sun}$: the charging power.` },
          { kind: 'sub', label: S`Add the margin: $P_{gen} = (1 + m)\,P_0$`, from: S`P_{gen} = (1 + m)\,\T{Po-x}{P_0}\qquad P_0 = \T{Po-1}{P_{charge} + P_{load}}`, to: S`P_{gen} = (1 + m)\,\T{Po-1}{(P_{charge} + P_{load})}`, arrows: { 'Po-1': 'P₀' },
            why: S`The margin (10 % in the exercise) covers cloudy days, converter losses and ageing panels. The bracket keeps the sum together: the margin multiplies all of it.` },
        ] },
        /* 4 */ { type: 'derive', title: 'With numbers: the hospital PV array', given: S`\T{E-0}{E_{max}} = 15900\text{ kWh},\quad \T{T-0}{T_{sun}} = 8\text{ h},\quad \T{L-0}{P_{load}} = 500\text{ kW},\quad \T{m-0}{m} = 0.1`, colors: PV, steps: [
          { kind: 'sub', label: 'Charging power: put in the capacity and the sunny time', from: S`P_{charge} = \frac{\T{E-x}{E_{max}}}{\T{T-x}{T_{sun}}}\qquad E_{max} = \T{E-1}{15900},\ T_{sun} = \T{T-1}{8}`, to: S`P_{charge} = \frac{\T{E-1}{15900}}{\T{T-1}{8}}`, arrows: { 'E-1': 'E_max', 'T-1': 'T_sun' },
            why: S`The sun shines from 8:00 to 16:00 (Fig. 4): $T_{sun} = 8$ h. During those hours the load is 500 kW (Fig. 3).` },
          { kind: 'calc', label: S`$15900 \div 8$`, to: S`P_{charge} = 1987.5\text{ kW}`, why: S`kWh divided by h gives kW. The course rounds this to $\approx 2$ MW.` },
          { kind: 'sub', label: 'PV power: put in the margin, the charging power and the load', from: S`P_{gen} = (1 + \T{m-x}{m})(\T{C-x}{P_{charge}} + \T{L-x}{P_{load}})\qquad m = \T{m-1}{0.1},\ P_{charge} = \T{C-1}{1987.5},\ P_{load} = \T{L-1}{500}`, to: S`P_{gen} = (1 + \T{m-1}{0.1})(\T{C-1}{1987.5} + \T{L-1}{500})`, arrows: { 'm-1': 'm', 'C-1': 'P_charge', 'L-1': 'P_load' },
            why: S`The formula from the derivation.` },
          { kind: 'calc', label: S`$1 + 0.1 = 1.1$`, to: S`P_{gen} = 1.1\cdot(1987.5 + 500)`, why: 'The first bracket.' },
          { kind: 'calc', label: S`$1987.5 + 500 = 2487.5$`, to: S`P_{gen} = 1.1\cdot 2487.5`, why: 'The second bracket: the PV power without margin, $P_0$.' },
          { kind: 'calc', label: S`$1.1\cdot 2487.5$`, to: S`P_{gen} = 2736.25\text{ kW}\approx 2.74\text{ MW}`, why: S`The course rounds $P_{charge}$ to 2000 kW first and gets $1.1\cdot 2500 = 2.75$ MW.` },
          { kind: 'check', label: 'Does the surplus fill the battery?', from: S`(P_0 - P_{load})\,T_{sun} = E_{max}`, to: S`(2487.5 - 500)\cdot 8 = 1987.5\cdot 8 = 15900\text{ kWh}\ \checkmark`, why: 'Without the margin, what is left above the load for 8 hours is exactly the battery capacity.' },
        ] },
        /* 5 */ { type: 'derive', title: 'The lighter design: store only the night energy', given: S`\T{L-0}{P_{load}} = 500\text{ kW},\quad \T{T-0}{T_{sun}} = 8\text{ h},\quad \T{m-0}{m} = 0.1`, colors: PV, steps: [
          { kind: 'calc', label: 'Widths of the blocks without sun', from: S`E_{night} = 750\cdot(21 - 16) + 500\cdot(24 - 21) + 500\cdot(8 - 0)`, to: S`E_{night} = 750\cdot 5 + 500\cdot 3 + 500\cdot 8`,
            why: S`No sun from 16:00 to 8:00: 750 kW from 16:00 to 21:00, then 500 kW until midnight and from midnight to 8:00.` },
          { kind: 'calc', label: 'Multiply each block', to: S`E_{night} = 3750 + 1500 + 4000`, why: S`$750\cdot 5 = 3750$, $500\cdot 3 = 1500$, $500\cdot 8 = 4000$, in kWh.` },
          { kind: 'calc', label: 'Add the blocks', to: S`\T{E-1}{E_{night}} = 9250\text{ kWh}`, why: S`The course writes this as $5\cdot 750 + 11\cdot 500$: the 3 h and the 8 h at 500 kW together are 11 h.` },
          { kind: 'sub', label: S`The PV formula with $E_{night}$ in place of $E_{max}$`, from: S`P_{gen} = (1 + \T{m-x}{m})\Big(\frac{\T{E-x}{E_{night}}}{\T{T-x}{T_{sun}}} + \T{L-x}{P_{load}}\Big)\qquad m = \T{m-1}{0.1},\ E_{night} = \T{E-1}{9250},\ T_{sun} = \T{T-1}{8},\ P_{load} = \T{L-1}{500}`,
            to: S`P_{gen} = (1 + \T{m-1}{0.1})\Big(\frac{\T{E-1}{9250}}{\T{T-1}{8}} + \T{L-1}{500}\Big)`, arrows: { 'm-1': 'm', 'E-1': 'E_night', 'T-1': 'T_sun', 'L-1': 'P_load' },
            why: S`$P_{charge} = E_{night}/T_{sun}$ now: the battery only has to store what the dark hours use.` },
          { kind: 'calc', label: S`$1 + 0.1 = 1.1$`, to: S`P_{gen} = 1.1\,\Big(\frac{9250}{8} + 500\Big)`, why: 'The first bracket.' },
          { kind: 'calc', label: S`$9250 \div 8 = 1156.25$`, to: S`P_{gen} = 1.1\,(1156.25 + 500)`, why: 'The charging power, in kW.' },
          { kind: 'calc', label: S`$1156.25 + 500 = 1656.25$`, to: S`P_{gen} = 1.1\cdot 1656.25`, why: 'Charging plus the load.' },
          { kind: 'calc', label: S`$1.1\cdot 1656.25$`, to: S`P_{gen} = 1821.875\text{ kW}\approx 1.82\text{ MW}`, why: 'The course value of the lighter design.' },
          { kind: 'check', label: 'Does the surplus cover the night?', from: S`(P_0 - P_{load})\,T_{sun} = E_{night}`, to: S`(1656.25 - 500)\cdot 8 = 1156.25\cdot 8 = 9250\text{ kWh}\ \checkmark`, why: 'Without the margin, the surplus over 8 h is exactly the night energy.' },
        ] },
        /* 6 */ { type: 'figure', svg: LIB_PV_SVG, caption: 'PV output of the library (guided exercise): 9:00 to 15:00.' },
        /* 7 */ { type: 'guided', title: 'Your turn: the library PV array', problem: S`The library of the previous lesson (150 kW from 0:00 to 6:00, 350 kW from 6:00 to 18:00, 250 kW from 18:00 to 24:00) has a battery of $E_{max} = 7920$ kWh. Its panels produce from 9:00 to 15:00. Find the PV power with a 10 % margin, then the lighter design that stores only the energy of the hours without sun.`, steps: [
          { prompt: S`Charging power $P_{charge} = E_{max}/T_{sun}$, in kW.`, ask: { kind: 'numeric', answer: '7920/6', tol: 0.001, label: 'P_charge =' }, hint: S`$T_{sun} = 15 - 9 = 6$ h.`, reveal: S`$P_{charge} = 7920/6 = 1320$ kW.` },
          { prompt: S`PV power without margin, $P_0 = P_{charge} + P_{load}$, in kW.`, ask: { kind: 'numeric', answer: '1320+350', tol: 0.001, label: 'P_0 =' }, hint: S`From 9:00 to 15:00 the library draws 350 kW.`, reveal: S`$P_0 = 1320 + 350 = 1670$ kW.` },
          { prompt: S`PV power $P_{gen} = (1 + m)\,P_0$ with $m = 0.1$, in kW.`, ask: { kind: 'numeric', answer: '1.1*1670', tol: 0.001, label: 'P_gen =' }, hint: S`$1.1\cdot 1670$.`, reveal: S`$P_{gen} = 1.1\cdot 1670 = 1837$ kW.` },
          { prompt: S`Lighter design: the energy $E_{night}$ of the hours without sun (15:00 to 9:00), in kWh.`, ask: { kind: 'numeric', answer: '350*3+250*6+150*6+350*3', tol: 0.001, label: 'E_night =' }, hint: S`Four blocks: 15–18 h at 350 kW, 18–24 h at 250 kW, 0–6 h at 150 kW, 6–9 h at 350 kW.`, reveal: S`$E_{night} = 1050 + 1500 + 900 + 1050 = 4500$ kWh.` },
          { prompt: S`Lighter design: $P_{gen} = (1 + m)\,(E_{night}/T_{sun} + P_{load})$, in kW.`, ask: { kind: 'numeric', answer: '1.1*(4500/6+350)', tol: 0.001, label: 'P_gen =' }, hint: S`$4500/6 = 750$ kW.`, reveal: S`$P_{gen} = 1.1\cdot(750 + 350) = 1.1\cdot 1100 = 1210$ kW.` },
        ], finale: S`Charging power, plus the load during the sunny hours, plus the margin: $P_{gen} = 1837$ kW (or 1210 kW if the battery stores only the night energy).` },
        /* 8 */ { type: 'quiz', question: S`Why is the load power $P_{load}$ added to the charging power when the PV is sized?`, choices: ['During the sunny hours the panels must also supply the building', 'It covers the converter losses', 'The battery discharges during the day', 'It is the 10 % margin'], answer: 0,
          explain: S`While the sun shines, the building still draws $P_{load}$, and only the PV can supply it during an outage. Only the surplus above the load charges the battery.` },
      ],
      lecture: [
        { say: 'Part c: every evening the battery must be full again, and during an outage only the sun can refill it. How much P V power does the hospital need?', show: 1 },
        { say: 'The P V array gives power only from 8:00 to 16:00: a rectangle whose height is the P V power P gen.', set: { G: 1000 } },
        { say: 'While the sun shines, the building still draws its 500 kilowatts, the load power P load. Only what rises above the load line charges the battery: the shaded strip.', set: { G: 1500 } },
        { say: 'Make the array bigger, and the strip grows. It must grow until its area holds the whole battery capacity E max.', set: { G: 2490 } },
        { say: 'Write that as an energy balance over the sunny hours T sun. The P V power without margin, P 0, times T sun, is equal to the capacity E max, plus the load power P load times T sun.', clear: true,
          show: { type: 'board', title: 'Energy balance while the sun shines', tex: S`P_0\,T_{sun} = E_{max} + P_{load}\,T_{sun}` } },
        { say: 'Divide every term by the sunny time T sun.', show: 3, step: 0 },
        { say: 'T sun over T sun is 1, so it cancels on the left and in the last term.', step: 1 },
        { say: 'The capacity E max divided by the sunny time T sun is the charging power P charge: the power that fills the battery in exactly T sun hours.', step: 2 },
        { say: 'Add the 10 percent margin: the P V power P gen is equal to 1 plus the margin m, times the sum of P charge and the load power P load.', step: 3,
          moves: { 'Po-1': 'P charge plus P load slides into the place of P 0, inside a bracket.' } },
        { say: 'Now the hospital numbers. The charging power P charge is the capacity E max, 15900 kilowatt hours, divided by the sunny time T sun, 8 hours.', clear: true, show: 4, step: 0,
          moves: { 'E-1': '15900 goes in for the capacity E max.', 'T-1': '8 goes in for the sunny time T sun.' } },
        { say: 'Kilowatt hours divided by hours gives kilowatts: the charging power P charge is 1987.5 kilowatts.', step: 1 },
        { say: 'Now the P V power P gen: put in the margin m of 0.1, the charging power P charge, and the load power P load of 500 kilowatts.', step: 2,
          moves: { 'm-1': '0.1 goes in for the margin m.', 'C-1': '1987.5 goes in for the charging power P charge.', 'L-1': '500 goes in for the load power P load.' } },
        { say: '1 plus 0.1 is 1.1.', step: 3 },
        { say: 'Inside the bracket, 1987.5 plus 500 is 2487.5.', step: 4 },
        { say: '1.1 times 2487.5: the P V power P gen is 2736 kilowatts, about 2.74 megawatts. The course rounds the charging power P charge to 2 megawatts first, and gets 2.75.', step: 5 },
        { say: 'Check: without the margin, 2487.5 kilowatts minus the load power P load leaves 1987.5 for the battery, and 8 hours of that is the full 15900 kilowatt hours.', step: 6 },
        { say: 'The course also shows a lighter design. The battery only has to cover the hours without sun: here they are, shaded, before 8:00 and after 16:00.', clear: true, show: { type: 'widget', name: 'plot', config: NIGHT_PLOT } },
        { say: 'The night energy E night, block by block: 750 kilowatts from 16:00 to 21:00, then 500 until midnight, and 500 from midnight to 8:00. First the widths.', show: 5, step: 0 },
        { say: 'Multiply each block: 3750, 1500 and 4000.', step: 1 },
        { say: 'Add them: the night energy E night is 9250 kilowatt hours, the course value.', step: 2 },
        { say: 'The same P V formula, with the night energy E night in place of the capacity. Put in all the values.', step: 3,
          moves: { 'm-1': '0.1 goes in for the margin m.', 'E-1': '9250 goes in for the night energy E night.', 'T-1': '8 goes in for the sunny time T sun.', 'L-1': '500 goes in for the load power P load.' } },
        { say: '1 plus 0.1 is 1.1.', step: 4 },
        { say: '9250 divided by 8 is 1156.25 kilowatts of charging power.', step: 5 },
        { say: 'Add the load power P load: 1156.25 plus 500 is 1656.25.', step: 6 },
        { say: '1.1 times 1656.25: the P V power P gen is about 1822 kilowatts, the 1.82 megawatts of the course.', step: 7 },
        { say: 'Check: 1656.25 minus 500, times 8 hours, gives back the 9250 kilowatt hours of the night.', step: 8 },
        { say: 'Your turn: the library again. Its battery capacity E max is 7920 kilowatt hours, and its panels produce from 9:00 to 15:00.', clear: true, show: 6 },
        { say: 'Size its P V array, step by step.', show: 7 },
        { say: 'Well done: 1320 kilowatts to charge, plus the 350 kilowatt load, plus 10 percent, gives 1837 kilowatts.' },
        { say: 'One more question on the idea.', show: 8 },
        { say: 'Right: during the sunny hours the panels must run the building and charge the battery at the same time.' },
        { say: 'To sum up: the charging power P charge is the energy to store divided by the sunny time T sun. The P V power P gen is 1 plus the margin m, times P charge plus the load power P load.', clear: true,
          show: { type: 'board', title: 'PV sizing', tex: S`P_{charge} = \frac{E_{max}}{T_{sun}},\qquad P_{gen} = (1 + m)\,(P_{charge} + P_{load})` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-diagram',
      title: 'Problem 1 — The network diagram of a school backup system',
      difficulty: 'core',
      examples: ['system-diagram'],
      statement: S`<p>A school builds a backup supply for its 230 V, 50 Hz network from rooftop PV panels and a battery. The battery voltage is the same as the DC-link voltage. A switch must be able to disconnect the school from the grid.</p>`,
      parts: [
        { label: '(a)', prompt: 'Which converter connects the PV panels to the DC link?', kind: 'choice', choices: ['an inverter (DC → AC)', 'a boost DC-DC converter', 'a rectifier (AC → DC)', 'a transformer'], answer: 1,
          hints: ['What does the PV give, and what does the DC link need?', 'PV gives a low DC voltage that changes with the sunlight; the DC link is a fixed, higher DC voltage.'] },
        { label: '(b)', prompt: 'How is the battery connected to the DC link?', kind: 'choice', choices: ['through an inverter', 'through a rectifier', 'directly, since the voltages are the same', 'through the grid transformer'], answer: 2,
          hints: ['The battery is DC, and so is the DC link.', 'A bidirectional DC-DC converter is only needed when the two voltages differ.'] },
        { label: '(c)', prompt: S`Which converter feeds the 230 V, 50 Hz bus from the DC link?`, kind: 'choice', choices: ['a rectifier', 'a boost DC-DC converter', 'a buck DC-DC converter', 'an inverter'], answer: 3,
          hints: ['DC in, AC out.', 'Lecture 6: the converter that builds AC from DC.'] },
        { label: '(d)', prompt: 'The grid fails. What does the switch do?', kind: 'choice', choices: ['It opens: the school runs as an island on the battery and the PV.', 'It closes, so the grid can keep the voltage.', 'It connects the PV straight to the loads.', 'Nothing; it is only used for maintenance.'], answer: 0,
          hints: ['The school must not feed the dead grid.', 'Disconnecting the building is called island operation.'] },
        { label: '(e)', prompt: S`The boost converter has $\eta_b = 0.97$ and the inverter $\eta_{inv} = 0.96$. Overall efficiency $\eta$ from the PV to the AC bus (as a number, e.g. 0.9).`, kind: 'numeric', answer: '0.97*0.96', tol: 0.001,
          hints: ['Efficiencies along a chain multiply.', S`$\eta = \eta_{inv}\,\eta_b$.`, S`$0.96\cdot 0.97$.`],
          walkthrough: [{ do: S`$\eta = \eta_{inv}\,\eta_b$`, why: 'Each converter passes on its efficiency times its input, so the overall efficiency is the product.' }, { do: S`$\eta = 0.96\cdot 0.97$`, why: 'Put in the two efficiencies.' }, { do: S`$\eta = 0.9312$`, why: 'About 93 % of the PV power reaches the bus.' }] },
        { label: '(f)', prompt: S`The PV delivers $P_{pv} = 250$ kW. AC power $P_{ac}$ reaching the bus, in kW.`, kind: 'numeric', answer: '0.9312*250', tol: 0.001,
          hints: [S`$P_{ac} = \eta\,P_{pv}$.`, S`$0.9312\cdot 250$.`],
          walkthrough: [{ do: S`$P_{ac} = \eta_{inv}\,\eta_b\,P_{pv}$`, why: 'The chain from (e).' }, { do: S`$P_{ac} = 0.9312\cdot 250$`, why: 'Put in the overall efficiency and the PV power.' }, { do: S`$P_{ac} = 232.8$ kW`, why: S`The converters turn $250 - 232.8 = 17.2$ kW into heat.` }] },
        { label: '(g)', kind: 'writeup', prompt: 'Draw the network diagram of the school backup system with converter symbols and the grid switch (on paper or as a sketch), and describe each link in one sentence.',
          solution: [
            { type: 'text', html: S`<p>PV → boost DC-DC converter (=/=) → DC link; the battery sits directly on the DC link (same voltage); DC link → inverter (=/~) → 230 V, 50 Hz bus with the loads; the bus connects to the grid through a switch and a transformer. During an outage the switch opens and the school runs as an island.</p>` },
            { type: 'figure', svg: SYS_SVG, caption: 'Model diagram (the same structure as the hospital in Exercise 6).' },
          ] },
      ],
    },
    {
      id: 'a2-battery',
      title: 'Problem 2 — Battery capacity of a sports centre',
      difficulty: 'core',
      examples: ['battery-sizing'],
      statement: S`<p>A sports centre has the daily load profile in the figure: 400 kW from 0:00 to 7:00, 600 kW from 7:00 to 17:00, 900 kW from 17:00 to 21:00 and 400 kW from 21:00 to 24:00. Its backup battery must carry one full day. Add a 25 % margin to the capacity and a 15 % margin to the maximum discharge power.</p>`,
      blocks: [{ type: 'figure', svg: A2_SVG, caption: 'Daily load of the sports centre.' }],
      parts: [
        { label: '(a)', prompt: S`Daily energy $E_{day}$, in kWh.`, kind: 'numeric', answer: '13600', tol: 0.001,
          hints: ['Area under the curve: height times width for each block, then add.', 'The widths are 7 h, 10 h, 4 h and 3 h.', S`$400\cdot 7 + 600\cdot 10 + 900\cdot 4 + 400\cdot 3$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We add the rectangles of the profile, height times width, block by block.</p>` },
            { type: 'derive', colors: EN, steps: [
              { kind: 'calc', label: 'Widths of the four blocks', from: S`E_{day} = 400\cdot(7 - 0) + 600\cdot(17 - 7) + 900\cdot(21 - 17) + 400\cdot(24 - 21)`, to: S`E_{day} = 400\cdot 7 + 600\cdot 10 + 900\cdot 4 + 400\cdot 3`, why: S`$E_{day} = \sum_k P_k\,\Delta t_k$.` },
              { kind: 'calc', label: 'Multiply each block', to: S`E_{day} = 2800 + 6000 + 3600 + 1200`, why: 'kW times h gives kWh.' },
              { kind: 'result', label: 'Add', to: S`E_{day} = 13600\text{ kWh}`, why: 'The energy of one day.' },
            ] },
          ] },
        { label: '(b)', prompt: S`Battery capacity $E_{max}$ with the 25 % margin, in kWh.`, kind: 'numeric', answer: '1.25*13600', tol: 0.001,
          hints: [S`$E_{max} = (1 + m)\,E_{day}$.`, S`$m = 0.25$, so the factor is $1.25$.`],
          walkthrough: [{ do: S`$E_{max} = (1 + m)\,E_{day}$`, why: 'The daily energy plus a share m of it.' }, { do: S`$E_{max} = (1 + 0.25)\cdot 13600 = 1.25\cdot 13600$`, why: 'Put in the margin and the energy from (a).' }, { do: S`$E_{max} = 17000$ kWh $= 17$ MWh`, why: S`Check: $17000 - 13600 = 3400 = 0.25\cdot 13600$.` }] },
        { label: '(c)', prompt: S`Maximum discharge power $P_{max}$ with the 15 % margin, in kW.`, kind: 'numeric', answer: '1.15*900', tol: 0.001,
          hints: ['The battery must deliver the highest power in the profile.', S`$P_{max} = (1 + m_P)\,P_{peak}$ with $P_{peak} = 900$ kW.`],
          walkthrough: [{ do: S`$P_{peak} = 900$ kW`, why: 'The evening block is the highest.' }, { do: S`$P_{max} = (1 + 0.15)\cdot 900 = 1.15\cdot 900$`, why: 'Add the 15 % margin.' }, { do: S`$P_{max} = 1035$ kW`, why: S`Check: $1035 - 900 = 135 = 0.15\cdot 900$.` }] },
      ],
    },
    {
      id: 'a3-pv',
      title: 'Problem 3 — The PV array of the sports centre',
      difficulty: 'core',
      examples: ['pv-sizing'],
      statement: S`<p>The sports centre of Problem 2 has a battery of $E_{max} = 17000$ kWh. Its PV panels produce from 7:00 to 17:00 (figure), while the centre draws 600 kW. The battery must be charged during these hours while the centre is supplied. Add a 10 % margin to the PV power.</p>`,
      blocks: [{ type: 'figure', svg: A3_SVG, caption: 'PV output of the sports centre.' }],
      parts: [
        { label: '(a)', prompt: S`Charging power $P_{charge}$, in kW.`, kind: 'numeric', answer: '17000/10', tol: 0.001,
          hints: [S`$P_{charge} = E_{max}/T_{sun}$.`, S`$T_{sun} = 17 - 7 = 10$ h.`],
          walkthrough: [{ do: S`$T_{sun} = 17 - 7 = 10$ h`, why: 'The length of the sunny window.' }, { do: S`$P_{charge} = \dfrac{E_{max}}{T_{sun}} = \dfrac{17000}{10}$`, why: 'The power that fills the battery in exactly T_sun.' }, { do: S`$P_{charge} = 1700$ kW`, why: 'kWh divided by h gives kW.' }] },
        { label: '(b)', prompt: S`PV power $P_{gen}$ with the 10 % margin, in kW.`, kind: 'numeric', answer: '1.1*(1700+600)', tol: 0.001,
          hints: ['During the sunny hours the PV also supplies the centre.', S`$P_{gen} = (1 + m)\,(P_{charge} + P_{load})$.`, S`$1.1\cdot(1700 + 600)$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We put the charging power and the load into the PV formula.</p>` },
            { type: 'derive', colors: PV, steps: [
              { kind: 'sub', label: 'Put in the values', from: S`P_{gen} = (1 + \T{m-x}{m})(\T{C-x}{P_{charge}} + \T{L-x}{P_{load}})\qquad m = \T{m-1}{0.1},\ P_{charge} = \T{C-1}{1700},\ P_{load} = \T{L-1}{600}`, to: S`P_{gen} = (1 + \T{m-1}{0.1})(\T{C-1}{1700} + \T{L-1}{600})`, arrows: { 'm-1': '', 'C-1': '', 'L-1': '' }, why: 'From the energy balance over the sunny hours.' },
              { kind: 'calc', label: S`$1 + 0.1 = 1.1$`, to: S`P_{gen} = 1.1\cdot(1700 + 600)`, why: 'The first bracket.' },
              { kind: 'calc', label: S`$1700 + 600 = 2300$`, to: S`P_{gen} = 1.1\cdot 2300`, why: S`The PV power without margin, $P_0$.` },
              { kind: 'result', label: S`$1.1\cdot 2300$`, to: S`P_{gen} = 2530\text{ kW}`, why: S`Check: $(2300 - 600)\cdot 10 = 17000$ kWh, the full battery.` },
            ] },
          ] },
        { label: '(c)', prompt: S`Lighter design: the energy $E_{night}$ of the hours without sun (17:00 to 7:00), in kWh.`, kind: 'numeric', answer: '900*4+400*3+400*7', tol: 0.001,
          hints: ['Only the blocks outside 7:00–17:00 count.', S`17–21 h at 900 kW, 21–24 h at 400 kW, 0–7 h at 400 kW.`, S`$900\cdot 4 + 400\cdot 3 + 400\cdot 7$.`],
          walkthrough: [{ do: S`$E_{night} = 900\cdot(21 - 17) + 400\cdot(24 - 21) + 400\cdot(7 - 0)$`, why: 'The blocks without sun.' }, { do: S`$E_{night} = 3600 + 1200 + 2800$`, why: 'Multiply each block.' }, { do: S`$E_{night} = 7600$ kWh`, why: 'Add.' }] },
        { label: '(d)', prompt: S`Lighter design: PV power $P_{gen} = (1 + m)\,(E_{night}/T_{sun} + P_{load})$, in kW.`, kind: 'numeric', answer: '1.1*(7600/10+600)', tol: 0.001,
          hints: [S`$E_{night}/T_{sun} = 7600/10$.`, S`$1.1\cdot(760 + 600)$.`],
          walkthrough: [{ do: S`$P_{charge} = 7600/10 = 760$ kW`, why: 'The night energy stored in 10 sunny hours.' }, { do: S`$P_{gen} = 1.1\cdot(760 + 600) = 1.1\cdot 1360$`, why: 'Add the load, then the margin.' }, { do: S`$P_{gen} = 1496$ kW`, why: S`Check: $(1360 - 600)\cdot 10 = 7600$ kWh.` }] },
      ],
    },
    {
      id: 'a4-clinic',
      title: 'Problem 4 — Exam style: backup sizing for a clinic',
      difficulty: 'exam',
      examples: ['battery-sizing', 'pv-sizing'],
      statement: S`<p>A clinic has the daily load profile in the figure: 300 kW from 0:00 to 8:00, 500 kW from 8:00 to 16:00, 700 kW from 16:00 to 20:00 and 300 kW from 20:00 to 24:00. Its PV panels produce from 8:00 to 16:00. Size the battery for one full day with a 20 % margin on the capacity and a 10 % margin on the discharge power, and size the PV so that the battery is fully charged during the sunny hours while the clinic is supplied, with a 10 % margin.</p>`,
      blocks: [{ type: 'figure', svg: A4_SVG, caption: 'Daily load of the clinic.' }],
      parts: [
        { label: '(a)', prompt: S`Daily energy $E_{day}$, in kWh.`, kind: 'numeric', answer: '300*8+500*8+700*4+300*4', tol: 0.001,
          hints: ['Height times width for each block, then add.', 'Widths: 8 h, 8 h, 4 h, 4 h.'],
          walkthrough: [{ do: S`$E_{day} = 300\cdot 8 + 500\cdot 8 + 700\cdot 4 + 300\cdot 4$`, why: 'Each block of the profile.' }, { do: S`$E_{day} = 2400 + 4000 + 2800 + 1200$`, why: 'Multiply.' }, { do: S`$E_{day} = 10400$ kWh`, why: 'Add.' }] },
        { label: '(b)', prompt: S`Battery capacity $E_{max}$, in kWh.`, kind: 'numeric', answer: '1.2*10400', tol: 0.001,
          hints: [S`$E_{max} = (1 + m)\,E_{day}$.`, S`$1.2\cdot 10400$.`],
          walkthrough: [{ do: S`$E_{max} = (1 + 0.2)\cdot 10400$`, why: '20 % margin.' }, { do: S`$E_{max} = 1.2\cdot 10400$`, why: S`$1 + 0.2 = 1.2$.` }, { do: S`$E_{max} = 12480$ kWh`, why: S`Check: $12480 - 10400 = 2080 = 0.2\cdot 10400$.` }] },
        { label: '(c)', prompt: S`Maximum discharge power $P_{max}$, in kW.`, kind: 'numeric', answer: '1.1*700', tol: 0.001,
          hints: ['The highest block of the profile, plus the margin.', S`$1.1\cdot 700$.`],
          walkthrough: [{ do: S`$P_{peak} = 700$ kW`, why: 'The 16:00–20:00 block.' }, { do: S`$P_{max} = 1.1\cdot 700$`, why: '10 % margin.' }, { do: S`$P_{max} = 770$ kW`, why: S`Check: $770 - 700 = 70 = 0.1\cdot 700$.` }] },
        { label: '(d)', prompt: S`Charging power $P_{charge}$, in kW.`, kind: 'numeric', answer: '12480/8', tol: 0.001,
          hints: [S`$T_{sun} = 16 - 8 = 8$ h.`, S`$P_{charge} = E_{max}/T_{sun}$.`],
          walkthrough: [{ do: S`$T_{sun} = 8$ h`, why: '8:00 to 16:00.' }, { do: S`$P_{charge} = 12480/8$`, why: 'Capacity over the sunny time.' }, { do: S`$P_{charge} = 1560$ kW`, why: 'kWh / h = kW.' }] },
        { label: '(e)', prompt: S`PV power $P_{gen}$, in kW.`, kind: 'numeric', answer: '1.1*(1560+500)', tol: 0.001,
          hints: ['The load during the sunny hours is 500 kW.', S`$P_{gen} = (1 + m)\,(P_{charge} + P_{load})$.`],
          walkthrough: [{ do: S`$P_0 = 1560 + 500 = 2060$ kW`, why: 'Charging plus the load during the sunny hours.' }, { do: S`$P_{gen} = 1.1\cdot 2060$`, why: '10 % margin.' }, { do: S`$P_{gen} = 2266$ kW`, why: S`Check: $(2060 - 500)\cdot 8 = 12480$ kWh.` }] },
        { label: '(f)', kind: 'writeup', prompt: 'Explain in two or three sentences why the PV power must be larger than the charging power, and what the margins protect against.',
          solution: S`<p>While the sun shines the PV must supply the clinic's load <b>and</b> charge the battery at the same time; only the surplus above the load reaches the battery, so $P_{gen}$ is at least $P_{charge} + P_{load}$. The margins cover what the simple energy balance leaves out: converter losses (efficiencies below 1), battery ageing and the reserve that keeps it from being emptied completely, and days with less sun than planned.</p>` },
      ],
    },
  ],
};
