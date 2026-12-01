// Chapter 0 lesson: Angles, sine and cosine for AC. Exports the lesson and its assignment(s).
// Numbers checked with python3 (atan(4/3) = 53.13°, 230·√2 = 325.27 V, 2π·50 = 314.16 rad/s, …).

const S = String.raw;

// Two arrows from the origin: (3, 4) in the first quadrant and (−3, 4) in the second, with their right triangles.
const TRI_SVG = S`<svg viewBox="0 0 440 230" role="img" aria-label="Axes with two arrows from the origin. The blue arrow ends at x = 3, y = 4 and makes angle theta 1 with the positive x axis; the pink arrow ends at x = −3, y = 4 and makes angle theta 2. Dashed vertical lines drop from each tip to the x axis, forming right triangles with hypotenuse r.">
  <text class="svgtxt" x="8" y="18">x = r cos θ,   y = r sin θ</text>
  <text class="svgtxt" x="8" y="38">r = √(x² + y²),   tan θ = y / x</text>
  <path class="ax" d="M60 190 H410 M220 215 V50"/>
  <text class="svgtxt-i" x="414" y="194">x</text><text class="svgtxt-i" x="226" y="56">y</text>
  <path class="sa" style="stroke-width:2.6;fill:none" d="M220 190 L310 70"/><polygon class="fa" points="310,70 308,81 300,75"/>
  <path class="sa" style="stroke-width:1.4;fill:none;stroke-dasharray:4 4" d="M310 70 V190"/>
  <path class="sa" style="stroke-width:1.6;fill:none" d="M250 190 A30 30 0 0 0 238 166"/>
  <text class="ca" x="250" y="208">x = 3</text><text class="ca" x="316" y="135">y = 4</text><text class="ca" x="250" y="122">r</text><text class="ca" x="256" y="178">θ₁</text>
  <path class="sb" style="stroke-width:2.6;fill:none" d="M220 190 L130 70"/><polygon class="fb" points="130,70 140,75 132,81"/>
  <path class="sb" style="stroke-width:1.4;fill:none;stroke-dasharray:4 4" d="M130 70 V190"/>
  <path class="sb" style="stroke-width:1.6;fill:none" d="M242 190 A22 22 0 0 0 206.8 172.4"/>
  <text class="cb" x="140" y="208">x = −3</text><text class="cb" x="80" y="135">y = 4</text><text class="cb" x="182" y="122">r</text><text class="cb" x="206" y="160">θ₂</text>
</svg>`;

const RAD = { d: 1, r: 2 };
const TRI = { x: 1, y: 2 };
const AC = { Vr: 1, f: 2 };

