// Power Electronics — Lecture 3: Power semiconductors. Ported from docs/superpowers/pe1-artifact.html.

// Lecture-only device figures (drawn flat and schematic, not to scale).
const arrow = (x1, x2, y, c) => (x2 > x1
  ? `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x1} ${y} H${x2 - 8}"/><polygon class="f${c}" points="${x2 - 9},${y - 5} ${x2},${y} ${x2 - 9},${y + 5}"/>`
  : `<path class="s${c}" style="stroke-width:2;fill:none" d="M${x1} ${y} H${x2 + 8}"/><polygon class="f${c}" points="${x2 + 9},${y - 5} ${x2},${y} ${x2 + 9},${y + 5}"/>`);
const hole = (x, y) => `<circle class="sa" style="fill:none;stroke-width:1.6" cx="${x}" cy="${y}" r="4"/>`;
const elec = (x, y) => `<circle class="fb" cx="${x}" cy="${y}" r="3.5"/>`;
const t = (x, y, s, cls = 'sch-t', a = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}"${cls[0] === 'c' ? ' style="font-size:12px"' : ''}>${s}</text>`;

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
  return String.raw`<svg viewBox="0 0 ${W} ${opt.h || 170}" role="img" aria-label="${opt.aria}">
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
  if (dop === 'B') s += t(20, 236, 'blue ring next to B: a hole, one electron missing', 'ca', 'start');
  if (dop === 'P') s += elec(194, 92) + t(20, 236, 'extra dot next to P: the free electron', 'cb', 'start');
  const what = { Si: 'pure silicon', B: 'silicon with one boron atom', P: 'silicon with one phosphorus atom' }[dop];
  return String.raw`<svg viewBox="0 0 360 244" role="img" aria-label="Silicon crystal drawn flat, ${what}: each atom shares two electrons with each of its four neighbours${dop === 'B' ? '; one bond next to the boron atom is missing an electron, a hole' : dop === 'P' ? '; the phosphorus atom has one electron left over' : ''}.">
  ${s}
</svg>`;
}

// N-channel MOSFET cross-section: n+ source and drain in a p substrate, oxide and gate between them.
const MOSFET_XS_SVG = String.raw`<svg viewBox="0 0 400 220" role="img" aria-label="N-channel MOSFET cross-section: n plus source and drain wells in a p substrate, a thin oxide and the gate between them on top, and the channel that forms under the oxide when the gate-source voltage is positive.">
  <rect class="fa" fill-opacity="0.18" x="50" y="80" width="300" height="100"/><rect class="sch" style="stroke-width:1.5" x="50" y="80" width="300" height="100"/>
  <rect class="fb" fill-opacity="0.28" x="80" y="80" width="70" height="34"/><rect class="sch" style="stroke-width:1.5" x="80" y="80" width="70" height="34"/>
  <rect class="fb" fill-opacity="0.28" x="250" y="80" width="70" height="34"/><rect class="sch" style="stroke-width:1.5" x="250" y="80" width="70" height="34"/>
  <rect style="fill:var(--muted);fill-opacity:0.35" x="140" y="70" width="120" height="10"/>
  <rect class="fc" fill-opacity="0.5" x="140" y="54" width="120" height="16"/><rect class="sch" style="stroke-width:1.5" x="140" y="54" width="120" height="16"/>
  <path class="sch" d="M115 80 V24 M285 80 V24 M200 54 V24 M200 180 V196 H30 V40 H115"/>
  <path class="sb" style="stroke-width:2.5;stroke-dasharray:6 4;fill:none" d="M150 86 H250"/>
  <text class="sch-t" x="115" y="18" text-anchor="middle">S</text><text class="sch-t" x="200" y="18" text-anchor="middle">G</text><text class="sch-t" x="285" y="18" text-anchor="middle">D</text>
  <text class="svgtxt-i" x="115" y="102" text-anchor="middle">n+</text><text class="svgtxt-i" x="285" y="102" text-anchor="middle">n+</text>
  <text class="svgtxt-i" x="200" y="160" text-anchor="middle">p substrate (body)</text>
  <text class="svgtxt" x="268" y="66">oxide</text>
  <text class="cb" x="200" y="134" text-anchor="middle" style="font-size:12px">↑ channel when VGS &gt; Vth</text>
  <text class="svgtxt" x="36" y="214">body tied to source</text>
</svg>`;

// GaN HEMT: AlGaN on GaN, the 2DEG at the interface, on a Si or SiC substrate.
const GAN_SVG = String.raw`<svg viewBox="0 0 520 200" role="img" aria-label="Gallium nitride transistor: a thin aluminium gallium nitride layer on gallium nitride, with the two-dimensional electron gas at the interface, on a silicon or silicon carbide substrate; source, gate and drain on top.">
  <rect class="fc" fill-opacity="0.25" x="50" y="60" width="300" height="24"/><rect class="sch" style="stroke-width:1.5" x="50" y="60" width="300" height="24"/>
  <rect class="fa" fill-opacity="0.18" x="50" y="84" width="300" height="60"/><rect class="sch" style="stroke-width:1.5" x="50" y="84" width="300" height="60"/>
  <rect style="fill:var(--muted);fill-opacity:0.3" x="50" y="144" width="300" height="30"/><rect class="sch" style="stroke-width:1.5" x="50" y="144" width="300" height="30"/>
  <rect class="sch" x="70" y="44" width="40" height="16"/><rect class="sch" x="180" y="44" width="40" height="16"/><rect class="sch" x="290" y="44" width="40" height="16"/>
  <text class="sch-t" x="90" y="36" text-anchor="middle">S</text><text class="sch-t" x="200" y="36" text-anchor="middle">G</text><text class="sch-t" x="310" y="36" text-anchor="middle">D</text>
  <text class="svgtxt-i" x="360" y="77">AlGaN</text><text class="svgtxt-i" x="360" y="122">GaN</text><text class="svgtxt-i" x="360" y="164">Si or SiC substrate</text>
  <path class="sb" style="stroke-width:3;fill:none" d="M50 88 H350"/><text class="cb" x="200" y="108" text-anchor="middle" style="font-size:12px">2DEG: electrons at the interface</text>
