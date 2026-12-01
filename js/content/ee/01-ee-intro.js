// Electrical engineering course (EE.EES.300) — orientation module.

// Lecture-only schematics (.pefig classes).
const DIVIDER_SVG = String.raw`<svg viewBox="0 0 400 190" role="img" aria-label="Series circuit: source E on the left drives the current i clockwise through R1 in the top wire and R2 on the right side; v2 is the voltage across R2.">
  <path class="sch" d="M60 75 V30 H140 M220 30 H320 V65 M320 125 V160 H60 V115"/>
  <rect class="sch" x="140" y="20" width="80" height="20"/>
  <rect class="sch" x="310" y="65" width="20" height="60"/>
  <circle class="sch" cx="60" cy="95" r="20"/>
  <text class="sch-t" x="55" y="91">+</text><text class="sch-t" x="56" y="109">−</text>
  <text class="sch-t" x="22" y="99">E</text>
  <text class="sch-t" x="170" y="13">R₁</text>
  <text class="sch-t" x="342" y="99">R₂</text>
  <text class="sch-t" x="292" y="80">+</text><text class="sch-t" x="293" y="120">−</text><text class="sch-t" x="270" y="100">v₂</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M240 44 H276"/><polygon class="fa" points="276,39 286,44 276,49"/>
  <text class="ca" x="254" y="62" style="font-size:14px">i</text>
</svg>`;

const RC_SVG = String.raw`<svg viewBox="0 0 420 190" role="img" aria-label="Series RC circuit: source E, a switch that closes at t = 0, resistor R in the top wire and capacitor C on the right side; the current i flows clockwise and v is the capacitor voltage.">
  <path class="sch" d="M60 75 V30 H100 M140 30 H180 M260 30 H340 V89 M340 101 V160 H60 V115"/>
  <circle class="sch" cx="100" cy="30" r="3"/><circle class="sch" cx="140" cy="30" r="3"/>
  <path class="sch" d="M102 28 L136 12"/>
  <rect class="sch" x="180" y="20" width="80" height="20"/>
  <path class="sch" style="stroke-width:2.5" d="M318 89 H362 M318 101 H362"/>
  <circle class="sch" cx="60" cy="95" r="20"/>
  <text class="sch-t" x="55" y="91">+</text><text class="sch-t" x="56" y="109">−</text>
  <text class="sch-t" x="22" y="99">E</text>
  <text class="sch-t" x="104" y="56">t = 0</text>
  <text class="sch-t" x="214" y="13">R</text>
  <text class="sch-t" x="372" y="100">C</text>
  <text class="sch-t" x="302" y="80">+</text><text class="sch-t" x="303" y="122">−</text><text class="sch-t" x="286" y="100">v</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M276 44 H306"/><polygon class="fa" points="306,39 316,44 306,49"/>
  <text class="ca" x="288" y="62" style="font-size:14px">i</text>
</svg>`;