export const lesson = {
  id: 'trig-ac',
  title: 'Angles, sine and cosine for AC',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Every AC voltage and current in the course is a cosine wave, and every phasor is an arrow with a length and an angle. This lesson builds the tools for both: angles in degrees and radians, sine and cosine as the shadows of a rotating arrow, the right triangle with its arc tangent, and the numbers in $v(t) = V_m\cos(\omega t + \theta)$.</p>` },
    // 1
    { type: 'callout', kind: 'def', title: 'Degrees and radians', html: S`<p>A full turn is $360^\circ$ or $2\pi$ radians (half a turn: $180^\circ = \pi$ rad). So</p>$$\theta_{rad} = \theta_{deg}\cdot\frac{\pi}{180},\qquad \theta_{deg} = \theta_{rad}\cdot\frac{180^\circ}{\pi}.$$<p>Calculators and MATLAB's <code>cos</code> work in radians unless set to degrees; the course writes phase angles in degrees but $\omega t$ in radians.</p>` },
    // 2
    { type: 'derive', title: S`Converting: $60^\circ$ to radians, and $2$ rad to degrees`, given: S`\T{d-0}{\theta_{deg}} = 60^\circ,\quad \T{r-0}{\theta_{rad}} = 2\text{ rad}`, colors: RAD, steps: [
      { kind: 'sub', label: S`Degrees to radians: multiply by $\frac{\pi}{180}$`, from: S`\theta_{rad} = \T{d-x}{\theta_{deg}}\cdot\frac{\pi}{180}\qquad \theta_{deg} = \T{d-1}{60}`, to: S`\theta_{rad} = \frac{\T{d-1}{60}\,\pi}{180}`, arrows: { 'd-1': '× 60 onto the top' },
        why: S`Since $180^\circ = \pi$ rad, one degree is $\frac{\pi}{180}$ rad. Multiplying a fraction by $60$ multiplies its top by $60$.` },
      { kind: 'calc', label: S`$\frac{60}{180} = \frac13$`, to: S`\theta_{rad} = \frac{\pi}{3}`, why: S`Divide the top and the bottom by $60$: $60 \div 60 = 1$, $180 \div 60 = 3$.` },
      { kind: 'calc', label: S`$\pi \approx 3.1416$`, to: S`\theta_{rad} \approx 1.047\text{ rad}`, why: S`$3.1416 \div 3 = 1.0472$.` },
      { kind: 'sub', label: S`Radians to degrees: multiply by $\frac{180^\circ}{\pi}$`, from: S`\theta_{deg} = \T{r-x}{\theta_{rad}}\cdot\frac{180^\circ}{\pi}\qquad \theta_{rad} = \T{r-1}{2}`, to: S`\theta_{deg} = \frac{\T{r-1}{2}\cdot 180^\circ}{\pi}`, arrows: { 'r-1': '× 2 onto the top' },
        why: S`The way back: $\pi$ rad $= 180^\circ$, so one radian is $\frac{180^\circ}{\pi}$.` },
      { kind: 'calc', label: S`$2\cdot 180 = 360$`, to: S`\theta_{deg} = \frac{360^\circ}{\pi}`, why: 'Multiply the top.' },
      { kind: 'calc', label: S`$360 \div 3.1416$`, to: S`\theta_{deg} \approx 114.6^\circ`, why: S`One radian is about $57.3^\circ$, so two radians are about $114.6^\circ$.` },
    ] },
    // 3
    { type: 'guided', title: 'Your turn: degrees ↔ radians', problem: S`Convert $45^\circ$ to radians, then $1.2$ rad to degrees.`, steps: [
      { prompt: S`Multiply $45$ by $\frac{\pi}{180}$.`, show: S`$\theta_{rad} = \dfrac{45\,\pi}{180}$`, why: 'The 45 multiplies the top of the fraction.' },
      { prompt: S`Divide the top and bottom by $45$: $\dfrac{\pi}{n}$. What is $n$?`, ask: { kind: 'numeric', answer: '4', tol: 1e-6, label: 'n =' }, hint: S`$180 \div 45$.`, reveal: S`$\dfrac{45\pi}{180} = \dfrac{\pi}{4}$.` },
      { prompt: S`$\dfrac{\pi}{4}$ as a decimal, in rad.`, ask: { kind: 'numeric', answer: 'pi/4', tol: 1e-3, label: 'θ (rad) =' }, hint: S`$3.1416 \div 4$.`, reveal: S`$\dfrac{\pi}{4} \approx 0.7854$ rad.` },
      { prompt: S`The way back: multiply $1.2$ by $\frac{180^\circ}{\pi}$.`, show: S`$\theta_{deg} = \dfrac{1.2\cdot 180^\circ}{\pi} = \dfrac{216^\circ}{\pi}$`, why: S`$1.2\cdot 180 = 216$.` },
      { prompt: S`$\dfrac{216^\circ}{\pi}$ in degrees.`, ask: { kind: 'numeric', answer: '216/pi', tol: 1e-3, label: 'θ (°) =' }, hint: S`$216 \div 3.1416$.`, reveal: S`$\theta \approx 68.75^\circ$.` },
    ], finale: S`Degrees to radians: $\times\frac{\pi}{180}$. Radians to degrees: $\times\frac{180^\circ}{\pi}$. Sanity check: one radian is about $57.3^\circ$, and $1.2\cdot 57.3 = 68.75$ ✓.` },
    // 4
    { type: 'text', html: S`<p>Put an arrow of length $1$ at the centre of a circle of radius $1$ (the <b>unit circle</b>) and turn it anticlockwise by the angle $\theta$ from the positive $x$ axis. The <b>cosine</b> is the $x$ coordinate of its tip (its shadow on the horizontal axis) and the <b>sine</b> is the $y$ coordinate (its height). As the arrow keeps turning, both trace waves: that is why AC signals are sines and cosines.</p>` },
    // 5
    { type: 'widget', name: 'unitcircle', config: { title: 'The unit circle: cosine is the width, sine is the height' } },
    // 6
    { type: 'table', head: [S`$\theta$ (deg)`, S`$\theta$ (rad)`, S`$\cos\theta$`, S`$\sin\theta$`], rows: [
      ['0°', '0', '1', '0'],
      ['30°', S`$\pi/6$`, '0.866', '0.5'],
      ['45°', S`$\pi/4$`, '0.707', '0.707'],
      ['60°', S`$\pi/3$`, '0.5', '0.866'],
      ['90°', S`$\pi/2$`, '0', '1'],
      ['180°', S`$\pi$`, '−1', '0'],
      ['270°', S`$3\pi/2$`, '0', '−1'],
    ] },
    // 7
    { type: 'quiz', question: S`Use the unit circle: what is $\sin 150^\circ$?`, choices: ['−0.5', '0.5', '0.866', '−0.866'], answer: 1,
      explain: S`At $150^\circ$ the arrow points up and to the left. Its height is the same as at $30^\circ$ (mirror image in the $y$ axis), so $\sin 150^\circ = 0.5$. Its width is negative: $\cos 150^\circ = -0.866$.` },
    // 8
    { type: 'text', html: S`<p>An arrow of any length $r$ at angle $\theta$ has its tip at $x = r\cos\theta$, $y = r\sin\theta$: the unit circle scaled by $r$. Together with $r$, the legs $x$ and $y$ form a <b>right triangle</b>, so Pythagoras gives $r = \sqrt{x^2 + y^2}$, and $\tan\theta = \dfrac{\sin\theta}{\cos\theta} = \dfrac{y}{x}$. The angle comes back with the <b>arc tangent</b> $\theta = \arctan\dfrac{y}{x}$ (written $\tan^{-1}$ on calculators). In the course, a resistor $R$ and a reactance $X$ form exactly this triangle (impedance), and so do the real and imaginary parts of every phasor.</p>` },
    // 9
    { type: 'figure', svg: TRI_SVG, caption: S`Two arrows of length $r$: one to $(3, 4)$, one to $(-3, 4)$. Each forms a right triangle with the $x$ axis.` },
    // 10
    { type: 'callout', kind: 'warn', title: 'The arc tangent and the quadrant', html: S`<p>The calculator's $\arctan$ only returns angles between $-90^\circ$ and $90^\circ$ (arrows pointing right, $x > 0$). For an arrow pointing left ($x < 0$), <b>add $180^\circ$</b> to the calculator's answer. Always check by computing $r\cos\theta$ and $r\sin\theta$: they must give back $x$ and $y$ with the right signs.</p>` },
    // 11
    { type: 'derive', title: S`Length and angle of the arrow to $(3, 4)$`, given: S`\T{x-0}{x} = 3,\quad \T{y-0}{y} = 4`, colors: TRI, steps: [
      { kind: 'sub', label: 'Pythagoras: put in x and y', from: S`r = \sqrt{\T{x-x}{x}^2 + \T{y-x}{y}^2}\qquad x = \T{x-1}{3},\ y = \T{y-1}{4}`, to: S`r = \sqrt{\T{x-1}{3}^2 + \T{y-1}{4}^2}`, arrows: { 'x-1': 'x = 3', 'y-1': 'y = 4' },
        why: S`The arrow is the hypotenuse of a right triangle with legs $x$ and $y$: $r^2 = x^2 + y^2$, and $r$ is the positive square root.` },
      { kind: 'calc', label: S`$3^2 = 9$, $4^2 = 16$`, to: S`r = \sqrt{9 + 16}`, why: 'Square each leg first.' },
      { kind: 'calc', label: S`$9 + 16 = 25$`, to: S`r = \sqrt{25}`, why: 'Add under the root before taking the root.' },
      { kind: 'calc', label: S`$\sqrt{25} = 5$`, to: S`r = 5`, why: S`$5\cdot 5 = 25$. (A $3$ Ω resistor and a $4$ Ω reactance give a $5$ Ω impedance.)` },
      { kind: 'sub', label: 'Arc tangent: put in y and x', from: S`\theta = \arctan\frac{\T{y-x}{y}}{\T{x-x}{x}}\qquad x = \T{x-1}{3},\ y = \T{y-1}{4}`, to: S`\theta = \arctan\frac{\T{y-1}{4}}{\T{x-1}{3}}`, arrows: { 'y-1': 'y on top', 'x-1': 'x below' },
        why: S`$\tan\theta = \frac{y}{x}$ (height over width), and the arc tangent undoes the tangent.` },
      { kind: 'calc', label: S`$4 \div 3 = 1.333$`, to: S`\theta = \arctan 1.333`, why: 'Divide first.' },
      { kind: 'calc', label: S`$\arctan$ on the calculator`, to: S`\theta = 53.13^\circ`, why: S`Here $x > 0$, so the calculator's answer is the angle. Check: $5\cos 53.13^\circ = 3$ and $5\sin 53.13^\circ = 4$.` },
    ] },
    // 12
    { type: 'derive', title: S`The quadrant correction: the arrow to $(-3, 4)$`, given: S`\T{x-0}{x} = -3,\quad \T{y-0}{y} = 4,\quad r = 5`, colors: TRI, steps: [
      { kind: 'sub', label: 'Arc tangent: put in y and x', from: S`\theta = \arctan\frac{\T{y-x}{y}}{\T{x-x}{x}}\qquad x = \T{x-1}{-3},\ y = \T{y-1}{4}`, to: S`\theta = \arctan\frac{\T{y-1}{4}}{\T{x-1}{-3}}`, arrows: { 'y-1': 'y on top', 'x-1': 'x below' }, why: 'Same formula as before.' },
      { kind: 'calc', label: S`$4 \div (-3) = -1.333$`, to: S`\theta = \arctan(-1.333)`, why: 'A positive number divided by a negative number is negative.' },
      { kind: 'calc', label: S`$\arctan$ on the calculator`, to: S`\arctan(-1.333) = -53.13^\circ`, why: S`The calculator gives an angle between $-90^\circ$ and $90^\circ$: an arrow pointing down and to the right. Ours points up and to the left.` },
      { kind: 'calc', label: S`$x < 0$: add $180^\circ$`, to: S`\theta = -53.13^\circ + 180^\circ = 126.87^\circ`, why: S`Adding $180^\circ$ turns the arrow round to point the opposite way, into the correct quadrant.` },
      { kind: 'check', label: S`Back to $x$ and $y$`, from: S`x = r\cos\theta,\quad y = r\sin\theta`, to: S`5\cos 126.87^\circ = -3,\quad 5\sin 126.87^\circ = 4\ \checkmark`, why: 'Both signs come back right. The uncorrected −53.13° would have given x = 3, y = −4: the wrong arrow.' },
    ] },
    // 13
    { type: 'guided', title: 'Your turn: length and angle, with the quadrant check', problem: S`An arrow ends at $x = -8$, $y = 6$. Find its length $r$ and its angle $\theta$ in degrees.`, steps: [
      { prompt: S`<b>Length</b> $r = \sqrt{x^2 + y^2}$.`, ask: { kind: 'numeric', answer: '10', tol: 1e-6, label: 'r =' }, hint: S`$(-8)^2 = 64$ (a square is never negative), $6^2 = 36$.`, reveal: S`$r = \sqrt{64 + 36} = \sqrt{100} = 10$.` },
      { prompt: S`<b>Calculator angle</b> $\arctan\dfrac{y}{x}$, in degrees.`, ask: { kind: 'numeric', answer: 'atan(6/-8)*180/pi', tol: 1e-3, label: 'arctan(y/x) =' }, hint: S`$6 \div (-8) = -0.75$; then $\arctan(-0.75)$.`, reveal: S`$\arctan(-0.75) = -36.87^\circ$.` },
      { prompt: S`$x$ is negative. What do you do with the calculator's angle?`, ask: { kind: 'choice', choices: ['Add 180°', 'Nothing', 'Subtract 90°', 'Change its sign'], answer: 0 }, hint: 'The calculator only returns arrows that point to the right.', reveal: S`Add $180^\circ$: the arrow points to the left.` },
      { prompt: S`<b>The angle</b> $\theta$, in degrees.`, ask: { kind: 'numeric', answer: 'atan(6/-8)*180/pi+180', tol: 1e-3, label: 'θ =' }, hint: S`$-36.87^\circ + 180^\circ$.`, reveal: S`$\theta = 143.13^\circ$.` },
    ], finale: S`Check: $10\cos 143.13^\circ = -8$ and $10\sin 143.13^\circ = 6$ ✓.` },
    // 14
    { type: 'text', html: S`<p>Let the arrow of length $V_m$ turn at a steady rate, and its shadow is an AC voltage:</p>$$v(t) = V_m\cos(\omega t + \theta).$$<p>$V_m$ is the <b>amplitude</b> (peak). The angle grows by $2\pi$ rad every cycle and there are $f$ cycles per second, so the <b>angular frequency</b> is $\omega = 2\pi f$ (rad/s). One cycle lasts the <b>period</b> $T = 1/f$. The <b>phase angle</b> $\theta$ is where the arrow starts at $t = 0$; a larger $\theta$ slides the wave to the left (earlier).</p>` },
    // 15
    { type: 'widget', name: 'plot', config: {
      title: 'A sinusoid: amplitude, frequency and phase',
      functions: [{ expr: 'A*cos(2*pi*f*x/1000 + th*pi/180)', label: '$v(t)$' }, { expr: 'A*cos(2*pi*f*x/1000)', label: S`$\theta = 0$`, dash: true }],
      params: { A: { min: 50, max: 400, value: 325, label: '$V_m$ (V)' }, f: { min: 25, max: 100, value: 50, label: '$f$ (Hz)' }, th: { min: -180, max: 180, value: 0, step: 1, label: S`$\theta$ (°)` } },
      animate: { param: 'th', from: 0, to: 90, duration: 4000 },
      xlim: [0, 40], ylim: [-420, 420], xlabel: 't (ms)', ylabel: 'v (V)',
      readout: S`$v(t) = {{A}}\cos(2\pi\cdot{{f}}\,t + {{th}}^\circ)$: $\omega = {{2*pi*f}}$ rad/s, $T = {{1000/f}}$ ms.`,
    } },
    // 16
    { type: 'callout', kind: 'def', title: 'Peak and rms', html: S`<p>Mains "230 V" is an <b>rms</b> value: the DC voltage that heats a resistor equally. For a sinusoid $V_{rms} = \dfrac{V_m}{\sqrt 2}$. Multiply both sides by $\sqrt 2$ to get the peak: $V_m = \sqrt 2\,V_{rms}$.</p>` },
    // 17
    { type: 'derive', title: S`The mains: $230$ V rms at $50$ Hz`, given: S`\T{Vr-0}{V_{rms}} = 230\text{ V},\quad \T{f-0}{f} = 50\text{ Hz}`, colors: AC, steps: [
      { kind: 'sub', label: S`Peak: $V_m = \sqrt 2\,V_{rms}$`, from: S`V_m = \sqrt 2\,\T{Vr-x}{V_{rms}}\qquad V_{rms} = \T{Vr-1}{230}`, to: S`V_m = \sqrt 2\cdot\T{Vr-1}{230}`, arrows: { 'Vr-1': 'V_rms = 230 V' }, why: S`From $V_{rms} = V_m/\sqrt 2$, multiplied on both sides by $\sqrt 2$.` },
      { kind: 'calc', label: S`$1.4142\cdot 230$`, to: S`V_m = 325.3\text{ V}`, why: S`The mains swings between $+325$ V and $-325$ V.` },
      { kind: 'sub', label: S`Angular frequency: $\omega = 2\pi f$`, from: S`\omega = 2\pi\,\T{f-x}{f}\qquad f = \T{f-1}{50}`, to: S`\omega = 2\pi\cdot\T{f-1}{50}`, arrows: { 'f-1': 'f = 50 Hz' }, why: S`$2\pi$ radians per cycle, $50$ cycles per second.` },
      { kind: 'calc', label: S`$2\pi\cdot 50 = 100\pi$`, to: S`\omega = 314.16\text{ rad/s}`, why: S`$100\cdot 3.1416 = 314.16$.` },
      { kind: 'sub', label: S`Period: $T = 1/f$`, from: S`T = \frac{1}{\T{f-x}{f}}\qquad f = \T{f-2}{50}`, to: S`T = \frac{1}{\T{f-2}{50}}`, arrows: { 'f-2': 'f = 50 Hz' }, why: S`$50$ cycles per second, so each cycle lasts a fiftieth of a second.` },
      { kind: 'calc', label: S`$1 \div 50$`, to: S`T = 0.02\text{ s} = 20\text{ ms}`, why: S`So $v(t) = 325.3\cos(314.16\,t)$ V. Check: $\omega T = 314.16\cdot 0.02 = 6.283 = 2\pi$, one full turn per period ✓.` },
    ] },
    // 18
    { type: 'guided', title: 'Your turn: an aircraft supply', problem: S`Aircraft use $115$ V rms at $400$ Hz. Find the peak voltage, the angular frequency and the period.`, steps: [
      { prompt: S`<b>Peak</b> $V_m = \sqrt 2\,V_{rms}$, in V.`, ask: { kind: 'numeric', answer: '115*sqrt(2)', tol: 1e-3, label: 'V_m =' }, hint: S`$1.4142\cdot 115$.`, reveal: S`$V_m = 162.6$ V.` },
      { prompt: S`<b>Angular frequency</b> $\omega = 2\pi f$, in rad/s.`, ask: { kind: 'numeric', answer: '2*pi*400', tol: 1e-3, label: 'ω =' }, hint: S`$2\pi\cdot 400 = 800\pi$.`, reveal: S`$\omega = 2513.3$ rad/s.` },
      { prompt: S`<b>Period</b> $T = 1/f$, in ms.`, ask: { kind: 'numeric', answer: '2.5', tol: 1e-3, label: 'T (ms) =' }, hint: S`$1/400$ s, then multiply by $1000$ for milliseconds.`, reveal: S`$T = 0.0025$ s $= 2.5$ ms.` },
      { prompt: 'Assemble the time function.', show: S`$v(t) = 162.6\cos(2513.3\,t)$ V`, why: 'Amplitude in front, ω multiplies t, phase 0.' },
    ], finale: S`Check: $\omega T = 2513.3\cdot 0.0025 = 6.283 = 2\pi$ ✓.` },
    // 19
    { type: 'text', html: S`<p>Two sinusoids at the same frequency differ only by their phase angles. The one whose peaks come first <b>leads</b>; the other <b>lags</b>. With $v = V_m\cos(\omega t + \theta_v)$ and $i = I_m\cos(\omega t + \theta_i)$: if $\theta_v - \theta_i > 0$, the current lags the voltage by $\theta_v - \theta_i$ (as in a coil); if it is negative, the current leads (as in a capacitor).</p>` },
    // 20
    { type: 'widget', name: 'plot', config: {
      title: 'Leading and lagging (50 Hz)',
      functions: [{ expr: 'cos(2*pi*x/20)', label: '$v$' }, { expr: 'cos(2*pi*x/20 - d*pi/180)', label: '$i$' }],
      params: { d: { min: -90, max: 90, value: 0, step: 1, label: S`$\theta_v - \theta_i$ (°)` } },
      animate: { param: 'd', from: 0, to: 50, duration: 4000 },
      xlim: [0, 40], ylim: [-1.4, 1.4], xlabel: 't (ms)',
      readout: S`$\theta_v - \theta_i = {{d}}^\circ$: positive means the current peaks later, so $i$ lags $v$.`,
    } },
    // 21
    { type: 'derive', title: S`Who leads? $v = 325\cos(\omega t + 20^\circ)$ V, $i = 7\cos(\omega t - 30^\circ)$ A`, given: S`\T{v-0}{\theta_v} = 20^\circ,\quad \T{i-0}{\theta_i} = -30^\circ`, colors: { v: 1, i: 2 }, steps: [
      { kind: 'sub', label: 'Phase difference: voltage angle minus current angle', from: S`\Delta\theta = \T{v-x}{\theta_v} - \T{i-x}{\theta_i}\qquad \theta_v = \T{v-1}{20^\circ},\ \theta_i = \T{i-1}{-30^\circ}`, to: S`\Delta\theta = \T{v-1}{20^\circ} - (\T{i-1}{-30^\circ})`, arrows: { 'v-1': 'θ_v', 'i-1': 'θ_i' }, why: 'Keep the bracket: we subtract a negative angle.' },
      { kind: 'calc', label: 'Minus a minus is a plus', to: S`\Delta\theta = 20^\circ + 30^\circ`, why: S`$-(-30^\circ) = +30^\circ$.` },
      { kind: 'result', label: S`$20 + 30 = 50$`, to: S`\Delta\theta = 50^\circ > 0:\ i\text{ lags }v\text{ by }50^\circ`, why: 'Positive: the voltage is ahead, the current peaks 50° later.' },
    ] },
    // 22
    { type: 'quiz', question: S`$v(t) = 100\cos(\omega t - 10^\circ)$ V and $i(t) = 5\cos(\omega t + 25^\circ)$ A. Which is true?`, choices: ['i leads v by 35°', 'i lags v by 35°', 'i leads v by 15°', 'i lags v by 15°'], answer: 0,
      explain: S`$\theta_v - \theta_i = -10^\circ - 25^\circ = -35^\circ$. Negative: the current peaks first, so it leads by $35^\circ$ (a capacitive load).` },
  ],
  lecture: [
    { say: 'This is the voltage v at your wall socket, written as a function of the time t. By the end of this lesson you can read every number in it: the peak voltage V m, the angular frequency omega, the period T and the phase angle theta.',
      show: { type: 'board', title: 'Where we are heading', tex: S`230\text{ V rms},\ 50\text{ Hz}:\quad v(t) = 325\cos(314\,t)\ \text{V}` } },
    { say: 'Angles come in two units. Half a turn is 180 degrees, or pi radians, so to go from degrees to radians you multiply by pi over 180. Convert 60 degrees.', clear: true, show: 2, step: 0,
      moves: { 'd-1': 'The 60 drops in for the angle in degrees and lands on top of the fraction.' } },
    { say: 'Divide the top and the bottom by 60: 60 over 180 is one third. So 60 degrees is pi over 3 radians.', step: 1 },
    { say: 'Pi is about 3.1416, and divided by 3 that is about 1.047 radians.', step: 2 },
    { say: 'The way back: multiply radians by 180 degrees over pi. Convert 2 radians.', step: 3,
      moves: { 'r-1': 'The 2 lands on top of the fraction, next to 180 degrees.' } },
    { say: '2 times 180 is 360 degrees, still over pi.', step: 4 },
    { say: '360 divided by 3.1416 is about 114.6 degrees. One radian is about 57 degrees.', step: 5 },
    { say: 'Your turn: 45 degrees into radians, then 1.2 radians back into degrees.', show: 3 },
    { say: 'Right: pi over 4, and about 68.75 degrees. Now sine and cosine. An arrow of length 1 turns around the unit circle. Its width, the shadow on the horizontal axis, is the cosine of the angle; its height is the sine. On the right both are traced as the angle grows, and they become two waves.', clear: true, show: 5 },
    { say: 'Quick check, using the circle.', show: 7 },
    { say: 'Right: at 150 degrees the arrow is just as high as at 30 degrees, so the sine is 0.5. Now arrows of any length r. The tip has a width x and a height y, and together with r they form a right triangle. A 3 ohm resistor and a 4 ohm coil make exactly the blue triangle.', clear: true, show: 9 },
    { say: 'First the length, with Pythagoras: r is the square root of x squared plus y squared. Put in x equals 3 and y equals 4.', show: 11, step: 0,
      moves: { 'x-1': '3 takes the place of x.', 'y-1': 'And 4 takes the place of y.' } },
    { say: 'Square each leg: 3 squared is 9, and 4 squared is 16.', step: 1 },
    { say: '9 plus 16 is 25.', step: 2 },
    { say: 'The square root of 25 is 5. The arrow is 5 long.', step: 3 },
    { say: 'Now the angle. The tangent of theta is the height over the width, y over x, so theta is the arc tangent of y over x.', step: 4,
      moves: { 'y-1': 'The height 4 goes on top.', 'x-1': 'And the width 3 goes underneath.' } },
    { say: '4 divided by 3 is 1.333.', step: 5 },
    { say: 'The arc tangent of 1.333 is 53.13 degrees. The width is positive, so that is the answer.', step: 6 },
    { say: 'Now the trap: the pink arrow, with x equal to minus 3 and the same height 4. Put them into the arc tangent.', show: 12, step: 0,
      moves: { 'y-1': '4 goes on top.', 'x-1': 'And minus 3 goes underneath.' } },
    { say: '4 divided by minus 3 is minus 1.333.', step: 1 },
    { say: 'The calculator says minus 53.13 degrees: an arrow pointing down and to the right. But ours points up and to the left. The arc tangent only returns angles between minus 90 and 90 degrees.', step: 2 },
    { say: 'So whenever x is negative, add 180 degrees. That turns the arrow round: 126.87 degrees.', step: 3 },
    { say: 'Check: 5 times the cosine of 126.87 degrees is minus 3, and 5 times the sine is 4. That is our arrow.', step: 4 },
    { say: 'Your turn: an arrow to x equals minus 8, y equals 6. Length, calculator angle, then the correction.', show: 13 },
    { say: 'Right: 143.13 degrees. Now let an arrow as long as the peak voltage V m turn steadily, and its shadow is an AC voltage v. It is the peak voltage V m times the cosine of the angular frequency omega times the time t, plus the phase angle theta. The peak voltage V m is the top of the wave. Watch the phase angle theta grow: the wave slides to the left, earlier in time.', clear: true, show: 15 },
    { say: 'The mains is 230 volts r m s. The r m s voltage V r m s is the peak voltage V m divided by root 2, so the peak voltage V m is root 2 times 230.', show: 17, step: 0,
      moves: { 'Vr-1': '230 takes the place of the r m s voltage V r m s.' } },
    { say: 'That is 325 volts: the mains swings between plus and minus 325 volts.', step: 1 },
    { say: 'The angle turns 2 pi radians every cycle, and there are 50 cycles per second, so the angular frequency omega is 2 pi times 50.', step: 2,
      moves: { 'f-1': '50 hertz takes the place of the frequency f.' } },
    { say: '2 pi times 50 is 100 pi, about 314 radians per second.', step: 3 },
    { say: 'One cycle lasts the period T, 1 over the frequency f.', step: 4,
      moves: { 'f-2': '50 drops in under the 1.' } },
    { say: '1 over 50 is 0.02 seconds: 20 milliseconds per cycle. That is every number of our wall socket voltage v.', step: 5 },
    { say: 'Your turn: an aircraft supply of 115 volts r m s at 400 hertz.', show: 18 },
    { say: 'Right: the period T is only 2.5 milliseconds. Last idea: leading and lagging. Here a voltage v and a current i at the same frequency. As the current i falls behind in phase, its peaks come later: the current i lags the voltage v. The wave that peaks first leads.', clear: true, show: 20 },
    { say: 'Your turn: which one leads?', show: 22 },
    { say: 'Right: the voltage angle theta v minus the current angle theta i is minus 35 degrees, so the current i leads. To sum up: convert angles with pi over 180, find length and angle with Pythagoras and the arc tangent, add 180 degrees when x is negative, and the angular frequency omega is 2 pi times the frequency f.', clear: true,
      show: { type: 'board', title: 'The toolkit', tex: S`r = \sqrt{x^2 + y^2},\quad \theta = \arctan\frac{y}{x}\ (+180^\circ\text{ if }x < 0),\quad \omega = 2\pi f,\quad T = \frac{1}{f}`, html: S`degrees × π/180 = radians · peak = √2 × rms` } },
  ],
};