</svg>`;


const Y = 120 + 36; // under the stack
const SCHOTTKY_SVG = stackSvg([{ name: 'metal', w: 120, fill: 'c' }, { name: 'N', w: 150, fill: 'b' }], {
  left: 'A', right: 'K', junctions: [[190, 'metal–N junction: small barrier']],
  aria: 'Schottky diode: a metal layer on the anode side directly against N-type silicon on the cathode side.' });
const PIN_SVG = (rev) => stackSvg([{ name: 'p+', w: 60, fill: 'a' }, { name: 'i (n−)', w: 180, fill: 'b' }, { name: 'n+', w: 60, fill: 'b' }], {
  left: rev ? 'A (−)' : 'A', right: rev ? '(+) K' : 'K', dep: rev ? [[118, 204]] : [[118, 24], [298, 24]],
  junctions: rev ? [[220, 'reverse bias: one wide merged depletion layer']] : [[130, 'depletion'], [310, 'depletion']],
  aria: rev ? 'PIN diode, reverse biased: the depletion layer spreads over the whole intrinsic layer.' : 'PIN diode: heavily doped p plus, a wide lightly doped intrinsic n minus layer, heavily doped n plus; a thin depletion layer at each side of the intrinsic layer.' });
const BJT_SVG = stackSvg([{ name: 'N', w: 110, fill: 'b' }, { name: 'P', w: 40, fill: 'a' }, { name: 'N', w: 140, fill: 'b' }], {
  left: 'E', right: 'C', top: [[200, 'B']], junctions: [[160, 'BE forward'], [262, 'CB reverse']], h: 190,
  extra: arrow(90, 340, Y, 'b') + t(215, Y + 18, 'electrons: emitter → thin base → collector', 'cb'),
  aria: 'NPN BJT: emitter N, a thin base P, collector N; electrons injected from the emitter cross the thin base into the collector.' });
const SCR_SVG = stackSvg(['P', 'N', 'P', 'N'].map((name, i) => ({ name, w: 70, fill: i % 2 ? 'b' : 'a' })), {
  left: 'A', right: 'K', top: [[245, 'G']], junctions: [[140, 'J1'], [210, 'J2'], [280, 'J3']],
  aria: 'SCR: four layers P N P N between anode and cathode, junctions J1, J2 and J3, and the gate on the P layer next to the cathode.' });
const IGBT_SVG = stackSvg([{ name: 'n+', w: 60, fill: 'b' }, { name: 'p', w: 60, fill: 'a' }, { name: 'n− drift', w: 130, fill: 'b' }, { name: 'p+', w: 60, fill: 'a' }], {
  left: 'E', right: 'C', top: [[160, 'G (MOS gate)']], h: 215,
  extra: arrow(100, 250, Y, 'b') + t(256, Y + 4, 'electrons via the channel', 'cb', 'start') + arrow(350, 260, Y + 30, 'a') + t(254, Y + 34, 'holes from p+', 'ca', 'end'),
  aria: 'IGBT: n plus emitter, p body under a MOS gate, a wide n minus drift layer and a p plus collector; electrons come in through the channel and holes are injected from the p plus layer into the drift layer.' });

export default {
  id: 'pe-l3',
  number: 6,
  part: 'pe-devices',
  title: 'Lecture 3: Power semiconductors',
  summary: 'Doping, the PN junction, Schottky and PIN diodes, BJT, SCR, MOSFET, IGBT, their comparison, and wide-bandgap SiC/GaN.',
  intro: String.raw`<p>Doping, the PN junction, Schottky and PIN diodes, BJT, SCR, MOSFET, IGBT, their comparison, and wide-bandgap SiC/GaN.</p>`,
  lessons: [
    {
      id: 'doping',
      title: 'Silicon and doping',
      blocks: [
        { type: 'text', html: String.raw`<p>A switch can be mechanical (button), electromechanical (relay) or electrical (MOSFET). In power electronics, switches make rectifiers, active rectifiers, DC supplies and variable-frequency drives.</p>` },
        { type: 'text', html: String.raw`<ul>