export default {
  id: 'ee-intro',
  number: 1,
  part: 'ee-circuits',
  title: 'Orientation: the mathematics of circuits',
  summary: 'How the calculus modules map onto circuit analysis: Ohm and Kirchhoff, RC/RL transients as first-order ODEs, AC signals as rotating phasors.',
  intro: String.raw`<p>This course follows EE.EES.300 <i>Fundamentals of Electrical and Power Engineering</i>: lectures 1–6 and exercises 1–6. This orientation module warms up with the three laws everything else rests on — Ohm, KVL and KCL — and the voltage divider.</p>
<p><b>Outline:</b> phasors and impedance · network reduction, Thévenin and Norton · AC power · three-phase systems and per-unit values · transformers · nodal analysis and load flow · synchronous machines · symmetrical components and sequence networks · distribution networks and fault currents · transfer functions and step responses · feedback and PID control.</p>`,
  lessons: [
    {
      id: 'kirchhoff',
      title: 'Ohm and Kirchhoff in one picture',
      blocks: [
        { type: 'text', html: String.raw`<p>Three laws cover resistive circuits:</p><ul><li><b>Ohm:</b> $v = R\,i$ across a resistor.</li><li><b>KVL:</b> the voltages around any closed loop sum to zero, $\sum_k v_k = 0$.</li><li><b>KCL:</b> the currents leaving any node sum to zero, $\sum_k i_k = 0$.</li></ul><p>For a source $E$ in series with $R_1$ and $R_2$, KVL and Ohm's law give the current and the <b>voltage divider</b>:</p>` },
        { type: 'derive', symbolic: true, title: 'The voltage divider from KVL and Ohm', colors: { E: 1, i: 2, Ra: 3, Rb: 4 }, steps: [
          { kind: 'start', label: 'KVL around the loop, Ohm for each resistor', from: String.raw`E = v_1 + v_2`, to: String.raw`\T{E-1}{E} = \T{Ra-1}{R_1}\,\T{i-1}{i} + \T{Rb-1}{R_2}\,\T{i-2}{i}`, why: String.raw`The source voltage equals the sum of the drops (KVL); each drop is $v = Ri$ with the same current $i$, because the resistors are in series.` },
          { kind: 'factor', label: String.raw`Take out the common factor $i$`, to: String.raw`\T{E-1}{E} = (\T{Ra-1}{R_1} + \T{Rb-1}{R_2})\,\T{i-1}{i}`, map: { 'i-2': 'i-1' }, arrows: { 'i-2': 'common factor' }, why: String.raw`Distributive law backwards.` },
          { kind: 'both', label: String.raw`Both sides $\div (R_1 + R_2)$`, to: String.raw`\dfrac{\T{E-1}{E}}{\T{Ra-1}{R_1} + \T{Rb-1}{R_2}} = \T{i-1}{i}`, arrows: { 'Ra-1': '÷ (R₁+R₂)' }, why: String.raw`Dividing both sides by the total resistance leaves $i$ alone on the right.` },
          { kind: 'result', label: 'Read it from right to left', to: String.raw`\T{i-1}{i} = \dfrac{\T{E-1}{E}}{\T{Ra-1}{R_1} + \T{Rb-1}{R_2}}`, arrows: { 'i-1': 'swap sides' }, why: String.raw`$a = b$ is the same statement as $b = a$: the current is the source voltage over the total resistance.` },
          { kind: 'sub', label: String.raw`Ohm for $R_2$: $v_2 = R_2\,i$`, from: String.raw`v_2 = \T{Rb-2}{R_2}\,\T{i-1}{i}\qquad i = \T{i-3}{\dfrac{E}{R_1 + R_2}}`, to: String.raw`v_2 = \T{Rb-2}{R_2}\cdot\T{i-3}{\dfrac{E}{R_1 + R_2}}`, arrows: { 'i-3': 'insert i' }, why: String.raw`The current we just found flows through $R_2$.` },
          { kind: 'result', label: 'The voltage divider', to: String.raw`v_2 = \dfrac{\T{Rb-2}{R_2}}{R_1 + R_2}\,E`, why: String.raw`$R_2$ gets the fraction $\frac{R_2}{R_1 + R_2}$ of the source voltage: the larger resistor takes the larger share.` },
        ] },
        { type: 'derive', title: String.raw`With numbers: $E = 9$ V, $R_1 = 1\,\mathrm{k\Omega}$, $R_2 = 2\,\mathrm{k\Omega}$`, given: String.raw`\T{E-0}{E} = 9\text{ V},\quad \T{Ra-0}{R_1} = 1\,\mathrm{k\Omega},\quad \T{Rb-0}{R_2} = 2\,\mathrm{k\Omega}`, colors: { E: 1, i: 2, Ra: 3, Rb: 4 }, steps: [
          { kind: 'sub', label: 'Put the values into the current formula', from: String.raw`i = \dfrac{\T{E-x}{E}}{\T{Ra-x}{R_1} + \T{Rb-x}{R_2}}\qquad E = \T{E-1}{9},\ R_1 = \T{Ra-1}{1000},\ R_2 = \T{Rb-1}{2000}`, to: String.raw`i = \dfrac{\T{E-1}{9}}{\T{Ra-1}{1000} + \T{Rb-1}{2000}}`, arrows: { 'E-1': 'E = 9 V', 'Ra-1': 'R₁', 'Rb-1': 'R₂' },
            why: String.raw`Use base units: $1\,\mathrm{k\Omega} = 1000\ \Omega$, so the current comes out in amperes.` },
          { kind: 'calc', label: String.raw`$9 \div 3000$`, to: String.raw`i = \dfrac{9}{3000} = 0.003\text{ A} = 3\text{ mA}`, why: String.raw`Total resistance $3\,\mathrm{k\Omega}$.` },
          { kind: 'sub', label: 'Divider formula', from: String.raw`v_2 = \dfrac{\T{Rb-x}{R_2}}{\T{Ra-x}{R_1} + \T{Rb-y}{R_2}}\,\T{E-x}{E}`, to: String.raw`v_2 = \dfrac{\T{Rb-1}{2}}{\T{Ra-1}{1} + \T{Rb-2}{2}}\cdot\T{E-1}{9}`, why: String.raw`The units $\mathrm{k\Omega}$ cancel in the ratio, so we can use $1$ and $2$ directly.` },
          { kind: 'calc', label: String.raw`$\frac23\cdot 9$`, to: String.raw`v_2 = \dfrac23\cdot 9 = 6\text{ V}`, why: String.raw`$1 + 2 = 3$, and two thirds of $9$ is $6$.` },
          { kind: 'check', label: 'KVL: the drops add up to the source', from: String.raw`v_1 + v_2 = E`, to: String.raw`R_1 i + v_2 = 1000\cdot 0.003 + 6 = 3 + 6 = 9\text{ V}\ \checkmark`, why: String.raw`$R_1$ takes $3$ V and $R_2$ takes $6$ V: together the full $9$ V.` },
        ] },
        { type: 'widget', name: 'plot', config: {
          title: 'Voltage divider: output voltage as R2 varies',
          functions: [{ expr: 'E*x./(R1+x)', label: '$v_2(R_2)$' }],
          params: { E: { min: 1, max: 24, value: 12, label: '$E$ (V)' }, R1: { min: 10, max: 1000, value: 220, label: '$R_1$ (Ω)' } },
          xlim: [0, 2000], ylim: [0, 25],
          readout: 'At $R_2 = R_1$ the output is exactly half the source: $v_2 = {{E/2}}$ V.',
          xlabel: 'R₂ (Ω)', ylabel: 'v₂ (V)',
        } },
        { type: 'callout', kind: 'matlab', html: String.raw`<p>Larger networks give linear systems. Node analysis of a circuit with unknown node voltages produces $G\mathbf{v} = \mathbf{i}$, solved in MATLAB with <code>v = G \ i</code>.</p>` },
        { type: 'code', caption: 'Two-node circuit: solve the node equations', code: `% Conductance matrix (siemens) and source currents (amperes)
G = [1/100 + 1/220, -1/220;
     -1/220, 1/220 + 1/330];
i = [0.05; 0];
v = G \\ i      % node voltages in volts` },
        { type: 'quiz', question: String.raw`A 12 V source drives $R_1 = 1\,\mathrm{k\Omega}$ and $R_2 = 2\,\mathrm{k\Omega}$ in series. What is the voltage across $R_2$?`, choices: ['4 V', '6 V', '8 V', '12 V'], answer: 2, explain: String.raw`$v_2 = \frac{2}{1+2}\cdot 12 = 8$ V.` },
      ],
      lecture: [
        { say: 'Welcome to circuits. Every resistive circuit you will analyse rests on just three laws, and each of them is an equation. That is where your algebra pays off.',
          show: { type: 'board', title: 'Three laws, one formula', tex: String.raw`v = R\,i,\quad \sum v = 0,\quad \sum i = 0 \;\longrightarrow\; v_2 = \frac{R_2}{R_1 + R_2}\,E` } },
        { say: 'First, Ohm\'s law. The voltage v across a resistor is equal to its resistance R, times the current i through it.', clear: true, show: { type: 'board', title: 'Ohm', tex: String.raw`v = R\,i` } },
        { say: 'Second, Kirchhoff\'s voltage law, K V L. Walk around any closed loop and add up the voltages v k: they sum to zero.', show: { type: 'board', title: 'KVL', tex: String.raw`\sum_k v_k = 0 \quad\text{around a loop}` } },
        { say: 'Third, Kirchhoff\'s current law, K C L. The currents i k leaving any node sum to zero. What flows in must flow out.', show: { type: 'board', title: 'KCL', tex: String.raw`\sum_k i_k = 0 \quad\text{at a node}` } },
        { say: 'Let us put them together. Here a source voltage E drives two resistors, resistor R 1 and resistor R 2, in series, with one current i round the loop. We want that current i, and the voltage v 2 across resistor R 2.', clear: true, show: { type: 'figure', svg: DIVIDER_SVG, caption: String.raw`A source $E$ drives $R_1$ and $R_2$ in series: one current $i$, and $v_2$ across $R_2$.` } },
        { say: 'K V L says the source voltage E is equal to the two voltage drops, v 1 and v 2, added together. Ohm writes each drop as its resistance, R 1 or R 2, times the current i, the same current in both, because the resistors are in series.', show: 1, step: 0 },
        { say: 'Both terms on the right contain the current i. Take the current i out as a common factor.', step: 1, moves: { 'i-2': 'The second current i slides over and merges with the first one, outside a bracket holding resistor R 1 plus resistor R 2.' } },
        { say: 'Divide both sides by resistor R 1 plus resistor R 2, the total resistance. That leaves the current i alone on the right.', step: 2, moves: { 'Ra-1': 'The bracket, resistor R 1 plus resistor R 2, leaves the right side and drops underneath the source voltage E, as the denominator.' } },
        { say: 'Now read the equation from right to left. Swapping the sides changes nothing, but it puts the unknown current i first.', step: 3, moves: { 'i-1': 'The current i crosses to the left side. So the current i is equal to the source voltage E, divided by resistor R 1 plus resistor R 2.' } },
        { say: 'Now the voltage v 2 across resistor R 2. Ohm says the voltage v 2 is resistor R 2 times the current i, and we know that current, so substitute it.', step: 4, moves: { 'i-3': 'The current formula, the source voltage divided by resistor 1 plus resistor 2, slides in where the current was.' } },
        { say: 'Tidy it up: the voltage v 2 is equal to resistor R 2, divided by resistor R 1 plus resistor R 2, times the source voltage E. This is the voltage divider.', step: 5 },
        { say: 'Resistor R 2 gets its share of the source voltage E: its own resistance R 2, divided by the total, R 1 plus R 2. The larger resistor takes the larger share.', mark: 'R1+R2' },
        { say: 'Now with numbers: the source voltage E is 9 volts, resistor R 1 is 1 kilo-ohm, resistor R 2 is 2 kilo-ohms. First the current i, using base units: ohms, not kilo-ohms.', show: 2, step: 0, moves: { 'E-1': '9 volts drops into the place of the source voltage E.', 'Ra-1': 'Resistor R 1 becomes 1000 ohms.', 'Rb-1': 'And resistor R 2 becomes 2000 ohms.' } },
        { say: '9 divided by 3000 is 0.003 amperes, which is 3 milliamps.', step: 1 },
        { say: 'Now the divider formula. In a ratio the kilo-ohms cancel, so we can simply use 1 and 2.', step: 2 },
        { say: '1 plus 2 is 3, and two thirds of 9 volts is 6 volts.', step: 3 },
        { say: 'Check with K V L. Resistor R 1 takes 1000 times 0.003, which is 3 volts. 3 plus 6 is 9 volts: the full source voltage E. It works.', step: 4 },
        { say: 'Here is the divider as a graph: the output voltage v 2 as resistor R 2 grows, with the source voltage E at 12 volts and resistor R 1 at 220 ohms.', clear: true, show: 3 },
        { say: 'Make resistor R 1 bigger. Now resistor R 1 takes a larger share, so the curve rises more slowly.', set: { R1: 1000 } },
        { say: 'Double the source voltage E to 24 volts, and every output voltage v 2 doubles. The divider always hands out a fraction of the source voltage E.', set: { E: 24 } },
        { say: 'One point worth remembering: when resistor R 2 is equal to resistor R 1, the output voltage v 2 is exactly half the source voltage E.', write: String.raw`R_2 = R_1:\quad v_2 = \tfrac12\,E` },
        { say: 'Bigger networks give many equations at once. Node analysis turns them into a linear system: the conductance matrix G, times the vector of node voltages v, is equal to the vector of source currents i.', show: { type: 'board', title: 'Node analysis', tex: String.raw`G\,\mathbf v = \mathbf i` } },
        { say: 'MATLAB solves such a system with the backslash operator. Run it and you get the node voltages v in volts.', show: 5 },
        { say: 'Your turn. Same circuit shape as our example, but with a source voltage E of 12 volts.', clear: true, show: 6 },
        { say: 'Right: resistor R 2 takes two thirds of the source voltage E, and two thirds of 12 is 8 volts.' },
        { say: 'To sum up: Ohm, K V L and K C L give the equations, and the voltage divider is the first formula they produce.', show: { type: 'board', title: 'Voltage divider', tex: String.raw`i = \frac{E}{R_1 + R_2} \qquad v_2 = \frac{R_2}{R_1 + R_2}\,E` } },
      ],
    },
    {
      id: 'rc-transient',
      title: 'Capacitor charging is a first-order ODE',
      blocks: [
        { type: 'text', html: String.raw`<p>A capacitor obeys $i = C\,\dfrac{\mathrm d v}{\mathrm d t}$. In a series RC circuit with source $E$, KVL gives</p>$$RC\,\frac{\mathrm d v}{\mathrm d t} + v = E, \qquad v(0) = 0,$$<p>a separable first-order ODE (module 15). The product $\tau = RC$ is the <b>time constant</b>: after $\tau$ the capacitor has reached $1 - e^{-1} \approx 63\%$ of $E$.</p>` },
        { type: 'derive', symbolic: true, title: String.raw`Solving $RC\,v' + v = E$, $v(0) = 0$`, colors: { RC: 1, v: 2, A: 3, ee: 4, dv: 5, du: 5, o: 6, u: 7, i: 8 }, steps: [
          { kind: 'both', label: String.raw`Both sides $-v$`, from: String.raw`\T{RC-1}{RC}\,\dfrac{\mathrm d v}{\mathrm d t} \T{v-1}{+ v} = E`, to: String.raw`\T{RC-1}{RC}\,\dfrac{\mathrm d v}{\mathrm d t} = E \T{v-1}{- v}`, arrows: { 'v-1': '−v on both sides' },
            why: String.raw`Subtracting $v$ on both sides cancels the $+v$ on the left and puts $-v$ on the right: that is why the sign flips.` },
          { kind: 'both', label: String.raw`Both sides $\div RC$`, to: String.raw`\dfrac{\mathrm d v}{\mathrm d t} = \dfrac{E \T{v-1}{- v}}{\T{RC-1}{RC}}`, arrows: { 'RC-1': '÷ RC' },
            why: String.raw`Dividing both sides by $RC$ leaves the derivative alone on the left.` },
          { kind: 'both', label: String.raw`Separate: both sides $\times \frac{\mathrm d t}{E - v}$`, to: String.raw`\dfrac{\mathrm d v}{E \T{v-1}{- v}} = \dfrac{\mathrm d t}{\T{RC-1}{RC}}`, why: String.raw`All $v$ on the left, all $t$ on the right (allowed while $v \ne E$).` },
          { kind: 'calc', label: String.raw`Write each side as $1$ over something, times the differential`, from: String.raw`\dfrac{\T{dv-1}{\mathrm d v}}{E - v} = \dfrac{\T{dt-1}{\mathrm d t}}{\T{RC-1}{RC}}`, to: String.raw`\dfrac{\T{o-1}{1}}{E - v}\,\T{dv-1}{\mathrm d v} = \dfrac{\T{o-2}{1}}{\T{RC-1}{RC}}\,\T{dt-1}{\mathrm d t}`, arrows: { 'dv-1': 'out of the fraction', 'dt-1': 'out of the fraction' },
            why: String.raw`Dividing by $E - v$ is the same as multiplying by $\frac{1}{E - v}$, so $\frac{\mathrm d v}{E - v} = \frac{1}{E - v}\cdot \mathrm d v$. That is where the $1$ comes from. The right side works the same way.` },
          { kind: 'calculus', label: 'Integrate both sides', to: String.raw`\T{i-1}{\int} \dfrac{1}{E - v}\,\mathrm d v = \T{i-2}{\int} \dfrac{1}{\T{RC-1}{RC}}\,\mathrm d t`, why: String.raw`The two sides are equal, so their integrals are equal too: the left with respect to $v$, the right with respect to $t$.` },
          { kind: 'calculus', label: String.raw`Right side: $\frac{1}{RC}$ is a constant`, from: String.raw`\int \dfrac{1}{E - v}\,\mathrm d v = \T{r-1}{\int \dfrac{1}{RC}\,\mathrm d t}`, to: String.raw`\int \dfrac{1}{E - v}\,\mathrm d v = \T{r-1}{\dfrac{t}{RC} + K}`, why: String.raw`$R$ and $C$ do not change with time, so $\int \frac{1}{RC}\,\mathrm d t = \frac{t}{RC}$. The integration constants of both sides are collected into one constant $K$.` },
          { kind: 'sub', label: String.raw`Left side: call the inside $u = E - v$`, from: String.raw`\int \dfrac{1}{E - v}\,\mathrm d v = \dfrac{t}{RC} + K \qquad \T{u-1}{u} = E - v,\ \ \mathrm d v = \T{du-1}{-\mathrm d u}`, to: String.raw`\int \dfrac{1}{\T{u-1}{u}}\,(\T{du-1}{-\mathrm d u}) = \dfrac{t}{RC} + K`, arrows: { 'u-1': 'replaces E − v', 'du-1': 'replaces dv' },
            why: String.raw`When $v$ grows by a small amount $\mathrm d v$, $u = E - v$ shrinks by the same amount: $\mathrm d u = -\mathrm d v$, so $\mathrm d v = -\mathrm d u$. This is where the minus sign comes from.` },
          { kind: 'factor', label: 'Take the minus sign out in front', from: String.raw`\int \dfrac{1}{u}\,(\T{m-1}{-}\mathrm d u) = \dfrac{t}{RC} + K`, to: String.raw`\T{m-1}{-}\int \dfrac{1}{u}\,\mathrm d u = \dfrac{t}{RC} + K`, arrows: { 'm-1': 'out in front' }, why: String.raw`A constant factor (here $-1$) can be moved outside an integral.` },
          { kind: 'calculus', label: String.raw`$\int \frac{1}{u}\,\mathrm d u = \ln|u|$`, from: String.raw`-\T{l-1}{\int \dfrac{1}{u}\,\mathrm d u} = \dfrac{t}{RC} + K`, to: String.raw`-\T{l-1}{\ln|u|} = \dfrac{t}{RC} + K`, why: String.raw`The basic integral: the derivative of $\ln|u|$ is $\frac{1}{u}$. Its constant is already inside $K$.` },
          { kind: 'sub', label: String.raw`Put $u = E - v$ back`, from: String.raw`-\ln|\T{u-1}{u}| = \dfrac{t}{RC} + K`, to: String.raw`-\ln|\T{u-1}{E - v}| = \dfrac{t}{\T{RC-1}{RC}} + K`, why: String.raw`Back to the circuit variable. The minus in front came from $\mathrm d v = -\mathrm d u$.` },
          { kind: 'both', label: String.raw`Both sides $\times(-1)$`, from: String.raw`-\ln|E - v| = \dfrac{t}{\T{RC-1}{RC}} + K`, to: String.raw`\ln|E - v| = -\dfrac{t}{\T{RC-1}{RC}} - K`, why: String.raw`Multiplying both sides by $-1$ flips every sign, so the logarithm stands alone and positive.` },
          { kind: 'both', label: String.raw`$e^{(\ )}$ of both sides`, from: String.raw`\ln|E - v| = -\dfrac{t}{RC} - K`, to: String.raw`e^{\ln|E - v|} = e^{-t/RC - K}`, why: String.raw`The two sides are equal, so $e$ to the power of each side is equal too. We do it because $e^{(\ )}$ undoes $\ln$.` },
          { kind: 'calc', label: String.raw`Left side: $e^{\ln x} = x$`, from: String.raw`\T{l-2}{e^{\ln|E - v|}} = e^{-t/RC - K}`, to: String.raw`\T{l-2}{|E - v|} = e^{-t/RC - K}`, why: String.raw`The exponential and the natural log cancel each other: $e^{\ln x} = x$.` },
          { kind: 'calc', label: String.raw`Right side: $e^{a + b} = e^{a}\,e^{b}$`, from: String.raw`|E - v| = \T{p-1}{e^{-t/RC - K}}`, to: String.raw`|E - v| = \T{p-1}{e^{-K}\,e^{-t/RC}}`, why: String.raw`Power rule with $a = -K$ and $b = -t/RC$. $e^{-K}$ is just a number, because $K$ is a constant.` },
          { kind: 'calc', label: 'Remove the absolute value', to: String.raw`E - v = \pm\, e^{-K}\,e^{-t/RC}`, why: String.raw`$|x| = c$ means $x = c$ or $x = -c$, so the right side gets a $\pm$.` },
          { kind: 'sub', label: String.raw`Name the constant $A = \pm e^{-K}$`, from: String.raw`E - v = \T{A-1}{\pm\, e^{-K}}\,e^{-t/RC}`, to: String.raw`E - v = \T{A-1}{A}\,e^{-t/RC}`, why: String.raw`$\pm e^{-K}$ is one unknown number. Calling it $A$ keeps the line short; the initial condition will tell us its value.` },
          { kind: 'sub', label: String.raw`Initial condition: put $t = 0$`, from: String.raw`E - \T{v-2}{v} = A\,e^{-\T{t-1}{t}/RC}`, to: String.raw`E - \T{v-2}{v(0)} = A\,e^{-\T{t-1}{0}/RC}`, why: String.raw`We know what happens at $t = 0$, so put $t = 0$ everywhere: $v$ becomes $v(0)$.` },
          { kind: 'calc', label: String.raw`$e^{0} = 1$`, from: String.raw`E - v(0) = A\,\T{z-1}{e^{-0/RC}}`, to: String.raw`E - v(0) = A\cdot \T{z-1}{1}`, why: String.raw`$-0/RC = 0$, and $e^{0} = 1$.` },
          { kind: 'calc', label: String.raw`$A\cdot 1 = A$`, to: String.raw`E - v(0) = A`, why: String.raw`Multiplying by $1$ changes nothing.` },
          { kind: 'sub', label: String.raw`Use $v(0) = 0$`, from: String.raw`E - \T{v-2}{v(0)} = A\qquad v(0) = \T{v-3}{0}`, to: String.raw`E - \T{v-3}{0} = A`, arrows: { 'v-3': 'v(0) = 0' }, why: String.raw`The capacitor starts empty.` },
          { kind: 'calc', label: String.raw`$E - 0 = E$`, to: String.raw`E = A`, why: String.raw`Subtracting $0$ changes nothing. So the constant is $A = E$.` },
          { kind: 'sub', label: String.raw`Put $A = E$ back`, from: String.raw`E - v = \T{A-1}{A}\,e^{-t/RC}\qquad A = \T{E-1}{E}`, to: String.raw`E \T{v-1}{- v} = \T{E-1}{E}\,e^{-t/RC}`, arrows: { 'E-1': 'A = E' }, why: String.raw`The constant is now known: $A = E$.` },
          { kind: 'both', label: String.raw`Both sides $+v$`, from: String.raw`E \T{v-1}{- v} = E\,e^{-t/RC}`, to: String.raw`E = \T{ee-1}{E\,e^{-t/RC}} \T{v-1}{+ v}`, arrows: { 'v-1': '+v on both sides' }, why: String.raw`Adding $v$ on both sides cancels the $-v$ on the left and puts $+v$ on the right.` },
          { kind: 'both', label: String.raw`Both sides $-E\,e^{-t/RC}$`, to: String.raw`E \T{ee-1}{- E\,e^{-t/RC}} = \T{v-1}{v}`, arrows: { 'ee-1': '− on both sides' }, why: String.raw`Subtracting $E\,e^{-t/RC}$ on both sides leaves $v$ alone on the right.` },
          { kind: 'calc', label: String.raw`Write the first $E$ as $E\cdot 1$`, from: String.raw`E - E\,e^{-t/RC} = v`, to: String.raw`E\cdot \T{o-3}{1} - E\,e^{-t/RC} = v`, why: String.raw`Multiplying by $1$ changes nothing, but now both terms show the factor $E$. This $1$ is the one that stays in the bracket.` },
          { kind: 'factor', label: String.raw`Take out the common factor $E$`, from: String.raw`\T{E-2}{E}\cdot 1 - \T{E-3}{E}\,e^{-t/RC} = v`, to: String.raw`\T{E-2}{E}\left(1 - e^{-t/RC}\right) = v`, map: { 'E-3': ['E-2'] }, arrows: { 'E-3': 'joins the E in front' }, why: String.raw`Distributive law backwards: $E\cdot a - E\cdot b = E\,(a - b)$.` },
          { kind: 'result', label: 'Read it from right to left', from: String.raw`E\left(1 - e^{-t/RC}\right) = \T{v-1}{v}`, to: String.raw`\T{v-1}{v(t)} = E\left(1 - e^{-t/RC}\right)`, arrows: { 'v-1': 'swap sides' }, why: String.raw`As $t \to \infty$, $e^{-t/RC} \to 0$ and $v \to E$.` },
        ] },
        { type: 'derive', title: String.raw`With numbers: $E = 5$ V, $R = 1\,\mathrm{k\Omega}$, $C = 2$ mF, at $t = 2$ s`, given: String.raw`\T{E-0}{E} = 5\text{ V},\quad R = 1\,\mathrm{k\Omega},\quad C = 2\text{ mF},\quad \T{t-0}{t} = 2\text{ s}`, colors: { RC: 1, E: 4, t: 5 }, steps: [
          { kind: 'calc', label: 'Time constant', from: String.raw`\tau = RC`, to: String.raw`\T{RC-1}{\tau} = 1000\cdot 0.002 = 2\text{ s}`, why: String.raw`$\Omega\cdot\mathrm F = \mathrm s$.` },
          { kind: 'sub', label: 'Put the values into the solution', from: String.raw`v(t) = \T{E-x}{E}\left(1 - e^{-\T{t-x}{t}/\T{RC-x}{RC}}\right)\qquad E = \T{E-1}{5},\ t = \T{t-1}{2},\ RC = \T{RC-1}{2}`, to: String.raw`v(2) = \T{E-1}{5}\left(1 - e^{-\T{t-1}{2}/\T{RC-1}{2}}\right)`, arrows: { 'E-1': 'E = 5 V', 't-1': 't = 2 s', 'RC-1': 'τ = 2 s' },
            why: String.raw`Each number keeps the colour of its symbol. Here $t = \tau$.` },
          { kind: 'calc', label: String.raw`$e^{-1} \approx 0.3679$`, to: String.raw`v(2) = 5\,(1 - 0.3679) \approx 3.16\text{ V}`, why: String.raw`$63\,\%$ of $5$ V, as expected after one time constant.` },
          { kind: 'check', label: String.raw`Put it back into $RC\,v' + v = E$ at $t = 2$`, from: String.raw`RC\,v'(t) + v(t)\qquad v'(t) = \dfrac{E}{RC}\,e^{-t/RC}`, to: String.raw`2\cdot\dfrac52\,e^{-1} + 3.161 \approx 1.839 + 3.161 = 5.000\text{ V}\ \checkmark`, why: String.raw`The left side equals $E = 5$ V, so the solution satisfies the circuit equation.` },
        ] },
        { type: 'widget', name: 'ode', config: {
          title: 'RC step response',
          F: '(E - y)./(R*C)',
          params: { E: { min: 1, max: 12, value: 5, label: '$E$ (V)' }, R: { min: 0.1, max: 5, value: 1, label: '$R$ (kΩ)' }, C: { min: 0.1, max: 5, value: 1, label: '$C$ (mF)' } },
          y0: 0, tspan: [0, 10], ylim: [0, 13],
          exact: 'E*(1-exp(-t./(R*C)))',
          readout: 'Time constant $\\tau = RC = {{R*C}}$ s; voltage at $t = 10$ s: {{yEnd}} V.',
        } },
        { type: 'quiz', question: String.raw`With $R = 2\,\mathrm{k\Omega}$ and $C = 500\,\mu\mathrm F$, what is the time constant?`, choices: ['0.1 s', '1 s', '10 s', '1000 s'], answer: 1, explain: String.raw`$\tau = RC = 2000 \cdot 500\cdot 10^{-6} = 1$ s.` },
      ],
      lecture: [
        { say: 'Here is a circuit with a capacitor in it: a source E, a switch, a resistor R and a capacitor C in series. Close the switch, and the capacitor voltage v does not jump. It creeps up. That creep is the solution of a differential equation, exactly the kind you met in module 15.', show: { type: 'figure', svg: RC_SVG, caption: String.raw`A series $RC$ circuit. The switch closes at $t = 0$; the capacitor starts empty.` } },
        { say: 'The capacitor law: the instantaneous current i is equal to the capacitance C, times the derivative of the instantaneous voltage v with respect to time t. A capacitor only passes a current i while its voltage v is changing.', show: { type: 'board', title: 'Capacitor', tex: String.raw`i = C\,\frac{\mathrm d v}{\mathrm d t}` } },
        { say: 'Now K V L round this loop. The resistor drop is the resistance R times the current i. With the capacitor law, that is R C, times the derivative of the capacitor voltage v with respect to time t. Add the capacitor voltage v, and together they equal the source voltage E. The capacitor starts empty, so the capacitor voltage v at time 0 is 0.', show: { type: 'board', title: 'RC circuit', tex: String.raw`RC\,\frac{\mathrm d v}{\mathrm d t} + v = E, \qquad v(0) = 0` } },
        { say: 'This is a separable first-order equation. Let us solve it one step at a time. First, subtract the capacitor voltage v from both sides.', clear: true, show: 1, step: 0, moves: { 'v-1': 'The capacitor voltage v leaves the left side, where it was added, and arrives on the right with a minus sign.' } },
        { say: 'Next, divide both sides by R C, so the derivative of the capacitor voltage v stands alone.', step: 1, moves: { 'RC-1': 'R C slides down underneath the right-hand side.' } },
        { say: 'Separate the variables: multiply both sides by d t, divided by the source voltage E minus the capacitor voltage v. Now every voltage v is on the left and every time t is on the right.', step: 2 },
        { say: 'Before integrating, look at the left side. d v, divided by the source voltage E minus the capacitor voltage v, is the same as 1 over that difference, times d v: dividing by something is multiplying by 1 over it. That is where the 1 comes from. The right side works the same way.', step: 3, moves: { 'dv-1': 'd v slides out of the fraction and leaves a 1 on top.', 'dt-1': 'd t does the same on the right: 1 over R C, times d t.' } },
        { say: 'Now integrate both sides. The two sides are equal, so their integrals are equal too: the left with respect to the voltage v, the right with respect to the time t.', step: 4 },
        { say: 'Do the easy side first. The resistance R and the capacitance C do not change with time, so 1 over R C is a constant, and its integral is the time t, divided by R C. The constants from both sides are collected into one constant, K.', step: 5 },
        { say: 'For the left side, give the inside a name: u is equal to the source voltage E minus the capacitor voltage v. When the capacitor voltage v grows by a little bit, u shrinks by the same amount, so d v is equal to minus d u.', step: 6, moves: { 'u-1': 'u takes the place of the source voltage E minus the capacitor voltage v.', 'du-1': 'And minus d u takes the place of d v.' } },
        { say: 'Minus 1 is a constant factor, and a constant factor can move out in front of an integral.', step: 7, moves: { 'm-1': 'The minus sign moves out in front of the integral.' } },
        { say: 'Now the basic integral: the integral of 1 over u is the natural log of the absolute value of u, because the derivative of the natural log of u is 1 over u.', step: 8 },
        { say: 'Put the source voltage E minus the capacitor voltage v back in place of u. The minus in front is the one that came from d v being equal to minus d u.', step: 9 },
        { say: 'Multiply both sides by minus 1, so the logarithm stands alone and positive.', step: 10 },
        { say: 'To get rid of the natural log, take e to the power of both sides. The sides are equal, so e to the power of each side is equal too.', step: 11 },
        { say: 'On the left, e to the power of the natural log undoes the log. What is left is the absolute value of the source voltage E minus the capacitor voltage v.', step: 12 },
        { say: 'On the right, split the power: e to the a plus b is e to the a, times e to the b. So we get e to the minus K, times e to the minus t over R C.', step: 13 },
        { say: 'An absolute value equal to a number means the inside is that number, or minus that number. So the source voltage E minus the capacitor voltage v is plus or minus e to the minus K, times the exponential.', step: 14 },
        { say: 'Plus or minus e to the minus K is just one unknown number. Call it A.', step: 15 },
        { say: 'Now find A from the initial condition. Put the time t equal to 0 everywhere.', step: 16 },
        { say: 'Minus 0 over R C is 0, and e to the 0 is 1.', step: 17 },
        { say: 'A times 1 is A.', step: 18 },
        { say: 'The capacitor starts empty: its voltage v at time 0 is 0.', step: 19, moves: { 'v-3': 'The 0 slides in where the capacitor voltage v at time 0 was.' } },
        { say: 'The source voltage E minus 0 is just that voltage. So the constant A is equal to the source voltage E.', step: 20 },
        { say: 'Put it back into the solution: A is equal to the source voltage E.', step: 21, moves: { 'E-1': 'The source voltage E takes the place of A.' } },
        { say: 'Add the capacitor voltage v to both sides. That cancels the capacitor voltage v subtracted on the left.', step: 22, moves: { 'v-1': 'The capacitor voltage v leaves the left side, where it was subtracted, and arrives on the right with a plus sign.' } },
        { say: 'Subtract the source voltage E times e to the minus t over R C from both sides, to leave the capacitor voltage v alone.', step: 23, moves: { 'ee-1': 'The exponential term leaves the right side and arrives on the left with a minus sign.' } },
        { say: 'Both terms on the left contain the source voltage E, but the first one is the source voltage E on its own. Write it as the source voltage E times 1: multiplying by 1 changes nothing.', step: 24 },
        { say: 'Now take out the common factor, the source voltage E. What is left in the bracket is 1 minus e to the minus t over R C.', step: 25, moves: { 'E-3': 'The second copy of the source voltage E joins the first one in front of the bracket.' } },
        { say: 'Finally read it from right to left.', step: 26, moves: { 'v-1': 'The capacitor voltage v crosses to the left. As a function of time t, the capacitor voltage v is equal to the source voltage E, times 1 minus e to the minus t over R C.' } },
        { say: 'As the time t grows, e to the minus t over R C dies away, and the capacitor voltage v approaches the source voltage E.', write: String.raw`t \to \infty:\quad e^{-t/RC} \to 0,\quad v \to E` },
        { say: 'The product R C is the time constant, tau. After one time constant tau, the capacitor voltage v has reached 1 minus e to the minus 1, about 63 percent of the source voltage E.', show: { type: 'board', title: 'Time constant', tex: String.raw`\tau = RC, \qquad v(\tau) = E\,(1 - e^{-1}) \approx 0.63\,E` } },
        { say: 'Now with numbers: the source voltage E is 5 volts, the resistance R is 1 kilo-ohm and the capacitance C is 2 millifarads. The time constant tau is 1000 times 0.002, which is 2 seconds. Ohms times farads gives seconds.', clear: true, show: 2, step: 0 },
        { say: 'Put the values into the solution, at a time t of 2 seconds.', step: 1, moves: { 'E-1': 'The source voltage E becomes 5 volts.', 't-1': 'The time t becomes 2 seconds.', 'RC-1': 'And R C becomes 2 seconds. Here the time t is equal to the time constant tau.' } },
        { say: 'e to the minus 1 is about 0.368. 5 times 1 minus 0.368 gives about 3.16 volts: 63 percent of 5 volts, as promised.', step: 2 },
        { say: 'Check it in the circuit equation. R C times the derivative of the capacitor voltage v, plus the capacitor voltage v, gives 1.839 plus 3.161, which is 5 volts, the source voltage E. The solution works.', step: 3 },
        { say: 'Here is the step response, computed numerically and compared with our formula. Try the resistance R and capacitance C sliders: a bigger product R C means a slower climb.', clear: true, show: 3 },
        { say: 'Your turn: work out a time constant tau.', show: 4 },
        { say: 'Right: 2000 ohms times 500 microfarads, which is 500 millionths of a farad, gives exactly 1 second.' },
        { say: 'To sum up: K V L plus the capacitor law gives a first-order equation, and its solution, the capacitor voltage v, climbs towards the source voltage E, with the time constant tau, R C.', show: { type: 'board', title: 'RC charging', tex: String.raw`v(t) = E\left(1 - e^{-t/RC}\right), \qquad \tau = RC` } },
      ],
    },
    {
      id: 'phasors',
      title: 'AC signals as rotating phasors',
      blocks: [
        { type: 'text', html: String.raw`<p>A sinusoid $v(t) = V_m\cos(\omega t + \varphi)$ is the real part of the rotating complex number $V_m e^{j(\omega t+\varphi)}$. Dropping the common factor $e^{j\omega t}$ leaves the <b>phasor</b> $\mathbf V = V_m\angle\varphi$. Sinusoids of the same frequency add like their phasors, and differentiation becomes multiplication by $j\omega$ — which is why AC analysis needs no ODEs at all.</p>` },
        { type: 'widget', name: 'phasor', config: { title: 'One rotating arrow and its shadow', phasors: [{ amp: 1, phase: 30, label: 'V_m' }], omega: 2 * Math.PI, caption: String.raw`The arrow of length $V_m$ turns at angular speed $\omega$. The dashed line drops its tip onto the real axis; that shadow, $V_m\cos(\omega t + \varphi)$, is traced against time on the right.` } },
        { type: 'widget', name: 'phasor', config: { title: 'Two phasors and their sum', phasors: [{ amp: 1, phase: 0, label: 'V_1' }, { amp: 0.8, phase: 60, label: 'V_2' }], omega: 2 * Math.PI, showSum: true } },
        { type: 'code', caption: 'Phasor arithmetic in MATLAB uses complex numbers (j is the imaginary unit):', code: `V1 = 1*exp(1j*0);
V2 = 0.8*exp(1j*60*pi/180);
V = V1 + V2;
amplitude = abs(V)
phase_deg = angle(V)*180/pi` },
      ],
      lecture: [
        { say: 'In AC circuits every voltage and current is a sinusoid. Differential equations full of sines and cosines are painful, so engineers found a shortcut: phasors. They turn the calculus into plain complex-number algebra.',
          show: { type: 'board', title: 'Today', tex: String.raw`\cos\omega t + 0.8\cos(\omega t + 60^\circ) \approx 1.56\cos(\omega t + 26.3^\circ)` } },
        { say: 'A sinusoid has three numbers: the amplitude V m, the angular frequency omega, and the phase phi.', clear: true, show: { type: 'board', title: 'Sinusoid', tex: String.raw`v(t) = V_m\cos(\omega t + \varphi)` } },
        { say: 'By Euler\'s formula, this cosine is the real part of a complex number: the amplitude V m, times e to the j, omega t plus phi, with the same angular frequency omega and phase phi.', write: String.raw`v(t) = \mathrm{Re}\left[V_m\,e^{j(\omega t + \varphi)}\right]` },
        { say: 'Here is that complex number drawn as an arrow as long as the amplitude V m, starting at the phase angle phi and spinning round at the angular speed omega. The dashed line drops its tip straight down onto the real axis. That shadow slides back and forth, and the right-hand graph traces it against time t: it is the cosine, the voltage v of t.', show: 1 },
        { say: 'All signals in a circuit spin at the same angular frequency omega, so we drop that common factor e to the j omega t. What is left is the phasor V: an amplitude V m and an angle phi.', show: { type: 'board', title: 'Phasor', tex: String.raw`\mathbf V = V_m\angle\varphi` } },
        { say: 'Watch two phasors rotate together: phasor V 1 with amplitude 1 at 0 degrees, and phasor V 2 with amplitude 0.8 at 60 degrees, plus their sum V.', clear: true, show: 2 },
        { say: 'They spin at the same angular speed omega, so the shape of the triangle never changes. Adding two sinusoids of the same frequency is just adding their arrows, V 1 plus V 2.', write: String.raw`\mathbf V = \mathbf V_1 + \mathbf V_2` },
        { say: 'Differentiation becomes even easier: taking the derivative with respect to time t of a phasor signal just multiplies it by j omega, j times the angular frequency omega. That is why AC analysis needs no differential equations at all.', show: { type: 'board', title: 'Derivative', tex: String.raw`\frac{\mathrm d}{\mathrm d t} \;\longrightarrow\; j\omega` } },
        { say: 'In MATLAB, phasors are ordinary complex numbers, with 1 j as the imaginary unit. abs gives the amplitude V m and angle gives the phase phi.', clear: true, show: 3 },
        { say: 'For our two phasors, phasor V 2 is 0.8 times the cosine of 60 degrees plus j times the sine of 60 degrees, which is 0.4 plus 0.693 j.', show: { type: 'board', title: 'The sum in numbers', tex: String.raw`\mathbf V_2 = 0.8\,(\cos 60^\circ + j\sin 60^\circ) = 0.4 + 0.693\,j` } },
        { say: 'Add phasor V 1, which is just 1, and the sum V is 1.4 plus 0.693 j: amplitude about 1.56, phase about 26 degrees.', write: String.raw`\mathbf V = 1 + (0.4 + 0.693\,j) = 1.4 + 0.693\,j \approx 1.56\angle 26.3^\circ` },
        { say: 'Your turn. Two sinusoids of the same frequency, at right angles to each other.', show: { type: 'quiz', question: String.raw`Two sinusoids of the same frequency have phasors $3\angle 0^\circ$ and $4\angle 90^\circ$. What is the amplitude of their sum?`, choices: ['1', '5', '7', '12'], answer: 1, explain: String.raw`The arrows are at right angles: $\sqrt{3^2 + 4^2} = 5$. Amplitudes only add directly when the phases are equal.` } },
        { say: 'Right. Here are the two arrows, V 1, 3 at 0 degrees, and V 2, 4 at 90 degrees, placed tip to tail. They form a right triangle, so the sum V, the green arrow, has length 5, not 7.', show: { type: 'widget', name: 'phasor', config: { title: 'Two phasors at right angles', phasors: [{ amp: 3, phase: 0, label: 'V_1' }, { amp: 4, phase: 90, label: 'V_2' }], omega: 2 * Math.PI, showSum: true, caption: String.raw`$3\angle 0^\circ + 4\angle 90^\circ = 5\angle 53.1^\circ$: the sides of a 3-4-5 right triangle.` } } },
        { say: 'To sum up: a sinusoid is a rotating arrow, the phasor V m angle phi is that arrow frozen, sums are arrow sums, and the derivative is multiplication by j omega.', show: { type: 'board', title: 'Phasors', tex: String.raw`V_m\cos(\omega t + \varphi) \;\leftrightarrow\; V_m\angle\varphi, \qquad \frac{\mathrm d}{\mathrm d t} \leftrightarrow j\omega` } },
      ],
    },
  ],
  matlab: [],
  assignments: [],
  assignIntro: String.raw`<p>Assignments for the electrical engineering course will be added when the course material is delivered. Meanwhile, use the AI tutor's practice generator (it knows this course's scope) or the calculus ODE modules 15–17.</p>`,
};
