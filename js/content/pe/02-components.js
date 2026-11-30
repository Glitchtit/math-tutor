// Power Electronics — Lecture 2.1: Laws and circuit components. Ported from docs/superpowers/pe1-artifact.html.

// Lecture-only figures.
const ZIG = 'l-8 4 l16 8 l-16 8 l16 8 l-16 8 l16 8 l-8 4'; // vertical resistor, 48 tall
const dividerSvg = (load) => String.raw`<svg viewBox="-24 0 384 190" role="img" aria-label="Voltage divider: source ${load ? '24 V' : 'Vin'}, R1 and R2 in series; the output Vout is taken across R2${load ? ', with a load RL connected in parallel with R2' : ''}.">
  <path class="sch" d="M50 75 V25 H150 V40 ${ZIG} V110 ${ZIG} V170 H50 V115 M150 95 H296 M150 170 H296"/>
  <circle class="sch" cx="50" cy="95" r="20"/><text class="sch-t" x="45" y="89">+</text><text class="sch-t" x="46" y="111">−</text>
  <text class="sch-t" x="24" y="99" text-anchor="end">${load ? '24 V' : 'Vin'}</text>
  <text class="sch-t" x="164" y="68">${load ? 'R1 4.7Ω' : 'R1'}</text><text class="sch-t" x="164" y="138">${load ? 'R2 1.2Ω' : 'R2'}</text>
  <circle class="dot" cx="150" cy="95" r="3.5"/><circle class="dot" cx="150" cy="170" r="3.5"/>
  <circle class="sch" cx="300" cy="95" r="4"/><circle class="sch" cx="300" cy="170" r="4"/>
  <text class="cb" x="310" y="100" style="font-size:13px">+</text><text class="cb" x="310" y="137" style="font-size:13px">Vout</text><text class="cb" x="310" y="174" style="font-size:13px">−</text>
  ${load ? String.raw`<path class="sc" style="fill:none;stroke-width:2" d="M240 95 V110 ${ZIG} V170"/><circle class="dot" cx="240" cy="95" r="3.5"/><circle class="dot" cx="240" cy="170" r="3.5"/><text class="cc" x="254" y="138" style="font-size:13px">RL</text>` : ''}
</svg>`;

const CAP_SVG = String.raw`<svg viewBox="0 0 300 150" role="img" aria-label="Capacitor: two parallel plates with a dielectric between them; plus charges on the left plate, minus charges on the right, and the electric field E pointing across the gap.">
  <rect class="fc" fill-opacity="0.18" x="128" y="30" width="44" height="80"/>
  <path class="sch" d="M20 70 H124 M176 70 H280"/>
  <path class="sch" style="stroke-width:5" d="M126 28 V112 M174 28 V112"/>
  <text class="ca" x="108" y="45" style="font-size:14px">+</text><text class="ca" x="108" y="100" style="font-size:14px">+</text>
  <text class="cb" x="182" y="45" style="font-size:14px">−</text><text class="cb" x="182" y="100" style="font-size:14px">−</text>
  <path class="sg" style="stroke-width:1.6;fill:none" d="M134 50 H160 M134 90 H160"/><polygon class="fg" points="160,46 168,50 160,54"/><polygon class="fg" points="160,86 168,90 160,94"/>
  <text class="cg" x="144" y="75" style="font-size:13px">E</text>
  <text class="svgtxt" x="112" y="130">dielectric</text><text class="svgtxt-i" x="96" y="20">plate</text><text class="svgtxt-i" x="164" y="20">plate</text>
</svg>`;

const COIL_SVG = String.raw`<svg viewBox="0 0 300 130" role="img" aria-label="Inductor: a coil with current i flowing in at the left; the voltage v is marked plus at the left end and minus at the right, a drop in the direction of the current.">
  <path class="sch" d="M20 70 H90 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 H280"/>
  <path class="sg" style="stroke-width:2;fill:none" d="M30 55 H62"/><polygon class="fg" points="62,50 72,55 62,60"/><text class="cg" x="42" y="45" style="font-size:13px">i</text>
  <text class="ca" x="80" y="100" style="font-size:14px">+</text><text class="ca" x="138" y="104" style="font-size:13px">v</text><text class="ca" x="208" y="100" style="font-size:14px">−</text>
  <text class="sch-t" x="138" y="40">L</text>
</svg>`;

const DIODE_SVG = String.raw`<svg viewBox="0 0 260 110" role="img" aria-label="Diode symbol: anode A on the left, cathode K on the right; current flows from A to K.">
  <path class="sch" d="M20 45 H110 M130 45 H240 M130 30 V60"/><polygon class="sch" points="110,30 110,60 130,45"/>
  <text class="sch-t" x="20" y="34">A</text><text class="sch-t" x="230" y="34">K</text>
  <path class="sg" style="stroke-width:2;fill:none" d="M80 80 H160"/><polygon class="fg" points="160,75 170,80 160,85"/><text class="cg" x="72" y="100" style="font-size:13px">current: A to K only</text>
</svg>`;

const MOSFET_SWITCH_SVG = String.raw`<svg viewBox="0 0 330 150" role="img" aria-label="N-channel MOSFET symbol with gate G, drain D and source S, drawn equal to a plain switch between D and S that the gate opens and closes.">
  <g transform="translate(20,15)"><path class="sch" d="M0 80 H34 M34 40 V80 M44 34 V48 M44 54 V66 M44 72 V86 M44 40 H80 V5 M44 60 H80 V115 M44 79 H80"/><polygon style="fill:var(--ink)" points="46,60 58,55 58,65"/><text class="sch-t" x="0" y="72">G</text><text class="sch-t" x="88" y="12">D</text><text class="sch-t" x="88" y="118">S</text></g>
  <text class="sch-t" x="150" y="80" style="font-size:20px">≡</text>
  <g transform="translate(210,15)"><path class="sch" d="M40 5 V45 M40 85 V115 M40 85 L64 50"/><circle class="sch" cx="40" cy="45" r="3"/><circle class="sch" cx="40" cy="85" r="3"/><text class="sch-t" x="48" y="12">D</text><text class="sch-t" x="48" y="118">S</text><path class="ax" style="stroke-dasharray:4 3" d="M0 66 H50"/><text class="sch-t" x="-6" y="60">G</text></g>
</svg>`;