<li>A semiconductor conducts between a conductor and an insulator. Its conductivity changes with doping, applied voltage or temperature. Examples: Si, Ge, GaAs.</li>
<li>Silicon: most used; second most abundant element after oxygen; 4 valence electrons forming covalent bonds in a diamond-like crystal.</li>
<li><strong>Group-3 dopant</strong> (B, Ga, In, Al) → adds <strong>holes</strong> → <strong>P-type</strong>.</li>
<li><strong>Group-5 dopant</strong> (P, As, Sb) → adds <strong>free electrons</strong> → <strong>N-type</strong>.</li>
<li>Holes (P) and free electrons (N) are the <em>mobile charge carriers</em>.</li>
</ul>` },
        { type: 'callout', kind: 'key', title: 'Memory aid', html: String.raw`<p>Silicon has 4. Group 3 brings one too few (a hole, Positive gap); group 5 one too many (an extra electron, Negative).</p>` },
        { type: 'callout', kind: 'def', title: 'Conventional current vs electron flow', html: String.raw`<p><strong>Conventional current</strong> flows + → − (Franklin, positive carriers). <strong>Electron flow</strong> is − → + (J.J. Thomson, 1897). Circuit diagrams use conventional current. In semiconductors both holes (+) and electrons (−) carry current.</p>` },
        { type: 'quiz', question: 'Doping silicon with phosphorus (group 5) produces', choices: ['P-type, majority holes', 'N-type, majority electrons', 'Intrinsic silicon', 'P-type, majority electrons'], answer: 1,
          explain: 'Group 5 (P, As, Sb) has one more valence electron than Si → extra free electrons → N-type. Group 3 (B, Ga, In, Al) → holes → P-type.' },
      ],
      lecture: [
        { say: 'Every converter you will meet in this course is built around a switch. This lecture is about the switches themselves: power semiconductors.' },
        { say: 'A switch can be mechanical, like a push button, electromechanical, like a relay, or fully electrical, like a MOSFET.', show: { type: 'board', title: 'Kinds of switch', html: 'mechanical (button) · electromechanical (relay) · electrical (MOSFET)' } },
        { say: 'Electrical switches are the ones that make rectifiers, active rectifiers, DC supplies and variable-frequency drives possible. They switch thousands of times a second, with no moving parts.' },
        { say: 'So what is a semiconductor? Its conductivity sits between a conductor and an insulator.', clear: true, show: { type: 'board', title: 'Semiconductor', html: 'between conductor and insulator · Si, Ge, GaAs' } },
        { say: 'And the useful part: you can change that conductivity with doping, with an applied voltage, or with temperature. Silicon, germanium and gallium arsenide are the classic examples.' },
        { say: 'Silicon is by far the most used. It is the second most abundant element on Earth, after oxygen.', show: { type: 'board', title: 'Silicon', html: '4 valence electrons · covalent bonds · diamond-like crystal' } },
        { say: 'Each silicon atom has 4 valence electrons, and it shares them with 4 neighbours in covalent bonds: the two dots on every bond in this flat drawing. That gives a neat, diamond-like crystal with no spare carriers. Pure silicon conducts poorly.',
          show: { type: 'figure', svg: latticeSvg('Si'), caption: 'Silicon drawn flat: each bond holds two shared electrons. The real crystal is three-dimensional, diamond-like.' } },
        { say: 'Doping means adding a few atoms of another element to that crystal. There are two directions to go.', clear: true },
        { say: 'Add a group 3 element, such as boron, gallium, indium or aluminium. It has only 3 valence electrons, so one bond is missing an electron: the blue ring next to the boron atom. That gap is a hole, and the silicon becomes P-type.',
          show: { type: 'figure', svg: latticeSvg('B'), caption: 'Group 3 dopant: B, Ga, In, Al → one electron short → <b>holes</b> → <b>P-type</b>' } },
        { say: 'Add a group 5 element instead, such as phosphorus, arsenic or antimony. It has 5 valence electrons, one more than needed, so a free electron is left over: the extra dot next to the phosphorus atom. That silicon is N-type.',
          show: { type: 'figure', svg: latticeSvg('P'), caption: 'Group 5 dopant: P, As, Sb → one electron extra → <b>free electrons</b> → <b>N-type</b>' } },
        { say: 'Holes in P-type and free electrons in N-type are called the mobile charge carriers. They are what actually carries current.' },
        { say: 'Here is an easy way to remember it. Silicon has 4. Group 3 brings one too few, a hole, a positive gap: P. Group 5 brings one too many, an extra electron: N.', show: 2 },
        { say: 'One more thing before we go on: which way does current flow?', clear: true, show: 3 },
        { say: 'Conventional current, from Franklin, flows from plus to minus, as if the carriers were positive. Real electrons flow the other way, from minus to plus. Thomson found the electron in 1897.' },
        { say: 'Circuit diagrams always use conventional current. In a semiconductor both kinds of carrier exist: holes act as positive charges, electrons as negative ones.' },
        { say: 'Your turn. Silicon doped with phosphorus: what do you get?', show: 4 },
        { say: 'Phosphorus is group 5, one electron too many, so you get N-type with electrons as the majority carriers.' },
        { say: 'To sum up: group 3 gives holes and P-type, group 5 gives free electrons and N-type. Next we put a P region next to an N region, and that makes a diode.', clear: true, show: { type: 'board', title: 'Doping in one line', html: 'group 3 → holes → P · group 5 → electrons → N' } },
      ],
    },
    {
      id: 'pn-junction',
      title: 'The PN junction diode',
      blocks: [
        { type: 'text', html: String.raw`<p><strong>PN junction diode</strong> (Russell Ohl, Bell Labs, 1939; commercial ~1947). What happens in each bias state:</p>` },
        { type: 'table', head: ['Bias', 'What happens'], rows: [
          ['Zero', 'Holes diffuse P → N, electrons N → P. This leaves negative charge on the P side and positive on the N side: the <strong>depletion layer</strong>. Its electric field stops further diffusion and forms the <strong>potential barrier</strong>. Width depends on doping levels.'],
          ['Forward (+ to P)', 'No current until the applied voltage exceeds the barrier (the <strong>knee voltage</strong>: Si 0.7 V, Ge 0.3 V). Then the depletion layer shrinks to nearly zero and current flows A → K.'],
          ['Reverse (+ to N)', 'Barrier grows; diode insulates. A small <strong>reverse leakage</strong> current flows from minority carriers (Si &lt; 20 µA, Ge &lt; 50 µA). At the <strong>breakdown voltage</strong> (around 20–30 V for common diodes) <strong>avalanche breakdown</strong> lets large reverse current flow.'],
        ] },
        { type: 'quiz', question: 'Knee voltage of a silicon PN diode', choices: ['0.3 V', '0.5 V', '0.7 V', '1.2 V'], answer: 2, explain: 'Si 0.7 V, Ge 0.3 V.' },
        { type: 'quiz', question: 'The depletion layer in an unbiased PN junction forms because', choices: ['Carriers diffuse across the junction, leaving fixed charges whose field stops further diffusion', 'The metal contact repels electrons', 'Avalanche breakdown occurs', 'The gate oxide charges up'], answer: 0,
          explain: 'Holes diffuse P → N and electrons N → P; the uncovered ions create a field and potential barrier.' },
      ],
      lecture: [
        { say: 'Put a piece of P-type silicon against a piece of N-type, and you get the simplest power semiconductor there is: the PN junction diode.' },
        { say: 'Russell Ohl found it at Bell Labs in 1939, and it was on sale around 1947. Its job is simple: let current through one way, block it the other way.', show: { type: 'board', title: 'PN junction diode', html: 'Russell Ohl, Bell Labs, 1939 · anode A on P, cathode K on N' } },
        { say: 'There are three situations to understand: no voltage, forward voltage and reverse voltage. Here they are in one table; we take them one row at a time.', show: 1 },
        { say: 'Zero bias first. Holes are the rings on the P side, electrons the dots on the N side. Right at the junction, holes diffuse from P into N, and electrons from N into P, the way the two arrows point, just as a gas spreads out.', clear: true,
          show: { type: 'figure', svg: pnSvg('zero'), caption: 'Zero bias: holes diffuse P → N, electrons N → P, and leave fixed charges behind at the junction.' } },
        { say: 'They leave behind fixed charges: the minus signs on the P side, the plus signs on the N side. That thin grey region, emptied of mobile carriers, is the depletion layer.' },
        { say: 'Those fixed charges set up an electric field, the green arrow E, and the field pushes back on further diffusion. It forms a potential barrier. How wide the layer is depends on the doping levels.', show: { type: 'board', title: 'Depletion layer', html: 'fixed charges → electric field → <b>potential barrier</b>' } },
        { say: 'Forward bias: plus to the P side. At first nothing happens, because the applied voltage has to overcome the barrier.', clear: true, show: { type: 'board', title: 'Forward bias (+ to P)', html: 'knee voltage: Si 0.7 V, Ge 0.3 V' } },
        { say: 'Above the knee voltage, about 0.7 volts for silicon and 0.3 volts for germanium, the depletion layer shrinks to almost nothing, the thin grey strip here, and current flows from anode to cathode.',
          show: { type: 'figure', svg: pnSvg('fwd'), caption: 'Forward bias, above the knee: the depletion layer is almost gone and current flows from A to K.' } },
        { say: 'Reverse bias: plus to the N side. Now the applied voltage adds to the barrier, the depletion layer grows wide, as here, and the diode insulates.',
          show: { type: 'figure', svg: pnSvg('rev'), caption: 'Reverse bias: the depletion layer is wide and the diode blocks.' } },
        { say: 'Not perfectly, though. A small reverse leakage current flows, carried by minority carriers: under 20 microamps for silicon, under 50 for germanium.', show: { type: 'board', title: 'Reverse bias (+ to N)', html: 'barrier grows · leakage: Si under 20 µA, Ge under 50 µA' } },
        { say: 'Push the reverse voltage far enough, around 20 to 30 volts for a common diode, and you reach the breakdown voltage. Avalanche breakdown then lets a large reverse current flow.', show: { type: 'board', title: 'Breakdown', html: 'about 20–30 V for common diodes → <b>avalanche</b> → large reverse current' } },
        { say: 'Quick check: the knee voltage of a silicon diode.', clear: true, show: 2 },
        { say: 'It is 0.7 volts. Germanium is the 0.3 volt one.' },
        { say: 'And one on why the depletion layer forms at all.', show: 3 },
        { say: 'Carriers diffuse across, leave fixed charges behind, and the field of those charges stops further diffusion. That field is the barrier.' },
        { say: 'To sum up: zero bias builds a barrier, forward bias above 0.7 volts conducts, reverse bias blocks with a little leakage until breakdown.', clear: true, show: { type: 'board', title: 'PN diode in one line', html: 'zero: barrier · forward: conducts above 0.7 V · reverse: blocks until breakdown' } },
      ],
    },
    {
      id: 'schottky-pin',
      title: 'Schottky and PIN diodes',
      blocks: [
        { type: 'text', html: String.raw`<p><strong>Schottky</strong> (theory: Walter Schottky 1938; commercial 1960s): P-type replaced by a metal (Al, W, Mo, Pt, Cr) forming a metal–semiconductor junction. The <strong>Schottky barrier</strong> is much smaller, because there is no P-type: only electrons are majority carriers.</p>
