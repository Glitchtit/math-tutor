// Electrical engineering course (EE.EES.300) — AC power. Lecture 1 (power slides), Exercise 1.3, Exercise 2.1.

const FEEDER_SVG = String.raw`<svg viewBox="0 0 440 180" role="img" aria-label="A source Vs on the left feeds the load impedance ZL on the right through the feeder impedance Zf in the top wire. The current I flows clockwise; VL is the voltage across the load.">
  <path class="sch" d="M60 70 V30 H140 M240 30 H340 V60 M340 120 V150 H60 V110"/>
  <rect class="sch" x="140" y="20" width="100" height="20"/>
  <rect class="sch" x="330" y="60" width="20" height="60"/>
  <circle class="sch" cx="60" cy="90" r="20"/>
  <text class="sch-t" x="55" y="86">+</text><text class="sch-t" x="56" y="104">−</text>
  <text class="sch-t" x="10" y="94">Vs</text>
  <text class="sch-t" x="132" y="13">feeder Zf = Rf + jXf</text>
  <text class="sch-t" x="362" y="86">load</text><text class="sch-t" x="362" y="104">ZL</text>
  <text class="sch-t" x="312" y="76">+</text><text class="sch-t" x="313" y="118">−</text><text class="sch-t" x="290" y="98">VL</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M262 44 H298"/><polygon class="fa" points="298,39 308,44 298,49"/>
  <text class="ca" x="276" y="62" style="font-size:14px">I</text>
</svg>`;

const TRIANGLE_SVG = String.raw`<svg viewBox="0 0 470 185" role="img" aria-label="Two power triangles. Left, lagging (inductive): P points right, Q points up, S is the hypotenuse at angle phi above P. Right, leading (capacitive): P points right, Q points down, S lies below P.">
  <text class="sch-t" x="30" y="18">lagging (inductive)</text>
  <path class="sa" style="stroke-width:2.5;fill:none" d="M30 150 H180"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M180 150 V60"/>
  <path class="sc" style="stroke-width:2.5;fill:none" d="M30 150 L180 60"/>
  <path class="sch" style="stroke-width:1.2" d="M75 150 A45 45 0 0 0 68.6 126.8"/>
  <text class="sch-t" x="82" y="144">φ</text>
  <text class="ca" x="85" y="170" style="font-size:13px">P (W)</text>
  <text class="cb" x="188" y="110" style="font-size:13px">Q &gt; 0 (var)</text>
  <text class="cc" x="60" y="92" style="font-size:13px">|S| (VA)</text>
  <text class="sch-t" x="260" y="18">leading (capacitive)</text>
  <path class="sa" style="stroke-width:2.5;fill:none" d="M260 40 H410"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M410 40 V130"/>
  <path class="sc" style="stroke-width:2.5;fill:none" d="M260 40 L410 130"/>
  <path class="sch" style="stroke-width:1.2" d="M305 40 A45 45 0 0 1 298.6 63.2"/>
  <text class="sch-t" x="312" y="58">φ</text>
  <text class="ca" x="318" y="32" style="font-size:13px">P (W)</text>
  <text class="cb" x="416" y="90" style="font-size:13px">Q &lt; 0</text>
  <text class="cc" x="290" y="112" style="font-size:13px">|S| (VA)</text>
</svg>`;

const IMP_TRIANGLE_SVG = String.raw`<svg viewBox="0 0 300 170" role="img" aria-label="Impedance triangle: R along the bottom, X straight up at its right end, the magnitude of Z as the hypotenuse; the angle phi lies between R and Z.">
  <path class="sa" style="stroke-width:2.5;fill:none" d="M40 140 H200"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M200 140 V20"/>
  <path class="sc" style="stroke-width:2.5;fill:none" d="M40 140 L200 20"/>
  <path class="sch" style="stroke-width:1" d="M188 140 V128 H200"/>
  <path class="sch" style="stroke-width:1.2" d="M85 140 A45 45 0 0 0 76 113"/>
  <text class="sch-t" x="92" y="134">φ</text>
  <text class="ca" x="112" y="160" style="font-size:13px">R</text>
  <text class="cb" x="208" y="85" style="font-size:13px">X</text>
  <text class="cc" x="92" y="72" style="font-size:13px">|Z|</text>
</svg>`;

const PARALLEL_SVG = String.raw`<svg viewBox="0 0 470 185" role="img" aria-label="A source voltage V on the left feeds three loads connected in parallel between the top and bottom wires. The total current I enters from the left.">
  <path class="sch" d="M40 40 H380 M40 150 H380 M120 40 V65 M120 125 V150 M240 40 V65 M240 125 V150 M360 40 V65 M360 125 V150"/>
  <circle class="sch" cx="40" cy="40" r="4"/><circle class="sch" cx="40" cy="150" r="4"/>
  <rect class="sch" x="110" y="65" width="20" height="60"/><rect class="sch" x="230" y="65" width="20" height="60"/><rect class="sch" x="350" y="65" width="20" height="60"/>
  <text class="sch-t" x="34" y="70">+</text><text class="sch-t" x="35" y="132">−</text><text class="sch-t" x="32" y="101">V</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M56 28 H88"/><polygon class="fa" points="88,23 98,28 88,33"/>
  <text class="ca" x="66" y="20" style="font-size:14px">I</text>
  <text class="sch-t" x="136" y="92">P₁</text><text class="sch-t" x="136" y="108">pf₁</text>
  <text class="sch-t" x="256" y="92">P₂</text><text class="sch-t" x="256" y="108">pf₂</text>
  <text class="sch-t" x="376" y="92">P₃</text><text class="sch-t" x="376" y="108">pf₃</text>
</svg>`;

