// Electrical engineering course (EE.EES.300) — three-phase systems and per-unit values. Lecture 2, Exercise 2.2.

const STAR_DELTA_SVG = String.raw`<svg viewBox="0 0 460 205" role="img" aria-label="Left: a star connection, three impedances ZY from the terminals A, B and C to a common neutral point N. Right: a delta connection, three impedances Z-delta along the sides of a triangle between A, B and C.">
  <g transform="rotate(0 110 105)"><path class="sch" d="M110 105 V81 M110 45 V20"/><rect class="sch" x="102" y="45" width="16" height="36"/></g>
  <g transform="rotate(120 110 105)"><path class="sch" d="M110 105 V81 M110 45 V20"/><rect class="sch" x="102" y="45" width="16" height="36"/></g>
  <g transform="rotate(240 110 105)"><path class="sch" d="M110 105 V81 M110 45 V20"/><rect class="sch" x="102" y="45" width="16" height="36"/></g>
  <circle class="sch" cx="110" cy="20" r="3"/><circle class="sch" cx="183.6" cy="147.5" r="3"/><circle class="sch" cx="36.4" cy="147.5" r="3"/>
  <text class="sch-t" x="104" y="13">A</text><text class="sch-t" x="16" y="163">B</text><text class="sch-t" x="190" y="163">C</text>
  <text class="sch-t" x="118" y="118">N</text><text class="sch-t" x="124" y="68">ZY</text>
  <text class="sch-m" x="20" y="195">star: U = √3·UP, IL = IP</text>
  <path class="sch" d="M330 20 L301.5 69.4 M283.5 100.6 L255 150 L312 150 M348 150 L405 150 L376.5 100.6 M358.5 69.4 L330 20"/>
  <rect class="sch" x="274.5" y="77" width="36" height="16" transform="rotate(120 292.5 85)"/>
  <rect class="sch" x="312" y="142" width="36" height="16"/>
  <rect class="sch" x="349.5" y="77" width="36" height="16" transform="rotate(60 367.5 85)"/>
  <circle class="sch" cx="330" cy="20" r="3"/><circle class="sch" cx="255" cy="150" r="3"/><circle class="sch" cx="405" cy="150" r="3"/>
  <text class="sch-t" x="324" y="13">A</text><text class="sch-t" x="238" y="163">B</text><text class="sch-t" x="410" y="163">C</text>
  <text class="sch-t" x="320" y="176">ZΔ</text>
  <text class="sch-m" x="250" y="195">delta: U = UP, IL = √3·IP</text>
</svg>`;

const ZONES_SVG = String.raw`<svg viewBox="0 0 470 150" role="img" aria-label="One-line diagram: generator G on bus 1, step-up transformer T1 11/132 kV, transmission line, step-down transformer T2 132/33 kV, bus 2 with a load. Dashed lines through the transformers divide it into three voltage zones with base voltages 11 kV, 132 kV and 33 kV.">
  <circle class="sch" cx="30" cy="70" r="16"/><text class="sch-t" x="24" y="75">~</text>
  <path class="sch" d="M46 70 H70 M70 70 H105 M139 70 H300 M334 70 H360 M360 70 H395"/>
  <path class="sch" style="stroke-width:5" d="M70 45 V95 M360 45 V95"/>
  <circle class="sch" cx="115" cy="70" r="10"/><circle class="sch" cx="129" cy="70" r="10"/>
  <circle class="sch" cx="310" cy="70" r="10"/><circle class="sch" cx="324" cy="70" r="10"/>
  <polygon class="fa" points="395,63 409,70 395,77"/>
  <path class="dim" style="stroke-dasharray:5 4" d="M122 22 V128 M317 22 V128"/>
  <text class="sch-t" x="22" y="40">G</text><text class="sch-t" x="96" y="44">T1</text><text class="sch-t" x="300" y="44">T2</text>
  <text class="sch-m" x="84" y="102">11/132 kV</text><text class="sch-m" x="282" y="102">132/33 kV</text>
  <text class="sch-t" x="200" y="62">line</text><text class="sch-t" x="414" y="75">load</text>
  <text class="ca" x="18" y="142" style="font-size:13px">Ubase = 11 kV</text>
  <text class="cb" x="176" y="142" style="font-size:13px">Ubase = 132 kV</text>
  <text class="cc" x="338" y="142" style="font-size:13px">Ubase = 33 kV</text>
</svg>`;

const SYSTEM_SVG = String.raw`<svg viewBox="0 0 470 175" role="img" aria-label="One-line diagram of the worked example: generators G1 and G2 on bus 1, step-up transformer T1 11/66 kV, a 66 kV line, step-down transformer T2 66/11 kV, and the point of common coupling PCC with an induction motor M.">
  <circle class="sch" cx="30" cy="45" r="15"/><text class="sch-t" x="24" y="50">~</text>
  <circle class="sch" cx="30" cy="115" r="15"/><text class="sch-t" x="24" y="120">~</text>
  <path class="sch" d="M45 45 H70 M45 115 H70 M70 80 H100 M134 80 H290 M324 80 H350 M350 80 H392"/>
  <path class="sch" style="stroke-width:5" d="M70 30 V130 M350 40 V120"/>
  <circle class="sch" cx="110" cy="80" r="10"/><circle class="sch" cx="124" cy="80" r="10"/>
  <circle class="sch" cx="300" cy="80" r="10"/><circle class="sch" cx="314" cy="80" r="10"/>
  <circle class="sch" cx="408" cy="80" r="16"/><text class="sch-t" x="401" y="85">M</text>
  <text class="sch-m" x="2" y="22">G1 50 MVA 11 kV 15%</text>
  <text class="sch-m" x="2" y="148">G2 25 MVA 11 kV 15%</text>
  <text class="sch-m" x="88" y="62">T1 100 MVA</text><text class="sch-m" x="88" y="104">11/66 kV, 0.10</text>
  <text class="sch-m" x="170" y="72">line X = 13.068 Ω</text>
  <text class="sch-m" x="272" y="62">T2 50 MVA</text><text class="sch-m" x="270" y="104">66/11 kV, 0.06</text>
  <text class="sch-t" x="338" y="32">PCC</text>
  <text class="sch-m" x="372" y="116">25 MVA</text><text class="sch-m" x="372" y="130">10 kV, 20%</text>
</svg>`;

const IMPEDANCE_SVG = String.raw`<svg viewBox="0 0 470 175" role="img" aria-label="Impedance diagram in per unit: generator branches j0.30 and j0.60 with their EMFs between the reference and bus 1, then j0.10, j0.30 and j0.12 in series to the PCC, and the motor 3.239 + j0.661 from the PCC to the reference.">
  <path class="sch" d="M30 150 V137 M30 113 V100 M30 70 V40 H90 M90 150 V137 M90 113 V100 M90 70 V40 M90 40 H115 M155 40 H180 M240 40 H262 M302 40 H360 V65 M360 115 V150 M30 150 H360"/>
  <circle class="sch" cx="30" cy="125" r="12"/><text class="sch-t" x="24" y="130">~</text>
  <circle class="sch" cx="90" cy="125" r="12"/><text class="sch-t" x="84" y="130">~</text>
  <rect class="sch" x="22" y="70" width="16" height="30"/><rect class="sch" x="82" y="70" width="16" height="30"/>
  <rect class="sch" x="115" y="32" width="40" height="16"/><rect class="sch" x="180" y="32" width="60" height="16"/><rect class="sch" x="262" y="32" width="40" height="16"/>
  <rect class="sch" x="352" y="65" width="16" height="50"/>
  <circle cx="360" cy="40" r="4" style="fill:var(--text)"/>
  <text class="sch-m" x="42" y="90">j0.30</text><text class="sch-m" x="102" y="90">j0.60</text>
  <text class="sch-m" x="117" y="25">T1 j0.10</text><text class="sch-m" x="186" y="25">line j0.30</text><text class="sch-m" x="262" y="25">T2 j0.12</text>
  <text class="sch-t" x="346" y="25">PCC</text>
  <text class="sch-m" x="374" y="88">M</text><text class="sch-m" x="374" y="102">3.239 + j0.661</text>
  <text class="sch-m" x="160" y="168">reference (neutral)</text>
</svg>`;

const IMP_TRIANGLE_SVG = String.raw`<svg viewBox="0 0 300 170" role="img" aria-label="Impedance triangle: R along the bottom, X straight up at its right end, the magnitude of Z as the hypotenuse; so Z squared equals R squared plus X squared.">
  <path class="sa" style="stroke-width:2.5;fill:none" d="M40 140 H200"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M200 140 V20"/>
  <path class="sc" style="stroke-width:2.5;fill:none" d="M40 140 L200 20"/>
  <path class="sch" style="stroke-width:1" d="M188 140 V128 H200"/>
  <text class="ca" x="112" y="160" style="font-size:13px">R</text>
  <text class="cb" x="208" y="85" style="font-size:13px">X</text>
  <text class="cc" x="92" y="72" style="font-size:13px">|Z|</text>
</svg>`;