<p><strong>PIN</strong> (Jun-ichi Nishizawa 1950; commercial ~1952): p+ (heavy), n− (lightly doped "intrinsic", wide), n+ (heavy). Zero bias: two depletion layers. Forward: carriers injected into the intrinsic layer, low-resistance switch. Reverse: depletion regions widen and merge into one large layer, high-resistance switch. The intrinsic layer acts as a voltage-controlled resistor.</p>` },
        { type: 'table', head: ['Property (vs PN)', 'Schottky', 'PIN'], rows: [
          ['Switching speed', 'Faster', '—'],
          ['Forward voltage drop', 'Lower', 'Higher'],
          ['On-state resistance', 'Lower', 'Higher'],
          ['Reverse breakdown voltage', 'Lower', 'Higher'],
          ['Reverse leakage current', 'Higher', 'Lower'],
        ] },
        { type: 'callout', kind: 'key', title: 'Pattern', html: String.raw`<p>Schottky and PIN are mirror images. Schottky trades blocking capability for speed and low loss (low-voltage, high-frequency). PIN trades conduction loss for blocking capability (high voltage).</p>` },
        { type: 'quiz', question: 'Compared with a PN diode, a Schottky diode has', choices: ['Higher forward drop and lower leakage', 'Higher breakdown voltage', 'Slower switching', 'Lower forward drop but higher reverse leakage'], answer: 3,
          explain: 'Schottky: faster, lower drop, lower on-resistance, lower breakdown, higher leakage. Metal–N junction, majority carriers only.' },
        { type: 'quiz', question: 'The main benefit of the lightly doped intrinsic layer in a PIN diode is', choices: ['Lower forward voltage drop', 'Higher reverse breakdown voltage', 'Faster switching than Schottky', 'Higher leakage current'], answer: 1,
          explain: 'Under reverse bias the two depletion regions merge into one wide layer: high breakdown, low leakage. Cost: higher on-resistance and forward drop.' },
      ],
      lecture: [
        { say: 'An ordinary PN diode is a compromise. Change its structure, and you can trade one property for another. Two famous variants do exactly that: the Schottky diode and the PIN diode.' },
        { say: 'Schottky first. Walter Schottky worked out the theory in 1938, and the devices became commercial in the 1960s.', clear: true, show: { type: 'board', title: 'Schottky diode', html: 'metal (Al, W, Mo, Pt, Cr) on N-type · metal–semiconductor junction' } },
        { say: 'The trick: the P-type side is replaced by a metal, such as aluminium, tungsten, molybdenum, platinum or chromium. The junction is between a metal and N-type silicon, as drawn here.',
          show: { type: 'figure', svg: SCHOTTKY_SVG, caption: 'Schottky diode: metal on the anode side, directly against N-type silicon.' } },
        { say: 'With no P-type there are no holes involved. Only electrons are majority carriers, and the Schottky barrier is much smaller than a PN barrier.' },
        { say: 'Now PIN. Jun-ichi Nishizawa invented it in 1950, and it was commercial around 1952.', clear: true, show: { type: 'board', title: 'PIN diode', html: 'p+ (heavy) · n− (light, wide, "intrinsic") · n+ (heavy)' } },
        { say: 'It has three layers, left to right: a heavily doped p plus, a wide, lightly doped n minus layer in the middle, which we call intrinsic, and a heavily doped n plus.',
          show: { type: 'figure', svg: PIN_SVG(false), caption: 'PIN diode at zero bias: p+, the wide intrinsic n− layer, n+, and a thin depletion layer at each side of it.' } },
        { say: 'At zero bias there are two depletion layers, the grey strips at each side of the intrinsic layer.' },
        { say: 'Forward biased, carriers are injected into the intrinsic layer, and it becomes a low-resistance switch.', show: { type: 'board', title: 'PIN behaviour', html: 'forward: carriers injected → low R · reverse: depletion layers merge → high R' } },
        { say: 'Reverse biased, the two depletion regions widen and merge into one large layer, grey across the whole middle here: a high-resistance switch. So the intrinsic layer works like a voltage-controlled resistor.',
          show: { type: 'figure', svg: PIN_SVG(true), caption: 'PIN diode, reverse biased: one wide merged depletion layer.' } },
        { say: 'Here is how both compare with an ordinary PN diode.', clear: true, show: 1 },
        { say: 'The Schottky is faster, has a lower forward drop and lower on-resistance. The price: a lower breakdown voltage and more reverse leakage.' },
        { say: 'The PIN goes the other way: higher forward drop and on-resistance, but a higher breakdown voltage and less leakage.' },
        { say: 'Notice the pattern: they are mirror images. Schottky trades blocking for speed and low loss, so it suits low-voltage, high-frequency work. PIN trades conduction loss for blocking, so it suits high voltage.', show: 2 },
        { say: 'Your turn: what does a Schottky have compared with a PN diode?', clear: true, show: 3 },
        { say: 'Lower forward drop but higher reverse leakage. Speed and low loss, paid for in blocking.' },
        { say: 'And the PIN diode: what does the intrinsic layer buy you?', show: 4 },
        { say: 'Higher reverse breakdown voltage. The merged depletion layer is wide, so it blocks a lot of voltage with little leakage.' },
        { say: 'To sum up: Schottky for low voltage and high speed, PIN for high voltage.', clear: true, show: { type: 'board', title: 'Diode choice', html: 'Schottky: fast, low drop, low blocking · PIN: high blocking, higher drop' } },
      ],
    },
    {
      id: 'transistors',
      title: 'Transistors: BJT, SCR, MOSFET, IGBT',
      blocks: [
        { type: 'table', head: ['Device', 'Origin', 'Structure / terminals', 'Control'], rows: [
          ['BJT', 'Shockley, Bell Labs, 1948', 'NPN or PNP; emitter, base, collector. NPN: electrons majority; PNP: holes. Arrow shows current direction.', 'Small base current controls large C–E current (current-controlled)'],
          ['SCR (thyristor)', 'GE, 1956', 'PNPN, 3 junctions J1–J3; anode (heavily doped P), cathode, gate (on the P layer near the cathode)', 'Gate current pulse turns on; latches; turned off only by reverse-biasing A–K'],
          ['MOSFET', 'Atalla &amp; Kahng, Bell Labs, 1959', 'Gate, drain, source, body (body tied to source → 3 terminals). Gate insulated by SiO₂. N-channel: n+ D/S in p substrate. P-channel: the reverse.', 'Gate–source voltage (voltage-controlled)'],
          ['IGBT', 'Baliga, GE, 1977', 'Four layers (NPNP) with MOS gate; gate, emitter, collector. Combines MOSFET, BJT and SCR.', 'Gate–emitter voltage'],
        ] },
        { type: 'callout', kind: 'warn', title: 'Date conflicts between L1 and L3', html: String.raw`<p>SCR 1957 vs 1956, MOSFET 1960 vs 1959, IGBT 1982 vs 1977 (the L1 timeline gives the first year, this L3 table the second). If an exam question asks a year, check whether the options contain only one of the two; if both appear, the question is probably from the lecture on that topic (L3 for devices).</p>` },
        { type: 'text', html: String.raw`<p><strong>BJT on</strong>: base–emitter junction forward biased, collector–base reverse biased. Carriers are injected from emitter into the base; the base is thin, so they cross into the collector. <strong>Off</strong>: base–emitter reverse biased, no current.</p>