export const assignments = [
  {
    id: 't-a1-angles',
    title: 'Problem 1 — Angles and the right triangle',
    difficulty: 'core',
    examples: ['trig-ac'],
    statement: S`<p>Convert the angles, then find the length and angle of two arrows.</p>`,
    parts: [
      { label: '(a)', prompt: S`$135^\circ$ in radians.`, kind: 'numeric', answer: '135*pi/180', tol: 1e-3,
        hints: [S`Multiply degrees by $\frac{\pi}{180}$.`, S`$\frac{135\pi}{180}$: divide top and bottom by $45$.`, S`$\frac{3\pi}{4} = 3\cdot 3.1416/4$.`],
        walkthrough: [
          { do: S`$\theta_{rad} = \dfrac{135\,\pi}{180}$`, why: S`Multiply by $\frac{\pi}{180}$; the 135 lands on top.` },
          { do: S`$\theta_{rad} = \dfrac{3\pi}{4}$`, why: S`$135 \div 45 = 3$, $180 \div 45 = 4$.` },
          { do: S`$\theta_{rad} \approx 2.356$ rad`, why: S`$3\cdot 3.1416 = 9.4248$, divided by $4$.` },
        ] },
      { label: '(b)', prompt: S`$0.8$ rad in degrees.`, kind: 'numeric', answer: '0.8*180/pi', tol: 1e-3,
        hints: [S`Multiply radians by $\frac{180^\circ}{\pi}$.`, S`$\frac{0.8\cdot 180^\circ}{\pi} = \frac{144^\circ}{\pi}$.`, S`$144 \div 3.1416$.`],
        walkthrough: [
          { do: S`$\theta_{deg} = \dfrac{0.8\cdot 180^\circ}{\pi}$`, why: S`Multiply by $\frac{180^\circ}{\pi}$.` },
          { do: S`$\theta_{deg} = \dfrac{144^\circ}{\pi}$`, why: S`$0.8\cdot 180 = 144$.` },
          { do: S`$\theta_{deg} \approx 45.84^\circ$`, why: S`$144 \div 3.1416$. Sanity check: $0.8\cdot 57.3 \approx 45.8$.` },
        ] },
      { label: '(c)', prompt: S`An arrow ends at $x = 5$, $y = 12$. Its length $r$.`, kind: 'numeric', answer: '13', tol: 1e-4,
        hints: [S`Pythagoras.`, S`$r = \sqrt{x^2 + y^2}$.`, S`$\sqrt{25 + 144}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We put the legs into Pythagoras.</p>` },
          { type: 'derive', colors: TRI, steps: [
            { kind: 'sub', label: 'Put in x and y', from: S`r = \sqrt{\T{x-x}{x}^2 + \T{y-x}{y}^2}\qquad x = \T{x-1}{5},\ y = \T{y-1}{12}`, to: S`r = \sqrt{\T{x-1}{5}^2 + \T{y-1}{12}^2}`, arrows: { 'x-1': '', 'y-1': '' }, why: 'The arrow is the hypotenuse.' },
            { kind: 'calc', label: 'Square each leg', to: S`r = \sqrt{25 + 144}`, why: S`$5^2 = 25$, $12^2 = 144$.` },
            { kind: 'calc', label: S`$25 + 144 = 169$`, to: S`r = \sqrt{169}`, why: 'Add under the root.' },
            { kind: 'result', label: S`$\sqrt{169} = 13$`, to: S`r = 13`, why: S`$13\cdot 13 = 169$.` },
          ] },
        ] },
      { label: '(d)', prompt: S`The angle of the same arrow, in degrees.`, kind: 'numeric', answer: 'atan(12/5)*180/pi', tol: 1e-3,
        hints: [S`$\tan\theta = y/x$.`, S`$\theta = \arctan(12/5)$; $x > 0$, so no correction.`, S`$\arctan 2.4$.`],
        walkthrough: [
          { do: S`$\theta = \arctan\dfrac{12}{5}$`, why: 'Height over width, then the arc tangent.' },
          { do: S`$\theta = \arctan 2.4$`, why: S`$12 \div 5 = 2.4$.` },
          { do: S`$\theta = 67.38^\circ$`, why: S`$x > 0$, so the calculator angle is right. Check: $13\cos 67.38^\circ = 5$ ✓.` },
        ] },
      { label: '(e)', prompt: S`An arrow ends at $x = -6$, $y = -8$. Its angle in degrees (between $-180^\circ$ and $360^\circ$).`, kind: 'numeric', answer: 'atan(-8/-6)*180/pi+180', alsoAccept: ['atan2(-8,-6)*180/pi'], tol: 1e-3,
        hints: [S`Compute $\arctan(y/x)$ first, then look at the sign of $x$.`, S`$\arctan\frac{-8}{-6} = \arctan 1.333 = 53.13^\circ$, which points up-right. But $x < 0$.`, S`Add $180^\circ$: $53.13^\circ + 180^\circ$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We take the calculator's arc tangent, then apply the quadrant correction because $x < 0$.</p>` },
          { type: 'derive', colors: TRI, steps: [
            { kind: 'sub', label: 'Put in y and x', from: S`\theta = \arctan\frac{\T{y-x}{y}}{\T{x-x}{x}}\qquad x = \T{x-1}{-6},\ y = \T{y-1}{-8}`, to: S`\theta = \arctan\frac{\T{y-1}{-8}}{\T{x-1}{-6}}`, arrows: { 'y-1': '', 'x-1': '' }, why: 'Height over width.' },
            { kind: 'calc', label: 'A negative over a negative is positive', to: S`\theta = \arctan 1.333`, why: S`$-8 \div (-6) = 1.333$.` },
            { kind: 'calc', label: S`$\arctan$ on the calculator`, to: S`\arctan 1.333 = 53.13^\circ`, why: 'This arrow would point up-right; ours points down-left.' },
            { kind: 'calc', label: S`$x < 0$: add $180^\circ$`, to: S`\theta = 53.13^\circ + 180^\circ = 233.13^\circ`, why: S`The same direction as $-126.87^\circ$ (subtract $360^\circ$).` },
            { kind: 'check', label: S`Back to $x$, $y$ with $r = 10$`, from: S`x = r\cos\theta,\quad y = r\sin\theta`, to: S`10\cos 233.13^\circ = -6,\quad 10\sin 233.13^\circ = -8\ \checkmark`, why: S`$r = \sqrt{36 + 64} = 10$; both signs come back right.` },
          ] },
        ] },
    ],
  },
  {
    id: 't-a2-sinusoid',
    title: 'Problem 2 — Reading a sinusoid: the American mains',
    difficulty: 'core',
    examples: ['trig-ac'],
    statement: S`<p>The North American mains is $120$ V rms at $60$ Hz. A load on it draws $i(t) = 8\cos(\omega t - 30^\circ)$ A while $v(t) = V_m\cos(\omega t + 20^\circ)$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`Peak voltage $V_m$, in V.`, kind: 'numeric', answer: '120*sqrt(2)', tol: 1e-3,
        hints: [S`120 V is the rms value.`, S`$V_m = \sqrt 2\,V_{rms}$.`, S`$1.4142\cdot 120$.`],
        walkthrough: [
          { do: S`$V_{rms} = \dfrac{V_m}{\sqrt 2}$`, why: 'rms value of a sinusoid.' },
          { do: S`$V_m = \sqrt 2\,V_{rms}$`, why: S`Multiply both sides by $\sqrt 2$, read right to left.` },
          { do: S`$V_m = 1.4142\cdot 120 = 169.7$ V`, why: 'Substitute the rms value.' },
        ] },
      { label: '(b)', prompt: S`Angular frequency $\omega$, in rad/s.`, kind: 'numeric', answer: '2*pi*60', tol: 1e-3,
        hints: [S`$2\pi$ radians per cycle.`, S`$\omega = 2\pi f$.`, S`$2\pi\cdot 60 = 120\pi$.`],
        walkthrough: [
          { do: S`$\omega = 2\pi f$`, why: S`$2\pi$ rad per cycle, $f$ cycles per second.` },
          { do: S`$\omega = 2\pi\cdot 60 = 120\pi$`, why: S`Substitute $f = 60$ Hz.` },
          { do: S`$\omega = 376.99 \approx 377$ rad/s`, why: S`$120\cdot 3.1416$.` },
        ] },
      { label: '(c)', prompt: S`Period $T$, in ms.`, kind: 'numeric', answer: '1000/60', tol: 1e-3,
        hints: [S`$T = 1/f$.`, S`$1/60$ s.`, S`Multiply by $1000$ for milliseconds.`],
        walkthrough: [
          { do: S`$T = \dfrac{1}{f} = \dfrac{1}{60}$ s`, why: 'One cycle lasts one over the frequency.' },
          { do: S`$T = 0.016\,67$ s $= 16.67$ ms`, why: S`$1 \div 60 = 0.016\,67$; $\times 1000$ for ms.` },
          { do: S`$\omega T = 377\cdot 0.016\,67 = 6.283 = 2\pi\ \checkmark$`, why: 'One full turn per period.' },
        ] },
      { label: '(d)', prompt: S`Phase difference $\theta_v - \theta_i$, in degrees.`, kind: 'numeric', answer: '50', tol: 1e-4,
        hints: [S`Read the phase angles: $\theta_v = 20^\circ$, $\theta_i = -30^\circ$.`, S`$20^\circ - (-30^\circ)$.`, S`Minus a minus is a plus.`],
        walkthrough: [
          { do: S`$\theta_v - \theta_i = 20^\circ - (-30^\circ)$`, why: 'Voltage angle minus current angle; keep the bracket.' },
          { do: S`$= 20^\circ + 30^\circ$`, why: S`$-(-30^\circ) = +30^\circ$.` },
          { do: S`$= 50^\circ$`, why: 'Positive.' },
        ] },
      { label: '(e)', prompt: 'So the current …', kind: 'choice', choices: ['lags the voltage by 50°', 'leads the voltage by 50°', 'lags the voltage by 10°', 'is in phase with the voltage'], answer: 0,
        hints: [S`Look at the sign of $\theta_v - \theta_i$.`, 'Positive: the voltage peaks first.'],
        solution: S`$\theta_v - \theta_i = 50^\circ > 0$: the voltage is ahead, so the current lags by $50^\circ$ (an inductive load).` },
    ],
  },
];