export default {
  id: 'ee-three-phase',
  number: 5,
  part: 'ee-grid',
  title: 'Three-phase systems and per-unit values',
  summary: 'Balanced three-phase voltages, line-to-line voltage √3 × phase at +30°, star and delta connections, three-phase power P = √3 U I cos φ (constant instantaneous total), the single-line equivalent with Z_Y = Z_Δ/3, and the per-unit system: base quantities, Z_base = U_base²/S_base, change of base, base voltages through transformer ratios, induction motors as R + jX, impedance diagrams, Thévenin impedance at a bus and load voltage dependence.',
  intro: String.raw`<p>The power grid is three-phase: three sinusoidal voltages of equal size, shifted by $120^\circ$. This module shows why that is so convenient (the total power is constant and the voltages sum to zero), how to reduce a balanced three-phase circuit to one phase, and how engineers avoid juggling volts across transformers by working in <b>per unit</b>.</p>
<p>It follows lecture 2 (three-phase systems, one-line diagram, per-unit system and impedance diagram, load models) and exercise 2.2 (per-unit impedances of generators, transformers, a line and induction motors, the impedance diagram and the Thévenin impedance at the point of common coupling).</p>`,
  lessons: [
    {
      id: 'three-phase-voltages',
      title: 'Three-phase voltages, star and delta',
      blocks: [
        /* 0 */ { type: 'text', html: String.raw`<p>A three-phase generator has three identical coils placed $120^\circ$ apart, so it produces three voltages of equal rms value $V$ and frequency, shifted by $120^\circ$. In phasor form (ABC sequence, $\mathbf V_a$ as reference): $\mathbf V_a = V\angle0^\circ$, $\mathbf V_b = V\angle-120^\circ$, $\mathbf V_c = V\angle120^\circ$.</p>` },
        /* 1 */ { type: 'widget', name: 'phasor', config: { title: 'A balanced three-phase set: the phasors close into a triangle, so their sum is zero', phasors: [{ amp: 1, phase: 0, label: '\\mathbf V_a' }, { amp: 1, phase: -120, label: '\\mathbf V_b' }, { amp: 1, phase: 120, label: '\\mathbf V_c' }], showSum: true } },
        /* 2 */ { type: 'callout', kind: 'def', title: 'Balanced three-phase voltages', html: String.raw`<p>With the operator $a = 1\angle120^\circ$: $\mathbf V_b = a^2\mathbf V_a$, $\mathbf V_c = a\,\mathbf V_a$ and $\mathbf V_a + \mathbf V_b + \mathbf V_c = 0$. The voltages between lines (line-to-line, or simply line voltages) are $\mathbf V_{ab} = \mathbf V_a - \mathbf V_b$, $\mathbf V_{bc}$, $\mathbf V_{ca}$: they are $\sqrt3$ times larger and lead the phase voltages by $30^\circ$. In Finland: 230 V phase, 400 V line-to-line.</p>` },
        /* 3 */ { type: 'refresher', title: String.raw`$1\angle\pm120^\circ$ in rectangular form`, html: String.raw`<p>$1\angle120^\circ = \cos120^\circ + j\sin120^\circ = -0.5 + j\,0.866$ and $1\angle-120^\circ = -0.5 - j\,0.866$ (with $0.866 = \frac{\sqrt3}{2}$). Subtracting a bracket flips the sign of every term inside it.</p>` },
        /* 4 */ { type: 'derive', symbolic: true, title: String.raw`Line-to-line voltage: $\mathbf V_{ab} = \mathbf V_a - \mathbf V_b$`, colors: { a: 1, b: 2 }, steps: [
          { kind: 'sub', label: 'Insert the phase voltages',
            from: String.raw`\mathbf V_{ab}=\T{a-1}{\mathbf V_a}-\T{b-1}{\mathbf V_b}\qquad \mathbf V_a=\T{a-2}{V\angle0^\circ},\ \mathbf V_b=\T{b-2}{V\angle-120^\circ}`,
            to: String.raw`\mathbf V_{ab}=\T{a-2}{V\angle0^\circ}-\T{b-2}{V\angle-120^\circ}`, arrows: { 'a-2': 'Va', 'b-2': 'Vb' },
            why: String.raw`The voltage from line a to line b is the difference of the two phase voltages (both measured from the neutral).` },
          { kind: 'sub', label: String.raw`Rectangular: $1\angle-120^\circ=-0.5-j\,0.866$`,
            to: String.raw`\mathbf V_{ab}=\T{a-3}{V}-\T{b-3}{(-0.5V-j\,0.866V)}`, map: { 'a-2': 'a-3', 'b-2': 'b-3' }, arrows: { 'b-2': '−0.5 − j0.866' },
            why: String.raw`Subtraction is easy in rectangular form. $V\angle0^\circ$ is just $V$.` },
          { kind: 'expand', label: 'The minus sign flips both signs in the bracket',
            from: String.raw`\mathbf V_{ab}=V-(\T{b-1}{-0.5V}\T{b-2}{-j\,0.866V})`,
            to: String.raw`\mathbf V_{ab}=V\T{b-1}{+0.5V}\T{b-2}{+j\,0.866V}`,
            why: String.raw`$-(-0.5V) = +0.5V$ and $-(-j\,0.866V) = +j\,0.866V$.` },
          { kind: 'calc', label: String.raw`$V+0.5V=1.5V$`, to: String.raw`\mathbf V_{ab}=1.5V+j\,0.866V`, why: String.raw`Collect the real parts.` },
          { kind: 'calc', label: 'Magnitude', from: String.raw`|\mathbf V_{ab}|=\sqrt{(1.5V)^2+(0.866V)^2}`, to: String.raw`|\mathbf V_{ab}|=\sqrt{2.25+0.75}\;V=\sqrt3\,V`, why: String.raw`$1.5^2 = 2.25$ and $0.866^2 = 0.75$; together exactly 3.` },
          { kind: 'calc', label: 'Angle', from: String.raw`\theta_{ab}=\arctan\frac{0.866V}{1.5V}`, to: String.raw`\theta_{ab}=\arctan0.577=30^\circ`, why: String.raw`$V$ cancels in the ratio, and $\tan30^\circ = 0.577$.` },
          { kind: 'result', label: 'Line-to-line voltage', to: String.raw`\mathbf V_{ab}=\sqrt3\,V\angle30^\circ`,
            why: String.raw`$\sqrt3$ times the phase voltage, $30^\circ$ ahead of $\mathbf V_a$. In the same way $\mathbf V_{bc} = \sqrt3\,V\angle-90^\circ$ and $\mathbf V_{ca} = \sqrt3\,V\angle150^\circ$.` },
        ] },
        /* 5 */ { type: 'derive', title: String.raw`With numbers: $V = 230$ V`, given: String.raw`\T{V-0}{V}=230\text{ V}`, colors: { V: 1 }, steps: [
          { kind: 'sub', label: 'Put the phase voltage in', from: String.raw`\mathbf V_{ab}=\sqrt3\,\T{V-x}{V}\angle30^\circ\qquad V=\T{V-1}{230}`, to: String.raw`\mathbf V_{ab}=\sqrt3\cdot\T{V-1}{230}\angle30^\circ`, arrows: { 'V-1': 'V = 230 V' },
            why: String.raw`The Finnish low-voltage network.` },
          { kind: 'calc', label: String.raw`$1.732\cdot230$`, to: String.raw`\mathbf V_{ab}=398.4\angle30^\circ\text{ V}\approx400\text{ V}`, why: String.raw`That is the "400 V" of a three-phase socket.` },
          { kind: 'check', label: 'Directly in rectangular form', from: String.raw`\mathbf V_a-\mathbf V_b=230-(-115-j\,199.2)`, to: String.raw`345+j\,199.2,\quad \sqrt{345^2+199.2^2}=398.4\text{ V}\ \checkmark`,
            why: String.raw`$0.5\cdot230 = 115$ and $0.866\cdot230 = 199.2$.` },
        ] },
        /* 6 */ { type: 'figure', svg: STAR_DELTA_SVG, caption: String.raw`Star (Y) and delta (Δ) connections of three impedances.` },
        /* 7 */ { type: 'table', head: ['', 'star (Y)', 'delta (Δ)'], rows: [
          ['voltage across one impedance', String.raw`$U_P = U/\sqrt3$`, String.raw`$U_P = U$`],
          ['line current', String.raw`$I_L = I_P$`, String.raw`$I_L = \sqrt3\,I_P$`],
          ['neutral wire', String.raw`possible (4-wire), $I_n = 0$ when balanced`, 'none'],
        ] },
        /* 8 */ { type: 'guided', title: 'Your turn: line voltages and a delta current', problem: String.raw`A star-connected generator has phase voltage $V = 6.35$ kV. It feeds a balanced delta-connected load in which each impedance carries $I_P = 10$ A.`, steps: [
          { prompt: String.raw`<b>Magnitude.</b> $|\mathbf V_{ab}| = \sqrt3\,V$ in kV:`, ask: { kind: 'numeric', answer: 'sqrt(3)*6.35', tol: 0.01, label: '|Vab| =' }, hint: String.raw`$1.732\cdot6.35$.`, reveal: String.raw`$|\mathbf V_{ab}| = 11.0$ kV: an "11 kV" network.` },
          { prompt: String.raw`<b>Angle of $\mathbf V_{ab}$</b> in degrees ($\mathbf V_a$ at $0^\circ$):`, ask: { kind: 'numeric', answer: '30', label: 'angle =' }, hint: String.raw`Line-to-line leads the phase voltage by $30^\circ$.`, reveal: String.raw`$\mathbf V_{ab} = 11.0\angle30^\circ$ kV.` },
          { prompt: String.raw`<b>Angle of $\mathbf V_{bc}$</b> in degrees: it leads $\mathbf V_b$ (at $-120^\circ$) by $30^\circ$.`, ask: { kind: 'numeric', answer: '-90', alsoAccept: ['270'], label: 'angle =' }, hint: String.raw`$-120^\circ + 30^\circ$.`, reveal: String.raw`$\mathbf V_{bc} = 11.0\angle-90^\circ$ kV (the same as $\angle270^\circ$).` },
          { prompt: String.raw`<b>Delta load.</b> The line current is $I_L = \sqrt3\,I_P$. In A:`, ask: { kind: 'numeric', answer: 'sqrt(3)*10', tol: 0.01, label: 'IL =' }, hint: String.raw`Each line feeds two impedances of the delta.`, reveal: String.raw`$I_L = 1.732\cdot10 = 17.32$ A.` },
        ], finale: String.raw`Star multiplies the <i>voltage</i> by $\sqrt3$ between lines, delta multiplies the <i>current</i> by $\sqrt3$ in the lines.` },
        /* 9 */ { type: 'quiz', question: String.raw`The line-to-line voltage of a low-voltage network is 400 V. What is the phase (line-to-neutral) voltage?`, choices: ['400 V', '231 V', '693 V', '133 V'], answer: 1,
          explain: String.raw`$U_P = U/\sqrt3 = 400/1.732 = 231$ V (the nominal 230 V).` },
      ],
      lecture: [
        { say: 'Almost all electrical energy is generated, transmitted and used as three-phase. In this lesson you will see what three-phase means as phasors, and how the voltage between two lines, U, is related to the voltage of one phase, U P.',
          show: { type: 'board', title: 'Today', tex: String.raw`U_P = 230\text{ V} \;\longrightarrow\; U = \sqrt3\cdot230 \approx 400\text{ V}` } },
        { say: 'A generator has three identical coils, 120 degrees apart. Each produces a sinusoidal voltage of the same magnitude, V; the three are shifted by 120 degrees.', clear: true,
          show: { type: 'board', title: 'Three phases', tex: String.raw`\mathbf V_a = V\angle0^\circ,\quad \mathbf V_b = V\angle-120^\circ,\quad \mathbf V_c = V\angle120^\circ` } },
        { say: 'Here are the three phasors: the voltage of phase a, V a, at 0 degrees, the voltage of phase b, V b, at minus 120, and the voltage of phase c, V c, at plus 120. Placed tip to tail, they close into a triangle: the sum is exactly zero. On the right, at every instant the three waves add to zero.', show: 1 },
        { say: 'The course writes this with the operator a, which is 1 at an angle of 120 degrees. The voltage of phase b, V b, is a squared times the voltage of phase a, V a, and the voltage of phase c, V c, is a times V a. The three sum to zero.', clear: true, show: { type: 'board', title: 'Balanced set', tex: String.raw`\mathbf V_b = a^2\mathbf V_a,\quad \mathbf V_c = a\,\mathbf V_a,\quad \mathbf V_a + \mathbf V_b + \mathbf V_c = 0` } },
        { say: 'The voltage between two lines is the difference of two phase voltages. The line-to-line voltage from a to b, V a b, is equal to the voltage of phase a, V a, minus the voltage of phase b, V b. The claim: it is root 3 times bigger and 30 degrees ahead.',
          show: { type: 'board', title: 'Line-to-line voltage', tex: String.raw`\mathbf V_{ab} = \mathbf V_a - \mathbf V_b`, html: 'claim: √3 times bigger, 30° ahead' } },
        { say: 'One tool: 1 at minus 120 degrees is minus 0.5 minus j 0.866 in rectangular form.', show: { type: 'board', tex: String.raw`1\angle-120^\circ = -0.5 - j\,0.866` } },
        { say: 'Start from the line-to-line voltage V a b: the voltage of phase a, V a, minus the voltage of phase b, V b. Insert the two phase voltages.', clear: true, show: 4, step: 0,
          moves: { 'a-2': 'The magnitude V at 0 degrees replaces the voltage of phase a, V a.', 'b-2': 'The magnitude V at minus 120 degrees replaces the voltage of phase b, V b.' } },
        { say: 'Switch to rectangular form, where subtraction is easy.', step: 1,
          moves: { 'b-2': 'The magnitude V at minus 120 degrees becomes minus 0.5 V minus j 0.866 V, in brackets.' } },
        { say: 'The minus in front of the bracket flips both signs inside it.', step: 2 },
        { say: 'The magnitude V plus 0.5 V is 1.5 V. So the line-to-line voltage V a b is 1.5 V plus j 0.866 V.', step: 3 },
        { say: 'The magnitude of V a b: 1.5 squared is 2.25, 0.866 squared is 0.75, together 3. So the magnitude of V a b is the square root of 3, times the magnitude V.', step: 4 },
        { say: 'The angle theta a b: the arc tangent of 0.866 over 1.5, which is 30 degrees.', step: 5 },
        { say: 'So the line-to-line voltage V a b is root 3 times the magnitude V, at 30 degrees. The other two follow by symmetry: the voltage from b to c, V b c, at minus 90, and the voltage from c to a, V c a, at 150 degrees.', step: 6 },
        { say: 'With numbers: a phase voltage V of 230 volts.', clear: true, show: 5, step: 0, moves: { 'V-1': '230 volts replaces the phase voltage V.' } },
        { say: 'Root 3 times 230 is 398.4 volts, the 400 volts of a three-phase socket.', step: 1 },
        { say: 'Check in rectangular form: 345 plus j 199.2, and its magnitude is 398.4 volts again.', step: 2 },
        { say: 'Loads are connected in one of two ways. In star, each impedance, Z Y, sits between a line and the neutral point N. In delta, each impedance, Z delta, sits between two lines.', clear: true, show: 6 },
        { say: 'So in star, each impedance sees the phase voltage U P, and the line current I L flows straight through it. In delta, each impedance sees the full line voltage U, and each line current I L is root 3 times the phase current I P, the current in one impedance.', show: 7 },
        { say: 'Your turn: a 6.35 kilovolt phase voltage V, and a delta load.', clear: true, show: 8 },
        { say: 'Good. The line voltage V a b is 11 kilovolts at 30 degrees, the line voltage from b to c, V b c, sits at minus 90 degrees, and the delta line current I L is 17.3 amps.' },
        { say: 'A quick one about the low-voltage network.', show: 9 },
        { say: 'Right: 400 over root 3 is 231 volts, the familiar 230 volts.' },
        { say: 'To sum up: three equal phasors 120 degrees apart, summing to zero. Line-to-line voltage V a b is root 3 times the phase voltage V, 30 degrees ahead.', clear: true, show: { type: 'board', title: 'Three-phase voltages', tex: String.raw`\mathbf V_{ab} = \sqrt3\,V\angle30^\circ,\qquad \text{Y: } U = \sqrt3\,U_P,\quad \Delta: I_L = \sqrt3\,I_P` } },
      ],
    },
    {
      id: 'three-phase-power',
      title: 'Three-phase power and the single-line equivalent',
      blocks: [
        /* 0 */ { type: 'widget', name: 'plot', config: {
          title: 'Power in the three phases (V I = 1 per phase) and their total',
          functions: [
            { expr: 'cos(phi*pi/180) + cos(4*pi*x/20 - phi*pi/180)', label: '$p_a$' },
            { expr: 'cos(phi*pi/180) + cos(4*pi*x/20 - 4*pi/3 - phi*pi/180)', label: '$p_b$' },
            { expr: 'cos(phi*pi/180) + cos(4*pi*x/20 - 8*pi/3 - phi*pi/180)', label: '$p_c$' },
            { expr: '3*cos(phi*pi/180) + cos(4*pi*x/20 - phi*pi/180) + cos(4*pi*x/20 - 4*pi/3 - phi*pi/180) + cos(4*pi*x/20 - 8*pi/3 - phi*pi/180)', label: '$p_a+p_b+p_c$' },
          ],
          params: { phi: { min: 0, max: 90, value: 30, step: 1, label: '$\\varphi$ (degrees)' } },
          xlim: [0, 20], ylim: [-1.2, 3.4],
          xlabel: 't (ms)', ylabel: 'per unit',
          readout: 'Total: $3VI\\cos\\varphi = {{3*cos(phi*pi/180)}}$, the same at every instant.',
        } },
        /* 1 */ { type: 'callout', kind: 'def', title: 'Balanced three-phase power', html: String.raw`<p>Each phase delivers $U_P I_P\cos\varphi$, so $P = 3U_P I_P\cos\varphi$. In terms of the line-to-line voltage $U$ and the line current $I$ (star or delta alike):</p>$$P = \sqrt3\,U I\cos\varphi,\qquad Q = \sqrt3\,U I\sin\varphi,\qquad |S| = \sqrt3\,U I.$$<p>The double-frequency parts of the three phases cancel, so the total instantaneous power is constant. The formulas hold only for a balanced (symmetrical) load.</p>` },
        /* 2 */ { type: 'derive', symbolic: true, title: String.raw`From $3U_PI_P\cos\varphi$ to $\sqrt3\,UI\cos\varphi$ (star)`, colors: { Up: 1, Ip: 2, k: 8 }, steps: [
          { kind: 'sub', label: String.raw`Star: $U_P=U/\sqrt3$, $I_P=I$`,
            from: String.raw`P=3\,\T{Up-1}{U_P}\,\T{Ip-1}{I_P}\cos\varphi\qquad U_P=\T{Up-2}{\frac{U}{\sqrt3}},\ I_P=\T{Ip-2}{I}`,
            to: String.raw`P=3\cdot\T{Up-2}{\frac{U}{\sqrt3}}\cdot\T{Ip-2}{I}\cos\varphi`, arrows: { 'Up-2': 'UP = U/√3', 'Ip-2': 'IP = I' },
            why: String.raw`Three equal phases, each $U_PI_P\cos\varphi$. Line quantities are what we measure, so we replace the phase ones.` },
          { kind: 'factor', label: 'Numbers together', from: String.raw`P=\T{k-1}{3}\cdot\frac{U}{\T{k-2}{\sqrt3}}\cdot I\cos\varphi`, to: String.raw`P=\frac{\T{k-1}{3}}{\T{k-2}{\sqrt3}}\,U\,I\cos\varphi`, arrows: { 'k-1': 'numbers together' },
            why: String.raw`$3\cdot\frac{U}{\sqrt3} = \frac{3}{\sqrt3}\cdot U$: the same product, regrouped.` },
          { kind: 'calc', label: String.raw`$\frac{3}{\sqrt3}=\sqrt3$`, from: String.raw`P=\T{k-3}{\frac{3}{\sqrt3}}\,U\,I\cos\varphi`, to: String.raw`P=\T{k-3}{\sqrt3}\,U\,I\cos\varphi`,
            why: String.raw`$3 = \sqrt3\cdot\sqrt3$, so one $\sqrt3$ cancels.` },
          { kind: 'result', label: 'Delta gives the same formula', to: String.raw`P=\sqrt3\,U\,I\cos\varphi,\quad Q=\sqrt3\,U\,I\sin\varphi,\quad |S|=\sqrt3\,U\,I`,
            why: String.raw`In delta $U_P = U$ and $I_P = I/\sqrt3$: $3\cdot U\cdot\frac{I}{\sqrt3} = \sqrt3\,UI$ again. $\varphi$ is still the angle of one phase impedance.` },
        ] },
        /* 3 */ { type: 'derive', title: String.raw`With numbers: a 400 V motor takes $P = 30$ kW at $\cos\varphi = 0.866$. Line current?`, given: String.raw`\T{P-0}{P}=30\text{ kW},\quad \T{U-0}{U}=400\text{ V},\quad \T{c-0}{\cos\varphi}=0.866`, colors: { P: 5, U: 1, c: 3, k: 8 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: String.raw`\T{P-x}{P}=\sqrt3\,\T{U-x}{U}\,\T{c-x}{\cos\varphi}\,I\qquad P=\T{P-1}{30\,000},\ U=\T{U-1}{400},\ \cos\varphi=\T{c-1}{0.866}`,
            to: String.raw`\T{P-1}{30\,000}=\sqrt3\cdot\T{U-1}{400}\cdot\T{c-1}{0.866}\cdot I`, arrows: { 'P-1': 'P = 30 kW', 'U-1': 'U = 400 V', 'c-1': 'cos φ' },
            why: String.raw`Watts and volts, so the current comes out in amperes. The unknown $I$ is written last.` },
          { kind: 'calc', label: String.raw`$\sqrt3\cdot400\cdot0.866=600$`, from: String.raw`30\,000=\T{k-1}{\sqrt3\cdot400\cdot0.866}\cdot I`, to: String.raw`30\,000=\T{k-1}{600}\,I`,
            why: String.raw`$\sqrt3\cdot0.866 = 1.5$, and $1.5\cdot400 = 600$.` },
          { kind: 'both', label: String.raw`Both sides $\div600$`, to: String.raw`\frac{30\,000}{\T{k-1}{600}}=I`, arrows: { 'k-1': '÷ 600 on both sides' },
            why: String.raw`Dividing both sides by 600 leaves $I$ alone on the right.` },
          { kind: 'calc', label: String.raw`$30\,000\div600$`, to: String.raw`I=50\text{ A}`, why: String.raw`Read from right to left: the line current is 50 A.` },
          { kind: 'check', label: 'Put it back', from: String.raw`P=\sqrt3\,U\,I\cos\varphi`, to: String.raw`\sqrt3\cdot400\cdot50\cdot0.866=30.0\text{ kW}\ \checkmark`,
            why: String.raw`Per phase: $U_P = 230.9$ V, $230.9\cdot50\cdot0.866 = 10.0$ kW, times 3.` },
        ] },
        /* 4 */ { type: 'callout', kind: 'key', title: 'Single-line equivalent', html: String.raw`<p>A balanced circuit is solved for <b>one phase</b>: phase voltage $U/\sqrt3$, line current, one impedance from line to neutral. A delta load is first replaced by its equivalent star, $$Z_Y = \frac{Z_\Delta}{3}.$$ Multiply the one-phase power by 3 for the total.</p>` },
        /* 5 */ { type: 'derive', title: String.raw`A delta load $Z_\Delta = 36 + j27\ \Omega$ on $U = 400$ V`, colors: { U: 1, Z: 5, I: 2 }, steps: [
          { kind: 'calc', label: String.raw`Equivalent star: $Z_Y=Z_\Delta/3$`, from: String.raw`Z_Y=\frac{Z_\Delta}{3}`, to: String.raw`Z_Y=\frac{36+j27}{3}=12+j9=15\angle36.87^\circ\ \Omega`, why: String.raw`Divide real and imaginary parts by 3. The angle stays $36.87^\circ$ (pf 0.8).` },
          { kind: 'calc', label: 'Phase voltage of the single-line equivalent', from: String.raw`U_P=\frac{U}{\sqrt3}`, to: String.raw`U_P=\frac{400}{\sqrt3}=230.9\text{ V}`, why: String.raw`The fictitious star point sits at the neutral.` },
          { kind: 'sub', label: 'Ohm for one phase', from: String.raw`I=\frac{\T{U-1}{U_P}}{\T{Z-1}{|Z_Y|}}\qquad U_P=\T{U-2}{230.9},\ |Z_Y|=\T{Z-2}{15}`, to: String.raw`I=\frac{\T{U-2}{230.9}}{\T{Z-2}{15}}`, arrows: { 'U-2': 'UP', 'Z-2': '|ZY|' },
            why: String.raw`In the equivalent star, the line current flows through $Z_Y$.` },
          { kind: 'calc', label: String.raw`$230.9\div15$`, to: String.raw`I=15.40\text{ A}`, why: String.raw`The line current. Inside the real delta each impedance carries $400/45 = 8.89$ A $= 15.40/\sqrt3$.` },
          { kind: 'calc', label: 'Three phases', from: String.raw`P=3\,R_Y\,I^2`, to: String.raw`P=3\cdot12\cdot15.40^2=8533\text{ W}`, why: String.raw`$R_YI^2$ per phase, times three.` },
          { kind: 'check', label: String.raw`With $\sqrt3\,UI\cos\varphi$`, from: String.raw`P=\sqrt3\,U\,I\cos\varphi`, to: String.raw`\sqrt3\cdot400\cdot15.40\cdot0.8=8533\text{ W}\ \checkmark`, why: String.raw`Both routes agree.` },
        ] },
        /* 6 */ { type: 'guided', title: 'Your turn: a delta load on 690 V', problem: String.raw`A balanced delta load with $Z_\Delta = 48 + j36\ \Omega$ per phase is connected to a $U = 690$ V three-phase supply. Find the line current and the total active power.`, steps: [
          { prompt: String.raw`<b>Equivalent star.</b> $Z_Y = Z_\Delta/3$. Its real part $R_Y$ in Ω:`, ask: { kind: 'numeric', answer: '16', label: 'RY =' }, hint: String.raw`$48/3$ and $36/3$.`, reveal: String.raw`$Z_Y = 16 + j12 = 20\angle36.87^\circ\ \Omega$.` },
          { prompt: String.raw`<b>Phase voltage.</b> $U_P = U/\sqrt3$ in V:`, ask: { kind: 'numeric', answer: '690/sqrt(3)', tol: 0.01, label: 'UP =' }, hint: String.raw`$690/1.732$.`, reveal: String.raw`$U_P = 398.4$ V.` },
          { prompt: String.raw`<b>Line current.</b> $I = U_P/|Z_Y|$ in A:`, ask: { kind: 'numeric', answer: '690/sqrt(3)/20', tol: 0.01, label: 'I =' }, hint: String.raw`$398.4/20$.`, reveal: String.raw`$I = 19.92$ A.` },
          { prompt: String.raw`<b>Total power.</b> $P = 3R_YI^2$ in kW:`, ask: { kind: 'numeric', answer: '3*16*(690/sqrt(3)/20)^2/1000', tol: 0.01, label: 'P =' }, hint: String.raw`$3\cdot16\cdot19.92^2$ W.`, reveal: String.raw`$P = 19\,044$ W $= 19.04$ kW. Check: $\sqrt3\cdot690\cdot19.92\cdot0.8 = 19.04$ kW ✓.` },
        ], finale: String.raw`Delta → star ($\div3$), one phase with $U/\sqrt3$, then times three.` },
        /* 7 */ { type: 'quiz', question: String.raw`What does the total instantaneous power $p_a + p_b + p_c$ of a balanced three-phase load look like?`, choices: ['It pulses at twice the supply frequency, like one phase', String.raw`It is constant, equal to $P = 3U_PI_P\cos\varphi$`, 'Its average is zero', 'It pulses at three times the supply frequency'], answer: 1,
          explain: String.raw`The three double-frequency terms are $120^\circ \cdot 2$ apart and cancel; only the constant parts remain. That is why three-phase motors run without torque pulsation.` },
      ],
      lecture: [
        { say: 'A single-phase load takes power in pulses, twice per cycle. A large motor fed like that would shake. Three-phase removes the pulsation completely, and gives one formula for the power P.',
          show: { type: 'board', title: 'Today', tex: String.raw`P = \sqrt3\,U I\cos\varphi`, html: 'total power: constant, no pulsation' } },
        { say: 'Here is the power of each phase, p a, p b and p c, each pulsing at twice the frequency, and in the fourth colour their total. The total is a flat line.', clear: true, show: 0 },
        { say: 'Make the angle phi bigger: each phase pulses more, but the total stays flat. It only gets lower, three times cos phi.', set: { phi: 70 } },
        { say: 'And back to 30 degrees. The three pulsations are shifted so that they cancel at every instant.', set: { phi: 30 } },
        { say: 'Each phase gives the phase voltage U P, times the phase current I P, times cos phi. The total power P is three times that. In line quantities it becomes root 3 times the line voltage U, times the line current I, times cos phi, for star and for delta.', clear: true,
          show: { type: 'board', title: 'Three-phase power', tex: String.raw`P = 3\,U_P I_P\cos\varphi = \sqrt3\,U I\cos\varphi` } },
        { say: 'Let us derive it for star. In star the phase voltage U P is the line voltage U over root 3, and the phase current I P is the line current I.', show: 2, step: 0,
          moves: { 'Up-2': 'The line voltage U over root 3 takes the place of the phase voltage U P.', 'Ip-2': 'The line current I takes the place of the phase current I P.' } },
        { say: 'Bring the numbers together: 3 over root 3.', step: 1, moves: { 'k-1': 'The 3 moves onto the fraction, over root 3.' } },
        { say: '3 is root 3 times root 3, so 3 over root 3 is just root 3.', step: 2 },
        { say: 'So the power P is root 3 times the line voltage U, times the line current I, times cos phi. In delta, each phase sees the line voltage U and carries the line current I over root 3, and the product is the same.', step: 3 },
        { say: 'Now use it backwards: a 400 volt motor takes 30 kilowatts at a power factor cos phi of 0.866. What line current I?', clear: true, show: 3, step: 0,
          moves: { 'P-1': '30000 watts replaces the power P.', 'U-1': '400 volts replaces the line voltage U.', 'c-1': 'And 0.866 replaces the power factor, cos phi.' } },
        { say: 'Root 3 times 0.866 is 1.5, and 1.5 times 400 is 600.', step: 1 },
        { say: 'Divide both sides by 600, to leave the line current I alone.', step: 2, moves: { 'k-1': 'The 600 leaves the right side and goes underneath 30000.' } },
        { say: '30000 over 600 is 50 amps.', step: 3 },
        { say: 'Check: root 3 times 400 times 50 times 0.866 gives 30 kilowatts back.', step: 4 },
        { say: 'For balanced circuits, we solve only one phase: the single-line equivalent. A delta load is first turned into a star with one third of the impedance: the star impedance Z Y is equal to the delta impedance Z delta, divided by 3.', clear: true,
          show: { type: 'board', title: 'Single-line equivalent', tex: String.raw`Z_Y = \frac{Z_\Delta}{3}`, html: 'one phase: U/√3 and the line current · total = 3 × one phase' } },
        { say: 'Example: a delta load, Z delta, of 36 plus j 27 ohms on a line voltage U of 400 volts. Divide by 3: the equivalent star impedance Z Y is 12 plus j 9, which is 15 ohms at 36.87 degrees.', show: 5, step: 0 },
        { say: 'The single phase sees the phase voltage U P, 400 over root 3, which is 230.9 volts.', step: 1 },
        { say: 'Ohm\'s law for one phase.', step: 2, moves: { 'U-2': '230.9 volts goes on top.', 'Z-2': '15 ohms goes underneath.' } },
        { say: 'The line current I is 15.4 amps. Inside the delta, each impedance carries root 3 less, 8.89 amps.', step: 3 },
        { say: 'The power P is 3 times the star resistance R Y, 12 ohms, times 15.4 squared: 8533 watts.', step: 4 },
        { say: 'And root 3 times the line voltage U, times the line current I, times cos phi, gives the same 8533 watts.', step: 5 },
        { say: 'Your turn: a delta load, Z delta, of 48 plus j 36 ohms, on a line voltage U of 690 volts.', clear: true, show: 6 },
        { say: 'Well done: a star impedance Z Y of 16 plus j 12 ohms, a line current I of 19.9 amps, and a total power P of 19 kilowatts.' },
        { say: 'A quick concept check.', show: 7 },
        { say: 'Right: the total instantaneous power of a balanced load, p a plus p b plus p c, is constant.' },
        { say: 'To sum up: the power P is equal to root 3 times the line voltage U, times the line current I, times cos phi. Delta becomes star by dividing by 3, and one phase is enough.', clear: true, show: { type: 'board', title: 'Three-phase power', tex: String.raw`P = \sqrt3\,UI\cos\varphi,\qquad Z_Y = \frac{Z_\Delta}{3},\qquad U_P = \frac{U}{\sqrt3}` } },
      ],
    },
    {
      id: 'per-unit',
      title: 'Per-unit values and change of base',
      blocks: [
        /* 0 */ { type: 'figure', svg: ZONES_SVG, caption: String.raw`Every transformer starts a new voltage zone. One base power for the whole system; one base voltage per zone, linked by the transformer ratios.` },
        /* 1 */ { type: 'text', html: String.raw`<p>In ohms, a reactance on the 11 kV side of a transformer looks very different from the same reactance seen from the 132 kV side. Dividing every quantity by a well-chosen <b>base</b> makes the transformers disappear from the calculation (their ratio becomes 1:1), and typical values become easy to judge: a transformer has about 0.1 pu reactance whatever its size.</p>` },
        /* 2 */ { type: 'callout', kind: 'def', title: 'Base quantities (three-phase)', html: String.raw`<p>Choose the three-phase base power $S_{base}$ (one value for the whole system) and the line-to-line base voltage $U_{base}$ (one per zone). Then $$I_{base} = \frac{S_{base}}{\sqrt3\,U_{base}},\qquad Z_{base} = \frac{U_{base}^2}{S_{base}},$$ and every quantity in pu is its actual value over its base: $Z_{pu} = Z/Z_{base}$, $U_{pu} = U/U_{base}$, $S_{pu} = S/S_{base}$. Handy: $Z_{base}$ in Ω $= (\text{kV})^2/\text{MVA}$.</p>` },
        /* 3 */ { type: 'derive', symbolic: true, title: String.raw`Why $Z_{base} = U_{base}^2/S_{base}$`, colors: { U: 1, I: 2, r: 8, S: 5 }, steps: [
          { kind: 'sub', label: String.raw`Per phase: $U_P=U/\sqrt3$`, from: String.raw`Z_{base}=\frac{\T{U-1}{U_{P,base}}}{I_{base}}\qquad U_{P,base}=\T{U-2}{U_{base}/\sqrt3}`, to: String.raw`Z_{base}=\frac{\T{U-2}{U_{base}/\sqrt3}}{I_{base}}`, arrows: { 'U-2': 'phase voltage' },
            why: String.raw`An impedance is a per-phase quantity: phase voltage over line current (in the equivalent star).` },
          { kind: 'sub', label: String.raw`$S_{base}=\sqrt3\,U_{base}I_{base}$ solved for $I_{base}$`, from: String.raw`Z_{base}=\frac{U_{base}/\sqrt3}{\T{I-1}{I_{base}}}\qquad I_{base}=\T{I-2}{\frac{S_{base}}{\sqrt3\,U_{base}}}`, to: String.raw`Z_{base}=\frac{U_{base}/\sqrt3}{\T{I-2}{S_{base}/(\sqrt3\,U_{base})}}`, arrows: { 'I-2': 'I base' },
            why: String.raw`The base current follows from the three-phase power formula.` },
          { kind: 'calc', label: 'Dividing by a fraction = multiplying by its reciprocal', to: String.raw`Z_{base}=\frac{U_{base}}{\sqrt3}\cdot\frac{\sqrt3\,U_{base}}{S_{base}}`,
            why: String.raw`$\dfrac{a}{b/c} = a\cdot\dfrac{c}{b}$.` },
          { kind: 'cancel', label: String.raw`$\sqrt3$ cancels`, from: String.raw`Z_{base}=\frac{U_{base}}{\T{r-1}{\sqrt3}}\cdot\frac{\T{r-2}{\sqrt3}\,U_{base}}{S_{base}}`, to: String.raw`Z_{base}=\frac{U_{base}\cdot U_{base}}{S_{base}}`,
            why: String.raw`$\sqrt3$ underneath and $\sqrt3$ on top divide to 1.` },
          { kind: 'result', label: String.raw`$U\cdot U=U^2$`, to: String.raw`Z_{base}=\frac{U_{base}^2}{S_{base}}`,
            why: String.raw`Line-to-line voltage squared over three-phase power: no $\sqrt3$ left anywhere.` },
        ] },
        /* 4 */ { type: 'derive', title: String.raw`With numbers: $U_{base} = 132$ kV, $S_{base} = 100$ MVA, a line of $X = 40\ \Omega$`, given: String.raw`\T{U-0}{U_{base}}=132\text{ kV},\quad \T{S-0}{S_{base}}=100\text{ MVA},\quad X=40\ \Omega`, colors: { U: 1, S: 5 }, steps: [
          { kind: 'sub', label: 'Put the bases in', from: String.raw`Z_{base}=\frac{\T{U-x}{U_{base}}^2}{\T{S-x}{S_{base}}}\qquad U_{base}=\T{U-1}{132\,000},\ S_{base}=\T{S-1}{100\cdot10^6}`, to: String.raw`Z_{base}=\frac{\T{U-1}{132\,000}^2}{\T{S-1}{100\cdot10^6}}`, arrows: { 'U-1': 'U base', 'S-1': 'S base' },
            why: String.raw`Volts and volt-amperes give ohms.` },
          { kind: 'calc', label: String.raw`$132^2/100$ (kV²/MVA)`, to: String.raw`Z_{base}=174.24\ \Omega`, why: String.raw`The $10^6$ cancel: $132^2/100 = 174.24$.` },
          { kind: 'calc', label: 'The line in per unit', from: String.raw`X_{pu}=\frac{X}{Z_{base}}`, to: String.raw`X_{pu}=\frac{40}{174.24}=0.230\text{ pu}`, why: String.raw`The line is in the 132 kV zone, so it uses that zone's base.` },
          { kind: 'calc', label: 'Base current', from: String.raw`I_{base}=\frac{S_{base}}{\sqrt3\,U_{base}}`, to: String.raw`I_{base}=\frac{100\cdot10^6}{\sqrt3\cdot132\,000}=437.4\text{ A}`, why: String.raw`A current of 437.4 A in this zone is 1 pu.` },
          { kind: 'check', label: 'Phase voltage over base current', from: String.raw`Z_{base}=\frac{U_{base}/\sqrt3}{I_{base}}`, to: String.raw`\frac{76\,210}{437.4}=174.2\ \Omega\ \checkmark`, why: String.raw`$132\,000/\sqrt3 = 76\,210$ V: the same base impedance.` },
        ] },
        /* 5 */ { type: 'derive', symbolic: true, title: 'Change of base', colors: { b: 3, Z: 5, n: 2, o: 1 }, steps: [
          { kind: 'sub', label: String.raw`The ohms do not depend on the base`, from: String.raw`Z_{\Omega}=Z_{pu,old}\,\T{b-1}{Z_{base,old}}\qquad Z_{base,old}=\T{b-2}{\frac{U_{old}^2}{S_{old}}}`, to: String.raw`Z_{\Omega}=Z_{pu,old}\cdot\T{b-2}{\frac{U_{old}^2}{S_{old}}}`, arrows: { 'b-2': 'old base' },
            why: String.raw`A nameplate gives $Z$ in pu on the device's own rating (old base). Multiplying by the old base gives the real ohms.` },
          { kind: 'sub', label: String.raw`New pu value: ohms over the new base`, from: String.raw`Z_{pu,new}=\frac{\T{Z-1}{Z_{\Omega}}}{Z_{base,new}}\qquad Z_\Omega=\T{Z-2}{Z_{pu,old}\frac{U_{old}^2}{S_{old}}}`, to: String.raw`Z_{pu,new}=\frac{\T{Z-2}{Z_{pu,old}\frac{U_{old}^2}{S_{old}}}}{Z_{base,new}}`, arrows: { 'Z-2': 'ohms' },
            why: String.raw`The same ohms, divided by the system base.` },
          { kind: 'sub', label: String.raw`$Z_{base,new}=U_{new}^2/S_{new}$`, from: String.raw`Z_{pu,new}=\frac{Z_{pu,old}\frac{U_{old}^2}{S_{old}}}{\T{n-1}{Z_{base,new}}}\qquad Z_{base,new}=\T{n-2}{\frac{U_{new}^2}{S_{new}}}`, to: String.raw`Z_{pu,new}=\frac{Z_{pu,old}\frac{U_{old}^2}{S_{old}}}{\T{n-2}{U_{new}^2/S_{new}}}`, arrows: { 'n-2': 'new base' },
            why: String.raw`The same base-impedance formula, with the new values.` },
          { kind: 'calc', label: 'Dividing by a fraction = multiplying by its reciprocal', to: String.raw`Z_{pu,new}=Z_{pu,old}\cdot\frac{U_{old}^2}{S_{old}}\cdot\frac{S_{new}}{U_{new}^2}`,
            why: String.raw`$U_{new}^2/S_{new}$ underneath becomes $S_{new}/U_{new}^2$ as a factor.` },
          { kind: 'factor', label: 'Swap the two numerators', from: String.raw`Z_{pu,new}=Z_{pu,old}\cdot\frac{\T{o-1}{U_{old}^2}}{\T{o-2}{S_{old}}}\cdot\frac{\T{n-1}{S_{new}}}{\T{n-2}{U_{new}^2}}`, to: String.raw`Z_{pu,new}=Z_{pu,old}\cdot\frac{\T{n-1}{S_{new}}}{\T{o-2}{S_{old}}}\cdot\frac{\T{o-1}{U_{old}^2}}{\T{n-2}{U_{new}^2}}`, arrows: { 'n-1': 'swap', 'o-1': 'swap' },
            why: String.raw`$\frac{a}{b}\cdot\frac{c}{d} = \frac{c}{b}\cdot\frac{a}{d}$: powers over powers, voltages over voltages.` },
          { kind: 'result', label: 'Change-of-base formula', to: String.raw`Z_{pu,new}=Z_{pu,old}\cdot\frac{S_{new}}{S_{old}}\cdot\left(\frac{U_{old}}{U_{new}}\right)^2`,
            why: String.raw`A bigger base power raises the pu value, a bigger base voltage lowers it. If the voltages are equal, only $S_{new}/S_{old}$ remains.` },
        ] },
        /* 6 */ { type: 'derive', title: String.raw`With numbers (lecture 2 example): 63 MVA, 115/21 kV, $x_k = 12\,\%$, to the base 50 MVA, 110 kV`, given: String.raw`\T{z-0}{x_{old}}=0.12,\ \T{o-0}{S_{old}}=63\text{ MVA},\ \T{u-0}{U_{old}}=115\text{ kV},\ \T{n-0}{S_{new}}=50\text{ MVA},\ \T{v-0}{U_{new}}=110\text{ kV}`, colors: { z: 5, o: 1, u: 1, n: 2, v: 2 }, steps: [
          { kind: 'sub', label: 'Put the values in',
            from: String.raw`x_{new}=\T{z-x}{x_{old}}\cdot\frac{\T{n-x}{S_{new}}}{\T{o-x}{S_{old}}}\cdot\left(\frac{\T{u-x}{U_{old}}}{\T{v-x}{U_{new}}}\right)^2\qquad x_{old}=\T{z-1}{0.12},\ S_{new}=\T{n-1}{50},\ S_{old}=\T{o-1}{63},\ U_{old}=\T{u-1}{115},\ U_{new}=\T{v-1}{110}`,
            to: String.raw`x_{new}=\T{z-1}{0.12}\cdot\frac{\T{n-1}{50}}{\T{o-1}{63}}\cdot\left(\frac{\T{u-1}{115}}{\T{v-1}{110}}\right)^2`,
            arrows: { 'z-1': 'x old', 'n-1': 'S new', 'o-1': 'S old', 'u-1': 'U old', 'v-1': 'U new' },
            why: String.raw`The transformer's 12 % is on its own rating: 63 MVA and 115 kV (HV side). The study uses 50 MVA and 110 kV.` },
          { kind: 'calc', label: 'The two ratios', to: String.raw`x_{new}=0.12\cdot0.7937\cdot1.0930`, why: String.raw`$50/63 = 0.7937$ and $(115/110)^2 = 1.0455^2 = 1.0930$.` },
          { kind: 'calc', label: 'Multiply', to: String.raw`x_{new}=0.1041\text{ pu}`, why: String.raw`The same transformer is 0.12 pu on its own base and 0.104 pu on the study base.` },
          { kind: 'check', label: 'Through the ohms', from: String.raw`X=0.12\cdot\frac{115^2}{63}=25.19\ \Omega`, to: String.raw`x_{new}=\frac{25.19}{110^2/50}=\frac{25.19}{242}=0.1041\ \checkmark`,
            why: String.raw`Real ohms divided by the new base impedance give the same value.` },
        ] },
        /* 7 */ { type: 'callout', kind: 'key', title: 'Base voltages through transformers', html: String.raw`<p>Across a transformer the base voltage changes by the rated ratio: $U_{base,LV} = U_{base,HV}\cdot\dfrac{U_{LV,n}}{U_{HV,n}}$. With 110 kV on the HV side of the 115/21 kV transformer, the LV base is $110\cdot21/115 = 20.09$ kV. Then the transformer's pu reactance is the same from both sides: $25.19/242 = 0.84/8.07 = 0.1041$ pu. That is why a transformer becomes a single series reactance in the impedance diagram.</p>` },
        /* 8 */ { type: 'guided', title: 'Your turn: a generator and a line to the system base', problem: String.raw`System base: 100 MVA, with 11 kV in the generator zone and 66 kV in the line zone. A generator is rated 50 MVA, 10.5 kV, $x = 15\,\%$. A line in the 66 kV zone has $X = 25\ \Omega$.`, steps: [
          { prompt: String.raw`<b>Power ratio.</b> $S_{new}/S_{old}$:`, ask: { kind: 'numeric', answer: '2', label: 'ratio =' }, hint: String.raw`$100/50$.`, reveal: String.raw`$S_{new}/S_{old} = 2$.` },
          { prompt: String.raw`<b>Voltage ratio squared.</b> $(U_{old}/U_{new})^2$:`, ask: { kind: 'numeric', answer: '(10.5/11)^2', tol: 0.005, label: 'ratio² =' }, hint: String.raw`$(10.5/11)^2 = 0.9545^2$.`, reveal: String.raw`$(10.5/11)^2 = 0.9112$.` },
          { prompt: String.raw`<b>Generator in pu.</b> $x_{new} = 0.15\cdot2\cdot0.9112$:`, ask: { kind: 'numeric', answer: '0.15*2*(10.5/11)^2', tol: 0.005, label: 'x new =' }, hint: String.raw`Multiply the three numbers.`, reveal: String.raw`$x_{new} = 0.273$ pu.` },
          { prompt: String.raw`<b>Line zone base impedance.</b> $Z_{base} = 66^2/100$ in Ω:`, ask: { kind: 'numeric', answer: '43.56', tol: 0.005, label: 'Zbase =' }, hint: String.raw`kV² over MVA.`, reveal: String.raw`$Z_{base} = 43.56\ \Omega$.` },
          { prompt: String.raw`<b>Line in pu.</b> $X_{pu} = 25/43.56$:`, ask: { kind: 'numeric', answer: '25/43.56', tol: 0.005, label: 'X pu =' }, hint: String.raw`Ohms over base ohms.`, reveal: String.raw`$X_{pu} = 0.574$ pu.` },
        ], finale: String.raw`Nameplate pu → change of base; ohms → divide by the base impedance of the zone the element sits in.` },
        /* 9 */ { type: 'quiz', question: String.raw`A 132/33 kV transformer has the base voltage 138 kV chosen on its HV side. What is the base voltage on its LV side?`, choices: ['33 kV', '34.5 kV', '31.6 kV', '138 kV'], answer: 1,
          explain: String.raw`$U_{base,LV} = 138\cdot\frac{33}{132} = 34.5$ kV: the base voltages follow the rated ratio.` },
      ],
      lecture: [
        { say: 'A real network has many voltage levels. Calculating in volts and ohms means reflecting every impedance through every transformer. The per-unit system does that bookkeeping once, at the start, and then the transformers disappear. One transformer is 25.19 ohms from its high-voltage side and 0.84 ohms from its low-voltage side, but 0.104 per unit from both.',
          show: { type: 'board', title: 'Today', tex: String.raw`\frac{25.19\ \Omega}{242\ \Omega} = \frac{0.84\ \Omega}{8.07\ \Omega} = 0.104\text{ pu}`, html: 'one transformer, seen from either side' } },
        { say: 'Each transformer starts a new voltage zone. We choose one base power S base for the whole system, and one base voltage U base per zone, linked by the transformer ratios.', clear: true, show: 0 },
        { say: 'Every quantity is then divided by its base. A typical transformer becomes about 0.1 per unit, whatever its size.',
          show: { type: 'board', title: 'Per unit', tex: String.raw`\text{value in pu} = \frac{\text{actual value}}{\text{base value}}`, html: 'a transformer: about 0.1 pu, whatever its size' } },
        { say: 'Choose the three-phase base power S base, one for the whole system, and the line-to-line base voltage U base, one per zone. The base current I base is the base power S base, divided by root 3 times the base voltage U base. The base impedance Z base is the base voltage U base squared, divided by the base power S base.', clear: true,
          show: { type: 'board', title: 'Base quantities', tex: String.raw`I_{base} = \frac{S_{base}}{\sqrt3\,U_{base}},\qquad Z_{base} = \frac{U_{base}^2}{S_{base}}`, html: 'S base: one for the system · U base: one per zone' } },
        { say: 'Why is the base impedance Z base the base voltage U base squared, divided by the base power S base? An impedance is per phase: the phase base voltage U P base, over the base current I base.', show: 3, step: 0,
          moves: { 'U-2': 'The base voltage U base over root 3 replaces the phase base voltage U P base.' } },
        { say: 'The base current I base comes from the three-phase power formula: the base power S base, divided by root 3 times the base voltage U base.', step: 1,
          moves: { 'I-2': 'The base power S base, over root 3 times the base voltage U base, drops into the denominator.' } },
        { say: 'Dividing by a fraction is multiplying by its reciprocal.', step: 2 },
        { say: 'Root 3 underneath and root 3 on top cancel.', step: 3 },
        { say: 'So the base impedance Z base is the base voltage U base squared, divided by the base power S base. In practice: kilovolts squared over megavolt-amperes gives ohms.', step: 4 },
        { say: 'With numbers: a base voltage U base of 132 kilovolts, and a base power S base of 100 megavolt-amperes.', clear: true, show: 4, step: 0,
          moves: { 'U-1': '132000 volts replaces the base voltage U base.', 'S-1': '100 million volt-amperes replaces the base power S base.' } },
        { say: '132 squared over 100 is 174.24 ohms.', step: 1 },
        { say: 'A 40 ohm line in this zone is 40 over 174.24, 0.23 per unit.', step: 2 },
        { say: 'The base current I base is 100 megavolt-amperes over root 3 times 132 kilovolts, 437 amps.', step: 3 },
        { say: 'Check: the phase voltage, U base over root 3, is 76210 volts. Divided by the base current I base, 437.4 amps, it gives 174.2 ohms again.', step: 4 },
        { say: 'Next problem: nameplates give per-unit values on the device\'s own rating. We need them on the system base. That is the change of base.', clear: true, show: 5, step: 0,
          moves: { 'b-2': 'The old base voltage U old squared, over the old base power S old, replaces the old base impedance Z base old: now we have the real ohms, Z ohm.' } },
        { say: 'The new per-unit value Z pu new is those ohms, Z ohm, over the new base impedance Z base new.', step: 1,
          moves: { 'Z-2': 'The ohms Z ohm go on top: the old per-unit value Z pu old, times the old base voltage U old squared, over the old base power S old.' } },
        { say: 'And the new base impedance Z base new is the new base voltage U new squared, over the new base power S new.', step: 2,
          moves: { 'n-2': 'The new base voltage U new squared, over the new base power S new, goes underneath.' } },
        { say: 'Dividing by a fraction: multiply by its reciprocal, the new base power S new over the new base voltage U new squared.', step: 3 },
        { say: 'Swap the two numerators, so powers stand over powers and voltages over voltages.', step: 4,
          moves: { 'n-1': 'The new base power S new moves to the first fraction, over the old base power S old.', 'o-1': 'The old base voltage U old squared moves to the second fraction, over the new base voltage U new squared.' } },
        { say: 'The change-of-base formula: multiply by the power ratio, S new over S old, and by the voltage ratio squared, U old over U new.', step: 5 },
        { say: 'The lecture example: a 63 megavolt-ampere, 115 to 21 kilovolt transformer with 12 percent, moved to 50 megavolt-amperes and 110 kilovolts.', clear: true, show: 6, step: 0,
          moves: { 'z-1': '0.12 replaces the old per-unit reactance x old.', 'n-1': '50 replaces the new base power S new.', 'o-1': '63 replaces the old base power S old.', 'u-1': '115 replaces the old base voltage U old.', 'v-1': 'And 110 replaces the new base voltage U new.' } },
        { say: '50 over 63 is 0.794, and 115 over 110, squared, is 1.093.', step: 1 },
        { say: 'Multiplied: 0.104 per unit.', step: 2 },
        { say: 'Check through the ohms: the reactance X, 25.19 ohms, over the new base impedance Z base new, 242 ohms, gives 0.104 again.', step: 3 },
        { say: 'Across a transformer, the base voltage U base follows the rated ratio: the low-voltage base U base L V is the high-voltage base U base H V, times the rated voltages, low over high, U L V n over U H V n.', clear: true,
          show: { type: 'board', title: 'Base voltage through a transformer', tex: String.raw`U_{base,LV} = U_{base,HV}\cdot\frac{U_{LV,n}}{U_{HV,n}}` } },
        { say: 'Our transformer has the high-voltage base U base H V of 110 kilovolts on its 115 kilovolt side. So the base on its 21 kilovolt side, U base L V, is 110 times 21 over 115, which is 20.09 kilovolts.',
          write: String.raw`U_{base,LV} = 110\cdot\frac{21}{115} = 20.09\text{ kV}` },
        { say: 'On that side the reactance X L V is 0.12 times 21 squared over 63, which is 0.84 ohms, and the base impedance Z base L V is 20.09 squared over 50, which is 8.07 ohms.',
          write: String.raw`X_{LV} = 0.12\cdot\frac{21^2}{63} = 0.84\ \Omega,\qquad Z_{base,LV} = \frac{20.09^2}{50} = 8.07\ \Omega` },
        { say: '0.84 over 8.07 is 0.104 per unit, the same as from the high-voltage side. So in per unit a transformer is one series reactance.',
          write: String.raw`x = \frac{0.84}{8.07} = 0.104\text{ pu}\ \checkmark` },
        { say: 'Your turn: a generator and a line, moved to the system base.', clear: true, show: 8 },
        { say: 'Good: the generator becomes 0.273 per unit and the line 0.574 per unit.' },
        { say: 'A quick one on base voltages.', show: 9 },
        { say: 'Right: 138 times 33 over 132 is 34.5 kilovolts.' },
        { say: 'To sum up: the base impedance Z base is the base voltage U base squared, over the base power S base. The change of base multiplies by the power ratio, S new over S old, and by the voltage ratio squared, U old over U new.', clear: true, show: { type: 'board', title: 'Per unit', tex: String.raw`Z_{base} = \frac{U_{base}^2}{S_{base}},\qquad Z_{pu,new} = Z_{pu,old}\,\frac{S_{new}}{S_{old}}\left(\frac{U_{old}}{U_{new}}\right)^2` } },
      ],
    },
    {
      id: 'impedance-diagram',
      title: 'Impedance diagram, motors and the Thévenin impedance',
      blocks: [
        /* 0 */ { type: 'figure', svg: SYSTEM_SVG, caption: String.raw`One-line diagram of the worked example (in the style of exercise 2.2). Base: 100 MVA, 11 kV at the generators.` },
        /* 1 */ { type: 'callout', kind: 'key', title: 'Component models in per unit', html: String.raw`<ul><li><b>Generator:</b> a voltage source behind its reactance; change of base from its rating.</li><li><b>Transformer:</b> one series reactance (the same pu on both sides).</li><li><b>Line:</b> ohms over the base impedance of its zone.</li><li><b>Induction motor as a constant-impedance load:</b> $|Z| = U_n^2/S_n$, $X = x\,U_n^2/S_n$, $R = \sqrt{|Z|^2 - X^2}$, then divide by the base impedance of its bus.</li></ul>` },
        /* 2 */ { type: 'derive', symbolic: true, title: String.raw`Motor resistance from $|Z|$ and $X$`, colors: { Z: 5, R: 6, X: 7 }, steps: [
          { kind: 'both', label: 'Square both sides', from: String.raw`|Z|=\sqrt{R^2+X^2}`, to: String.raw`\T{Z-1}{|Z|}^2=\T{R-1}{R}^2+\T{X-1}{X^2}`,
            why: String.raw`The impedance triangle: $|Z|$ is the hypotenuse, $R$ and $X$ the sides. Squaring removes the root.` },
          { kind: 'both', label: String.raw`Both sides $-X^2$`, to: String.raw`\T{Z-1}{|Z|}^2-\T{X-1}{X^2}=\T{R-1}{R}^2`, arrows: { 'X-1': '− X² on both sides' },
            why: String.raw`Subtracting $X^2$ on both sides cancels it on the right and makes it appear on the left with a minus.` },
          { kind: 'both', label: 'Square root of both sides', to: String.raw`\sqrt{\T{Z-1}{|Z|}^2-\T{X-1}{X^2}}=\T{R-1}{R}`,
            why: String.raw`A resistance is positive, so we take the positive root.` },
          { kind: 'result', label: 'Read it from right to left', to: String.raw`\T{R-1}{R}=\sqrt{\T{Z-1}{|Z|}^2-\T{X-1}{X^2}}`, arrows: { 'R-1': 'swap sides' },
            why: String.raw`The motor's nominal $|Z| = U_n^2/S_n$ and its reactance give the resistance.` },
        ] },
        /* 3 */ { type: 'derive', title: String.raw`With numbers: motor 25 MVA, 10 kV, $x = 20\,\%$, on a bus with base 11 kV, 100 MVA`, given: String.raw`U_n=10\text{ kV},\quad S_n=25\text{ MVA},\quad x=0.20,\quad \T{Z-0}{|Z|}=\frac{U_n^2}{S_n},\quad \T{X-0}{X}=x\,|Z|`, colors: { Z: 5, R: 6, X: 7 }, steps: [
          { kind: 'calc', label: 'Nominal impedance', from: String.raw`|Z|=\frac{U_n^2}{S_n}`, to: String.raw`\T{Z-1}{|Z|}=\frac{10^2}{25}=4\ \Omega`, why: String.raw`kV² over MVA. The motor draws its rated power at rated voltage.` },
          { kind: 'calc', label: 'Reactance from its own pu value', from: String.raw`X=x\,|Z|`, to: String.raw`\T{X-1}{X}=0.2\cdot4=0.8\ \Omega`, why: String.raw`20 % of its own base impedance.` },
          { kind: 'sub', label: 'Values into the formula', from: String.raw`R=\sqrt{\T{Z-2}{|Z|}^2-\T{X-2}{X}^2}\qquad |Z|=\T{Z-1}{4},\ X=\T{X-1}{0.8}`, to: String.raw`R=\sqrt{\T{Z-1}{4}^2-\T{X-1}{0.8}^2}`, arrows: { 'Z-1': '|Z| = 4 Ω', 'X-1': 'X = 0.8 Ω' },
            why: String.raw`Each number keeps the colour of its symbol.` },
          { kind: 'calc', label: String.raw`$16-0.64$`, to: String.raw`R=\sqrt{15.36}=3.919\ \Omega`, why: String.raw`Mostly resistive: the motor mainly takes active power.` },
          { kind: 'calc', label: 'Base impedance of the motor bus', from: String.raw`Z_{base}=\frac{U_{base}^2}{S_{base}}`, to: String.raw`Z_{base}=\frac{11^2}{100}=1.21\ \Omega`, why: String.raw`The bus base (11 kV), not the motor's 10 kV.` },
          { kind: 'calc', label: 'Divide by the base', from: String.raw`Z_{M}=\frac{R+jX}{Z_{base}}`, to: String.raw`Z_{M}=\frac{3.919+j\,0.8}{1.21}=3.239+j\,0.661\text{ pu}`, why: String.raw`$3.919/1.21 = 3.239$ and $0.8/1.21 = 0.661$.` },
          { kind: 'check', label: 'Triangle back', from: String.raw`|Z|=\sqrt{R^2+X^2}`, to: String.raw`\sqrt{3.919^2+0.8^2}=4.000\ \Omega\ \checkmark`, why: String.raw`We recover the nominal impedance.` },
        ] },
        /* 4 */ { type: 'guided', title: 'Your turn: a motor as R + jX in per unit', problem: String.raw`An induction motor is rated 15 MVA, 6 kV, $x = 18\,\%$. Its bus has the base 6.6 kV, 100 MVA. Model it as $R + jX$ in pu.`, steps: [
          { prompt: String.raw`<b>Nominal impedance.</b> $|Z| = U_n^2/S_n$ in Ω:`, ask: { kind: 'numeric', answer: '2.4', label: '|Z| =' }, hint: String.raw`$6^2/15$.`, reveal: String.raw`$|Z| = 36/15 = 2.4\ \Omega$.` },
          { prompt: String.raw`<b>Reactance.</b> $X = x\,|Z|$ in Ω:`, ask: { kind: 'numeric', answer: '0.432', label: 'X =' }, hint: String.raw`$0.18\cdot2.4$.`, reveal: String.raw`$X = 0.432\ \Omega$.` },
          { prompt: String.raw`<b>Resistance.</b> $R = \sqrt{|Z|^2 - X^2}$ in Ω:`, ask: { kind: 'numeric', answer: 'sqrt(2.4^2-0.432^2)', tol: 0.005, label: 'R =' }, hint: String.raw`$\sqrt{5.76 - 0.1866}$.`, reveal: String.raw`$R = 2.361\ \Omega$.` },
          { prompt: String.raw`<b>Bus base impedance.</b> $Z_{base} = 6.6^2/100$ in Ω:`, ask: { kind: 'numeric', answer: '0.4356', tol: 0.005, label: 'Zbase =' }, hint: String.raw`kV² over MVA.`, reveal: String.raw`$Z_{base} = 0.4356\ \Omega$.` },
          { prompt: String.raw`<b>Resistance in pu.</b> $R/Z_{base}$:`, ask: { kind: 'numeric', answer: 'sqrt(2.4^2-0.432^2)/0.4356', tol: 0.005, label: 'R pu =' }, hint: String.raw`$2.361/0.4356$.`, reveal: String.raw`$R_{pu} = 5.42$ and $X_{pu} = 0.432/0.4356 = 0.992$: $Z_M = 5.42 + j\,0.992$ pu.` },
        ], finale: String.raw`The motor's $x$ is on its own base; the bus base can differ (here 6.6 kV versus 6 kV).` },
        /* 5 */ { type: 'derive', title: 'The rest of the system in per unit', colors: { g: 1, t: 2, l: 3 }, steps: [
          { kind: 'calc', label: 'G1: only the power base changes', from: String.raw`x_{G1}=0.15\cdot\frac{100}{50}`, to: String.raw`\T{g-1}{x_{G1}}=0.30\text{ pu}`, why: String.raw`Rated 11 kV = base 11 kV, so the voltage ratio is 1.` },
          { kind: 'calc', label: 'G2', from: String.raw`x_{G2}=0.15\cdot\frac{100}{25}`, to: String.raw`\T{g-2}{x_{G2}}=0.60\text{ pu}`, why: String.raw`A smaller machine: a larger pu value on the system base.` },
          { kind: 'calc', label: 'G1 and G2 in parallel', from: String.raw`x_{G}=\frac{\T{g-1}{x_{G1}}\,\T{g-2}{x_{G2}}}{\T{g-3}{x_{G1}}+\T{g-4}{x_{G2}}}`, to: String.raw`x_G=\frac{0.30\cdot0.60}{0.30+0.60}=0.20\text{ pu}`, why: String.raw`With the EMFs shorted, both reactances lie between bus 1 and the reference: product over sum.` },
          { kind: 'calc', label: 'T1: already on 100 MVA', from: String.raw`x_{T1}=0.10\cdot\frac{100}{100}`, to: String.raw`\T{t-1}{x_{T1}}=0.10\text{ pu}`, why: String.raw`Its rated voltages 11/66 kV match the zone bases.` },
          { kind: 'calc', label: 'Line: ohms over the 66 kV base', from: String.raw`Z_{base,66}=\frac{66^2}{100}=43.56\ \Omega`, to: String.raw`\T{l-1}{x_{line}}=\frac{13.068}{43.56}=0.30\text{ pu}`, why: String.raw`The line zone base is $11\cdot66/11 = 66$ kV.` },
          { kind: 'calc', label: 'T2: power base changes', from: String.raw`x_{T2}=0.06\cdot\frac{100}{50}`, to: String.raw`\T{t-2}{x_{T2}}=0.12\text{ pu}`, why: String.raw`Rated 50 MVA, system base 100 MVA.` },
          { kind: 'calc', label: 'Source side seen from the PCC: all in series', from: String.raw`Z_{src}=j(x_G+\T{t-1}{x_{T1}}+\T{l-1}{x_{line}}+\T{t-2}{x_{T2}})`, to: String.raw`Z_{src}=j(0.20+0.10+0.30+0.12)=j\,0.72\text{ pu}`,
            why: String.raw`With the motor treated as a load (not a source), this is the Thévenin impedance at the PCC, as in exercise 2.2 iii.` },
        ] },
        /* 6 */ { type: 'figure', svg: IMPEDANCE_SVG, caption: String.raw`The impedance diagram: every element is a pu impedance; the transformers are plain series reactances.` },
        /* 7 */ { type: 'derive', title: String.raw`Thévenin impedance at the PCC with the motor in parallel`, colors: { s: 1, m: 6, y: 3 }, steps: [
          { kind: 'calc', label: 'Source side as an admittance', from: String.raw`Y_{src}=\frac{1}{Z_{src}}`, to: String.raw`\T{s-1}{Y_{src}}=\frac{1}{j\,0.72}=-j\,1.389\text{ pu}`, why: String.raw`$\frac1j = -j$.` },
          { kind: 'calc', label: 'Motor admittance', from: String.raw`Y_M=\frac{1}{Z_M}`, to: String.raw`\T{m-1}{Y_M}=\frac{1}{3.306\angle11.54^\circ}=0.2964-j\,0.0605\text{ pu}`, why: String.raw`$|Z_M| = \sqrt{3.239^2 + 0.661^2} = 3.306$; invert the magnitude and flip the angle.` },
          { kind: 'calc', label: 'Parallel branches: admittances add', from: String.raw`Y_{Th}=\T{s-1}{Y_{src}}+\T{m-1}{Y_M}`, to: String.raw`\T{y-1}{Y_{Th}}=0.2964-j\,1.4494\text{ pu}`, why: String.raw`$-1.389 - 0.0605 = -1.4494$.` },
          { kind: 'calc', label: 'Back to an impedance', from: String.raw`Z_{Th}=\frac{1}{\T{y-1}{Y_{Th}}}`, to: String.raw`Z_{Th}=\frac{1}{1.4794\angle-78.44^\circ}=0.676\angle78.44^\circ=0.135+j\,0.662\text{ pu}`, why: String.raw`Including the motor lowers the Thévenin impedance (the note in the exercise solution).` },
          { kind: 'check', label: 'Product over sum', from: String.raw`Z_{Th}=\frac{Z_{src}\,Z_M}{Z_{src}+Z_M}`, to: String.raw`\frac{2.380\angle101.54^\circ}{3.521\angle23.09^\circ}=0.676\angle78.44^\circ\ \checkmark`, why: String.raw`$Z_{src}Z_M = -0.476 + j\,2.332$ and $Z_{src} + Z_M = 3.239 + j\,1.381$.` },
        ] },
        /* 8 */ { type: 'guided', title: 'Your turn: Thévenin impedance at a bus', problem: String.raw`Base 100 MVA. Generator 60 MVA, $x = 18\,\%$ (rated at the base voltage); T1 100 MVA, $x = 0.10$; a line of $X = 20.9088\ \Omega$ in a 132 kV zone; T2 80 MVA, $x = 0.08$; at the PCC a motor $Z_M = 2 + j\,0.5$ pu.`, steps: [
          { prompt: String.raw`<b>Generator.</b> $x_G = 0.18\cdot100/60$ in pu:`, ask: { kind: 'numeric', answer: '0.3', tol: 0.005, label: 'xG =' }, hint: String.raw`Only the power ratio.`, reveal: String.raw`$x_G = 0.30$ pu.` },
          { prompt: String.raw`<b>Line.</b> $Z_{base} = 132^2/100 = 174.24\ \Omega$. $x_{line}$ in pu:`, ask: { kind: 'numeric', answer: '20.9088/174.24', tol: 0.005, label: 'x line =' }, hint: String.raw`$20.9088/174.24$.`, reveal: String.raw`$x_{line} = 0.12$ pu.` },
          { prompt: String.raw`<b>T2.</b> $x_{T2} = 0.08\cdot100/80$:`, ask: { kind: 'numeric', answer: '0.1', tol: 0.005, label: 'xT2 =' }, hint: String.raw`$0.08\cdot1.25$.`, reveal: String.raw`$x_{T2} = 0.10$ pu.` },
          { prompt: String.raw`<b>Source side.</b> Add the series reactances: $X_{src}$ in pu:`, ask: { kind: 'numeric', answer: '0.62', tol: 0.005, label: 'X src =' }, hint: String.raw`$0.30 + 0.10 + 0.12 + 0.10$.`, reveal: String.raw`$Z_{src} = j\,0.62$ pu: the Thévenin impedance with the motor as a load.` },
          { prompt: String.raw`<b>With the motor in parallel.</b> $Y_{src} = 1/(j0.62) = -j\,1.613$ and $Y_M = 1/(2 + j0.5) = 0.4706 - j\,0.1176$. Add them and invert. Real part of $Z_{Th}$:`, ask: { kind: 'numeric', answer: 'real(1/(1/(0.62i)+1/(2+0.5i)))', tol: 0.005, label: 'Re ZTh =' }, hint: String.raw`$Y_{Th} = 0.4706 - j\,1.7306 = 1.7934\angle-74.79^\circ$; invert: magnitude $1/1.7934$, angle $+74.79^\circ$.`, reveal: String.raw`$Z_{Th} = 0.5576\angle74.79^\circ = 0.146 + j\,0.538$ pu.` },
          { prompt: String.raw`<b>Imaginary part</b> of $Z_{Th}$:`, ask: { kind: 'numeric', answer: 'imag(1/(1/(0.62i)+1/(2+0.5i)))', tol: 0.005, label: 'Im ZTh =' }, hint: String.raw`$0.5576\sin74.79^\circ$.`, reveal: String.raw`$X_{Th} = 0.538$ pu.` },
        ], finale: String.raw`Series elements add; parallel branches add as admittances.` },
        /* 9 */ { type: 'callout', kind: 'def', title: 'Voltage dependence of loads', html: String.raw`<p>$$P = P_0\left(\frac{V}{V_0}\right)^N$$ Constant impedance (heating, motors modelled as $Z$): $N = 2$. Constant current: $N = 1$. Constant power: $N = 0$. $P_0$ is the power at the reference voltage $V_0$.</p>` },
        /* 10 */ { type: 'derive', title: String.raw`With numbers: a 10 MW constant-impedance load when the voltage sags to 0.95 pu`, colors: { P: 5, V: 1, W: 2, N: 3 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: String.raw`P=\T{P-1}{P_0}\left(\frac{\T{V-1}{V}}{\T{W-1}{V_0}}\right)^{\T{N-1}{N}}\qquad P_0=\T{P-2}{10},\ V=\T{V-2}{0.95},\ V_0=\T{W-2}{1},\ N=\T{N-2}{2}`, to: String.raw`P=\T{P-2}{10}\left(\frac{\T{V-2}{0.95}}{\T{W-2}{1}}\right)^{\T{N-2}{2}}`, arrows: { 'P-2': 'P0 = 10 MW', 'V-2': 'V = 0.95 pu', 'W-2': 'V0 = 1 pu', 'N-2': 'N = 2' },
            why: String.raw`In pu the reference voltage is 1.` },
          { kind: 'calc', label: String.raw`$0.95^2=0.9025$`, to: String.raw`P=10\cdot0.9025=9.025\text{ MW}`, why: String.raw`5 % less voltage, almost 10 % less power.` },
          { kind: 'check', label: 'Other load types', from: String.raw`N=1:\ P=10\cdot0.95,\qquad N=0:\ P=10\cdot1`, to: String.raw`N=1:\ 9.5\text{ MW},\qquad N=0:\ 10\text{ MW}`, why: String.raw`A constant-power load keeps its 10 MW and draws more current instead.` },
        ] },
        /* 11 */ { type: 'quiz', question: String.raw`A constant-current load ($N = 1$) takes 4 MW at rated voltage. The voltage rises to 1.05 pu. It now takes`, choices: ['4 MW', '4.2 MW', '4.41 MW', '3.8 MW'], answer: 1,
          explain: String.raw`$P = 4\cdot1.05^1 = 4.2$ MW. With $N = 2$ it would be $4\cdot1.05^2 = 4.41$ MW.` },
      ],
      lecture: [
        { say: 'Exercise 2.2 asks for three things: every impedance in per unit, the impedance diagram, and the Thevenin impedance Z Th at the point of common coupling, P C C. This lesson works through a system of the same kind.',
          show: { type: 'figure', svg: IMPEDANCE_SVG, caption: String.raw`Where this lesson ends: the impedance diagram, every element in per unit.` } },
        { say: 'Here is the one-line diagram: two generators on bus 1, a step-up transformer, a 66 kilovolt line, a step-down transformer, and an induction motor at the P C C.', clear: true, show: 0 },
        { say: 'Each element has a simple per-unit model. Generators and transformers are reactances: j times their per-unit reactance x. The line is its reactance X in ohms, over the zone base impedance Z base, and the motor is a constant impedance: a resistance R plus j times a reactance X.',
          show: { type: 'board', title: 'Per-unit models', tex: String.raw`\text{G, T: } jx\qquad \text{line: } \frac{X}{Z_{base}}\qquad \text{motor: } R + jX` } },
        { say: 'For the motor, we get the magnitude of the impedance Z from its rating, the reactance X from its percent reactance x, and the resistance R from the impedance triangle: resistance R along the bottom, reactance X up the side, and the magnitude of Z as the long side.', clear: true, show: { type: 'figure', svg: IMP_TRIANGLE_SVG, caption: String.raw`The motor's impedance triangle: by Pythagoras, $|Z| = \sqrt{R^2 + X^2}$.` } },
        { say: 'Pythagoras gives the triangle formula. Square both sides of it first.', show: 2, step: 0 },
        { say: 'Subtract the reactance X squared from both sides.', step: 1, moves: { 'X-1': 'The reactance X squared leaves the right side and appears on the left with a minus.' } },
        { say: 'Take the square root of both sides; a resistance is positive.', step: 2 },
        { say: 'Read it from right to left: the resistance R is the square root of the magnitude of the impedance Z, squared, minus the reactance X squared.', step: 3, moves: { 'R-1': 'The resistance R crosses to the left side.' } },
        { say: 'Now the motor: 25 megavolt-amperes, 10 kilovolts, 20 percent. Its nominal impedance, the magnitude of Z, is 10 squared over 25, 4 ohms.', show: 3, step: 0 },
        { say: 'Its reactance X is 20 percent of that: 0.8 ohms.', step: 1 },
        { say: 'Put both into the formula for the resistance R.', step: 2, moves: { 'Z-1': '4 ohms replaces the magnitude of the impedance Z.', 'X-1': '0.8 ohms replaces the reactance X.' } },
        { say: '16 minus 0.64 is 15.36, and its square root is 3.919 ohms.', step: 3 },
        { say: 'The motor sits on an 11 kilovolt bus, so its base impedance Z base is 11 squared over 100, 1.21 ohms. Not the motor\'s own 10 kilovolts.', step: 4 },
        { say: 'Divide by the base impedance Z base: 3.239 plus j 0.661 per unit.', step: 5 },
        { say: 'Check: 3.919 and 0.8 give back 4 ohms.', step: 6 },
        { say: 'Your turn: a 15 megavolt-ampere, 6 kilovolt motor on a 6.6 kilovolt bus.', clear: true, show: 4 },
        { say: 'Good: 5.42 plus j 0.99 per unit. Notice again that the bus base differs from the motor rating.' },
        { say: 'Now the rest of the system. Here is its impedance diagram, with the values we are about to work out: plain per-unit impedances, and the transformers are just series reactances.', clear: true, show: 6 },
        { say: 'Generator 1: same voltage, so only the power ratio: 0.15 times 2, 0.3 per unit.', show: 5, step: 0 },
        { say: 'Generator 2: 0.15 times 4, 0.6 per unit.', step: 1 },
        { say: 'With their voltage sources shorted, both generators lie between bus 1 and the reference: in parallel. Product over sum gives 0.2 per unit.', step: 2 },
        { say: 'Transformer 1 is already on 100 megavolt-amperes: 0.1 per unit.', step: 3 },
        { say: 'The line sits in the 66 kilovolt zone: its base impedance Z base 66 is 43.56 ohms. 13.068 over 43.56 is 0.3 per unit.', step: 4 },
        { say: 'Transformer 2: 0.06 times 100 over 50, 0.12 per unit.', step: 5 },
        { say: 'Seen from the P C C, with the motor as a load, everything is in series: the source impedance Z source is j 0.72 per unit. So Z source is the Thevenin impedance of exercise 2.2 part 3.', step: 6 },
        { say: 'If the motor is included in parallel, as the exercise note suggests, use admittances. The source admittance Y source is 1 over j 0.72, which is minus j 1.389.', show: 7, step: 0 },
        { say: 'The motor admittance Y M: 1 over 3.306 at 11.54 degrees, which is 0.2964 minus j 0.0605.', step: 1 },
        { say: 'Parallel branches: the admittances add, Y source plus Y M, into the Thevenin admittance Y Th.', step: 2 },
        { say: 'Invert: 0.676 at 78.44 degrees, or 0.135 plus j 0.662 per unit. Lower than j 0.72.', step: 3 },
        { say: 'Check with product over sum: the same 0.676 at 78.44 degrees.', step: 4 },
        { say: 'Your turn: a full Thevenin impedance at a bus.', clear: true, show: 8 },
        { say: 'Well done: j 0.62 from the source side, and 0.146 plus j 0.538 with the motor in parallel.' },
        { say: 'One more model from lecture 2: how loads react to voltage. The power P is equal to the reference power P 0, times the voltage V over the reference voltage V 0, to the power N. The exponent N is 2 for a constant impedance, 1 for a constant current, and 0 for a constant power.', clear: true,
          show: { type: 'board', title: 'Loads and voltage', tex: String.raw`P = P_0\left(\frac{V}{V_0}\right)^N`, html: 'N = 2: constant Z · N = 1: constant I · N = 0: constant P' } },
        { say: 'A 10 megawatt constant-impedance load, with the exponent N equal to 2, at a voltage V of 0.95 per unit.', show: 10, step: 0,
          moves: { 'P-2': '10 megawatts replaces the reference power P 0.', 'V-2': '0.95 replaces the voltage V.', 'W-2': '1 replaces the reference voltage V 0.', 'N-2': 'And 2 replaces the exponent N.' } },
        { say: '0.95 squared is 0.9025, so 9.025 megawatts.', step: 1 },
        { say: 'A constant-current load would take 9.5, a constant-power load still 10 megawatts.', step: 2 },
        { say: 'Quick check.', show: 11 },
        { say: 'Right: the exponent N is 1, so 4 times 1.05, 4.2 megawatts.' },
        { say: 'To sum up: every element in per unit on the right zone base impedance Z base, motors as a resistance R M plus j times a reactance X, series adds, parallel adds as admittances.', clear: true, show: { type: 'board', title: 'Impedance diagram', tex: String.raw`R_M = \sqrt{|Z|^2 - X^2},\quad Z_{pu} = \frac{Z}{Z_{base}},\quad Y_{Th} = \sum \frac{1}{Z_k}` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'star-load',
      title: 'Problem 1 — A balanced star load on 11 kV',
      difficulty: 'core',
      examples: ['three-phase-voltages', 'three-phase-power'],
      statement: String.raw`<p>A balanced star-connected load with $Z = 40 + j30\ \Omega$ per phase is connected to an $U = 11$ kV (line-to-line) three-phase supply.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Phase voltage $U_P$ in V`, kind: 'numeric', answer: '11000/sqrt(3)', tol: 0.01,
          hints: [String.raw`In star, each impedance sees the line-to-neutral voltage.`, String.raw`$U_P = U/\sqrt3$.`, String.raw`$11\,000/1.732$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the line-to-line voltage by $\sqrt3$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$U/\sqrt3$`, from: String.raw`U_P=\frac{U}{\sqrt3}`, to: String.raw`U_P=\frac{11\,000}{\sqrt3}=6351\text{ V}`, why: String.raw`Star: the impedance sits between a line and the neutral.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Line current $I$ in A`, kind: 'numeric', answer: '11000/sqrt(3)/50', tol: 0.01,
          hints: [String.raw`Ohm's law for one phase.`, String.raw`$I = U_P/|Z|$, $|Z| = \sqrt{40^2 + 30^2}$.`, String.raw`$|Z| = 50\ \Omega$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We apply Ohm's law to the single-line equivalent.</p>` },
            { type: 'derive', colors: { U: 1, Z: 5 }, steps: [
              { kind: 'calc', label: 'Magnitude of Z', from: String.raw`|Z|=\sqrt{40^2+30^2}`, to: String.raw`|Z|=50\ \Omega`, why: String.raw`pf $= 40/50 = 0.8$.` },
              { kind: 'sub', label: 'Ohm', from: String.raw`I=\frac{\T{U-1}{U_P}}{\T{Z-1}{|Z|}}\qquad U_P=\T{U-2}{6351},\ |Z|=\T{Z-2}{50}`, to: String.raw`I=\frac{\T{U-2}{6351}}{\T{Z-2}{50}}`, arrows: { 'U-2': 'UP', 'Z-2': '|Z|' }, why: String.raw`In star the phase current is the line current.` },
              { kind: 'result', label: String.raw`$6351\div50$`, to: String.raw`I=127.0\text{ A}`, why: String.raw`rms amperes in each line.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Total active power $P$ in MW`, kind: 'numeric', answer: '3*40*(11000/sqrt(3)/50)^2/1e6', tol: 0.01,
          hints: [String.raw`Three phases, each $R I^2$.`, String.raw`$P = 3RI^2$, or $\sqrt3\,UI\cos\varphi$.`, String.raw`$3\cdot40\cdot127.0^2$ W.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take three times the power of one phase and check with $\sqrt3\,UI\cos\varphi$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Three phases', from: String.raw`P=3\,R\,I^2`, to: String.raw`P=3\cdot40\cdot127.0^2=1.936\cdot10^6\text{ W}=1.936\text{ MW}`, why: String.raw`$127.0^2 = 16\,133$.` },
              { kind: 'check', label: String.raw`$\sqrt3\,UI\cos\varphi$`, from: String.raw`P=\sqrt3\,U\,I\cos\varphi`, to: String.raw`\sqrt3\cdot11\,000\cdot127.0\cdot0.8=1.936\text{ MW}\ \checkmark`, why: String.raw`Same answer.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Total reactive power $Q$ in Mvar`, kind: 'numeric', answer: '3*30*(11000/sqrt(3)/50)^2/1e6', tol: 0.01,
          hints: [String.raw`Three phases, each $X I^2$.`, String.raw`$Q = 3XI^2$.`, String.raw`$3\cdot30\cdot127.0^2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take three times $XI^2$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Three phases', from: String.raw`Q=3\,X\,I^2`, to: String.raw`Q=3\cdot30\cdot127.0^2=1.452\text{ Mvar}`, why: String.raw`Positive: inductive. $Q/P = 30/40 = 0.75 = \tan\varphi$.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`The same three impedances are reconnected in <b>delta</b> to the same 11 kV supply. The total active power becomes`, kind: 'choice', choices: ['the same', String.raw`$\sqrt3$ times larger`, '3 times larger', '3 times smaller'], answer: 2,
          hints: [String.raw`In delta each impedance sees the full line voltage.`, String.raw`The voltage across each impedance grows by $\sqrt3$; power goes with voltage squared.`],
          solution: String.raw`In delta $U_P = U = 11$ kV, $\sqrt3$ times more than in star; power per impedance goes with $U_P^2$: $3\times$. Check: $3\cdot40\cdot(11\,000/50)^2 = 5.808$ MW $= 3\cdot1.936$ MW.` },
      ],
    },
    {
      id: 'motor-current',
      title: 'Problem 2 — Line current of a three-phase motor',
      difficulty: 'core',
      examples: ['three-phase-power'],
      statement: String.raw`<p>A three-phase induction motor with a delta-connected stator winding takes $P = 45$ kW at pf $0.82$ lagging from a $U = 400$ V supply.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Line current $I$ in A`, kind: 'numeric', answer: '45000/(sqrt(3)*400*0.82)', tol: 0.01,
          hints: [String.raw`Use the three-phase power formula with line quantities.`, String.raw`$P = \sqrt3\,UI\cos\varphi$; divide both sides by $\sqrt3\,U\cos\varphi$.`, String.raw`$\sqrt3\cdot400\cdot0.82 = 568.1$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We solve $P = \sqrt3\,UI\cos\varphi$ for $I$.</p>` },
            { type: 'derive', colors: { P: 5, U: 1, c: 3, k: 8 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`\T{P-x}{P}=\sqrt3\,\T{U-x}{U}\,\T{c-x}{\cos\varphi}\,I\qquad P=\T{P-1}{45\,000},\ U=\T{U-1}{400},\ \cos\varphi=\T{c-1}{0.82}`, to: String.raw`\T{P-1}{45\,000}=\sqrt3\cdot\T{U-1}{400}\cdot\T{c-1}{0.82}\cdot I`, arrows: { 'P-1': 'P', 'U-1': 'U', 'c-1': 'pf' }, why: String.raw`Watts and volts.` },
              { kind: 'calc', label: String.raw`$\sqrt3\cdot400\cdot0.82$`, from: String.raw`45\,000=\T{k-1}{\sqrt3\cdot400\cdot0.82}\cdot I`, to: String.raw`45\,000=\T{k-1}{568.1}\,I`, why: String.raw`Multiply the known numbers.` },
              { kind: 'both', label: String.raw`Both sides $\div568.1$`, to: String.raw`\frac{45\,000}{\T{k-1}{568.1}}=I`, arrows: { 'k-1': '÷ 568.1' }, why: String.raw`Leaves $I$ alone.` },
              { kind: 'result', label: 'Divide', to: String.raw`I=79.2\text{ A}`, why: String.raw`The current in each supply line.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Apparent power $|S|$ in kVA`, kind: 'numeric', answer: '45/0.82', tol: 0.01,
          hints: [String.raw`$P = |S|\cos\varphi$.`, String.raw`$|S| = P/\text{pf}$, or $\sqrt3\,UI$.`, String.raw`$45/0.82$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the active power by the power factor and check with $\sqrt3\,UI$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P/\text{pf}$`, from: String.raw`|S|=\frac{P}{\cos\varphi}`, to: String.raw`|S|=\frac{45}{0.82}=54.88\text{ kVA}`, why: String.raw`From the power triangle.` },
              { kind: 'check', label: String.raw`$\sqrt3\,UI$`, from: String.raw`|S|=\sqrt3\,U\,I`, to: String.raw`\sqrt3\cdot400\cdot79.2=54.88\text{ kVA}\ \checkmark`, why: String.raw`Same value.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Reactive power $Q$ in kvar`, kind: 'numeric', answer: '45*tan(acos(0.82))', tol: 0.01,
          hints: [String.raw`$Q = P\tan\varphi$ from the AC power module.`, String.raw`$\varphi = \arccos0.82$.`, String.raw`$\tan(\arccos0.82) = 0.698$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $Q = P\tan(\arccos\text{pf})$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Angle', from: String.raw`\varphi=\arccos0.82`, to: String.raw`\varphi=34.92^\circ,\quad \tan\varphi=0.698`, why: String.raw`Degree mode.` },
              { kind: 'result', label: String.raw`$P\tan\varphi$`, from: String.raw`Q=P\tan\varphi`, to: String.raw`Q=45\cdot0.698=31.4\text{ kvar}`, why: String.raw`Check: $\sqrt{45^2 + 31.4^2} = 54.9$ kVA ✓.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Current in one winding of the delta, $I_P$ in A`, kind: 'numeric', answer: '45000/(sqrt(3)*400*0.82)/sqrt(3)', tol: 0.01,
          hints: [String.raw`In delta, each line feeds two windings.`, String.raw`$I_L = \sqrt3\,I_P$.`, String.raw`$I_P = 79.2/\sqrt3$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We solve $I_L = \sqrt3\,I_P$ for the phase current.</p>` },
            { type: 'derive', colors: { r: 8 }, steps: [
              { kind: 'both', label: String.raw`Both sides $\div\sqrt3$`, from: String.raw`I_L=\T{r-1}{\sqrt3}\,I_P`, to: String.raw`\frac{I_L}{\T{r-1}{\sqrt3}}=I_P`, arrows: { 'r-1': '÷ √3' }, why: String.raw`Leaves $I_P$ alone.` },
              { kind: 'result', label: 'Values', to: String.raw`I_P=\frac{79.2}{1.732}=45.7\text{ A}`, why: String.raw`Check: $3\cdot400\cdot45.7\cdot0.82 = 45$ kW ✓ (each winding sees 400 V).` },
            ] },
          ] },
      ],
    },
    {
      id: 'per-unit-zones',
      title: 'Problem 3 — Base voltages, change of base and a sagging load',
      difficulty: 'core',
      examples: ['per-unit', 'impedance-diagram'],
      statement: String.raw`<p>A generator G (35 MVA, 10.5 kV, $x = 20\,\%$) feeds a transmission line ($X = 50\ \Omega$) through a transformer T (40 MVA, 132/11 kV, $x = 10\,\%$). The system base is $S_{base} = 100$ MVA and $U_{base} = 138$ kV in the line zone.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Base voltage in the generator zone, in kV`, kind: 'numeric', answer: '11.5', tol: 0.005,
          hints: [String.raw`Base voltages follow the transformer's rated ratio.`, String.raw`$U_{base,LV} = U_{base,HV}\cdot\frac{11}{132}$.`, String.raw`$138\cdot11/132$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We carry the base voltage through the transformer ratio.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Through the ratio', from: String.raw`U_{base,LV}=U_{base,HV}\cdot\frac{U_{LV,n}}{U_{HV,n}}`, to: String.raw`U_{base,LV}=138\cdot\frac{11}{132}=11.5\text{ kV}`, why: String.raw`Not 11 kV: the HV base (138 kV) differs from the rating (132 kV).` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Base impedance in the line zone, in Ω`, kind: 'numeric', answer: '138^2/100', tol: 0.005,
          hints: [String.raw`kV² over MVA.`, String.raw`$Z_{base} = U_{base}^2/S_{base}$.`, String.raw`$138^2/100$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $Z_{base} = U_{base}^2/S_{base}$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'kV²/MVA', from: String.raw`Z_{base}=\frac{U_{base}^2}{S_{base}}`, to: String.raw`Z_{base}=\frac{138^2}{100}=190.44\ \Omega`, why: String.raw`$138^2 = 19\,044$.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Transformer reactance on the system base, in pu`, kind: 'numeric', answer: '0.1*(100/40)*(132/138)^2', tol: 0.005,
          hints: [String.raw`Change of base: both power and voltage differ.`, String.raw`$x_{new} = 0.10\cdot\frac{100}{40}\cdot\left(\frac{132}{138}\right)^2$ (HV side).`, String.raw`$0.25\cdot0.9149$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We apply the change-of-base formula on the HV side.</p>` },
            { type: 'derive', colors: { n: 2, o: 1 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`x_{new}=x_{old}\cdot\frac{\T{n-1}{S_{new}}}{\T{o-1}{S_{old}}}\cdot\left(\frac{\T{o-2}{U_{old}}}{\T{n-2}{U_{new}}}\right)^2\qquad S_{new}=\T{n-3}{100},\ S_{old}=\T{o-3}{40},\ U_{old}=\T{o-4}{132},\ U_{new}=\T{n-4}{138}`, to: String.raw`x_{new}=0.10\cdot\frac{\T{n-3}{100}}{\T{o-3}{40}}\cdot\left(\frac{\T{o-4}{132}}{\T{n-4}{138}}\right)^2`, arrows: { 'n-3': '', 'o-3': '', 'o-4': '', 'n-4': '' }, why: String.raw`The rating is on 132 kV; the zone base is 138 kV.` },
              { kind: 'calc', label: 'Ratios', to: String.raw`x_{new}=0.10\cdot2.5\cdot0.9149`, why: String.raw`$(132/138)^2 = 0.9566^2 = 0.9149$.` },
              { kind: 'result', label: 'Multiply', to: String.raw`x_{new}=0.2287\text{ pu}`, why: String.raw`From the LV side, $(11/11.5)^2$ gives the same 0.9149.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Generator reactance on the system base, in pu`, kind: 'numeric', answer: '0.2*(100/35)*(10.5/11.5)^2', tol: 0.005,
          hints: [String.raw`Which base voltage does the generator zone have? (part a)`, String.raw`$x_{new} = 0.20\cdot\frac{100}{35}\cdot\left(\frac{10.5}{11.5}\right)^2$.`, String.raw`$0.5714\cdot0.8336$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We change base with the generator zone base voltage 11.5 kV.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Change of base', from: String.raw`x_{new}=0.20\cdot\frac{100}{35}\cdot\left(\frac{10.5}{11.5}\right)^2`, to: String.raw`x_{new}=0.20\cdot2.857\cdot0.8336`, why: String.raw`$(10.5/11.5)^2 = 0.9130^2 = 0.8336$.` },
              { kind: 'result', label: 'Multiply', to: String.raw`x_{new}=0.4764\text{ pu}`, why: String.raw`Using 11 kV by mistake would give 0.521 pu.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Line reactance in pu`, kind: 'numeric', answer: '50/190.44', tol: 0.005,
          hints: [String.raw`Ohms over the base impedance of the line zone.`, String.raw`Use part (b).`, String.raw`$50/190.44$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the line ohms by the line-zone base impedance.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Ohms over base', from: String.raw`x_{line}=\frac{X}{Z_{base}}`, to: String.raw`x_{line}=\frac{50}{190.44}=0.2625\text{ pu}`, why: String.raw`The line is in the 138 kV zone.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`A constant-impedance load takes 20 MW at 1.0 pu voltage. What does it take when the voltage sags to 0.94 pu? (MW)`, kind: 'numeric', answer: '20*0.94^2', tol: 0.005,
          hints: [String.raw`$P = P_0(V/V_0)^N$.`, String.raw`Constant impedance: $N = 2$.`, String.raw`$20\cdot0.94^2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use the voltage-dependence model with $N = 2$.</p>` },
            { type: 'derive', colors: { P: 5, V: 1, N: 3 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`P=\T{P-1}{P_0}\left(\frac{\T{V-1}{V}}{V_0}\right)^{\T{N-1}{N}}\qquad P_0=\T{P-2}{20},\ V=\T{V-2}{0.94},\ N=\T{N-2}{2}`, to: String.raw`P=\T{P-2}{20}\cdot\T{V-2}{0.94}^{\T{N-2}{2}}`, arrows: { 'P-2': '', 'V-2': '', 'N-2': '' }, why: String.raw`$V_0 = 1$ pu.` },
              { kind: 'result', label: String.raw`$0.94^2=0.8836$`, to: String.raw`P=17.67\text{ MW}`, why: String.raw`A 6 % sag removes about 12 % of the power.` },
            ] },
          ] },
      ],
    },
    {
      id: 'pcc-thevenin',
      title: 'Problem 4 — Per-unit impedances and the Thévenin impedance at the PCC',
      difficulty: 'challenge',
      examples: ['impedance-diagram', 'per-unit'],
      statement: String.raw`<p>Generators G1 (100 MVA, 11 kV, $X = 15\,\%$) and G2 (50 MVA, 11 kV, $X = 12\,\%$) feed bus 1. A step-up transformer T1 (100 MVA, 11/132 kV, $X = 0.10$ pu), a line ($X = 52.272\ \Omega$) and a step-down transformer T2 (80 MVA, 132/11 kV, $X = 0.08$ pu) lead to the point of common coupling (PCC), where two induction motors are connected: M1 (40 MVA, 10 kV, $X = 20\,\%$) and M2 (20 MVA, 10 kV, $X = 15\,\%$). Base: 100 MVA and 11 kV at the generators. Model the motors as constant impedances $R + jX$ from their nominal values.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Reactance of G2 on the system base (pu)`, kind: 'numeric', answer: '0.24', tol: 0.005,
          hints: [String.raw`Rated voltage equals the base voltage.`, String.raw`Only the power ratio: $0.12\cdot100/50$.`, String.raw`$0.12\cdot2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We change the power base only.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Power ratio', from: String.raw`x_{G2}=0.12\cdot\frac{100}{50}`, to: String.raw`x_{G2}=0.24\text{ pu}`, why: String.raw`G1 stays 0.15 pu (already on 100 MVA, 11 kV).` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Line reactance (pu)`, kind: 'numeric', answer: '52.272/174.24', tol: 0.005,
          hints: [String.raw`Which base voltage does the line zone have?`, String.raw`$U_{base} = 11\cdot132/11 = 132$ kV, $Z_{base} = 132^2/100$.`, String.raw`$52.272/174.24$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find the line-zone base impedance and divide.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Zone base', from: String.raw`Z_{base}=\frac{132^2}{100}`, to: String.raw`Z_{base}=174.24\ \Omega`, why: String.raw`The line zone base is 132 kV.` },
              { kind: 'result', label: 'Ohms over base', from: String.raw`x_{line}=\frac{52.272}{174.24}`, to: String.raw`x_{line}=0.30\text{ pu}`, why: String.raw`Ohms over base ohms.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Reactance of T2 on the system base (pu)`, kind: 'numeric', answer: '0.1', tol: 0.005,
          hints: [String.raw`Its voltage ratio matches the zone bases.`, String.raw`$0.08\cdot100/80$.`, String.raw`$0.08\cdot1.25$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We change the power base only.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Power ratio', from: String.raw`x_{T2}=0.08\cdot\frac{100}{80}`, to: String.raw`x_{T2}=0.10\text{ pu}`, why: String.raw`T1 stays 0.10 pu.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Resistance of M1 in pu`, kind: 'numeric', answer: 'sqrt(2.5^2-0.5^2)/1.21', tol: 0.005,
          hints: [String.raw`$|Z| = U_n^2/S_n$ and $X = x|Z|$ in ohms first.`, String.raw`$|Z| = 10^2/40 = 2.5\ \Omega$, $X = 0.5\ \Omega$, $R = \sqrt{|Z|^2 - X^2}$.`, String.raw`$R = 2.449\ \Omega$; divide by $Z_{base} = 11^2/100 = 1.21\ \Omega$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We build the motor impedance in ohms from its rating, take $R$ from the triangle and divide by the PCC base impedance.</p>` },
            { type: 'derive', colors: { Z: 5, X: 7 }, steps: [
              { kind: 'calc', label: 'Nominal impedance', from: String.raw`|Z|=\frac{U_n^2}{S_n}`, to: String.raw`\T{Z-1}{|Z|}=\frac{10^2}{40}=2.5\ \Omega`, why: String.raw`kV²/MVA.` },
              { kind: 'calc', label: 'Reactance', from: String.raw`X=x\,|Z|`, to: String.raw`\T{X-1}{X}=0.2\cdot2.5=0.5\ \Omega`, why: String.raw`On its own base.` },
              { kind: 'sub', label: 'Triangle', from: String.raw`R=\sqrt{\T{Z-2}{|Z|}^2-\T{X-2}{X}^2}\qquad |Z|=\T{Z-1}{2.5},\ X=\T{X-1}{0.5}`, to: String.raw`R=\sqrt{\T{Z-1}{2.5}^2-\T{X-1}{0.5}^2}`, arrows: { 'Z-1': '', 'X-1': '' }, why: String.raw`$6.25 - 0.25 = 6$.` },
              { kind: 'calc', label: 'Root', to: String.raw`R=\sqrt6=2.449\ \Omega`, why: String.raw`In ohms.` },
              { kind: 'result', label: String.raw`$\div Z_{base}=1.21\ \Omega$`, to: String.raw`R_{pu}=\frac{2.449}{1.21}=2.024\text{ pu}`, why: String.raw`The PCC base is 11 kV.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Reactance of M1 in pu`, kind: 'numeric', answer: '0.5/1.21', tol: 0.005,
          hints: [String.raw`You have $X$ in ohms from (d).`, String.raw`$X_{pu} = X/Z_{base}$.`, String.raw`$0.5/1.21$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the motor reactance in ohms by the PCC base impedance.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Ohms over base', from: String.raw`X_{pu}=\frac{X}{Z_{base}}`, to: String.raw`X_{pu}=\frac{0.5}{1.21}=0.413\text{ pu}`, why: String.raw`So $Z_{M1} = 2.024 + j\,0.413$ pu. In the same way $Z_{M2} = 4.085 + j\,0.620$ pu.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Thévenin reactance at the PCC with the motors treated as loads (source side only), in pu`, kind: 'numeric', answer: '0.15*0.24/(0.15+0.24)+0.1+0.3+0.1', tol: 0.005,
          hints: [String.raw`Short the generator EMFs; the generators are in parallel.`, String.raw`$x_G = \frac{0.15\cdot0.24}{0.15 + 0.24}$, then add T1, line, T2 in series.`, String.raw`$x_G = 0.0923$ pu.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We combine the generators in parallel and add the series elements.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Generators in parallel', from: String.raw`x_G=\frac{x_{G1}\,x_{G2}}{x_{G1}+x_{G2}}`, to: String.raw`x_G=\frac{0.15\cdot0.24}{0.15+0.24}=0.0923\text{ pu}`, why: String.raw`Product over sum.` },
              { kind: 'result', label: 'Series', from: String.raw`X_{src}=x_G+x_{T1}+x_{line}+x_{T2}`, to: String.raw`X_{src}=0.0923+0.10+0.30+0.10=0.592\text{ pu}`, why: String.raw`$Z_{src} = j\,0.592$ pu.` },
            ] },
          ] },
        { label: '(g)', prompt: String.raw`Thévenin impedance at the PCC with both motors in parallel: real part (pu)`, kind: 'numeric', answer: 'real(1/(1/(0.592308i)+1/(2.02437+0.413223i)+1/(4.08548+0.619835i)))', tol: 0.005,
          hints: [String.raw`Three parallel branches at the PCC: source side, M1, M2.`, String.raw`Add the admittances: $Y = \frac{1}{j0.592} + \frac{1}{Z_{M1}} + \frac{1}{Z_{M2}}$, then invert.`, String.raw`$\frac{1}{Z_{M1}} = 0.4742 - j\,0.0968$, $\frac{1}{Z_{M2}} = 0.2393 - j\,0.0363$, $\frac{1}{j0.592} = -j\,1.688$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add the three admittances at the PCC and invert the sum.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Admittances', from: String.raw`Y_{src}=\frac{1}{j\,0.592},\ Y_{M1}=\frac{1}{2.024+j\,0.413},\ Y_{M2}=\frac{1}{4.085+j\,0.620}`, to: String.raw`Y_{src}=-j\,1.688,\ Y_{M1}=0.4742-j\,0.0968,\ Y_{M2}=0.2393-j\,0.0363`, why: String.raw`Invert each magnitude and flip each angle.` },
              { kind: 'calc', label: 'Add', from: String.raw`Y_{Th}=Y_{src}+Y_{M1}+Y_{M2}`, to: String.raw`Y_{Th}=0.7135-j\,1.8214=1.956\angle-68.61^\circ`, why: String.raw`Real parts and imaginary parts separately.` },
              { kind: 'result', label: 'Invert', from: String.raw`Z_{Th}=\frac{1}{Y_{Th}}`, to: String.raw`Z_{Th}=0.5112\angle68.61^\circ=0.1865+j\,0.4760\text{ pu}`, why: String.raw`Lower than $j\,0.592$: the motors provide parallel paths.` },
            ] },
          ] },
        { label: '(h)', prompt: String.raw`... and its imaginary part (pu)`, kind: 'numeric', answer: 'imag(1/(1/(0.592308i)+1/(2.02437+0.413223i)+1/(4.08548+0.619835i)))', tol: 0.005,
          hints: [String.raw`Same complex number as in (g).`, String.raw`$Z_{Th} = 0.5112\angle68.61^\circ$.`, String.raw`$0.5112\sin68.61^\circ$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take the imaginary part of $Z_{Th}$ from (g).</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Imaginary part', from: String.raw`X_{Th}=|Z_{Th}|\sin68.61^\circ`, to: String.raw`X_{Th}=0.5112\cdot0.9311=0.476\text{ pu}`, why: String.raw`$Z_{Th} = 0.1865 + j\,0.4760$ pu.` },
            ] },
          ] },
        { label: '(i)', kind: 'writeup', prompt: String.raw`Write a Live Script: the per-unit value of every element (with the formula used), a description of the impedance diagram, both Thévenin impedances, and a MATLAB check of (g)–(h).` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 4 — per-unit impedances and Thevenin impedance at the PCC' },
        { type: 'text', content: 'We choose $S_{base} = 100$ MVA and $U_{base} = 11$ kV at the generators. Through the 11/132 kV and 132/11 kV transformers the base voltage is 132 kV on the line and 11 kV at the PCC.' },
        { type: 'text', content: 'We move the generators and transformers to the system base with $Z_{new} = Z_{old}\\,(S_{new}/S_{old})(U_{old}/U_{new})^2$ (here all voltage ratios are 1):' },
        { type: 'equation', content: String.raw`x_{G1} = 0.15,\quad x_{G2} = 0.12\cdot\frac{100}{50} = 0.24,\quad x_{T1} = 0.10,\quad x_{T2} = 0.08\cdot\frac{100}{80} = 0.10\ \text{pu}` },
        { type: 'text', content: 'We divide the line ohms by the base impedance of the 132 kV zone:' },
        { type: 'equation', content: String.raw`Z_{base} = \frac{132^2}{100} = 174.24\ \Omega,\qquad x_{line} = \frac{52.272}{174.24} = 0.30\ \text{pu}` },
        { type: 'text', content: 'We model each motor as $R + jX$: $|Z| = U_n^2/S_n$, $X = x|Z|$, $R = \\sqrt{|Z|^2 - X^2}$, divided by $Z_{base} = 11^2/100 = 1.21\\ \\Omega$:' },
        { type: 'equation', content: String.raw`Z_{M1} = \frac{2.449 + j\,0.5}{1.21} = 2.024 + j\,0.413,\qquad Z_{M2} = \frac{4.943 + j\,0.75}{1.21} = 4.085 + j\,0.620\ \text{pu}` },
        { type: 'text', content: 'Impedance diagram: two generator branches (EMF in series with $j0.15$ and $j0.24$) from the reference to bus 1; then $j0.10$ (T1), $j0.30$ (line) and $j0.10$ (T2) in series to the PCC; from the PCC two motor branches $Z_{M1}$ and $Z_{M2}$ to the reference.' },
        { type: 'text', content: 'With the EMFs shorted and the motors treated as loads, the Thevenin impedance at the PCC is the source side:' },
        { type: 'equation', content: String.raw`Z_{src} = j\left(\frac{0.15\cdot0.24}{0.15 + 0.24} + 0.10 + 0.30 + 0.10\right) = j\,0.592\ \text{pu}` },
        { type: 'text', content: 'If the motors are included in parallel, the admittances add:' },
        { type: 'equation', content: String.raw`Z_{Th} = \frac{1}{\frac{1}{j0.592} + \frac{1}{Z_{M1}} + \frac{1}{Z_{M2}}} = 0.1865 + j\,0.4760 = 0.511\angle68.6^\circ\ \text{pu}` },
        { type: 'code', content: "xG = 0.15*0.24/(0.15+0.24);\nZsrc = 1j*(xG + 0.10 + 0.30 + 0.10)\nZb = 11^2/100;\nZM1 = (sqrt(2.5^2-0.5^2) + 0.5j)/Zb\nZM2 = (sqrt(5^2-0.75^2) + 0.75j)/Zb\nZth = 1/(1/Zsrc + 1/ZM1 + 1/ZM2)" },
      ],
    },
  ],
};