<p><strong>SCR modes</strong>:</p>
<ul>
<li><em>Forward blocking</em> (anode +): outer junctions J1, J3 forward biased, <strong>middle J2 reverse biased</strong> → blocks. No gate current, stays off.</li>
<li><em>Reverse blocking</em> (anode −): J1, J3 reverse biased, J2 forward → blocks. Gate signal does not help; stays off.</li>
<li><em>Forward conduction</em>: a sufficient gate–cathode current pulse injects holes, the middle depletion layer breaks down, device conducts. The outer layers then keep supplying carriers regardless of the gate: <strong>latched on</strong>. Turn-off requires reverse bias across A–K.</li>
</ul>
<p><strong>MOSFET</strong>: gate–oxide–body forms a capacitor. Off: non-positive $V_{GS}$, junctions blocked by depletion layers. On: positive $V_{GS}$ repels holes under the oxide and draws electrons in from n+ regions, creating an <strong>inversion n layer</strong> (the channel). Drain–source voltage then drives electrons through all-n path; majority carriers only, no diffusion current. Modes: <em>enhancement</em> = normally open (off at $V_{GS}=0$); <em>depletion</em> = normally closed.</p>
<p><strong>IGBT</strong>: positive $V_{GE}$ creates the N channel (MOSFET mechanism). That electron current drives hole injection from the outer p+ layer into the n− drift layer, which removes the inner depletion layer (BJT mechanism) and gives a hole current path too. Result: MOS-easy gate drive with bipolar-low conduction loss at high current.</p>` },
        { type: 'quiz', question: 'In SCR forward blocking mode (anode positive, no gate current)', choices: ['All three junctions are reverse biased', 'J1 and J3 reverse, J2 forward', 'J1 and J3 forward, J2 reverse', 'Only J1 is reverse biased'], answer: 2,
          explain: 'The middle junction J2 blocks the forward voltage. In reverse blocking it is the other way round.' },
        { type: 'quiz', question: 'Once an SCR is latched on, it turns off when', choices: ['The anode–cathode voltage is reversed', 'The gate current is removed', 'A negative gate pulse is applied', String.raw`$V_{GS}$ drops below threshold`], answer: 0,
          explain: 'After latching, the gate has lost control; the outer layers keep supplying carriers. Reverse bias across A–K is needed.' },
      ],
      lecture: [
        { say: 'A diode switches by itself, depending on the voltage. To build a converter you need a switch you can control: turn it on and off when you choose. That is what transistors and thyristors do.' },
        { say: 'Four devices matter here: the BJT, the SCR, the MOSFET and the IGBT. This table lists who made them, their terminals, and how you control them.', show: 0 },
        { say: 'Watch the control column. The BJT is current-controlled. The SCR is turned on by a gate pulse. The MOSFET and the IGBT are voltage-controlled.' },
        { say: 'A warning about dates. The first lecture and this one give different years for the SCR, the MOSFET and the IGBT.', show: 1 },
        { say: 'The first lecture says 1957, 1960 and 1982; this one says 1956, 1959 and 1977. If an exam offers both years, the question probably comes from the device lecture, so pick this one.' },
        { say: 'Let us see how each one works, starting with the BJT, the bipolar junction transistor. Shockley, Bell Labs, 1948.', clear: true, show: { type: 'board', title: 'BJT', html: 'emitter, base, collector · NPN or PNP · small base current controls large C–E current' } },
        { say: 'To turn it on, forward bias the base-emitter junction and reverse bias the collector-base junction. Carriers are injected from the emitter into the base.',
          show: { type: 'figure', svg: BJT_SVG, caption: 'NPN BJT: emitter N, a thin base P, collector N.' } },
        { say: 'The base is thin, so most of them shoot straight through into the collector, along the arrow. A small base current controls a large collector current. Reverse bias the base-emitter junction, and it turns off.' },
        { say: 'Next, the SCR, or thyristor. General Electric, 1956. It has four layers, P N P N, and so three junctions: J1, J2 and J3. The gate connects to the P layer next to the cathode.', clear: true,
          show: { type: 'figure', svg: SCR_SVG, caption: 'SCR (thyristor): P N P N · junctions J1, J2, J3 · anode, cathode, gate.' } },
        { say: 'Forward blocking: anode positive, no gate current. The outer junctions J1 and J3 are forward biased, but the middle one, J2, is reverse biased, so the device blocks.', show: { type: 'board', title: 'Forward blocking', html: 'anode + · J1, J3 forward · <b>J2 reverse</b> → blocks' } },
        { say: 'Reverse blocking: anode negative. Now J1 and J3 are reverse biased and J2 is forward biased. It blocks again, and a gate signal does not help.', show: { type: 'board', title: 'Reverse blocking', html: 'anode − · <b>J1, J3 reverse</b> · J2 forward → blocks' } },
        { say: 'Forward conduction: with the anode positive, send a big enough gate current pulse. It injects holes, the middle depletion layer breaks down, and the device conducts.', show: { type: 'board', title: 'Forward conduction', html: 'gate pulse → J2 breaks down → conducts → <b>latched</b>' } },
        { say: 'Here is the key point. Once it conducts, the outer layers keep supplying carriers whatever the gate does. It is latched on. The only way off is to reverse bias the anode to cathode.' },
        { say: 'Check yourself on the blocking mode.', show: 3 },
        { say: 'In forward blocking, the outer junctions are forward biased and the middle junction, J2, does the blocking.' },
        { say: 'And how does a latched SCR turn off?', show: 4 },
        { say: 'Only by reversing the anode to cathode voltage. Removing the gate current does nothing once it has latched.' },
        { say: 'Now the MOSFET. Atalla and Kahng, Bell Labs, 1959. Terminals: gate, drain, source, and a body, which is tied to the source, so you see 3.', clear: true, show: { type: 'board', title: 'MOSFET', html: 'gate, drain, source (body tied to source) · gate insulated by SiO₂' } },
        { say: 'The gate is insulated from the silicon by a thin layer of oxide, so gate, oxide and body form a capacitor. In an N-channel device, n plus drain and source sit in a p substrate, as in this cross-section.',
          show: { type: 'figure', svg: MOSFET_XS_SVG, caption: 'N-channel MOSFET cross-section: n+ source and drain in a p substrate, oxide and gate between them.' } },
        { say: 'With zero or negative gate-source voltage, depletion layers block both junctions: off.', show: { type: 'board', title: 'MOSFET on', html: 'V<sub>GS</sub> &gt; 0 → holes pushed away, electrons drawn in → <b>inversion n layer</b> (channel)' } },
        { say: 'With a positive gate-source voltage, holes are pushed away from under the oxide and electrons are drawn in from the n plus regions. They form an inversion layer of n type under the oxide, the dashed line: the channel.' },
        { say: 'Now the drain-source voltage drives electrons along a path that is all n. Only majority carriers, no diffusion current, which is why it switches so fast.' },
        { say: 'Two modes exist. Enhancement mode is normally open, off at zero gate voltage. Depletion mode is normally closed.', show: { type: 'board', title: 'Modes', html: 'enhancement: normally open · depletion: normally closed' } },
        { say: 'Finally, the IGBT. Baliga, General Electric, 1977. Four layers, N P N P, with a MOS gate. Terminals: gate, emitter, collector.', clear: true, show: { type: 'board', title: 'IGBT', html: 'gate, emitter, collector · MOS gate on four layers · MOSFET + BJT + SCR' } },
        { say: 'A positive gate-emitter voltage creates an N channel, just like a MOSFET. That electron current then drives holes from the outer p plus layer into the n minus drift layer: the two arrows here.',
          show: { type: 'figure', svg: IGBT_SVG, caption: 'IGBT: n+ emitter, p body under the MOS gate, a wide n− drift layer, p+ collector.' } },
        { say: 'Those holes remove the inner depletion layer, the BJT mechanism, and add a second current path. So you get the easy gate drive of a MOSFET with the low conduction loss of a bipolar device at high current.' },
        { say: 'To sum up: BJT, current-controlled. SCR, a gate pulse turns it on, it latches, reverse bias turns it off. MOSFET and IGBT, gate voltage controlled.', clear: true, show: { type: 'board', title: 'Control in one line', html: 'BJT: base current · SCR: gate pulse, latches · MOSFET: V<sub>GS</sub> · IGBT: V<sub>GE</sub>' } },
      ],
    },
    {
      id: 'comparison-wbg',
      title: 'MOSFET vs BJT vs IGBT, and wide bandgap',
      blocks: [
        { type: 'text', html: String.raw`<p><strong>MOSFET vs BJT (slide 29).</strong> MOSFET advantages: faster switching; higher input impedance (less switching/drive loss); no built-in forward voltage drop (no potential barrier in the channel); smaller (higher power density). Disadvantages: higher on-state resistance (conduction loss), lower current rating, more expensive. Uses: SMPS, consumer and automotive electronics, high-efficiency fast switching.</p>` },
        { type: 'table', head: ['Parameter', 'BJT', 'MOSFET', 'IGBT'], rows: [
          ['Switching speed', 'Slow (µs)', 'Fast (ns)', 'Medium-fast'],
          ['On-state resistance', 'Low', 'Medium', 'Low'],
          ['Switching loss', 'High', 'Low', 'Low'],
          ['Breakdown voltage', 'High (&lt; 1 kV)', 'High (&lt; 1 kV)', 'Very high (&gt; 1 kV)'],
          ['Current rating', 'High (&lt; 500 A)', 'Low (&lt; 200 A)', 'Very high (&gt; 500 A)'],
          ['Unit cost', 'Low', 'Medium', 'High'],
        ] },
        { type: 'text', html: String.raw`<p>IGBT uses: high-power SMPS, high-power consumer and automotive electronics, EV charging, motor control.</p>` },
        { type: 'text', html: String.raw`<p><strong>Wide bandgap (WBG)</strong></p>
