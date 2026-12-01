// Power Electronics 1 (EE.PEE.210) — Lecture 1: Fundamentals of power electronics, and Exercise 1, question 1.
// Numbers computed in the scratchpad (pe-l1/pe-l1-numbers.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes).
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const indH = (x, y) => `M${x} ${y}h10a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0h10`;
const indV = (x, y, s = 1) => `M${x} ${y}v10a5 5 0 0 ${s} 0 10a5 5 0 0 ${s} 0 10a5 5 0 0 ${s} 0 10a5 5 0 0 ${s} 0 10v10`;
const txt = (x, y, s, cls = 'sch-t', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const box = (x, y, w, h, label, cls = 'sch') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${txt(x + w / 2, y + h / 2 + 5, label)}`;
// an arrow from (x1,y1) to (x2,y2) with an open head at the end (both = heads at both ends)
function arr(x1, y1, x2, y2, cls = 'sch', both = false) {
  const head = (xa, ya, xb, yb) => {
    const a = Math.atan2(yb - ya, xb - xa), p = (da) => `${(xb - 9 * Math.cos(a + da)).toFixed(1)} ${(yb - 9 * Math.sin(a + da)).toFixed(1)}`;
    return `M${p(0.45)}L${xb} ${yb}L${p(-0.45)}`;
  };
  return `<path class="${cls}" d="M${x1} ${y1}L${x2} ${y2}${head(x1, y1, x2, y2)}${both ? head(x2, y2, x1, y1) : ''}"/>`;
}

// Energy conversion: four ways to move a load (slide 4).
const ERA_SVG = `<svg viewBox="0 0 560 200" role="img" aria-label="Energy conversion in four vehicles: a cart (food, horse, motion), a ship (wind, sail, motion), a truck (diesel, engine, motion) and an electric car (battery, converter, motor, motion).">
  ${txt(10, 35, 'cart', 'sch-m', 'start')}${txt(110, 35, 'food')}${arr(150, 30, 190, 30)}${txt(230, 35, 'horse')}${arr(270, 30, 430, 30)}${txt(480, 35, 'motion')}
  ${txt(10, 80, 'ship', 'sch-m', 'start')}${txt(110, 80, 'wind')}${arr(150, 75, 190, 75)}${txt(230, 80, 'sail')}${arr(270, 75, 430, 75)}${txt(480, 80, 'motion')}
  ${txt(10, 125, 'truck', 'sch-m', 'start')}${txt(110, 125, 'diesel')}${arr(150, 120, 190, 120)}${txt(230, 125, 'engine')}${arr(270, 120, 430, 120)}${txt(480, 125, 'motion')}
  ${txt(10, 175, 'car', 'sch-m', 'start')}${txt(110, 175, 'battery')}${arr(150, 170, 180, 170)}${box(182, 154, 100, 32, 'converter', 'hot')}${arr(284, 170, 314, 170)}${txt(352, 175, 'motor')}${arr(390, 170, 430, 170)}${txt(480, 175, 'motion')}
</svg>`;

// Traditional (one-way) and modern (two-way) power system (slide 5).
const GRID_SVG = `<svg viewBox="0 0 600 240" role="img" aria-label="Left: the traditional power system, generation to transmission to distribution to customers, power flowing one way. Right: the modern power system, a main grid with wind and solar feeding in, storage exchanging power both ways, and homes, industry and electric vehicle charging drawing power.">
  ${box(30, 10, 130, 30, 'generation')}${arr(95, 40, 95, 62)}${box(30, 64, 130, 30, 'transmission')}${arr(95, 94, 95, 116)}${box(30, 118, 130, 30, 'distribution')}${arr(95, 148, 95, 170)}${box(30, 172, 130, 30, 'customers')}
  ${txt(95, 228, 'one way', 'sch-m')}
  ${box(395, 105, 70, 32, 'grid', 'hot')}
  ${txt(315, 40, 'wind')}${arr(330, 48, 392, 103)}${txt(545, 40, 'solar')}${arr(530, 48, 468, 103)}
  ${txt(430, 30, 'homes')}${arr(430, 103, 430, 40)}
  ${txt(315, 205, 'EV')}${arr(392, 139, 330, 192)}${txt(545, 205, 'storage')}${arr(468, 139, 530, 192, 'sch', true)}
  ${txt(430, 220, 'industry')}${arr(430, 139, 430, 204)}
  ${txt(430, 236, 'two-way', 'sch-m')}
</svg>`;

// The two mismatches of slide 8.
const PROBLEM_SVG = `<svg viewBox="0 0 540 150" role="img" aria-label="Two problems: an AC grid feeding a DC laptop through an unknown box, and a DC battery feeding an AC motor through an unknown box.">
  ${box(10, 20, 120, 34, 'AC grid')}${arr(132, 37, 200, 37)}${box(202, 20, 120, 34, '?', 'hot')}${arr(324, 37, 392, 37)}${box(394, 20, 130, 34, 'DC laptop')}
  ${box(10, 96, 120, 34, 'DC battery')}${arr(132, 113, 200, 113)}${box(202, 96, 120, 34, '?', 'hot')}${arr(324, 113, 392, 113)}${box(394, 96, 130, 34, 'AC motor')}
</svg>`;

// Source → converter → load, with heat (slide 10).
const BLOCK_SVG = `<svg viewBox="0 0 520 190" role="img" aria-label="Power flows from a source into a power electronic converter and out to a load; the input power P_in enters, the output power P_out leaves to the load, and the power loss P_loss leaves the converter as heat.">
  <circle class="sch" cx="50" cy="70" r="24"/>${txt(50, 112, 'Source')}
  ${arr(76, 70, 168, 70, 'hot')}${txt(120, 58, 'P_in', 'ca')}
  ${box(170, 40, 180, 60, 'Converter')}
  ${arr(352, 70, 442, 70, 'hot')}${txt(398, 58, 'P_out', 'ca')}
  <circle class="sch" cx="468" cy="70" r="24"/>${txt(468, 112, 'Load')}
  ${arr(215, 102, 215, 150, 'hot2')}${arr(245, 102, 245, 150, 'hot2')}${arr(275, 102, 275, 150, 'hot2')}${arr(305, 102, 305, 150, 'hot2')}
  ${txt(260, 176, 'Heat', 'cb')}${txt(360, 140, 'P_loss', 'cb', 'start')}
</svg>`;

// The conversion square (slides 11–12).
const SQUARE_SVG = `<svg viewBox="0 0 580 250" role="img" aria-label="The four conversion schemes: AC to DC is a rectifier, DC to AC is an inverter, DC to DC is a buck-boost converter, AC to AC is a cycloconverter.">
  ${box(110, 20, 60, 30, 'AC')}${box(410, 20, 60, 30, 'DC')}${box(110, 190, 60, 30, 'AC')}${box(410, 190, 60, 30, 'DC')}
  ${arr(172, 35, 408, 35, 'hot')}${txt(290, 25, 'Rectifier')}
  ${arr(408, 205, 172, 205, 'hot')}${txt(290, 240, 'Inverter')}
  ${arr(140, 52, 140, 188, 'hot', true)}<text class="sch-t" x="122" y="120" text-anchor="middle" transform="rotate(-90 122 120)">Cycloconverter</text>
  ${arr(440, 52, 440, 188, 'hot', true)}<text class="sch-t" x="466" y="120" text-anchor="middle" transform="rotate(-90 466 120)">Buck-Boost</text>
  ${txt(290, 125, 'power conversion', 'sch-m')}
</svg>`;

// War of currents: Edison's DC versus Tesla and Westinghouse's AC with transformers (slide 15).
const xfmr = (x, y) => `<circle class="sch" cx="${x - 7}" cy="${y}" r="12"/><circle class="sch" cx="${x + 7}" cy="${y}" r="12"/>`;
const gen = (x, y) => `<circle class="sch" cx="${x}" cy="${y}" r="18"/>${txt(x, y + 5, 'G')}`;
const lamp = (x, y) => `<circle class="sch" cx="${x}" cy="${y}" r="14"/><path class="sch" d="M${x - 10} ${y - 10}L${x + 10} ${y + 10}M${x + 10} ${y - 10}L${x - 10} ${y + 10}"/>`;
const WAR_SVG = `<svg viewBox="0 0 600 220" role="img" aria-label="Top: Edison's DC system, a generator, one long low-voltage line with high loss, lamps at the end. Bottom: Tesla and Westinghouse's AC system, a generator, a step-up transformer, a long high-voltage line with low loss, a step-down transformer, then the lamps.">
  ${txt(10, 22, 'Edison: DC', 'sch-t', 'start')}
  ${gen(50, 60)}<path class="sch" d="M68 60H536"/>${lamp(550, 60)}
  ${arr(220, 66, 220, 92, 'hot2')}${arr(300, 66, 300, 92, 'hot2')}${arr(380, 66, 380, 92, 'hot2')}${txt(300, 50, 'high loss', 'cb')}
  ${txt(10, 132, 'Tesla, Westinghouse: AC', 'sch-t', 'start')}
  ${gen(50, 175)}<path class="sch" d="M68 175H101M127 175H453M479 175H536"/>${xfmr(114, 175)}${xfmr(466, 175)}${lamp(550, 175)}
  ${txt(114, 210, 'step up', 'sch-m')}${txt(466, 210, 'step down', 'sch-m')}${txt(290, 165, 'high voltage, low loss', 'ca')}
</svg>`;

// Timeline (slides 15–18).
const EVENTS = [[40, '1880s', 'AC vs DC'], [110, '1902', 'mercury arc'], [180, '1926', 'thyratron'], [250, '1947', 'transistor'], [320, '1957', 'SCR'], [390, '1960', 'MOSFET'], [460, '1982', 'IGBT'], [545, '2010', 'GaN, SiC']];
const TIMELINE_SVG = `<svg viewBox="0 0 620 130" role="img" aria-label="Timeline: 1880s war of currents AC versus DC, 1902 mercury arc rectifier, 1926 thyratron, 1947 point-contact transistor, 1957 SCR, 1960 MOSFET, 1982 IGBT, from 2010 wide bandgap GaN and SiC.">
  ${arr(15, 60, 605, 60)}
  ${EVENTS.map(([x, y, n], i) => `<path class="sch" d="M${x} 54v12"/>${txt(x, 45, y)}${txt(x, i % 2 ? 108 : 86, n, 'sch-m')}`).join('')}
</svg>`;

// Converter components (slide 19).
const CX = [55, 160, 265, 370, 475, 590];
const COMP_SVG = `<svg viewBox="0 0 660 170" role="img" aria-label="Converter components. Active: the transistor, a controlled switch. Passive: diode, resistor, inductor, capacitor, transformer. The transistor and the diode are the semiconductor devices.">
  ${txt(55, 24, 'active', 'ca')}${txt(400, 24, 'passive', 'cb')}<path class="dim" d="M115 32H650"/>
  <path class="sch" d="M25 70h18M67 70h18"/><circle class="sch" cx="45" cy="70" r="3"/><circle class="sch" cx="65" cy="70" r="3"/><path class="sch" d="M45 70L66 57"/>
  <path class="sch" d="M130 70h18M166 60v20M166 70h24"/><path class="sch" d="M148 60L148 80L166 70Z"/>
  <path class="sch" d="${resH(CX[2] - 30, 70)}"/>
  <path class="sch" d="${indH(CX[3] - 30, 70)}"/>
  <path class="sch" d="M445 70h25M470 58v24M480 58v24M480 70h25"/>
  <path class="sch" d="${indV(CX[5] - 14, 40)} ${indV(CX[5] + 14, 40, 0)}M${CX[5] - 3} 48v44M${CX[5] + 3} 48v44"/>
  ${['transistor', 'diode', 'resistor', 'inductor', 'capacitor', 'transformer'].map((n, i) => txt(CX[i], 120, n)).join('')}
  <path class="dim" d="M20 130v8H195v-8"/>${txt(108, 160, 'semiconductor devices', 'sch-m')}
</svg>`;

// Power scale from µW to GW (slide 21), log axis.
const lx = (p) => 40 + (Math.log10(p) + 6) * 34;
const APPS = [[1e-6, 'sensors, IoT'], [1e-3, 'implants'], [1e1, 'chargers'], [5e4, 'EVs'], [5e6, 'wind, solar'], [2e7, 'drives'], [5e8, 'STATCOM'], [2e9, 'HVDC']];
const SCALE_SVG = `<svg viewBox="0 0 620 215" role="img" aria-label="Power scale on a logarithmic axis from microwatts to gigawatts: energy harvesting sensors 1 microwatt, implants 1 milliwatt, chargers 10 watts, electric vehicles 50 kilowatts, wind and solar inverters 5 megawatts, industrial drives 20 megawatts, STATCOM 500 megawatts, HVDC links 2 gigawatts.">
  ${arr(30, 180, 600, 180)}
  ${[[-6, 'µW'], [-3, 'mW'], [0, 'W'], [3, 'kW'], [6, 'MW'], [9, 'GW']].map(([e, u]) => `<path class="sch" d="M${lx(10 ** e)} 175v10"/>${txt(lx(10 ** e), 202, u)}`).join('')}
  ${APPS.map(([p, n], i) => { const x = lx(p).toFixed(1), y = 162 - 20 * i; return `<path class="grid" d="M${x} ${y}V180"/><circle class="fa" cx="${x}" cy="${y}" r="4"/>${i < 4 ? txt(Number(x) + 8, y + 5, n, 'sch-t', 'start') : txt(Number(x) - 8, y + 5, n, 'sch-t', 'end')}`; }).join('')}
</svg>`;

// Power flow through an electric car (slides 24–25, Exercise 1 g).
const EV_SVG = `<svg viewBox="0 0 600 190" role="img" aria-label="Electric car: the AC grid feeds the charger (AC to DC), which fills the DC battery; the inverter (DC to AC) drives the AC motor; a DC-DC converter feeds the 12 V systems.">
  ${box(5, 30, 80, 32, 'grid')}${arr(87, 46, 115, 46)}${box(117, 30, 100, 32, 'charger', 'hot')}${arr(219, 46, 247, 46)}${box(249, 30, 90, 32, 'battery')}${arr(341, 46, 369, 46)}${box(371, 30, 100, 32, 'inverter', 'hot')}${arr(473, 46, 501, 46)}${box(503, 30, 90, 32, 'motor')}
  ${txt(45, 82, 'AC', 'sch-m')}${txt(294, 82, 'DC', 'sch-m')}${txt(548, 82, 'AC', 'sch-m')}
  ${arr(294, 88, 294, 112)}${box(244, 114, 100, 32, 'DC-DC', 'hot')}${arr(294, 148, 294, 160)}${txt(294, 182, '12 V systems')}
</svg>`;

// Lecture-only waveform plots: the converter's output as the conversion is switched on (m from 0 to 1).
const morph = (title, out, input) => ({ type: 'widget', name: 'plot', config: {
  title,
  functions: [{ expr: input, label: 'input', dash: true }, { expr: out, label: 'output' }],
  params: { m: { min: 0, max: 1, value: 0, step: 0.01, label: 'conversion' } },
  xlim: [0, 2], ylim: [-1.4, 1.4], xlabel: 'time',
} });
const AC = 'sin(2*pi*x)';

const EFF = { Pi: 1, Po: 2, Pl: 3, eta: 4, n: 8 };
const LINE = { Pl: 1, I: 2, R: 3, P: 4, V: 5, VR: 6, n: 8 };

export default {
  id: 'pe-l1',
  number: 1,
  part: 'pe-basics',
  title: 'Lecture 1: Fundamentals of power electronics',
  summary: 'Energy conversion and the evolving power system, DC and AC sources and loads, what power electronics is (source, converter, load and heat; efficiency and power loss), the four conversion schemes, the history from the war of currents to wide bandgap devices (line loss and why the grid is AC), converter components, the power range and the applications. Follows Lecture 1 and Exercise 1, question 1.',
  intro: S`<p>Power electronics converts, controls and manages the flow of electrical power. This module follows Lecture 1: why conversion is needed (sources and loads come as DC or AC), what a converter does and what it loses as heat, the four conversion schemes, how the field grew from the war of currents, what a converter is built from, and where converters are used, from microwatt sensors to gigawatt HVDC links.</p>
<p>The assignments mirror Exercise 1, question 1 (a–g), plus two short calculations: converter efficiency and the line loss that made the grid AC.</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'sources-loads',
      title: 'Energy conversion, sources and loads',
      blocks: [
        { type: 'text', html: S`<p>Every machine that moves something converts energy: a horse turns food into work, a sail turns wind into push, a diesel engine burns fuel. An electric car uses electrical energy from a battery, passed through a <b>converter</b> to a motor. Electrical energy is <b>convenient, reversible, versatile and effective</b>, which is why more and more of the world runs on it.</p>` },
        { type: 'figure', svg: ERA_SVG, caption: 'Energy conversion: four ways to move a load. Only the electric car needs a power electronic converter.' },
        { type: 'figure', svg: GRID_SVG, caption: 'The traditional power system (left) carries power one way, from big plants to customers. The modern system (right) has wind and solar feeding in, storage that charges and discharges, and EV charging: power flows both ways, through converters.' },
        { type: 'callout', kind: 'def', title: 'DC and AC sources', html: S`<p><b>Direct current (DC):</b> current flows in one direction at a constant voltage. Photovoltaics (PV), fuel cells and batteries produce DC.</p><p><b>Alternating current (AC):</b> current periodically reverses direction and the voltage alternates in polarity. Synchronous generators produce AC at a constant frequency of 50 Hz (Europe) or 60 Hz (US).</p>` },
        { type: 'widget', name: 'plot', config: {
          title: 'A DC source and an AC source',
          functions: [{ expr: '1+0*x', label: 'DC source' }, { expr: 'sin(2*pi*f*x)', label: 'AC source' }],
          params: { f: { min: 10, max: 60, value: 50, step: 1, label: 'frequency $f$ (Hz)' } },
          xlim: [0, 0.04], ylim: [-1.4, 1.4], xlabel: 't (s)',
          readout: 'One period of the AC source lasts {{1000/f}} ms.',
        } },
        { type: 'table', head: ['Load', 'Kind', 'Supply'], rows: [
          ['Phone charger', 'DC', '3–6 V DC'],
          ['Laptop charger', 'DC', '12 V DC'],
          ['Electric fan', 'AC', '220–240 V, 50 Hz (EU); 110–120 V, 60 Hz (US)'],
          ['Refrigerator', 'AC', '220–240 V, 50 Hz (EU); 110–120 V, 60 Hz (US)'],
          ['Electric motor with speed control', 'AC', 'AC of <b>variable frequency</b>'],
        ] },
        { type: 'figure', svg: PROBLEM_SVG, caption: 'The two problems of Lecture 1: run a DC load from the AC grid, and run an AC motor from a DC battery. The box is a power electronic converter.' },
        { type: 'steps', title: 'Exercise 1 (a): why is the conversion between AC and DC necessary?', steps: [
          { do: S`The grid is AC: three-phase, $50$ Hz, $230$ V at the socket.`, why: 'Historical development: the power system was built on AC generators and transformers.' },
          { do: 'Many applications are AC: electric machines, lighting, heating.', why: 'They were designed for the AC grid that feeds them.' },
          { do: 'Many sources and loads are DC: batteries, PV panels, all electronics.', why: 'Electrochemistry and semiconductors work with one current direction.' },
          { do: S`Source format $\neq$ load format $\Rightarrow$ a converter is needed in between.`, why: 'Converting between AC and DC lets every source be integrated with every consumer.' },
        ] },
        { type: 'quiz', question: 'Which of these is a DC source?', choices: ['A photovoltaic (PV) panel', 'A synchronous generator', 'An electric fan', 'A refrigerator'], answer: 0,
          explain: 'PV panels, fuel cells and batteries produce DC. A synchronous generator produces AC; a fan and a fridge are AC loads.' },
        { type: 'guided', title: 'Your turn: a solar cabin', problem: S`A cabin has a PV panel on the roof and a fridge whose compressor motor is rated $230$ V AC, $50$ Hz. What kind of conversion must sit between them?`, steps: [
          { prompt: 'What does the PV panel produce?', ask: { kind: 'choice', choices: ['DC', 'AC'], answer: 0 }, hint: 'PV panels belong to the same family as batteries and fuel cells.', reveal: 'DC: current in one direction at a constant voltage.' },
          { prompt: 'What does the fridge compressor motor need?', ask: { kind: 'choice', choices: ['DC', 'AC'], answer: 1 }, hint: 'Motors in fans and fridges are fed from the socket.', reveal: S`AC, $230$ V, $50$ Hz.` },
          { prompt: 'So which conversion is needed?', ask: { kind: 'choice', choices: ['AC to DC', 'DC to AC', 'DC to DC', 'AC to AC'], answer: 1 }, hint: 'From what the source gives to what the load needs.', reveal: S`DC $\to$ AC.` },
          { prompt: 'Conclusion:', show: 'A power electronic converter from DC to AC sits between the panel and the fridge. The next lessons name it: an inverter.' },
        ], finale: 'Source format, load format, and the converter in between: the question to ask for every system in this course.' },
        { type: 'blanks', items: [
          { html: 'Photovoltaics, fuel cells and batteries produce [[]] voltage.', answers: ['DC|direct current|direct'] },
          { html: 'Synchronous generators in Europe produce AC at a constant [[]] Hz.', answers: [{ num: 50 }] },
          { html: 'A laptop charger supplies about [[]] V DC.', answers: [{ num: 12 }] },
          { html: 'To control its speed, an electric motor needs AC of [[]] frequency.', answers: ['variable|adjustable|changing'] },
          { html: 'In the traditional power system power flows in [[]] direction; in the modern one it flows both ways.', answers: ['one|a single|single'] },
        ] },
      ],
      lecture: [
        { say: 'Four ways to move a load: a horse and cart, a sailing ship, a diesel truck and an electric car. Each one converts energy from one form into motion.', show: 1 },
        { say: 'The horse turns food into work, the sail turns wind into push, and the truck burns diesel in an engine. The electric car is different: a battery feeds a converter, and the converter drives a motor.',
          write: { html: 'electric car: battery → <b>converter</b> → motor' } },
        { say: 'That converter is what this course is about. Electrical energy wins because it is convenient, reversible, versatile and effective.',
          write: { html: 'electrical energy: convenient, reversible, versatile, effective' } },
        { say: 'The power system is changing too. On the left, the traditional system: generation, transmission, distribution, and customers at the end. Power flows one way.', clear: true, show: 2 },
        { say: 'On the right, the modern system: wind and solar feed in, storage takes power and gives it back, and electric cars charge. Power flows both ways, and every one of those connections needs a converter.',
          write: { html: 'modern grid: two-way flow, a converter at every connection' } },
        { say: 'Sources come in two kinds. The flat line is a DC source: the current flows in one direction at a constant voltage. Solar panels, fuel cells and batteries are DC sources.', clear: true, show: 4 },
        { say: 'The wave is an AC source: the current reverses direction periodically, and the voltage alternates in polarity. Synchronous generators make it at a constant frequency f of 50 hertz in Europe.',
          write: S`f = 50\ \text{Hz (Europe)}` },
        { say: 'In the US the frequency f is 60 hertz. Watch the wave squeeze together as the frequency f rises.', set: { f: 60 } },
        { say: 'Loads come in the same two kinds. Most consumer electronics are DC loads: a phone charger gives about 3 to 6 volts DC, a laptop charger about 12 volts DC.', clear: true, show: 5 },
        { say: 'Electric motors, in a fan or a fridge, are AC loads: 220 to 240 volts at 50 hertz in Europe, or 110 to 120 volts at 60 hertz in the US.',
          write: { html: 'AC loads: motors (fan, fridge)' } },
        { say: 'And one detail matters a lot: to change its speed, a motor needs AC of variable frequency, not just the fixed 50 hertz of the socket.',
          write: { html: 'speed control: <b>variable</b> frequency' } },
        { say: 'Now the problem. How do you run a DC load, such as a laptop, from the AC grid? And how do you spin an AC motor from a DC battery?', clear: true, show: 6 },
        { say: 'The answer is the box with the question mark: a power electronic converter, which turns AC into DC, or DC into AC.',
          write: { html: '? = a power electronic converter' } },
        { say: 'Exercise 1 asks why the conversion between AC and DC is necessary. Here is the reasoning, one step at a time. First, the grid is AC.', clear: true, show: 7, step: 0 },
        { say: 'Second, many applications are AC as well: electric machines, lighting and heating.', step: 1 },
        { say: 'Third, many sources and loads are DC: batteries, solar panels and all electronics.', step: 2 },
        { say: 'So the source and the load often do not match. Converting between AC and DC lets every source feed every consumer.', step: 3 },
        { say: 'Quick check on sources.', clear: true, show: 8 },
        { say: 'Right: a solar panel is a DC source, just like a battery or a fuel cell.' },
        { say: 'Your turn: a cabin with a solar panel and a fridge. Decide what each part gives or needs, one step at a time.', show: 9 },
        { say: 'Well done: DC in, AC out, so the cabin needs a DC to AC converter.' },
        { say: 'Now fill in the gaps from this lesson, and continue when you are done.', show: 10 },
        { say: 'Good. Every source and every load is either DC or AC.' },
        { say: 'To sum up: batteries, solar panels and fuel cells give DC; synchronous generators give AC at 50 or 60 hertz. Electronics want DC, motors want AC of variable frequency, so converters sit in between.', clear: true,
          show: { type: 'board', title: 'Sources and loads', html: '<b>DC</b>: battery, PV, fuel cell → electronics<br><b>AC</b>: generators, 50 or 60 Hz → motors (variable frequency)<br>mismatch → converter' } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'converter-efficiency',
      title: 'What power electronics is: conversion, losses and efficiency',
      blocks: [
        { type: 'callout', kind: 'def', title: 'Power electronics', html: S`<p>Power electronics is the application of electronic circuits to <b>convert, control and manage</b> the flow of electrical power from one form or level to another. Power converters perform the conversion. Heat losses are unavoidable but can be reduced.</p>` },
        { type: 'figure', svg: BLOCK_SVG, caption: S`A converter between a source and a load. The input power $P_{in}$ splits into the output power $P_{out}$ delivered to the load and the power loss $P_{loss}$, which leaves as heat.` },
        { type: 'table', head: ['A converter can change', 'From ↔ to', 'Example'], rows: [
          ['the system', 'AC ↔ DC', 'laptop charger: AC in, DC out'],
          ['the voltage level', 'LV ↔ HV', 'step 400 V DC down to 12 V DC'],
          ['the frequency', 'LF ↔ HF', 'grid 50 Hz to a motor at 120 Hz'],
        ] },
        { type: 'quiz', question: 'Which three things can a power converter change?', choices: ['Power, energy and charge', 'The system (AC/DC), the voltage level and the frequency', 'Resistance, capacitance and inductance', 'Only the voltage level'], answer: 1,
          explain: 'System (AC ↔ DC), voltage level (LV ↔ HV) and frequency (LF ↔ HF).' },
        { type: 'callout', kind: 'def', title: 'Energy balance and efficiency', html: S`<p>Power in = power out + heat: $P_{in} = P_{out} + P_{loss}$.</p><p>The <b>efficiency</b> is the share of the input that reaches the load: $\eta = \dfrac{P_{out}}{P_{in}}$, a number between 0 and 1 (often given in %).</p>` },
        { type: 'derive', symbolic: true, title: 'The power loss from the output power and the efficiency', colors: EFF, steps: [
          { kind: 'both', label: S`Both sides $\times P_{in}$`, from: S`\T{eta-1}{\eta} = \frac{\T{Po-1}{P_{out}}}{\T{Pi-1}{P_{in}}}`, to: S`\T{eta-1}{\eta}\,\T{Pi-1}{P_{in}} = \T{Po-1}{P_{out}}`, arrows: { 'Pi-1': S`$\times P_{in}$ on both sides` },
            why: S`$P_{in}$ is stuck in a denominator. Multiplying both sides by $P_{in}$ makes $\frac{P_{in}}{P_{in}} = 1$ on the right.` },
          { kind: 'both', label: S`Both sides $\div\,\eta$`, to: S`\T{Pi-1}{P_{in}} = \frac{\T{Po-1}{P_{out}}}{\T{eta-1}{\eta}}`, arrows: { 'eta-1': S`$\div\,\eta$ on both sides` },
            why: S`Dividing both sides by $\eta$ leaves $\frac{\eta}{\eta} = 1$ on the left, so $P_{in}$ stands alone. Keep this line: it is used in the substitution below.` },
          { kind: 'both', label: S`Energy balance; both sides $-\,P_{out}$`, from: S`\T{Pi-2}{P_{in}} = \T{Po-2}{P_{out}} + \T{Pl-1}{P_{loss}}`, to: S`\T{Pi-2}{P_{in}} - \T{Po-2}{P_{out}} = \T{Pl-1}{P_{loss}}`, arrows: { 'Po-2': S`$-P_{out}$ on both sides` },
            why: S`Power in = power out + heat. Subtracting $P_{out}$ from both sides cancels it on the right and makes it appear on the left with a minus sign.` },
          { kind: 'both', label: 'Swap the two sides', to: S`\T{Pl-1}{P_{loss}} = \T{Pi-2}{P_{in}} - \T{Po-2}{P_{out}}`, arrows: { 'Pl-1': 'swap sides' },
            why: S`$a = b$ and $b = a$ say the same thing. Now $P_{loss}$ is on the left.` },
          { kind: 'sub', label: S`Substitute $P_{in} = P_{out}/\eta$`, from: S`P_{loss} = \T{Pi-2}{P_{in}} - P_{out}\qquad P_{in} = \T{Pi-3}{\frac{P_{out}}{\eta}}`, to: S`P_{loss} = \T{Pi-3}{\frac{P_{out}}{\eta}} - P_{out}`, arrows: { 'Pi-3': S`$P_{in} = P_{out}/\eta$` },
            why: S`The second step gave $P_{in} = P_{out}/\eta$; it replaces $P_{in}$.` },
          { kind: 'calc', label: S`Write $\frac{P_{out}}{\eta}$ as $P_{out}\cdot\frac{1}{\eta}$`, to: S`P_{loss} = P_{out}\cdot\frac{1}{\eta} - P_{out}`,
            why: S`Dividing by $\eta$ is the same as multiplying by $\frac{1}{\eta}$.` },
          { kind: 'calc', label: S`Write $P_{out}$ as $P_{out}\cdot 1$`, to: S`P_{loss} = P_{out}\cdot\frac{1}{\eta} - P_{out}\cdot 1`,
            why: S`Multiplying by 1 changes nothing. It shows that the second term also has the factor $P_{out}$, which is where the 1 in the bracket comes from.` },
          { kind: 'factor', label: S`Factor out $P_{out}$`, from: S`P_{loss} = \T{Po-4}{P_{out}}\cdot\frac{1}{\eta} - \T{Po-5}{P_{out}}\cdot 1`, to: S`P_{loss} = \T{Po-4}{P_{out}}\left(\frac{1}{\eta} - 1\right)`, map: { 'Po-5': 'Po-4' }, arrows: { 'Po-5': 'common factor' },
            why: S`Both terms contain $P_{out}$: $ab - ac = a(b - c)$ with $a = P_{out}$, $b = \frac{1}{\eta}$, $c = 1$.` },
        ] },
        { type: 'derive', title: S`With numbers: a laptop charger, $P_{out} = 60$ W at $\eta = 0.8$`, given: S`\T{Po-0}{P_{out}} = 60\text{ W},\quad \T{eta-0}{\eta} = 0.8`, colors: EFF, steps: [
          { kind: 'sub', label: 'Put the given values into the formula', from: S`P_{loss} = \T{Po-x}{P_{out}}\left(\frac{1}{\T{eta-x}{\eta}} - 1\right)\qquad P_{out} = \T{Po-1}{60},\ \eta = \T{eta-1}{0.8}`, to: S`P_{loss} = \T{Po-1}{60}\left(\frac{1}{\T{eta-1}{0.8}} - 1\right)`, arrows: { 'Po-1': S`$P_{out} = 60$ W`, 'eta-1': S`$\eta = 0.8$` },
            why: 'Each number keeps the colour of the symbol it replaces.' },
          { kind: 'calc', label: S`$1 \div 0.8$`, to: S`P_{loss} = 60\,(1.25 - 1)`, why: S`$1 \div 0.8 = 1.25$.` },
          { kind: 'calc', label: S`$1.25 - 1$`, to: S`P_{loss} = 60\cdot 0.25`, why: S`$1.25 - 1 = 0.25$: for every watt delivered, a quarter of a watt is lost.` },
          { kind: 'result', label: S`$60 \cdot 0.25$`, to: S`P_{loss} = 15\text{ W}`, why: 'All 15 W become heat inside the charger.' },
          { kind: 'check', label: 'Back through the energy balance', from: S`P_{in} = P_{out} + P_{loss}`, to: S`P_{in} = 60 + 15 = 75\text{ W},\qquad \eta = \frac{60}{75} = 0.8\ \checkmark`, why: 'The efficiency computed from the two powers is the one we started with.' },
        ] },
        { type: 'guided', title: 'Your turn: an EV charger', problem: S`An electric car charger delivers $P_{out} = 9.5$ kW into the battery at an efficiency $\eta = 0.95$. Find the input power and the power loss.`, steps: [
          { prompt: S`Input power $P_{in} = P_{out}/\eta$, in kW.`, ask: { kind: 'numeric', answer: '10', tol: 0.01, label: 'P_in =' }, hint: S`$9.5 \div 0.95$.`, reveal: S`$P_{in} = \dfrac{9.5}{0.95} = 10$ kW.` },
          { prompt: S`Power loss $P_{loss} = P_{in} - P_{out}$, in kW.`, ask: { kind: 'numeric', answer: '0.5', tol: 0.01, label: 'P_loss =' }, hint: S`$10 - 9.5$.`, reveal: S`$P_{loss} = 10 - 9.5 = 0.5$ kW $= 500$ W.` },
          { prompt: 'Where do those 0.5 kW go?', ask: { kind: 'choice', choices: ['Heat inside the charger', 'Back into the grid', 'Into the battery', 'Stored in the charger for later'], answer: 0 }, hint: 'Look at the arrows leaving the converter box.', reveal: 'Heat: that is why chargers have heat sinks and fans.' },
          { prompt: 'Check with the formula:', show: S`$P_{loss} = P_{out}\left(\dfrac{1}{\eta} - 1\right) = 9.5\,(1.0526 - 1) = 0.5$ kW ✓` },
        ], finale: S`$P_{in} = P_{out}/\eta$ first, then $P_{loss} = P_{in} - P_{out}$: two lines, always.` },
        { type: 'quiz', question: S`A test bench measures $P_{in} = 250$ W into a power supply and $P_{out} = 230$ W out of it. What is its efficiency?`, choices: [S`$\eta = 0.92$`, S`$\eta = 1.087$`, S`$\eta = 0.08$`, S`$\eta = 20$ W`], answer: 0,
          explain: S`$\eta = P_{out}/P_{in} = 230/250 = 0.92$. The $20$ W in between is the loss; an efficiency above 1 is impossible.` },
      ],
      lecture: [
        { say: 'Power electronics is the application of electronic circuits to convert, control and manage the flow of electrical power, from one form or level to another.',
          show: { type: 'board', title: 'Power electronics', html: 'convert · control · manage the flow of electrical power' } },
        { say: 'Every converter sits between a source and a load. The input power P in flows from the source into the converter, and the output power P out flows on to the load.', clear: true, show: 1 },
        { say: 'But some power always leaves as heat, the power loss P loss. Heat losses are unavoidable, but good design reduces them.',
          write: { html: 'heat losses: unavoidable, but can be reduced' } },
        { say: 'What can a converter change? Three things. The system: AC to DC, or back. The voltage level: low to high, or back. And the frequency: low to high, or back.', clear: true, show: 2 },
        { say: 'Check that list.', show: 3 },
        { say: 'Yes: the system, the voltage level and the frequency.' },
        { say: 'Now let us put numbers on the heat. The input power P in is equal to the output power P out plus the power loss P loss.', clear: true,
          show: { type: 'board', title: 'Energy balance', tex: S`P_{in} = P_{out} + P_{loss}` } },
        { say: 'The efficiency eta is equal to the output power P out divided by the input power P in. A perfect converter would have an efficiency eta of 1.',
          write: S`\eta = \frac{P_{out}}{P_{in}}` },
        { say: 'Let us find the power loss P loss from the output power P out and the efficiency eta. Start from the definition, and multiply both sides by the input power P in.', clear: true, show: 5, step: 0,
          moves: { 'Pi-1': 'The input power P in leaves the denominator on the right and arrives next to the efficiency eta on the left.' } },
        { say: 'Divide both sides by the efficiency eta, so the input power P in stands alone.', step: 1,
          moves: { 'eta-1': 'The efficiency eta crosses to the right and lands under the output power P out.' } },
        { say: 'Now the energy balance: the input power P in is equal to the output power P out plus the power loss P loss. Subtract the output power P out from both sides.', step: 2,
          moves: { 'Po-2': 'The output power P out leaves the right side and arrives on the left with a minus sign.' } },
        { say: 'Read the line from right to left: the power loss P loss is equal to the input power P in minus the output power P out.', step: 3,
          moves: { 'Pl-1': 'The power loss P loss swaps over to the left side.' } },
        { say: 'Substitute the input power P in by the output power P out divided by the efficiency eta, from the second step.', step: 4,
          moves: { 'Pi-3': 'The output power P out over the efficiency eta slides into the place of the input power P in.' } },
        { say: 'Write the output power P out divided by the efficiency eta as the output power P out times 1 over eta. It is the same number.', step: 5 },
        { say: 'Write the second output power P out as the output power P out times 1. Multiplying by 1 changes nothing, and it gives us the 1 we need.', step: 6 },
        { say: 'Both terms now have the factor P out. Factor it out: the power loss P loss is equal to the output power P out, times 1 over eta minus 1.', step: 7,
          moves: { 'Po-5': 'The second output power P out joins the first one in front of the bracket.' } },
        { say: 'With numbers: a laptop charger delivers an output power P out of 60 watts at an efficiency eta of 0.8. Put both values into the formula.', clear: true, show: 6, step: 0,
          moves: { 'Po-1': '60 watts takes the place of the output power P out.', 'eta-1': '0.8 takes the place of the efficiency eta.' } },
        { say: '1 divided by 0.8 is 1.25.', step: 1 },
        { say: '1.25 minus 1 is 0.25.', step: 2 },
        { say: '60 times 0.25 is 15. The power loss P loss is 15 watts, and all of it becomes heat in the charger.', step: 3 },
        { say: 'Check: the input power P in is 60 plus 15, which is 75 watts, and 60 divided by 75 gives back the efficiency eta of 0.8.', step: 4 },
        { say: 'Your turn: an electric car charger, with new numbers. One step at a time.', clear: true, show: 7 },
        { say: 'Well done. Even at 95 percent efficiency, half a kilowatt turns into heat, which is why chargers need cooling.' },
        { say: 'One more: an efficiency from two measurements.', show: 8 },
        { say: 'Right: 230 divided by 250 is 0.92, and the 20 watts in between are the loss.' },
        { say: 'To sum up: the efficiency eta is equal to the output power P out divided by the input power P in. The power loss P loss is equal to the output power P out, times 1 over eta minus 1.', clear: true,
          show: { type: 'board', title: 'Efficiency and loss', tex: S`\eta = \frac{P_{out}}{P_{in}},\qquad P_{loss} = P_{in} - P_{out} = P_{out}\left(\frac{1}{\eta} - 1\right)` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'conversion-schemes',
      title: 'The four conversion schemes',
      blocks: [
        { type: 'figure', svg: SQUARE_SVG, caption: 'Two formats in, two formats out: four conversions, four converter names.' },
        { type: 'table', head: ['Conversion', 'Converter', 'Examples (Exercise 1 d, e)'], rows: [
          ['AC → DC', 'Rectifier', 'phone charger, computer power supply, battery charger'],
          ['DC → AC', 'Inverter', 'solar inverter, wind turbine inverter for storage, EV motor drive'],
          ['DC → DC', 'DC-DC converter: buck (down), boost (up), buck-boost', 'computer power supply rails'],
          ['AC → AC', 'Cycloconverter (or rectifier + inverter)', 'industrial motor drive'],
        ] },
        { type: 'callout', kind: 'key', title: 'Two questions name the converter', html: S`<p>1. What does the source give? 2. What does the load want? The pair (AC or DC in, AC or DC out) names the conversion and the converter.</p>` },
        { type: 'steps', title: 'Worked example: which converter is a phone charger?', steps: [
          { do: S`Source: the wall socket, AC, $230$ V, $50$ Hz.`, why: 'First question: what does the source give?' },
          { do: S`Load: the phone battery, DC, about $3$–$6$ V.`, why: 'Second question: what does the load want?' },
          { do: S`AC in, DC out $\Rightarrow$ AC $\to$ DC.`, why: 'The pair names the conversion.' },
          { do: S`AC $\to$ DC converter $=$ rectifier.`, why: 'The name from the conversion square. (It also lowers the voltage level.)' },
        ] },
        { type: 'quiz', question: 'A converter that turns AC into DC is called', choices: ['an inverter', 'a rectifier', 'a cycloconverter', 'a boost converter'], answer: 1,
          explain: 'Rectifier: AC → DC. Inverter: DC → AC. Cycloconverter: AC → AC. Boost: DC → DC.' },
        { type: 'guided', title: 'Your turn: a solar home and a wind turbine', problem: S`A home has PV panels charging a $48$ V battery, and the battery supplies the house at $230$ V AC, $50$ Hz. Nearby, a wind turbine generator gives AC of varying frequency to the $50$ Hz grid. Name each conversion.`, steps: [
          { prompt: 'PV panels to the 48 V battery:', ask: { kind: 'choice', choices: ['AC → DC', 'DC → AC', 'DC → DC', 'AC → AC'], answer: 2 }, hint: 'Both the panel and the battery are in the DC family.', reveal: 'DC → DC: a DC-DC converter (buck, boost or buck-boost).' },
          { prompt: 'Battery to the house:', ask: { kind: 'choice', choices: ['rectifier', 'inverter', 'cycloconverter', 'buck converter'], answer: 1 }, hint: 'DC in, AC out.', reveal: 'DC → AC: an inverter.' },
          { prompt: 'Wind generator (varying frequency) to the 50 Hz grid:', ask: { kind: 'choice', choices: ['AC → DC', 'DC → AC', 'DC → DC', 'AC → AC'], answer: 3 }, hint: 'Both ends are AC, only the frequency differs.', reveal: 'AC → AC: a cycloconverter, or in practice a rectifier and an inverter back to back.' },
          { prompt: 'Conclusion:', show: 'One system can need several converters in a chain: DC-DC for the panels, an inverter for the house.' },
        ], finale: 'Source format, load format, name: the same two questions every time.' },
        { type: 'quiz', question: 'An industrial variable-speed motor drive fed from the grid performs which conversion?', choices: ['AC → DC', 'DC → DC', 'AC → AC', 'DC → AC'], answer: 2,
          explain: 'Fixed-frequency grid AC in, variable-frequency AC out to the motor.' },
        { type: 'blanks', items: [
          { html: 'An AC to DC converter is called a [[]].', answers: ['rectifier'] },
          { html: 'A DC to AC converter is called an [[]].', answers: ['inverter'] },
          { html: 'An AC to AC converter is called a [[]].', answers: ['cycloconverter|cyclo converter'] },
          { html: 'A mobile phone charger converts AC to [[]].', answers: ['DC|direct current'] },
          { html: 'A solar inverter converts [[]] to AC.', answers: ['DC|direct current'] },
          { html: 'An electric vehicle with an induction motor converts the battery DC to [[]].', answers: ['AC|alternating current'] },
        ] },
      ],
      lecture: [
        { say: 'Two kinds of power in, AC or DC, and two kinds out. That gives exactly four conversions, and each one has its own converter.', show: 0 },
        { say: 'AC to DC first. The dashed sine wave goes in; watch the output turn into a flat DC line. The converter that does this is a rectifier.', clear: true,
          show: morph('AC to DC: rectifier', `(1-m).*${AC} + 0.8*m`, AC), set: { m: 1 } },
        { say: 'A laptop charger, a phone charger and a battery charger are all rectifiers: they take AC from the socket and give DC.',
          write: { html: 'AC → DC: <b>rectifier</b>' } },
        { say: 'The reverse, DC to AC, is an inverter. The flat line goes in, and a wave comes out.', clear: true,
          show: morph('DC to AC: inverter', `0.8*(1-m) + m.*${AC}`, '0.8+0*x'), set: { m: 1 } },
        { say: 'A solar inverter feeds panel power into the AC grid, and an electric car uses an inverter to drive its AC motor from the DC battery.',
          write: { html: 'DC → AC: <b>inverter</b>' } },
        { say: 'DC to DC changes the voltage level. Here the output steps up from the input level. The buck converter steps down, the boost steps up, and the buck-boost can do both.', clear: true,
          show: morph('DC to DC: buck, boost, buck-boost', '0.5+0.6*m+0*x', '0.5+0*x'), set: { m: 1 } },
        { say: 'A computer power supply makes the low voltages its chips need from a higher DC rail.',
          write: { html: 'DC → DC: buck, boost, buck-boost' } },
        { say: 'AC to AC changes the frequency. Watch the frequency of the output rise: this converter is a cycloconverter.', clear: true,
          show: morph('AC to AC: cycloconverter', 'sin(2*pi*(1+2*m).*x)', AC), set: { m: 1 } },
        { say: 'An industrial motor drive takes the fixed 50 hertz of the grid and gives the motor whatever frequency sets its speed.',
          write: { html: 'AC → AC: <b>cycloconverter</b>' } },
        { say: 'So for any device, ask two questions: what does the source give, and what does the load want? The pair names the converter.', clear: true,
          show: { type: 'board', title: 'Two questions', html: '1. what does the source give?<br>2. what does the load want?' } },
        { say: 'A worked example: a phone charger. First question: the source is the wall socket, AC at 230 volts and 50 hertz.', show: 3, step: 0 },
        { say: 'Second question: the load is the phone battery, which wants DC at about 3 to 6 volts.', step: 1 },
        { say: 'AC in and DC out: that is the AC to DC conversion.', step: 2 },
        { say: 'And an AC to DC converter is a rectifier. Done.', step: 3 },
        { say: 'Check the names.', clear: true, show: 4 },
        { say: 'Rectifier. A memory trick: an inverter inverts the current back and forth, so it makes AC.' },
        { say: 'Your turn: a solar home with a battery, and a wind turbine. Name each conversion.', show: 5 },
        { say: 'Well done. One system can need several converters in a chain.' },
        { say: 'One more.', show: 6 },
        { say: 'AC to AC: fixed-frequency AC in, variable-frequency AC out.' },
        { say: 'Now Exercise 1, parts d and e: examples of each conversion. Fill in the gaps and continue.', show: 7 },
        { say: 'Those are the examples the course itself gives.' },
        { say: 'To sum up: AC to DC is a rectifier, DC to AC an inverter, DC to DC a buck, boost or buck-boost, and AC to AC a cycloconverter.', clear: true,
          show: { type: 'board', title: 'Four conversions', html: 'AC → DC: rectifier<br>DC → AC: inverter<br>DC → DC: buck, boost, buck-boost<br>AC → AC: cycloconverter' } },
      ],
    },
    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'history',
      title: 'History: the war of currents, line loss and the devices',
      blocks: [
        { type: 'table', head: ['Driving force', 'Role'], rows: [
          ['Defence and military applications', 'major influence'],
          ['Industrial electrification and power grids', 'major influence'],
          ['Semiconductor revolution', '<b>critical breakthrough</b>'],
          ['Transportation electrification', 'growing importance'],
          ['Renewable energy and energy efficiency', 'growing importance'],
          ['Consumer electronics and computing', 'growing importance'],
        ] },
        { type: 'figure', svg: WAR_SVG, caption: 'The war of currents (late 1800s). Edison: DC distribution and electric lighting, limited over long distances by high losses. Tesla and Westinghouse: polyphase AC with transformers, efficient long-distance transmission.' },
        { type: 'callout', kind: 'key', title: 'Exercise 1 (f): why do modern power systems operate in AC?', html: S`<p>The grid follows Tesla's design: generation, transmission and distribution in standardised sinusoidal AC, 50/60 Hz, three-phase. Drivers: <b>AC transformers</b> raise the voltage for low-loss long-distance transmission; <b>AC machines</b> (generators and the motors of industry) make AC the natural economic format; and the <b>historical development</b> since the late 1800s.</p>` },
        { type: 'derive', symbolic: true, title: 'Line loss: why a higher voltage helps', colors: LINE, steps: [
          { kind: 'both', label: S`Both sides $\div V$`, from: S`\T{P-1}{P} = \T{V-1}{V}\,\T{I-1}{I}`, to: S`\frac{\T{P-1}{P}}{\T{V-1}{V}} = \T{I-1}{I}`, arrows: { 'V-1': S`$\div V$ on both sides` },
            why: S`The transmitted power is $P = VI$. Dividing both sides by $V$ leaves $\frac{V}{V} = 1$ on the right: the line current is $I = P/V$.` },
          { kind: 'sub', label: S`Ohm's law for the line: $V_R = R\,I$`, from: S`\T{Pl-1}{P_{loss}} = \T{VR-1}{V_R}\,\T{I-2}{I}\qquad V_R = \T{VR-2}{R\,I}`, to: S`\T{Pl-1}{P_{loss}} = \T{VR-2}{R\,I}\,\T{I-2}{I}`, arrows: { 'VR-2': S`$V_R = RI$` },
            why: S`The line loses the power of its own voltage drop $V_R$ times the current through it. Ohm's law gives that drop: $V_R = RI$.` },
          { kind: 'calc', label: S`$I \cdot I = I^2$`, to: S`\T{Pl-1}{P_{loss}} = R\,I^2`, why: 'A number times itself is its square.' },
          { kind: 'sub', label: S`Substitute $I = P/V$`, from: S`P_{loss} = R\,\T{I-3}{I}^2\qquad I = \T{I-4}{\frac{P}{V}}`, to: S`P_{loss} = R\,\T{I-4}{\left(\frac{P}{V}\right)}^2`, arrows: { 'I-4': S`$I = P/V$` },
            why: 'The first step: for a given power, the line current is the power divided by the voltage.' },
          { kind: 'expand', label: S`Square the fraction: $\left(\frac{a}{b}\right)^2 = \frac{a^2}{b^2}$`, to: S`P_{loss} = R\,\frac{P^2}{V^2}`, why: 'Squaring a fraction squares the top and the bottom.' },
          { kind: 'calc', label: S`Bring $R$ into the numerator`, from: S`P_{loss} = \T{R-1}{R}\,\frac{P^2}{V^2}`, to: S`P_{loss} = \frac{\T{R-1}{R}\,P^2}{V^2}`, arrows: { 'R-1': 'into the numerator' },
            why: S`$R\cdot\frac{P^2}{V^2} = \frac{R P^2}{V^2}$. The voltage is squared in the denominator: $10\times$ the voltage gives $\frac{1}{100}$ of the loss.` },
        ] },
        { type: 'derive', title: S`With numbers: $100$ kW over a $0.5\ \Omega$ line at $1$ kV`, given: S`\T{P-0}{P} = 100\text{ kW} = 10^5\text{ W},\quad \T{R-0}{R} = 0.5\ \Omega,\quad \T{V-0}{V} = 1\text{ kV} = 10^3\text{ V}`, colors: LINE, steps: [
          { kind: 'sub', label: 'Put the given values into the formula', from: S`P_{loss} = \frac{\T{R-x}{R}\,\T{P-x}{P}^2}{\T{V-x}{V}^2}\qquad R = \T{R-1}{0.5},\ P = \T{P-1}{10^5},\ V = \T{V-1}{10^3}`, to: S`P_{loss} = \frac{\T{R-1}{0.5}\cdot(\T{P-1}{10^5})^2}{(\T{V-1}{10^3})^2}`, arrows: { 'R-1': S`$R$`, 'P-1': S`$P$`, 'V-1': S`$V$` },
            why: 'Powers of ten keep the arithmetic short. Each number keeps the colour of its symbol.' },
          { kind: 'calc', label: S`$(10^5)^2 = 10^{10}$`, to: S`P_{loss} = \frac{0.5\cdot 10^{10}}{(10^3)^2}`, why: 'Squaring a power of ten doubles the exponent: 5 · 2 = 10.' },
          { kind: 'calc', label: S`$(10^3)^2 = 10^6$`, to: S`P_{loss} = \frac{0.5\cdot 10^{10}}{10^6}`, why: S`$3 \cdot 2 = 6$.` },
          { kind: 'calc', label: S`$10^{10} \div 10^6 = 10^4$`, to: S`P_{loss} = 0.5\cdot 10^4`, why: 'Dividing powers of ten subtracts the exponents: 10 − 6 = 4.' },
          { kind: 'result', label: S`$0.5\cdot 10^4$`, to: S`P_{loss} = 5000\text{ W} = 5\text{ kW}`, why: S`5 % of the $100$ kW is lost in the line.` },
          { kind: 'check', label: 'The long way: current first', from: S`I = \frac{P}{V},\qquad P_{loss} = R\,I^2`, to: S`I = \frac{10^5}{10^3} = 100\text{ A},\qquad 0.5\cdot 100^2 = 5000\text{ W}\ \checkmark`, why: 'The current-first route gives the same loss.' },
        ] },
        { type: 'guided', title: 'Your turn: the same line at two voltages', problem: S`A line with resistance $R = 0.2\ \Omega$ carries $P = 50$ kW. Compare the line loss at $V = 500$ V and, after a step-up transformer, at $V = 5$ kV.`, steps: [
          { prompt: S`Line current at $500$ V: $I = P/V$, in A.`, ask: { kind: 'numeric', answer: '100', tol: 0.01, label: 'I =' }, hint: S`$50\,000 \div 500$.`, reveal: S`$I = \dfrac{50\,000}{500} = 100$ A.` },
          { prompt: S`Line loss at $500$ V: $P_{loss} = R P^2/V^2$, in W.`, ask: { kind: 'numeric', answer: '2000', tol: 0.01, label: 'P_loss =' }, hint: S`$\dfrac{0.2\cdot(5\cdot 10^4)^2}{(500)^2}$, or $R I^2 = 0.2\cdot 100^2$.`, reveal: S`$P_{loss} = 0.2\cdot 100^2 = 2000$ W, 4 % of the power.` },
          { prompt: S`Line loss at $5$ kV, in W.`, ask: { kind: 'numeric', answer: '20', tol: 0.01, label: 'P_loss =' }, hint: S`Ten times the voltage: the current is $10$ A.`, reveal: S`$P_{loss} = 0.2\cdot 10^2 = 20$ W: one hundredth of before.` },
          { prompt: 'Which device let the AC system change 500 V into 5 kV?', ask: { kind: 'choice', choices: ['The transformer', 'The mercury arc rectifier', 'The diode', 'The DC generator'], answer: 0 }, hint: 'It works only with alternating current, and Tesla and Westinghouse built on it.', reveal: 'The transformer, which needs AC.' },
        ], finale: S`$10\times$ the voltage $\Rightarrow$ $\frac{1}{10}$ of the current $\Rightarrow$ $\frac{1}{100}$ of the loss.` },
        { type: 'figure', svg: TIMELINE_SVG, caption: 'From the war of currents to wide bandgap devices.' },
        { type: 'table', head: ['Year', 'Milestone'], rows: [
          ['1880s', 'War of currents. Edison: DC distribution and lighting, high losses over distance. Tesla and Westinghouse: polyphase AC, transformers, efficient long-distance transmission.'],
          ['1902', 'Mercury arc rectifier, Peter Cooper Hewitt (NY). First high-power AC→DC converter; electrolysis, traction, manufacturing.'],
          ['1926', 'Thyratron vacuum tube, Irving Langmuir (GE). AC↔DC; traction and lighting control; radio, TV, first computers.'],
          ['1947', 'Point-contact transistor, Bardeen, Brattain, Shockley (Bell Labs). Germanium: poor thermal stability, slow, expensive.'],
          ['1957', 'SCR, Gordon Hall (GE). Beginning of modern power electronics; AC motors displace DC motors in traction. <b>(L3 says 1956.)</b>'],
          ['1960', 'MOSFET, Atalla and Kahng (Bell Labs). Rise of SMPS and microcontrollers. <b>(L3 says 1959.)</b>'],
          ['1982', 'IGBT, B. Jayant Baliga. <b>(L3 says 1977, GE.)</b>'],
          ['2010–', 'Wide bandgap (WBG): GaN and SiC. Better thermal stability, speed, efficiency and cost; miniaturisation; DSP and renewable interfaces.'],
        ] },
        { type: 'callout', kind: 'exam', title: 'Date conflicts between L1 and L3', html: S`<p>SCR 1957 vs 1956, MOSFET 1960 vs 1959, IGBT 1982 vs 1977. If only one of the two years is offered, pick it; if both appear, the question most likely comes from the device lecture, so take the L3 year.</p>` },
        { type: 'quiz', question: 'The first high-power AC → DC converter (1902) was the', choices: ['mercury arc rectifier', 'thyratron', 'SCR', 'point-contact transistor'], answer: 0,
          explain: 'Peter Cooper Hewitt, 1902. The thyratron came in 1926, the SCR in 1956/57.' },
        { type: 'quiz', question: 'What was the main technical reason AC won the war of currents?', choices: ['Transformers could raise the voltage, so long lines lost far less power', 'AC needs no copper conductors', 'DC cannot light a lamp', 'AC generators do not need to rotate'], answer: 0,
          explain: S`The line loss is $R P^2/V^2$. Only AC could be transformed to a high voltage, so only AC could be sent far efficiently.` },
      ],
      lecture: [
        { say: 'What drove power electronics forward? Defence and the military had a major influence, the semiconductor revolution was the critical breakthrough, and renewables, transport and consumer electronics keep growing in importance.', show: 0 },
        { say: 'Keep that phrase: the semiconductor revolution is the one force called critical.',
          write: { html: 'critical breakthrough: the <b>semiconductor revolution</b>' } },
        { say: 'Before any of that, in the late 1800s, came the war of currents. On top, Thomas Edison and his DC system: a generator, a long line, and lamps at the end.', clear: true, show: 1 },
        { say: 'DC could not change its voltage, so the long line ran at the low voltage the lamps use, and it lost a lot of power on the way.',
          write: { html: 'Edison, DC: high losses over long distances' } },
        { say: 'Below, Nikola Tesla and George Westinghouse: polyphase AC with transformers. A transformer steps the voltage up for the long line, and down again at the load.',
          write: { html: 'Tesla, Westinghouse, AC: transformers' } },
        { say: 'Why does a higher voltage help? Let us derive the line loss. The transmitted power P is equal to the line voltage V times the line current I. Divide both sides by the line voltage V.', clear: true, show: 3, step: 0,
          moves: { 'V-1': 'The line voltage V leaves the right side and lands under the transmitted power P.' } },
        { say: 'The line loss P loss is the voltage drop V R along the line, times the line current I. By Ohm\'s law the voltage drop V R is equal to the line resistance R times the line current I. Substitute it.', step: 1,
          moves: { 'VR-2': 'R times I slides into the place of the voltage drop V R.' } },
        { say: 'The line current I times the line current I is the line current I squared.', step: 2 },
        { say: 'Now substitute the line current I by the transmitted power P divided by the line voltage V, from the first step.', step: 3,
          moves: { 'I-4': 'P over V slides into the place of the line current I.' } },
        { say: 'Square the fraction: the top squared, over the bottom squared.', step: 4 },
        { say: 'Bring the line resistance R up into the numerator. The line loss P loss is equal to the line resistance R times the transmitted power P squared, divided by the line voltage V squared.', step: 5,
          moves: { 'R-1': 'The line resistance R moves up into the numerator.' } },
        { say: 'The line voltage V is squared in the denominator. Ten times the voltage gives one hundredth of the loss.',
          write: S`V \times 10 \;\Rightarrow\; P_{loss} \div 100` },
        { say: 'With numbers: a transmitted power P of 100 kilowatts, a line resistance R of 0.5 ohms and a line voltage V of 1 kilovolt. Put the values in.', clear: true, show: 4, step: 0,
          moves: { 'R-1': '0.5 takes the place of the line resistance R.', 'P-1': '10 to the 5 takes the place of the transmitted power P.', 'V-1': '10 to the 3 takes the place of the line voltage V.' } },
        { say: '10 to the 5, squared, is 10 to the 10: squaring a power of ten doubles the exponent.', step: 1 },
        { say: '10 to the 3, squared, is 10 to the 6.', step: 2 },
        { say: '10 to the 10 divided by 10 to the 6 is 10 to the 4: dividing subtracts the exponents.', step: 3 },
        { say: '0.5 times 10 to the 4 is 5000. The line loss P loss is 5000 watts, 5 kilowatts, which is 5 percent of the power.', step: 4 },
        { say: 'Check the long way: the line current I is 100 kilowatts divided by 1 kilovolt, 100 amps, and 0.5 times 100 squared is 5000 watts.', step: 5 },
        { say: 'Now let a transformer step the line voltage V up to 10 kilovolts. The denominator becomes 10 to the 8, and the line loss P loss drops to 50 watts.',
          write: S`V = 10\text{ kV}:\quad P_{loss} = \frac{0.5\cdot 10^{10}}{10^{8}} = 50\text{ W}` },
        { say: 'Your turn: the same calculation with new numbers, at two voltages.', clear: true, show: 5 },
        { say: 'Well done: ten times the voltage gave one hundredth of the loss.' },
        { say: 'Exercise 1 asks why modern power systems operate in AC. Three drivers: transformers make high-voltage, low-loss transmission possible; generators and most industrial motors are AC machines; and the grid grew from Tesla\'s design, standardised at 50 or 60 hertz and three phases.', clear: true,
          show: { type: 'board', title: 'Why the grid is AC', html: '1. transformers: high voltage, low loss<br>2. AC machines: generators, motors<br>3. history: Tesla, 50 or 60 Hz, three-phase' } },
        { say: 'Check it.', show: 10 },
        { say: 'Right: the transformer, which only works with AC, made efficient long-distance transmission possible.' },
        { say: 'Now the devices. In 1902 came the mercury arc rectifier, by Peter Cooper Hewitt: the first high-power AC to DC converter, for electrolysis, traction and manufacturing.', clear: true, show: 6 },
        { say: '1926: the thyratron vacuum tube, by Irving Langmuir at General Electric, used in traction, lighting control, radio and the first computers.',
          write: { html: '1926 thyratron (Langmuir, GE)' } },
        { say: '1947: the point-contact transistor at Bell Labs, by Bardeen, Brattain and Shockley. It was germanium: slow, expensive and thermally unstable.',
          write: { html: '1947 point-contact transistor (Bell Labs)' } },
        { say: '1957: the silicon controlled rectifier, the SCR, by Gordon Hall at General Electric. Modern power electronics begins, and AC motors replace DC motors in traction.',
          write: { html: '1957 SCR (Hall, GE)' } },
        { say: '1960: the MOSFET, by Atalla and Kahng at Bell Labs, then in 1982 the IGBT, by Jayant Baliga. Switched-mode power supplies and microcontrollers follow.',
          write: { html: '1960 MOSFET, 1982 IGBT' } },
        { say: 'From 2010: wide bandgap devices, gallium nitride and silicon carbide. Faster, more efficient, more stable when hot, and much smaller converters.',
          write: { html: '2010 on: wide bandgap, GaN and SiC' } },
        { say: 'A warning: Lecture 3 gives different years for three devices: the SCR in 1956, the MOSFET in 1959 and the IGBT in 1977. If both years are offered, take the Lecture 3 year.', clear: true,
          show: { type: 'board', title: 'L1 versus L3', html: 'SCR: 1957 or 1956<br>MOSFET: 1960 or 1959<br>IGBT: 1982 or 1977' } },
        { say: 'One question on the timeline.', show: 9 },
        { say: 'The mercury arc rectifier, 1902; the thyratron came in 1926.' },
        { say: 'To sum up: AC won because transformers raise the voltage, and the line loss P loss falls with the line voltage V squared. Then came mercury arc, thyratron, transistor, SCR, MOSFET, IGBT, and now gallium nitride and silicon carbide.', clear: true,
          show: { type: 'board', title: 'History', tex: S`P_{loss} = \frac{R\,P^2}{V^2}`, html: '1902 mercury arc · 1926 thyratron · 1947 transistor · 1957 SCR · 1960 MOSFET · 1982 IGBT · 2010 GaN, SiC' } },
      ],
    },
    // ───────────────────────────── Lesson 5 ─────────────────────────────
    {
      id: 'components-applications',
      title: 'Components, power range and applications',
      blocks: [
        { type: 'figure', svg: COMP_SVG, caption: 'Converter components. Active: the transistor (a controlled switch). Passive: diode, resistor, inductor, capacitor, transformer. Transistor and diode are the semiconductor devices.' },
        { type: 'callout', kind: 'warn', title: 'The diode is passive', html: S`<p>The diode is a semiconductor, yet it counts as passive: it cannot be commanded on or off. It conducts when the circuit forward-biases it and blocks when it is reverse-biased.</p>` },
        { type: 'quiz', question: 'Which is the active component of a power converter?', choices: ['Diode', 'Inductor', 'Transformer', 'Transistor'], answer: 3,
          explain: 'Only the transistor can be commanded on and off. The diode is a semiconductor, but passive.' },
        { type: 'figure', svg: SCALE_SVG, caption: 'Applications by size and power, from microwatt energy harvesting to gigawatt HVDC links (logarithmic axis).' },
        { type: 'table', head: ['Application', 'Conversion'], rows: [
          ['Laptop charger', 'AC → DC'],
          ['Computer power supply (internal rails)', 'DC → DC'],
          ['Industrial motor drive', 'AC → AC'],
          ['EV drivetrain', 'DC → AC / DC'],
          ['EV charger, charging station', 'AC / DC → DC'],
          ['Wind power system', 'AC → AC / DC'],
          ['PV power system', 'DC → AC / DC'],
          ['FACTS: SVC, STATCOM, active power filter', 'DC → AC; reactive power compensation, harmonic filtering'],
        ] },
        { type: 'figure', svg: EV_SVG, caption: 'The power path of an electric car: everything on board hangs on the DC battery, a DC distribution system.' },
        { type: 'steps', title: 'Worked example: trace the power through an electric car (Exercise 1 g)', steps: [
          { do: S`Charging station: AC from the grid.`, why: 'Where the energy comes from.' },
          { do: S`Charger: AC $\to$ DC into the battery.`, why: 'A rectifier stage; the slides list EV chargers as AC / DC → DC.' },
          { do: S`Drivetrain: battery DC $\to$ AC for the motor.`, why: 'An inverter makes the variable-frequency AC the motor needs.' },
          { do: S`DC-DC converter: battery $\to$ $12$ V systems.`, why: 'Lights, screens and electronics run on low-voltage DC.' },
          { do: S`Every load hangs on the DC battery $\Rightarrow$ a DC distribution system.`, why: 'The course answer to Exercise 1 (g): electric vehicles are a DC distribution system.' },
        ] },
        { type: 'guided', title: 'Your turn: a spacecraft', problem: 'A spacecraft has solar panels, a battery and electronic payloads. Decide what kind of power distribution it uses.', steps: [
          { prompt: 'Solar panels produce', ask: { kind: 'choice', choices: ['DC', 'AC'], answer: 0 }, hint: 'Lesson 1: PV, fuel cells, batteries.', reveal: 'DC.' },
          { prompt: 'The battery stores and delivers', ask: { kind: 'choice', choices: ['DC', 'AC'], answer: 0 }, hint: 'Electrochemistry has one current direction.', reveal: 'DC.' },
          { prompt: 'Electronic payloads need', ask: { kind: 'choice', choices: ['DC', 'AC'], answer: 0 }, hint: 'Electronics are DC loads.', reveal: 'DC.' },
          { prompt: 'So the spacecraft uses', ask: { kind: 'choice', choices: ['a DC distribution system', 'an AC distribution system at 50 Hz', 'no distribution at all'], answer: 0 }, hint: 'Every source and load on board is the same format.', reveal: 'A DC distribution system, with DC-DC converters between the bus and each load.' },
        ], finale: 'Electric vehicles and spacecraft: the two DC distribution systems of Exercise 1 (g).' },
        { type: 'quiz', question: 'In the Lecture 1 slides, a STATCOM or an active power filter is which kind of converter?', choices: ['DC → AC', 'AC → DC', 'DC → DC', 'AC → AC'], answer: 0,
          explain: 'FACTS devices such as the STATCOM and the active power filter are DC → AC converters that inject reactive or harmonic currents into the grid.' },
        { type: 'blanks', items: [
          { html: 'The only active component of a converter is the [[]].', answers: ['transistor'] },
          { html: 'The diode is a semiconductor, but it is [[]].', answers: ['passive'] },
          { html: 'Two examples of DC distribution systems are electric vehicles and [[]].', answers: ['spacecraft|spacecrafts|spaceships|satellites'] },
          { html: 'A wind turbine or PV inverter handles power in the [[]] range (µW, W, kW, MW or GW?).', answers: ['MW|megawatt|megawatts'] },
          { html: 'FACTS devices provide dynamic reactive power compensation and [[]] filtering.', answers: ['harmonic|harmonics'] },
        ] },
      ],
      lecture: [
        { say: 'What is inside a converter? Only a few parts. On the left, the active component: the transistor, a switch the controller turns on and off.', show: 0 },
        { say: 'Active means commanded: the control circuit decides when the transistor switches.',
          write: { html: '<b>active</b>: transistor, a controlled switch' } },
        { say: 'Everything else is passive: the diode, the resistor, the inductor, the capacitor and the transformer.',
          write: { html: '<b>passive</b>: diode, resistor, inductor, capacitor, transformer' } },
        { say: 'The transistor and the diode together are the semiconductor devices.',
          write: { html: 'semiconductor devices: transistor, diode' } },
        { say: 'The trap: the diode is a semiconductor, but it is passive. It conducts or blocks as the circuit dictates; nobody commands it.',
          write: { html: 'diode: cannot be commanded → passive' } },
        { say: 'Try it.', show: 2 },
        { say: 'Transistor: the only part you can command on and off.' },
        { say: 'Converters span an enormous range of power. Energy harvesting for sensors runs on micro watts, implants on milli watts, and phone chargers on about 10 watts.', clear: true, show: 3 },
        { say: 'Electric cars use tens of kilowatts, wind and solar inverters megawatts, industrial drives tens of megawatts, and an HVDC link a couple of gigawatts.',
          write: { html: 'from µW sensors to GW HVDC links' } },
        { say: 'Now the applications. DC power supplies: a laptop charger is AC to DC, and a computer power supply is DC to DC.', clear: true, show: 4 },
        { say: 'Electric drives: an industrial motor drive is AC to AC, and an electric car drivetrain is DC to AC for the motor, plus DC to DC.',
          write: { html: 'drives: AC → AC; EV drivetrain: DC → AC / DC' } },
        { say: 'Electric car chargers and charging stations take AC or DC in, and put DC into the battery.',
          write: { html: 'EV charging: AC / DC → DC' } },
        { say: 'Renewables: a wind power system converts AC to AC or DC, and a solar PV system converts DC to AC or DC.',
          write: { html: 'wind: AC → AC / DC; PV: DC → AC / DC' } },
        { say: 'And in transmission, FACTS devices, such as the static var compensator, the STATCOM and the active power filter, are DC to AC converters. They compensate reactive power on the fly and filter harmonics.',
          write: { html: 'FACTS (SVC, STATCOM, APF): DC → AC' } },
        { say: 'A worked example: trace the power through an electric car. Grid, charger, battery, inverter, motor, and a DC-DC branch for the 12 volt systems.', clear: true, show: 5 },
        { say: 'It starts at the charging station, with AC from the grid.', show: 6, step: 0 },
        { say: 'The charger converts AC to DC and fills the battery.', step: 1 },
        { say: 'The battery is DC. The drivetrain inverter converts DC to AC for the motor.', step: 2 },
        { say: 'A DC to DC converter feeds the 12 volt systems: lights, screens, electronics.', step: 3 },
        { say: 'Every load hangs on the DC battery, so the car is a DC distribution system. That answers Exercise 1, part g.', step: 4 },
        { say: 'Your turn: a spacecraft. Decide what kind of distribution it uses.', clear: true, show: 7 },
        { say: 'Right: solar panels, batteries and electronics are all DC, so a spacecraft distributes DC. Electric cars and spacecraft are the course examples.' },
        { say: 'One on the transmission devices.', show: 8 },
        { say: 'DC to AC: the slides list the STATCOM and the active power filter as DC to AC converters.' },
        { say: 'Last: fill in the gaps, then continue.', show: 9 },
        { say: 'Good.' },
        { say: 'To sum up: one active part, the transistor; the rest, diode included, are passive. Converters run from micro watts to gigawatts, in chargers, drives, cars, renewables and the grid.', clear: true,
          show: { type: 'board', title: 'Components and applications', html: 'active: transistor · passive: diode, R, L, C, transformer<br>µW to GW: chargers, drives, EVs, wind, PV, FACTS, HVDC<br>DC distribution: EVs, spacecraft' } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-why-convert',
      title: 'Problem 1 — Why convert? AC and DC applications (Exercise 1 a–c)',
      difficulty: 'core',
      examples: ['sources-loads'],
      statement: S`<p>Answer the following, in the style of Exercise 1, question 1 (a)–(c).</p>`,
      parts: [
        { label: '(a)', prompt: 'Why is the conversion between AC and DC power necessary?', kind: 'choice',
          choices: ['The grid and many applications are AC, while batteries, PV and electronics are DC; conversion lets every source be integrated with every consumer', 'DC is too dangerous to use in homes', 'AC cannot carry power over long distances', 'Converters create extra energy'], answer: 0,
          hints: ['Think of where the power comes from and what the loads want.', 'The grid is AC (historical development); batteries, PV and electronics are DC.', 'Source format and load format often differ: something has to sit between them.'] },
        { label: '(b)', prompt: 'Which list contains only AC power applications?', kind: 'choice',
          choices: ['Synchronous generator, induction machine, grid-fed incandescent lighting', 'Battery, synchronous generator, PV panel', 'Laptop, phone, PV panel', 'Fuel cell, battery, induction machine'], answer: 0,
          hints: ['Remove every list that contains a battery, a PV panel, a fuel cell or an electronic device.', 'Machines (generators and motors) and grid-fed lighting are AC.'] },
        { label: '(c)', prompt: 'Which list contains only DC power applications?', kind: 'choice',
          choices: ['Electrochemical battery, electronic devices, photovoltaic panel', 'Electronic devices, induction motor, battery', 'Synchronous generator, PV panel, laptop', 'Incandescent lamp on the grid, fuel cell, phone'], answer: 0,
          hints: ['DC sources: PV, fuel cells, batteries. DC loads: electronics.', 'Remove every list with a generator, an induction machine or grid lighting.'] },
        { label: '(d)', prompt: 'Explain in your own words why the conversion between AC and DC is necessary. Use one source–load pair as an example.', kind: 'writeup',
          solution: S`<p>Due to historical development the power grid is AC (three-phase, 50 Hz, 230 V at the socket), and many applications rely on AC: electric machines, lighting, heating. On the other hand, batteries, PV panels and all electronics use DC. Source and load formats therefore often differ, and conversion between AC and DC allows power to be exchanged between all electrical sources and consumers. Example: a laptop (DC) charged from the AC grid needs an AC → DC converter, a rectifier.</p>` },
      ],
    },
    {
      id: 'a2-conversion-applications',
      title: 'Problem 2 — Conversion applications (Exercise 1 d, e)',
      difficulty: 'core',
      examples: ['conversion-schemes'],
      statement: S`<p>Classify applications by the conversion they perform.</p>`,
      parts: [
        { label: '(a)', prompt: 'Which list contains only AC → DC conversion applications?', kind: 'choice',
          choices: ['Mobile phone charger, computer power supply, battery charger', 'Solar inverter, phone charger, battery charger', 'Industrial motor drive, laptop charger, STATCOM', 'EV drivetrain, solar inverter, wind turbine inverter'], answer: 0,
          hints: ['Ask for each device: does it take AC from the socket and deliver DC?', 'Inverters, drives and STATCOMs produce AC; remove those lists.'] },
        { label: '(b)', prompt: 'Which list contains only DC → AC conversion applications?', kind: 'choice',
          choices: ['Solar inverter, wind turbine inverter for energy storage, EV with an induction motor', 'Phone charger, solar inverter, EV with an induction motor', 'Battery charger, computer power supply, laptop charger', 'Computer power supply rails, solar inverter, phone charger'], answer: 0,
          hints: ['DC → AC converters are inverters.', 'A PV panel, a storage battery and an EV battery are DC; the grid or the motor wants AC.'] },
        { label: '(c)', prompt: 'An uninterruptible power supply (UPS) runs a computer from a battery during a blackout, giving it 230 V, 50 Hz. During the blackout the UPS works as', kind: 'choice',
          choices: ['an inverter', 'a rectifier', 'a cycloconverter', 'a buck converter'], answer: 0,
          hints: ['What does the battery give, and what does the computer plug want?', 'DC in, AC out.'] },
        { label: '(d)', prompt: 'A grid-fed variable-speed drive for a factory pump performs which conversion?', kind: 'choice',
          choices: ['AC → AC', 'AC → DC', 'DC → AC', 'DC → DC'], answer: 0,
          hints: ['Both the grid and the pump motor are AC.', 'Only the frequency changes: fixed 50 Hz in, variable frequency out.'] },
      ],
    },
    {
      id: 'a3-why-ac',
      title: 'Problem 3 — Why AC? DC distribution (Exercise 1 f, g)',
      difficulty: 'core',
      examples: ['history', 'components-applications'],
      statement: S`<p>Questions on the AC power system and on DC distribution.</p>`,
      parts: [
        { label: '(a)', prompt: 'What made AC superior to Edison’s DC for the power grid in the late 1800s?', kind: 'choice',
          choices: ['Transformers could convert the generation voltage to a very high voltage for efficient long-distance transmission', 'AC lamps were brighter', 'DC generators could not be built', 'AC lines need no insulation'], answer: 0,
          hints: [S`Look at the line loss $P_{loss} = RP^2/V^2$.`, 'Which device can change the voltage, and does it work with DC?'] },
        { label: '(b)', prompt: 'Which set lists the main drivers of AC power?', kind: 'choice',
          choices: ['AC machines (generators and motors), AC transformers, historical development', 'Batteries, PV panels, electronics', 'Lower copper cost and no reactive power', 'Semiconductor switches and microcontrollers'], answer: 0,
          hints: ['The course answer has three drivers: machines, transformers and history.', 'Batteries and electronics are DC; semiconductors came much later.'] },
        { label: '(c)', prompt: 'Which pair are both DC power distribution systems?', kind: 'choice',
          choices: ['An electric vehicle and a spacecraft', 'A house and a factory on the grid', 'An industrial motor drive and a wind turbine', 'A transmission line and a substation'], answer: 0,
          hints: ['In which systems is every source and every load DC?', 'Batteries, PV and electronics, with no grid connection while operating.'] },
        { label: '(d)', prompt: 'Explain why modern power systems operate in AC and name the main drivers of AC power.', kind: 'writeup',
          solution: S`<p>Modern power systems follow Nikola Tesla's original design: generation, transmission and distribution all use standardised sinusoidal AC at a synchronised 50/60 Hz, transmitted in three phases. AC proved superior to Edison's DC in the late 19th century because transformers can convert the generation voltage to a very high voltage, and a high voltage means a small current and a small line loss ($P_{loss} = RP^2/V^2$), so power can be sent efficiently over long distances. In addition, AC motors are used widely in industry and generators are AC machines, which makes AC the naturally economic format. The main drivers are therefore AC machines (generators and motors), AC transformers and the historical development.</p>` },
      ],
    },
    {
      id: 'a4-efficiency',
      title: 'Problem 4 — Converter efficiency and power loss',
      difficulty: 'core',
      examples: ['converter-efficiency'],
      statement: S`<p>(i) A PV inverter delivers $P_{out} = 4.85$ kW to the grid at an efficiency $\eta = 0.97$. (ii) A power supply on a test bench takes $P_{in} = 1200$ W and delivers $P_{out} = 1140$ W.</p>`,
      parts: [
        { label: '(a)', prompt: S`(i) Input power $P_{in}$ in kW.`, kind: 'numeric', answer: '5', tol: 0.01,
          hints: [S`Rearrange $\eta = P_{out}/P_{in}$ for $P_{in}$.`, S`$P_{in} = P_{out}/\eta$.`, S`$4.85 \div 0.97$.`],
          walkthrough: [
            { do: S`$\eta = \dfrac{P_{out}}{P_{in}}$`, why: 'Definition of efficiency.' },
            { do: S`$P_{in} = \dfrac{P_{out}}{\eta}$`, why: S`Both sides $\times P_{in}$, then both sides $\div\,\eta$.` },
            { do: S`$P_{in} = \dfrac{4.85}{0.97}$`, why: 'Substitute the given values.' },
            { do: S`$P_{in} = 5$ kW`, why: 'Arithmetic.' },
          ] },
        { label: '(b)', prompt: S`(i) Power loss $P_{loss}$ in W.`, kind: 'numeric', answer: '150', tol: 0.01,
          hints: [S`Energy balance: $P_{in} = P_{out} + P_{loss}$.`, S`$P_{loss} = P_{in} - P_{out} = 5 - 4.85$ kW.`],
          walkthrough: [
            { do: S`$P_{loss} = P_{in} - P_{out}$`, why: S`Energy balance, both sides $-P_{out}$.` },
            { do: S`$P_{loss} = 5 - 4.85 = 0.15$ kW`, why: 'Values from the statement and (a).' },
            { do: S`$P_{loss} = 150$ W`, why: S`$1$ kW $= 1000$ W. Check: $P_{out}(1/\eta - 1) = 4.85\cdot 0.0309 = 0.15$ kW ✓` },
          ] },
        { label: '(c)', prompt: S`(ii) Efficiency $\eta$ of the bench power supply (as a number between 0 and 1).`, kind: 'numeric', answer: '0.95', tol: 0.005,
          hints: ['Efficiency is output over input.', S`$\eta = 1140/1200$.`],
          walkthrough: [
            { do: S`$\eta = \dfrac{P_{out}}{P_{in}}$`, why: 'Definition.' },
            { do: S`$\eta = \dfrac{1140}{1200}$`, why: 'Substitute the measurements.' },
            { do: S`$\eta = 0.95$`, why: S`The other $60$ W ($5$ %) become heat.` },
          ] },
      ],
    },
    {
      id: 'a5-line-loss',
      title: 'Problem 5 — Transmission loss and voltage',
      difficulty: 'core',
      examples: ['history'],
      statement: S`<p>A transmission line with resistance $R = 0.4\ \Omega$ delivers $P = 200$ kW. Compare operation at $V = 2$ kV with operation at $V = 20$ kV.</p>`,
      parts: [
        { label: '(a)', prompt: S`Line current at $2$ kV, in A.`, kind: 'numeric', answer: '100', tol: 0.01,
          hints: [S`$P = VI$.`, S`$I = P/V = 200\,000/2000$.`],
          walkthrough: [
            { do: S`$I = \dfrac{P}{V}$`, why: S`$P = VI$, both sides $\div V$.` },
            { do: S`$I = \dfrac{2\cdot 10^5}{2\cdot 10^3}$`, why: 'Substitute in watts and volts.' },
            { do: S`$I = 100$ A`, why: S`$10^5/10^3 = 10^2$.` },
          ] },
        { label: '(b)', prompt: S`Line loss at $2$ kV, in W.`, kind: 'numeric', answer: '4000', tol: 0.01,
          hints: [S`$P_{loss} = RI^2$ or $RP^2/V^2$.`, S`$0.4\cdot 100^2$.`],
          walkthrough: [
            { do: S`$P_{loss} = R\,I^2$`, why: 'Loss in the line resistance.' },
            { do: S`$P_{loss} = 0.4\cdot 100^2 = 0.4\cdot 10\,000$`, why: 'Substitute R and the current from (a).' },
            { do: S`$P_{loss} = 4000$ W`, why: S`$2$ % of the $200$ kW.` },
          ] },
        { label: '(c)', prompt: S`Line loss at $20$ kV, in W.`, kind: 'numeric', answer: '40', tol: 0.01,
          hints: ['Ten times the voltage: what happens to the current, and to its square?', S`$I = 10$ A, so $P_{loss} = 0.4\cdot 10^2$.`],
          walkthrough: [
            { do: S`$I = \dfrac{2\cdot 10^5}{2\cdot 10^4} = 10$ A`, why: 'Ten times the voltage, one tenth of the current.' },
            { do: S`$P_{loss} = 0.4\cdot 10^2$`, why: S`$P_{loss} = RI^2$.` },
            { do: S`$P_{loss} = 40$ W`, why: S`One hundredth of (b), as $P_{loss} = RP^2/V^2$ predicts.` },
          ] },
        { label: '(d)', prompt: 'Why could Edison’s DC system not use this trick in the 1880s?', kind: 'choice',
          choices: ['There was no way to change the voltage of DC; transformers work only with AC', 'DC lines have no resistance', 'DC power cannot be measured', 'DC generators produce too high a voltage'], answer: 0,
          hints: ['Which device changed 2 kV into 20 kV?', 'A transformer needs a changing current to induce a voltage.'] },
      ],
    },
  ],
};