export default {
  id: 'pe-l2-components',
  number: 3,
  part: 'pe-basics',
  title: 'Lecture 2.1: Laws and circuit components',
  summary: 'Quantities, Ohm, power, series and parallel resistors, the voltage divider, capacitor, inductor, diode and the transistor as a switch.',
  intro: String.raw`<p>Quantities, Ohm, power, series and parallel resistors, the voltage divider, capacitor, inductor, diode and the transistor as a switch.</p>`,
  lessons: [
    // ------------------------------------------------------------------ quantities and laws
    {
      id: 'quantities-laws',
      title: 'Quantities and laws',
      blocks: [
        { type: 'text', html: String.raw`<p>Circuit components control, convert or condition energy. Circuit analysis examines voltage, current and power. Tools: Ohm, Kirchhoff, (Fourier). Purpose: modelling and performance evaluation (losses, dynamics, resonance).</p>
<h3>Quantities</h3>
<ul>
<li><b>Current</b> $i=\dfrac{dq}{dt}$ [A]: how much charge passes per second (a rate, toolkit M6). 1 A = 1 C/s.</li>
<li><b>Voltage</b> $v=v_1-v_2$ [V]: potential difference between two points, how hard charges are pushed.</li>
<li><b>Power</b> $P=VI$ [W]: rate of energy transfer. 1 W = 1 J/s.</li>
</ul>
<h3>Laws</h3>` },
        { type: 'table',
          head: ['Law', 'Who / when', 'Statement'],
          rows: [
            ['Ohm', 'Georg Simon Ohm, 1827', String.raw`Current in a conductor is proportional to the voltage across it: $V=IR$`],
            ['Faraday', 'Michael Faraday, 1831', String.raw`1st: an EMF is induced in an $N$-turn coil when the linked flux changes. 2nd: its magnitude is proportional to the rate of change of flux. $e=-N\,d\Phi/dt$`],
            ['Lenz', 'Heinrich Lenz, 1834', 'The induced EMF opposes the change in flux. Lenz gives the <em>direction</em> (the minus sign)'],
            ['Kirchhoff', 'Gustav Robert Kirchhoff, 1845', 'KCL: algebraic sum of currents at a junction is zero. KVL: around any closed loop, sum of EMFs = sum of voltage drops'],
          ] },
        { type: 'quiz', question: 'Lenz\'s law determines',
          choices: ['The magnitude of the induced EMF', 'The relation between charge and voltage', 'The direction of the induced EMF (it opposes the change in flux)', 'The sum of currents at a node'], answer: 2,
          explain: 'Faraday\'s second law gives the magnitude; Lenz gives the direction, the minus sign.' },
      ],
      lecture: [
        { say: 'Every circuit component does one of three jobs: it controls, converts or conditions energy. To judge how well it does that job, we need three quantities: current, voltage and power.',
          show: { type: 'board', html: 'Components control, convert or condition <b>energy</b>' } },
        { say: 'Current is how much charge passes a point per second: d q by d t. Its unit is the ampere, and one ampere is one coulomb per second.',
          show: { type: 'board', title: 'Current', tex: String.raw`i=\frac{dq}{dt}\quad[\text{A}]` } },
        { say: 'Voltage is the difference in potential between two points: v 1 minus v 2. Think of it as how hard the charges are being pushed. Its unit is the volt.',
          show: { type: 'board', title: 'Voltage', tex: String.raw`v=v_1-v_2\quad[\text{V}]` } },
        { say: 'Power is the rate at which energy is transferred: voltage times current. One watt is one joule per second.',
          show: { type: 'board', title: 'Power', tex: String.raw`P=V\,I\quad[\text{W}]` } },
        { say: 'With these three quantities we can state the four laws the whole course rests on.', clear: true, show: 1 },
        { say: 'Ohm, 1827: the current through a conductor is proportional to the voltage across it. V equals I times R.',
          show: { type: 'board', title: 'Ohm', tex: String.raw`V=I\,R` } },
        { say: 'Faraday, 1831: when the magnetic flux through a coil of N turns changes, a voltage is induced, and its size is proportional to how fast the flux changes.',
          show: { type: 'board', title: 'Faraday', tex: String.raw`e=-N\,\frac{d\Phi}{dt}` } },
        { say: 'Lenz, 1834, adds the direction: the induced voltage opposes the change in flux. That is the minus sign in Faraday\'s formula.' },
        { say: 'Kirchhoff, 1845, gives two rules. The current law: the currents at a junction add up to zero. The voltage law: around any closed loop, the sources add up to the voltage drops.',
          show: { type: 'board', title: 'Kirchhoff', html: String.raw`KCL: $\sum i=0$ at a junction<br>KVL: $\sum$ EMFs $=\sum$ drops around a loop` } },
        { say: 'Quick check: what does Lenz\'s law determine?', clear: true, show: 2 },
        { say: 'Right: Faraday gives the size of the induced voltage, and Lenz gives its direction, the minus sign.' },
        { say: 'To sum up: three quantities and four laws. Ohm and Kirchhoff do most of the work in circuit analysis; Faraday and Lenz return when we meet the inductor.', clear: true,
          show: { type: 'board', title: 'Summary', html: String.raw`$i=\frac{dq}{dt}$, $P=VI$<br>Ohm: $V=IR$<br>Kirchhoff: KCL, KVL<br>Faraday and Lenz: $e=-N\frac{d\Phi}{dt}$` } },
      ],
    },

    // ------------------------------------------------------------------ resistors
    {
      id: 'resistors',
      title: 'Resistor power, series and parallel',
      blocks: [
        { type: 'text', html: String.raw`<h3>Resistor power</h3>` },
        { type: 'derive', symbolic: true, title: String.raw`Resistor power: $P=I^2R=V^2/R$`, colors: { V: 1, IR: 1, I: 2, VR: 3 },
          steps: [
            { kind: 'start', label: 'Two known relations',
              from: String.raw`P=\T{V-1}{V}\,I\qquad\qquad \T{V-2}{V}=\T{IR-1}{IR}`,
              to: String.raw`P=\T{V-1}{V}\,I\qquad\qquad \T{V-2}{V}=\T{IR-1}{IR}`,
              why: String.raw`Definition of power, and Ohm's law. $V$ is coloured because we will swap it out.` },
            { kind: 'sub', label: String.raw`Put $IR$ in place of $V$`, to: String.raw`P=\T{IR-1}{(IR)}\,I`, arrows: { 'IR-1': 'replaces V' },
              why: String.raw`Ohm's law says $V$ and $IR$ are equal, so $IR$ can stand where $V$ stood.` },
            { kind: 'calc', label: 'Reorder the factors', from: String.raw`P=(\T{I-1}{I}R)\,\T{I-2}{I}`, to: String.raw`P=\T{I-1}{I}\cdot\T{I-2}{I}\cdot R`, arrows: { 'I-2': 'order does not matter' },
              why: 'Order of multiplication does not matter, so the two currents can sit next to each other.' },
            { kind: 'calc', label: String.raw`$I\cdot I=I^2$`, to: String.raw`P=\T{I-1}{I^2}R`, map: { 'I-2': ['I-1'] },
              why: String.raw`$I\cdot I$ is written $I^2$.` },
            { kind: 'result', label: String.raw`Or swap $I$ instead, using $I=V/R$`,
              from: String.raw`P=V\cdot\T{I-3}{I}\qquad \T{I-4}{I}=\T{VR-1}{\frac{V}{R}}`,
              to: String.raw`P=V\cdot\T{VR-1}{\frac{V}{R}}`, arrows: { 'VR-1': 'replaces I' },
              why: String.raw`Ohm's law solved for the current says $I$ and $\frac{V}{R}$ are equal, so $\frac{V}{R}$ can stand where $I$ stood.` },
            { kind: 'result', label: String.raw`$V\cdot\frac{V}{R}=\frac{V^2}{R}$`, from: String.raw`P=V\cdot\frac{V}{R}`, to: String.raw`P=\frac{V^2}{R}`,
              why: String.raw`$V$ times $V$ on top is $V^2$. So $P=I^2R=\frac{V^2}{R}$. All of this power becomes heat in the resistor.` },
          ] },
        { type: 'derive', title: String.raw`With numbers: 2 A through 5 Ω`,
          given: String.raw`\T{I-0}{I}=2\text{ A},\quad \T{R-0}{R}=5\ \Omega`, colors: { I: 2, R: 4, V: 1, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`P=\T{I-x}{I}^{2}\,\T{R-x}{R}\qquad I=\T{I-1}{2},\ R=\T{R-1}{5}`,
              to: String.raw`P=\T{I-1}{2}^{2}\cdot\T{R-1}{5}`, arrows: { 'I-1': 'I = 2 A', 'R-1': 'R = 5 Ω' },
              why: 'Each number keeps the colour of the symbol it replaces.' },
            { kind: 'calc', label: String.raw`$2^2\cdot5$`, from: String.raw`P=\T{n-1}{2^{2}\cdot5}`, to: String.raw`P=\T{n-1}{20}\text{ W}`, why: String.raw`$4\cdot5=20$; A² times Ω gives W.` },
            { kind: 'check', label: String.raw`Check with the other form $V^2/R$`,
              from: String.raw`\frac{V^2}{R}\qquad V=IR=\T{V-1}{10}\text{ V},\ R=\T{R-1}{5}`,
              to: String.raw`\frac{\T{V-1}{10}^{2}}{\T{R-1}{5}}=\frac{100}{5}=20\text{ W}\ \checkmark`, arrows: { 'V-1': '' },
              why: String.raw`$V=2\cdot5=10$ V. Both forms give 20 W, as they must.` },
          ] },

        { type: 'text', html: String.raw`<h3>Series and parallel resistors</h3>` },
        { type: 'figure', caption: String.raw`Series: one path, so the <b>same current</b> in both. Voltages add.`,
          svg: String.raw`<svg viewBox="0 0 300 120" role="img" aria-label="Two resistors in series: the same current I flows through both; their voltages add.">
  <path class="sch" d="M20 50 H60 l5 -10 l10 20 l10 -20 l10 20 l10 -20 l5 10 H160 l5 -10 l10 20 l10 -20 l10 20 l10 -20 l5 10 H280"/>
  <text class="svgtxt-i" x="80" y="30">R1</text><text class="svgtxt-i" x="180" y="30">R2</text>
  <path class="sg" style="stroke-width:2;fill:none" d="M28 62 H52"/><polygon class="fg" points="52,58 60,62 52,66"/><text class="cg" x="30" y="80" style="font-family:var(--f-mono);font-size:13px">I</text>
  <text class="ca" x="60" y="95" style="font-family:var(--f-mono);font-size:13px">+ I·R1 −</text>
  <text class="cb" x="160" y="95" style="font-family:var(--f-mono);font-size:13px">+ I·R2 −</text>
</svg>` },
        { type: 'derive', symbolic: true, title: 'Series resistance', colors: { A: 1, B: 2, I: 3, Rs: 4 },
          steps: [
            { kind: 'start', label: 'Series: KVL adds the two drops',
              from: String.raw`V=\T{A-1}{I\,R_1}+\T{B-1}{I\,R_2}`, to: String.raw`V=\T{A-1}{I\,R_1}+\T{B-1}{I\,R_2}`,
              why: String.raw`Same $I$ through both resistors (picture above), and each drop is $I$ times its resistance.` },
            { kind: 'factor', label: String.raw`Factor out the common $I$`, from: String.raw`V=\T{I-1}{I}\,R_1+\T{I-2}{I}\,R_2`, to: String.raw`V=\T{I-1}{I}\,(R_1+R_2)`,
              map: { 'I-2': ['I-1'] }, arrows: { 'I-2': 'pull out' },
              why: String.raw`Both terms contain $I$ (toolkit M4).` },
            { kind: 'result', label: String.raw`Compare with Ohm's law $V=I\cdot R$`, from: String.raw`V=I\,\T{Rs-1}{(R_1+R_2)}`, to: String.raw`R_s=\T{Rs-1}{R_1+R_2}`, arrows: { 'Rs-1': 'plays the role of R' },
              why: 'The bracket plays the role of $R$: the pair behaves like one resistor of that size.' },
          ] },
        { type: 'derive', title: String.raw`With numbers: 4 Ω and 6 Ω on 20 V`,
          given: String.raw`\T{Ra-0}{R_1}=4\ \Omega,\quad \T{Rb-0}{R_2}=6\ \Omega,\quad V=20\text{ V}`, colors: { Ra: 1, Rb: 2, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`R_s=\T{Ra-x}{R_1}+\T{Rb-x}{R_2}\qquad R_1=\T{Ra-1}{4},\ R_2=\T{Rb-1}{6}`,
              to: String.raw`R_s=\T{Ra-1}{4}+\T{Rb-1}{6}`, arrows: { 'Ra-1': 'R1 = 4 Ω', 'Rb-1': 'R2 = 6 Ω' },
              why: 'Each number keeps the colour of the symbol it replaces.' },
            { kind: 'calc', label: String.raw`$4+6$`, from: String.raw`R_s=\T{n-1}{4+6}`, to: String.raw`R_s=\T{n-1}{10}\ \Omega`, why: 'Series resistances simply add.' },
            { kind: 'check', label: 'Check with KVL', from: String.raw`I=\frac{V}{R_s}=\frac{20}{10}=2\text{ A}`, to: String.raw`I\,R_1+I\,R_2=2\cdot4+2\cdot6=8+12=20\text{ V}=V\ \checkmark`,
              why: 'With 2 A flowing, the two drops add back up to the 20 V supply.' },
          ] },
        { type: 'figure', caption: String.raw`Parallel: both connect between the same two nodes, so the <b>same voltage</b> across both. Currents add.`,
          svg: String.raw`<svg viewBox="0 0 300 140" role="img" aria-label="Two resistors in parallel: the same voltage V across both; their currents add.">
  <path class="sch" d="M20 70 H70 M70 30 V110 M70 30 H110 l5 -10 l10 20 l10 -20 l10 20 l10 -20 l5 10 H230 M70 110 H110 l5 -10 l10 20 l10 -20 l10 20 l10 -20 l5 10 H230 M230 30 V110 M230 70 H280"/>
  <text class="svgtxt-i" x="128" y="14">R1</text><text class="svgtxt-i" x="128" y="136">R2</text>
  <text class="ca" x="88" y="52" style="font-family:var(--f-mono);font-size:12px">I1 = V/R1</text>
  <text class="cb" x="88" y="96" style="font-family:var(--f-mono);font-size:12px">I2 = V/R2</text>
  <text class="cg" x="22" y="62" style="font-family:var(--f-mono);font-size:12px">I</text>
</svg>` },
        { type: 'derive', symbolic: true, title: 'Parallel resistance: product over sum', colors: { I: 5, A: 1, B: 2, V: 3, F: 4 },
          steps: [
            { kind: 'start', label: 'Parallel: KCL adds the two branch currents',
              from: String.raw`\T{I-1}{I}=\T{A-1}{\frac{V}{R_1}}+\T{B-1}{\frac{V}{R_2}}`, to: String.raw`\T{I-1}{I}=\T{A-1}{\frac{V}{R_1}}+\T{B-1}{\frac{V}{R_2}}`,
              why: String.raw`Same $V$ across both (picture above); each branch obeys Ohm's law.` },
            { kind: 'factor', label: String.raw`Factor out the common $V$`, from: String.raw`\T{I-1}{I}=\frac{\T{V-1}{V}}{R_1}+\frac{\T{V-2}{V}}{R_2}`, to: String.raw`\T{I-1}{I}=\T{V-1}{V}\left(\frac1{R_1}+\frac1{R_2}\right)`,
              map: { 'V-2': ['V-1'] }, arrows: { 'V-2': 'pull out' },
              why: String.raw`$\frac{V}{R_1}=V\cdot\frac1{R_1}$, so both terms contain the factor $V$.` },
            { kind: 'expand', label: String.raw`Common denominator: multiply by $\frac{R_2}{R_2}$ and $\frac{R_1}{R_1}$`,
              from: String.raw`\frac1{R_1}+\frac1{R_2}`, to: String.raw`\frac1{R_1}\cdot\T{m-1}{\frac{R_2}{R_2}}+\frac1{R_2}\cdot\T{m-2}{\frac{R_1}{R_1}}`,
              why: String.raw`Now just the bracket. Multiplying by $\frac{R_2}{R_2}$ is multiplying by 1, so the value is unchanged. Numbers: $\frac12+\frac13=\frac36+\frac26$.` },
            { kind: 'calc', label: 'Multiply the fractions', to: String.raw`\frac{\T{m-1}{R_2}}{R_1\T{m-3}{R_2}}+\frac{\T{m-2}{R_1}}{\T{m-4}{R_1}R_2}`,
              map: { 'm-1': ['m-1', 'm-3'], 'm-2': ['m-2', 'm-4'] },
              why: String.raw`Top times top, bottom times bottom. Both fractions now have $R_1R_2$ underneath.` },
            { kind: 'calc', label: 'Add over the common denominator', from: String.raw`\frac{\T{a-1}{R_2}}{R_1R_2}+\frac{\T{b-1}{R_1}}{R_1R_2}`, to: String.raw`\frac{\T{b-1}{R_1}+\T{a-1}{R_2}}{R_1R_2}`,
              why: String.raw`Same denominator, so add the tops. Numbers: $\frac36+\frac26=\frac56$.` },
            { kind: 'sub', label: 'Put the bracket back into the current',
              from: String.raw`\T{I-1}{I}=V\,\T{k-1}{\left(\frac1{R_1}+\frac1{R_2}\right)}\qquad \T{k-2}{\frac1{R_1}+\frac1{R_2}}=\T{F-1}{\frac{R_1+R_2}{R_1R_2}}`,
              to: String.raw`\T{I-1}{I}=V\cdot\T{F-1}{\frac{R_1+R_2}{R_1R_2}}`, arrows: { 'F-1': 'same value, new shape' },
              why: 'The bracket and the single fraction are equal, so one can replace the other.' },
            { kind: 'sub', label: String.raw`Ohm's law $R_p=V/I$: put in the current`,
              from: String.raw`R_p=\frac{V}{\T{I-2}{I}}\qquad \T{I-1}{I}=\T{F-1}{V\cdot\frac{R_1+R_2}{R_1R_2}}`,
              to: String.raw`R_p=\frac{V}{\T{F-1}{V\cdot\frac{R_1+R_2}{R_1R_2}}}`, arrows: { 'F-1': 'replaces I' },
              why: String.raw`The resistance of the pair is the voltage across it divided by the total current into it.` },
            { kind: 'cancel', label: String.raw`$V$ cancels top and bottom`, from: String.raw`R_p=\frac{\T{c-1}{V}}{\T{c-2}{V}\cdot\frac{R_1+R_2}{R_1R_2}}`, to: String.raw`R_p=\frac{1}{\frac{R_1+R_2}{R_1R_2}}`,
              why: String.raw`$V$ is a factor on top and underneath: $\frac VV=1$, which leaves a 1 on top.` },
            { kind: 'result', label: '1 divided by a fraction = the fraction flipped', from: String.raw`R_p=\frac{1}{\T{F-1}{\frac{R_1+R_2}{R_1R_2}}}`, to: String.raw`R_p=\T{F-1}{\frac{R_1R_2}{R_1+R_2}}`, arrows: { 'F-1': 'flip' },
              why: String.raw`"Product over sum". Always smaller than the smaller resistor. Numbers: $\frac{1}{5/6}=\frac65$.` },
          ] },
        { type: 'derive', title: String.raw`With numbers: 2 Ω and 3 Ω in parallel`,
          given: String.raw`\T{Ra-0}{R_1}=2\ \Omega,\quad \T{Rb-0}{R_2}=3\ \Omega`, colors: { Ra: 1, Rb: 2, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`R_p=\frac{\T{Ra-x}{R_1}\,\T{Rb-x}{R_2}}{\T{Ra-y}{R_1}+\T{Rb-y}{R_2}}\qquad R_1=\T{Ra-1}{2},\ R_2=\T{Rb-1}{3}`,
              to: String.raw`R_p=\frac{\T{Ra-1}{2}\cdot\T{Rb-1}{3}}{\T{Ra-2}{2}+\T{Rb-2}{3}}`,
              map: { 'Ra-1': ['Ra-1', 'Ra-2'], 'Rb-1': ['Rb-1', 'Rb-2'] }, arrows: { 'Ra-1': 'R1 = 2 Ω', 'Rb-1': 'R2 = 3 Ω' },
              why: 'Each value goes into two places: once in the product on top, once in the sum underneath.' },
            { kind: 'calc', label: String.raw`$2\cdot3$ and $2+3$`, from: String.raw`R_p=\frac{\T{n-1}{2\cdot3}}{\T{n-2}{2+3}}`, to: String.raw`R_p=\frac{\T{n-1}{6}}{\T{n-2}{5}}=1.2\ \Omega`,
              why: String.raw`$1.2\ \Omega$ is smaller than the smaller resistor (2 Ω), as it must be.` },
            { kind: 'check', label: String.raw`Check with $\frac1{R_p}=\frac1{R_1}+\frac1{R_2}$`,
              from: String.raw`\frac1{R_1}+\frac1{R_2}\qquad R_1=\T{Ra-1}{2},\ R_2=\T{Rb-1}{3}`,
              to: String.raw`\frac1{\T{Ra-1}{2}}+\frac1{\T{Rb-1}{3}}=\frac36+\frac26=\frac56,\qquad \frac{1}{5/6}=\frac65=1.2\ \Omega\ \checkmark`, arrows: { 'Ra-1': '', 'Rb-1': '' },
              why: 'The bracket form from the derivation gives the same answer.' },
          ] },
        { type: 'quiz', question: String.raw`Two resistors of 10 Ω and 40 Ω are in parallel. Which value can $R_p$ be?`,
          choices: ['50 Ω', '25 Ω', '8 Ω', '40 Ω'], answer: 2,
          explain: String.raw`Product over sum: $\frac{10\cdot40}{50}=8$ Ω, smaller than the smaller resistor.` },
      ],
      lecture: [
        { say: 'Every resistor turns electrical power into heat. How much heat decides how big the resistor must be and how hot it gets. So first, a formula for resistor power.',
          show: { type: 'board', html: 'Resistor power: how much heat?' } },
        { say: 'We start from two relations we know: power is V times I, and Ohm\'s law, V equals I R. The V is coloured because we are about to swap it out.', show: 1, step: 0 },
        { say: 'Substitute: Ohm\'s law says V and I R are equal, so I R can stand where V stood.', step: 1,
          moves: { 'IR-1': 'The I R from Ohm\'s law slides into the power formula and takes the place of V.' } },
        { say: 'Reorder the factors. Multiplication does not care about order, so put the two currents side by side.', step: 2,
          moves: { 'I-2': 'The second I slides left, next to the first one.' } },
        { say: 'I times I is written I squared. So P equals I squared R.', step: 3 },
        { say: 'Or swap out I instead. Ohm\'s law solved for the current gives I equals V over R, so substitute V over R where I stood.', step: 4,
          moves: { 'VR-1': 'V over R slides into the power formula, in place of I.' } },
        { say: 'V times V on top is V squared. So P also equals V squared over R, and all of it becomes heat.', step: 5 },
        { say: 'Now with numbers: 2 amps through a 5 ohm resistor. Substitute the values into P equals I squared R.', show: 2, step: 0,
          moves: { 'I-1': 'The 2 amps slides into the place of I.', 'R-1': 'The 5 ohms slides into the place of R.' } },
        { say: '2 squared is 4, and 4 times 5 is 20. Amps squared times ohms gives watts: 20 watts.', step: 1 },
        { say: 'Check with the other form. The voltage is I R, 2 times 5, which is 10 volts. 10 squared over 5 is 100 over 5: 20 watts again.', step: 2,
          moves: { 'V-1': 'The 10 volts slides into the top of V squared over R.' } },
        { say: 'Next: two resistors in a row, in series. There is only one path, so the same current flows through both, and their voltages add.', clear: true, show: 4 },
        { say: 'Kirchhoff\'s voltage law adds the two drops: I R 1 plus I R 2.', show: 5, step: 0 },
        { say: 'Factor out the common I; both terms contain it.', step: 1,
          moves: { 'I-2': 'The I of the second term is pulled out in front of a bracket, joining the first I.' } },
        { say: 'Compare with Ohm\'s law, V equals I R. The bracket plays the role of R, so the series resistance R s is R 1 plus R 2.', step: 2,
          moves: { 'Rs-1': 'The bracket R 1 plus R 2 moves out and becomes the series resistance R s.' } },
        { say: 'With numbers: 4 ohms and 6 ohms in series on a 20 volt supply. Put the values into the formula.', show: 6, step: 0,
          moves: { 'Ra-1': 'The 4 ohms takes the place of R 1.', 'Rb-1': 'The 6 ohms takes the place of R 2.' } },
        { say: '4 plus 6 is 10 ohms. Series resistances simply add.', step: 1 },
        { say: 'Check with Kirchhoff. The current is 20 volts over 10 ohms, 2 amps. The drops are 2 times 4, 8 volts, and 2 times 6, 12 volts. 8 plus 12 is the full 20 volts.', step: 2 },
        { say: 'Now side by side, in parallel. Both resistors connect between the same two nodes, so they share the same voltage, and their currents add.', clear: true, show: 7 },
        { say: 'Kirchhoff\'s current law adds the two branch currents, and each branch obeys Ohm\'s law: V over R 1, plus V over R 2.', show: 8, step: 0 },
        { say: 'Factor out the common V. V over R 1 is V times 1 over R 1, so both terms contain V.', step: 1,
          moves: { 'V-2': 'The V of the second fraction is pulled out in front of the bracket, joining the first V.' } },
        { say: 'Now just the bracket. To add 1 over R 1 and 1 over R 2 we need a common denominator: multiply the first by R 2 over R 2, and the second by R 1 over R 1. Each of those is 1, so the value does not change.', step: 2 },
        { say: 'Multiply the fractions: top times top, bottom times bottom. Both now have R 1 R 2 underneath.', step: 3 },
        { say: 'Same denominator, so add the tops: R 1 plus R 2, over R 1 R 2. With numbers: a half plus a third is three sixths plus two sixths, five sixths.', step: 4 },
        { say: 'Substitute: the single fraction equals the bracket, so put it back in place of the bracket.', step: 5,
          moves: { 'F-1': 'The fraction R 1 plus R 2 over R 1 R 2 slides into the current formula, where the bracket was.' } },
        { say: 'The resistance of the pair is the voltage across it divided by the current into it, V over I. Substitute the current we just found.', step: 6,
          moves: { 'F-1': 'The whole expression for the current slides into the denominator, in place of I.' } },
        { say: 'V is a factor on top and underneath. V over V is 1, so it cancels and leaves a 1 on top.', step: 7 },
        { say: '1 divided by a fraction is that fraction flipped over. So R p equals R 1 R 2 over R 1 plus R 2: product over sum.', step: 8,
          moves: { 'F-1': 'The fraction flips: R 1 R 2 goes on top, and R 1 plus R 2 goes underneath.' } },
        { say: 'With numbers: 2 ohms and 3 ohms in parallel. Each value goes into two places, the product on top and the sum underneath.', show: 9, step: 0,
          moves: { 'Ra-1': 'The 2 ohms goes in twice for R 1, on top and underneath.', 'Rb-1': 'The 3 ohms goes in twice for R 2, on top and underneath.' } },
        { say: '2 times 3 is 6, and 2 plus 3 is 5. 6 over 5 is 1.2 ohms, smaller than the smaller resistor, as it must be.', step: 1 },
        { say: 'Check with the bracket form: 1 over 2 plus 1 over 3 is five sixths, and 1 over five sixths is six fifths, 1.2 ohms again.', step: 2,
          moves: { 'Ra-1': 'The 2 goes under the first 1.', 'Rb-1': 'The 3 goes under the second 1.' } },
        { say: 'Your turn: 10 ohms and 40 ohms in parallel. Which value can R p be?', clear: true, show: 10 },
        { say: 'Right, 8 ohms: 10 times 40 is 400, and 400 over 50 is 8. Always smaller than the smaller resistor.' },
        { say: 'To sum up: resistor power is I squared R, or V squared over R. In series, resistances add. In parallel, use product over sum.', clear: true,
          show: { type: 'board', title: 'Summary', html: String.raw`$P=I^2R=\frac{V^2}{R}$<br>Series: $R_s=R_1+R_2$<br>Parallel: $R_p=\frac{R_1R_2}{R_1+R_2}$` } },
      ],
    },

    // ------------------------------------------------------------------ voltage divider
    {
      id: 'divider',
      title: 'Voltage divider (slide example: 24 V → 5 V?)',
      blocks: [
        { type: 'derive', symbolic: true, title: 'Voltage divider', colors: { I: 1, F: 1, Vi: 2, Rb: 3 },
          steps: [
            { kind: 'start', label: 'Series current from Ohm\'s law on the total',
              from: String.raw`\T{I-1}{I}=\frac{V_{in}}{R_1+R_2}`, to: String.raw`\T{I-1}{I}=\frac{V_{in}}{R_1+R_2}`,
              why: String.raw`No load connected, so $R_1$ and $R_2$ are in series and the total resistance is $R_1+R_2$.` },
            { kind: 'sub', label: String.raw`Put $I$ into $V_{out}=I\,R_2$`,
              from: String.raw`V_{out}=\T{I-2}{I}\,R_2\qquad \T{I-1}{I}=\T{F-1}{\frac{V_{in}}{R_1+R_2}}`,
              to: String.raw`V_{out}=\T{F-1}{\frac{V_{in}}{R_1+R_2}}\cdot R_2`, arrows: { 'F-1': 'replaces I' },
              why: String.raw`The output is the voltage across $R_2$, which by Ohm's law is $I\,R_2$.` },
            { kind: 'result', label: 'Swap the factors', from: String.raw`V_{out}=\frac{\T{Vi-1}{V_{in}}}{R_1+R_2}\cdot \T{Rb-1}{R_2}`, to: String.raw`V_{out}=\frac{\T{Rb-1}{R_2}}{R_1+R_2}\,\T{Vi-1}{V_{in}}`,
              arrows: { 'Rb-1': 'onto the top', 'Vi-1': 'out in front' },
              why: String.raw`Order of multiplication does not matter. Written like this, each resistor takes a share of $V_{in}$ proportional to its size.` },
          ] },
        { type: 'derive', title: 'With numbers: the slide example',
          given: String.raw`\T{Vi-0}{V_{in}}=24\text{ V},\quad \T{Ra-0}{R_1}=4.7\ \Omega,\quad \T{Rb-0}{R_2}=1.2\ \Omega`, colors: { Vi: 2, Rb: 3, Ra: 4, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`V_{out}=\frac{\T{Rb-x}{R_2}}{\T{Ra-x}{R_1}+\T{Rb-y}{R_2}}\,\T{Vi-x}{V_{in}}\qquad R_1=\T{Ra-1}{4.7},\ R_2=\T{Rb-1}{1.2},\ V_{in}=\T{Vi-1}{24}`,
              to: String.raw`V_{out}=\frac{\T{Rb-1}{1.2}}{\T{Ra-1}{4.7}+\T{Rb-2}{1.2}}\cdot\T{Vi-1}{24}`,
              map: { 'Rb-1': ['Rb-1', 'Rb-2'] }, arrows: { 'Ra-1': 'R1', 'Rb-1': 'R2 (twice)', 'Vi-1': 'Vin' },
              why: String.raw`$R_2$ appears twice, on top and in the sum underneath.` },
            { kind: 'calc', label: String.raw`$4.7+1.2$`, from: String.raw`V_{out}=\frac{1.2}{\T{n-1}{4.7+1.2}}\cdot24`, to: String.raw`V_{out}=\frac{1.2}{\T{n-1}{5.9}}\cdot24`, why: String.raw`Total resistance 5.9 Ω.` },
            { kind: 'calc', label: String.raw`$1.2\div5.9$`, from: String.raw`V_{out}=\T{n-2}{\frac{1.2}{5.9}}\cdot24`, to: String.raw`V_{out}=\T{n-2}{0.2034}\cdot24`,
              why: String.raw`$R_2$ gets a share of $1.2/5.9\approx0.2034$ of the input voltage.` },
            { kind: 'calc', label: String.raw`$0.2034\cdot24$`, from: String.raw`V_{out}=\T{n-3}{0.2034\cdot24}`, to: String.raw`V_{out}=\T{n-3}{4.88}\text{ V}`,
              why: 'The slide rounds to 4.9 V.' },
            { kind: 'calc', label: 'Check the cost: the current', from: String.raw`I=\frac{V_{in}}{R_1+R_2}`, to: String.raw`I=\frac{24}{5.9}=4.07\text{ A}`,
              why: 'With nothing connected, this current flows through both resistors all the time.' },
            { kind: 'calc', label: 'Check the cost: the power', from: String.raw`P=V_{in}\,I`, to: String.raw`P=24\cdot4.07=97.6\text{ W}`,
              why: String.raw`The divider burns about 98 W as heat with nothing connected, and $V_{out}$ sags when a load is attached. That is why power electronics uses switching converters instead.` },
            { kind: 'check', label: String.raw`Put the current back: $V_{out}=I\,R_2$`, from: String.raw`V_{out}=I\,R_2`, to: String.raw`V_{out}=4.07\cdot1.2=4.88\text{ V}\ \checkmark`,
              why: 'The same 4.88 V, found the other way.' },
          ] },
        { type: 'quiz', question: 'Why is a resistive voltage divider not used to make 5 V from 24 V for a real load?',
          choices: ['It cannot produce a voltage below the input', 'It dissipates large power as heat and the output changes with load', 'It only works with AC', 'Ohm\'s law does not apply'], answer: 1,
          explain: 'The L2 example (4.7 Ω / 1.2 Ω) burns about 98 W with no load connected.' },
      ],
      lecture: [
        { say: 'A classic question from the slides: we have 24 volts, and we need 5 volts. Can two resistors do the job?',
          show: { type: 'board', tex: String.raw`24\text{ V}\;\longrightarrow\;5\text{ V}\,?` } },
        { say: 'Here are two resistors in series across the input: a voltage divider. The output is the voltage across the lower resistor, R 2.',
          show: { type: 'figure', svg: dividerSvg(false), caption: String.raw`$R_1$ and $R_2$ in series across $V_{in}$; $V_{out}$ is taken across $R_2$.` } },
        { say: 'First the current. With no load connected, R 1 and R 2 are in series, so the current is V in over R 1 plus R 2.', show: 0, step: 0 },
        { say: 'The output is the voltage across R 2, which by Ohm\'s law is I times R 2. Substitute the current into it.', step: 1,
          moves: { 'F-1': 'V in over R 1 plus R 2 slides in and takes the place of I.' } },
        { say: 'Swap the order of the factors so the shape is easier to read.', step: 2,
          moves: { 'Rb-1': 'R 2 moves onto the top of the fraction.', 'Vi-1': 'V in moves out in front.' } },
        { say: 'Read it like this: R 2 takes the share R 2 over the total resistance, of the input voltage. The bigger resistor takes the bigger share.' },
        { say: 'Now the slide example: 24 volts in, R 1 is 4.7 ohms and R 2 is 1.2 ohms. Put the values in.', clear: true, show: 1, step: 0,
          moves: { 'Ra-1': '4.7 takes the place of R 1.', 'Rb-1': '1.2 goes into both places where R 2 stood, on top and in the sum.', 'Vi-1': '24 takes the place of V in.' } },
        { say: 'Add the resistances underneath: 4.7 plus 1.2 is 5.9 ohms.', step: 1 },
        { say: 'Divide: 1.2 over 5.9 is about 0.2034. That is R 2\'s share of the input.', step: 2 },
        { say: 'Multiply by 24: the output is 4.88 volts, which the slide rounds to 4.9. Close to 5 volts. But at what cost?', step: 3 },
        { say: 'The current with nothing connected: 24 over 5.9, about 4.07 amps.', step: 4 },
        { say: 'The power drawn: 24 volts times 4.07 amps, about 97.6 watts. Almost 100 watts of heat, just to sit there.', step: 5 },
        { say: 'One last check the other way: the current times R 2, 4.07 times 1.2, gives the same 4.88 volts.', step: 6 },
        { say: 'Worse, connect a load to the output, R L here, and it sits in parallel with R 2 and pulls the output voltage down. That is why power electronics uses switching converters instead.',
          show: { type: 'figure', svg: dividerSvg(true), caption: String.raw`A load $R_L$ on the output is in parallel with $R_2$: the lower resistance takes a smaller share, so $V_{out}$ drops below 4.88 V.` } },
        { say: 'Quick check.', clear: true, show: 2 },
        { say: 'Right: it burns a lot of power as heat, and the output changes with the load.' },
        { say: 'To sum up: the divider gives R 2 over R 1 plus R 2, times V in. Simple, but lossy, and it sags under load.', clear: true,
          show: { type: 'board', title: 'Voltage divider', tex: String.raw`V_{out}=\frac{R_2}{R_1+R_2}\,V_{in}` } },
      ],
    },

    // ------------------------------------------------------------------ capacitor and inductor
    {
      id: 'c-and-l',
      title: 'Capacitor and inductor',
      blocks: [
        { type: 'text', html: String.raw`<h3>Capacitor</h3><p>Stores energy in an <b>electric field</b> between two plates separated by a dielectric (insulator full of dipoles that align with the field). Unit farad [F]. Blocks DC, passes AC.</p>` },
        { type: 'derive', symbolic: true, title: String.raw`Capacitor law: $i=C\,dv/dt$`, colors: { q: 1, dq: 1, i: 2, C: 3 },
          steps: [
            { kind: 'start', label: 'Definition of capacitance', from: String.raw`\T{q-1}{q}=C\,v`, to: String.raw`\T{q-1}{q}=C\,v`,
              why: String.raw`Charge stored is proportional to voltage; $C$ is the fixed constant of proportionality.` },
            { kind: 'calculus', label: 'Differentiate both sides', to: String.raw`\frac{d\T{q-1}{q}}{dt}=\frac{d}{dt}(C\,v)`,
              why: 'Same operation on both sides (M1). We want current, and current is the rate of change of charge.' },
            { kind: 'sub', label: String.raw`$\frac{dq}{dt}=i$ (definition of current)`,
              from: String.raw`\T{dq-1}{\frac{dq}{dt}}=\frac{d}{dt}(C\,v)\qquad \T{dq-2}{\frac{dq}{dt}}=\T{i-1}{i}`,
              to: String.raw`\T{i-1}{i}=\frac{d}{dt}(C\,v)`, arrows: { 'i-1': String.raw`replaces dq/dt` },
              why: 'Current is defined as charge per second, so the left side is the current.' },
            { kind: 'result', label: String.raw`Constant factor rule (M6): $C$ comes out`, from: String.raw`\T{i-1}{i}=\frac{d}{dt}(\T{C-1}{C}\,v)`, to: String.raw`\T{i-1}{i}=\T{C-1}{C}\,\frac{dv}{dt}`, arrows: { 'C-1': 'constant comes out' },
              why: String.raw`Capacitor current is proportional to how fast its voltage changes. Steady DC voltage → slope 0 → $i=0$: <b>capacitor blocks DC</b>. A sudden jump in voltage would need infinite current, so <b>capacitor voltage cannot jump</b>.` },
          ] },
        { type: 'derive', title: 'With numbers: 10 µF, voltage rising 5 V per ms',
          given: String.raw`\T{C-0}{C}=10\ \mu\text{F},\quad \T{s-0}{\frac{dv}{dt}}=5000\text{ V/s}`, colors: { C: 3, s: 4, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`i=\T{C-x}{C}\,\T{s-x}{\frac{dv}{dt}}\qquad C=\T{C-1}{10\cdot10^{-6}},\ \frac{dv}{dt}=\T{s-1}{5000}`,
              to: String.raw`i=\T{C-1}{10\cdot10^{-6}}\cdot\T{s-1}{5000}`, arrows: { 'C-1': 'C = 10 µF', 's-1': 'slope' },
              why: String.raw`Convert the prefix first: µ $=10^{-6}$. 5 V per ms is $5/10^{-3}=5000$ V/s.` },
            { kind: 'calc', label: String.raw`$10\cdot10^{-6}\cdot5000$`, from: String.raw`i=\T{n-1}{10\cdot10^{-6}\cdot5000}`, to: String.raw`i=\T{n-1}{0.05}\text{ A}=50\text{ mA}`, why: String.raw`$5\cdot10^{4}\cdot10^{-5}=0.05$.` },
            { kind: 'check', label: 'Solve back for the slope', from: String.raw`\frac{dv}{dt}=\frac{i}{C}`, to: String.raw`\frac{0.05}{10\cdot10^{-6}}=5000\text{ V/s}\ \checkmark`,
              why: String.raw`Dividing both sides of $i=C\frac{dv}{dt}$ by $C$ gives back the slope we started with.` },
          ] },
        { type: 'text', html: String.raw`<p>Same law solved for $v$ (÷ $C$, then integrate both sides): $v=\frac1C\int i\,dt$, the form on the L4 recap slide.</p><h3>Inductor</h3><p>Stores energy in a <b>magnetic field</b>. Unit henry [H]. Blocks AC, passes DC.</p>` },
        { type: 'derive', symbolic: true, title: String.raw`Inductor law: $v=L\,di/dt$`, colors: { phi: 1, Li: 1, L: 3 },
          steps: [
            { kind: 'start', label: 'Definition of inductance', from: String.raw`\T{phi-1}{\varphi_B}=\T{Li-1}{L\,i}`, to: String.raw`\T{phi-1}{\varphi_B}=\T{Li-1}{L\,i}`,
              why: 'Flux (linkage) is proportional to current.' },
            { kind: 'sub', label: String.raw`Put it into Faraday's law $v=\frac{d\varphi_B}{dt}$`,
              from: String.raw`v=\frac{d\T{phi-2}{\varphi_B}}{dt}\qquad \T{phi-1}{\varphi_B}=\T{Li-1}{L\,i}`,
              to: String.raw`v=\frac{d}{dt}(\T{Li-1}{L\,i})`, arrows: { 'Li-1': String.raw`replaces φB` },
              why: String.raw`The Lenz minus sign is absorbed by drawing $v$ as a drop in the direction of $i$: physically the voltage opposes the change in current.` },
            { kind: 'result', label: String.raw`$L$ is constant, so it comes out`, from: String.raw`v=\frac{d}{dt}(\T{L-1}{L}\,i)`, to: String.raw`v=\T{L-1}{L}\,\frac{di}{dt}`, arrows: { 'L-1': 'constant comes out' },
              why: String.raw`Steady DC current → $v=0$: <b>inductor is a short to DC</b>. A sudden jump in current would need infinite voltage, so <b>inductor current cannot jump</b>. That is why a buck converter needs a diode to carry the inductor current when the switch opens.` },
          ] },
        { type: 'derive', title: 'With numbers: 2 mH, current rising 1 A per ms',
          given: String.raw`\T{L-0}{L}=2\text{ mH},\quad \T{s-0}{\frac{di}{dt}}=1000\text{ A/s}`, colors: { L: 3, s: 4, n: 8 },
          steps: [
            { kind: 'sub', label: 'Put the given values into the formula',
              from: String.raw`v=\T{L-x}{L}\,\T{s-x}{\frac{di}{dt}}\qquad L=\T{L-1}{2\cdot10^{-3}},\ \frac{di}{dt}=\T{s-1}{1000}`,
              to: String.raw`v=\T{L-1}{2\cdot10^{-3}}\cdot\T{s-1}{1000}`, arrows: { 'L-1': 'L = 2 mH', 's-1': 'slope' },
              why: String.raw`m $=10^{-3}$. 1 A per ms is $1/10^{-3}=1000$ A/s.` },
            { kind: 'calc', label: String.raw`$2\cdot10^{-3}\cdot1000$`, from: String.raw`v=\T{n-1}{2\cdot10^{-3}\cdot1000}`, to: String.raw`v=\T{n-1}{2}\text{ V}`, why: String.raw`$10^{-3}\cdot10^{3}=1$.` },
            { kind: 'check', label: 'Solve back for the slope', from: String.raw`\frac{di}{dt}=\frac{v}{L}`, to: String.raw`\frac{2}{2\cdot10^{-3}}=1000\text{ A/s}\ \checkmark`,
              why: String.raw`Dividing both sides of $v=L\frac{di}{dt}$ by $L$ gives back the slope we started with.` },
          ] },
        { type: 'callout', kind: 'key', title: 'Mirror image', html: String.raw`<p>Capacitor: $i=C\,\frac{dv}{dt}$, voltage cannot jump, blocks DC. Inductor: $v=L\,\frac{di}{dt}$, current cannot jump, blocks AC. Swap $v\leftrightarrow i$ and $C\leftrightarrow L$ to go from one to the other.</p>` },
        { type: 'callout', kind: 'note', title: 'Beyond the slides', html: String.raw`<p><b>Why "blocks AC / DC".</b> Reactances: $X_C=\dfrac{1}{2\pi fC}$ (infinite at $f=0$, so DC is blocked) and $X_L=2\pi fL$ (zero at $f=0$, large at high $f$). Stored energy: $W_C=\tfrac12CV^2$, $W_L=\tfrac12LI^2$.</p>` },
        { type: 'derive', title: 'With numbers: stored energy',
          given: String.raw`\T{C-0}{C}=100\ \mu\text{F},\ \T{V-0}{V}=10\text{ V};\qquad \T{L-0}{L}=2\text{ mH},\ \T{I-0}{I}=3\text{ A}`, colors: { C: 3, V: 1, L: 4, I: 2, n: 8 },
          steps: [
            { kind: 'sub', label: 'Capacitor: put in the values',
              from: String.raw`W_C=\tfrac12\,\T{C-x}{C}\,\T{V-x}{V}^{2}\qquad C=\T{C-1}{100\cdot10^{-6}},\ V=\T{V-1}{10}`,
              to: String.raw`W_C=\tfrac12\cdot\T{C-1}{100\cdot10^{-6}}\cdot\T{V-1}{10}^{2}`, arrows: { 'C-1': 'C', 'V-1': 'V' },
              why: String.raw`µ $=10^{-6}$.` },
            { kind: 'calc', label: String.raw`$0.5\cdot10^{-4}\cdot100$`, from: String.raw`W_C=\T{n-1}{\tfrac12\cdot10^{-4}\cdot100}`, to: String.raw`W_C=\T{n-1}{5\cdot10^{-3}}\text{ J}=5\text{ mJ}`, why: String.raw`$10^{-4}\cdot100=10^{-2}$, half of that is $5\cdot10^{-3}$.` },
            { kind: 'sub', label: 'Inductor: put in the values',
              from: String.raw`W_L=\tfrac12\,\T{L-x}{L}\,\T{I-x}{I}^{2}\qquad L=\T{L-1}{2\cdot10^{-3}},\ I=\T{I-1}{3}`,
              to: String.raw`W_L=\tfrac12\cdot\T{L-1}{2\cdot10^{-3}}\cdot\T{I-1}{3}^{2}`, arrows: { 'L-1': 'L', 'I-1': 'I' },
              why: String.raw`m $=10^{-3}$.` },
            { kind: 'result', label: String.raw`$10^{-3}\cdot9$`, from: String.raw`W_L=\T{n-2}{\tfrac12\cdot2\cdot10^{-3}\cdot9}`, to: String.raw`W_L=\T{n-2}{9\cdot10^{-3}}\text{ J}=9\text{ mJ}`, why: String.raw`$\tfrac12\cdot2=1$, so $W_L=9\cdot10^{-3}$ J.` },
          ] },
        { type: 'quiz', question: 'A capacitor in DC steady state behaves as',
          choices: ['An open circuit', 'A short circuit', 'A resistor equal to 1/C', 'A voltage source of zero'], answer: 0,
          explain: String.raw`$i=C\,dv/dt$ and $dv/dt=0$ → $i=0$. The inductor is the opposite: a short to DC.` },
      ],
      lecture: [
        { say: 'Resistors only burn energy. Capacitors and inductors store it and give it back, and every converter in this course depends on that.',
          show: { type: 'board', html: String.raw`Energy storage: capacitor $C$, inductor $L$` } },
        { say: 'A capacitor is two plates separated by an insulator, the dielectric. It stores energy in the electric field between them, the arrows E. Its unit is the farad.',
          show: { type: 'figure', svg: CAP_SVG, caption: 'Capacitor: charge on two plates, an electric field across the dielectric between them. Unit: farad [F].' } },
        { say: 'The definition: the charge stored is proportional to the voltage, and C is the constant of proportionality.', show: 1, step: 0 },
        { say: 'We want current, and current is the rate of change of charge. So differentiate both sides with respect to time.', step: 1 },
        { say: 'd q by d t is the current, by definition, so substitute i for it.', step: 2,
          moves: { 'i-1': 'The i slides in and replaces d q by d t on the left.' } },
        { say: 'C is a constant, so it comes out of the derivative: i equals C times d v by d t.', step: 3,
          moves: { 'C-1': 'The constant C moves out in front of the derivative.' } },
        { say: 'What does that tell us? A steady DC voltage has slope zero, so the current is zero: a capacitor blocks DC. And a sudden jump in voltage would need an infinite current, so capacitor voltage cannot jump.',
          show: { type: 'board', html: String.raw`Steady DC: $i=0$, blocks DC<br>$v_C$ cannot jump` } },
        { say: 'With numbers: a 10 microfarad capacitor whose voltage rises 5 volts every millisecond. Micro is ten to the minus 6, and 5 volts per millisecond is 5000 volts per second. Put them in.', clear: true, show: 2, step: 0,
          moves: { 'C-1': '10 times ten to the minus 6 takes the place of C.', 's-1': 'The slope, 5000 volts per second, takes the place of d v by d t.' } },
        { say: 'Multiply: 10 times ten to the minus 6 times 5000 is 0.05 amps, or 50 milliamps.', step: 1 },
        { say: 'Check: divide both sides by C to get the slope back. 0.05 over 10 microfarads is 5000 volts per second.', step: 2 },
        { say: 'You can also solve the law for v: divide by C, then integrate both sides. v equals 1 over C times the integral of i d t.',
          show: { type: 'board', tex: String.raw`v=\frac1C\int i\,dt` } },
        { say: 'Now the inductor: a coil that stores energy in a magnetic field. Its unit is the henry. Note how v is marked: plus where the current i comes in.', clear: true,
          show: { type: 'figure', svg: COIL_SVG, caption: 'Inductor: a coil, energy in its magnetic field. Unit: henry [H]. $v$ is drawn as a drop in the direction of $i$.' } },
        { say: 'The definition: the flux linkage is proportional to the current. Phi B equals L times i.', show: 4, step: 0 },
        { say: 'Faraday says the voltage is the rate of change of flux, d phi B by d t. Substitute L i for phi B. The Lenz minus sign is absorbed by drawing v as a drop in the direction of the current, as on the coil above.', step: 1,
          moves: { 'Li-1': 'L i slides into Faraday\'s law, in place of phi B.' } },
        { say: 'L is a constant, so it comes out: v equals L times d i by d t.', step: 2,
          moves: { 'L-1': 'The constant L moves out in front of the derivative.' } },
        { say: 'A steady DC current means zero voltage: an inductor is a short circuit to DC. And a sudden jump in current would need an infinite voltage, so inductor current cannot jump. That is why a buck converter needs a diode to carry the current when the switch opens.',
          show: { type: 'board', html: String.raw`Steady DC: $v=0$, a short<br>$i_L$ cannot jump` } },
        { say: 'With numbers: 2 millihenries, current rising 1 amp per millisecond. Milli is ten to the minus 3, and 1 amp per millisecond is 1000 amps per second. Put them in.', clear: true, show: 5, step: 0,
          moves: { 'L-1': '2 times ten to the minus 3 takes the place of L.', 's-1': 'The slope, 1000 amps per second, takes the place of d i by d t.' } },
        { say: 'Ten to the minus 3 times 1000 is 1, so the voltage is 2 volts.', step: 1 },
        { say: 'Check: divide by L. 2 over 2 millihenries is 1000 amps per second, the slope we started with.', step: 2 },
        { say: 'Put the two laws side by side and you see a mirror image. Swap v and i, swap C and L, and one law becomes the other.', clear: true, show: 6 },
        { say: 'Beyond the slides: reactance explains why a capacitor blocks DC and an inductor blocks high frequencies. And the stored energies are one half C V squared, and one half L I squared.', show: 7 },
        { say: 'With numbers: 100 microfarads charged to 10 volts. Put the values into one half C V squared.', show: 8, step: 0,
          moves: { 'C-1': '100 times ten to the minus 6 takes the place of C.', 'V-1': '10 volts takes the place of V.' } },
        { say: 'Ten to the minus 4 times 100 is ten to the minus 2, and half of that is 5 times ten to the minus 3: 5 millijoules.', step: 1 },
        { say: 'Now the inductor: 2 millihenries carrying 3 amps. Put them into one half L I squared.', step: 2,
          moves: { 'L-1': '2 times ten to the minus 3 takes the place of L.', 'I-1': '3 amps takes the place of I.' } },
        { say: 'One half times 2 is 1, and 3 squared is 9, so the inductor stores 9 millijoules.', step: 3 },
        { say: 'Quick check: how does a capacitor behave in DC steady state?', clear: true, show: 9 },
        { say: 'An open circuit: steady voltage, zero slope, zero current. The inductor is the opposite, a short.' },
        { say: 'To sum up: the capacitor law and the inductor law, mirror images of each other.', clear: true,
          show: { type: 'board', title: 'Summary', html: String.raw`$i=C\,\frac{dv}{dt}$: $v_C$ cannot jump, blocks DC<br>$v=L\,\frac{di}{dt}$: $i_L$ cannot jump, short to DC` } },
      ],
    },

    // ------------------------------------------------------------------ diode and transistor
    {
      id: 'diode-transistor',
      title: 'Diode and transistor as a switch',
      blocks: [
        { type: 'text', html: String.raw`<h3>Diode</h3><p>Two terminals: anode (A) and cathode (K). Conducts A → K only. <b>Forward bias</b> $V_A > V_K$: conducts. <b>Reverse bias</b> $V_A < V_K$: blocks. Ideal diode: zero drop when on, zero current when off (full reverse voltage across it). Practical diode: needs about 0.7 V (Si) before conducting and leaks a little in reverse. Example: half-wave rectifier, which passes only the positive half-cycles of an AC input to the load.</p>
<h3>Transistor (MOSFET as switch)</h3><p>Terminals gate (G), drain (D), source (S). Switching signal applied <em>between gate and source</em>. $V_{GS} > V_{th}$ (threshold): on, current flows D → S. $V_{GS}=0$: off. Unlike a diode, the switching command is independent of the circuit voltages, so the transistor is <em>active</em>. Often drawn as a generic switch.</p>
<p><b>Half-bridge (half-wave) inverter:</b> two switches in series across a DC supply. S1 on / S2 off connects the output to one rail, S1 off / S2 on to the other, producing a square-wave AC output.</p>` },
        { type: 'callout', kind: 'warn', title: 'Half-bridge', html: '<p>Never turn both switches on at once: that shorts the supply.</p>' },
        { type: 'text', html: String.raw`<p><b>Power rating vs switching frequency</b> (slide 26): thyristors/GTOs cover the highest power at low frequency (HVDC, traction), IGBTs the middle (kVA to MVA, around 1–20 kHz: drives, UPS, welding), MOSFETs the highest frequency at lower power (SMPS, 100 kHz and up).</p>` },
        { type: 'quiz', question: 'An enhancement-mode N-channel MOSFET conducts when',
          choices: ['Base current is injected', String.raw`$V_{GS} > V_{th}$`, String.raw`$V_{GS}=0$`, 'The drain is reverse biased'], answer: 1,
          explain: 'Positive gate–source voltage above threshold forms the inversion n-channel. Enhancement mode = normally open.' },
        { type: 'quiz', question: 'Which device covers the highest switching frequency (at lower power), e.g. SMPS at 100 kHz and up?',
          choices: ['Thyristor / GTO', 'IGBT', 'MOSFET', 'Diode'], answer: 2,
          explain: 'Slide 26: thyristors/GTOs highest power at low frequency, IGBTs the middle, MOSFETs the highest frequency.' },
      ],
      lecture: [
        { say: 'Converters work by switching: turning current paths on and off, very fast. The two switches you will meet everywhere are the diode and the transistor.',
          show: { type: 'board', html: 'Switches: the diode and the transistor' } },
        { say: 'Here is the diode symbol. It has two terminals, the anode A and the cathode K. Current flows only from anode to cathode, the way the triangle points.',
          show: { type: 'figure', svg: DIODE_SVG, caption: 'Diode: conducts from anode A to cathode K only.' } },
        { say: 'Forward bias: the anode is at a higher voltage than the cathode, and the diode conducts. Reverse bias: the anode is lower, and it blocks.',
          show: { type: 'board', html: String.raw`Forward bias $V_A>V_K$: conducts<br>Reverse bias $V_A<V_K$: blocks` } },
        { say: 'An ideal diode has zero voltage across it when on, and zero current when off. A real silicon diode needs about 0.7 volts before it conducts, and leaks a little in reverse.' },
        { say: 'Example: the half-wave rectifier. Look at the output: the diode passes the positive half-cycles and blocks the negative ones. The dashed curve is a real diode, 0.7 volts lower.',
          show: { type: 'widget', name: 'pefig', config: { fig: 'wfRect', alt: 'Half-wave rectifier: sine input, output keeps only the positive half-cycles; a practical diode output is 0.7 V lower.' } } },
        { say: 'The transistor, here a MOSFET, has three terminals: gate, drain and source. The switching signal is applied between gate and source.', clear: true,
          show: { type: 'figure', svg: MOSFET_SWITCH_SVG, caption: 'MOSFET: gate G, drain D, source S. In converter diagrams it is often drawn as a plain switch that the gate opens and closes.' } },
        { say: 'When the gate-source voltage is above the threshold voltage, it is on, and current flows from drain to source. At zero gate-source voltage it is off.',
          show: { type: 'board', html: String.raw`$V_{GS}>V_{th}$: on, current D to S<br>$V_{GS}=0$: off` } },
        { say: 'The big difference from a diode: the transistor switches when you tell it to, whatever the circuit voltages are. That makes it an active switch, and diagrams often draw it as a plain switch, like the one on the right.' },
        { say: 'Quick check.', show: 3 },
        { say: 'Right: gate-source voltage above the threshold. An enhancement-mode MOSFET is normally off until you drive the gate.' },
        { say: 'Two switches in series across a DC supply make a half-bridge inverter. With S 1 on, the output connects to one rail; with S 2 on, to the other.', clear: true,
          show: { type: 'widget', name: 'pefig', config: { fig: 'wfInv', alt: 'Half-bridge inverter: S1 and S2 alternate, the output is a square wave between plus and minus half the DC voltage.' } } },
        { say: 'Alternate them, and the output is a square wave: plus half the DC voltage, then minus half. DC has become AC.' },
        { say: 'One rule you must never break: never turn both switches on at once. That shorts the supply.', show: 1 },
        { say: 'Which device for which job? Thyristors and GTOs handle the highest power at low frequency, in HVDC links and traction. IGBTs cover the middle, around 1 to 20 kilohertz, in drives, UPS units and welders. MOSFETs switch fastest, at lower power, in switch-mode supplies at 100 kilohertz and up.', clear: true,
          show: { type: 'board', title: 'Power vs frequency', html: 'Highest power, low frequency: thyristor, GTO<br>Middle, 1–20 kHz: IGBT<br>Highest frequency, 100 kHz and up: MOSFET' } },
        { say: 'Quick check.', show: 4 },
        { say: 'MOSFET: the fastest switch, used where the power is lower and the frequency is high.' },
        { say: 'To sum up: a diode switches by itself, depending on the voltages across it. A transistor switches on command from its gate.', clear: true,
          show: { type: 'board', title: 'Summary', html: String.raw`Diode: on when $V_A>V_K$ (passive)<br>MOSFET: on when $V_{GS}>V_{th}$ (active)<br>Half-bridge: never both on` } },
      ],
    },
  ],
  matlab: [],
  assignments: [],
};
