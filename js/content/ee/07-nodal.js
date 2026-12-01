// Electrical engineering course (EE.EES.300) — Lecture 3 (nodal analysis) and Exercise 3.1–3.3.

const NET3_SVG = String.raw`<svg viewBox="0 0 460 200" role="img" aria-label="Three-bus network: bus 1 to bus 2 through a 0.2 ohm resistor, bus 2 to bus 3 through a j0.25 ohm reactor, a minus j0.5 ohm capacitor from bus 2 to ground, current source I1 = 2 A into bus 1 and I3 = 1 A into bus 3.">
  <path class="sch" style="stroke-width:6" d="M90 34 V66 M230 34 V66 M370 34 V66"/>
  <path class="sch" d="M90 50 H130 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8 H270 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 H370"/>
  <path class="sch" d="M230 66 V112 M212 112 H248 M212 122 H248 M230 122 V166"/>
  <path class="sch" d="M90 66 V104 M90 136 V166 M370 66 V104 M370 136 V166"/>
  <circle class="sch" cx="90" cy="120" r="16"/><circle class="sch" cx="370" cy="120" r="16"/>
  <path class="sch" d="M90 131 V112 M370 131 V112"/>
  <polygon class="dot" points="85,114 90,105 95,114"/><polygon class="dot" points="365,114 370,105 375,114"/>
  <path class="sch" d="M76 166 H104 M81 172 H99 M86 178 H94 M216 166 H244 M221 172 H239 M226 178 H234 M356 166 H384 M361 172 H379 M366 178 H374"/>
  <text class="sch-t" x="86" y="26">1</text><text class="sch-t" x="226" y="26">2</text><text class="sch-t" x="366" y="26">3</text>
  <text class="sch-t" x="160" y="34" text-anchor="middle">0.2 Ω</text><text class="sch-t" x="300" y="34" text-anchor="middle">j0.25 Ω</text>
  <text class="sch-t" x="256" y="121">−j0.5 Ω</text>
  <text class="sch-t" x="68" y="124" text-anchor="end">I₁ = 2 A</text><text class="sch-t" x="392" y="124">I₃ = 1 A</text>
  <text class="sch-m" x="160" y="78" text-anchor="middle">y₁₂ = 5 S</text><text class="sch-m" x="300" y="78" text-anchor="middle">y₂₃ = −j4 S</text><text class="sch-m" x="256" y="140">y₂₀ = j2 S</text>
</svg>`;

// The lesson network with the KCL boundary of the hand route drawn round it (lecture only).
const NET3_BOUNDARY_SVG = NET3_SVG.replace('</svg>', '  <rect class="sb" style="fill:none;stroke-width:2;stroke-dasharray:7 5" x="66" y="10" width="330" height="86" rx="12"/>\n</svg>');

// A π-model line: series admittance between the buses, half the charging at each end (lecture only).
const PI_SVG = String.raw`<svg viewBox="0 0 360 170" role="img" aria-label="π-model line: series admittance y between bus 1 and bus 2, and a shunt jB/2 from each bus to ground.">
  <path class="sch" style="stroke-width:6" d="M60 30 V70 M300 30 V70"/>
  <path class="sch" d="M60 50 H150 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 H300"/>
  <path class="sch" d="M90 50 V96 M74 96 H106 M74 106 H106 M90 106 V136 M270 50 V96 M254 96 H286 M254 106 H286 M270 106 V136"/>
  <path class="sch" d="M76 136 H104 M81 142 H99 M86 148 H94 M256 136 H284 M261 142 H279 M266 148 H274"/>
  <circle class="dot" cx="90" cy="50" r="3.5"/><circle class="dot" cx="270" cy="50" r="3.5"/>
  <text class="sch-t" x="56" y="22">1</text><text class="sch-t" x="296" y="22">2</text>
  <text class="sch-t" x="180" y="34" text-anchor="middle">y = 1/z</text>
  <text class="sch-t" x="112" y="106">jB/2</text><text class="sch-t" x="248" y="106" text-anchor="end">jB/2</text>
</svg>`;

const TRI_SVG = String.raw`<svg viewBox="0 0 400 250" role="img" aria-label="Lecture example: 2 V source from node 1 to ground, 1 ohm from node 1 to node 2, 1 ohm from node 1 to node 3, 1 ohm from node 2 to node 3, 1 ohm from node 3 to ground, 1 A current source into node 2.">
  <path class="sch" d="M120 50 H176 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H280"/>
  <g transform="translate(160,100) rotate(51.34)"><path class="sch" d="M-64 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H64"/></g>
  <g transform="translate(240,100) rotate(-51.34)"><path class="sch" d="M-64 0 H-24 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H64"/></g>
  <path class="sch" d="M200 150 V170 l-7 4 l14 8 l-14 8 l14 8 l-14 8 l14 8 l-7 4 V228"/>
  <path class="sch" d="M120 50 H50 V104 M36 104 H64 M43 112 H57 M50 112 V228"/>
  <path class="sch" d="M280 50 H350 V94 M350 126 V228"/>
  <circle class="sch" cx="350" cy="110" r="16"/><path class="sch" d="M350 121 V102"/><polygon class="dot" points="345,104 350,95 355,104"/>
  <path class="sch" d="M36 228 H64 M41 234 H59 M46 240 H54 M186 228 H214 M191 234 H209 M196 240 H204 M336 228 H364 M341 234 H359 M346 240 H354"/>
  <circle class="dot" cx="120" cy="50" r="4"/><circle class="dot" cx="280" cy="50" r="4"/><circle class="dot" cx="200" cy="150" r="4"/>
  <text class="sch-t" x="120" y="38" text-anchor="middle">1</text><text class="sch-t" x="280" y="38" text-anchor="middle">2</text><text class="sch-t" x="186" y="168" text-anchor="end">3</text>
  <text class="sch-t" x="200" y="36" text-anchor="middle">1 Ω</text>
  <text class="sch-t" x="146" y="106" text-anchor="end">1 Ω</text><text class="sch-t" x="254" y="106">1 Ω</text>
  <text class="sch-t" x="214" y="200">1 Ω</text>
  <text class="sch-t" x="30" y="112" text-anchor="end">2 V</text><text class="sch-t" x="372" y="114">1 A</text>
</svg>`;

const DC3_SVG = String.raw`<svg viewBox="0 0 460 200" role="img" aria-label="Three nodes: battery V1 from node 1 to ground, resistor R12 from node 1 to node 2, resistor R20 from node 2 to ground, resistor R23 from node 2 to node 3, battery V3 from node 3 to ground.">
  <path class="sch" style="stroke-width:6" d="M90 34 V66 M230 34 V66 M370 34 V66"/>
  <path class="sch" d="M90 50 H136 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H276 l4 -7 l8 14 l8 -14 l8 14 l8 -14 l8 14 l4 -7 H370"/>
  <path class="sch" d="M230 66 V96 l-7 4 l14 8 l-14 8 l14 8 l-14 8 l14 8 l-7 4 V166"/>
  <path class="sch" d="M90 66 V110 M76 110 H104 M83 118 H97 M90 118 V166 M370 66 V110 M356 110 H384 M363 118 H377 M370 118 V166"/>
  <path class="sch" d="M76 166 H104 M81 172 H99 M86 178 H94 M216 166 H244 M221 172 H239 M226 178 H234 M356 166 H384 M361 172 H379 M366 178 H374"/>
  <text class="sch-t" x="86" y="26">1</text><text class="sch-t" x="226" y="26">2</text><text class="sch-t" x="366" y="26">3</text>
  <text class="sch-t" x="160" y="34" text-anchor="middle">R₁₂</text><text class="sch-t" x="300" y="34" text-anchor="middle">R₂₃</text>
  <text class="sch-t" x="248" y="124">R₂₀</text>
  <text class="sch-t" x="68" y="118" text-anchor="end">V₁</text><text class="sch-t" x="392" y="118">V₃</text>
  <text class="sch-m" x="104" y="104">+</text><text class="sch-m" x="384" y="104">+</text>
</svg>`;

const BUS2_SVG = String.raw`<svg viewBox="0 0 450 170" role="img" aria-label="Two-bus system: source bus 1 at 1 per unit, line reactance j0.2 per unit, load bus 2 with constant power load 0.4 plus j0.2 per unit.">
  <path class="sch" style="stroke-width:6" d="M140 34 V76 M320 34 V76"/>
  <path class="sch" d="M140 55 H200 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 a7.5 7.5 0 0 1 15 0 H320"/>
  <path class="sch" d="M140 76 V92 M140 128 V146 M320 76 V92 M320 128 V146"/>
  <circle class="sch" cx="140" cy="110" r="18"/><path class="sch" d="M130 110 q5 -9 10 0 t10 0"/>
  <rect class="sch" x="310" y="92" width="20" height="36"/>
  <path class="sch" d="M126 146 H154 M131 152 H149 M136 158 H144 M306 146 H334 M311 152 H329 M316 158 H324"/>
  <text class="sch-t" x="136" y="26">1</text><text class="sch-t" x="316" y="26">2</text>
  <text class="sch-t" x="230" y="38" text-anchor="middle">jX = j0.2 pu</text>
  <text class="sch-t" x="114" y="114" text-anchor="end">V₁ = 1∠0° pu</text>
  <text class="sch-t" x="340" y="106">P + jQ =</text><text class="sch-t" x="340" y="124">0.4 + j0.2 pu</text>
</svg>`;