export default {
  id: 'ee-ac-power',
  number: 4,
  part: 'ee-circuits',
  title: 'AC power: P, Q, S and power factor',
  summary: 'Instantaneous power p(t) = VI cos φ + VI cos(2ωt − φ), active and reactive power P = VI cos φ and Q = VI sin φ, complex power S = VI* (conjugate!), the power triangle, lagging and leading power factor, power at the source and at the load through a feeder, and parallel loads given P and pf (Q = P tan φ).',
  intro: String.raw`<p>A heater, a motor and a capacitor bank on the same 230 V supply all draw current, but only part of that current does useful work. This module splits AC power into its pieces: the <b>active power</b> $P$ that is really consumed, the <b>reactive power</b> $Q$ that sloshes back and forth, and the <b>complex power</b> $S = \mathbf V\mathbf I^*$ that holds both.</p>
<p>It follows the power slides of lecture 1, exercise 1.3 (a source feeding a load through a feeder) and exercise 2.1 (parallel loads given by $P$ and power factor). It is the last module of <i>AC circuits &amp; power</i> and ends with an exam-style problem that combines phasors, impedance and power.</p>`,
  lessons: [
    {
      id: 'instantaneous-power',
      title: 'Instantaneous power, P and Q',
      blocks: [
        /* 0 */ { type: 'text', html: String.raw`<p>Instantaneous power is voltage times current at every moment: $p(t) = v(t)\,i(t)$. For a sinusoidal voltage across an impedance, the current is a sinusoid shifted by the impedance angle $\varphi$. Move $\varphi$ below and watch the power curve $p(t)$ (green) and its average (dashed).</p>` },
        /* 1 */ { type: 'widget', name: 'plot', config: {
          title: 'Voltage, current and power (rms values V = I = 1, 50 Hz)',
          functions: [
            { expr: 'sqrt(2)*cos(2*pi*x/20)', label: '$v(t)$' },
            { expr: 'sqrt(2)*cos(2*pi*x/20 - phi*pi/180)', label: '$i(t)$' },
            { expr: '2*cos(2*pi*x/20).*cos(2*pi*x/20 - phi*pi/180)', label: '$p(t)=v\\,i$' },
            { expr: 'cos(phi*pi/180) + 0*x', label: '$P$ (average)', dash: true },
          ],
          params: { phi: { min: -90, max: 90, value: 30, step: 1, label: '$\\varphi$ (degrees, current lags by $\\varphi$)' } },
          xlim: [0, 40], ylim: [-1.6, 2.2],
          xlabel: 't (ms)', ylabel: 'per unit',
          readout: '$P = VI\\cos\\varphi = {{cos(phi*pi/180)}}\\,VI$, $\\quad Q = VI\\sin\\varphi = {{sin(phi*pi/180)}}\\,VI$',
        } },
        /* 2 */ { type: 'callout', kind: 'def', title: 'Active power, reactive power, power factor', html: String.raw`<p>With rms values $V$, $I$ and $\varphi = \theta_v - \theta_i$ (voltage angle minus current angle):</p>
$$p(t) = VI\cos\varphi + VI\cos(2\omega t - \varphi)$$
<ul><li><b>Active power</b> $P = VI\cos\varphi$ in watts (W): the average of $p(t)$, the power that does work.</li>
<li><b>Reactive power</b> $Q = VI\sin\varphi$ in volt-ampere reactive (var): energy stored and returned every cycle.</li>
<li><b>Power factor</b> $\text{pf} = \cos\varphi$. $Q > 0$: inductive load, current <b>lags</b> the voltage (pf lagging). $Q < 0$: capacitive load, current <b>leads</b> (pf leading).</li>
<li>For an impedance $Z = R + jX$ carrying current $I$: $P = R I^2$ and $Q = X I^2$.</li></ul>` },
        /* 3 */ { type: 'refresher', title: 'Product of two cosines', html: String.raw`<p>$$\cos A\cos B = \tfrac12\left[\cos(A - B) + \cos(A + B)\right]$$ A product of two cosines is half the cosine of the difference plus half the cosine of the sum. Check with $A = B = 0$: $1\cdot 1 = \frac12(1 + 1)$.</p>` },
        /* 4 */ { type: 'derive', symbolic: true, title: String.raw`Instantaneous power of an impedance`, colors: { v: 1, Vm: 1, i: 2, Im: 2, c: 3, k: 8, VI: 4 }, steps: [
          { kind: 'sub', label: String.raw`Insert $v(t)$ and $i(t)$`,
            from: String.raw`p(t)=\T{v-1}{v(t)}\,\T{i-1}{i(t)}\qquad v=\T{v-2}{V_m\cos\omega t},\ i=\T{i-2}{I_m\cos(\omega t-\varphi)}`,
            to: String.raw`p(t)=\T{v-2}{V_m\cos\omega t}\cdot\T{i-2}{I_m\cos(\omega t-\varphi)}`, arrows: { 'v-2': 'v(t)', 'i-2': 'i(t)' },
            why: String.raw`Power is voltage times current at every instant. The voltage is the reference (angle 0); the current lags it by $\varphi$, the impedance angle.` },
          { kind: 'factor', label: 'Constants to the front',
            from: String.raw`p(t)=\T{Vm-1}{V_m}\,\T{c-1}{\cos\omega t}\cdot\T{Im-1}{I_m}\,\T{c-2}{\cos(\omega t-\varphi)}`,
            to: String.raw`p(t)=\T{Vm-1}{V_m}\,\T{Im-1}{I_m}\cdot\T{c-1}{\cos\omega t}\,\T{c-2}{\cos(\omega t-\varphi)}`, arrows: { 'Im-1': 'constants together' },
            why: String.raw`A product can be taken in any order, so the two amplitudes go side by side and the two cosines side by side.` },
          { kind: 'sub', label: String.raw`$\cos A\cos B=\frac12[\cos(A-B)+\cos(A+B)]$`,
            to: String.raw`p(t)=\T{Vm-1}{V_m}\,\T{Im-1}{I_m}\cdot\frac{1}{2}\left[\T{c-3}{\cos\varphi}+\T{c-4}{\cos(2\omega t-\varphi)}\right]`,
            map: { 'c-1': ['c-3', 'c-4'], 'c-2': ['c-3', 'c-4'] }, arrows: { 'c-1': 'A − B = φ', 'c-2': 'A + B = 2ωt − φ' },
            why: String.raw`With $A = \omega t$ and $B = \omega t - \varphi$: $A - B = \varphi$ and $A + B = 2\omega t - \varphi$. The product of two cosines becomes a sum.` },
          { kind: 'sub', label: String.raw`rms values: $V_m=\sqrt2\,V$, $I_m=\sqrt2\,I$`,
            from: String.raw`p(t)=\T{Vm-1}{V_m}\,\T{Im-1}{I_m}\cdot\frac{1}{2}[\cos\varphi+\cos(2\omega t-\varphi)]\qquad V_m=\T{Vm-2}{\sqrt2\,V},\ I_m=\T{Im-2}{\sqrt2\,I}`,
            to: String.raw`p(t)=\T{Vm-2}{\sqrt2\,V}\cdot\T{Im-2}{\sqrt2\,I}\cdot\frac{1}{2}[\cos\varphi+\cos(2\omega t-\varphi)]`, arrows: { 'Vm-2': 'Vm = √2 V', 'Im-2': 'Im = √2 I' },
            why: String.raw`The course works with rms values $V$ and $I$ (no subscript). A peak value is $\sqrt2$ times the rms value.` },
          { kind: 'calc', label: String.raw`$\sqrt2\cdot\sqrt2\cdot\frac12=1$`,
            from: String.raw`p(t)=\T{k-1}{\sqrt2}\,V\cdot\T{k-2}{\sqrt2}\,I\cdot\T{k-3}{\frac{1}{2}}[\cos\varphi+\cos(2\omega t-\varphi)]`,
            to: String.raw`p(t)=V\,I\,[\cos\varphi+\cos(2\omega t-\varphi)]`,
            why: String.raw`$\sqrt2\cdot\sqrt2 = 2$ and $2\cdot\frac12 = 1$: the three numbers together are just 1.` },
          { kind: 'expand', label: String.raw`Multiply $VI$ into the bracket`,
            from: String.raw`p(t)=\T{VI-1}{VI}\,[\cos\varphi+\cos(2\omega t-\varphi)]`,
            to: String.raw`p(t)=\T{VI-1}{VI}\cos\varphi+\T{VI-2}{VI}\cos(2\omega t-\varphi)`, map: { 'VI-1': ['VI-1', 'VI-2'] }, arrows: { 'VI-1': '× each term' },
            why: String.raw`Two parts: a constant $VI\cos\varphi$, and a cosine at <b>twice</b> the supply frequency with amplitude $VI$.` },
          { kind: 'calculus', label: String.raw`Average over one period $T$`,
            from: String.raw`P=\frac{1}{T}\int_0^T p\,dt=\T{VI-1}{VI\cos\varphi}+\T{VI-2}{\frac{1}{T}\int_0^T VI\cos(2\omega t-\varphi)\,dt}`,
            to: String.raw`P=\T{VI-1}{VI\cos\varphi}`,
            why: String.raw`The double-frequency cosine has equal positive and negative halves, so its average over a period is 0. The constant term is its own average: the <b>active power</b> is $P = VI\cos\varphi$.` },
        ] },
        /* 5 */ { type: 'derive', title: String.raw`With numbers: $V = 230$ V, $I = 10$ A, $\varphi = 30^\circ$`, given: String.raw`\T{V-0}{V}=230\text{ V},\quad \T{I-0}{I}=10\text{ A},\quad \T{p-0}{\varphi}=30^\circ`, colors: { V: 1, I: 2, p: 3, n: 4 }, steps: [
          { kind: 'sub', label: 'Put the values into $p(t)$',
            from: String.raw`p(t)=\T{V-x}{V}\,\T{I-x}{I}\cos\T{p-x}{\varphi}+VI\cos(2\omega t-\varphi)\qquad V=\T{V-1}{230},\ I=\T{I-1}{10},\ \varphi=\T{p-1}{30^\circ}`,
            to: String.raw`p(t)=\T{V-1}{230}\cdot\T{I-1}{10}\cos\T{p-1}{30^\circ}+\T{V-2}{230}\cdot\T{I-2}{10}\cos(2\omega t-\T{p-2}{30^\circ})`,
            map: { 'V-1': ['V-1', 'V-2'], 'I-1': ['I-1', 'I-2'], 'p-1': ['p-1', 'p-2'] }, arrows: { 'V-1': 'V = 230 V', 'I-1': 'I = 10 A', 'p-1': 'φ = 30°' },
            why: String.raw`Each value goes into both terms and keeps the colour of its symbol.` },
          { kind: 'calc', label: String.raw`$230\cdot10=2300$`, to: String.raw`p(t)=\T{n-1}{2300}\cos30^\circ+\T{n-2}{2300}\cos(2\omega t-30^\circ)`,
            why: String.raw`$VI = 2300$ VA is the amplitude of the oscillating part.` },
          { kind: 'calc', label: String.raw`$2300\cos30^\circ=2300\cdot0.866$`, to: String.raw`p(t)=1991.9+2300\cos(2\omega t-30^\circ)\ \text{W}`,
            why: String.raw`The constant part is the active power: $P = 1991.9$ W $\approx 1.99$ kW.` },
          { kind: 'calc', label: String.raw`Largest value: the cosine is $+1$`, from: String.raw`p_{max}=1991.9+2300\cdot(+1)`, to: String.raw`p_{max}=4291.9\text{ W}`,
            why: String.raw`At the peak, the load takes about 4.3 kW.` },
          { kind: 'calc', label: String.raw`Smallest value: the cosine is $-1$`, from: String.raw`p_{min}=1991.9+2300\cdot(-1)`, to: String.raw`p_{min}=-308.1\text{ W}`,
            why: String.raw`Negative: for a short part of every cycle the load sends energy <b>back</b> to the source. That is the stored energy of the inductive part.` },
          { kind: 'check', label: 'The average lies halfway between the extremes', from: String.raw`P=\frac{p_{max}+p_{min}}{2}`, to: String.raw`P=\frac{4291.9+(-308.1)}{2}=1991.9\text{ W}\ \checkmark`,
            why: String.raw`The oscillating part is a symmetric cosine around $P$, so $P$ sits exactly in the middle.` },
        ] },
        /* 6 */ { type: 'text', html: String.raw`<p><b>Impedance triangle.</b> The impedance $Z = R + jX = |Z|\angle\varphi$ has the same angle $\varphi$ as the voltage–current shift, so $\cos\varphi = \dfrac{R}{|Z|}$ and $\sin\varphi = \dfrac{X}{|Z|}$. With Ohm's law $V = |Z|\,I$ this turns $P = VI\cos\varphi$ into a formula in $R$ and $I$ only.</p>` },
        /* 7 */ { type: 'derive', symbolic: true, title: String.raw`From $P = VI\cos\varphi$ to $P = R I^2$`, colors: { V: 1, I: 2, c: 3, Z: 5 }, steps: [
          { kind: 'sub', label: String.raw`Ohm: $V=|Z|\,I$`, from: String.raw`P=\T{V-1}{V}\,I\cos\varphi\qquad V=\T{V-2}{|Z|\,I}`, to: String.raw`P=\T{V-2}{|Z|\,I}\cdot I\cos\varphi`, arrows: { 'V-2': 'V = |Z| I' },
            why: String.raw`The rms voltage across an impedance is its magnitude times the rms current.` },
          { kind: 'calc', label: String.raw`$I\cdot I=I^2$`, from: String.raw`P=|Z|\,\T{I-1}{I}\cdot\T{I-2}{I}\cos\varphi`, to: String.raw`P=|Z|\,\T{I-3}{I^2}\cos\varphi`, map: { 'I-1': 'I-3', 'I-2': 'I-3' }, arrows: { 'I-2': 'I · I' },
            why: String.raw`Two factors $I$ make $I^2$.` },
          { kind: 'sub', label: String.raw`Impedance triangle: $\cos\varphi=\frac{R}{|Z|}$`, from: String.raw`P=|Z|\,I^2\,\T{c-1}{\cos\varphi}\qquad \cos\varphi=\T{c-2}{\frac{R}{|Z|}}`, to: String.raw`P=|Z|\,I^2\cdot\T{c-2}{\frac{R}{|Z|}}`, arrows: { 'c-2': 'cos φ = R/|Z|' },
            why: String.raw`In the impedance triangle $R$ is the side next to the angle $\varphi$ and $|Z|$ the hypotenuse.` },
          { kind: 'cancel', label: String.raw`$|Z|$ cancels`, from: String.raw`P=\T{Z-1}{|Z|}\,I^2\cdot\frac{R}{\T{Z-2}{|Z|}}`, to: String.raw`P=R\,I^2`,
            why: String.raw`$|Z|$ on top and $|Z|$ underneath divide to 1.` },
          { kind: 'result', label: String.raw`The same steps with $\sin\varphi=\frac{X}{|Z|}$`, to: String.raw`P=R\,I^2\qquad Q=X\,I^2`,
            why: String.raw`Only the resistance consumes active power, only the reactance carries reactive power. $X < 0$ (a capacitor) gives $Q < 0$.` },
        ] },
        /* 8 */ { type: 'derive', title: String.raw`With numbers: $Z = 8 + j6\ \Omega$ carrying $I = 10$ A`, given: String.raw`\T{R-0}{R}=8\ \Omega,\quad \T{X-0}{X}=6\ \Omega,\quad \T{I-0}{I}=10\text{ A}`, colors: { R: 6, X: 7, I: 2 }, steps: [
          { kind: 'sub', label: String.raw`Values into $P=RI^2$`, from: String.raw`P=\T{R-x}{R}\,\T{I-x}{I}^2\qquad R=\T{R-1}{8},\ I=\T{I-1}{10}`, to: String.raw`P=\T{R-1}{8}\cdot\T{I-1}{10}^2`, arrows: { 'R-1': 'R = 8 Ω', 'I-1': 'I = 10 A' },
            why: String.raw`Only the real part of $Z$ goes into $P$.` },
          { kind: 'calc', label: String.raw`$8\cdot100$`, to: String.raw`P=800\text{ W}`, why: String.raw`$10^2 = 100$.` },
          { kind: 'sub', label: String.raw`Values into $Q=XI^2$`, from: String.raw`Q=\T{X-x}{X}\,\T{I-x}{I}^2\qquad X=\T{X-1}{6},\ I=\T{I-1}{10}`, to: String.raw`Q=\T{X-1}{6}\cdot\T{I-1}{10}^2`, arrows: { 'X-1': 'X = 6 Ω', 'I-1': 'I = 10 A' },
            why: String.raw`The imaginary part of $Z$ goes into $Q$.` },
          { kind: 'calc', label: String.raw`$6\cdot100$`, to: String.raw`Q=600\text{ var}`, why: String.raw`Positive: an inductive load, the current lags.` },
          { kind: 'check', label: String.raw`Check with $P=VI\cos\varphi$`, from: String.raw`|Z|=\sqrt{8^2+6^2}=10\ \Omega,\quad V=|Z|\,I=100\text{ V},\quad \cos\varphi=\frac{8}{10}`, to: String.raw`P=100\cdot10\cdot0.8=800\text{ W}\ \checkmark`,
            why: String.raw`Both routes give 800 W.` },
        ] },
        /* 9 */ { type: 'guided', title: 'Your turn: P, Q and pf from V, I and φ', problem: String.raw`A load on $V = 120$ V rms draws $I = 5$ A rms. The current lags the voltage by $\varphi = 60^\circ$. Find $P$, $Q$, the type of power factor and the load resistance $R$.`, steps: [
          { prompt: String.raw`<b>The product.</b> Compute $VI$ in VA.`, ask: { kind: 'numeric', answer: '600', label: 'VI =' }, hint: String.raw`$120\cdot5$.`, reveal: String.raw`$VI = 120\cdot5 = 600$ VA.` },
          { prompt: String.raw`<b>Active power.</b> $P = VI\cos\varphi$. Find $P$ in W.`, ask: { kind: 'numeric', answer: '300', label: 'P =' }, hint: String.raw`$\cos60^\circ = 0.5$.`, reveal: String.raw`$P = 600\cdot0.5 = 300$ W.` },
          { prompt: String.raw`<b>Reactive power.</b> $Q = VI\sin\varphi$. Find $Q$ in var.`, ask: { kind: 'numeric', answer: '600*sin(pi/3)', tol: 0.01, label: 'Q =' }, hint: String.raw`$\sin60^\circ = 0.866$.`, reveal: String.raw`$Q = 600\cdot0.866 = 519.6$ var.` },
          { prompt: String.raw`<b>Resistance.</b> $P = R I^2$. Divide both sides by $I^2$ and find $R$ in Ω.`, ask: { kind: 'numeric', answer: '12', label: 'R =' }, hint: String.raw`$R = \dfrac{P}{I^2} = \dfrac{300}{5^2}$.`, reveal: String.raw`Both sides $\div I^2$: $R = \dfrac{P}{I^2} = \dfrac{300}{25} = 12\ \Omega$.` },
          { prompt: String.raw`<b>Type.</b> What kind of power factor is $\text{pf} = 0.5$ here?`, ask: { kind: 'choice', choices: ['leading (capacitive)', 'lagging (inductive)', 'unity'], answer: 1 }, hint: String.raw`The current <i>lags</i> the voltage, and $Q > 0$.`, reveal: String.raw`$Q > 0$ and the current lags: pf $= 0.5$ <b>lagging</b>, an inductive load.` },
        ], finale: String.raw`Recipe: $VI$ first, then $P = VI\cos\varphi$, $Q = VI\sin\varphi$; the sign of $Q$ says lagging or leading.` },
        /* 10 */ { type: 'quiz', question: String.raw`A current $I = 5$ A rms flows through $Z = 4 - j3\ \Omega$. What are $P$ and $Q$?`, choices: ['P = 100 W, Q = 75 var', 'P = 100 W, Q = −75 var', 'P = 20 W, Q = −15 var', 'P = 125 W, Q = 0 var'], answer: 1,
          explain: String.raw`$P = RI^2 = 4\cdot25 = 100$ W and $Q = XI^2 = -3\cdot25 = -75$ var. The negative reactance is a capacitor, so $Q < 0$ (leading).` },
      ],
      lecture: [
        { say: 'Every bill you pay for electricity is a bill for power. In AC circuits the power p is not a single number at all: it pulses with time. This lesson splits it into the part that does work, and the part that only sloshes back and forth.',
          show: { type: 'board', title: 'Power pulses', tex: String.raw`p(t) = \underbrace{1991.9}_{\text{does work}} + \underbrace{2300\cos(2\omega t - 30^\circ)}_{\text{sloshes}}\ \text{W}` } },
        { say: 'Here are the voltage v, the current i, and their product, the instantaneous power p, shown in green. The values are scaled so that the rms voltage V and the rms current I are both 1.', clear: true, show: 1 },
        { say: 'Set the angle phi to 0, a pure resistor. The voltage v and the current i rise and fall together, so their product, the power p, is never negative. Power only flows into the load.', set: { phi: 0 } },
        { say: 'Now 90 degrees, a pure inductor. The green curve, the power p, swings equally above and below zero. Its average, the active power P on the dashed line, is zero: the energy goes in and comes straight back.', set: { phi: 90 } },
        { say: 'And 30 degrees, a real motor-like load. The power p is mostly positive, dips a little below zero, and its average, the active power P, sits at about 0.87.', set: { phi: 30 } },
        { say: 'Notice also that the power curve p wiggles at twice the supply frequency. Let us find out why, and what its average, the active power P, is.', write: String.raw`v, i:\ T = 20\text{ ms}\qquad p:\ T = 10\text{ ms}` },
        { say: 'Here is the result we are going to prove. A constant part, the voltage V times the current I times cos phi, plus a cosine at twice the angular frequency omega, whose amplitude is the voltage V times the current I.', clear: true, show: { type: 'board', title: 'Instantaneous power', tex: String.raw`p(t) = VI\cos\varphi + VI\cos(2\omega t - \varphi)` } },
        { say: 'One tool first: the product of two cosines is half the cosine of the difference, plus half the cosine of the sum.', show: { type: 'board', title: 'Product to sum', tex: String.raw`\cos A\cos B = \tfrac12\left[\cos(A - B) + \cos(A + B)\right]` } },
        { say: 'Start from the instantaneous power p: it is equal to the voltage v times the current i. Insert both sinusoids. The voltage v is our reference, and the current i lags it by the angle phi.', show: 4, step: 0,
          moves: { 'v-2': 'The peak voltage V m, times cos omega t, slides in where the voltage v was.', 'i-2': 'And the peak current I m, times cos of omega t minus phi, slides in where the current i was.' } },
        { say: 'Multiplication can be done in any order, so bring the two constants, the peak voltage V m and the peak current I m, together at the front.', step: 1,
          moves: { 'Im-1': 'The peak current I m moves left, next to the peak voltage V m, so the two cosines are left side by side.' } },
        { say: 'Now use the identity, with A equal to omega t and B equal to omega t minus phi. The difference A minus B is phi, and the sum is 2 omega t minus phi.', step: 2,
          moves: { 'c-1': 'The first cosine feeds both new terms.', 'c-2': 'And so does the second: together they become cos phi plus cos of 2 omega t minus phi, all times one half.' } },
        { say: 'We work with rms values, so replace each peak value, V m and I m, by root 2 times its rms value, V or I.', step: 3,
          moves: { 'Vm-2': 'The peak voltage V m becomes root 2 times the rms voltage V.', 'Im-2': 'The peak current I m becomes root 2 times the rms current I.' } },
        { say: 'Root 2 times root 2 is 2, and 2 times one half is 1. All three numbers disappear.', step: 4 },
        { say: 'Now multiply the bracket by the voltage V times the current I.', step: 5,
          moves: { 'VI-1': 'The voltage V times the current I goes onto each term: one with cos phi, and one with cos of 2 omega t minus phi.' } },
        { say: 'Finally the average over one period T. The double-frequency cosine has equal positive and negative halves, so its average is zero. What is left is the active power P. It is equal to the voltage V times the current I times cos phi.', step: 6 },
        { say: 'Now with numbers: the voltage V is 230 volts, the current I is 10 amps, and the angle phi is a 30 degree lag.', clear: true, show: 5, step: 0,
          moves: { 'V-1': '230 volts drops into both places where the voltage V was.', 'I-1': '10 amps goes into both places where the current I was.', 'p-1': 'And 30 degrees takes the place of the angle phi, twice.' } },
        { say: '230 times 10 is 2300. That is the amplitude of the oscillation.', step: 1 },
        { say: '2300 times cos 30, which is 0.866, gives 1991.9 watts. That is the active power P, about 2 kilowatts.', step: 2 },
        { say: 'The largest value of the power, p max, comes when the cosine is plus 1: about 4292 watts.', step: 3 },
        { say: 'The smallest, p min, comes when the cosine is minus 1: minus 308 watts. For a moment in every cycle, the load pushes energy back to the source.', step: 4 },
        { say: 'Check: the average of the largest value p max and the smallest value p min is 1991.9 watts, exactly the active power P. Good.', step: 5 },
        { say: 'So we have names for the pieces. The active power P, in watts. The reactive power Q, in var: the voltage V times the current I times sin phi. And the power factor p f, cos phi. A positive reactive power Q means inductive and lagging, a negative reactive power Q means capacitive and leading.', clear: true,
          show: { type: 'board', title: 'The names', tex: String.raw`P = VI\cos\varphi,\qquad Q = VI\sin\varphi,\qquad \text{pf} = \cos\varphi`, html: 'Q &gt; 0: lagging (inductive) · Q &lt; 0: leading (capacitive)' } },
        { say: 'There is a second way to get the active power P, straight from the impedance Z.', clear: true, show: { type: 'board', title: 'From the impedance', tex: String.raw`Z = R + jX = |Z|\angle\varphi` } },
        { say: 'Here is the impedance Z as a triangle: the resistance R along the bottom, the reactance X up the side, and the magnitude of the impedance Z as the long side. The angle phi sits between the resistance R and the impedance Z, so cos phi is the resistance R divided by the magnitude of the impedance Z.', show: { type: 'figure', svg: IMP_TRIANGLE_SVG, caption: String.raw`The impedance triangle of $Z = R + jX$: $\cos\varphi = R/|Z|$, $\sin\varphi = X/|Z|$.` } },
        { say: 'Start from the active power P: the voltage V times the current I times cos phi. Use Ohm\'s law: the voltage V is equal to the magnitude of the impedance Z times the current I.', clear: true, show: 7, step: 0,
          moves: { 'V-2': 'The magnitude of the impedance Z times the current I slides in where the voltage V was.' } },
        { say: 'The current I times the current I is the current squared, I squared.', step: 1, moves: { 'I-2': 'The second factor of the current I joins the first to make the current squared, I squared.' } },
        { say: 'Now replace cos phi by the resistance R divided by the magnitude of the impedance Z.', step: 2, moves: { 'c-2': 'The resistance R over the magnitude of the impedance Z slides in where cos phi was.' } },
        { say: 'The magnitude of the impedance Z on top and the one underneath cancel.', step: 3 },
        { say: 'So the active power P is equal to the resistance R times the current I squared. In the same way, the reactive power Q is equal to the reactance X times the current I squared. Only the resistance R uses active power P.', step: 4 },
        { say: 'With numbers: the impedance Z is 8 plus j 6 ohms, carrying a current I of 10 amps.', show: 8, step: 0,
          moves: { 'R-1': 'The resistance R becomes 8 ohms.', 'I-1': 'The current I becomes 10 amps.' } },
        { say: '8 times 100 is 800 watts.', step: 1 },
        { say: 'For the reactive power Q, put in the reactance X, 6 ohms.', step: 2, moves: { 'X-1': 'The reactance X becomes 6 ohms.', 'I-1': 'And the current I becomes 10 amps again.' } },
        { say: '6 times 100 is 600 var, positive, so the load is inductive.', step: 3 },
        { say: 'Check the other way: the magnitude of the impedance Z is 10 ohms, so the voltage V is 100 volts, and 100 times 10 times 0.8 is 800 watts. Both routes agree.', step: 4 },
        { say: 'Your turn. A load on 120 volts drawing 5 amps, lagging by 60 degrees. One step at a time.', clear: true, show: 9 },
        { say: 'Well done. The active power P is 300 watts, the reactive power Q is about 520 var, and the resistance R is 12 ohms. The lag makes it inductive.', write: String.raw`P = 300\text{ W},\quad Q \approx 520\text{ var},\quad R = 12\ \Omega` },
        { say: 'A quick check with a capacitive impedance.', show: 10 },
        { say: 'Right: the active power P is the resistance R times the current I squared, 100 watts. The reactive power Q is the reactance X times the current I squared, minus 75 var, because the reactance X is negative.' },
        { say: 'To sum up: the power p pulses at twice the frequency around its average, the active power P. The active power P is the voltage V times the current I times cos phi, or the resistance R times the current I squared. The reactive power Q is the voltage V times the current I times sin phi, or the reactance X times the current I squared.', clear: true, show: { type: 'board', title: 'P and Q', tex: String.raw`P = VI\cos\varphi = RI^2 \qquad Q = VI\sin\varphi = XI^2` } },
      ],
    },
    {
      id: 'complex-power',
      title: 'Complex power S = VI* and the power triangle',
      blocks: [
        /* 0 */ { type: 'widget', name: 'phasor', config: { title: 'Voltage and current phasors: the angle between them is φ', phasors: [{ amp: 1, phase: 30, label: '\\mathbf V' }, { amp: 0.8, phase: -15, label: '\\mathbf I' }], showSum: false } },
        /* 1 */ { type: 'callout', kind: 'def', title: 'Complex power', html: String.raw`<p>$$S = \mathbf V\,\mathbf I^* = P + jQ$$ with rms phasors $\mathbf V$, $\mathbf I$ and the <b>complex conjugate</b> $\mathbf I^*$. Its magnitude is the <b>apparent power</b> $|S| = VI = \sqrt{P^2 + Q^2}$ in volt-amperes (VA), and $\text{pf} = \dfrac{P}{|S|} = \cos\varphi$. Drawn in the complex plane, $P$, $Q$ and $|S|$ form the <b>power triangle</b>.</p>` },
        /* 2 */ { type: 'figure', svg: TRIANGLE_SVG, caption: String.raw`Power triangles. Lagging (inductive, current lags): $Q > 0$, $S$ points above the real axis. Leading (capacitive, current leads): $Q < 0$, $S$ points below.` },
        /* 3 */ { type: 'refresher', title: 'Conjugate and polar products', html: String.raw`<p>The conjugate flips the sign of the imaginary part, or of the angle: $(a + jb)^* = a - jb$ and $(I\angle\theta)^* = I\angle(-\theta)$.</p><p>In polar form, a product multiplies the magnitudes and <b>adds</b> the angles: $(A\angle\alpha)(B\angle\beta) = AB\angle(\alpha + \beta)$. A quotient divides the magnitudes and <b>subtracts</b> the angles. Back to rectangular: $r\angle\varphi = r\cos\varphi + j\,r\sin\varphi$.</p>` },
        /* 4 */ { type: 'derive', symbolic: true, title: String.raw`Why $S = \mathbf V\mathbf I^*$ gives $P + jQ$`, colors: { V: 1, I: 2, p: 3, VI: 4, P: 5, Q: 6 }, steps: [
          { kind: 'sub', label: 'Both phasors in polar form',
            from: String.raw`S=\T{V-1}{\mathbf V}\,\T{I-1}{\mathbf I^*}\qquad \mathbf V=\T{V-2}{V\angle\theta_v},\ \mathbf I^*=\T{I-2}{I\angle(-\theta_i)}`,
            to: String.raw`S=\T{V-2}{V\angle\theta_v}\cdot\T{I-2}{I\angle(-\theta_i)}`, arrows: { 'V-2': 'V', 'I-2': 'conjugate: angle sign flips' },
            why: String.raw`$\mathbf I = I\angle\theta_i$, so its conjugate is $I\angle(-\theta_i)$.` },
          { kind: 'calc', label: 'Polar product: magnitudes multiply, angles add', to: String.raw`S=VI\angle(\theta_v-\theta_i)`,
            why: String.raw`$\theta_v + (-\theta_i) = \theta_v - \theta_i$. Without the conjugate the angles would <b>add</b> instead.` },
          { kind: 'sub', label: String.raw`Name the angle: $\varphi=\theta_v-\theta_i$`, from: String.raw`S=VI\angle\T{p-1}{(\theta_v-\theta_i)}\qquad \theta_v-\theta_i=\T{p-2}{\varphi}`, to: String.raw`S=VI\angle\T{p-2}{\varphi}`, arrows: { 'p-2': 'φ' },
            why: String.raw`This is exactly the angle $\varphi$ of lesson 1: how far the current lags the voltage.` },
          { kind: 'expand', label: String.raw`Polar to rectangular: $r\angle\varphi=r\cos\varphi+j\,r\sin\varphi$`, from: String.raw`S=\T{VI-1}{VI}\angle\varphi`, to: String.raw`S=\T{VI-1}{VI}\cos\varphi+j\,\T{VI-2}{VI}\sin\varphi`, map: { 'VI-1': ['VI-1', 'VI-2'] }, arrows: { 'VI-1': 'r cos φ and r sin φ' },
            why: String.raw`The magnitude $VI$ goes into both the real and the imaginary part.` },
          { kind: 'result', label: String.raw`The real part is $P$, the imaginary part is $Q$`, from: String.raw`S=\T{P-1}{VI\cos\varphi}+j\,\T{Q-1}{VI\sin\varphi}`, to: String.raw`S=\T{P-1}{P}+j\,\T{Q-1}{Q}`,
            why: String.raw`These are the $P$ and $Q$ of lesson 1. One complex multiplication gives both powers, and the sign of $Q$ comes out by itself.` },
        ] },
        /* 5 */ { type: 'derive', title: String.raw`With numbers: $\mathbf V = 230\angle30^\circ$ V, $\mathbf I = 5\angle-15^\circ$ A`, given: String.raw`\T{V-0}{\mathbf V}=230\angle30^\circ\text{ V},\quad \T{I-0}{\mathbf I}=5\angle-15^\circ\text{ A}`, colors: { V: 1, I: 2, p: 3, VI: 4, P: 5, Q: 6 }, steps: [
          { kind: 'sub', label: 'Put the phasors in', from: String.raw`S=\T{V-x}{\mathbf V}\,\T{I-x}{\mathbf I}^*\qquad \mathbf V=\T{V-1}{230\angle30^\circ},\ \mathbf I=\T{I-1}{5\angle-15^\circ}`,
            to: String.raw`S=\T{V-1}{230\angle30^\circ}\cdot(\T{I-1}{5\angle-15^\circ})^*`, arrows: { 'V-1': 'V', 'I-1': 'I' },
            why: String.raw`Each phasor keeps the colour of its symbol. The star stays on the current.` },
          { kind: 'calc', label: 'Conjugate: flip the angle sign', from: String.raw`S=230\angle30^\circ\cdot\T{I-1}{(5\angle-15^\circ)^*}`, to: String.raw`S=230\angle30^\circ\cdot\T{I-1}{5\angle15^\circ}`,
            why: String.raw`$-15^\circ$ becomes $+15^\circ$; the magnitude stays 5 A.` },
          { kind: 'calc', label: String.raw`$230\cdot5=1150$ and $30^\circ+15^\circ=45^\circ$`, to: String.raw`S=1150\angle45^\circ\text{ VA}`,
            why: String.raw`Multiply the magnitudes, add the angles.` },
          { kind: 'calc', label: 'Polar to rectangular', to: String.raw`S=1150\cos45^\circ+j\,1150\sin45^\circ=813.2+j\,813.2\text{ VA}`,
            why: String.raw`$\cos45^\circ = \sin45^\circ = 0.7071$.` },
          { kind: 'result', label: 'Read off the powers', to: String.raw`P=813.2\text{ W},\quad Q=813.2\text{ var},\quad \text{pf}=\cos45^\circ=0.707\text{ lagging}`,
            why: String.raw`$Q > 0$: the current lags, an inductive load. $|S| = 1150$ VA.` },
          { kind: 'check', label: String.raw`Check with $P=VI\cos\varphi$`, from: String.raw`\varphi=\theta_v-\theta_i=30^\circ-(-15^\circ)=45^\circ`, to: String.raw`P=230\cdot5\cdot\cos45^\circ=813.2\text{ W}\ \checkmark`,
            why: String.raw`The lesson-1 formula gives the same active power.` },
        ] },
        /* 6 */ { type: 'callout', kind: 'warn', title: 'The conjugate trap', html: String.raw`<p>$S = \mathbf V\mathbf I$ (no star) <b>adds</b> the angles: here $230\angle30^\circ\cdot5\angle-15^\circ = 1150\angle15^\circ = 1110.8 + j\,297.6$ VA. Same magnitude, but wrong $P$ and $Q$. Always conjugate the current: $S = \mathbf V\mathbf I^*$.</p>` },
        /* 7 */ { type: 'guided', title: String.raw`Your turn: complex power from two phasors`, problem: String.raw`A load has $\mathbf V = 120\angle10^\circ$ V and $\mathbf I = 4\angle-50^\circ$ A (rms). Find $S$, $P$, $Q$ and the power factor.`, steps: [
          { prompt: String.raw`<b>Conjugate.</b> $\mathbf I^* = 4\angle\,?$ Give the angle in degrees.`, ask: { kind: 'numeric', answer: '50', label: 'angle =' }, hint: String.raw`Flip the sign of $-50^\circ$.`, reveal: String.raw`$\mathbf I^* = 4\angle50^\circ$ A.` },
          { prompt: String.raw`<b>Magnitude.</b> $|S| = VI$. Find $|S|$ in VA.`, ask: { kind: 'numeric', answer: '480', label: '|S| =' }, hint: String.raw`$120\cdot4$.`, reveal: String.raw`$|S| = 120\cdot4 = 480$ VA.` },
          { prompt: String.raw`<b>Angle.</b> Add the angles of $\mathbf V$ and $\mathbf I^*$. The angle of $S$ in degrees:`, ask: { kind: 'numeric', answer: '60', label: 'angle of S =' }, hint: String.raw`$10^\circ + 50^\circ$.`, reveal: String.raw`$S = 480\angle60^\circ$ VA.` },
          { prompt: String.raw`<b>Active power.</b> $P = |S|\cos60^\circ$ in W:`, ask: { kind: 'numeric', answer: '240', label: 'P =' }, hint: String.raw`$\cos60^\circ = 0.5$.`, reveal: String.raw`$P = 480\cdot0.5 = 240$ W.` },
          { prompt: String.raw`<b>Reactive power.</b> $Q = |S|\sin60^\circ$ in var:`, ask: { kind: 'numeric', answer: '480*sin(pi/3)', tol: 0.01, label: 'Q =' }, hint: String.raw`$\sin60^\circ = 0.866$.`, reveal: String.raw`$Q = 480\cdot0.866 = 415.7$ var.` },
          { prompt: String.raw`<b>Power factor.</b> Which is right?`, ask: { kind: 'choice', choices: ['pf = 0.5 lagging', 'pf = 0.5 leading', 'pf = 0.866 lagging', 'pf = 0.866 leading'], answer: 0 }, hint: String.raw`$\text{pf} = \cos\varphi$ with $\varphi = 60^\circ$, and $Q > 0$.`, reveal: String.raw`$\text{pf} = \cos60^\circ = 0.5$, and $Q > 0$ means <b>lagging</b>.` },
        ], finale: String.raw`$S = 480\angle60^\circ = 240 + j\,415.7$ VA. The conjugate turned the $-50^\circ$ into $+50^\circ$, so the angles added up to $\varphi = 60^\circ$.` },
        /* 8 */ { type: 'quiz', question: String.raw`A load takes $S = 3 - j4$ kVA. What is its power factor?`, choices: ['0.6 lagging', '0.6 leading', '0.8 leading', '0.75 leading'], answer: 1,
          explain: String.raw`$|S| = \sqrt{3^2 + 4^2} = 5$ kVA, so $\text{pf} = 3/5 = 0.6$. $Q < 0$: capacitive, the current leads, so <b>leading</b>.` },
      ],
      lecture: [
        { say: 'In the last lesson, the active power P and the reactive power Q came from two separate formulas. Engineers prefer one calculation that gives both at once. That is the complex power S, and it has one trap that costs marks in every exam.',
          show: { type: 'board', title: 'P and Q in one multiplication', tex: String.raw`230\angle 30^\circ\cdot(5\angle -15^\circ)^* = 813.2 + j\,813.2\ \text{VA}` } },
        { say: 'Here are a voltage phasor V at 30 degrees and a current phasor I at minus 15 degrees. The angle between them, 45 degrees, is the angle phi.', clear: true, show: 0 },
        { say: 'The rule: the complex power S is the voltage phasor V times the conjugate of the current phasor I. Its real part is the active power P, and its imaginary part is the reactive power Q.', clear: true,
          show: { type: 'board', title: 'Complex power', tex: String.raw`S = \mathbf V\,\mathbf I^* = P + jQ` } },
        { say: 'Drawn in the complex plane, the active power P, the reactive power Q and the complex power S make a right triangle: the power triangle. For a lagging load the reactive power Q points up, for a leading load it points down.', show: 2 },
        { say: 'The long side is the apparent power, the magnitude of the complex power S. It is equal to the voltage V times the current I, in volt-amperes. By Pythagoras, it is the square root of the active power P squared plus the reactive power Q squared. The power factor p f is the active power P divided by the apparent power, the magnitude of S.',
          write: String.raw`|S| = VI = \sqrt{P^2 + Q^2},\qquad \text{pf} = \frac{P}{|S|}` },
        { say: 'Two reminders before the proof. The conjugate flips the sign of the angle. And when you multiply in polar form, the magnitudes multiply and the angles add.', show: { type: 'board', title: 'Polar rules', tex: String.raw`(I\angle\theta)^* = I\angle(-\theta) \qquad (A\angle\alpha)(B\angle\beta) = AB\angle(\alpha + \beta)` } },
        { say: 'Start from the complex power S: the voltage phasor V times the conjugate of the current phasor I. Write both in polar form.', clear: true, show: 4, step: 0,
          moves: { 'V-2': 'The voltage magnitude V, at the voltage angle theta v, takes the place of the voltage phasor V.', 'I-2': 'The conjugate of the current arrives as the current magnitude I, at minus the current angle theta i: its angle sign has flipped.' } },
        { say: 'Multiply: the magnitudes give the voltage V times the current I. The angles add: the voltage angle theta v plus minus the current angle theta i, which is the voltage angle theta v minus the current angle theta i.', step: 1 },
        { say: 'That difference is our familiar angle phi, how far the current I lags.', step: 2, moves: { 'p-2': 'The angle phi replaces the voltage angle theta v minus the current angle theta i.' } },
        { say: 'Convert to rectangular form: r angle phi is r cos phi, plus j r sin phi.', step: 3,
          moves: { 'VI-1': 'The voltage V times the current I goes into both parts: times cos phi in the real part, and j times sin phi in the imaginary part.' } },
        { say: 'And those are exactly the active power P and the reactive power Q. One multiplication, both powers, with the right sign of the reactive power Q.', step: 4 },
        { say: 'With numbers: the voltage V is 230 volts at 30 degrees, and the current I is 5 amps at minus 15 degrees.', clear: true, show: 5, step: 0,
          moves: { 'V-1': '230 angle 30 degrees takes the place of the voltage V.', 'I-1': '5 angle minus 15 degrees takes the place of the current I, still with its star.' } },
        { say: 'Conjugate the current I: minus 15 degrees becomes plus 15 degrees.', step: 1 },
        { say: '230 times 5 is 1150, and 30 plus 15 is 45 degrees.', step: 2 },
        { say: 'In rectangular form: 1150 times cos 45 and 1150 times sin 45, both 813.2.', step: 3 },
        { say: 'So the active power P is 813 watts, the reactive power Q is 813 var, positive, and the power factor p f is 0.707 lagging.', step: 4 },
        { say: 'Check with the voltage V times the current I times cos phi: the angle phi is 30 minus minus 15, which is 45 degrees, and we get the same active power P, 813 watts.', step: 5 },
        { say: 'Now the trap. Forget the star, multiply the voltage V by the current I, and the angles add to 15 degrees instead of 45. Same magnitude, but the active power P and the reactive power Q come out completely wrong.',
          show: { type: 'board', title: 'The trap: no star', tex: String.raw`\mathbf V\,\mathbf I = 230\angle 30^\circ\cdot 5\angle -15^\circ = 1150\angle 15^\circ` } },
        { say: 'That would give 1110.8 watts and 297.6 var, instead of 813 and 813. Always conjugate the current I.', write: String.raw`1150\angle 15^\circ = 1110.8 + j\,297.6 \;\ne\; 813.2 + j\,813.2` },
        { say: 'Your turn: 120 volts at 10 degrees, 4 amps at minus 50 degrees. Conjugate first.', clear: true, show: 7 },
        { say: 'Nicely done. The conjugate turned minus 50 into plus 50, the angles added to 60 degrees, and the complex power S is 480 volt-amperes at 60 degrees: a 0.5 lagging power factor p f.', write: String.raw`S = 480\angle 60^\circ\text{ VA},\quad \text{pf} = 0.5\text{ lagging}` },
        { say: 'One more: read the power factor p f straight from the complex power S.', show: 8 },
        { say: 'Right: the apparent power, the magnitude of S, is 5 kilovolt-amperes, so the power factor p f is 3 over 5, 0.6, and the negative reactive power Q makes it leading.' },
        { say: 'To sum up: the complex power S is equal to the voltage V times the conjugate of the current I. Magnitudes multiply, angles subtract because of the star, and the real and imaginary parts are the active power P and the reactive power Q.', clear: true, show: { type: 'board', title: 'Complex power', tex: String.raw`S = \mathbf V\mathbf I^* = VI\angle\varphi = P + jQ, \qquad \text{pf} = \frac{P}{|S|}` } },
      ],
    },
    {
      id: 'source-feeder-load',
      title: 'Source, feeder and load',
      blocks: [
        /* 0 */ { type: 'figure', svg: FEEDER_SVG, caption: String.raw`A source feeds a load through a feeder (exercise 1.3). One current $\mathbf I$ flows through both impedances.` },
        /* 1 */ { type: 'text', html: String.raw`<p>The recipe has three steps. <b>1.</b> The current: $\mathbf I = \mathbf V_s / (Z_f + Z_L)$. <b>2.</b> Power at the source: $S_s = \mathbf V_s\mathbf I^*$. <b>3.</b> Power at the load: $P_L = R_L I^2$, $Q_L = X_L I^2$. The difference between source and load is what the feeder itself takes, $R_f I^2$ and $X_f I^2$.</p>` },
        /* 2 */ { type: 'refresher', title: 'Rectangular ↔ polar, and polar division', html: String.raw`<p>$a + jb = \sqrt{a^2 + b^2}\,\angle\arctan\frac{b}{a}$ (for $a > 0$). A quotient divides magnitudes and subtracts angles: $\dfrac{A\angle\alpha}{B\angle\beta} = \dfrac{A}{B}\angle(\alpha - \beta)$. A time function $V_m\cos(\omega t + \theta)$ becomes the rms phasor $\dfrac{V_m}{\sqrt2}\angle\theta$.</p>` },
        /* 3 */ { type: 'derive', title: String.raw`Step 1, the current: $v(t) = 339.4\cos(314.16\,t)$ V, $Z_f = 0.5 + j2\ \Omega$, $Z_L = 11.5 + j7\ \Omega$`, colors: { V: 1, I: 2, Zf: 3, ZL: 6, Z: 5 }, steps: [
          { kind: 'calc', label: String.raw`Peak to rms: $\div\sqrt2$`, from: String.raw`v(t)=\T{V-1}{339.4}\cos(314.16\,t)\text{ V}`, to: String.raw`\mathbf V_s=\frac{\T{V-1}{339.4}}{\sqrt2}\angle0^\circ`, arrows: { 'V-1': 'amplitude ÷ √2' },
            why: String.raw`Phasors in this course are rms. The phase angle of the cosine (here 0) becomes the angle of the phasor.` },
          { kind: 'calc', label: String.raw`$339.4\div1.4142$`, to: String.raw`\mathbf V_s=240\angle0^\circ\text{ V}`, why: String.raw`A 240 V rms source.` },
          { kind: 'sub', label: 'Series impedances add', from: String.raw`Z=\T{Zf-1}{Z_f}+\T{ZL-1}{Z_L}\qquad Z_f=\T{Zf-2}{0.5+j2},\ Z_L=\T{ZL-2}{11.5+j7}`, to: String.raw`Z=(\T{Zf-2}{0.5+j2})+(\T{ZL-2}{11.5+j7})`, arrows: { 'Zf-2': 'Zf', 'ZL-2': 'ZL' },
            why: String.raw`The same current flows through the feeder and the load, so they are in series.` },
          { kind: 'calc', label: 'Real with real, imaginary with imaginary', to: String.raw`Z=12+j9\ \Omega`, why: String.raw`$0.5 + 11.5 = 12$ and $2 + 7 = 9$.` },
          { kind: 'calc', label: 'To polar form', to: String.raw`Z=\sqrt{12^2+9^2}\,\angle\arctan\frac{9}{12}=15\angle36.87^\circ\ \Omega`, why: String.raw`$\sqrt{144 + 81} = \sqrt{225} = 15$. Polar form makes the division easy.` },
          { kind: 'sub', label: String.raw`Ohm: $\mathbf I=\mathbf V_s/Z$`, from: String.raw`\mathbf I=\frac{\T{V-2}{\mathbf V_s}}{\T{Z-1}{Z}}\qquad \mathbf V_s=\T{V-3}{240\angle0^\circ},\ Z=\T{Z-2}{15\angle36.87^\circ}`, to: String.raw`\mathbf I=\frac{\T{V-3}{240\angle0^\circ}}{\T{Z-2}{15\angle36.87^\circ}}`, arrows: { 'V-3': 'Vs', 'Z-2': 'Z' },
            why: String.raw`The current is the source voltage over the total impedance.` },
          { kind: 'calc', label: 'Divide magnitudes, subtract angles', to: String.raw`\mathbf I=16\angle-36.87^\circ\text{ A}`, why: String.raw`$240/15 = 16$ and $0^\circ - 36.87^\circ = -36.87^\circ$: the current lags the source voltage.` },
          { kind: 'check', label: 'Multiply back', from: String.raw`\mathbf V_s=\mathbf I\,Z`, to: String.raw`16\angle-36.87^\circ\cdot15\angle36.87^\circ=240\angle0^\circ\text{ V}\ \checkmark`, why: String.raw`$16\cdot15 = 240$ and the angles cancel.` },
        ] },
        /* 4 */ { type: 'derive', title: 'Step 2, power at the source', colors: { V: 1, I: 2 }, steps: [
          { kind: 'sub', label: String.raw`Phasors into $S_s=\mathbf V_s\mathbf I^*$`, from: String.raw`S_s=\T{V-1}{\mathbf V_s}\,\T{I-1}{\mathbf I}^*\qquad \mathbf V_s=\T{V-2}{240\angle0^\circ},\ \mathbf I=\T{I-2}{16\angle-36.87^\circ}`, to: String.raw`S_s=\T{V-2}{240\angle0^\circ}\cdot(\T{I-2}{16\angle-36.87^\circ})^*`, arrows: { 'V-2': 'Vs', 'I-2': 'I' },
            why: String.raw`Complex power at the source terminals: source voltage times the conjugate of the current leaving it.` },
          { kind: 'calc', label: 'Conjugate: flip the angle', from: String.raw`S_s=240\angle0^\circ\cdot\T{I-2}{(16\angle-36.87^\circ)^*}`, to: String.raw`S_s=240\angle0^\circ\cdot\T{I-2}{16\angle36.87^\circ}`, why: String.raw`The trap from the last lesson: $-36.87^\circ$ becomes $+36.87^\circ$.` },
          { kind: 'calc', label: 'Multiply magnitudes, add angles', to: String.raw`S_s=3840\angle36.87^\circ\text{ VA}`, why: String.raw`$240\cdot16 = 3840$.` },
          { kind: 'calc', label: 'Polar to rectangular', to: String.raw`S_s=3840\cos36.87^\circ+j\,3840\sin36.87^\circ=3072+j\,2304\text{ VA}`, why: String.raw`$\cos36.87^\circ = 0.8$ and $\sin36.87^\circ = 0.6$.` },
          { kind: 'result', label: 'Source powers', to: String.raw`P_s=3072\text{ W},\quad Q_s=2304\text{ var},\quad |S_s|=3840\text{ VA},\quad \text{pf}_s=0.80\text{ lagging}`, why: String.raw`$Q_s > 0$: seen from the source, the whole circuit is inductive.` },
        ] },
        /* 5 */ { type: 'derive', title: 'Step 3, power at the load', colors: { R: 6, X: 7, I: 2 }, steps: [
          { kind: 'sub', label: String.raw`Values into $P_L=R_L I^2$`, from: String.raw`P_L=\T{R-1}{R_L}\,\T{I-1}{I}^2\qquad R_L=\T{R-2}{11.5},\ I=\T{I-2}{16}`, to: String.raw`P_L=\T{R-2}{11.5}\cdot\T{I-2}{16}^2`, arrows: { 'R-2': 'RL', 'I-2': '|I|' },
            why: String.raw`Only the load's own resistance counts; the magnitude of the current is 16 A.` },
          { kind: 'calc', label: String.raw`$11.5\cdot256$`, to: String.raw`P_L=2944\text{ W}`, why: String.raw`$16^2 = 256$.` },
          { kind: 'sub', label: String.raw`Values into $Q_L=X_L I^2$`, from: String.raw`Q_L=\T{X-1}{X_L}\,\T{I-1}{I}^2\qquad X_L=\T{X-2}{7},\ I=\T{I-2}{16}`, to: String.raw`Q_L=\T{X-2}{7}\cdot\T{I-2}{16}^2`, arrows: { 'X-2': 'XL', 'I-2': '|I|' },
            why: String.raw`The load reactance is $+7\ \Omega$, inductive.` },
          { kind: 'calc', label: String.raw`$7\cdot256$`, to: String.raw`Q_L=1792\text{ var}`, why: String.raw`Positive: the load itself is inductive.` },
          { kind: 'calc', label: 'Apparent power from the triangle', from: String.raw`|S_L|=\sqrt{P_L^2+Q_L^2}`, to: String.raw`|S_L|=\sqrt{2944^2+1792^2}=3446.5\text{ VA}`, why: String.raw`Pythagoras in the power triangle.` },
          { kind: 'calc', label: 'Power factor', from: String.raw`\text{pf}_L=\frac{P_L}{|S_L|}`, to: String.raw`\text{pf}_L=\frac{2944}{3446.5}=0.854\text{ lagging}`, why: String.raw`The load alone has a better power factor than load plus feeder.` },
          { kind: 'check', label: String.raw`Source = load + feeder ($R_fI^2=128$ W, $X_fI^2=512$ var)`, from: String.raw`P_s=P_L+R_f I^2,\qquad Q_s=Q_L+X_f I^2`, to: String.raw`2944+128=3072\text{ W},\qquad 1792+512=2304\text{ var}\ \checkmark`,
            why: String.raw`Power balance: what the source delivers is what the load and the feeder take. Both totals match step 2.` },
        ] },
        /* 6 */ { type: 'callout', kind: 'key', title: 'Power balance', html: String.raw`<p>$S_s = S_f + S_L$: active and reactive powers add along the circuit. The source sees load <i>and</i> feeder, so $P_s > P_L$ (the feeder resistance heats up) and $Q_s \ne Q_L$ (the feeder reactance adds its own $X_f I^2$).</p>` },
        /* 7 */ { type: 'guided', title: 'Your turn: a capacitive load behind a feeder', problem: String.raw`A source $v(t) = 282.8\cos(314.16\,t)$ V feeds $Z_L = 7 - j7\ \Omega$ through a feeder $Z_f = 1 + j1\ \Omega$. Find the current and the load powers.`, steps: [
          { prompt: String.raw`<b>rms voltage.</b> $V_s = 282.8/\sqrt2$. In V:`, ask: { kind: 'numeric', answer: '200', tol: 0.005, label: 'Vs =' }, hint: String.raw`$282.8 \div 1.4142$.`, reveal: String.raw`$\mathbf V_s = 200\angle0^\circ$ V.` },
          { prompt: String.raw`<b>Total impedance.</b> $Z = (1 + j1) + (7 - j7) = 8 - j6\ \Omega$. Its magnitude in Ω:`, ask: { kind: 'numeric', answer: '10', label: '|Z| =' }, hint: String.raw`$\sqrt{8^2 + 6^2}$.`, reveal: String.raw`$|Z| = 10\ \Omega$, angle $\arctan(-6/8) = -36.87^\circ$: $Z = 10\angle-36.87^\circ\ \Omega$.` },
          { prompt: String.raw`<b>Current magnitude.</b> $|\mathbf I| = V_s/|Z|$ in A:`, ask: { kind: 'numeric', answer: '20', label: '|I| =' }, hint: String.raw`$200/10$.`, reveal: String.raw`$|\mathbf I| = 20$ A.` },
          { prompt: String.raw`<b>Current angle.</b> $0^\circ - (-36.87^\circ)$ in degrees:`, ask: { kind: 'numeric', answer: '36.87', tol: 0.01, label: 'angle =' }, hint: String.raw`Subtracting a negative angle adds it.`, reveal: String.raw`$\mathbf I = 20\angle36.87^\circ$ A: the current <b>leads</b>.` },
          { prompt: String.raw`<b>Load active power.</b> $P_L = R_L I^2$ in W:`, ask: { kind: 'numeric', answer: '2800', label: 'PL =' }, hint: String.raw`$7\cdot20^2$.`, reveal: String.raw`$P_L = 7\cdot400 = 2800$ W.` },
          { prompt: String.raw`<b>Load reactive power.</b> $Q_L = X_L I^2$ in var (mind the sign):`, ask: { kind: 'numeric', answer: '-2800', label: 'QL =' }, hint: String.raw`$X_L = -7\ \Omega$.`, reveal: String.raw`$Q_L = -7\cdot400 = -2800$ var.` },
          { prompt: String.raw`<b>Load power factor.</b> $|S_L| = \sqrt{2800^2 + 2800^2} = 3959.8$ VA. Which is right?`, ask: { kind: 'choice', choices: ['0.707 lagging', '0.707 leading', '0.8 leading', '1.0'], answer: 1 }, hint: String.raw`$\text{pf}_L = 2800/3959.8$ and $Q_L < 0$.`, reveal: String.raw`$\text{pf}_L = 0.707$ <b>leading</b> (capacitive).` },
        ], finale: String.raw`At the source: $S_s = 200\angle0^\circ\cdot20\angle-36.87^\circ = 3200 - j\,2400$ VA. The feeder adds $1\cdot400 = 400$ W and $+400$ var: $2800 + 400 = 3200$ and $-2800 + 400 = -2400$. ✓` },
        /* 8 */ { type: 'quiz', question: String.raw`In the worked example the source delivers 3072 W but the load receives 2944 W. Where are the other 128 W?`, choices: [String.raw`Turned into heat in the feeder resistance, $R_f I^2$`, String.raw`Stored in the feeder reactance`, String.raw`A rounding error`, String.raw`Returned to the source every half cycle`], answer: 0,
          explain: String.raw`$R_f I^2 = 0.5\cdot16^2 = 128$ W. Active power is consumed only in resistances; reactances only exchange reactive power ($X_f I^2 = 512$ var).` },
      ],
      lecture: [
        { say: 'Real loads sit at the end of a cable or an overhead line, the feeder. The feeder has its own impedance Z f, so the source sees more than the load. This is exactly exercise 1.3.',
          show: { type: 'board', title: 'The source sees more', tex: String.raw`P_s = 3072\text{ W} = \underbrace{2944}_{\text{load}} + \underbrace{128}_{\text{feeder}}` } },
        { say: 'The source drives one current I through the feeder and the load in series.', clear: true, show: 0 },
        { say: 'The recipe has three steps: find the current I, then the power at the source, S s, then the power at the load, P L and Q L.',
          show: { type: 'board', title: 'Recipe', tex: String.raw`\mathbf I = \frac{\mathbf V_s}{Z_f + Z_L} \;\to\; S_s = \mathbf V_s\,\mathbf I^* \;\to\; P_L = R_L I^2,\ Q_L = X_L I^2` } },
        { say: 'You will need polar form: magnitude from Pythagoras, angle from the arctangent. Division divides the magnitudes and subtracts the angles. And a peak value becomes rms by dividing by root 2.', show: { type: 'board', title: 'Polar division', tex: String.raw`\frac{A\angle\alpha}{B\angle\beta} = \frac{A}{B}\angle(\alpha - \beta), \qquad \mathbf V = \frac{V_m}{\sqrt2}\angle\theta` } },
        { say: 'Step one. The source voltage v is 339.4 volts times cos of 314 t. Phasors are rms, so divide the amplitude by root 2.', clear: true, show: 3, step: 0,
          moves: { 'V-1': 'The amplitude 339.4 moves into a fraction over root 2, at angle 0 degrees.' } },
        { say: '339.4 over 1.414 is 240 volts.', step: 1 },
        { say: 'Feeder and load carry the same current I, so they are in series and their impedances add: the feeder impedance Z f plus the load impedance Z L.', step: 2,
          moves: { 'Zf-2': '0.5 plus j 2 takes the place of the feeder impedance Z f.', 'ZL-2': '11.5 plus j 7 takes the place of the load impedance Z L.' } },
        { say: 'Real parts together, imaginary parts together: 12 plus j 9 ohms.', step: 3 },
        { say: 'In polar form: the square root of 144 plus 81 is 15, at an angle of 36.87 degrees.', step: 4 },
        { say: 'Ohm\'s law: the current I is equal to the source voltage V s divided by the total impedance Z.', step: 5,
          moves: { 'V-3': '240 angle 0 goes on top.', 'Z-2': '15 angle 36.87 degrees goes underneath.' } },
        { say: '240 over 15 is 16 amps, and 0 minus 36.87 gives minus 36.87 degrees. The current I lags.', step: 6 },
        { say: 'Check: 16 times 15 is 240, and the angles cancel back to 0. Correct.', step: 7 },
        { say: 'Step two, the source power S s: it is equal to the source voltage V s times the conjugate of the current I.', clear: true, show: 4, step: 0,
          moves: { 'V-2': '240 angle 0 replaces the source voltage V s.', 'I-2': '16 angle minus 36.87 replaces the current I, with its star.' } },
        { say: 'Conjugate: the angle flips to plus 36.87 degrees.', step: 1 },
        { say: '240 times 16 is 3840 volt-amperes, at 36.87 degrees.', step: 2 },
        { say: 'Cos 36.87 is 0.8 and sin 36.87 is 0.6, so the source power S s is 3072 plus j 2304 volt-amperes.', step: 3 },
        { say: 'So the source gives an active power P s of 3072 watts and a reactive power Q s of 2304 var, with a power factor p f s of 0.8 lagging.', step: 4 },
        { say: 'Step three, the load. The load active power P L is equal to the load resistance R L times the current I squared.', clear: true, show: 5, step: 0,
          moves: { 'R-2': '11.5 ohms replaces the load resistance R L.', 'I-2': '16 amps replaces the current I.' } },
        { say: '16 squared is 256, and 11.5 times 256 is 2944 watts.', step: 1 },
        { say: 'The load reactive power Q L is equal to the load reactance X L times the current I squared.', step: 2, moves: { 'X-2': '7 ohms replaces the load reactance X L.', 'I-2': '16 amps replaces the current I again.' } },
        { say: '7 times 256 is 1792 var.', step: 3 },
        { say: 'Pythagoras gives the load apparent power, the magnitude of S L: 3446.5 volt-amperes.', step: 4 },
        { say: 'And the load power factor p f L is 2944 over 3446.5, which is 0.854 lagging.', step: 5 },
        { say: 'Check the balance. The feeder takes its resistance R f, 0.5 ohms, times 256: 128 watts. And its reactance X f, 2 ohms, times 256: 512 var. Load plus feeder gives exactly the source values, P s and Q s.', step: 6 },
        { say: 'That is the power balance: powers add along the circuit, and the source pays for the feeder too. The source power S s is equal to the feeder power S f plus the load power S L.', show: { type: 'board', title: 'Power balance', tex: String.raw`S_s = S_f + S_L` } },
        { say: 'Your turn: a capacitive load impedance Z L of 7 minus j 7 ohms, behind a feeder impedance Z f of 1 plus j 1 ohm.', clear: true, show: 7 },
        { say: 'Good. The current I is 20 amps leading by 36.87 degrees, and the load takes an active power P L of 2800 watts and a reactive power Q L of minus 2800 var: a power factor p f L of 0.707 leading.', write: String.raw`\mathbf I = 20\angle 36.87^\circ\text{ A},\quad S_L = 2800 - j\,2800\text{ VA}` },
        { say: 'A quick question about the missing watts.', show: 8 },
        { say: 'Right: 128 watts heat up the feeder resistance R f. Reactances only trade reactive power.' },
        { say: 'To sum up: the current I from the total impedance Z, the source power S s with the conjugate, and the load power S L from the load resistance R L and the load reactance X L, each times the current I squared. The difference is the feeder.', clear: true, show: { type: 'board', title: 'Source, feeder, load', tex: String.raw`\mathbf I = \frac{\mathbf V_s}{Z_f + Z_L},\quad S_s = \mathbf V_s\mathbf I^*,\quad S_L = (R_L + jX_L)\,I^2` } },
      ],
    },
    {
      id: 'parallel-loads',
      title: 'Parallel loads given P and power factor',
      blocks: [
        /* 0 */ { type: 'figure', svg: PARALLEL_SVG, caption: String.raw`Three loads in parallel on one voltage (exercise 2.1). Each is given by its active power and power factor.` },
        /* 1 */ { type: 'callout', kind: 'key', title: 'Powers add, power factors do not', html: String.raw`<p>For each load: $\varphi = \arccos(\text{pf})$ and $Q = P\tan\varphi$, with $Q > 0$ for lagging and $Q < 0$ for leading. Then $P_T = \sum P$, $Q_T = \sum Q$, $|S_T| = \sqrt{P_T^2 + Q_T^2}$, $\text{pf}_T = P_T/|S_T|$ and $I = |S_T|/V$.</p>` },
        /* 2 */ { type: 'derive', symbolic: true, title: String.raw`Reactive power from $P$ and the power factor`, colors: { P: 5, S: 1, c: 3, s: 4, t: 7 }, steps: [
          { kind: 'both', label: String.raw`Both sides $\div\cos\varphi$`, from: String.raw`\T{P-1}{P}=\T{S-1}{S}\,\T{c-1}{\cos\varphi}`, to: String.raw`\frac{\T{P-1}{P}}{\T{c-1}{\cos\varphi}}=\T{S-1}{S}`, arrows: { 'c-1': '÷ cos φ on both sides' },
            why: String.raw`From the power triangle $P = |S|\cos\varphi$ (written $S$ for short). Dividing both sides by $\cos\varphi$ leaves $S$ alone on the right.` },
          { kind: 'sub', label: String.raw`Insert $S$ into $Q=S\sin\varphi$`, from: String.raw`Q=\T{S-2}{S}\,\sin\varphi\qquad S=\T{S-3}{\frac{P}{\cos\varphi}}`, to: String.raw`Q=\T{S-3}{\frac{P}{\cos\varphi}}\cdot\sin\varphi`, arrows: { 'S-3': 'S = P / cos φ' },
            why: String.raw`The other side of the triangle is $Q = S\sin\varphi$.` },
          { kind: 'factor', label: String.raw`Put $\sin\varphi$ over $\cos\varphi$`, from: String.raw`Q=\frac{P}{\T{c-1}{\cos\varphi}}\cdot\T{s-1}{\sin\varphi}`, to: String.raw`Q=P\cdot\frac{\T{s-1}{\sin\varphi}}{\T{c-1}{\cos\varphi}}`, arrows: { 's-1': 'onto the fraction' },
            why: String.raw`$\frac{P}{c}\cdot s = P\cdot\frac{s}{c}$: same product, regrouped.` },
          { kind: 'result', label: String.raw`$\frac{\sin\varphi}{\cos\varphi}=\tan\varphi$`, from: String.raw`Q=P\cdot\T{t-1}{\frac{\sin\varphi}{\cos\varphi}}`, to: String.raw`Q=P\,\T{t-1}{\tan\varphi}`,
            why: String.raw`With $\varphi = \arccos(\text{pf})$. Take $Q$ positive for a lagging and negative for a leading power factor.` },
        ] },
        /* 3 */ { type: 'derive', title: String.raw`With numbers: $P = 40$ kW at pf $0.8$ lagging`, given: String.raw`\T{P-0}{P}=40\text{ kW},\quad \text{pf}=0.8\text{ lagging}`, colors: { P: 5, t: 7 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: String.raw`Q=\T{P-x}{P}\,\tan\varphi\qquad P=\T{P-1}{40},\ \varphi=\arccos0.8`, to: String.raw`Q=\T{P-1}{40}\cdot\tan(\arccos0.8)`, arrows: { 'P-1': 'P = 40 kW' },
            why: String.raw`Keep kW: then $Q$ comes out in kvar.` },
          { kind: 'calc', label: String.raw`$\arccos0.8=36.87^\circ$`, to: String.raw`Q=40\cdot\tan36.87^\circ`, why: String.raw`Calculator in degree mode.` },
          { kind: 'calc', label: String.raw`$\tan36.87^\circ=0.75$`, to: String.raw`Q=40\cdot0.75=30\text{ kvar}`, why: String.raw`Positive because the load is lagging.` },
          { kind: 'check', label: 'Back through the triangle', from: String.raw`|S|=\sqrt{P^2+Q^2}`, to: String.raw`|S|=\sqrt{40^2+30^2}=50\text{ kVA},\quad \frac{P}{|S|}=\frac{40}{50}=0.8\ \checkmark`,
            why: String.raw`The 3-4-5 triangle gives back the power factor we started from.` },
        ] },
        /* 4 */ { type: 'derive', title: String.raw`Three loads on $V = 2400$ V: $12$ kW at pf 1, $18$ kW at $0.6$ lagging, $10$ kW at $0.8$ leading`, colors: { S: 1, V: 2 }, steps: [
          { kind: 'calc', label: 'Load 1: pf = 1', from: String.raw`Q_1=P_1\tan(\arccos1)`, to: String.raw`Q_1=12\cdot\tan0^\circ=0\text{ kvar}`, why: String.raw`A unity power factor load (a heater) takes no reactive power.` },
          { kind: 'calc', label: 'Load 2: lagging, Q positive', from: String.raw`Q_2=P_2\tan(\arccos0.6)`, to: String.raw`Q_2=18\cdot\tan53.13^\circ=18\cdot1.333=24\text{ kvar}`, why: String.raw`$\arccos0.6 = 53.13^\circ$, $\tan53.13^\circ = 4/3$.` },
          { kind: 'calc', label: 'Load 3: leading, Q negative', from: String.raw`Q_3=-P_3\tan(\arccos0.8)`, to: String.raw`Q_3=-10\cdot0.75=-7.5\text{ kvar}`, why: String.raw`Leading means capacitive, so the minus sign.` },
          { kind: 'calc', label: 'Add the active powers', from: String.raw`P_T=P_1+P_2+P_3`, to: String.raw`P_T=12+18+10=40\text{ kW}`, why: String.raw`Active powers simply add.` },
          { kind: 'calc', label: 'Add the reactive powers, with their signs', from: String.raw`Q_T=Q_1+Q_2+Q_3`, to: String.raw`Q_T=0+24-7.5=16.5\text{ kvar}`, why: String.raw`The capacitive load cancels part of the inductive one.` },
          { kind: 'calc', label: 'Apparent power from the triangle', from: String.raw`|S_T|=\sqrt{P_T^2+Q_T^2}`, to: String.raw`|S_T|=\sqrt{40^2+16.5^2}=43.27\text{ kVA}`, why: String.raw`Apparent powers do <b>not</b> add: $|S_T|$ comes from the totals.` },
          { kind: 'calc', label: 'Total power factor', from: String.raw`\text{pf}_T=\frac{P_T}{|S_T|}`, to: String.raw`\text{pf}_T=\frac{40}{43.27}=0.924\text{ lagging}`, why: String.raw`$Q_T > 0$, so lagging.` },
          { kind: 'both', label: String.raw`$|S_T|=V\,I$: both sides $\div V$`, from: String.raw`\T{S-1}{|S_T|}=\T{V-1}{V}\,I`, to: String.raw`\frac{\T{S-1}{|S_T|}}{\T{V-1}{V}}=I`, arrows: { 'V-1': '÷ V on both sides' },
            why: String.raw`Dividing both sides by $V$ leaves the current alone on the right.` },
          { kind: 'calc', label: String.raw`$43\,270\div2400$`, to: String.raw`I=\frac{43\,270}{2400}=18.03\text{ A}`, why: String.raw`Use VA and V, so the current is in A.` },
          { kind: 'check', label: String.raw`Check: $P_T=V\,I\,\text{pf}_T$`, from: String.raw`P_T=V\,I\,\text{pf}_T`, to: String.raw`2400\cdot18.03\cdot0.924=40.0\text{ kW}\ \checkmark`, why: String.raw`The current and power factor give back the total active power.` },
        ] },
        /* 5 */ { type: 'callout', kind: 'warn', title: 'Do not average power factors', html: String.raw`<p>The total power factor is <b>not</b> the mean of the individual ones, and $|S_T| \ne |S_1| + |S_2| + |S_3|$ in general. Always go through $P_T$ and $Q_T$.</p>` },
        /* 6 */ { type: 'guided', title: 'Your turn: three parallel loads', problem: String.raw`Three loads on $V = 1000$ V rms: $6$ kW at pf 1, $8$ kW at pf $0.8$ lagging, $6$ kW at pf $0.6$ lagging. Find $Q_T$, $|S_T|$, $\text{pf}_T$ and $I$.`, steps: [
          { prompt: String.raw`<b>Load 2.</b> $Q_2 = 8\tan(\arccos0.8)$ in kvar:`, ask: { kind: 'numeric', answer: '6', label: 'Q2 =' }, hint: String.raw`$\tan(\arccos0.8) = 0.75$.`, reveal: String.raw`$Q_2 = 8\cdot0.75 = 6$ kvar.` },
          { prompt: String.raw`<b>Load 3.</b> $Q_3 = 6\tan(\arccos0.6)$ in kvar:`, ask: { kind: 'numeric', answer: '8', label: 'Q3 =' }, hint: String.raw`$\tan(\arccos0.6) = 4/3$.`, reveal: String.raw`$Q_3 = 6\cdot\frac43 = 8$ kvar.` },
          { prompt: String.raw`<b>Totals.</b> $P_T = 6 + 8 + 6 = 20$ kW. Now $Q_T$ in kvar:`, ask: { kind: 'numeric', answer: '14', label: 'QT =' }, hint: String.raw`$Q_1 = 0$ (pf 1).`, reveal: String.raw`$Q_T = 0 + 6 + 8 = 14$ kvar.` },
          { prompt: String.raw`<b>Apparent power.</b> $|S_T| = \sqrt{P_T^2 + Q_T^2}$ in kVA:`, ask: { kind: 'numeric', answer: 'sqrt(20^2+14^2)', tol: 0.01, label: '|ST| =' }, hint: String.raw`$\sqrt{400 + 196}$.`, reveal: String.raw`$|S_T| = \sqrt{596} = 24.41$ kVA.` },
          { prompt: String.raw`<b>Power factor.</b> $\text{pf}_T = P_T/|S_T|$:`, ask: { kind: 'numeric', answer: '20/sqrt(596)', tol: 0.01, label: 'pfT =' }, hint: String.raw`$20/24.41$.`, reveal: String.raw`$\text{pf}_T = 0.819$ lagging.` },
          { prompt: String.raw`<b>Current.</b> $I = |S_T|/V$ in A:`, ask: { kind: 'numeric', answer: 'sqrt(596)', tol: 0.01, label: 'I =' }, hint: String.raw`$24\,413\ \text{VA} \div 1000\ \text{V}$.`, reveal: String.raw`$I = 24.41$ A.` },
        ], finale: String.raw`Note that $0.819$ is not the average of $1$, $0.8$ and $0.6$: power factors do not add, powers do.` },
        /* 7 */ { type: 'quiz', question: String.raw`Load A takes 10 kW at pf 0.8 lagging; load B takes 10 kW at pf 0.8 leading. What is the power factor of the two together?`, choices: ['0.8 lagging', '0.8 leading', '1.0', '0.64'], answer: 2,
          explain: String.raw`$Q_A = +7.5$ kvar and $Q_B = -7.5$ kvar cancel, so $Q_T = 0$ and $\text{pf}_T = P_T/|S_T| = 20/20 = 1$.` },
      ],
      lecture: [
        { say: 'A factory has heaters, motors and maybe a capacitor bank, all on the same supply. The utility wants to know the total active power P T, the total current I and the total power factor p f T. This is exercise 2.1.',
          show: { type: 'board', title: 'Exercise 2.1', tex: String.raw`P_T = \,?\qquad I = \,?\qquad \text{pf}_T = \,?` } },
        { say: 'Each load in parallel is given by its active power P and its power factor p f. They all share the same voltage V.', clear: true, show: 0 },
        { say: 'The key idea: active powers add up to the total active power P T, and reactive powers add with their signs to the total reactive power Q T. Power factors do not add.',
          show: { type: 'board', title: 'Powers add', tex: String.raw`P_T = \textstyle\sum P,\qquad Q_T = \sum Q,\qquad \text{pf}_T \ne \text{average}` } },
        { say: 'So we need each load\'s reactive power Q from its active power P and power factor p f. Here is the power triangle again: the active power P along the bottom, the reactive power Q up the side for a lagging load, and the apparent power S as the long side, at the angle phi.', clear: true, show: { type: 'figure', svg: TRIANGLE_SVG, caption: String.raw`The power triangle: $P = |S|\cos\varphi$, $Q = |S|\sin\varphi$.` } },
        { say: 'Start from the triangle: the active power P is equal to the apparent power S times cos phi. Divide both sides by cos phi.', show: 2, step: 0,
          moves: { 'c-1': 'cos phi leaves the right side and drops under the active power P on the left.' } },
        { say: 'The other side of the triangle: the reactive power Q is equal to the apparent power S times sin phi. Substitute the apparent power S.', step: 1, moves: { 'S-3': 'The active power P over cos phi slides in where the apparent power S was.' } },
        { say: 'Regroup: put sin phi on top of the fraction.', step: 2, moves: { 's-1': 'sin phi moves up, over cos phi.' } },
        { say: 'Sin over cos is tan. So the reactive power Q is equal to the active power P times tan phi, with the angle phi the arc cosine of the power factor p f. Positive for lagging, negative for leading.', step: 3 },
        { say: 'With numbers: an active power P of 40 kilowatts at a power factor p f of 0.8 lagging.', show: 3, step: 0, moves: { 'P-1': '40 kilowatts takes the place of the active power P.' } },
        { say: 'The arc cosine of 0.8 is 36.87 degrees.', step: 1 },
        { say: 'Tan of 36.87 degrees is 0.75, so the reactive power Q is 30 kilovar.', step: 2 },
        { say: 'Check: 40 and 30 give 50 kilovolt-amperes, and 40 over 50 is 0.8 again.', step: 3 },
        { say: 'Now three loads on a voltage V of 2400 volts: 12 kilowatts at unity power factor, 18 at 0.6 lagging, and 10 at 0.8 leading.', clear: true, show: 4, step: 0 },
        { say: 'Load 1 has a power factor p f 1 of 1, angle 0, so no reactive power Q 1 at all.', mark: 'Q1' },
        { say: 'Load 2: the arc cosine of 0.6 is 53.13 degrees, its tan is 4 thirds, so the reactive power of load 2, Q 2, is 24 kilovar.', step: 1 },
        { say: 'Load 3 is leading, so its reactive power Q 3 is negative: minus 10 times 0.75, minus 7.5 kilovar.', step: 2 },
        { say: 'Add the active powers: the total active power P T is 40 kilowatts.', step: 3 },
        { say: 'Add the reactive powers with their signs: the total reactive power Q T is 0 plus 24 minus 7.5, which is 16.5 kilovar.', step: 4 },
        { say: 'The total apparent power S T comes from the totals: the square root of 40 squared plus 16.5 squared, 43.27 kilovolt-amperes.', step: 5 },
        { say: 'The total power factor p f T is 40 over 43.27, 0.924 lagging.', step: 6 },
        { say: 'For the current I: the total apparent power S T is equal to the voltage V times the current I. Divide both sides by the voltage V.', step: 7, moves: { 'V-1': 'The voltage V leaves the right side and goes under the total apparent power S T on the left.' } },
        { say: '43270 over 2400 is 18.03 amps.', step: 8 },
        { say: 'Check: 2400 times 18.03 times 0.924 is 40 kilowatts. It closes.', step: 9 },
        { say: 'And one warning: never average power factors, p f 1 to p f 3, and never add apparent powers, S 1 to S 3. Go through the total active power P T and the total reactive power Q T.',
          show: { type: 'board', title: 'Warning', tex: String.raw`\text{pf}_T \ne \frac{\text{pf}_1 + \text{pf}_2 + \text{pf}_3}{3},\qquad |S_T| \ne |S_1| + |S_2| + |S_3|` } },
        { say: 'Your turn: three loads on 1000 volts.', clear: true, show: 6 },
        { say: 'Well done. The total reactive power Q T is 14 kilovar, the total apparent power S T is 24.4 kilovolt-amperes, the total power factor p f T is 0.819 lagging, and the current I is 24.4 amps.', write: String.raw`Q_T = 14\text{ kvar},\ |S_T| = 24.41\text{ kVA},\ \text{pf}_T = 0.819,\ I = 24.41\text{ A}` },
        { say: 'And a quick one about cancelling.', show: 7 },
        { say: 'Right: the lagging and leading reactive powers cancel exactly, so the total reactive power Q T is zero, and the pair looks like a pure resistance: a total power factor p f T of 1.' },
        { say: 'To sum up: for each load, the reactive power Q is the active power P times tan phi. Add the active powers to get P T, and add the reactive powers to get Q T. Then the total apparent power S T, the total power factor p f T and the current I come from those totals.', clear: true, show: { type: 'board', title: 'Parallel loads', tex: String.raw`Q = \pm P\tan(\arccos \text{pf}),\quad |S_T| = \sqrt{P_T^2 + Q_T^2},\quad I = \frac{|S_T|}{V}` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'single-load',
      title: 'Problem 1 — One load: current, P, Q and power factor',
      difficulty: 'core',
      examples: ['instantaneous-power', 'source-feeder-load'],
      statement: String.raw`<p>A load $Z = 18 + j24\ \Omega$ is connected to $\mathbf V = 230\angle0^\circ$ V (rms).</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Magnitude of the current $|\mathbf I|$ in A`, kind: 'numeric', answer: '230/30', tol: 0.01,
          hints: [String.raw`Ohm's law with the magnitude of the impedance.`, String.raw`$|Z| = \sqrt{18^2 + 24^2}$, then $|\mathbf I| = V/|Z|$.`, String.raw`$|Z| = \sqrt{324 + 576} = 30\ \Omega$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find the magnitude of $Z$ and divide the voltage by it.</p>` },
            { type: 'derive', colors: { Z: 5, V: 1 }, steps: [
              { kind: 'calc', label: 'Magnitude of Z', from: String.raw`|Z|=\sqrt{R^2+X^2}`, to: String.raw`|Z|=\sqrt{18^2+24^2}=30\ \Omega`, why: String.raw`$324 + 576 = 900$.` },
              { kind: 'sub', label: String.raw`$|\mathbf I|=V/|Z|$`, from: String.raw`|\mathbf I|=\frac{\T{V-1}{V}}{\T{Z-1}{|Z|}}\qquad V=\T{V-2}{230},\ |Z|=\T{Z-2}{30}`, to: String.raw`|\mathbf I|=\frac{\T{V-2}{230}}{\T{Z-2}{30}}`, arrows: { 'V-2': 'V', 'Z-2': '|Z|' }, why: String.raw`Ohm's law for magnitudes.` },
              { kind: 'result', label: String.raw`$230\div30$`, to: String.raw`|\mathbf I|=7.667\text{ A}`, why: String.raw`rms amperes.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Angle of the current in degrees`, kind: 'numeric', answer: '-atan(24/18)*180/pi', tol: 0.01,
          hints: [String.raw`Divide the phasors in polar form: subtract the angles.`, String.raw`The angle of $Z$ is $\arctan(24/18)$; the voltage angle is $0^\circ$.`, String.raw`$\arctan(24/18) = 53.13^\circ$, so the current angle is $0^\circ - 53.13^\circ$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We write $Z$ in polar form and divide the phasors.</p>` },
            { type: 'derive', colors: { Z: 5 }, steps: [
              { kind: 'calc', label: 'Angle of Z', from: String.raw`\angle Z=\arctan\frac{X}{R}`, to: String.raw`\angle Z=\arctan\frac{24}{18}=53.13^\circ`, why: String.raw`$Z = 30\angle53.13^\circ\ \Omega$.` },
              { kind: 'calc', label: 'Divide: subtract the angles', from: String.raw`\mathbf I=\frac{230\angle0^\circ}{30\angle53.13^\circ}`, to: String.raw`\mathbf I=7.667\angle-53.13^\circ\text{ A}`, why: String.raw`$0^\circ - 53.13^\circ$: the current lags by $53.13^\circ$.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Active power $P$ in W`, kind: 'numeric', answer: '18*(230/30)^2', tol: 0.01,
          hints: [String.raw`Only the resistance takes active power.`, String.raw`$P = R\,|\mathbf I|^2$.`, String.raw`$P = 18\cdot7.667^2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $P = RI^2$ with $R = 18\ \Omega$.</p>` },
            { type: 'derive', colors: { R: 6, I: 2 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`P=\T{R-1}{R}\,\T{I-1}{I}^2\qquad R=\T{R-2}{18},\ I=\T{I-2}{7.667}`, to: String.raw`P=\T{R-2}{18}\cdot\T{I-2}{7.667}^2`, arrows: { 'R-2': 'R', 'I-2': '|I|' }, why: String.raw`The magnitude of the current.` },
              { kind: 'result', label: String.raw`$18\cdot58.78$`, to: String.raw`P=1058\text{ W}`, why: String.raw`$7.667^2 = 58.78$.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Reactive power $Q$ in var`, kind: 'numeric', answer: '24*(230/30)^2', tol: 0.01,
          hints: [String.raw`Only the reactance carries reactive power.`, String.raw`$Q = X\,|\mathbf I|^2$.`, String.raw`$Q = 24\cdot7.667^2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $Q = XI^2$ with $X = 24\ \Omega$.</p>` },
            { type: 'derive', colors: { X: 7, I: 2 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`Q=\T{X-1}{X}\,\T{I-1}{I}^2\qquad X=\T{X-2}{24},\ I=\T{I-2}{7.667}`, to: String.raw`Q=\T{X-2}{24}\cdot\T{I-2}{7.667}^2`, arrows: { 'X-2': 'X', 'I-2': '|I|' }, why: String.raw`$X > 0$: inductive.` },
              { kind: 'result', label: String.raw`$24\cdot58.78$`, to: String.raw`Q=1410.7\text{ var}`, why: String.raw`Check: $|S| = \sqrt{1058^2 + 1410.7^2} = 1763.3$ VA $= 230\cdot7.667$ ✓.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Power factor (a number between 0 and 1)`, kind: 'numeric', answer: '0.6', tol: 0.01,
          hints: [String.raw`$\text{pf} = \cos\varphi$, and $\varphi$ is the angle of $Z$.`, String.raw`Or $\text{pf} = R/|Z|$, or $P/|S|$.`, String.raw`$18/30$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use the impedance triangle: $\cos\varphi = R/|Z|$.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$\cos\varphi=R/|Z|$`, from: String.raw`\text{pf}=\cos\varphi=\frac{R}{|Z|}`, to: String.raw`\text{pf}=\frac{18}{30}=0.6`, why: String.raw`Same as $\cos53.13^\circ$.` },
              { kind: 'check', label: String.raw`Check with $P/|S|$`, from: String.raw`\text{pf}=\frac{P}{VI}`, to: String.raw`\frac{1058}{230\cdot7.667}=\frac{1058}{1763.3}=0.6\ \checkmark`, why: String.raw`Both routes agree.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`The power factor is`, kind: 'choice', choices: ['lagging: the current lags, the load is inductive', 'leading: the current leads, the load is capacitive', 'unity'], answer: 0,
          hints: [String.raw`Look at the sign of $X$ (or of $Q$).`, String.raw`$X = +24\ \Omega$ and the current angle is negative.`],
          solution: String.raw`$X > 0$, $Q > 0$, current at $-53.13^\circ$: lagging (inductive).` },
      ],
    },
    {
      id: 'measured-phasors',
      title: 'Problem 2 — Complex power from measured phasors, and the conjugate trap',
      difficulty: 'core',
      examples: ['complex-power'],
      statement: String.raw`<p>At a load, the rms phasors are measured as $\mathbf V = 400\angle20^\circ$ V and $\mathbf I = 25\angle-16.87^\circ$ A.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Active power $P$ in kW`, kind: 'numeric', answer: '10*cos(36.87*pi/180)', tol: 0.01,
          hints: [String.raw`$S = \mathbf V\mathbf I^*$: conjugate the current first.`, String.raw`$|S| = VI$ and the angle of $S$ is $\theta_v - \theta_i$.`, String.raw`$S = 400\cdot25\angle(20^\circ + 16.87^\circ) = 10\,000\angle36.87^\circ$ VA.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We form $S = \mathbf V\mathbf I^*$ in polar form and take its real part.</p>` },
            { type: 'derive', colors: { V: 1, I: 2 }, steps: [
              { kind: 'sub', label: 'Phasors in', from: String.raw`S=\T{V-1}{\mathbf V}\,\T{I-1}{\mathbf I}^*\qquad \mathbf V=\T{V-2}{400\angle20^\circ},\ \mathbf I=\T{I-2}{25\angle-16.87^\circ}`, to: String.raw`S=\T{V-2}{400\angle20^\circ}\cdot(\T{I-2}{25\angle-16.87^\circ})^*`, arrows: { 'V-2': 'V', 'I-2': 'I' }, why: String.raw`The star stays on the current.` },
              { kind: 'calc', label: 'Conjugate: flip the angle', to: String.raw`S=400\angle20^\circ\cdot25\angle16.87^\circ`, why: String.raw`$-16.87^\circ \to +16.87^\circ$.` },
              { kind: 'calc', label: 'Multiply magnitudes, add angles', to: String.raw`S=10\,000\angle36.87^\circ\text{ VA}`, why: String.raw`$400\cdot25 = 10\,000$; $20 + 16.87 = 36.87$.` },
              { kind: 'result', label: 'Real part', to: String.raw`P=10\,000\cos36.87^\circ=8000\text{ W}=8.0\text{ kW}`, why: String.raw`$\cos36.87^\circ = 0.8$.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Reactive power $Q$ in kvar`, kind: 'numeric', answer: '10*sin(36.87*pi/180)', tol: 0.01,
          hints: [String.raw`The imaginary part of the same $S$.`, String.raw`$Q = |S|\sin\varphi$.`, String.raw`$10\,000\cdot\sin36.87^\circ$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take the imaginary part of $S = 10\,000\angle36.87^\circ$ VA from (a).</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Imaginary part', from: String.raw`Q=|S|\sin\varphi`, to: String.raw`Q=10\,000\sin36.87^\circ=6000\text{ var}=6.0\text{ kvar}`, why: String.raw`$\sin36.87^\circ = 0.6$.` },
              { kind: 'check', label: 'Triangle', from: String.raw`|S|=\sqrt{P^2+Q^2}`, to: String.raw`\sqrt{8^2+6^2}=10\text{ kVA}\ \checkmark`, why: String.raw`Matches $VI = 10$ kVA.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Power factor`, kind: 'numeric', answer: '0.8', tol: 0.01,
          hints: [String.raw`$\text{pf} = P/|S|$.`, String.raw`Or $\cos\varphi$ with $\varphi = 36.87^\circ$.`, String.raw`$8/10$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the active power by the apparent power.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P/|S|$`, from: String.raw`\text{pf}=\frac{P}{|S|}`, to: String.raw`\text{pf}=\frac{8}{10}=0.8`, why: String.raw`Equal to $\cos36.87^\circ$.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Lagging or leading?`, kind: 'choice', choices: ['lagging (inductive)', 'leading (capacitive)'], answer: 0,
          hints: [String.raw`Look at the sign of $Q$.`, String.raw`The current angle $-16.87^\circ$ is behind the voltage angle $20^\circ$.`],
          solution: String.raw`$Q = +6$ kvar and the current lags the voltage by $36.87^\circ$: lagging.` },
        { label: '(e)', prompt: String.raw`A classmate writes $S = \mathbf V\mathbf I = 10\,000\angle3.13^\circ$ VA and reports $P = 9.99$ kW, $Q = 0.55$ kvar. What went wrong?`, kind: 'choice', choices: [
          String.raw`Nothing: $\mathbf V\mathbf I$ and $\mathbf V\mathbf I^*$ give the same $P$ and $Q$`,
          String.raw`The current was not conjugated, so the angles were added ($20^\circ - 16.87^\circ$) instead of subtracted`,
          String.raw`The magnitudes should have been divided`,
          String.raw`Peak values must be used in $S$`], answer: 1,
          hints: [String.raw`Compare the angle $3.13^\circ$ with $\theta_v - \theta_i$.`, String.raw`$20^\circ + (-16.87^\circ) = 3.13^\circ$: which formula adds the angles?`],
          solution: String.raw`$\mathbf V\mathbf I$ adds the phasor angles: $20^\circ + (-16.87^\circ) = 3.13^\circ$. The power angle must be $\theta_v - \theta_i = 36.87^\circ$, which needs $\mathbf I^*$. The magnitude happens to be right, $P$ and $Q$ are wrong.` },
      ],
    },
    {
      id: 'parallel-loads-3300',
      title: 'Problem 3 — Three parallel loads on 3300 V',
      difficulty: 'core',
      examples: ['parallel-loads'],
      statement: String.raw`<p>Three loads are connected in parallel to a $3300$ V rms source: load 1 takes $25$ kW at pf $1$, load 2 takes $30$ kW at pf $0.8$ lagging, and load 3 takes $20$ kW at pf $0.5$ lagging.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Total active power $P_T$ in kW`, kind: 'numeric', answer: '75', tol: 0.01,
          hints: [String.raw`Active powers of parallel loads simply add.`, String.raw`$P_T = P_1 + P_2 + P_3$.`, String.raw`$25 + 30 + 20$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add the three active powers.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Add', from: String.raw`P_T=P_1+P_2+P_3`, to: String.raw`P_T=25+30+20=75\text{ kW}`, why: String.raw`Each load's active power is drawn from the same source.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Total reactive power $Q_T$ in kvar`, kind: 'numeric', answer: '30*0.75+20*sqrt(3)', tol: 0.01,
          hints: [String.raw`Find each load's $Q$ first.`, String.raw`$Q = P\tan(\arccos\text{pf})$, positive for lagging; $Q_1 = 0$.`, String.raw`$Q_2 = 30\tan36.87^\circ = 22.5$ kvar.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We compute $Q = P\tan\varphi$ for each load and add with signs.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Load 2', from: String.raw`Q_2=P_2\tan(\arccos0.8)`, to: String.raw`Q_2=30\cdot\tan36.87^\circ=30\cdot0.75=22.5\text{ kvar}`, why: String.raw`Lagging: positive.` },
              { kind: 'calc', label: 'Load 3', from: String.raw`Q_3=P_3\tan(\arccos0.5)`, to: String.raw`Q_3=20\cdot\tan60^\circ=20\cdot1.732=34.64\text{ kvar}`, why: String.raw`Lagging: positive.` },
              { kind: 'result', label: 'Add', from: String.raw`Q_T=Q_1+Q_2+Q_3`, to: String.raw`Q_T=0+22.5+34.64=57.14\text{ kvar}`, why: String.raw`Load 1 (pf 1) takes no reactive power.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Apparent power at the input $|S_T|$ in kVA`, kind: 'numeric', answer: 'sqrt(75^2+(22.5+20*sqrt(3))^2)', tol: 0.01,
          hints: [String.raw`Use the totals, not the individual apparent powers.`, String.raw`$|S_T| = \sqrt{P_T^2 + Q_T^2}$.`, String.raw`$\sqrt{75^2 + 57.14^2}$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use Pythagoras on the total power triangle.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Triangle', from: String.raw`|S_T|=\sqrt{P_T^2+Q_T^2}`, to: String.raw`|S_T|=\sqrt{75^2+57.14^2}=\sqrt{5625+3265}=94.29\text{ kVA}`, why: String.raw`Apparent powers do not add; the totals do.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Total power factor`, kind: 'numeric', answer: '75/sqrt(75^2+(22.5+20*sqrt(3))^2)', tol: 0.01,
          hints: [String.raw`$\text{pf}_T = P_T/|S_T|$.`, String.raw`Use your answers to (a) and (c).`, String.raw`$75/94.29$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide total active power by total apparent power.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P_T/|S_T|$`, from: String.raw`\text{pf}_T=\frac{P_T}{|S_T|}`, to: String.raw`\text{pf}_T=\frac{75}{94.29}=0.795\text{ lagging}`, why: String.raw`$Q_T > 0$: lagging. Not the average of 1, 0.8 and 0.5!` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Source current $I$ in A (rms)`, kind: 'numeric', answer: '1000*sqrt(75^2+(22.5+20*sqrt(3))^2)/3300', tol: 0.01,
          hints: [String.raw`Apparent power is voltage times current.`, String.raw`$|S_T| = VI$, both sides $\div V$.`, String.raw`$I = 94\,290/3300$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We solve $|S_T| = VI$ for $I$.</p>` },
            { type: 'derive', colors: { V: 2, S: 1 }, steps: [
              { kind: 'both', label: String.raw`Both sides $\div V$`, from: String.raw`\T{S-1}{|S_T|}=\T{V-1}{V}\,I`, to: String.raw`\frac{\T{S-1}{|S_T|}}{\T{V-1}{V}}=I`, arrows: { 'V-1': '÷ V on both sides' }, why: String.raw`Leaves $I$ alone.` },
              { kind: 'result', label: 'Values in', to: String.raw`I=\frac{94\,290}{3300}=28.57\text{ A}`, why: String.raw`VA over V gives A. The current lags the voltage by $\arccos0.795 = 37.3^\circ$.` },
            ] },
          ] },
      ],
    },
    {
      id: 'mixed-loads',
      title: 'Problem 4 — Mixed loads, one given in kVA and leading',
      difficulty: 'challenge',
      examples: ['parallel-loads', 'complex-power'],
      statement: String.raw`<p>A 690 V rms bus feeds three loads in parallel: <b>A</b>, a motor taking $40$ kW at pf $0.8$ lagging; <b>B</b>, a load of $15$ kVA at pf $0.6$ leading; <b>C</b>, a heater taking $11$ kW at pf $1$.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Active power of load B, $P_B$ in kW`, kind: 'numeric', answer: '9', tol: 0.01,
          hints: [String.raw`B is given by its <i>apparent</i> power.`, String.raw`From the power triangle: $P = |S|\cos\varphi = |S|\cdot\text{pf}$.`, String.raw`$15\cdot0.6$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use the adjacent side of B's power triangle.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P=|S|\,\text{pf}$`, from: String.raw`P_B=|S_B|\cos\varphi_B`, to: String.raw`P_B=15\cdot0.6=9\text{ kW}`, why: String.raw`$\cos\varphi = \text{pf}$.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Reactive power of load B, $Q_B$ in kvar (with sign)`, kind: 'numeric', answer: '-12', tol: 0.01,
          hints: [String.raw`Leading means capacitive: what sign does $Q$ get?`, String.raw`$|Q_B| = |S_B|\sin\varphi_B$, or $P_B\tan\varphi_B$.`, String.raw`$\sin(\arccos0.6) = 0.8$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use the opposite side of the triangle, with a minus sign for leading.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Angle', from: String.raw`\varphi_B=\arccos0.6`, to: String.raw`\varphi_B=53.13^\circ,\quad \sin\varphi_B=0.8`, why: String.raw`3-4-5 triangle.` },
              { kind: 'result', label: 'Leading: negative', from: String.raw`Q_B=-|S_B|\sin\varphi_B`, to: String.raw`Q_B=-15\cdot0.8=-12\text{ kvar}`, why: String.raw`Check: $\sqrt{9^2 + 12^2} = 15$ kVA ✓.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Total reactive power $Q_T$ in kvar`, kind: 'numeric', answer: '18', tol: 0.01,
          hints: [String.raw`You still need $Q_A$; $Q_C = 0$.`, String.raw`$Q_A = 40\tan(\arccos0.8)$.`, String.raw`$Q_A = 30$ kvar.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We find $Q_A$ and add all three with signs.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Load A', from: String.raw`Q_A=P_A\tan(\arccos0.8)`, to: String.raw`Q_A=40\cdot0.75=30\text{ kvar}`, why: String.raw`Lagging: positive.` },
              { kind: 'result', label: 'Add with signs', from: String.raw`Q_T=Q_A+Q_B+Q_C`, to: String.raw`Q_T=30-12+0=18\text{ kvar}`, why: String.raw`B partly compensates the motor.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Total power factor`, kind: 'numeric', answer: '60/sqrt(60^2+18^2)', tol: 0.01,
          hints: [String.raw`You need $P_T$ and $|S_T|$.`, String.raw`$P_T = 40 + 9 + 11$; $|S_T| = \sqrt{P_T^2 + Q_T^2}$.`, String.raw`$P_T = 60$ kW, $|S_T| = \sqrt{3600 + 324} = 62.64$ kVA.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We add the active powers, build $|S_T|$ and divide.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Active powers', from: String.raw`P_T=P_A+P_B+P_C`, to: String.raw`P_T=40+9+11=60\text{ kW}`, why: String.raw`Including the 9 kW of B from (a).` },
              { kind: 'calc', label: 'Apparent power', from: String.raw`|S_T|=\sqrt{P_T^2+Q_T^2}`, to: String.raw`|S_T|=\sqrt{60^2+18^2}=62.64\text{ kVA}`, why: String.raw`From the totals.` },
              { kind: 'result', label: 'pf', from: String.raw`\text{pf}_T=\frac{P_T}{|S_T|}`, to: String.raw`\text{pf}_T=\frac{60}{62.64}=0.958\text{ lagging}`, why: String.raw`$Q_T > 0$.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Bus current $I$ in A (rms)`, kind: 'numeric', answer: '1000*sqrt(60^2+18^2)/690', tol: 0.01,
          hints: [String.raw`$|S_T| = VI$.`, String.raw`Both sides $\div V$.`, String.raw`$62\,642/690$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We solve $|S_T| = VI$ for the current.</p>` },
            { type: 'derive', colors: { V: 2, S: 1 }, steps: [
              { kind: 'both', label: String.raw`Both sides $\div V$`, from: String.raw`\T{S-1}{|S_T|}=\T{V-1}{V}\,I`, to: String.raw`\frac{\T{S-1}{|S_T|}}{\T{V-1}{V}}=I`, arrows: { 'V-1': '÷ V on both sides' }, why: String.raw`Leaves $I$ alone.` },
              { kind: 'result', label: 'Values in', to: String.raw`I=\frac{62\,642}{690}=90.8\text{ A}`, why: String.raw`Without load B the current would be $\sqrt{51^2 + 30^2}/0.69 = 85.8$ A at pf 0.86: B reduces the reactive current even though it adds active power.` },
            ] },
          ] },
      ],
    },
    {
      id: 'capstone-feeder',
      title: 'Problem 5 — Exam: a capacitive load behind a feeder',
      difficulty: 'exam',
      examples: ['source-feeder-load', 'complex-power', 'instantaneous-power'],
      statement: String.raw`<p>A voltage source $v(t) = 325.27\cos(314.16\,t - 10^\circ)$ V feeds a load $Z_L = 5.5 - j9.5\ \Omega$ through a feeder $Z_f = 0.5 + j1.5\ \Omega$ (as in the figure of lesson "Source, feeder and load").</p><p>a) Determine the current and draw the phasor diagram of current and source voltage. b) Determine $P$, $Q$, $|S|$ and the power factor of the source and draw the power triangle. c) Do the same for the load.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Magnitude of the current $|\mathbf I|$ in A (rms)`, kind: 'numeric', answer: '23', tol: 0.01,
          hints: [String.raw`rms phasor of the source first, then the total impedance.`, String.raw`$V_s = 325.27/\sqrt2$; $Z = Z_f + Z_L$; $|\mathbf I| = V_s/|Z|$.`, String.raw`$V_s = 230$ V and $Z = 6 - j8\ \Omega$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We convert the source to an rms phasor, add the series impedances and divide.</p>` },
            { type: 'derive', colors: { V: 1, Z: 5 }, steps: [
              { kind: 'calc', label: String.raw`Peak to rms`, from: String.raw`v(t)=325.27\cos(314.16\,t-10^\circ)`, to: String.raw`\mathbf V_s=\frac{325.27}{\sqrt2}\angle-10^\circ=230\angle-10^\circ\text{ V}`, why: String.raw`The cosine's phase becomes the phasor angle.` },
              { kind: 'calc', label: 'Series impedances add', from: String.raw`Z=Z_f+Z_L`, to: String.raw`Z=(0.5+5.5)+j(1.5-9.5)=6-j8\ \Omega`, why: String.raw`Real with real, imaginary with imaginary.` },
              { kind: 'calc', label: 'Polar', to: String.raw`Z=\sqrt{6^2+8^2}\,\angle\arctan\frac{-8}{6}=10\angle-53.13^\circ\ \Omega`, why: String.raw`Negative angle: the circuit as a whole is capacitive.` },
              { kind: 'sub', label: String.raw`$\mathbf I=\mathbf V_s/Z$`, from: String.raw`\mathbf I=\frac{\T{V-1}{\mathbf V_s}}{\T{Z-1}{Z}}\qquad \mathbf V_s=\T{V-2}{230\angle-10^\circ},\ Z=\T{Z-2}{10\angle-53.13^\circ}`, to: String.raw`\mathbf I=\frac{\T{V-2}{230\angle-10^\circ}}{\T{Z-2}{10\angle-53.13^\circ}}`, arrows: { 'V-2': 'Vs', 'Z-2': 'Z' }, why: String.raw`Ohm's law with phasors.` },
              { kind: 'result', label: 'Divide magnitudes', to: String.raw`|\mathbf I|=\frac{230}{10}=23\text{ A}`, why: String.raw`rms amperes.` },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Angle of the current in degrees`, kind: 'numeric', answer: '-10+atan(8/6)*180/pi', tol: 0.01,
          hints: [String.raw`Polar division subtracts the angles.`, String.raw`$-10^\circ - (-53.13^\circ)$.`, String.raw`Subtracting a negative angle adds it.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We subtract the impedance angle from the voltage angle.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Subtract the angles', from: String.raw`\angle\mathbf I=\angle\mathbf V_s-\angle Z`, to: String.raw`\angle\mathbf I=-10^\circ-(-53.13^\circ)=43.13^\circ`, why: String.raw`$\mathbf I = 23\angle43.13^\circ$ A: the current <b>leads</b> the source voltage by $53.13^\circ$.` },
              { kind: 'check', label: 'Multiply back', from: String.raw`\mathbf V_s=\mathbf I\,Z`, to: String.raw`23\angle43.13^\circ\cdot10\angle-53.13^\circ=230\angle-10^\circ\ \checkmark`, why: String.raw`Magnitudes multiply, angles add.` },
            ] },
          ] },
        { label: '(c)', prompt: String.raw`Active power of the source $P_s$ in W`, kind: 'numeric', answer: '3174', tol: 0.01,
          hints: [String.raw`$S_s = \mathbf V_s\mathbf I^*$ — conjugate!`, String.raw`$|S_s| = 230\cdot23$, angle $= -10^\circ - 43.13^\circ$.`, String.raw`$S_s = 5290\angle-53.13^\circ$ VA.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We form the source complex power with the conjugate current.</p>` },
            { type: 'derive', colors: { V: 1, I: 2 }, steps: [
              { kind: 'sub', label: String.raw`$S_s=\mathbf V_s\mathbf I^*$`, from: String.raw`S_s=\T{V-1}{\mathbf V_s}\,\T{I-1}{\mathbf I}^*\qquad \mathbf V_s=\T{V-2}{230\angle-10^\circ},\ \mathbf I=\T{I-2}{23\angle43.13^\circ}`, to: String.raw`S_s=\T{V-2}{230\angle-10^\circ}\cdot(\T{I-2}{23\angle43.13^\circ})^*`, arrows: { 'V-2': 'Vs', 'I-2': 'I' }, why: String.raw`Source voltage times conjugate current.` },
              { kind: 'calc', label: 'Conjugate', to: String.raw`S_s=230\angle-10^\circ\cdot23\angle-43.13^\circ`, why: String.raw`$+43.13^\circ \to -43.13^\circ$.` },
              { kind: 'calc', label: 'Multiply', to: String.raw`S_s=5290\angle-53.13^\circ\text{ VA}`, why: String.raw`$230\cdot23 = 5290$; $-10 - 43.13 = -53.13$.` },
              { kind: 'result', label: 'Real part', to: String.raw`P_s=5290\cos(-53.13^\circ)=5290\cdot0.6=3174\text{ W}`, why: String.raw`Cosine is even: $\cos(-53.13^\circ) = 0.6$.` },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Reactive power of the source $Q_s$ in var (with sign)`, kind: 'numeric', answer: '-4232', tol: 0.01,
          hints: [String.raw`Imaginary part of the same $S_s$.`, String.raw`$Q_s = 5290\sin(-53.13^\circ)$.`, String.raw`$\sin(-53.13^\circ) = -0.8$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We take the imaginary part of $S_s = 5290\angle-53.13^\circ$ VA.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Imaginary part', from: String.raw`Q_s=|S_s|\sin\varphi_s`, to: String.raw`Q_s=5290\cdot(-0.8)=-4232\text{ var}`, why: String.raw`Negative: the source sees a capacitive circuit.` },
              { kind: 'check', label: String.raw`Check with $R I^2$, $X I^2$ of the whole circuit`, from: String.raw`S_s=(R_f+R_L)I^2+j(X_f+X_L)I^2`, to: String.raw`6\cdot529+j(-8)\cdot529=3174-j\,4232\text{ VA}\ \checkmark`, why: String.raw`$23^2 = 529$.` },
            ] },
          ] },
        { label: '(e)', prompt: String.raw`Power factor of the source`, kind: 'numeric', answer: '0.6', tol: 0.01,
          hints: [String.raw`$\text{pf} = P_s/|S_s|$.`, String.raw`$3174/5290$.`, String.raw`Or $\cos53.13^\circ$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the active by the apparent power of the source.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P_s/|S_s|$`, from: String.raw`\text{pf}_s=\frac{P_s}{|S_s|}`, to: String.raw`\text{pf}_s=\frac{3174}{5290}=0.6\text{ leading}`, why: String.raw`$Q_s < 0$ and the current leads: leading.` },
            ] },
          ] },
        { label: '(f)', prompt: String.raw`Active power of the load $P_L$ in W`, kind: 'numeric', answer: '5.5*529', tol: 0.01,
          hints: [String.raw`Only the load resistance counts.`, String.raw`$P_L = R_L |\mathbf I|^2$.`, String.raw`$5.5\cdot23^2$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $P_L = R_L I^2$.</p>` },
            { type: 'derive', colors: { R: 6, I: 2 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`P_L=\T{R-1}{R_L}\,\T{I-1}{I}^2\qquad R_L=\T{R-2}{5.5},\ I=\T{I-2}{23}`, to: String.raw`P_L=\T{R-2}{5.5}\cdot\T{I-2}{23}^2`, arrows: { 'R-2': 'RL', 'I-2': '|I|' }, why: String.raw`Magnitude of the current.` },
              { kind: 'result', label: String.raw`$5.5\cdot529$`, to: String.raw`P_L=2909.5\text{ W}`, why: String.raw`The feeder takes the rest: $0.5\cdot529 = 264.5$ W, and $2909.5 + 264.5 = 3174$ ✓.` },
            ] },
          ] },
        { label: '(g)', prompt: String.raw`Reactive power of the load $Q_L$ in var (with sign)`, kind: 'numeric', answer: '-9.5*529', tol: 0.01,
          hints: [String.raw`Use the load reactance with its sign.`, String.raw`$Q_L = X_L |\mathbf I|^2$ with $X_L = -9.5\ \Omega$.`, String.raw`$-9.5\cdot529$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use $Q_L = X_L I^2$ with the negative (capacitive) reactance.</p>` },
            { type: 'derive', colors: { X: 7, I: 2 }, steps: [
              { kind: 'sub', label: 'Values in', from: String.raw`Q_L=\T{X-1}{X_L}\,\T{I-1}{I}^2\qquad X_L=\T{X-2}{-9.5},\ I=\T{I-2}{23}`, to: String.raw`Q_L=(\T{X-2}{-9.5})\cdot\T{I-2}{23}^2`, arrows: { 'X-2': 'XL', 'I-2': '|I|' }, why: String.raw`Capacitive reactance is negative.` },
              { kind: 'result', label: String.raw`$-9.5\cdot529$`, to: String.raw`Q_L=-5025.5\text{ var}`, why: String.raw`The feeder adds $+1.5\cdot529 = +793.5$ var: $-5025.5 + 793.5 = -4232$ ✓.` },
            ] },
          ] },
        { label: '(h)', prompt: String.raw`Apparent power of the load $|S_L|$ in VA`, kind: 'numeric', answer: 'sqrt(2909.5^2+5025.5^2)', tol: 0.01,
          hints: [String.raw`Power triangle of the load.`, String.raw`$|S_L| = \sqrt{P_L^2 + Q_L^2}$.`, String.raw`Or $|Z_L|\,I^2$ with $|Z_L| = \sqrt{5.5^2 + 9.5^2}$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We use Pythagoras on the load's triangle.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: 'Triangle', from: String.raw`|S_L|=\sqrt{P_L^2+Q_L^2}`, to: String.raw`|S_L|=\sqrt{2909.5^2+5025.5^2}=5807\text{ VA}`, why: String.raw`The sign of $Q$ disappears in the square.` },
              { kind: 'check', label: String.raw`$|Z_L|\,I^2$`, from: String.raw`|S_L|=|Z_L|\,I^2`, to: String.raw`10.977\cdot529=5807\text{ VA}\ \checkmark`, why: String.raw`$|Z_L| = \sqrt{30.25 + 90.25} = 10.977\ \Omega$.` },
            ] },
          ] },
        { label: '(i)', prompt: String.raw`Power factor of the load`, kind: 'numeric', answer: '2909.5/sqrt(2909.5^2+5025.5^2)', tol: 0.01,
          hints: [String.raw`$\text{pf}_L = P_L/|S_L|$.`, String.raw`$2909.5/5807$.`, String.raw`Or $R_L/|Z_L| = 5.5/10.977$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We divide the load's active power by its apparent power.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`$P_L/|S_L|$`, from: String.raw`\text{pf}_L=\frac{P_L}{|S_L|}`, to: String.raw`\text{pf}_L=\frac{2909.5}{5807}=0.501\text{ leading}`, why: String.raw`Capacitive load: leading. The load's pf is worse than the source's, because the feeder's inductance compensates part of the load's capacitance.` },
            ] },
          ] },
        { label: '(j)', kind: 'writeup', prompt: String.raw`Write the full solution as a Live Script: the phasor diagram of $\mathbf V_s$ and $\mathbf I$ (describe it), the two power triangles, and a MATLAB check with complex numbers. Comment on why $S = \mathbf V\mathbf I$ would be wrong, and on the load voltage.` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 5 — source, feeder and capacitive load' },
        { type: 'text', content: 'We convert the source to an rms phasor and add the series impedances:' },
        { type: 'equation', content: String.raw`\mathbf V_s = \frac{325.27}{\sqrt2}\angle-10^\circ = 230\angle-10^\circ\text{ V},\qquad Z = Z_f + Z_L = 6 - j8 = 10\angle-53.13^\circ\ \Omega` },
        { type: 'text', content: 'We divide to get the current. Polar division divides the magnitudes and subtracts the angles:' },
        { type: 'equation', content: String.raw`\mathbf I = \frac{230\angle-10^\circ}{10\angle-53.13^\circ} = 23\angle43.13^\circ\text{ A}` },
        { type: 'text', content: 'Phasor diagram: $\\mathbf V_s$ points at $-10^\\circ$, $\\mathbf I$ at $+43.13^\\circ$. The current leads the source voltage by $53.13^\\circ$ (capacitive circuit).' },
        { type: 'text', content: 'We compute the source power with the conjugate of the current:' },
        { type: 'equation', content: String.raw`S_s = \mathbf V_s\mathbf I^* = 230\angle-10^\circ\cdot23\angle-43.13^\circ = 5290\angle-53.13^\circ = 3174 - j\,4232\text{ VA}` },
        { type: 'text', content: 'So $P_s = 3174$ W, $Q_s = -4232$ var, $|S_s| = 5290$ VA and $\\text{pf}_s = 0.6$ leading. The power triangle has $P$ to the right and $Q$ pointing down. Without the conjugate, $\\mathbf V_s\\mathbf I = 5290\\angle33.13^\\circ$ would add the angles and give $P = 4430$ W and a positive $Q$: both wrong.' },
        { type: 'text', content: 'We compute the load power from its own resistance and reactance ($I^2 = 529$):' },
        { type: 'equation', content: String.raw`P_L = 5.5\cdot529 = 2909.5\text{ W},\quad Q_L = -9.5\cdot529 = -5025.5\text{ var},\quad |S_L| = 5807\text{ VA},\quad \text{pf}_L = 0.501\text{ leading}` },
        { type: 'text', content: 'Power balance: the feeder takes $0.5\\cdot529 = 264.5$ W and $1.5\\cdot529 = 793.5$ var, and $S_L + S_f = S_s$. The load voltage is $\\mathbf V_L = Z_L\\mathbf I = 252.5\\angle-16.8^\\circ$ V, higher than the source: a capacitive load behind an inductive feeder raises the voltage.' },
        { type: 'code', content: "Vs = 230*exp(1j*(-10)*pi/180);\nZf = 0.5 + 1.5j;  ZL = 5.5 - 9.5j;\nI = Vs/(Zf + ZL);\nImag = abs(I)\nIang = angle(I)*180/pi\nSs = Vs*conj(I)\nSL = ZL*abs(I)^2\npfL = real(SL)/abs(SL)\nVL = abs(ZL*I)" },
      ],
    },
  ],
};