<ul>
<li>Bandgap 2–3× that of silicon. Materials: GaN, SiC. Benefits: higher temperature and voltage tolerance, higher efficiency, more compact.</li>
<li><strong>SiC MOSFET</strong>: same MOS structure as Si-MOSFET on a SiC substrate; the drift layer is much thinner and more heavily doped → lower on-resistance.</li>
<li><strong>GaN</strong>: no doped regions. A heterojunction of AlGaN and GaN; because the bandgaps differ, electrons accumulate at the interface forming a <strong>2DEG</strong> (two-dimensional electron gas), a nanometre-thin channel with very high electron mobility. Usually GaN-on-Si or GaN-on-SiC substrates for cost and thermal reasons.</li>
<li>Trend: SiC MOSFETs and GaN devices are replacing Si transistors; MOSFET and IGBT remain the most used so far.</li>
</ul>` },
        { type: 'quiz', question: 'For a 1.2 kV, 600 A motor-drive switch, the table points to', choices: ['IGBT', 'MOSFET', 'BJT', 'Schottky diode'], answer: 0,
          explain: 'IGBT: breakdown &gt; 1 kV, current &gt; 500 A, low on-resistance.' },
        { type: 'quiz', question: 'Conduction in a GaN device happens in', choices: ['A heavily doped p+ region', 'An inversion layer under SiO₂', 'A 2DEG at the AlGaN/GaN heterojunction', 'The depletion layer'], answer: 2,
          explain: 'GaN has no doped regions; the bandgap difference accumulates electrons at the interface into a very high-mobility 2D electron gas.' },
      ],
      lecture: [
        { say: 'You know how the transistors work. The practical question is: which one do I pick for my converter? And what is coming next?' },
        { say: 'Start with the MOSFET against the BJT.', clear: true, show: { type: 'board', title: 'MOSFET vs BJT', html: '+ faster · high input impedance · no forward drop · smaller<br>− higher on-resistance · lower current · costlier' } },
        { say: 'The MOSFET switches faster. Its input impedance is high, so it takes little drive power and switching loss is low.' },
        { say: 'There is no potential barrier in the channel, so no built-in forward voltage drop. And it is smaller, which means higher power density.' },
        { say: 'The downsides: a higher on-state resistance, so more conduction loss, a lower current rating, and a higher price. You find MOSFETs in switch-mode supplies, consumer and automotive electronics, anywhere fast, efficient switching matters.' },
        { say: 'Now all three side by side.', clear: true, show: 1 },
        { say: 'Speed: the BJT is slow, microseconds. The MOSFET is fast, nanoseconds. The IGBT sits in between.' },
        { say: 'On-state resistance is low for the BJT and the IGBT, medium for the MOSFET. Switching loss is high only for the BJT.' },
        { say: 'Voltage and current are where the IGBT wins: breakdown above 1 kilovolt, and current above 500 amps. The MOSFET stays under about 200 amps. The price for the IGBT is the highest unit cost.' },
        { say: 'That is why IGBTs run high-power supplies, EV chargers and motor control.', show: 2 },
        { say: 'Try it: a switch for a motor drive at 1.2 kilovolts and 600 amps.', show: 4 },
        { say: 'The IGBT. It is the only one in the table rated above 1 kilovolt and above 500 amps.' },
        { say: 'Last topic: wide bandgap. The bandgap is the energy an electron needs to break free and conduct.', clear: true, show: { type: 'board', title: 'Wide bandgap (WBG)', html: 'bandgap 2–3 × silicon · GaN, SiC · hotter, higher voltage, more efficient, smaller' } },
        { say: 'Wide-bandgap materials, gallium nitride and silicon carbide, have a bandgap 2 to 3 times that of silicon. They tolerate higher temperature and voltage, they are more efficient, and the devices are more compact.' },
        { say: 'A silicon carbide MOSFET has the same structure as a silicon MOSFET, just on a silicon carbide substrate.', show: { type: 'board', title: 'SiC MOSFET', html: 'same MOS structure · thinner, more heavily doped drift layer → lower on-resistance' } },
        { say: 'Its drift layer can be much thinner and more heavily doped, and that gives a lower on-resistance.' },
        { say: 'Gallium nitride is different: it has no doped regions at all. It uses a heterojunction, a layer of aluminium gallium nitride on gallium nitride.', show: { type: 'board', title: 'GaN', html: 'AlGaN / GaN heterojunction → <b>2DEG</b>: nanometre-thin, very high electron mobility' } },
        { say: 'Because the two bandgaps differ, electrons pile up at the interface, the line between the two layers here. They form a two-dimensional electron gas, a channel only nanometres thin with very high electron mobility.',
          show: { type: 'figure', svg: GAN_SVG, caption: 'Gallium nitride transistor: AlGaN on GaN, the 2DEG at the interface, on a Si or SiC substrate.' } },
        { say: 'For cost and heat reasons, gallium nitride is usually grown on a silicon or silicon carbide substrate.' },
        { say: 'Where conduction happens in a gallium nitride device: your call.', show: 5 },
        { say: 'In the two-dimensional electron gas at the heterojunction. There is no doping and no oxide inversion layer.' },
        { say: 'The trend: silicon carbide and gallium nitride are replacing silicon transistors, though MOSFETs and IGBTs are still the most used today.', clear: true, show: { type: 'board', title: 'Picking a switch', html: 'fast, moderate power: MOSFET · above 1 kV, 500 A: IGBT · next: SiC, GaN' } },
      ],
    },
  ],
  matlab: [],
  assignments: [],
};