export default {
  id: 'ee-nodal',
  number: 7,
  part: 'ee-grid',
  title: 'Nodal analysis and load flow',
  summary: 'Nodal analysis of power networks: the Y-bus by inspection (with π-line shunts, tap changers and the connectivity matrix), solving V = Y⁻¹I with branch flows S = VI*, partitioning for mixed voltage and current sources, and iterative load flow with constant-power loads.',
  intro: String.raw`<p>Lecture 3 up to the synchronous machine, and Exercise 3.1–3.3. Nodal analysis is how every power-system program sees the grid: one complex KCL equation per bus, collected into the nodal admittance matrix $\mathbf Y$ (the Y-bus).</p>
<p><b>Lessons:</b> building $\mathbf Y$ by inspection · solving with current sources and computing branch flows · voltage and current sources together (partitioning) · load flow with constant-power loads. MATLAB's <code>Y\I</code> does the heavy lifting; the derivations show what it computes.</p>`,
  lessons: [
    {
      id: 'ybus-rules',
      title: 'Building the Y-bus: KCL in matrix form',
      blocks: [
        { type: 'figure', svg: NET3_SVG, caption: String.raw`The lesson network. The current sources set the right-hand side $\mathbf I$; they do not enter $\mathbf Y$.` },
        { type: 'text', html: String.raw`<p>Each branch $k$ between nodes $l$ and $m$ obeys Ohm's law in admittance form, $I_k = y_k\,(V_l - V_m)$, with $y_k = 1/z_k$: invert the <b>whole</b> complex impedance, not $R$ and $X$ separately. KCL at node $i$: the current <b>injected</b> by sources, $I_i$ (generation positive, consumption negative), equals the sum of the branch currents leaving the node. Writing that for every node gives $\mathbf I = \mathbf Y\,\mathbf V$.</p>` },
        { type: 'refresher', title: 'Inverting a complex impedance, y = 1/z', html: String.raw`<p>Multiply top and bottom by the conjugate of the denominator; the denominator becomes the real number $a^2 + b^2$:</p>$$\frac{1}{a + jb} = \frac{a - jb}{(a + jb)(a - jb)} = \frac{a - jb}{a^2 + b^2}.$$<p>Pure reactances are quicker: $\frac{1}{j} = -j$ (because $j\cdot(-j) = 1$), so $\frac{1}{jX} = -\frac{j}{X}$ and $\frac{1}{-jX} = \frac{j}{X}$. An inductor gives a negative imaginary admittance, a capacitor a positive one.</p>`,
          steps: [
            { do: String.raw`$\dfrac{1}{3 + j4} = \dfrac{3 - j4}{3^2 + 4^2}$`, why: String.raw`Multiply top and bottom by the conjugate $3 - j4$.` },
            { do: String.raw`$= \dfrac{3 - j4}{25} = 0.12 - j0.16$ S`, why: String.raw`Divide both parts by 25.` },
            { do: String.raw`$\dfrac{1}{j0.25} = -\dfrac{j}{0.25} = -j4$ S`, why: String.raw`Inductor: $\frac1j = -j$.` },
            { do: String.raw`$\dfrac{1}{-j0.5} = \dfrac{j}{0.5} = j2$ S`, why: String.raw`Capacitor: positive susceptance.` },
          ] },
        { type: 'derive', symbolic: true, title: 'KCL at bus 2 gives row 2 of the Y-bus', colors: { i: 8, ya: 1, yg: 3, yb: 2, p: 4, q: 5, r: 6 }, steps: [
          { kind: 'start', label: 'KCL at bus 2: injected = leaving', from: String.raw`\text{injected at 2} = \text{sum of currents leaving 2}`, to: String.raw`\T{i-1}{I_2} = \T{ya-1}{I_{21}} + \T{yg-1}{I_{20}} + \T{yb-1}{I_{23}}`,
            why: String.raw`Three branches touch bus 2: to bus 1, to ground (the capacitor) and to bus 3. What the source injects must leave through them.` },
          { kind: 'sub', label: String.raw`Ohm for each branch: $I = y\,\Delta V$`, to: String.raw`\T{i-1}{I_2} = \T{ya-1}{y_{12}(V_2 - V_1)} + \T{yg-1}{y_{20}V_2} + \T{yb-1}{y_{23}(V_2 - V_3)}`,
            why: String.raw`Each branch current is its admittance times (voltage at this end minus voltage at the far end). The shunt ends at ground, where $V = 0$.` },
          { kind: 'expand', label: 'Multiply each admittance into its bracket',
            from: String.raw`\T{i-1}{I_2} = \T{ya-1}{y_{12}}(\T{q-1}{V_2} - \T{p-1}{V_1}) + \T{yg-1}{y_{20}}\T{q-2}{V_2} + \T{yb-1}{y_{23}}(\T{q-3}{V_2} - \T{r-1}{V_3})`,
            to: String.raw`\T{i-1}{I_2} = \T{ya-1}{y_{12}}\T{q-1}{V_2} - \T{ya-2}{y_{12}}\T{p-1}{V_1} + \T{yg-1}{y_{20}}\T{q-2}{V_2} + \T{yb-1}{y_{23}}\T{q-3}{V_2} - \T{yb-2}{y_{23}}\T{r-1}{V_3}`,
            map: { 'ya-1': ['ya-1', 'ya-2'], 'yb-1': ['yb-1', 'yb-2'] }, arrows: { 'ya-1': '× each term', 'yb-1': '× each term' },
            why: String.raw`Distributive law: $y_{12}$ multiplies both $V_2$ and $-V_1$; $y_{23}$ multiplies both $V_2$ and $-V_3$.` },
          { kind: 'factor', label: String.raw`Collect the three $V_2$ terms`,
            to: String.raw`\T{i-1}{I_2} = -\T{ya-2}{y_{12}}\T{p-1}{V_1} + (\T{ya-1}{y_{12}} + \T{yg-1}{y_{20}} + \T{yb-1}{y_{23}})\T{q-1}{V_2} - \T{yb-2}{y_{23}}\T{r-1}{V_3}`,
            map: { 'q-2': 'q-1', 'q-3': 'q-1' }, arrows: { 'q-2': 'common factor V₂', 'q-3': '' },
            why: String.raw`Three terms contain $V_2$; taking it out leaves the sum of their admittances in a bracket (distributive law backwards). The terms are also reordered $V_1, V_2, V_3$.` },
          { kind: 'result', label: 'Read off the coefficients',
            from: String.raw`I_2 = -\T{ya-2}{y_{12}}\,V_1 + (\T{ya-1}{y_{12}} + \T{yg-1}{y_{20}} + \T{yb-1}{y_{23}})\,V_2 - \T{yb-2}{y_{23}}\,V_3`,
            to: String.raw`Y_{21} = -\T{ya-2}{y_{12}},\quad Y_{22} = \T{ya-1}{y_{12}} + \T{yg-1}{y_{20}} + \T{yb-1}{y_{23}},\quad Y_{23} = -\T{yb-2}{y_{23}}`,
            why: String.raw`Row 2 of $\mathbf I = \mathbf Y\mathbf V$ reads $I_2 = Y_{21}V_1 + Y_{22}V_2 + Y_{23}V_3$. Diagonal: the sum of everything at bus 2. Off-diagonal: minus the branch admittance.` },
        ] },
        { type: 'derive', title: 'With numbers: row 2 of the lesson network', given: String.raw`\T{ya-0}{y_{12}} = \frac{1}{0.2} = 5\text{ S},\quad \T{yg-0}{y_{20}} = \frac{1}{-j0.5} = j2\text{ S},\quad \T{yb-0}{y_{23}} = \frac{1}{j0.25} = -j4\text{ S}`, colors: { ya: 1, yg: 3, yb: 2 }, steps: [
          { kind: 'sub', label: String.raw`Admittances into $Y_{22}$`, from: String.raw`Y_{22} = \T{ya-x}{y_{12}} + \T{yg-x}{y_{20}} + \T{yb-x}{y_{23}}\qquad y_{12} = \T{ya-1}{5},\ y_{20} = \T{yg-1}{j2},\ y_{23} = \T{yb-1}{-j4}`,
            to: String.raw`Y_{22} = \T{ya-1}{5} + \T{yg-1}{j2} + (\T{yb-1}{-j4})`, arrows: { 'ya-1': 'y₁₂ = 5', 'yg-1': 'y₂₀ = j2', 'yb-1': 'y₂₃ = −j4' },
            why: String.raw`Each number keeps the colour of the admittance it replaces.` },
          { kind: 'calc', label: String.raw`$j2 - j4 = -j2$`, to: String.raw`Y_{22} = 5 - j2\text{ S}`, why: String.raw`Real parts and imaginary parts add separately.` },
          { kind: 'sub', label: 'Off-diagonals: minus the branch admittance', from: String.raw`Y_{21} = -\T{ya-x}{y_{12}},\quad Y_{23} = -\T{yb-x}{y_{23}}\qquad y_{12} = \T{ya-1}{5},\ y_{23} = \T{yb-1}{-j4}`,
            to: String.raw`Y_{21} = -\T{ya-1}{5}\text{ S},\quad Y_{23} = -(\T{yb-1}{-j4}) = j4\text{ S}`, arrows: { 'ya-1': '', 'yb-1': '' },
            why: String.raw`Minus times minus is plus: the reactor's $-j4$ becomes $+j4$ off the diagonal.` },
          { kind: 'check', label: 'Row sum = shunt admittance at bus 2', from: String.raw`Y_{21} + Y_{22} + Y_{23} = y_{20}`, to: String.raw`-5 + (5 - j2) + j4 = j2 = y_{20}\ \checkmark`,
            why: String.raw`If all three voltages were equal, no current would flow in the series branches; only the shunt would carry current. So the row must add up to the shunt admittance at that bus.` },
        ] },
        { type: 'callout', kind: 'key', title: 'Y-bus by inspection (the empirical rules)', html: String.raw`<ol><li><b>Diagonal</b> $Y_{ii}$: the sum of the admittances of all branches ending at node $i$, shunts to ground included (self or driving-point admittance).</li><li><b>Off-diagonal</b> $Y_{ij}$: minus the admittance of the branch between $i$ and $j$ (mutual or transfer admittance).</li><li>No branch between $i$ and $j$: $Y_{ij} = 0$.</li></ol><p>For the lesson network:</p>$$\mathbf Y = \begin{bmatrix} 5 & -5 & 0 \\ -5 & 5 - j2 & j4 \\ 0 & j4 & -j4 \end{bmatrix}\ \text{S}$$<p>Without tap changers $\mathbf Y$ is symmetric, and in a real grid it is mostly zeros (sparse).</p>` },
        { type: 'callout', kind: 'def', title: 'π-model line', html: String.raw`<p>A line with series admittance $y = 1/z$ and total charging susceptance $B$ is modelled as $y$ between its two buses plus $jB/2$ from each end to ground. The halves are shunts: they add to the two <b>diagonal</b> entries only.</p>` },
        { type: 'derive', title: String.raw`π-model line in the Y-bus: $z = j0.125$ pu, $jB/2 = j0.04$ pu`, colors: { ya: 1, h: 7 }, steps: [
          { kind: 'start', label: 'Rule 1 at bus 1: series admittance + shunt half', from: String.raw`Y_{11} = \text{everything that ends at bus 1}`, to: String.raw`Y_{11} = \T{ya-1}{y_{12}} + \T{h-1}{j\frac{B}{2}}`,
            why: String.raw`The half of the charging capacitance at the bus-1 end is a branch from bus 1 to ground, so rule 1 counts it.` },
          { kind: 'sub', label: 'Put in the values', from: String.raw`Y_{11} = \T{ya-x}{y_{12}} + \T{h-x}{j\frac{B}{2}}\qquad y_{12} = \frac{1}{j0.125} = \T{ya-1}{-j8},\ j\frac{B}{2} = \T{h-1}{j0.04}`,
            to: String.raw`Y_{11} = \T{ya-1}{-j8} + \T{h-1}{j0.04}`, arrows: { 'ya-1': '', 'h-1': '' },
            why: String.raw`$\frac{1}{j0.125} = -\frac{j}{0.125} = -j8$ pu.` },
          { kind: 'calc', label: String.raw`$-j8 + j0.04$`, to: String.raw`Y_{11} = -j7.96\text{ pu}`, why: String.raw`The small capacitive shunt slightly reduces the inductive diagonal.` },
          { kind: 'result', label: 'Rule 2: the shunt never appears off the diagonal', from: String.raw`Y_{12} = -\T{ya-1}{y_{12}}`, to: String.raw`Y_{12} = -(\T{ya-1}{-j8}) = j8\text{ pu}`,
            why: String.raw`The shunt halves connect a bus to ground, not to the other bus, so $Y_{12}$ only sees the series admittance.` },
        ] },
        { type: 'callout', kind: 'note', title: 'Connectivity matrix: how programs build Y', html: String.raw`<p>List the unconnected (primitive) elements with their admittances on the diagonal of $\mathbf Y_{\text{prim}}$. The connectivity matrix $\mathbf C$ has one row per node and one column per element: $+1$ if the element is oriented away from the node, $-1$ if towards it, $0$ if it does not touch the node. KCL is $\mathbf I = \mathbf C\,\mathbf I_{\text{prim}}$, the element voltages are $\mathbf V_{\text{prim}} = \mathbf C^{T}\mathbf V$, and so</p>$$\mathbf Y = \mathbf C\,\mathbf Y_{\text{prim}}\,\mathbf C^{T}.$$<p>It reproduces the empirical rules exactly and is easy to automate.</p>` },
        { type: 'code', caption: 'Y = C·Yprim·Cᵀ for the lesson network', code: `% elements: 1 = branch 1-2, 2 = shunt at bus 2, 3 = branch 2-3
y = [5, 2j, -4j];          % element admittances (S)
Yprim = eye(3).*y;         % admittances on the diagonal
C = [ 1  0  0;             % node 1: element 1 leaves it
     -1  1  1;             % node 2: element 1 enters, 2 and 3 leave
      0  0 -1];            % node 3: element 3 enters
Y = C*Yprim*C'` },
        { type: 'callout', kind: 'note', title: 'Tap-changing transformer (OLTC)', html: String.raw`<p>An on-load tap changer is modelled as the per-unit short-circuit admittance $Y_{sc}$ in series with an ideal transformer $T:1$ at the secondary bus $s$. Its own nodal equations are</p>$$\begin{bmatrix} I_p \\ I_s \end{bmatrix} = \begin{bmatrix} Y_{sc} & -T\,Y_{sc} \\ -T\,Y_{sc} & T^2\,Y_{sc} \end{bmatrix}\begin{bmatrix} V_p \\ V_s \end{bmatrix}.$$<p>With $T = 1$ it is an ordinary branch. Adding a tap to an existing branch $y$ changes only its submatrix: $Y_{ps} \to Y_{ps} + y - Ty$, $Y_{ss} \to Y_{ss} - y + T^2 y$, $Y_{pp}$ stays. In the lecture example ($y_{ab} = 2G$, tap at $b$): $Y_{ab} = -2TG$, $Y_{bb} = 3G + 2T^2G$.</p>` },
        { type: 'guided', title: 'Your turn: Y-bus of a grid with π-model lines', problem: String.raw`Three buses in a row (per unit). Line 1–2: $z = j0.1$, $jB/2 = j0.05$ at each end. Line 2–3: $z = j0.25$, $jB/2 = j0.02$ at each end. No branch between buses 1 and 3. Build the entries one at a time.`, steps: [
          { prompt: String.raw`Series admittance of line 2–3: $y_{23} = 1/(j0.25)$. Its imaginary part?`, ask: { kind: 'numeric', answer: '-4', label: 'Im y₂₃ =' }, hint: String.raw`$\frac1j = -j$, so $\frac{1}{j0.25} = -\frac{j}{0.25}$.`, reveal: String.raw`$y_{23} = -j4$ pu. Likewise $y_{12} = \frac{1}{j0.1} = -j10$ pu.` },
          { prompt: String.raw`$Y_{11}$: everything that ends at bus 1. Imaginary part?`, ask: { kind: 'numeric', answer: '-9.95', label: 'Im Y₁₁ =' }, hint: String.raw`Line 1–2's series admittance plus its shunt half at bus 1: $-j10 + j0.05$.`, reveal: String.raw`$Y_{11} = -j10 + j0.05 = -j9.95$ pu.` },
          { prompt: String.raw`$Y_{22}$: bus 2 is the end of both lines. Imaginary part?`, ask: { kind: 'numeric', answer: '-13.93', label: 'Im Y₂₂ =' }, hint: String.raw`Two series admittances and two shunt halves: $-j10 - j4 + j0.05 + j0.02$.`, reveal: String.raw`$Y_{22} = -j13.93$ pu.` },
          { prompt: String.raw`$Y_{23}$. Imaginary part?`, ask: { kind: 'numeric', answer: '4', label: 'Im Y₂₃ =' }, hint: String.raw`Rule 2: minus the series admittance of line 2–3. The shunts never appear off the diagonal.`, reveal: String.raw`$Y_{23} = -(-j4) = j4$ pu.` },
          { prompt: String.raw`$Y_{13}$?`, ask: { kind: 'numeric', answer: '0', label: 'Y₁₃ =' }, hint: 'Rule 3: is there a branch between buses 1 and 3?', reveal: String.raw`No branch, so $Y_{13} = 0$.` },
          { prompt: String.raw`$Y_{33}$ follows the same way:`, show: String.raw`$Y_{33} = -j4 + j0.02 = -j3.98$ pu`, why: 'Line 2–3 is the only line at bus 3: its series admittance plus its shunt half.' },
        ], finale: String.raw`$$\mathbf Y = \begin{bmatrix} -j9.95 & j10 & 0 \\ j10 & -j13.93 & j4 \\ 0 & j4 & -j3.98 \end{bmatrix}\ \text{pu}$$ Shunt halves only touch the diagonal; buses without a line between them get a zero.` },
        { type: 'quiz', question: String.raw`A branch between buses 1 and 2 has $y_{12} = 2 - j6$ S. What does it put into $Y_{12}$?`, choices: [String.raw`$2 - j6$ S`, String.raw`$-2 + j6$ S`, String.raw`$\dfrac{1}{2 - j6}$ S`, String.raw`$0$`], answer: 1,
          explain: String.raw`Off-diagonal entries are minus the branch admittance: $Y_{12} = -(2 - j6) = -2 + j6$ S. The same $+2 - j6$ is added to both $Y_{11}$ and $Y_{22}$.` },
        { type: 'quiz', question: String.raw`In the lecture example a tap changer $T:1$ is added to branch a–b ($y_{ab} = 2G$) at bus b. With $G = 1$ S and $T = 1.1$, what is the new $Y_{bb}$? (Old $Y_{bb} = 5G$.)`, choices: ['5 S', '5.2 S', '5.42 S', '4.42 S'], answer: 2,
          explain: String.raw`$Y_{bb} = 5G - 2G + T^2\cdot 2G = 3 + 1.21\cdot 2 = 5.42$ S: remove the old branch admittance, add $T^2$ times it.` },
      ],
      lecture: [
        { say: 'Every load flow program and every fault calculation starts from one matrix: the nodal admittance matrix Y, called the Y bus. In this lesson you learn to write it down by eye, and you see why the rules work.',
          show: { type: 'board', title: 'Today: the Y-bus', tex: String.raw`\mathbf I = \mathbf Y\,\mathbf V, \qquad \mathbf Y = \begin{bmatrix} 5 & -5 & 0 \\ -5 & 5 - j2 & j4 \\ 0 & j4 & -j4 \end{bmatrix}\ \text{S}` } },
        { say: 'Here is our network. A 0.2 ohm resistor from bus 1 to bus 2, a reactor of j 0.25 ohms from bus 2 to bus 3, and a capacitor of minus j 0.5 ohms from bus 2 to ground. Current sources, I 1 and I 3, feed buses 1 and 3.', clear: true, show: 0 },
        { say: 'Each branch obeys Ohm’s law written with admittance: the current I k from node l to node m is equal to the admittance y k, times the voltage difference, V l minus V m.', show: { type: 'board', title: 'Ohm, admittance form', tex: String.raw`I_k = y_k\,(V_l - V_m), \qquad y_k = \frac{1}{z_k}` } },
        { say: 'Careful: invert the whole complex impedance, a plus j b. Multiply top and bottom by the conjugate, and the bottom becomes a squared plus b squared. And 1 over j is minus j.', show: { type: 'board', tex: String.raw`\frac{1}{a + jb} = \frac{a - jb}{a^2 + b^2}, \qquad \frac{1}{j} = -j` } },
        { say: 'So the resistor gives the admittance y 1 2, 1 over 0.2, which is 5 siemens. The reactor gives the admittance y 2 3, 1 over j 0.25, which is minus j 4 siemens. The capacitor gives the shunt admittance y 2 0, plus j 2 siemens.', show: { type: 'board', tex: String.raw`y_{12} = 5\text{ S},\quad y_{23} = -j4\text{ S},\quad y_{20} = j2\text{ S}` } },
        { say: 'Now Kirchhoff’s current law at bus 2. Whatever a source injects into bus 2, the current I 2, must leave it through the three branches, as the branch currents I 2 1, I 2 0 and I 2 3.', clear: true, show: 3, step: 0 },
        { say: 'Write each branch current with Ohm’s law: its admittance, times the voltage V 2 here minus the voltage V 1 or V 3 at the far end. The shunt admittance y 2 0 goes to ground, where the voltage is zero.', step: 1 },
        { say: 'Multiply each admittance into its bracket.', step: 2, moves: { 'ya-1': 'The admittance y 1 2 between buses 1 and 2 multiplies both terms in its bracket: plus that admittance times the voltage V 2, and minus it times the voltage V 1.', 'yb-1': 'The admittance y 2 3 between buses 2 and 3 does the same: plus it times the voltage V 2, and minus it times the voltage V 3.' } },
        { say: 'Three terms contain the voltage V 2. Take the voltage V 2 out as a common factor.', step: 3, moves: { 'q-2': 'The voltage V 2 from the shunt term joins the bracket in front of the first V 2.', 'q-3': 'And so does the voltage V 2 from the branch to bus 3.' } },
        { say: 'Now read off the factor in front of each voltage, V 1, V 2 and V 3. Those are the entries of row 2 of the Y bus: Y 2 1, Y 2 2 and Y 2 3.', step: 4 },
        { say: 'Look at the pattern. On the diagonal, the entry Y 2 2 holds all the admittances that touch bus 2. Off the diagonal, the entries Y 2 1 and Y 2 3 hold minus the branch admittance to that neighbour.', mark: ['Y22', 'Y21'] },
        { say: 'Now with numbers. Put the three admittances into Y 2 2, the diagonal entry for bus 2.', clear: true, show: 4, step: 0, moves: { 'ya-1': 'The admittance y 1 2 between buses 1 and 2 becomes 5.', 'yg-1': 'The shunt admittance y 2 0 at bus 2 becomes j 2.', 'yb-1': 'The admittance y 2 3 between buses 2 and 3 becomes minus j 4.' } },
        { say: 'Real parts and imaginary parts add separately: j 2 minus j 4 is minus j 2. So the diagonal entry Y 2 2 for bus 2 is 5 minus j 2 siemens.', step: 1 },
        { say: 'The off-diagonal entries, Y 2 1 and Y 2 3, are minus the branch admittances y 1 2 and y 2 3.', step: 2, moves: { 'ya-1': 'The 5 lands in the entry Y 2 1, in row 2, column 1, with a minus sign.', 'yb-1': 'Minus j 4 lands in the entry Y 2 3, in row 2, column 3, and the minus in front turns it into plus j 4.' } },
        { say: 'A quick check: add up the row. If all voltages were equal, only the shunt would carry current, so the row must add up to the shunt admittance y 2 0, j 2. It does.', step: 3 },
        { say: 'Nobody writes Kirchhoff’s law every time. Three rules do the same job.', clear: true, show: { type: 'board', title: 'Y-bus by inspection', html: 'diagonal · off-diagonal · no branch' } },
        { say: 'Rule one: a diagonal entry Y i i is the sum of all admittances ending at node i, shunts included.', write: String.raw`Y_{ii} = \sum y_{\text{at } i}\quad (\text{shunts included})` },
        { say: 'Rule two: an off-diagonal entry Y i j is minus the admittance y i j between the two nodes.', write: String.raw`Y_{ij} = -y_{ij}` },
        { say: 'Rule three: no branch, and the entry Y i j is zero.', write: String.raw`\text{no branch:}\quad Y_{ij} = 0` },
        { say: 'For our network the rules give the whole matrix Y at once. Row 2 is the one Kirchhoff gave us: minus 5, 5 minus j 2, and j 4.', write: String.raw`\mathbf Y = \begin{bmatrix} 5 & -5 & 0 \\ -5 & 5 - j2 & j4 \\ 0 & j4 & -j4 \end{bmatrix}\ \text{S}` },
        { say: 'Long overhead lines also carry charging capacitance. The pi model splits it into two halves: half the charging susceptance B, j B over 2, at each end of the line.', clear: true,
          show: { type: 'figure', svg: PI_SVG, caption: String.raw`π-model line: the series admittance $y = 1/z$ between the buses, and half the charging susceptance, $jB/2$, from each end to ground.` } },
        { say: 'Take a line with series impedance z of j 0.125 per unit, and a half shunt j B over 2 of j 0.04 at each end. Rule one at bus 1 collects both into the diagonal entry Y 1 1.', show: 7, step: 0 },
        { say: 'Put in the values: the series admittance y 1 2 is 1 over j 0.125, which is minus j 8.', step: 1, moves: { 'ya-1': 'The series admittance y 1 2 becomes minus j 8.', 'h-1': 'The shunt half, j B over 2, becomes j 0.04.' } },
        { say: 'Add them: the diagonal entry Y 1 1 for bus 1 is minus j 7.96 per unit.', step: 2 },
        { say: 'Off the diagonal, the entry Y 1 2 sees only the series admittance y 1 2, with a minus sign: plus j 8. The shunts never leave the diagonal.', step: 3 },
        { say: 'Software builds the Y bus another way: a list of unconnected elements, and a connectivity matrix C. Then the Y bus Y is equal to C, times the primitive admittance matrix Y prim, times C transposed.', clear: true, show: { type: 'board', title: 'Connectivity matrix', tex: String.raw`\mathbf Y = \mathbf C\,\mathbf Y_{\text{prim}}\,\mathbf C^{T}` } },
        { say: 'Run it for our network. You get exactly the matrix the rules gave us.', show: 9 },
        { say: 'Last piece: a tap changing transformer. With tap ratio T, its own matrix holds the short circuit admittance Y s c, minus T times that admittance, and T squared times it.', clear: true,
          show: { type: 'board', title: 'Tap changer T : 1', tex: String.raw`\begin{bmatrix} I_p \\ I_s \end{bmatrix} = \begin{bmatrix} Y_{sc} & -T\,Y_{sc} \\ -T\,Y_{sc} & T^2\,Y_{sc} \end{bmatrix}\begin{bmatrix} V_p \\ V_s \end{bmatrix}` } },
        { say: 'With the tap ratio T equal to 1 it is an ordinary branch. Otherwise only the entries of its two buses change; the rest of the matrix stays as it was.', write: String.raw`T = 1:\quad \begin{bmatrix} Y_{sc} & -Y_{sc} \\ -Y_{sc} & Y_{sc} \end{bmatrix}` },
        { say: 'Your turn. A three bus grid with pi model lines. Build the entries one at a time.', clear: true, show: 11 },
        { say: 'Well done. The shunt halves only ever touch the diagonal, and buses with no line between them get a zero.' },
        { say: 'A quick check on signs.', show: 12 },
        { say: 'Right: the off-diagonal entry Y 1 2 is always minus the branch admittance y 1 2, so 2 minus j 6 becomes minus 2 plus j 6.', write: String.raw`Y_{12} = -(2 - j6) = -2 + j6\text{ S}` },
        { say: 'And one on the tap changer.', show: 13 },
        { say: 'Yes: remove the old branch admittance y a b, 2 G, from the diagonal entry Y b b for bus b, then add the tap ratio T squared times 2 G. That is 3 plus 2.42, which is 5.42 siemens.', write: String.raw`Y_{bb} = 5G - 2G + T^2\cdot 2G = 3 + 2.42 = 5.42\text{ S}` },
        { say: 'To sum up: on the diagonal, Y i i is the sum of everything at node i. Off the diagonal, Y i j is minus the branch admittance y i j between them. No branch, zero.', clear: true, show: { type: 'board', title: 'Y-bus by inspection', tex: String.raw`Y_{ii} = \sum y_{\text{at } i}, \qquad Y_{ij} = -y_{ij}, \qquad Y_{ij} = 0 \text{ if no branch}` } },
      ],
    },
    {
      id: 'current-sources',
      title: 'Solving with current sources: V = Y⁻¹I and branch flows',
      blocks: [
        { type: 'figure', svg: NET3_SVG, caption: String.raw`The lesson network with its two current sources: $I_1 = 2$ A into bus 1, $I_3 = 1$ A into bus 3, nothing at bus 2.` },
        { type: 'text', html: String.raw`<p>With the Y-bus known and the source currents given, the nodal equations $\mathbf I = \mathbf Y\mathbf V$ are a linear system for the node voltages:</p>$$\mathbf V = \mathbf Y^{-1}\mathbf I = \mathbf Z\,\mathbf I.$$<p>In MATLAB this is one line, <code>V = Y\I</code>. Then every branch current follows from Ohm's law, and every branch power from $S = V I^*$.</p>` },
        { type: 'callout', kind: 'def', title: 'Nodal impedance matrix (Z-bus)', html: String.raw`<p>$\mathbf Z = \mathbf Y^{-1}$. Read $V_i = \sum_k Z_{ik} I_k$ column by column: inject $1$ A at bus $k$ only (all other injections zero) and $Z_{ik}$ is the voltage that appears at bus $i$.</p><ul><li>$Z_{ii}$: <b>driving-point</b> (self) impedance, the voltage at bus $i$ per ampere injected at $i$. It is used for fault currents later.</li><li>$Z_{ik}$: <b>transfer</b> impedance, the voltage at bus $i$ per ampere injected at bus $k$.</li></ul><p>$\mathbf Y$ is sparse (zeros where there is no branch), but $\mathbf Z$ is usually full: a current injected anywhere changes the voltage everywhere.</p>` },
        { type: 'code', caption: 'Solve the lesson network', code: `Y = [ 5   -5     0;
     -5   5-2j  4j;
      0   4j   -4j];        % Y-bus from lesson 1 (S)
I = [2; 0; 1];              % injected currents (A)
V = Y\\I                     % node voltages (V)
Z = inv(Y)                  % nodal impedance matrix (ohm)` },
        { type: 'text', html: String.raw`<p>For a network like this one, with a <b>single</b> branch to ground, there is a short hand route. Draw a boundary around the whole network: current enters only through the sources and leaves only through the shunt $y_{20}$. (That is the same as adding the three rows of $\mathbf Y\mathbf V = \mathbf I$: in every column the series admittances cancel.) Then each series branch gives the next voltage. With several shunts, use $\mathbf V = \mathbf Y^{-1}\mathbf I$.</p>` },
        { type: 'derive', symbolic: true, title: String.raw`Hand route: $V_2$ from the total injection, then $V_1$`, colors: { i: 8, yg: 3, ya: 1, p: 4, q: 5 }, steps: [
          { kind: 'start', label: 'KCL around the whole network', from: String.raw`\text{in through the sources} = \text{out through the shunt}`, to: String.raw`\T{i-1}{I_1 + I_2 + I_3} = I_{20}`,
            why: String.raw`Inside the boundary the series branches only move current from bus to bus. The only way out to ground is the capacitor $y_{20}$.` },
          { kind: 'sub', label: String.raw`Ohm for the shunt: $I_{20} = y_{20}(V_2 - 0)$`, from: String.raw`\T{i-1}{I_1 + I_2 + I_3} = \T{yg-2}{I_{20}}\qquad I_{20} = \T{yg-1}{y_{20}}\,\T{q-1}{V_2}`,
            to: String.raw`\T{i-1}{I_1 + I_2 + I_3} = \T{yg-1}{y_{20}}\,\T{q-1}{V_2}`, arrows: { 'yg-1': 'Ohm: I₂₀ = y₂₀V₂' },
            why: String.raw`The shunt sits between bus 2 and ground, where the voltage is 0.` },
          { kind: 'both', label: String.raw`Both sides $\div y_{20}$`, to: String.raw`\frac{\T{i-1}{I_1 + I_2 + I_3}}{\T{yg-1}{y_{20}}} = \T{q-1}{V_2}`, arrows: { 'yg-1': '÷ y₂₀ on both sides' },
            why: String.raw`Dividing both sides by $y_{20}$ leaves $V_2$ alone on the right.` },
          { kind: 'result', label: 'Read it from right to left', to: String.raw`\T{q-1}{V_2} = \frac{\T{i-1}{I_1 + I_2 + I_3}}{\T{yg-1}{y_{20}}}`, arrows: { 'q-1': 'swap sides' },
            why: String.raw`$a = b$ is the same statement as $b = a$.` },
          { kind: 'factor', label: String.raw`Row 1 of $\mathbf Y\mathbf V = \mathbf I$: take out $y_{12}$`, from: String.raw`\T{ya-1}{y_{12}}\,\T{p-1}{V_1} - \T{ya-2}{y_{12}}\,\T{q-1}{V_2} = \T{i-2}{I_1}`,
            to: String.raw`\T{ya-1}{y_{12}}\,(\T{p-1}{V_1} - \T{q-1}{V_2}) = \T{i-2}{I_1}`, map: { 'ya-2': 'ya-1' }, arrows: { 'ya-2': 'common factor' },
            why: String.raw`Row 1 is $Y_{11}V_1 + Y_{12}V_2 = I_1$ with $Y_{11} = y_{12}$, $Y_{12} = -y_{12}$ (bus 1 has only one branch). Both terms contain $y_{12}$.` },
          { kind: 'both', label: String.raw`Both sides $\div y_{12}$`, to: String.raw`\T{p-1}{V_1} - \T{q-1}{V_2} = \frac{\T{i-2}{I_1}}{\T{ya-1}{y_{12}}}`, arrows: { 'ya-1': '÷ y₁₂ on both sides' },
            why: String.raw`Dividing both sides by $y_{12}$ leaves the voltage difference across the branch.` },
          { kind: 'result', label: String.raw`Both sides $+V_2$`, to: String.raw`\T{p-1}{V_1} = \T{q-1}{V_2} + \frac{\T{i-2}{I_1}}{\T{ya-1}{y_{12}}}`, arrows: { 'q-1': '+V₂ on both sides' },
            why: String.raw`Adding $V_2$ to both sides cancels the $-V_2$ on the left. Row 3, $y_{23}(V_3 - V_2) = I_3$, gives $V_3 = V_2 + I_3/y_{23}$ the same way.` },
        ] },
        { type: 'derive', title: 'With numbers: the lesson network', given: String.raw`I_1 = 2\text{ A},\ I_2 = 0,\ I_3 = 1\text{ A},\quad \T{ya-0}{y_{12}} = 5\text{ S},\ \T{yg-0}{y_{20}} = j2\text{ S},\ \T{yb-0}{y_{23}} = -j4\text{ S}`, colors: { i: 8, yg: 3, ya: 1, yb: 2, p: 4, q: 5, r: 6 }, steps: [
          { kind: 'sub', label: 'Total injection and shunt admittance', from: String.raw`V_2 = \frac{\T{i-x}{I_1 + I_2 + I_3}}{\T{yg-x}{y_{20}}}\qquad I_1 + I_2 + I_3 = \T{i-1}{2 + 0 + 1},\ y_{20} = \T{yg-1}{j2}`,
            to: String.raw`V_2 = \frac{\T{i-1}{2 + 0 + 1}}{\T{yg-1}{j2}}`, arrows: { 'i-1': '3 A in total', 'yg-1': 'y₂₀ = j2' },
            why: String.raw`Each number keeps the colour of the symbol it replaces.` },
          { kind: 'calc', label: String.raw`$2 + 0 + 1 = 3$`, to: String.raw`V_2 = \frac{3}{j2}`, why: 'All 3 A injected must return to ground through the capacitor.' },
          { kind: 'calc', label: String.raw`$\frac{1}{j} = -j$`, to: String.raw`\T{q-1}{V_2} = -j1.5\text{ V}`, why: String.raw`$\frac{3}{j2} = \frac32\cdot\frac1j = 1.5\cdot(-j)$.` },
          { kind: 'sub', label: String.raw`Row 1: $V_1 = V_2 + I_1/y_{12}$`, from: String.raw`V_1 = \T{q-x}{V_2} + \frac{I_1}{\T{ya-x}{y_{12}}}\qquad V_2 = \T{q-1}{-j1.5},\ y_{12} = \T{ya-1}{5}`,
            to: String.raw`V_1 = \T{q-1}{-j1.5} + \frac{2}{\T{ya-1}{5}}`, arrows: { 'q-1': 'V₂', 'ya-1': 'y₁₂ = 5' }, why: String.raw`$I_1 = 2$ A.` },
          { kind: 'calc', label: String.raw`$2 \div 5 = 0.4$`, to: String.raw`\T{p-1}{V_1} = 0.4 - j1.5\text{ V}`, why: 'Real part from the resistor drop, imaginary part from bus 2.' },
          { kind: 'sub', label: String.raw`Row 3: $V_3 = V_2 + I_3/y_{23}$`, from: String.raw`V_3 = \T{q-x}{V_2} + \frac{I_3}{\T{yb-x}{y_{23}}}\qquad V_2 = \T{q-1}{-j1.5},\ y_{23} = \T{yb-1}{-j4}`,
            to: String.raw`V_3 = \T{q-1}{-j1.5} + \frac{1}{\T{yb-1}{-j4}}`, arrows: { 'q-1': 'V₂', 'yb-1': 'y₂₃ = −j4' }, why: String.raw`$I_3 = 1$ A.` },
          { kind: 'calc', label: String.raw`$\frac{1}{-j4} = \frac{j}{4} = j0.25$`, to: String.raw`V_3 = -j1.5 + j0.25`, why: String.raw`$\frac{1}{-j} = j$, because $(-j)\cdot j = 1$.` },
          { kind: 'calc', label: String.raw`$-j1.5 + j0.25$`, to: String.raw`\T{r-1}{V_3} = -j1.25\text{ V}`, why: 'Only imaginary parts here.' },
          { kind: 'check', label: 'Row 2 must give the injection at bus 2, which is 0', from: String.raw`Y_{21}V_1 + Y_{22}V_2 + Y_{23}V_3 = I_2`, to: String.raw`-5(0.4 - j1.5) + (5 - j2)(-j1.5) + j4(-j1.25) = -2 + j7.5 - j7.5 - 3 + 5 = 0\ \checkmark`,
            why: String.raw`$(5 - j2)(-j1.5) = -j7.5 + j^2\,3 = -j7.5 - 3$ and $j4\cdot(-j1.25) = 5$. The voltages also match MATLAB's <code>Y\I</code>.` },
        ] },
        { type: 'refresher', title: 'Conjugates and complex power', html: String.raw`<p>The conjugate flips the sign of the imaginary part: $(a + jb)^* = a - jb$, or in polar form $(r\angle\varphi)^* = r\angle(-\varphi)$. Complex power is $S = V I^* = P + jQ$. $Q > 0$: the branch absorbs reactive power (inductive); $Q < 0$: it delivers reactive power (capacitive). The power leaving bus $l$ into branch $l$–$m$ is $S_{lm} = V_l I_{lm}^*$.</p>`,
          steps: [
            { do: String.raw`$(0.4 - j1.5)^* = 0.4 + j1.5$`, why: 'Only the sign of the imaginary part changes.' },
            { do: String.raw`$(-j1.5)\cdot(-2)^* = (-j1.5)(-2) = j3$ VA`, why: 'A real current is its own conjugate.' },
          ] },
        { type: 'derive', title: 'Branch currents and powers', colors: { p: 4, q: 5, r: 6 }, steps: [
          { kind: 'sub', label: String.raw`Branch 1–2: $I_{12} = y_{12}(V_1 - V_2)$`, from: String.raw`I_{12} = y_{12}\,(\T{p-x}{V_1} - \T{q-x}{V_2})\qquad V_1 = \T{p-1}{0.4 - j1.5},\ V_2 = \T{q-1}{-j1.5}`,
            to: String.raw`I_{12} = 5\,(\T{p-1}{0.4 - j1.5} - (\T{q-1}{-j1.5}))`, arrows: { 'p-1': 'V₁', 'q-1': 'V₂' }, why: String.raw`Current from bus 1 towards bus 2.` },
          { kind: 'calc', label: String.raw`$-j1.5 + j1.5 = 0$`, to: String.raw`I_{12} = 5\cdot 0.4 = 2\text{ A}`, why: String.raw`Bus 1 has only this branch, so all of $I_1 = 2$ A must flow through it.` },
          { kind: 'calc', label: 'Branch 3–2', from: String.raw`I_{32} = y_{23}\,(V_3 - V_2)`, to: String.raw`I_{32} = -j4\,(-j1.25 + j1.5) = -j4\cdot j0.25 = 1\text{ A}`, why: String.raw`$-j\cdot j = 1$. Again all of $I_3$.` },
          { kind: 'calc', label: 'Capacitor', from: String.raw`I_{20} = y_{20}\,V_2`, to: String.raw`I_{20} = j2\cdot(-j1.5) = 3\text{ A}`, why: 'All 3 A injected return through the only shunt.' },
          { kind: 'calc', label: String.raw`$S_{12} = V_1 I_{12}^*$`, from: String.raw`S_{12} = V_1\,I_{12}^*`, to: String.raw`S_{12} = (0.4 - j1.5)\cdot 2 = 0.8 - j3\text{ VA}`, why: String.raw`$I_{12} = 2$ A is real, so its conjugate is 2.` },
          { kind: 'calc', label: String.raw`$S_{21} = V_2 I_{21}^*$, $I_{21} = -I_{12}$`, from: String.raw`S_{21} = V_2\,I_{21}^*`, to: String.raw`S_{21} = (-j1.5)\cdot(-2) = j3\text{ VA}`, why: String.raw`$S_{12} + S_{21} = 0.8$ W: the resistor loss, $I^2R = 2^2\cdot 0.2$.` },
          { kind: 'calc', label: 'Reactor, both ends', from: String.raw`S_{23} = V_2\,I_{23}^*,\quad S_{32} = V_3\,I_{32}^*`, to: String.raw`S_{23} = (-j1.5)(-1) = j1.5\text{ VA},\quad S_{32} = (-j1.25)(1) = -j1.25\text{ VA}`, why: String.raw`$S_{23} + S_{32} = j0.25$ var $= I^2X = 1^2\cdot 0.25$: the reactor absorbs it.` },
          { kind: 'calc', label: String.raw`$S_{20} = V_2 I_{20}^*$`, from: String.raw`S_{20} = V_2\,I_{20}^*`, to: String.raw`S_{20} = (-j1.5)\cdot 3 = -j4.5\text{ VA}`, why: String.raw`Negative $Q$: the capacitor delivers 4.5 var.` },
          { kind: 'check', label: 'Power balance at bus 2 (no source there)', from: String.raw`S_{21} + S_{23} + S_{20} = V_2 I_2^* = 0`, to: String.raw`j3 + j1.5 - j4.5 = 0\ \checkmark`, why: 'Everything leaving bus 2 adds up to what is injected there: nothing.' },
        ] },
        { type: 'guided', title: 'Your turn: voltages and flows with current sources', problem: String.raw`Same layout as the figure, new values: $R_{12} = 0.25\ \Omega$, reactor $j0.2\ \Omega$ (2–3), capacitor $-j0.25\ \Omega$ (2–ground), $I_1 = 1$ A, $I_3 = 3$ A. So $y_{12} = 4$ S, $y_{23} = -j5$ S, $y_{20} = j4$ S. Find the node voltages, the power into branch 1–2 and the power of the capacitor.`, steps: [
          { prompt: String.raw`KCL around the whole network: $V_2 = (I_1 + I_2 + I_3)/y_{20}$. Imaginary part of $V_2$ in V?`, ask: { kind: 'numeric', answer: '-1', label: 'Im V₂ =' }, hint: String.raw`$\frac{4}{j4} = \frac1j = -j$.`, reveal: String.raw`$V_2 = \frac{1 + 0 + 3}{j4} = -j1$ V.` },
          { prompt: String.raw`Row 1: $V_1 = V_2 + I_1/y_{12}$. Real part of $V_1$ in V?`, ask: { kind: 'numeric', answer: '0.25', label: 'Re V₁ =' }, hint: String.raw`$I_1/y_{12} = 1/4$.`, reveal: String.raw`$V_1 = -j1 + 0.25 = 0.25 - j1$ V.` },
          { prompt: String.raw`Row 3: $V_3 = V_2 + I_3/y_{23}$. Imaginary part of $V_3$ in V?`, ask: { kind: 'numeric', answer: '-0.4', label: 'Im V₃ =' }, hint: String.raw`$\frac{3}{-j5} = \frac{3j}{5} = j0.6$.`, reveal: String.raw`$V_3 = -j1 + j0.6 = -j0.4$ V.` },
          { prompt: 'Current in branch 1–2:', show: String.raw`$I_{12} = y_{12}(V_1 - V_2) = 4\cdot 0.25 = 1$ A`, why: String.raw`Bus 1 has a single branch, so all of $I_1$ flows through it.` },
          { prompt: String.raw`$S_{12} = V_1 I_{12}^*$. Active power $P_{12}$ in W?`, ask: { kind: 'numeric', answer: '0.25', label: 'P₁₂ =' }, hint: String.raw`$I_{12} = 1$ A is real, so $S_{12} = V_1\cdot 1$.`, reveal: String.raw`$S_{12} = (0.25 - j1)\cdot 1 = 0.25 - j1$ VA, so $P_{12} = 0.25$ W.` },
          { prompt: String.raw`Reactive power $Q_{12}$ in var?`, ask: { kind: 'numeric', answer: '-1', label: 'Q₁₂ =' }, hint: String.raw`The imaginary part of $S_{12}$.`, reveal: String.raw`$Q_{12} = -1$ var: 1 var flows from the line into bus 1 (it comes from the capacitor).` },
          { prompt: String.raw`Capacitor: $I_{20} = y_{20}V_2$, $S_{20} = V_2 I_{20}^*$. $Q_{20}$ in var?`, ask: { kind: 'numeric', answer: '-4', label: 'Q₂₀ =' }, hint: String.raw`$I_{20} = j4\cdot(-j1) = 4$ A.`, reveal: String.raw`$S_{20} = (-j1)\cdot 4 = -j4$ VA: the capacitor delivers 4 var.` },
        ], finale: String.raw`Same order as the worked example: total injection gives $V_2$, rows 1 and 3 give $V_1$ and $V_3$, then $S = VI^*$ branch by branch. <code>V = Y\I</code> in MATLAB gives the same voltages.` },
        { type: 'quiz', question: String.raw`In the lesson network $\mathbf Z = \mathbf Y^{-1}$ has $Z_{13} = -j0.5\ \Omega$ although $Y_{13} = 0$. You inject 1 A at bus 3 and nothing elsewhere. What is $V_1$?`, choices: [String.raw`$0$, because $Y_{13} = 0$`, String.raw`$-j0.5$ V`, String.raw`$-j0.25$ V`, String.raw`$j2$ V`], answer: 1,
          explain: String.raw`$V_1 = Z_{11}\cdot 0 + Z_{12}\cdot 0 + Z_{13}\cdot 1 = -j0.5$ V. $Y_{13} = 0$ only says there is no direct branch. By hand: the 1 A returns through the capacitor, $V_2 = 1/(j2) = -j0.5$ V, and no current flows in branch 1–2, so $V_1 = V_2$.` },
        { type: 'quiz', question: String.raw`Which statement about the driving-point impedance $Z_{22}$ is right?`, choices: [String.raw`It equals $1/Y_{22}$`, 'It is the voltage at bus 2 per ampere injected at bus 2, with no other injections', 'It is zero when bus 2 has no source', 'It is the impedance of branch 1–2'], answer: 1,
          explain: String.raw`$Z_{22} = V_2/I_2$ with all other injections zero. In general $Z_{22} \neq 1/Y_{22}$: here $Y_{22} = 5 - j2$ S but $Z_{22} = -j0.5\ \Omega$.` },
      ],
      lecture: [
        { say: 'In the last lesson we built the Y bus. Now we use it: given the currents I that the sources inject, find every node voltage V i, every branch current I l m and every branch power S l m.',
          show: { type: 'board', title: 'Today', tex: String.raw`\mathbf I = \mathbf Y\mathbf V \;\longrightarrow\; V_i,\quad I_{lm},\quad S_{lm}` } },
        { say: 'Same network as before, now with the sources switched on: the current I 1, 2 amps into bus 1, and the current I 3, 1 amp into bus 3.', clear: true, show: 0 },
        { say: 'The nodal equations say the injected currents I are equal to the Y bus Y, times the node voltages V. Multiply both sides by the inverse of the Y bus Y, and you get the node voltages V: that inverse times the injected currents I. The inverse has its own name: the nodal impedance matrix, Z.', show: { type: 'board', title: 'Solve', tex: String.raw`\mathbf V = \mathbf Y^{-1}\mathbf I = \mathbf Z\,\mathbf I` } },
        { say: 'Each entry of the nodal impedance matrix Z has a meaning. Inject one amp, the current I k, at bus k only; the entry Z i k, in row i, column k, is the voltage V i that appears at bus i. On the diagonal it is the driving point impedance Z i i, off the diagonal the transfer impedance Z i k.',
          show: { type: 'board', title: 'Z-bus', tex: String.raw`Z_{ik} = \frac{V_i}{I_k}\quad (\text{only bus } k \text{ fed})`, html: String.raw`$Z_{ii}$: driving point · $Z_{ik}$: transfer` } },
        { say: 'In MATLAB this is one line: V equals Y backslash I. Run it. The voltage V 1 at bus 1 is 0.4 minus j 1.5 volts, the voltage V 2 is minus j 1.5, and the voltage V 3 is minus j 1.25.', show: 3 },
        { say: 'Notice that the Y bus has zeros, such as the entry Y 1 3, but the nodal impedance matrix Z is full, with Z 1 3 equal to minus j 0.5 ohms. A current injected anywhere changes the voltage everywhere.', write: String.raw`Y_{13} = 0, \qquad Z_{13} = -j0.5\ \Omega` },
        { say: 'This network also has a short hand route, because it has only one branch to ground. The dashed line is a boundary around the whole network: current crosses it only at the two sources, I 1 and I 3, and at the capacitor, the shunt admittance y 2 0.', clear: true, show: { type: 'figure', svg: NET3_BOUNDARY_SVG, caption: String.raw`The boundary (dashed) around the whole network: current enters through the sources $I_1$, $I_3$ and leaves only through the shunt $y_{20}$.` } },
        { say: 'So Kirchhoff’s current law for the whole boundary: what comes in through the sources, I 1 plus I 2 plus I 3, goes out through the shunt as the current I 2 0.', show: 5, step: 0 },
        { say: 'The only way out is the capacitor, and Ohm says its current I 2 0 is equal to the shunt admittance y 2 0 at bus 2, times the voltage V 2.', step: 1, moves: { 'yg-1': 'The shunt admittance y 2 0, times the voltage V 2, takes the place of the shunt current I 2 0.' } },
        { say: 'Divide both sides by the shunt admittance y 2 0.', step: 2, moves: { 'yg-1': 'The shunt admittance y 2 0 leaves the right side and drops underneath the sum of the currents, I 1 plus I 2 plus I 3.' } },
        { say: 'Read it from right to left: the voltage V 2 is equal to the total injected current, I 1 plus I 2 plus I 3, divided by the shunt admittance y 2 0.', step: 3, moves: { 'q-1': 'The voltage V 2 crosses to the left side.' } },
        { say: 'Now row 1 of the Y bus. Both terms contain the admittance y 1 2 between buses 1 and 2, so take it out.', step: 4, moves: { 'ya-2': 'The second copy of the admittance y 1 2 merges with the first, in front of a bracket: the voltage V 1 minus the voltage V 2.' } },
        { say: 'Divide both sides by the admittance y 1 2 between buses 1 and 2.', step: 5, moves: { 'ya-1': 'The admittance y 1 2 goes underneath the current I 1 on the right.' } },
        { say: 'Add the voltage V 2 to both sides. That frees the voltage V 1. Row 3 gives the voltage V 3 the same way.', step: 6, moves: { 'q-1': 'The voltage V 2 crosses to the right side and arrives with a plus sign.' } },
        { say: 'With numbers. The total injection, I 1 plus I 2 plus I 3, is 2 plus 0 plus 1 amps, and the shunt admittance y 2 0 is j 2.', clear: true, show: 6, step: 0, moves: { 'i-1': '2 plus 0 plus 1 slides into the numerator.', 'yg-1': 'j 2 slides into the denominator.' } },
        { say: '2 plus 0 plus 1 is 3. So the voltage V 2 is 3 over j 2.', step: 1 },
        { say: '1 over j is minus j, so the voltage V 2 is minus j 1.5 volts.', step: 2 },
        { say: 'Now the voltage V 1. It is equal to the voltage V 2, plus the current I 1 divided by the admittance y 1 2 between buses 1 and 2.', step: 3, moves: { 'q-1': 'Minus j 1.5 takes the place of the voltage V 2.', 'ya-1': 'And 5 siemens, the admittance y 1 2, goes under the 2 amps of the current I 1.' } },
        { say: '2 over 5 is 0.4, so the voltage V 1 is 0.4 minus j 1.5 volts.', step: 4 },
        { say: 'And the voltage V 3 is equal to the voltage V 2, plus the current I 3 divided by the admittance y 2 3 between buses 2 and 3.', step: 5, moves: { 'q-1': 'Minus j 1.5 again for the voltage V 2.', 'yb-1': 'Minus j 4, the admittance y 2 3, goes under the 1 amp of the current I 3.' } },
        { say: '1 over minus j 4 is plus j over 4, which is j 0.25.', step: 6 },
        { say: 'So the voltage V 3 is minus j 1.25 volts.', step: 7 },
        { say: 'Check with row 2: it must give the injection at bus 2, the current I 2, which is zero. It does, and these are exactly the voltages MATLAB printed.', step: 8 },
        { say: 'Now the flows. The complex power S l m is equal to the voltage V l, times the conjugate of the current I l m, and the conjugate flips the sign of the imaginary part.', clear: true, show: { type: 'board', title: 'Branch flow', tex: String.raw`I_{lm} = y_{lm}(V_l - V_m), \qquad S_{lm} = V_l\,I_{lm}^*` } },
        { say: 'The current I 1 2 in the branch from bus 1 to bus 2 is equal to the admittance y 1 2, times the voltage V 1 minus the voltage V 2.', show: 8, step: 0, moves: { 'p-1': 'The voltage V 1 drops in.', 'q-1': 'And the voltage V 2, behind its minus sign.' } },
        { say: 'The imaginary parts cancel, leaving 5 times 0.4, so the current I 1 2 is 2 amps. Of course: bus 1 has only this branch, so all of the source current I 1 flows through it.', step: 1 },
        { say: 'From bus 3 to bus 2, the current I 3 2 is minus j 4 times j 0.25, which is 1 amp.', step: 2 },
        { say: 'Into the capacitor, the current I 2 0 is j 2 times minus j 1.5, which is 3 amps. All 3 injected amps return through it.', step: 3 },
        { say: 'Power leaving bus 1 into the line, S 1 2, is the voltage V 1 times 2. That is 0.8 watts and minus 3 var.', step: 4 },
        { say: 'Power leaving bus 2 towards bus 1, S 2 1: the current I 2 1 is now minus 2 amps, which gives j 3. Together the two ends show 0.8 watts lost in the resistor, 2 squared times 0.2.', step: 5 },
        { say: 'In the reactor: the power S 2 3 is j 1.5 at bus 2, and the power S 3 2 is minus j 1.25 at bus 3. The difference, j 0.25, is what the reactor absorbs.', step: 6 },
        { say: 'And the capacitor: its power S 2 0 is minus j 4.5. Its reactive power Q is negative, which means it delivers reactive power.', step: 7 },
        { say: 'Check at bus 2: everything leaving the bus, S 2 1 plus S 2 3 plus S 2 0, adds up to zero, because no source sits there.', step: 8 },
        { say: 'Your turn. Same layout, new values. Follow the same order.', clear: true, show: 9 },
        { say: 'Good. The total injection gives the voltage V 2, the rows give the voltages V 1 and V 3, and the voltage V times the conjugate current I star gives the powers S.' },
        { say: 'A question about the nodal impedance matrix Z.', show: 10 },
        { say: 'Right: the Y bus entry Y 1 3, in row 1, column 3, is zero because there is no direct branch, but the current still reaches bus 1 through bus 2.' },
        { say: 'And one about the driving point impedance Z 2 2.', show: 11 },
        { say: 'Yes: the driving point impedance Z 2 2 of bus 2 is the voltage V 2 at bus 2 per amp injected there. It is not one over the diagonal Y bus entry Y 2 2.', write: String.raw`Z_{22} = -j0.5\ \Omega \;\neq\; \frac{1}{Y_{22}} = \frac{1}{5 - j2}` },
        { say: 'To sum up: solve for the node voltages V with Y backslash I, then Ohm for each branch current I l m, then the voltage V l times the conjugate current for each branch power S l m.', clear: true, show: { type: 'board', title: 'Recipe', tex: String.raw`\mathbf V = \mathbf Y^{-1}\mathbf I \;\Rightarrow\; I_{lm} = y_{lm}(V_l - V_m) \;\Rightarrow\; S_{lm} = V_l I_{lm}^*` } },
      ],
    },
    {
      id: 'mixed-sources',
      title: 'Voltage and current sources together: partitioning',
      blocks: [
        { type: 'figure', svg: TRI_SVG, caption: 'The lecture example. All four resistors are 1 Ω (1 S). Node 1 is held at 2 V; 1 A is injected into node 2.' },
        { type: 'text', html: String.raw`<p>Real grids have both kinds of source. A <b>voltage source</b> fixes a node voltage (its current is unknown); a <b>current source</b> or a load fixes the injection (the voltage is unknown). Sort the nodes into two groups: <b>A</b> = nodes with unknown voltage (injections $\mathbf I_A$ known), <b>B</b> = nodes with known voltage $\mathbf V_B$ (injections $\mathbf I_B$ unknown). Reorder $\mathbf Y$ to match; then only $\mathbf Y_{AA}$ has to be inverted. Here A = nodes 2, 3 and B = node 1, with</p>$$\mathbf Y = \begin{bmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 3 \end{bmatrix}\ \text{S}.$$` },
        { type: 'callout', kind: 'key', title: 'Partitioned nodal equations', html: String.raw`$$\begin{bmatrix} \mathbf Y_{AA} & \mathbf Y_{AB} \\ \mathbf Y_{BA} & \mathbf Y_{BB} \end{bmatrix}\begin{bmatrix} \mathbf V_A \\ \mathbf V_B \end{bmatrix} = \begin{bmatrix} \mathbf I_A \\ \mathbf I_B \end{bmatrix}$$<p>Unknown voltages, then unknown source currents:</p>$$\mathbf V_A = \mathbf Y_{AA}^{-1}\left(\mathbf I_A - \mathbf Y_{AB}\mathbf V_B\right), \qquad \mathbf I_B = \mathbf Y_{BA}\mathbf V_A + \mathbf Y_{BB}\mathbf V_B.$$` },
        { type: 'refresher', title: 'The inverse of a 2 × 2 matrix', html: String.raw`$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$<p>Swap the diagonal, change the sign of the off-diagonal, divide by the determinant $\Delta = ad - bc$. Applied to a right-hand side $(r_1, r_2)$: $x_1 = (d\,r_1 - b\,r_2)/\Delta$ and $x_2 = (a\,r_2 - c\,r_1)/\Delta$.</p>`,
          steps: [
            { do: String.raw`$\begin{bmatrix} 2 & -1 \\ -1 & 3 \end{bmatrix}$: $\Delta = 2\cdot 3 - (-1)(-1) = 5$`, why: 'Product of the diagonal minus product of the off-diagonal.' },
            { do: String.raw`Inverse $= \frac15\begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix}$`, why: 'Swap 2 and 3; the two −1 become +1; divide by 5.' },
            { do: String.raw`Check: $\begin{bmatrix} 2 & -1 \\ -1 & 3 \end{bmatrix}\begin{bmatrix} 3 & 1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$`, why: 'Divided by 5 this is the identity matrix.' },
          ] },
        { type: 'derive', symbolic: true, title: String.raw`Solve the top block row for $\mathbf V_A$`, colors: { A: 1, B: 2, I: 8, k: 5 }, steps: [
          { kind: 'start', label: 'Top block row of the partitioned equations', from: String.raw`\text{rows of the nodes in group A}`, to: String.raw`\T{k-1}{\mathbf Y_{AA}}\,\T{A-1}{\mathbf V_A} + \T{B-1}{\mathbf Y_{AB}\mathbf V_B} = \T{I-1}{\mathbf I_A}`,
            why: String.raw`Multiplying out the top half of the block matrix product. $\mathbf V_B$ and $\mathbf I_A$ are known; $\mathbf V_A$ is not.` },
          { kind: 'both', label: String.raw`Both sides $-\,\mathbf Y_{AB}\mathbf V_B$`, to: String.raw`\T{k-1}{\mathbf Y_{AA}}\,\T{A-1}{\mathbf V_A} = \T{I-1}{\mathbf I_A} - \T{B-1}{\mathbf Y_{AB}\mathbf V_B}`, arrows: { 'B-1': '− Y_AB V_B on both sides' },
            why: String.raw`Subtracting the known term from both sides cancels it on the left; on the right it appears with a minus sign.` },
          { kind: 'both', label: String.raw`Both sides $\times\,\mathbf Y_{AA}^{-1}$ from the left`, to: String.raw`\T{A-1}{\mathbf V_A} = \T{k-1}{\mathbf Y_{AA}^{-1}}\left(\T{I-1}{\mathbf I_A} - \T{B-1}{\mathbf Y_{AB}\mathbf V_B}\right)`, arrows: { 'k-1': '× Y_AA⁻¹ from the left' },
            why: String.raw`$\mathbf Y_{AA}^{-1}\mathbf Y_{AA}$ is the identity. With matrices the order matters, so both sides are multiplied from the <b>left</b>.` },
          { kind: 'result', label: 'Bottom block row gives the unknown source currents', from: String.raw`\text{rows of the nodes in group B}`, to: String.raw`\mathbf I_B = \mathbf Y_{BA}\,\T{A-1}{\mathbf V_A} + \mathbf Y_{BB}\,\T{B-2}{\mathbf V_B}`,
            why: String.raw`Once $\mathbf V_A$ is known, the bottom half of the product is just a multiplication: no inverse needed.` },
        ] },
        { type: 'derive', title: 'With numbers: the lecture example', given: String.raw`\T{B-0}{V_1} = 2\text{ V},\quad \T{I-0}{I_2} = 1\text{ A},\quad I_3 = 0,\quad Y_{21} = Y_{31} = -1\text{ S}`, colors: { A: 1, B: 2, I: 8, r: 3 }, steps: [
          { kind: 'sub', label: String.raw`Right-hand side for node 2: $r_2 = I_2 - Y_{21}V_1$`, from: String.raw`r_2 = \T{I-x}{I_2} - Y_{21}\,\T{B-x}{V_1}\qquad I_2 = \T{I-1}{1},\ V_1 = \T{B-1}{2}`,
            to: String.raw`r_2 = \T{I-1}{1} - (-1)\cdot\T{B-1}{2}`, arrows: { 'I-1': 'I₂ = 1 A', 'B-1': 'V₁ = 2 V' },
            why: String.raw`This is node 2's row of $\mathbf I_A - \mathbf Y_{AB}\mathbf V_B$: the known voltage pushes extra current into node 2.` },
          { kind: 'calc', label: String.raw`$1 + 2$`, to: String.raw`\T{r-1}{r_2} = 3\text{ A}`, why: String.raw`Minus times minus is plus.` },
          { kind: 'calc', label: String.raw`Node 3: $r_3 = I_3 - Y_{31}V_1$`, from: String.raw`r_3 = I_3 - Y_{31}\,V_1`, to: String.raw`\T{r-2}{r_3} = 0 - (-1)\cdot 2 = 2\text{ A}`, why: 'No source at node 3, but it is connected to the 2 V node.' },
          { kind: 'sub', label: String.raw`$\mathbf Y_{AA}\mathbf V_A = \mathbf r$, row by row`, from: String.raw`Y_{22}V_2 + Y_{23}V_3 = \T{r-1}{r_2},\quad Y_{32}V_2 + Y_{33}V_3 = \T{r-2}{r_3}`,
            to: String.raw`2V_2 - V_3 = \T{r-1}{3},\quad -V_2 + 3V_3 = \T{r-2}{2}`, why: String.raw`$\mathbf Y_{AA} = \begin{bmatrix} 2 & -1 \\ -1 & 3 \end{bmatrix}$: the rows and columns of nodes 2 and 3.` },
          { kind: 'calc', label: String.raw`Determinant of $\mathbf Y_{AA}$`, to: String.raw`\Delta = 2\cdot 3 - (-1)(-1) = 5`, why: String.raw`$ad - bc$ with $a = 2$, $b = c = -1$, $d = 3$.` },
          { kind: 'calc', label: String.raw`$V_2 = (d\,r_2 - b\,r_3)/\Delta$`, to: String.raw`\T{A-1}{V_2} = \frac{3\cdot 3 - (-1)\cdot 2}{5} = \frac{11}{5} = 2.2\text{ V}`, why: 'First row of the inverse times the right-hand side.' },
          { kind: 'calc', label: String.raw`$V_3 = (a\,r_3 - c\,r_2)/\Delta$`, to: String.raw`\T{A-2}{V_3} = \frac{2\cdot 2 - (-1)\cdot 3}{5} = \frac{7}{5} = 1.4\text{ V}`, why: 'Second row of the inverse times the right-hand side.' },
          { kind: 'sub', label: String.raw`Bottom row: $I_1 = Y_{11}V_1 + Y_{12}V_2 + Y_{13}V_3$`, from: String.raw`I_1 = Y_{11}\,\T{B-x}{V_1} + Y_{12}\,\T{A-x}{V_2} + Y_{13}\,\T{A-y}{V_3}\qquad V_1 = \T{B-1}{2},\ V_2 = \T{A-1}{2.2},\ V_3 = \T{A-2}{1.4}`,
            to: String.raw`I_1 = 2\cdot\T{B-1}{2} + (-1)\cdot\T{A-1}{2.2} + (-1)\cdot\T{A-2}{1.4}`, arrows: { 'B-1': 'V₁', 'A-1': 'V₂', 'A-2': 'V₃' },
            why: String.raw`$\mathbf I_B = \mathbf Y_{BA}\mathbf V_A + \mathbf Y_{BB}\mathbf V_B$ with $Y_{11} = 2$, $Y_{12} = Y_{13} = -1$.` },
          { kind: 'calc', label: String.raw`$4 - 2.2 - 1.4$`, to: String.raw`I_1 = 0.4\text{ A}`, why: 'The 2 V source delivers 0.4 A.' },
          { kind: 'check', label: 'KCL at node 2', from: String.raw`\frac{V_2 - V_1}{1\ \Omega} + \frac{V_2 - V_3}{1\ \Omega} = I_2`, to: String.raw`(2.2 - 2) + (2.2 - 1.4) = 0.2 + 0.8 = 1\text{ A} = I_2\ \checkmark`, why: 'The currents leaving node 2 add up to the injected 1 A.' },
        ] },
        { type: 'code', caption: 'Partitioning in MATLAB with index vectors', code: `Y = [2 -1 -1; -1 2 -1; -1 -1 3];   % siemens, all branches 1 ohm
A = [2 3];  B = 1;                 % unknown-voltage nodes, known-voltage node
VB = 2;  IA = [1; 0];
VA = Y(A,A) \\ (IA - Y(A,B)*VB)     % voltages of nodes 2 and 3
IB = Y(B,A)*VA + Y(B,B)*VB         % current from the 2 V source` },
        { type: 'figure', svg: DC3_SVG, caption: 'Two voltage sources and one free node (the layout of Exercise 3.2). Group B = nodes 1 and 3, group A = node 2 alone, so $\\mathbf Y_{AA} = Y_{22}$ and its inverse is $1/Y_{22}$.' },
        { type: 'guided', title: 'Your turn: two voltage sources, one free node', problem: String.raw`Layout of the figure above (DC): $V_1 = 12$ V, $V_3 = 6$ V, $R_{12} = 0.5\ \Omega$, $R_{23} = 1\ \Omega$, $R_{20} = 1\ \Omega$. Find $V_2$, the branch currents and the powers.`, steps: [
          { prompt: String.raw`$Y_{22}$ in S (rule 1: everything at node 2).`, ask: { kind: 'numeric', answer: '4', label: 'Y₂₂ =' }, hint: String.raw`$\frac{1}{0.5} + \frac{1}{1} + \frac{1}{1}$.`, reveal: String.raw`$Y_{22} = 2 + 1 + 1 = 4$ S. Also $Y_{21} = -2$ S and $Y_{23} = -1$ S.` },
          { prompt: String.raw`Right-hand side $r_2 = I_2 - Y_{21}V_1 - Y_{23}V_3$ (no source at node 2, so $I_2 = 0$). Value in A?`, ask: { kind: 'numeric', answer: '30', label: 'r₂ =' }, hint: String.raw`$0 - (-2)(12) - (-1)(6)$.`, reveal: String.raw`$r_2 = 24 + 6 = 30$ A.` },
          { prompt: String.raw`$V_2 = r_2/Y_{22}$ in V.`, ask: { kind: 'numeric', answer: '7.5', label: 'V₂ =' }, hint: String.raw`The inverse of the 1 × 1 matrix $Y_{22}$ is $1/Y_{22}$.`, reveal: String.raw`$V_2 = 30/4 = 7.5$ V.` },
          { prompt: String.raw`$I_{12} = y_{12}(V_1 - V_2)$ in A.`, ask: { kind: 'numeric', answer: '9', label: 'I₁₂ =' }, hint: String.raw`$2\cdot(12 - 7.5)$.`, reveal: String.raw`$I_{12} = 2\cdot 4.5 = 9$ A.` },
          { prompt: 'The other two branches:', show: String.raw`$I_{23} = 1\cdot(7.5 - 6) = 1.5$ A, $\quad I_{20} = 1\cdot 7.5 = 7.5$ A; KCL at node 2: $9 = 1.5 + 7.5$ ✓`, why: 'Ohm for each branch, then KCL as a check.' },
          { prompt: String.raw`DC power leaving node 1 into the branch: $P_{12} = V_1 I_{12}$ in W.`, ask: { kind: 'numeric', answer: '108', label: 'P₁₂ =' }, hint: String.raw`$12\cdot 9$.`, reveal: String.raw`$P_{12} = 108$ W. At the other end $P_{21} = V_2 I_{21} = 7.5\cdot(-9) = -67.5$ W, so the resistor dissipates $40.5$ W $= 9^2\cdot 0.5$.` },
          { prompt: String.raw`$P_{32} = V_3 I_{32}$ with $I_{32} = -I_{23}$. Value in W?`, ask: { kind: 'numeric', answer: '-9', label: 'P₃₂ =' }, hint: String.raw`$6\cdot(-1.5)$.`, reveal: String.raw`$P_{32} = -9$ W: 9 W flow <i>into</i> source 3, which absorbs power. Its current is $I_3 = Y_{32}V_2 + Y_{33}V_3 = -7.5 + 6 = -1.5$ A.` },
        ], finale: String.raw`With one free node, $\mathbf V_A = \mathbf Y_{AA}^{-1}(\mathbf I_A - \mathbf Y_{AB}\mathbf V_B)$ is a single division. A negative power or current at a source means it absorbs.` },
        { type: 'quiz', question: 'A node is held by an ideal voltage source. Which group does it go into, and what is unknown there?', choices: ['Group A; its voltage is unknown', 'Group B; its injected current is unknown', 'Group B; its voltage is unknown', 'It is left out of Y'], answer: 1,
          explain: 'The source fixes the voltage, so the node belongs to group B (known V). Its current is unknown and comes from the bottom block row.' },
        { type: 'quiz', question: String.raw`In the lecture example the 1 A source is switched off ($I_2 = 0$). What is the right-hand side $r_2 = I_2 - Y_{21}V_1$ now?`, choices: ['0', '1 A', '2 A', '3 A'], answer: 2,
          explain: String.raw`$r_2 = 0 - (-1)\cdot 2 = 2$ A. The known voltage still drives current into node 2 through the 1 Ω branch.` },
      ],
      lecture: [
        { say: 'Real networks mix two kinds of source. Generators hold a voltage, the known voltages V B; loads and current sources fix a current, the injections I A. This lesson solves networks with both.',
          show: { type: 'board', title: 'Today', tex: String.raw`\mathbf V_A = \mathbf Y_{AA}^{-1}(\mathbf I_A - \mathbf Y_{AB}\mathbf V_B)` } },
        { say: 'This is the example from the lecture. A 2 volt source holds node 1 at the voltage V 1. A 1 amp source feeds node 2 with the current I 2. Every resistor is 1 ohm.', clear: true, show: 0 },
        { say: 'At node 1 we know the voltage V 1 but not the current I 1. At nodes 2 and 3 we know the injections I 2 and I 3, but not the voltages V 2 and V 3. So split the nodes into two groups.', show: { type: 'board', title: 'Two groups', html: 'A: unknown V, known I (nodes 2, 3) · B: known V, unknown I (node 1)' } },
        { say: 'Reorder the Y bus to match. It splits into four blocks: the A A block Y A A, the A B block Y A B, the B A block Y B A and the B B block Y B B.',
          show: { type: 'board', title: 'Partitioned', tex: String.raw`\begin{bmatrix} \mathbf Y_{AA} & \mathbf Y_{AB} \\ \mathbf Y_{BA} & \mathbf Y_{BB} \end{bmatrix}\begin{bmatrix} \mathbf V_A \\ \mathbf V_B \end{bmatrix} = \begin{bmatrix} \mathbf I_A \\ \mathbf I_B \end{bmatrix}` } },
        { say: 'Take the top block row and solve it for the group A voltages V A.', clear: true, show: 4, step: 0 },
        { say: 'Subtract the A B block Y A B, times the group B voltages V B, from both sides.', step: 1, moves: { 'B-1': 'That known term, Y A B times V B, leaves the left side and arrives on the right with a minus sign.' } },
        { say: 'Multiply both sides from the left by the inverse of the A A block Y A A. With matrices the side matters, so it is the left on both sides.', step: 2, moves: { 'k-1': 'The A A block Y A A leaves the group A voltages V A and arrives on the right as its inverse, in front of the bracket.' } },
        { say: 'Once the group A voltages V A are known, the bottom block row gives the currents of the voltage sources, I B.', step: 3 },
        { say: 'We need the inverse of a 2 by 2 matrix: swap the diagonal, change the sign of the other two entries, and divide by the determinant, a d minus b c.', clear: true, show: { type: 'board', title: '2 × 2 inverse', tex: String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}` } },
        { say: 'Now the numbers. First the right-hand side r 2 for node 2: the current I 2, minus the Y bus entry Y 2 1, times the voltage V 1.', show: 5, step: 0, moves: { 'I-1': 'The 1 amp source slides in for the current I 2.', 'B-1': 'And the 2 volts for the voltage V 1.' } },
        { say: '1 minus minus 1 times 2 is 3 amps.', step: 1 },
        { say: 'The same for node 3: 0 minus minus 1 times 2 is 2 amps.', step: 2 },
        { say: 'Now the two equations for the voltages V 2 and V 3. The left side is the A A block Y A A, times the group A voltages V A.', step: 3 },
        { say: 'The determinant delta of the A A block Y A A: 2 times 3, minus 1, is 5.', step: 4 },
        { say: 'With the inverse: the voltage V 2 is 3 times 3 plus 2, over 5. That is eleven fifths, 2.2 volts.', step: 5 },
        { say: 'And the voltage V 3 is 2 times 2 plus 3, over 5. Seven fifths, 1.4 volts.', step: 6 },
        { say: 'Now the current I 1 from the voltage source. Use the row of node 1.', step: 7, moves: { 'B-1': '2 volts for the voltage V 1.', 'A-1': '2.2 volts for the voltage V 2.', 'A-2': '1.4 volts for the voltage V 3.' } },
        { say: '4 minus 2.2 minus 1.4 is 0.4 amps. The 2 volt source delivers 0.4 amps.', step: 8 },
        { say: 'Check Kirchhoff at node 2: 0.2 amps to node 1 plus 0.8 amps to node 3 is the 1 amp injected, the current I 2. Correct.', step: 9 },
        { say: 'In MATLAB, index vectors pick the blocks out of the Y bus Y. Y of A comma A is the A A block, Y A A.', clear: true, show: 6 },
        { say: 'Now a layout you will meet in the exercise: two voltage sources with one free node in the middle. Group A is just node 2, so the inverse is one over the diagonal Y bus entry Y 2 2.', clear: true, show: 7 },
        { say: 'Your turn. Same recipe, new numbers.', show: 8 },
        { say: 'Well done. With one unknown node the matrix inverse becomes a division, and a negative power means that source is absorbing.' },
        { say: 'A question on the groups.', show: 9 },
        { say: 'Right: a voltage source fixes the voltage, so its node goes to group B, with the known voltages V B, and its current, part of I B, is what we solve for.' },
        { say: 'And one on the right-hand side.', show: 10 },
        { say: 'Yes: the known voltage V 1 still pushes current into node 2, so the right-hand side r 2 is 2 amps.' },
        { say: 'To sum up: unknown voltages V A first, with the inverse of the A A block Y A A; then the source currents I B from the bottom row.', clear: true, show: { type: 'board', title: 'Partitioning', tex: String.raw`\mathbf V_A = \mathbf Y_{AA}^{-1}(\mathbf I_A - \mathbf Y_{AB}\mathbf V_B), \quad \mathbf I_B = \mathbf Y_{BA}\mathbf V_A + \mathbf Y_{BB}\mathbf V_B` } },
      ],
    },
    {
      id: 'load-flow',
      title: 'Constant-power loads: iterating to a load flow',
      blocks: [
        { type: 'figure', svg: BUS2_SVG, caption: 'Source bus 1 holds 1∠0° pu; bus 2 carries a load that draws 0.4 + j0.2 pu whatever its voltage.' },
        { type: 'text', html: String.raw`<p>Loads are specified as <b>constant power</b>: $S = P + jQ$ whatever the voltage. Then the current $I = (S/V)^*$ depends on the unknown voltage, and the equations are no longer linear. The course method: turn each load into an admittance at a <b>guessed</b> voltage (start with $|V| = 1$ pu), put it on the diagonal of $\mathbf Y$ like a shunt, solve, then recompute the admittances with the new voltages and repeat until the voltages stop changing.</p>` },
        { type: 'derive', symbolic: true, title: 'A constant-power load as an admittance', colors: { S: 1, y: 2, V: 3, I: 4 }, steps: [
          { kind: 'sub', label: String.raw`Ohm: $I = y\,V$`, from: String.raw`\T{S-1}{S} = \T{V-1}{V}\,\T{I-1}{I^*}\qquad I = \T{I-2}{y\,V}`, to: String.raw`\T{S-1}{S} = \T{V-1}{V}\,\T{I-2}{(y\,V)^*}`, arrows: { 'I-2': 'Ohm: I = yV' },
            why: String.raw`The load, seen as an admittance $y$ from the bus to ground, draws $I = yV$.` },
          { kind: 'expand', label: 'Conjugate of a product', from: String.raw`\T{S-1}{S} = \T{V-1}{V}\,(\T{y-1}{y}\,\T{V-2}{V})^*`, to: String.raw`\T{S-1}{S} = \T{V-1}{V}\,\T{y-1}{y^*}\,\T{V-2}{V^*}`,
            why: String.raw`$(ab)^* = a^*b^*$: conjugate each factor.` },
          { kind: 'calc', label: String.raw`$V\,V^* = |V|^2$`, to: String.raw`\T{S-1}{S} = \T{y-1}{y^*}\,\T{V-3}{|V|^2}`, map: { 'V-1': 'V-3', 'V-2': 'V-3' }, arrows: { 'V-2': 'V·V* = |V|²' },
            why: String.raw`$(a + jb)(a - jb) = a^2 + b^2$: a number times its conjugate is its magnitude squared, a real number.` },
          { kind: 'both', label: String.raw`Both sides $\div |V|^2$`, to: String.raw`\frac{\T{S-1}{S}}{\T{V-3}{|V|^2}} = \T{y-1}{y^*}`, arrows: { 'V-3': '÷ |V|² on both sides' },
            why: String.raw`Dividing both sides by $|V|^2$ leaves $y^*$ alone on the right.` },
          { kind: 'both', label: 'Conjugate both sides', to: String.raw`\frac{\T{S-1}{S^*}}{\T{V-3}{|V|^2}} = \T{y-1}{y}`,
            why: String.raw`$(y^*)^* = y$. $|V|^2$ is real, so conjugating does not change it.` },
          { kind: 'result', label: String.raw`$S^* = P - jQ$; read right to left`, to: String.raw`\T{y-1}{y} = \frac{\T{S-1}{P - jQ}}{\T{V-3}{|V|^2}}`, arrows: { 'y-1': 'swap sides' },
            why: String.raw`An inductive load ($Q > 0$) gets a negative imaginary admittance, like an inductor. The admittance grows when the voltage drops.` },
        ] },
        { type: 'derive', title: 'With numbers: the load at the first guess', given: String.raw`\T{S-0}{S} = 0.4 + j0.2\text{ pu},\quad \T{V-0}{|V|} = 1\text{ pu (flat start)}`, colors: { S: 1, y: 2, V: 3 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: String.raw`y_L = \frac{\T{S-x}{P - jQ}}{\T{V-x}{|V|^2}}\qquad P - jQ = \T{S-1}{0.4 - j0.2},\ |V| = \T{V-1}{1}`, to: String.raw`y_L = \frac{\T{S-1}{0.4 - j0.2}}{\T{V-1}{1}^2}`, arrows: { 'S-1': 'conjugate of S', 'V-1': '|V| = 1' },
            why: String.raw`Use the conjugate of $S$: the sign of $Q$ flips.` },
          { kind: 'calc', label: String.raw`$\div 1$`, to: String.raw`y_L = 0.4 - j0.2\text{ pu}`, why: 'At the flat start the division changes nothing; it will in the next rounds.' },
          { kind: 'check', label: String.raw`Back into $S = |V|^2\,y_L^*$`, from: String.raw`S = |V|^2\,y_L^*`, to: String.raw`S = 1^2\cdot(0.4 + j0.2) = 0.4 + j0.2\text{ pu}\ \checkmark`, why: 'The admittance draws exactly the specified power at 1 pu.' },
        ] },
        { type: 'derive', symbolic: true, title: 'The voltage at the load bus', colors: { ya: 1, yl: 2, p: 4, q: 5 }, steps: [
          { kind: 'start', label: 'Row 2 of the Y-bus, with the load inside Y', from: String.raw`\text{row 2 of } \mathbf Y\mathbf V = \mathbf I,\ I_2 = 0`, to: String.raw`-\T{ya-1}{y_{12}}\,\T{p-1}{V_1} + (\T{ya-2}{y_{12}} + \T{yl-1}{y_L})\,\T{q-1}{V_2} = 0`,
            why: String.raw`$Y_{21} = -y_{12}$ and $Y_{22} = y_{12} + y_L$ (the load is now a shunt). No current is injected at bus 2: the load current flows inside $\mathbf Y$.` },
          { kind: 'both', label: String.raw`Both sides $+\,y_{12}V_1$`, to: String.raw`(\T{ya-2}{y_{12}} + \T{yl-1}{y_L})\,\T{q-1}{V_2} = \T{ya-1}{y_{12}}\,\T{p-1}{V_1}`, arrows: { 'ya-1': '+ y₁₂V₁ on both sides', 'p-1': '' },
            why: String.raw`Adding $y_{12}V_1$ to both sides cancels the $-y_{12}V_1$ on the left; on the right it appears with a plus sign.` },
          { kind: 'result', label: String.raw`Both sides $\div (y_{12} + y_L)$`, to: String.raw`\T{q-1}{V_2} = \frac{\T{ya-1}{y_{12}}\,\T{p-1}{V_1}}{\T{ya-2}{y_{12}} + \T{yl-1}{y_L}}`, arrows: { 'ya-2': '÷ (y₁₂ + y_L)', 'yl-1': '' },
            why: String.raw`This is $\mathbf V_A = \mathbf Y_{AA}^{-1}(\mathbf I_A - \mathbf Y_{AB}\mathbf V_B)$ with 1 × 1 blocks: $Y_{AA} = y_{12} + y_L$, $Y_{AB} = -y_{12}$, $I_A = 0$.` },
        ] },
        { type: 'derive', title: 'With numbers: round 1', given: String.raw`\T{ya-0}{y_{12}} = \frac{1}{j0.2} = -j5\text{ pu},\quad \T{yl-0}{y_L} = 0.4 - j0.2\text{ pu},\quad \T{p-0}{V_1} = 1\text{ pu}`, colors: { ya: 1, yl: 2, p: 4, q: 5 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: String.raw`V_2 = \frac{\T{ya-x}{y_{12}}\,\T{p-x}{V_1}}{\T{ya-y}{y_{12}} + \T{yl-x}{y_L}}\qquad y_{12} = \T{ya-1}{-j5},\ y_L = \T{yl-1}{0.4 - j0.2},\ V_1 = \T{p-1}{1}`,
            to: String.raw`V_2 = \frac{(\T{ya-1}{-j5})\cdot\T{p-1}{1}}{\T{ya-2}{-j5} + \T{yl-1}{0.4 - j0.2}}`, map: { 'ya-1': ['ya-1', 'ya-2'] }, arrows: { 'ya-1': 'y₁₂ = −j5 (twice)', 'yl-1': 'y_L', 'p-1': 'V₁ = 1' },
            why: String.raw`$y_{12}$ appears twice: on top and in the bottom.` },
          { kind: 'calc', label: String.raw`$-j5 - j0.2 = -j5.2$`, to: String.raw`V_2 = \frac{-j5}{0.4 - j5.2}`, why: 'Collect the bottom: real part 0.4, imaginary parts −5 − 0.2.' },
          { kind: 'calc', label: String.raw`Top and bottom $\times\,(0.4 + j5.2)$`, to: String.raw`V_2 = \frac{-j5\,(0.4 + j5.2)}{0.4^2 + 5.2^2}`, why: 'Multiplying by the conjugate makes the bottom real (refresher in lesson 1).' },
          { kind: 'calc', label: String.raw`$-j5\cdot 0.4 = -j2$, $\ -j5\cdot j5.2 = 26$`, to: String.raw`V_2 = \frac{26 - j2}{27.2}`, why: String.raw`$-j\cdot j = 1$, so $-j5\cdot j5.2 = +26$. Bottom: $0.16 + 27.04 = 27.2$.` },
          { kind: 'calc', label: 'Divide; magnitude', to: String.raw`\T{q-1}{V_2} = 0.9559 - j0.0735\text{ pu},\quad |V_2| = 0.9587\text{ pu}`, why: String.raw`$|V_2| = \sqrt{0.9559^2 + 0.0735^2}$. The load pulls the voltage down by about 4 %.` },
          { kind: 'check', label: String.raw`Back into $(y_{12} + y_L)V_2 = y_{12}V_1$`, from: String.raw`(y_{12} + y_L)\,V_2 = y_{12}V_1`, to: String.raw`(0.4 - j5.2)(0.9559 - j0.0735) \approx -j5.000 = y_{12}V_1\ \checkmark`,
            why: String.raw`Real part $0.4\cdot 0.9559 - 5.2\cdot 0.0735 \approx 0$, imaginary part $-0.0294 - 4.9706 = -5$.` },
        ] },
        { type: 'table', head: ['Round', String.raw`$|V_2|$ used`, String.raw`$y_L$ (pu)`, String.raw`$V_2$ (pu)`, String.raw`$|V_2|$ new`], rows: [
          ['1', '1', String.raw`$0.4000 - j0.2000$`, String.raw`$0.9559 - j0.0735$`, '0.9587'],
          ['2', '0.9587', String.raw`$0.4352 - j0.2176$`, String.raw`$0.9517 - j0.0794$`, '0.9550'],
          ['3', '0.9550', String.raw`$0.4386 - j0.2193$`, String.raw`$0.9513 - j0.0799$`, '0.9546'],
          ['4', '0.9546', String.raw`$0.4389 - j0.2195$`, String.raw`$0.9512 - j0.0800$`, '0.9546'],
        ] },
        { type: 'callout', kind: 'key', title: 'Iterative load flow (constant-power loads)', html: String.raw`<ol><li>Line admittances; loads as $y_L = (P - jQ)/|V|^2$ with $|V| = 1$ pu.</li><li>Y-bus with the load admittances on the diagonal. Source bus = group B, load buses = group A with $\mathbf I_A = 0$.</li><li>Solve $\mathbf V_A = -\mathbf Y_{AA}^{-1}\mathbf Y_{AB}\mathbf V_B$.</li><li>Update each $y_L$ with the new $|V|$, rebuild the diagonal, solve again. Stop when $|V|$ changes less than your tolerance.</li></ol><p>If the load buses are not connected to each other (as in Exercise 3.3), $\mathbf Y_{AA}$ is diagonal and each bus is solved on its own: $V_k = \dfrac{y_{1k}V_1}{y_{1k} + y_{Lk}}$.</p>` },
        { type: 'code', caption: 'The rounds in a loop', code: `y12 = 1/(0.2j);  S = 0.4 + 0.2j;  V1 = 1;
V2 = 1;                            % flat start
for k = 1:5
  yL = conj(S)/abs(V2)^2;          % constant power -> admittance at this voltage
  V2 = y12*V1/(y12 + yL);          % solve bus 2
  fprintf('%d: |V2| = %.4f pu\\n', k, abs(V2))
end
V2` },
        { type: 'guided', title: 'Your turn: two rounds of a load flow', problem: String.raw`Same two-bus layout, new data: line $jX = j0.25$ pu, load $S = 0.5 + j0.1$ pu, $V_1 = 1\angle 0^\circ$ pu. Do round 1 by hand and the start of round 2.`, steps: [
          { prompt: String.raw`$y_{12} = 1/(j0.25)$. Imaginary part?`, ask: { kind: 'numeric', answer: '-4', label: 'Im y₁₂ =' }, hint: String.raw`$\frac1j = -j$.`, reveal: String.raw`$y_{12} = -j4$ pu.` },
          { prompt: String.raw`Load admittance at the flat start: $y_L = (P - jQ)/1^2$. Imaginary part?`, ask: { kind: 'numeric', answer: '-0.1', label: 'Im y_L =' }, hint: String.raw`Conjugate of $S$: the sign of $Q$ flips.`, reveal: String.raw`$y_L = 0.5 - j0.1$ pu.` },
          { prompt: 'The denominator:', show: String.raw`$y_{12} + y_L = 0.5 - j4.1$ pu`, why: 'Real part from the load, imaginary parts −4 − 0.1.' },
          { prompt: String.raw`$V_2 = \dfrac{y_{12}V_1}{y_{12} + y_L} = \dfrac{-j4}{0.5 - j4.1}$. Real part?`, ask: { kind: 'numeric', answer: '0.9613', tol: 0.002, label: 'Re V₂ =' }, hint: String.raw`Multiply top and bottom by $0.5 + j4.1$: the bottom becomes $0.5^2 + 4.1^2 = 17.06$, the top $-j4(0.5 + j4.1) = 16.4 - j2$.`, reveal: String.raw`$V_2 = \frac{16.4 - j2}{17.06} = 0.9613 - j0.1172$ pu.` },
          { prompt: String.raw`Imaginary part of $V_2$?`, ask: { kind: 'numeric', answer: '-0.1172', tol: 0.002, label: 'Im V₂ =' }, hint: String.raw`$-2/17.06$.`, reveal: String.raw`$\mathrm{Im}\,V_2 = -0.1172$ pu.` },
          { prompt: String.raw`$|V_2|$ after round 1?`, ask: { kind: 'numeric', answer: '0.9684', tol: 0.002, label: '|V₂| =' }, hint: String.raw`$\sqrt{0.9613^2 + 0.1172^2}$.`, reveal: String.raw`$|V_2| = 0.9684$ pu.` },
          { prompt: String.raw`Round 2: $y_L = (0.5 - j0.1)/0.9684^2$. Real part?`, ask: { kind: 'numeric', answer: '0.5331', tol: 0.002, label: 'Re y_L =' }, hint: String.raw`$0.9684^2 = 0.9378$.`, reveal: String.raw`$y_L = 0.5331 - j0.1066$ pu: about 7 % larger than at 1 pu.` },
          { prompt: String.raw`Solve again with the new $y_L$. $|V_2|$ after round 2?`, ask: { kind: 'numeric', answer: '0.9659', tol: 0.002, label: '|V₂| =' }, hint: String.raw`Denominator $0.5331 - j4.1066$; same steps as round 1.`, reveal: String.raw`$V_2 = 0.9579 - j0.1244$ pu, $|V_2| = 0.9659$ pu.` },
        ], finale: String.raw`Two more rounds settle at $|V_2| = 0.9657$ pu. The change from round 1 to 2 was 0.0025 pu, from round 2 to 3 only 0.0002 pu.` },
        { type: 'quiz', question: String.raw`A constant-power load sees its voltage drop from 1.00 to 0.95 pu. What happens to its admittance $y_L = (P - jQ)/|V|^2$?`, choices: ['It stays the same', 'It grows by about 11 %', 'It shrinks by about 5 %', 'It grows by about 5 %'], answer: 1,
          explain: String.raw`$1/0.95^2 = 1.108$: about 11 % more admittance, so that $|V|^2|y_L|$ (the power) stays the same.` },
        { type: 'quiz', question: String.raw`In the worked example round 1 gave $|V_2| = 0.9587$ pu and the converged value is $0.9546$ pu. Why is round 1 too high?`, choices: ['The load admittance was computed at 1 pu, too small for the real voltage, so the load drew too little current', 'The line admittance was wrong', 'Complex numbers round badly', 'The source voltage drops during the iteration'], answer: 0,
          explain: String.raw`At the lower real voltage a constant-power load needs a larger admittance. Round 1 underestimates the load current, hence the voltage drop.` },
      ],
      lecture: [
        { say: 'So far the sources injected known currents. Real loads do not work that way: a motor or a heater draws a certain power, whatever the voltage. That makes the problem nonlinear, and we solve it by iteration.',
          show: { type: 'board', title: 'Today', tex: String.raw`|V_2|:\quad 1 \to 0.9587 \to 0.9550 \to 0.9546 \to 0.9546\ \text{pu}` } },
        { say: 'The simplest case: a source bus holding the voltage V 1 at 1 per unit, a line whose reactance j X is j 0.2, and a load of 0.4 plus j 0.2 per unit at bus 2: the complex power P plus j Q.', clear: true, show: 0 },
        { say: 'The trick of the course: turn the load into an admittance. Start from the complex power S: it is equal to the voltage V, times the conjugate of the current I. Ohm says the current I is equal to the admittance y, times the voltage V.', clear: true, show: 2, step: 0, moves: { 'I-2': 'The admittance y, times the voltage V, takes the place of the current I, inside the conjugate.' } },
        { say: 'The conjugate of a product is the product of the conjugates.', step: 1 },
        { say: 'The voltage V times its conjugate, V star, is the magnitude of the voltage V, squared: a real number.', step: 2, moves: { 'V-2': 'The conjugate voltage V star joins the voltage V, and together they become the magnitude of V, squared.' } },
        { say: 'Divide both sides by the magnitude of the voltage V, squared.', step: 3, moves: { 'V-3': 'The magnitude of V, squared, goes underneath the complex power S on the left.' } },
        { say: 'Take the conjugate of both sides. The magnitude of the voltage V, squared, is real, so it does not change.', step: 4 },
        { say: 'Read it from right to left: the load admittance y is equal to the active power P minus j times the reactive power Q, divided by the magnitude of the voltage V, squared.', step: 5, moves: { 'y-1': 'The admittance y crosses to the left side.' } },
        { say: 'With numbers, at the first guess of 1 per unit for the magnitude of the voltage V.', show: 3, step: 0, moves: { 'S-1': '0.4 minus j 0.2, the conjugate of the complex power S, goes on top.', 'V-1': 'And 1 per unit for the magnitude of V, squared, goes underneath.' } },
        { say: 'So the load admittance y L is 0.4 minus j 0.2 per unit.', step: 1 },
        { say: 'Check: the magnitude of the voltage V, squared, times the conjugate of the load admittance y L, gives back the complex power S, 0.4 plus j 0.2. Good.', step: 2 },
        { say: 'Now the load is just a shunt admittance, the load admittance y L. Write row 2 of the Y bus. No current is injected at bus 2: the current I 2 is zero, because the load is already inside Y.', clear: true, show: 4, step: 0 },
        { say: 'Add the line admittance y 1 2, times the voltage V 1, to both sides.', step: 1, moves: { 'ya-1': 'Minus the line admittance y 1 2 times the voltage V 1 crosses to the right, and arrives with a plus sign.', 'p-1': 'The voltage V 1 travels with it.' } },
        { say: 'Divide both sides by the line admittance y 1 2 plus the load admittance y L. This is the partitioning formula from the last lesson, with one by one blocks.', step: 2, moves: { 'ya-2': 'The bracket, the line admittance y 1 2 plus the load admittance y L, drops underneath.', 'yl-1': 'The load admittance y L goes with it.' } },
        { say: 'Now the numbers: the line admittance y 1 2 is 1 over j 0.2, which is minus j 5.', clear: true, show: 5, step: 0, moves: { 'ya-1': 'Minus j 5, the line admittance y 1 2, goes in twice: on top, and in the bottom.', 'yl-1': 'The load admittance y L, 0.4 minus j 0.2, joins it in the bottom.', 'p-1': 'And the voltage V 1 is 1.' } },
        { say: 'In the bottom, minus j 5 minus j 0.2 is minus j 5.2.', step: 1 },
        { say: 'Multiply top and bottom by the conjugate of the bottom, 0.4 plus j 5.2.', step: 2 },
        { say: 'Top: minus j 5 times 0.4 is minus j 2, and minus j 5 times j 5.2 is plus 26. Bottom: 0.16 plus 27.04 is 27.2.', step: 3 },
        { say: 'Divide: the voltage V 2 is 0.9559 minus j 0.0735 per unit, a magnitude of 0.9587.', step: 4 },
        { say: 'Check: the line admittance y 1 2 plus the load admittance y L, times the voltage V 2, gives minus j 5. That is the line admittance y 1 2 times the voltage V 1. Correct.', step: 5 },
        { say: 'But the load admittance y L was computed for 1 per unit, and the voltage V 2 is lower. So update the load admittance y L with the new voltage, and solve again.', clear: true, show: 6 },
        { say: 'The magnitude of the voltage V 2 goes 0.9587, then 0.9550, then 0.9546, and then it stops changing. That is the load flow solution.', write: String.raw`|V_2| = 0.9587 \to 0.9550 \to 0.9546 \to 0.9546\ \text{pu}` },
        { say: 'With several load buses that are not connected to each other, each bus is solved on its own. The voltage V k is equal to the line admittance y 1 k from bus 1 to bus k, times the voltage V 1, divided by that line admittance plus the load admittance y L k at bus k.',
          show: { type: 'board', title: 'Several load buses', tex: String.raw`V_k = \frac{y_{1k}V_1}{y_{1k} + y_{Lk}}` } },
        { say: 'A loop in MATLAB does the rounds for you.', show: 8 },
        { say: 'Your turn. A new line and a new load. Do round 1 by hand, and the start of round 2.', clear: true, show: 9 },
        { say: 'Good. Every round uses the voltage from the round before, and the corrections shrink quickly.' },
        { say: 'A question about the load admittance.', show: 10 },
        { say: 'Right: the load admittance y L goes with one over the magnitude of the voltage V, squared, so 5 percent less voltage means about 11 percent more admittance.' },
        { say: 'And why the first answer is too optimistic.', show: 11 },
        { say: 'Yes: at 1 per unit the load admittance y L is too small, so round 1 underestimates the load current and the drop in the voltage V 2.' },
        { say: 'To sum up: load to admittance y L, solve for the voltage V 2, update, and repeat until the voltages stop changing.', clear: true, show: { type: 'board', title: 'Iterative load flow', tex: String.raw`y_L = \frac{P - jQ}{|V|^2} \;\rightarrow\; V_2 = \frac{y_{12}V_1}{y_{12} + y_L} \;\rightarrow\; \text{update } y_L` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-current-sources',
      title: 'Problem 1 — Y-bus, voltages and branch flows (current sources)',
      difficulty: 'core',
      examples: ['ybus-rules', 'current-sources'],
      statement: String.raw`<p>Same layout as the network in the lessons (bus 1 –resistor– bus 2 –reactor– bus 3, capacitor from bus 2 to ground, current sources into buses 1 and 3), new values: $R_{12} = 0.5\ \Omega$, reactor $j0.5\ \Omega$, capacitor $-j0.25\ \Omega$, $I_1 = 4$ A and $I_3 = 2$ A injected, nothing at bus 2. Determine the Y-bus, the node voltages, and the currents and powers in the branches.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Imaginary part of $Y_{22}$ in S.`, kind: 'numeric', answer: '2', tol: 0.01,
          hints: [String.raw`Rule 1: everything that ends at bus 2. First turn each impedance into an admittance.`, String.raw`$y_{12} = 1/0.5$, $y_{23} = 1/(j0.5)$, $y_{20} = 1/(-j0.25)$; $Y_{22} = y_{12} + y_{23} + y_{20}$.`, String.raw`$y_{12} = 2$ S, $y_{23} = -j2$ S, $y_{20} = j4$ S.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We convert each impedance to an admittance, then add the three admittances at bus 2 (rule 1).</p>` },
            { type: 'derive', colors: { ya: 1, yb: 2, yg: 3 }, steps: [
              { kind: 'start', label: 'Admittances', from: String.raw`y = \frac{1}{z}`, to: String.raw`\T{ya-1}{y_{12}} = \frac{1}{0.5} = 2\text{ S},\quad \T{yb-1}{y_{23}} = \frac{1}{j0.5} = -j2\text{ S},\quad \T{yg-1}{y_{20}} = \frac{1}{-j0.25} = j4\text{ S}`, why: String.raw`$\frac1j = -j$ and $\frac{1}{-j} = j$.` },
              { kind: 'sub', label: 'Rule 1 at bus 2', from: String.raw`Y_{22} = \T{ya-x}{y_{12}} + \T{yb-x}{y_{23}} + \T{yg-x}{y_{20}}\qquad y_{12} = \T{ya-1}{2},\ y_{23} = \T{yb-1}{-j2},\ y_{20} = \T{yg-1}{j4}`, to: String.raw`Y_{22} = \T{ya-1}{2} + (\T{yb-1}{-j2}) + \T{yg-1}{j4}`, arrows: { 'ya-1': '', 'yb-1': '', 'yg-1': '' }, why: 'All three branches end at bus 2.' },
              { kind: 'result', label: String.raw`$-j2 + j4 = j2$`, to: String.raw`Y_{22} = 2 + j2\text{ S}`, why: String.raw`Imaginary part $2$ S. The full matrix is $\begin{bmatrix} 2 & -2 & 0 \\ -2 & 2 + j2 & j2 \\ 0 & j2 & -j2 \end{bmatrix}$ S.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`$|V_1|$ in V.`, kind: 'numeric', answer: '2.5', tol: 0.01,
          hints: [String.raw`Only one branch goes to ground. Where must the injected 6 A go?`, String.raw`$V_2 = (I_1 + I_3)/y_{20}$, then row 1: $V_1 = V_2 + I_1/y_{12}$. (Or <code>V = Y\I</code> in MATLAB.)`, String.raw`$V_2 = 6/(j4) = -j1.5$ V.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find $V_2$ from the total injection (single shunt), then $V_1$ from row 1, then its magnitude.</p>` },
            { type: 'derive', colors: { i: 8, yg: 3, ya: 1, q: 5, p: 4 }, steps: [
              { kind: 'sub', label: 'Total injection over the shunt', from: String.raw`V_2 = \frac{\T{i-x}{I_1 + I_2 + I_3}}{\T{yg-x}{y_{20}}}\qquad I_1 + I_2 + I_3 = \T{i-1}{6},\ y_{20} = \T{yg-1}{j4}`, to: String.raw`V_2 = \frac{\T{i-1}{6}}{\T{yg-1}{j4}}`, arrows: { 'i-1': '', 'yg-1': '' }, why: 'All 6 A return to ground through the capacitor.' },
              { kind: 'calc', label: String.raw`$\frac1j = -j$`, to: String.raw`\T{q-1}{V_2} = -j1.5\text{ V}`, why: String.raw`$\frac{6}{4} = 1.5$.` },
              { kind: 'sub', label: String.raw`Row 1: $V_1 = V_2 + I_1/y_{12}$`, from: String.raw`V_1 = \T{q-x}{V_2} + \frac{I_1}{\T{ya-x}{y_{12}}}\qquad V_2 = \T{q-1}{-j1.5},\ y_{12} = \T{ya-1}{2}`, to: String.raw`V_1 = \T{q-1}{-j1.5} + \frac{4}{\T{ya-1}{2}}`, arrows: { 'q-1': '', 'ya-1': '' }, why: String.raw`$I_1 = 4$ A.` },
              { kind: 'calc', label: String.raw`$4 \div 2 = 2$`, to: String.raw`\T{p-1}{V_1} = 2 - j1.5\text{ V}`, why: 'The resistor drop is real.' },
              { kind: 'result', label: 'Magnitude', to: String.raw`|V_1| = \sqrt{2^2 + 1.5^2} = \sqrt{6.25} = 2.5\text{ V}`, why: 'Pythagoras on the real and imaginary parts.' },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Angle of $V_1$ in degrees.`, kind: 'numeric', answer: '-36.87', tol: 0.005,
          hints: [String.raw`You have $V_1 = 2 - j1.5$ V from (b). Which quadrant is it in?`, String.raw`Real part positive, imaginary part negative: fourth quadrant, $\angle V_1 = \arctan(\mathrm{Im}/\mathrm{Re})$.`, String.raw`$\arctan(-1.5/2) = \arctan(-0.75)$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take the angle of $V_1 = 2 - j1.5$ V.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Angle of a complex number with positive real part', from: String.raw`\angle V_1 = \arctan\frac{\mathrm{Im}\,V_1}{\mathrm{Re}\,V_1}`, to: String.raw`\angle V_1 = \arctan\frac{-1.5}{2}`, why: 'Fourth quadrant, so arctan gives the angle directly.' },
              { kind: 'result', label: String.raw`$\arctan(-0.75)$`, to: String.raw`\angle V_1 = -36.87^\circ,\qquad V_1 = 2.5\angle -36.87^\circ\text{ V}`, why: 'Negative angle: $V_1$ lags the real axis.' },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Imaginary part of $V_3$ in V.`, kind: 'numeric', answer: '-0.5', tol: 0.01,
          hints: [String.raw`Row 3 of $\mathbf Y\mathbf V = \mathbf I$ involves only $V_2$ and $V_3$.`, String.raw`$y_{23}(V_3 - V_2) = I_3$, so $V_3 = V_2 + I_3/y_{23}$.`, String.raw`$\frac{2}{-j2} = j1$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use row 3, $V_3 = V_2 + I_3/y_{23}$, with $V_2 = -j1.5$ V from (b).</p>` },
            { type: 'derive', colors: { q: 5, yb: 2, r: 6 }, steps: [
              { kind: 'sub', label: 'Values into row 3', from: String.raw`V_3 = \T{q-x}{V_2} + \frac{I_3}{\T{yb-x}{y_{23}}}\qquad V_2 = \T{q-1}{-j1.5},\ y_{23} = \T{yb-1}{-j2}`, to: String.raw`V_3 = \T{q-1}{-j1.5} + \frac{2}{\T{yb-1}{-j2}}`, arrows: { 'q-1': '', 'yb-1': '' }, why: String.raw`$I_3 = 2$ A.` },
              { kind: 'calc', label: String.raw`$\frac{2}{-j2} = j1$`, to: String.raw`V_3 = -j1.5 + j1`, why: String.raw`$\frac{1}{-j} = j$.` },
              { kind: 'result', label: String.raw`$-j1.5 + j1$`, to: String.raw`\T{r-1}{V_3} = -j0.5\text{ V}`, why: String.raw`Imaginary part $-0.5$ V.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Active power $P_{12}$ leaving bus 1 into branch 1–2, in W.`, kind: 'numeric', answer: '8', tol: 0.01,
          hints: [String.raw`$S_{12} = V_1 I_{12}^*$. First find $I_{12}$.`, String.raw`$I_{12} = y_{12}(V_1 - V_2)$; bus 1 has only this branch, so $I_{12} = I_1$.`, String.raw`$I_{12} = 2\cdot(2 - j1.5 + j1.5) = 4$ A.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find the branch current with Ohm's law, then $S_{12} = V_1 I_{12}^*$.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Ohm for branch 1–2', from: String.raw`I_{12} = y_{12}\,(V_1 - V_2)`, to: String.raw`I_{12} = 2\,(2 - j1.5 - (-j1.5)) = 2\cdot 2 = 4\text{ A}`, why: String.raw`Equal to $I_1$, as it must be.` },
              { kind: 'calc', label: String.raw`$S_{12} = V_1 I_{12}^*$`, from: String.raw`S_{12} = V_1\,I_{12}^*`, to: String.raw`S_{12} = (2 - j1.5)\cdot 4 = 8 - j6\text{ VA}`, why: 'A real current is its own conjugate.' },
              { kind: 'result', label: 'Real part', to: String.raw`P_{12} = 8\text{ W}`, why: String.raw`Check: the resistor loss is $I^2R = 4^2\cdot 0.5 = 8$ W, and $S_{21} = V_2 I_{21}^* = (-j1.5)(-4) = j6$ has no real part.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Reactive power $Q_{12}$ in var.`, kind: 'numeric', answer: '-6', tol: 0.01,
          hints: [String.raw`It is the imaginary part of the same $S_{12}$ as in (e).`, String.raw`$S_{12} = V_1 I_{12}^* = (2 - j1.5)\cdot 4$.`, String.raw`$4\cdot(-j1.5) = -j6$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take the imaginary part of $S_{12}$ from (e).</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: String.raw`$S_{12}$ from (e)`, from: String.raw`S_{12} = (2 - j1.5)\cdot 4`, to: String.raw`S_{12} = 8 - j6\text{ VA}`, why: 'Multiply both parts by 4.' },
              { kind: 'result', label: 'Imaginary part', to: String.raw`Q_{12} = -6\text{ var}`, why: 'Negative: 6 var flow from the line into bus 1. They come from the capacitor.' },
            ] },
          ] },
        { label: '(g)', prompt: String.raw`Reactive power $Q_{20}$ of the capacitor, in var.`, kind: 'numeric', answer: '-9', tol: 0.01,
          hints: [String.raw`$S_{20} = V_2 I_{20}^*$ with $I_{20} = y_{20}V_2$.`, String.raw`$I_{20} = j4\cdot(-j1.5)$.`, String.raw`$I_{20} = 6$ A, the whole injection.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find the capacitor current, then its complex power.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Ohm for the shunt', from: String.raw`I_{20} = y_{20}\,V_2`, to: String.raw`I_{20} = j4\cdot(-j1.5) = 6\text{ A}`, why: String.raw`$j\cdot(-j) = 1$.` },
              { kind: 'calc', label: String.raw`$S_{20} = V_2 I_{20}^*$`, from: String.raw`S_{20} = V_2\,I_{20}^*`, to: String.raw`S_{20} = (-j1.5)\cdot 6 = -j9\text{ VA}`, why: 'Real current, so no conjugate change.' },
              { kind: 'result', label: 'Imaginary part', to: String.raw`Q_{20} = -9\text{ var}`, why: String.raw`The capacitor delivers 9 var. Check at bus 2: $S_{21} + S_{23} + S_{20} = j6 + j3 - j9 = 0$, with $S_{23} = (-j1.5)(-2) = j3$.` },
            ] },
          ] },
      ],
    },
    {
      id: 'a2-mixed-sources',
      title: 'Problem 2 — Two DC voltage sources and a middle node',
      difficulty: 'core',
      examples: ['mixed-sources'],
      statement: String.raw`<p>Layout of the second figure in the lesson "Voltage and current sources together" (battery $V_1$ at node 1, $R_{12}$, node 2 with $R_{20}$ to ground, $R_{23}$, battery $V_3$ at node 3): $V_1 = 10$ V, $V_3 = 6$ V, $R_{12} = 0.5\ \Omega$, $R_{23} = 0.5\ \Omega$, $R_{20} = 0.25\ \Omega$. Branch currents are positive from the lower to the higher node number ($I_{12}$ from 1 to 2, $I_{23}$ from 2 to 3).</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`$Y_{22}$ in S.`, kind: 'numeric', answer: '8', tol: 0.01,
          hints: ['Rule 1: all branches ending at node 2.', String.raw`$Y_{22} = 1/R_{12} + 1/R_{23} + 1/R_{20}$.`, String.raw`$2 + 2 + 4$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add the three conductances at node 2.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Rule 1 at node 2', from: String.raw`Y_{22} = \frac{1}{R_{12}} + \frac{1}{R_{23}} + \frac{1}{R_{20}}`, to: String.raw`Y_{22} = \frac{1}{0.5} + \frac{1}{0.5} + \frac{1}{0.25}`, why: 'DC: admittance = conductance = 1/R.' },
              { kind: 'result', label: String.raw`$2 + 2 + 4$`, to: String.raw`Y_{22} = 8\text{ S}`, why: String.raw`Also $Y_{21} = -2$ S, $Y_{23} = -2$ S.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`$V_2$ in V.`, kind: 'numeric', answer: '4', tol: 0.01,
          hints: [String.raw`Group A is node 2 alone, so $\mathbf Y_{AA}^{-1} = 1/Y_{22}$.`, String.raw`$V_2 = (I_2 - Y_{21}V_1 - Y_{23}V_3)/Y_{22}$ with $I_2 = 0$.`, String.raw`$r_2 = 0 + 2\cdot 10 + 2\cdot 6 = 32$ A.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We apply $V_A = Y_{AA}^{-1}(I_A - Y_{AB}V_B)$ with 1 × 1 $Y_{AA}$.</p>` },
            { type: 'derive', colors: { B: 2, A: 1 }, steps: [
              { kind: 'sub', label: 'Right-hand side', from: String.raw`r_2 = I_2 - Y_{21}\,\T{B-x}{V_1} - Y_{23}\,\T{B-y}{V_3}\qquad V_1 = \T{B-1}{10},\ V_3 = \T{B-2}{6}`, to: String.raw`r_2 = 0 - (-2)\cdot\T{B-1}{10} - (-2)\cdot\T{B-2}{6}`, arrows: { 'B-1': '', 'B-2': '' }, why: 'No source at node 2.' },
              { kind: 'calc', label: String.raw`$20 + 12$`, to: String.raw`r_2 = 32\text{ A}`, why: 'Minus times minus is plus.' },
              { kind: 'result', label: String.raw`$V_2 = r_2/Y_{22}$`, to: String.raw`\T{A-1}{V_2} = \frac{32}{8} = 4\text{ V}`, why: 'Between the two source voltages, pulled down by the 0.25 Ω to ground.' },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`$I_{23}$ in A (positive from node 2 to node 3).`, kind: 'numeric', answer: '-4', tol: 0.01,
          hints: [String.raw`Ohm for branch 2–3 with the node voltages.`, String.raw`$I_{23} = (V_2 - V_3)/R_{23}$.`, String.raw`$(4 - 6)/0.5$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use Ohm's law on branch 2–3.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Ohm', from: String.raw`I_{23} = y_{23}\,(V_2 - V_3)`, to: String.raw`I_{23} = 2\,(4 - 6)`, why: String.raw`$y_{23} = 1/0.5 = 2$ S.` },
              { kind: 'result', label: String.raw`$2\cdot(-2)$`, to: String.raw`I_{23} = -4\text{ A}`, why: 'Negative: 4 A actually flow from node 3 to node 2.' },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Power $P_{12}$ leaving node 1 into branch 1–2, in W.`, kind: 'numeric', answer: '120', tol: 0.01,
          hints: [String.raw`DC: $P_{12} = V_1 I_{12}$.`, String.raw`$I_{12} = (V_1 - V_2)/R_{12}$.`, String.raw`$I_{12} = 6/0.5 = 12$ A.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find $I_{12}$, then multiply by the voltage at the sending node.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Ohm', from: String.raw`I_{12} = y_{12}\,(V_1 - V_2)`, to: String.raw`I_{12} = 2\,(10 - 4) = 12\text{ A}`, why: String.raw`$y_{12} = 2$ S.` },
              { kind: 'result', label: String.raw`$P_{12} = V_1 I_{12}$`, to: String.raw`P_{12} = 10\cdot 12 = 120\text{ W}`, why: String.raw`At the other end $P_{21} = 4\cdot(-12) = -48$ W; the difference, 72 W $= 12^2\cdot 0.5$, heats $R_{12}$.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Power $P_{32}$ leaving node 3 into branch 2–3, in W.`, kind: 'numeric', answer: '24', tol: 0.01,
          hints: [String.raw`$P_{32} = V_3 I_{32}$ with $I_{32} = -I_{23}$.`, String.raw`From (c), $I_{23} = -4$ A.`, String.raw`$6\cdot 4$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use the current from (c), reversed because we look from node 3.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Current seen from node 3', from: String.raw`I_{32} = -I_{23}`, to: String.raw`I_{32} = 4\text{ A}`, why: String.raw`$-(-4) = 4$.` },
              { kind: 'result', label: String.raw`$P_{32} = V_3 I_{32}$`, to: String.raw`P_{32} = 6\cdot 4 = 24\text{ W}`, why: String.raw`Source 3 delivers 24 W into the branch; $P_{23} = 4\cdot(-4) = -16$ W arrives at node 2, so $R_{23}$ dissipates 8 W.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Current $I_3$ injected by the source at node 3, in A.`, kind: 'numeric', answer: '4', tol: 0.01,
          hints: [String.raw`Bottom block row: $\mathbf I_B = \mathbf Y_{BA}\mathbf V_A + \mathbf Y_{BB}\mathbf V_B$.`, String.raw`For node 3: $I_3 = Y_{32}V_2 + Y_{33}V_3$.`, String.raw`$Y_{32} = -2$ S, $Y_{33} = 2$ S.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use node 3's row of the bottom block.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Row of node 3', from: String.raw`I_3 = Y_{32}V_2 + Y_{33}V_3`, to: String.raw`I_3 = (-2)\cdot 4 + 2\cdot 6`, why: 'Node 3 has only branch 2–3, so $Y_{33} = 2$ S.' },
              { kind: 'result', label: String.raw`$-8 + 12$`, to: String.raw`I_3 = 4\text{ A}`, why: String.raw`Same as $I_{32}$ in (e): everything source 3 injects goes into branch 2–3.` },
            ] },
          ] },
      ],
    },
    {
      id: 'a3-load-flow',
      title: 'Problem 3 — Load flow with constant-power loads',
      difficulty: 'challenge',
      examples: ['load-flow', 'mixed-sources'],
      statement: String.raw`<p>Three buses (per unit). Bus 1 is the source, $V_1 = 1\angle 0^\circ$ pu. Line 1–2: $jX_{12} = j0.25$ pu; line 1–3: $jX_{13} = j0.5$ pu; no line between buses 2 and 3. Constant-power loads: $S_2 = 0.6 + j0.2$ pu at bus 2, $S_3 = 0.2 + j0.1$ pu at bus 3. Model the loads as admittances, starting from $|V_2| = |V_3| = 1$ pu, and iterate. Give voltages to 4 decimals.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Imaginary part of $Y_{11}$ in pu.`, kind: 'numeric', answer: '-6', tol: 0.01,
          hints: ['Rule 1 at bus 1: both lines end there; the source is not an admittance.', String.raw`$y_{12} = 1/(j0.25)$, $y_{13} = 1/(j0.5)$.`, String.raw`$y_{12} = -j4$, $y_{13} = -j2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add the two line admittances at bus 1.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Line admittances', from: String.raw`y = \frac{1}{jX}`, to: String.raw`y_{12} = \frac{1}{j0.25} = -j4,\quad y_{13} = \frac{1}{j0.5} = -j2\text{ pu}`, why: String.raw`$\frac1j = -j$.` },
              { kind: 'result', label: 'Rule 1', to: String.raw`Y_{11} = y_{12} + y_{13} = -j6\text{ pu}`, why: 'No load at bus 1.' },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Imaginary part of $Y_{22}$ in pu, with the load admittance at the flat start.`, kind: 'numeric', answer: '-4.2', tol: 0.01,
          hints: [String.raw`$Y_{22} = y_{12} + y_{L2}$.`, String.raw`$y_{L2} = (P_2 - jQ_2)/1^2$.`, String.raw`$y_{L2} = 0.6 - j0.2$ pu.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We turn the load into an admittance at 1 pu and add it to the line admittance.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Load admittance', from: String.raw`y_{L2} = \frac{P_2 - jQ_2}{|V_2|^2}`, to: String.raw`y_{L2} = \frac{0.6 - j0.2}{1^2} = 0.6 - j0.2\text{ pu}`, why: 'Conjugate of S over the voltage squared.' },
              { kind: 'result', label: 'Rule 1 at bus 2', to: String.raw`Y_{22} = -j4 + 0.6 - j0.2 = 0.6 - j4.2\text{ pu}`, why: String.raw`Likewise $Y_{33} = -j2 + 0.2 - j0.1 = 0.2 - j2.1$ pu, $Y_{23} = 0$.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Round 1: real part of $V_2$ in pu.`, kind: 'numeric', answer: '0.9333', tol: 0.002,
          hints: [String.raw`Buses 2 and 3 are not connected, so $\mathbf Y_{AA}$ is diagonal and bus 2 is solved on its own.`, String.raw`$V_2 = \dfrac{y_{12}V_1}{y_{12} + y_{L2}} = \dfrac{-j4}{0.6 - j4.2}$.`, String.raw`Multiply top and bottom by $0.6 + j4.2$; the bottom becomes $0.36 + 17.64 = 18$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We solve bus 2 alone with $V_2 = y_{12}V_1/(y_{12} + y_{L2})$ and divide by multiplying with the conjugate.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Values', from: String.raw`V_2 = \frac{y_{12}V_1}{y_{12} + y_{L2}}`, to: String.raw`V_2 = \frac{-j4}{0.6 - j4.2}`, why: String.raw`$V_1 = 1$.` },
              { kind: 'calc', label: String.raw`Top and bottom $\times\,(0.6 + j4.2)$`, to: String.raw`V_2 = \frac{-j4\,(0.6 + j4.2)}{0.6^2 + 4.2^2}`, why: 'Makes the bottom real.' },
              { kind: 'calc', label: String.raw`$-j4\cdot 0.6 = -j2.4$, $\ -j4\cdot j4.2 = 16.8$`, to: String.raw`V_2 = \frac{16.8 - j2.4}{18}`, why: String.raw`Bottom: $0.36 + 17.64 = 18$.` },
              { kind: 'result', label: 'Divide', to: String.raw`V_2 = 0.9333 - j0.1333\text{ pu}`, why: String.raw`Real part $0.9333$ pu.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Round 1: imaginary part of $V_2$ in pu.`, kind: 'numeric', answer: '-0.1333', tol: 0.002,
          hints: [String.raw`Same division as in (c).`, String.raw`$V_2 = \frac{16.8 - j2.4}{18}$.`, String.raw`$-2.4/18$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We read the imaginary part of the round-1 result from (c).</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'From (c)', from: String.raw`V_2 = \frac{16.8 - j2.4}{18}`, to: String.raw`\mathrm{Im}\,V_2 = \frac{-2.4}{18}`, why: 'Divide the imaginary part by 18.' },
              { kind: 'result', label: String.raw`$-2.4 \div 18$`, to: String.raw`\mathrm{Im}\,V_2 = -0.1333\text{ pu}`, why: String.raw`$|V_2| = \sqrt{0.9333^2 + 0.1333^2} = 0.9428$ pu.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Round 1: $|V_3|$ in pu.`, kind: 'numeric', answer: '0.9481', tol: 0.002,
          hints: [String.raw`Bus 3 alone: $V_3 = \dfrac{y_{13}V_1}{y_{13} + y_{L3}}$ with $y_{L3} = 0.2 - j0.1$.`, String.raw`$V_3 = \dfrac{-j2}{0.2 - j2.1}$; multiply by $0.2 + j2.1$.`, String.raw`Top $-j2(0.2 + j2.1) = 4.2 - j0.4$, bottom $0.04 + 4.41 = 4.45$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We repeat the round-1 calculation for bus 3.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Values', from: String.raw`V_3 = \frac{y_{13}V_1}{y_{13} + y_{L3}}`, to: String.raw`V_3 = \frac{-j2}{0.2 - j2.1}`, why: String.raw`$y_{13} = -j2$, $y_{L3} = 0.2 - j0.1$.` },
              { kind: 'calc', label: String.raw`Top and bottom $\times\,(0.2 + j2.1)$`, to: String.raw`V_3 = \frac{4.2 - j0.4}{4.45} = 0.9438 - j0.0899\text{ pu}`, why: String.raw`$-j2\cdot j2.1 = 4.2$; $0.2^2 + 2.1^2 = 4.45$.` },
              { kind: 'result', label: 'Magnitude', to: String.raw`|V_3| = \sqrt{0.9438^2 + 0.0899^2} = 0.9481\text{ pu}`, why: 'The weaker line (larger X) gives the larger drop for a smaller load.' },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Round 2: $|V_2|$ in pu.`, kind: 'numeric', answer: '0.9349', tol: 0.002,
          hints: [String.raw`Update the load admittance with $|V_2| = 0.9428$ from round 1.`, String.raw`$y_{L2} = (0.6 - j0.2)/0.9428^2$, then $V_2 = -j4/(-j4 + y_{L2})$.`, String.raw`$0.9428^2 = 0.8889$, so $y_{L2} = 0.675 - j0.225$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We recompute the load admittance with the round-1 voltage and solve bus 2 again.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Updated load admittance', from: String.raw`y_{L2} = \frac{0.6 - j0.2}{|V_2|^2}`, to: String.raw`y_{L2} = \frac{0.6 - j0.2}{0.8889} = 0.675 - j0.225\text{ pu}`, why: String.raw`$|V_2|^2 = 0.9333^2 + 0.1333^2 = 0.8889$.` },
              { kind: 'calc', label: 'Solve bus 2 again', to: String.raw`V_2 = \frac{-j4}{0.675 - j4.225} = \frac{16.9 - j2.7}{18.3063}`, why: String.raw`Same steps: multiply by $0.675 + j4.225$; bottom $0.675^2 + 4.225^2 = 18.3063$.` },
              { kind: 'result', label: 'Divide; magnitude', to: String.raw`V_2 = 0.9232 - j0.1475\text{ pu},\quad |V_2| = 0.9349\text{ pu}`, why: 'Lower than round 1: the larger admittance draws more current. Further rounds settle at 0.9335 pu.' },
            ] },
          ] },
        { label: '(g)', prompt: String.raw`Round 2: $|V_3|$ in pu.`, kind: 'numeric', answer: '0.9421', tol: 0.002,
          hints: [String.raw`Update $y_{L3}$ with $|V_3| = 0.9481$.`, String.raw`$y_{L3} = (0.2 - j0.1)/0.9481^2$.`, String.raw`$0.9481^2 = 0.8989$, so $y_{L3} = 0.2225 - j0.1112$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>Same update for bus 3.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Updated load admittance', from: String.raw`y_{L3} = \frac{0.2 - j0.1}{|V_3|^2}`, to: String.raw`y_{L3} = \frac{0.2 - j0.1}{0.8989} = 0.2225 - j0.1112\text{ pu}`, why: String.raw`$|V_3|^2 = 0.9481^2 = 0.8989$.` },
              { kind: 'calc', label: 'Solve bus 3 again', to: String.raw`V_3 = \frac{-j2}{0.2225 - j2.1112} = \frac{4.2225 - j0.4450}{4.5069}`, why: 'Multiply by the conjugate of the bottom.' },
              { kind: 'result', label: 'Divide; magnitude', to: String.raw`V_3 = 0.9369 - j0.0987\text{ pu},\quad |V_3| = 0.9421\text{ pu}`, why: 'Further rounds settle at 0.9412 pu.' },
            ] },
          ] },
      ],
    },
    {
      id: 'a4-pi-zbus',
      title: 'Problem 4 — π-model lines, the Z-bus and a Live Script',
      difficulty: 'challenge',
      examples: ['ybus-rules', 'current-sources'],
      statement: String.raw`<p>Three buses in a triangle (per unit), every line modelled as a π. Line 1–2: $z = j0.25$, $jB/2 = j0.1$ at each end. Line 2–3: $z = j0.5$, $jB/2 = j0.05$ at each end. Line 1–3: $z = j0.2$, $jB/2 = j0.1$ at each end.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Imaginary part of $Y_{11}$ in pu.`, kind: 'numeric', answer: '-8.8', tol: 0.01,
          hints: ['Rule 1 at bus 1: two series admittances and two shunt halves end there.', String.raw`$y_{12} = 1/(j0.25)$, $y_{13} = 1/(j0.2)$; halves $j0.1$ from each line.`, String.raw`$-j4 - j5 + j0.1 + j0.1$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add everything that ends at bus 1: the series admittances of lines 1–2 and 1–3 and their shunt halves at bus 1.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Series admittances', from: String.raw`y = \frac{1}{z}`, to: String.raw`y_{12} = -j4,\quad y_{23} = -j2,\quad y_{13} = -j5\text{ pu}`, why: String.raw`$\frac{1}{j0.25} = -j4$, $\frac{1}{j0.5} = -j2$, $\frac{1}{j0.2} = -j5$.` },
              { kind: 'calc', label: 'Rule 1 at bus 1', to: String.raw`Y_{11} = -j4 - j5 + j0.1 + j0.1`, why: 'Both lines at bus 1 contribute their series admittance and their shunt half.' },
              { kind: 'result', label: 'Add', to: String.raw`Y_{11} = -j8.8\text{ pu}`, why: String.raw`Imaginary part $-8.8$.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Imaginary part of $Y_{23}$ in pu.`, kind: 'numeric', answer: '2', tol: 0.01,
          hints: ['Rule 2: minus the series admittance between buses 2 and 3.', String.raw`$y_{23} = 1/(j0.5)$.`, String.raw`$Y_{23} = -(-j2)$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>Off the diagonal only the series admittance appears, with a minus sign.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Rule 2', from: String.raw`Y_{23} = -y_{23}`, to: String.raw`Y_{23} = -(-j2)`, why: String.raw`$y_{23} = \frac{1}{j0.5} = -j2$ pu.` },
              { kind: 'result', label: 'Minus times minus', to: String.raw`Y_{23} = j2\text{ pu}`, why: 'The shunt halves never appear off the diagonal.' },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Imaginary part of $Y_{33}$ in pu.`, kind: 'numeric', answer: '-6.85', tol: 0.01,
          hints: ['Rule 1 at bus 3: lines 2–3 and 1–3 end there.', String.raw`$-j2 - j5$ plus the two shunt halves at bus 3.`, String.raw`Halves: $j0.05$ (line 2–3) and $j0.1$ (line 1–3).`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add everything that ends at bus 3.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Rule 1 at bus 3', from: String.raw`Y_{33} = y_{23} + y_{13} + j\tfrac{B_{23}}{2} + j\tfrac{B_{13}}{2}`, to: String.raw`Y_{33} = -j2 - j5 + j0.05 + j0.1`, why: 'Two lines end at bus 3.' },
              { kind: 'result', label: 'Add', to: String.raw`Y_{33} = -j6.85\text{ pu}`, why: String.raw`The full matrix: $\begin{bmatrix} -j8.8 & j4 & j5 \\ j4 & -j5.85 & j2 \\ j5 & j2 & -j6.85 \end{bmatrix}$ pu.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Use MATLAB: imaginary part of the driving-point impedance $Z_{22}$ (from $\mathbf Z = \mathbf Y^{-1}$), in pu.`, kind: 'numeric', answer: '-1.9161', tol: 0.003,
          hints: [String.raw`Type the Y-bus from (a)–(c) into MATLAB and invert it.`, String.raw`<code>Z = inv(Y)</code>, then <code>imag(Z(2,2))</code>.`, String.raw`<code>Y = [-8.8j 4j 5j; 4j -5.85j 2j; 5j 2j -6.85j];</code>`],
          walkthrough: [
            { do: String.raw`Enter the Y-bus: <code>Y = [-8.8j 4j 5j; 4j -5.85j 2j; 5j 2j -6.85j];</code>`, why: 'Entries from (a)–(c) and their symmetric partners; $Y_{22} = -j4 - j2 + j0.1 + j0.05 = -j5.85$.' },
            { do: String.raw`<code>Z = inv(Y)</code> gives $Z_{22} = -j1.9161$ pu.`, why: 'Driving-point impedance: the voltage at bus 2 per unit current injected there.' },
            { do: String.raw`$\mathrm{Im}\,Z_{22} = -1.9161$ pu`, why: 'Negative (capacitive): the only paths to ground are the charging capacitances.' },
          ] },
        { label: '(e)', prompt: String.raw`What does $Z_{22}$ tell you?`, kind: 'choice', choices: ['The impedance of line 1–2', 'The voltage at bus 2 per unit of current injected at bus 2, with no other injections', String.raw`$1/Y_{22}$`, 'The sum of the impedances of the lines at bus 2'], answer: 1,
          hints: [String.raw`Read $\mathbf V = \mathbf Z\mathbf I$ with only $I_2 \neq 0$.`, String.raw`Then $V_2 = Z_{22}I_2$.`],
          solution: String.raw`With only $I_2$ injected, $V_2 = Z_{22}I_2$: $Z_{22}$ is the driving-point impedance. It is not $1/Y_{22}$ ($1/(-j5.85) = j0.171$, while $Z_{22} = -j1.916$).` },
        { label: '(f)', prompt: String.raw`Write a Live Script that builds $\mathbf Y = \mathbf C\,\mathbf Y_{\text{prim}}\mathbf C^{T}$ (three series elements, plus one shunt element per bus holding the sum of its shunt halves), checks it against your hand entries, computes $\mathbf Z = \mathbf Y^{-1}$, and states the voltage change at bus 2 when a current of 0.1 pu is injected there.`, kind: 'writeup' },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 4 (Attempted)' },
        { type: 'text', content: 'We list six primitive elements: series elements 1 (line 1-2), 2 (line 2-3), 3 (line 1-3), and shunt elements 4, 5, 6 at buses 1, 2, 3, each holding the sum of the shunt halves at that bus.' },
        { type: 'equation', content: String.raw`y_4 = j0.1 + j0.1 = j0.2,\quad y_5 = j0.1 + j0.05 = j0.15,\quad y_6 = j0.05 + j0.1 = j0.15` },
        { type: 'text', content: 'The connectivity matrix has one row per bus and one column per element: +1 where the element leaves the bus, -1 where it enters. Then the Y-bus follows from' },
        { type: 'equation', content: String.raw`\mathbf Y = \mathbf C\,\mathbf Y_{\text{prim}}\,\mathbf C^{T}` },
        { type: 'code', content: `y = [1/0.25j, 1/0.5j, 1/0.2j, 0.2j, 0.15j, 0.15j];   % element admittances (pu)
Yprim = eye(6).*y;                                  % on the diagonal
C = [ 1  0  1  1  0  0;
     -1  1  0  0  1  0;
      0 -1 -1  0  0  1];
Y = C*Yprim*C'` },
        { type: 'text', content: 'This reproduces the hand entries: $Y_{11} = -j8.8$, $Y_{22} = -j5.85$, $Y_{33} = -j6.85$, $Y_{12} = j4$, $Y_{23} = j2$, $Y_{13} = j5$. Inverting gives the nodal impedance matrix:' },
        { type: 'code', content: `Z = inv(Y)
dV2 = Z(2,2)*0.1      % voltage change at bus 2 for 0.1 pu injected there` },
        { type: 'text', content: '$Z_{22} = -j1.916$ pu, so injecting 0.1 pu at bus 2 changes its voltage by $Z_{22}\\cdot 0.1 = -j0.192$ pu. $Z$ has no zeros: a current injected at any bus changes the voltage at every bus.' },
      ],
    },
  ],
};
