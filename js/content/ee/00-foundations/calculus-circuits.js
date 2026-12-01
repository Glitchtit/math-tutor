// Chapter 0 lesson: Derivatives and integrals in circuits. Exports the lesson and its assignment(s).
const S = String.raw;

const SIN = { L: 1, I: 2, w: 3, s: 4, i: 5 };
const INT = { q: 1, i: 2, F: 3, C: 4 };
const STEP = { RC: 1, V: 2, d: 3, v: 4, t: 5, R: 6, C: 7 };

export const lesson = {
  id: 'calculus-circuits',
  title: 'Derivatives and integrals in circuits',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Inductors and capacitors are described by <b>rates of change</b>: how fast a current or a voltage changes. The derivative measures exactly that: it is the <b>slope</b> of the graph. The integral goes the other way and adds up (accumulates) a quantity over time, like the charge a current pushes into a capacitor. With these two tools you can read every transient in the course.</p>` },
    // 1
    { type: 'widget', name: 'plot', config: {
      title: 'The derivative is the slope of the tangent',
      functions: [
        { expr: '10*(1-exp(-x))', label: '$v(t)$ (V)' },
        { expr: '10*exp(-a).*(x-a) + 10*(1-exp(-a))', label: 'tangent at $t = a$', dash: true },
      ],
      params: { a: { min: 0, max: 4, value: 0.5, step: 0.05, label: '$a$ (s)' } },
      points: [{ x: 'a', y: '10*(1-exp(-a))' }],
      xlim: [0, 5], ylim: [0, 12], xlabel: 't (s)', ylabel: 'v (V)',
      readout: S`Slope at $t = {{a}}$ s: $\frac{dv}{dt} = {{10*exp(-a)}}$ V/s.`,
    } },
    // 2
    { type: 'callout', kind: 'def', title: 'Derivative = rate of change', html: S`<p>$\frac{\mathrm d i}{\mathrm d t}$ is the slope of the current graph: how many amperes per second the current changes. Two circuit laws use it:</p>$$v = L\,\frac{\mathrm d i}{\mathrm d t}\ \text{(inductor)},\qquad i = C\,\frac{\mathrm d v}{\mathrm d t}\ \text{(capacitor)}.$$<p>Example: a current rising steadily by $3$ A every second through $L = 0.5$ H gives $v = 0.5\cdot 3 = 1.5$ V.</p>` },
    // 3
    { type: 'table', head: ['Function of $t$', 'Derivative', 'Why'], rows: [
      [S`$c$ (a constant)`, '$0$', 'a flat line has slope 0'],
      [S`$t^n$`, S`$n\,t^{n-1}$`, S`power rule: e.g. $\frac{d}{dt}t^2 = 2t$, $\frac{d}{dt}t = 1$`],
      [S`$k\,f(t)$`, S`$k\,\frac{df}{dt}$`, 'a constant factor stays in front'],
      [S`$\sin(\omega t + \theta)$`, S`$\omega\cos(\omega t + \theta)$`, S`chain rule: the inside $\omega t + \theta$ has derivative $\omega$`],
      [S`$\cos(\omega t + \theta)$`, S`$-\omega\sin(\omega t + \theta)$`, 'chain rule; note the minus sign'],
      [S`$e^{at}$`, S`$a\,e^{at}$`, S`chain rule: the inside $at$ has derivative $a$`],
    ] },
    // 4
    { type: 'refresher', title: 'Refresher: the chain rule', html: S`<p>For a function of a function, differentiate the outside and keep the inside, then multiply by the derivative of the inside: $$\frac{\mathrm d}{\mathrm d t}\sin(u) = \cos(u)\cdot\frac{\mathrm d u}{\mathrm d t}.$$ With $u = \omega t + \theta$: $\frac{\mathrm d u}{\mathrm d t} = \omega$ (the derivative of $\omega t$ is $\omega$, and $\theta$ is a constant, so its derivative is $0$).</p>` },
    // 5
    { type: 'derive', symbolic: true, title: S`Inductor voltage for a sinusoidal current $i = I_m\sin(\omega t + \theta)$`, colors: SIN, steps: [
      { kind: 'sub', label: S`Put the current into $v = L\,\frac{di}{dt}$`,
        from: S`v = \T{L-1}{L}\,\dfrac{\mathrm d\T{i-1}{i}}{\mathrm d t}\qquad i = \T{i-2}{I_m\sin(\omega t + \theta)}`,
        to: S`v = \T{L-1}{L}\,\dfrac{\mathrm d}{\mathrm d t}\Big[\T{i-2}{I_m\sin(\omega t + \theta)}\Big]`, arrows: { 'i-2': 'insert i' },
        why: S`The inductor law needs the derivative of the current, so we write the current inside the derivative.` },
      { kind: 'factor', label: S`Constant factor out: $\frac{d}{dt}[k\,f] = k\,\frac{df}{dt}$`,
        from: S`v = \T{L-1}{L}\,\dfrac{\mathrm d}{\mathrm d t}\Big[\T{I-1}{I_m}\,\sin(\omega t + \theta)\Big]`,
        to: S`v = \T{L-1}{L}\,\T{I-1}{I_m}\,\dfrac{\mathrm d}{\mathrm d t}\Big[\sin(\omega t + \theta)\Big]`, arrows: { 'I-1': 'constant out' },
        why: S`The peak current $I_m$ does not change with time. A constant factor stays in front while we differentiate the rest.` },
      { kind: 'calculus', label: S`Chain rule: $\frac{d}{dt}\sin u = \cos u\cdot\frac{du}{dt}$`,
        from: S`v = L\,I_m\,\T{s-1}{\dfrac{\mathrm d}{\mathrm d t}\Big[\sin(\omega t + \theta)\Big]}`,
        to: S`v = L\,I_m\,\T{s-1}{\cos(\omega t + \theta)\cdot\dfrac{\mathrm d}{\mathrm d t}(\omega t + \theta)}`,
        why: S`The outside function is sine; its derivative is cosine with the same inside $u = \omega t + \theta$. Then we multiply by the derivative of the inside, which we still have to work out.` },
      { kind: 'calculus', label: S`$\frac{d}{dt}(\omega t + \theta) = \omega$`,
        from: S`v = L\,I_m\cos(\omega t + \theta)\cdot\T{w-1}{\dfrac{\mathrm d}{\mathrm d t}(\omega t + \theta)}`,
        to: S`v = L\,I_m\cos(\omega t + \theta)\cdot\T{w-1}{\omega}`,
        why: S`$\omega t$ is the constant $\omega$ times $t$, and $\frac{d}{dt}t = 1$, so its derivative is $\omega$. $\theta$ is a constant, so its derivative is $0$. Together: $\omega + 0 = \omega$.` },
      { kind: 'result', label: S`Put the constants in front`,
        from: S`v = L\,I_m\cos(\omega t + \theta)\cdot\T{w-1}{\omega}`,
        to: S`v = \T{w-1}{\omega}\,L\,I_m\cos(\omega t + \theta)`, arrows: { 'w-1': 'to the front' },
        why: S`The order of a product does not matter. The peak voltage is $\omega L I_m$ (you will meet $\omega L$ again as the reactance $X_L$), and the cosine is the sine shifted a quarter period earlier: the voltage leads the current by $90^\circ$.` },
    ] },
    // 6
    { type: 'derive', title: S`With numbers: $L = 0.2$ H, $i = 5\sin(100\,t)$ A`, given: S`\T{L-0}{L} = 0.2\text{ H},\quad \T{I-0}{I_m} = 5\text{ A},\quad \T{w-0}{\omega} = 100\text{ rad/s},\quad \theta = 0`, colors: SIN, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`v = \T{w-x}{\omega}\,\T{L-x}{L}\,\T{I-x}{I_m}\cos(\omega t)\qquad \omega = \T{w-1}{100},\ L = \T{L-1}{0.2},\ I_m = \T{I-1}{5}`,
        to: S`v = \T{w-1}{100}\cdot\T{L-1}{0.2}\cdot\T{I-1}{5}\,\cos(100\,t)`, arrows: { 'w-1': 'ω', 'L-1': 'L', 'I-1': 'I_m' },
        why: S`With $\theta = 0$ the cosine is $\cos(\omega t) = \cos(100\,t)$. Each number keeps the colour of its symbol.` },
      { kind: 'calc', label: S`$100\cdot 0.2\cdot 5$`, to: S`v = 100\,\cos(100\,t)\text{ V}`,
        why: S`$100\cdot 0.2 = 20$, and $20\cdot 5 = 100$. Henry times ampere per second is volt, so the peak voltage is $100$ V.` },
      { kind: 'check', label: S`At $t = 0$: $L$ times the slope of $i$`,
        from: S`\dfrac{\mathrm d i}{\mathrm d t}\Big|_{t=0} = 5\cdot 100\cos 0 = 500\text{ A/s}`,
        to: S`L\cdot 500 = 0.2\cdot 500 = 100\text{ V} = 100\cos 0\ \checkmark`,
        why: S`At $t = 0$ the current $5\sin(100t)$ crosses zero at its steepest: slope $500$ A/s. $L$ times that slope is $100$ V, the same as the formula at $t = 0$ ($\cos 0 = 1$).` },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: the capacitor current', problem: S`A capacitor $C = 20\ \mu$F has the voltage $v = 50\sin(1000\,t)$ V. Find the current $i = C\,\frac{dv}{dt}$.`, steps: [
      { prompt: 'Write the capacitor law with the voltage put in:', show: S`$i = C\,\dfrac{\mathrm d}{\mathrm d t}\big[50\sin(1000\,t)\big]$`, why: S`The capacitor law $i = C\,\frac{dv}{dt}$ is the mirror of $v = L\,\frac{di}{dt}$.` },
      { prompt: S`Chain rule: $\frac{d}{dt}\sin(1000\,t) = \;?\cdot\cos(1000\,t)$. The factor:`, ask: { kind: 'numeric', answer: '1000', label: 'factor =' }, hint: S`The inside is $u = 1000\,t$; its derivative is $\frac{du}{dt} = 1000$.`, reveal: S`$\frac{d}{dt}\sin(1000\,t) = 1000\cos(1000\,t)$.` },
      { prompt: S`Keep the constant $50$ in front: $\frac{dv}{dt} = \;?\cdot\cos(1000\,t)$ V/s.`, ask: { kind: 'numeric', answer: '50000', label: 'dv/dt peak (V/s) =' }, hint: S`$50\cdot 1000$.`, reveal: S`$\frac{dv}{dt} = 50\,000\cos(1000\,t)$ V/s.` },
      { prompt: S`Multiply by $C = 20\cdot 10^{-6}$ F. The peak current in A:`, ask: { kind: 'numeric', answer: '1', label: 'peak i (A) =' }, hint: S`$20\cdot 10^{-6}\cdot 50\,000$.`, reveal: S`$i = 20\cdot 10^{-6}\cdot 50\,000\cos(1000\,t) = 1\cdot\cos(1000\,t)$ A.` },
    ], finale: S`Same recipe as the inductor: constant out, chain rule, multiply. The peak is $\omega C V_m = 1000\cdot 20\cdot 10^{-6}\cdot 50 = 1$ A.` },
    // 8
    { type: 'callout', kind: 'key', title: 'The integral = accumulated area', html: S`<p>Charge is current added up over time, the area under $i(t)$: $q = \int_{t_1}^{t_2} i\,\mathrm d t$. A capacitor that starts empty then has $v = \frac{q}{C}$. An inductor accumulates voltage into current: $i(t) = i(0) + \frac{1}{L}\int_0^t v\,\mathrm d t$.</p><p>A definite integral is the antiderivative at the upper limit minus at the lower limit. A constant current is a rectangle ($q = I\cdot t$); a ramp $k\,t$ is a triangle ($\int_0^T k\,t\,\mathrm d t = \frac{k\,T^2}{2}$).</p>` },
    // 9
    { type: 'widget', name: 'plot', config: {
      title: 'Charge = area under the current',
      functions: [{ expr: 'I0 + k*x', label: '$i(t)$ (mA)' }],
      params: { I0: { min: 0, max: 5, value: 3, step: 0.5, label: 'start current (mA)' }, k: { min: 0, max: 10, value: 0, step: 0.5, label: 'slope (mA/s)' }, T: { min: 0, max: 5, value: 4, step: 0.1, label: '$T$ (s)' } },
      shade: { expr: 'I0 + k*x', from: 0, to: 'T' },
      xlim: [0, 5], ylim: [0, 16], xlabel: 't (s)', ylabel: 'i (mA)',
      readout: S`Charge from $0$ to $T$: $q = {{I0*T + k*T^2/2}}$ mC.`,
    } },
    // 10
    { type: 'derive', title: S`Charge from a ramp current: $i = 6t$ mA for $2$ s into $C = 2$ mF`, colors: INT, steps: [
      { kind: 'sub', label: 'Charge = integral of the current',
        from: S`q = \int_0^2 \T{i-1}{i(t)}\,\mathrm d t\qquad i(t) = \T{i-2}{6t}`,
        to: S`q = \int_0^2 \T{i-2}{6t}\,\mathrm d t`, arrows: { 'i-2': 'i = 6t' },
        why: S`Charge is the area under the current from $t = 0$ to $t = 2$ s. With the current in mA and the time in s, the charge comes out in mC.` },
      { kind: 'calculus', label: S`Antiderivative: $\int t\,dt = \frac{t^2}{2}$`,
        from: S`q = \T{F-1}{\int_0^2 6t\,\mathrm d t}`,
        to: S`q = \T{F-1}{\Big[6\cdot\dfrac{t^2}{2}\Big]_0^2}`,
        why: S`Power rule backwards: raise the power of $t$ by one ($t^1 \to t^2$) and divide by the new power ($2$). The constant $6$ stays in front.` },
      { kind: 'calc', label: S`$6 \div 2 = 3$`, to: S`q = \Big[3t^2\Big]_0^2`, why: S`$6\cdot\frac{t^2}{2} = \frac{6}{2}\,t^2 = 3t^2$.` },
      { kind: 'calc', label: 'Upper limit minus lower limit', to: S`q = 3\cdot 2^2 - 3\cdot 0^2`, why: S`A definite integral is the antiderivative at the upper limit ($t = 2$) minus the antiderivative at the lower limit ($t = 0$).` },
      { kind: 'calc', label: S`$3\cdot 4 - 0$`, to: S`q = 12 - 0 = 12\text{ mC}`, why: S`$2^2 = 4$ and $3\cdot 4 = 12$; $0^2 = 0$, so the lower limit gives $0$.` },
      { kind: 'sub', label: S`Capacitor voltage $v = \frac{q}{C}$`,
        from: S`v = \dfrac{\T{q-1}{q}}{\T{C-1}{C}}\qquad q = \T{q-2}{12\text{ mC}},\ C = \T{C-2}{2\text{ mF}}`,
        to: S`v = \dfrac{\T{q-2}{12\text{ mC}}}{\T{C-2}{2\text{ mF}}}`, arrows: { 'q-2': 'q', 'C-2': 'C' },
        why: S`The capacitor started empty, so all the charge that flowed in is on it now, and $q = C\,v$ gives $v = \frac{q}{C}$.` },
      { kind: 'calc', label: S`$12 \div 2$`, to: S`v = 6\text{ V}`, why: S`The "milli" cancels between top and bottom, and coulomb per farad is volt.` },
      { kind: 'check', label: 'Area of the triangle', from: S`q = \tfrac12\cdot\text{base}\cdot\text{height}`, to: S`q = \tfrac12\cdot 2\text{ s}\cdot 12\text{ mA} = 12\text{ mC}\ \checkmark`,
        why: S`The graph of $6t$ is a straight line from $0$ to $i(2) = 12$ mA, so the area under it is a triangle with base $2$ s and height $12$ mA.` },
    ] },
    // 11
    { type: 'guided', title: 'Your turn: current from an inductor voltage', problem: S`An inductor $L = 2.5$ H starts with $i(0) = 0$. Its voltage is the ramp $v = 5t$ V. Find the current at $t = 2$ s, $i(2) = \frac{1}{L}\int_0^2 v\,\mathrm d t$.`, steps: [
      { prompt: 'Write the integral with the voltage put in:', show: S`$i(2) = \dfrac{1}{2.5}\displaystyle\int_0^2 5t\,\mathrm d t$`, why: 'The inductor adds up its voltage over time into current; dividing by L turns volt-seconds into amperes.' },
      { prompt: S`The antiderivative of $5t$ is $c\,t^2$. What is $c$?`, ask: { kind: 'numeric', answer: '2.5', label: 'c =' }, hint: S`Power rule backwards: $5\cdot\frac{t^2}{2}$.`, reveal: S`$\int 5t\,\mathrm d t = 5\cdot\frac{t^2}{2} = 2.5\,t^2$.` },
      { prompt: S`The area $\big[2.5\,t^2\big]_0^2$ in V·s:`, ask: { kind: 'numeric', answer: '10', label: 'area (V·s) =' }, hint: S`Upper minus lower: $2.5\cdot 2^2 - 2.5\cdot 0^2$.`, reveal: S`$2.5\cdot 4 - 0 = 10$ V·s.` },
      { prompt: S`Divide by $L = 2.5$ H. $i(2)$ in A:`, ask: { kind: 'numeric', answer: '4', label: 'i(2) (A) =' }, hint: S`$10 \div 2.5$.`, reveal: S`$i(2) = \frac{10}{2.5} = 4$ A.` },
      { prompt: S`Check with the triangle: $\frac12\cdot 2\text{ s}\cdot v(2)$ in V·s:`, ask: { kind: 'numeric', answer: '10', label: 'triangle (V·s) =' }, hint: S`$v(2) = 5\cdot 2 = 10$ V.`, reveal: S`$\frac12\cdot 2\cdot 10 = 10$ V·s, the same area. ✓` },
    ], finale: S`Same recipe: antiderivative, upper minus lower, then divide (by $C$ for a capacitor voltage, by $L$ for an inductor current).` },
    // 12
    { type: 'callout', kind: 'key', title: 'First-order step response and the time constant', html: S`<p>A capacitor discharging through a resistor obeys $RC\,\frac{\mathrm d v}{\mathrm d t} + v = 0$, and its voltage is $$v(t) = V_0\,e^{-t/\tau},\qquad \tau = RC\ \ (\text{or } \tau = L/R \text{ in an RL circuit}).$$ After one time constant $e^{-1} \approx 0.37$: the voltage has gone $63\,\%$ of the way to its final value. After $5\tau$, $e^{-5} \approx 0.007$: less than $1\,\%$ is left, and engineers call the transient finished. Charging, $v = E\,(1 - e^{-t/\tau})$, is the mirror image.</p>` },
    // 13
    { type: 'widget', name: 'plot', config: {
      title: 'Discharge and charge with time constant τ',
      functions: [
        { expr: 'V0*exp(-x./tau)', label: S`discharge $V_0 e^{-t/\tau}$` },
        { expr: 'V0*(1-exp(-x./tau))', label: S`charge $V_0(1 - e^{-t/\tau})$`, dash: true },
      ],
      params: { V0: { min: 1, max: 12, value: 10, step: 0.5, label: '$V_0$ (V)' }, tau: { min: 0.2, max: 3, value: 1, step: 0.1, label: S`$\tau$ (s)` } },
      points: [{ x: 'tau', y: 'V0*exp(-1)' }, { x: 'tau', y: 'V0*(1-exp(-1))' }, { x: '5*tau', y: 'V0*exp(-5)' }],
      xlim: [0, 10], ylim: [0, 12], xlabel: 't (s)', ylabel: 'v (V)',
      readout: S`At $t = \tau = {{tau}}$ s: discharge at {{V0*exp(-1)}} V (37 % left), charge at {{V0*(1-exp(-1))}} V (63 % up). At $5\tau = {{5*tau}}$ s only {{V0*exp(-5)}} V is left.`,
    } },
    // 14
    { type: 'derive', symbolic: true, title: S`Check by substitution: does $v = V_0\,e^{-t/RC}$ solve $RC\,\frac{dv}{dt} + v = 0$?`, colors: STEP, steps: [
      { kind: 'calculus', label: S`Differentiate: $\frac{d}{dt}e^{at} = a\,e^{at}$ with $a = -\frac{1}{RC}$`,
        from: S`v = V_0\,e^{-t/RC}`,
        to: S`\dfrac{\mathrm d v}{\mathrm d t} = V_0\cdot\Big(-\dfrac{1}{RC}\Big)\,e^{-t/RC}`,
        why: S`$-\frac{t}{RC}$ is $a\,t$ with the constant $a = -\frac{1}{RC}$. The rule for $e^{at}$ brings $a$ down in front; the constant $V_0$ stays in front.` },
      { kind: 'calc', label: S`$V_0\cdot\big(-\frac{1}{RC}\big) = -\frac{V_0}{RC}$`,
        to: S`\dfrac{\mathrm d v}{\mathrm d t} = -\dfrac{V_0}{RC}\,e^{-t/RC}`,
        why: S`Multiplying $V_0$ by $-\frac{1}{RC}$ puts $V_0$ on top of the fraction and keeps the minus sign.` },
      { kind: 'sub', label: S`Put $\frac{dv}{dt}$ and $v$ into the left side`,
        from: S`RC\,\T{d-1}{\dfrac{\mathrm d v}{\mathrm d t}} + \T{v-1}{v}\qquad \dfrac{\mathrm d v}{\mathrm d t} = \T{d-2}{-\dfrac{V_0}{RC}\,e^{-t/RC}},\ \ v = \T{v-2}{V_0\,e^{-t/RC}}`,
        to: S`RC\cdot\Big(\T{d-2}{-\dfrac{V_0}{RC}\,e^{-t/RC}}\Big) + \T{v-2}{V_0\,e^{-t/RC}}`, arrows: { 'd-2': 'dv/dt', 'v-2': 'v' },
        why: S`To check a solution, put it into the differential equation and see whether the left side really equals the right side, $0$.` },
      { kind: 'cancel', label: S`$\frac{RC}{RC} = 1$`,
        from: S`\T{RC-1}{RC}\cdot\Big(-\dfrac{V_0}{\T{RC-2}{RC}}\,e^{-t/RC}\Big) + V_0\,e^{-t/RC}`,
        to: S`-V_0\,e^{-t/RC} + V_0\,e^{-t/RC}`,
        why: S`$RC$ times something divided by $RC$ leaves the something: the two $RC$ cancel.` },
      { kind: 'check', label: 'Equal terms with opposite signs', to: S`-V_0\,e^{-t/RC} + V_0\,e^{-t/RC} = 0\ \checkmark`,
        why: S`A number minus itself is $0$, for every $t$. The left side equals the right side, so $v = V_0\,e^{-t/RC}$ solves the equation.` },
    ] },
    // 15
    { type: 'derive', title: S`With numbers: $R = 10\,\mathrm{k\Omega}$, $C = 100\ \mu$F, $V_0 = 12$ V`, given: S`\T{R-0}{R} = 10\,\mathrm{k\Omega},\quad \T{C-0}{C} = 100\ \mu\text{F},\quad \T{V-0}{V_0} = 12\text{ V}`, colors: STEP, steps: [
      { kind: 'sub', label: 'Values into the time constant',
        from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{10\,000},\ C = \T{C-1}{0.0001}`,
        to: S`\tau = \T{R-1}{10\,000}\cdot\T{C-1}{0.0001}`, arrows: { 'R-1': 'R in Ω', 'C-1': 'C in F' },
        why: S`Base units: $10\,\mathrm{k\Omega} = 10\,000\ \Omega$ and $100\ \mu\text{F} = 0.0001$ F.` },
      { kind: 'calc', label: S`$10\,000\cdot 0.0001$`, to: S`\tau = 1\text{ s}`, why: S`Ohm times farad is second. So $v(t) = 12\,e^{-t/1}$ V.` },
      { kind: 'sub', label: S`Start value: put $t = 0$`, from: S`v(t) = 12\,e^{-\T{t-1}{t}/1}`, to: S`v(0) = 12\,e^{-\T{t-1}{0}/1} = 12\,e^{0}`, why: S`At the start $t = 0$, and $-0/1 = 0$.` },
      { kind: 'calc', label: S`$e^0 = 1$`, to: S`v(0) = 12\cdot 1 = 12\text{ V}`, why: S`Any number to the power $0$ is $1$. The formula starts at $V_0$, as it must.` },
      { kind: 'sub', label: S`One time constant: put $t = 1$ s`, from: S`v(t) = 12\,e^{-\T{t-1}{t}/1}`, to: S`v(1) = 12\,e^{-\T{t-1}{1}/1} = 12\,e^{-1}`, why: S`$t = \tau$ is the moment the time constant describes.` },
      { kind: 'calc', label: S`$e^{-1} \approx 0.3679$`, to: S`v(1) \approx 12\cdot 0.3679 \approx 4.41\text{ V}`, why: S`$37\,\%$ of $12$ V is left: the voltage has fallen $63\,\%$ of the way to $0$.` },
      { kind: 'check', label: S`Into $RC\,\frac{dv}{dt} + v$ at $t = 1$ s`, from: S`\dfrac{\mathrm d v}{\mathrm d t}\Big|_{t=1} = -\dfrac{12}{1}\,e^{-1} \approx -4.41\text{ V/s}`, to: S`RC\,\dfrac{\mathrm d v}{\mathrm d t} + v \approx 1\cdot(-4.41) + 4.41 = 0\ \checkmark`,
        why: S`With $RC = 1$ s the two terms are equal and opposite, so the left side is $0$, as the equation demands.` },
    ] },
    // 16
    { type: 'guided', title: 'Your turn: an RC discharge', problem: S`A capacitor $C = 50\ \mu$F charged to $V_0 = 10$ V discharges through $R = 2\,\mathrm{k\Omega}$: $v(t) = V_0\,e^{-t/\tau}$.`, steps: [
      { prompt: S`The time constant $\tau = RC$ in ms:`, ask: { kind: 'numeric', answer: '100', label: 'τ (ms) =' }, hint: S`$2000\cdot 50\cdot 10^{-6}$ s, then $\times 1000$ for ms.`, reveal: S`$\tau = 2000\cdot 0.00005 = 0.1$ s $= 100$ ms.` },
      { prompt: 'So the voltage is:', show: S`$v(t) = 10\,e^{-t/0.1}$ V` },
      { prompt: S`The start value $v(0)$ in V:`, ask: { kind: 'numeric', answer: '10', label: 'v(0) (V) =' }, hint: S`At $t = 0$ the exponent is $0$, and $e^0 = 1$.`, reveal: S`$v(0) = 10\,e^{0} = 10\cdot 1 = 10$ V.` },
      { prompt: S`$v$ after one time constant, $t = 0.1$ s, in V:`, ask: { kind: 'numeric', answer: '10*exp(-1)', tol: 0.01, label: 'v(τ) (V) =' }, hint: S`$v(0.1) = 10\,e^{-1}$ and $e^{-1} \approx 0.368$.`, reveal: S`$v(0.1) = 10\,e^{-1} \approx 3.68$ V: $63\,\%$ of the way down.` },
      { prompt: S`After how many seconds is the transient finished ($5\tau$)?`, ask: { kind: 'numeric', answer: '0.5', label: '5τ (s) =' }, hint: S`$5\cdot 0.1$ s.`, reveal: S`$5\tau = 0.5$ s; then $v = 10\,e^{-5} \approx 0.07$ V.` },
      { prompt: S`Check: $\frac{dv}{dt} = -\frac{V_0}{\tau}\,e^{-t/\tau}$. Its value at $t = 0$ in V/s:`, ask: { kind: 'numeric', answer: '-100', label: 'dv/dt at 0 (V/s) =' }, hint: S`$-\frac{10}{0.1}\cdot e^{0}$.`, reveal: S`$-100$ V/s, and $RC\,\frac{dv}{dt} + v = 0.1\cdot(-100) + 10 = 0$ ✓.` },
    ], finale: S`Same recipe as the worked example: $\tau = RC$, put in the times, and check by putting the derivative back into the equation.` },
    // 17
    { type: 'callout', kind: 'note', title: 'Later: Laplace turns d/dt into s', html: S`<p>In Module 11 the Laplace transform replaces $\frac{\mathrm d}{\mathrm d t}$ by multiplication with $s$. Then $RC\,\frac{\mathrm d v}{\mathrm d t} + v = 0$ becomes plain algebra in $s$, an inductor becomes the impedance $sL$ and a capacitor $\frac{1}{sC}$. The time constant and the exponential you met here come straight back out.</p>` },
  ],
  lecture: [
    { say: 'Inductors and capacitors care about how fast things change. By the end of this lesson you can work out an inductor voltage v, the charge q on a capacitor, and a whole discharge curve.',
      show: { type: 'board', title: 'Today', tex: S`v = L\,\frac{\mathrm d i}{\mathrm d t},\qquad q = \int i\,\mathrm d t,\qquad v = V_0\,e^{-t/\tau}` } },
    { say: 'Here is a capacitor voltage v climbing towards 10 volts, with a tangent line touching it. The slope of that tangent is the derivative of the voltage v with respect to time t: how many volts per second it changes right now. Early on it is steep, about 6 volts per second.', clear: true, show: 1 },
    { say: 'Slide the touching point later. The curve flattens, and the slope drops to about half a volt per second.', set: { a: 3 } },
    { say: 'Two circuit laws use this slope. An inductor\'s voltage v is equal to its inductance L, times the derivative of its current i with respect to time t. A capacitor\'s current i is equal to its capacitance C, times the derivative of its voltage v with respect to time t. A current i rising 3 amperes every second through an inductance L of 0.5 henry gives 1.5 volts.', clear: true,
      show: { type: 'board', title: 'Rate of change in circuits', tex: S`v = L\,\frac{\mathrm d i}{\mathrm d t}\qquad i = C\,\frac{\mathrm d v}{\mathrm d t}`, html: S`$\frac{di}{dt} = 3$ A/s, $L = 0.5$ H: $v = 0.5\cdot 3 = 1.5$ V` } },
    { say: 'This short table holds every derivative the course needs: constants, powers of t, sine and cosine, and e to the a t. The chain rule is what puts the angular frequency omega and the a in front.', clear: true, show: 3 },
    { say: 'Let us find the inductor voltage v for a sinusoidal current i: the peak current I m, times the sine of omega t plus theta. Omega is the angular frequency, and theta the phase angle. Put the current i into the inductor law.', clear: true, show: 5, step: 0, moves: { 'i-2': 'The current i slides inside the derivative: the peak current I m, times the sine of omega t plus theta.' } },
    { say: 'The peak current I m does not change with time t, so it is a constant factor and comes out in front of the derivative.', step: 1, moves: { 'I-1': 'The peak current I m moves out in front, next to the inductance L.' } },
    { say: 'Now the chain rule. The derivative of sine is cosine with the same inside, times the derivative of that inside.', step: 2 },
    { say: 'The derivative of omega t plus theta: omega t gives the angular frequency omega, and the phase angle theta is a constant, so it gives 0. What is left is the angular frequency omega.', step: 3 },
    { say: 'The order of a product does not matter, so put the angular frequency omega in front. The voltage v is the angular frequency omega, times the inductance L, times the peak current I m, times the cosine.', step: 4, moves: { 'w-1': 'The angular frequency omega moves to the front: omega, times the inductance L, times the peak current I m.' } },
    { say: 'Now with numbers: the inductance L is 0.2 henry, the peak current I m is 5 amperes, the angular frequency omega is 100 radians per second, and the phase angle theta is 0.', show: 6, step: 0, moves: { 'w-1': '100 takes the place of the angular frequency omega.', 'L-1': '0.2 takes the place of the inductance L.', 'I-1': 'And 5 takes the place of the peak current I m.' } },
    { say: '100 times 0.2 is 20, and 20 times 5 is 100. So the inductor voltage v is 100 volts times the cosine of 100 t.', step: 1 },
    { say: 'Check it at time t equals 0. The current i crosses zero at its steepest there, rising 500 amperes per second. 0.2 times 500 is 100 volts: the same answer.', step: 2 },
    { say: 'Your turn: the capacitor version, same recipe with new numbers. One step at a time.', clear: true, show: 7 },
    { say: 'Right: 1 ampere peak. Now the other direction. Charge q is current i added up over time t, the area under the current graph. Here 3 milliamps flow for 4 seconds: a rectangle, 3 times 4, which is 12 millicoulombs.', clear: true, show: 9 },
    { say: 'Now let the current i rise as a ramp instead, 6 milliamps per second for 2 seconds. The area becomes a triangle, and it is again 12 millicoulombs.', set: { I0: 0, k: 6, T: 2 } },
    { say: 'Let us do that ramp properly with an integral. The charge q is the integral of the current i from 0 to 2 seconds, with the current i equal to 6 t.', show: 10, step: 0, moves: { 'i-2': '6 t slides into the integral in place of the current i.' } },
    { say: 'The antiderivative: raise the power of t by one, to t squared, and divide by the new power, 2. The 6 stays in front.', step: 1 },
    { say: '6 over 2 is 3, so we have 3 t squared. Then take the value at the upper limit, 2, minus the value at the lower limit, 0.', step: 3 },
    { say: '2 squared is 4, and 3 times 4 is 12. The lower limit gives 0. So the charge q is 12 millicoulombs.', step: 4 },
    { say: 'The capacitor started empty, so its voltage v is the charge q divided by the capacitance C: 12 millicoulombs divided by 2 millifarads, which is 6 volts.', step: 6, moves: { 'q-2': '12 millicoulombs goes on top in place of the charge q.', 'C-2': 'And 2 millifarads goes underneath in place of the capacitance C.' } },
    { say: 'Check with geometry: half the base, 2 seconds, times the height, 12 milliamps, is 12 millicoulombs. It matches.', step: 7 },
    { say: 'Your turn: an inductor turns its voltage v into current i the same way. Integrate, then divide by the inductance L.', clear: true, show: 11 },
    { say: 'Right: 10 volt seconds divided by 2.5 henry is 4 amperes. Now the most important curve of the course. This capacitor discharges from a starting voltage V 0 of 10 volts, with a time constant tau of 1 second. After one time constant tau, 37 percent is left: it has gone 63 percent of the way. The dashed curve, charging, has climbed 63 percent.', clear: true, show: 13 },
    { say: 'Make the time constant tau 2 seconds. Everything happens twice as slowly. After 5 time constants, 5 tau, less than 1 percent is left, and we call the transient finished.', set: { tau: 2 } },
    { say: 'How do we know the formula is right? Put it into the circuit equation. First differentiate the starting voltage V 0, times e to the minus t over the time constant R C. The rule for e to the a t brings a, which is minus 1 over the time constant R C, down in front. Then tidy: the starting voltage V 0 times minus 1 over the time constant R C is minus the starting voltage divided by the time constant.', show: 14, step: 1 },
    { say: 'Now put the derivative d v by d t and the voltage v into the left side of the equation.', step: 2, moves: { 'd-2': 'The derivative d v by d t slides in after the time constant R C.', 'v-2': 'And the starting voltage V 0, times e to the minus t over the time constant R C, slides in for the voltage v.' } },
    { say: 'The time constant R C times something divided by the time constant R C: the two time constants cancel.', step: 3 },
    { say: 'What is left is a term minus itself, which is 0 for every t. The left side equals the right side, so the formula solves the equation.', step: 4 },
    { say: 'Now with numbers: the resistance R is 10 kilo-ohms, the capacitance C is 100 microfarads, and the starting voltage V 0 is 12 volts. 10000 times 0.0001 is a time constant tau of 1 second.', show: 15, step: 1, moves: { 'R-1': '10000 ohms takes the place of the resistance R.', 'C-1': 'And 0.0001 farads takes the place of the capacitance C.' } },
    { say: 'At time t equals 0 the exponent is 0, and e to the 0 is 1. So the voltage v starts at 12 volts.', step: 3 },
    { say: 'At time t equals 1 second, one time constant tau, e to the minus 1 is about 0.368, and 12 times that is about 4.41 volts.', step: 5 },
    { say: 'Check in the equation: the slope of the voltage v, minus 4.41 volts per second, times the time constant R C of 1 second, plus 4.41 volts, gives 0.', step: 6 },
    { say: 'Your turn: a discharge with new numbers. Find the time constant tau, the voltages v, and check the equation.', clear: true, show: 16 },
    { say: 'Right: the time constant tau is 100 milliseconds, and the curve is finished after half a second. To sum up: the derivative is a slope, the integral is an area, and a first-order circuit decays with e to the minus t over the time constant tau. In module 11, the Laplace transform turns d by d t into s.', clear: true,
      show: { type: 'board', title: 'Summary', tex: S`v = L\,\frac{\mathrm d i}{\mathrm d t},\quad i = C\,\frac{\mathrm d v}{\mathrm d t},\quad q = \int i\,\mathrm d t,\quad v = V_0\,e^{-t/\tau}`, html: S`$\tau$: 63 % of the way · $5\tau$: finished · Module 11: $\frac{d}{dt} \to s$` } },
  ],
};

const sinWalk = (Lval, Ival, wval, peak) => [
  { type: 'text', html: S`<p>We use the result of the worked example, $v = \omega L\,I_m\cos(\omega t + \theta)$, with $\theta = 0$.</p>` },
  { type: 'derive', colors: SIN, steps: [
    { kind: 'sub', label: 'Values in', from: S`v = \T{w-x}{\omega}\,\T{L-x}{L}\,\T{I-x}{I_m}\cos(\omega t)\qquad \omega = \T{w-1}{${wval}},\ L = \T{L-1}{${Lval}},\ I_m = \T{I-1}{${Ival}}`,
      to: S`v = \T{w-1}{${wval}}\cdot\T{L-1}{${Lval}}\cdot\T{I-1}{${Ival}}\,\cos(${wval}\,t)`, arrows: { 'w-1': '', 'L-1': '', 'I-1': '' }, why: 'Base units: henry and ampere give volts.' },
    { kind: 'calc', label: 'Multiply', to: S`v = ${peak}\,\cos(${wval}\,t)\text{ V}`, why: S`The number in front of the cosine is the peak voltage.` },
  ] },
];

export const assignments = [
  {
    id: 'cc-sine-derivative',
    title: 'Problem 1 — Inductor voltage and capacitor current for a sine',
    difficulty: 'core',
    examples: ['calculus-circuits'],
    statement: S`<p>An inductor $L = 50$ mH carries the current $i = 2\sin(400\,t)$ A. Separately, a capacitor $C = 5\ \mu$F has the voltage $v = 100\sin(2000\,t)$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`The peak inductor voltage, in V.`, kind: 'numeric', answer: '40', tol: 0.001,
        hints: [S`The inductor voltage is $L$ times the derivative of the current.`, S`$v = \omega L\,I_m\cos(\omega t)$ with $\omega = 400$ rad/s, $L = 0.05$ H, $I_m = 2$ A.`, S`$v = 400\cdot 0.05\cdot 2\,\cos(400\,t)$.`],
        walkthrough: sinWalk('0.05', '2', '400', '40') },
      { label: '(b)', prompt: S`The inductor voltage at $t = 2$ ms, in V (calculator in radians).`, kind: 'numeric', answer: '40*cos(0.8)', tol: 0.005,
        hints: [S`Use the formula from (a) and put in the time in seconds.`, S`$v(t) = 40\cos(400\,t)$ and $t = 0.002$ s.`, S`$400\cdot 0.002 = 0.8$ rad.`],
        walkthrough: [
          { type: 'text', html: S`<p>We put $t = 0.002$ s into $v(t) = 40\cos(400\,t)$.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: S`$t = 0.002$ s`, from: S`v(t) = 40\cos(400\,\T{t-x}{t})\qquad t = \T{t-1}{0.002}`, to: S`v = 40\cos(400\cdot\T{t-1}{0.002})`, arrows: { 't-1': '' }, why: S`$2$ ms $= 0.002$ s.` },
            { kind: 'calc', label: S`$400\cdot 0.002 = 0.8$`, to: S`v = 40\cos(0.8)`, why: 'The angle is in radians.' },
            { kind: 'calc', label: S`$\cos 0.8 \approx 0.6967$`, to: S`v \approx 40\cdot 0.6967 \approx 27.9\text{ V}`, why: 'Calculator in radian mode.' },
          ] },
        ] },
      { label: '(c)', prompt: S`The peak capacitor current, in A.`, kind: 'numeric', answer: '1', tol: 0.001,
        hints: [S`The capacitor current is $C$ times the derivative of the voltage.`, S`$\frac{d}{dt}100\sin(2000\,t) = 100\cdot 2000\cos(2000\,t)$ by the chain rule.`, S`$i = 5\cdot 10^{-6}\cdot 200\,000\cos(2000\,t)$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We differentiate the voltage with the chain rule, then multiply by $C$.</p>` },
          { type: 'derive', steps: [
            { kind: 'calculus', label: 'Chain rule', from: S`\dfrac{\mathrm d v}{\mathrm d t} = \dfrac{\mathrm d}{\mathrm d t}\big[100\sin(2000\,t)\big]`, to: S`\dfrac{\mathrm d v}{\mathrm d t} = 100\cdot 2000\cos(2000\,t)`, why: S`The constant $100$ stays in front; sine becomes cosine, times the derivative of the inside, $2000$.` },
            { kind: 'calc', label: S`$100\cdot 2000$`, to: S`\dfrac{\mathrm d v}{\mathrm d t} = 200\,000\cos(2000\,t)\text{ V/s}`, why: 'Volts per second.' },
            { kind: 'calc', label: S`$\times C = 5\cdot 10^{-6}$ F`, to: S`i = 5\cdot 10^{-6}\cdot 200\,000\cos(2000\,t) = 1\cdot\cos(2000\,t)\text{ A}`, why: S`$5\cdot 10^{-6}\cdot 2\cdot 10^{5} = 10\cdot 10^{-1} = 1$.` },
          ] },
        ] },
    ],
  },
  {
    id: 'cc-charge-integral',
    title: 'Problem 2 — Charge and current by integration',
    difficulty: 'core',
    examples: ['calculus-circuits'],
    statement: S`<p>An empty capacitor $C = 9$ mF is charged by a ramp current $i = 10\,t$ mA for $3$ s. Separately, an inductor $L = 2$ H with $i(0) = 0$ has the voltage $v = 4\,t$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`A constant current of $4$ mA for $5$ s: the charge, in mC.`, kind: 'numeric', answer: '20', tol: 0.001,
        hints: [S`Constant current: the area under the graph is a rectangle.`, S`$q = I\cdot t$.`, S`$q = 4\cdot 5$.`],
        walkthrough: [
          { type: 'text', html: S`<p>The area under a constant current is a rectangle.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Values in', from: S`q = \T{I-x}{I}\cdot\T{t-x}{t}\qquad I = \T{I-1}{4\text{ mA}},\ t = \T{t-1}{5\text{ s}}`, to: S`q = \T{I-1}{4\text{ mA}}\cdot\T{t-1}{5\text{ s}}`, arrows: { 'I-1': '', 't-1': '' }, why: S`$\int_0^5 4\,\mathrm d t = 4\cdot 5 - 4\cdot 0$.` },
            { kind: 'calc', label: S`$4\cdot 5$`, to: S`q = 20\text{ mC}`, why: 'Milliampere times second is millicoulomb.' },
          ] },
        ] },
      { label: '(b)', prompt: S`The charge delivered by the ramp $i = 10\,t$ mA from $0$ to $3$ s, in mC.`, kind: 'numeric', answer: '45', tol: 0.001,
        hints: [S`Charge is the integral of the current.`, S`$q = \int_0^3 10\,t\,\mathrm d t = \big[5\,t^2\big]_0^3$.`, S`$5\cdot 3^2 - 5\cdot 0^2$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We integrate the current from $0$ to $3$ s.</p>` },
          { type: 'derive', steps: [
            { kind: 'calculus', label: S`Antiderivative`, from: S`q = \int_0^3 10\,t\,\mathrm d t`, to: S`q = \Big[10\cdot\dfrac{t^2}{2}\Big]_0^3`, why: 'Raise the power by one, divide by the new power.' },
            { kind: 'calc', label: S`$10 \div 2 = 5$`, to: S`q = \Big[5\,t^2\Big]_0^3`, why: S`$10\cdot\frac{t^2}{2} = 5t^2$.` },
            { kind: 'calc', label: 'Upper minus lower', to: S`q = 5\cdot 3^2 - 5\cdot 0^2`, why: 'Antiderivative at 3 minus at 0.' },
            { kind: 'calc', label: S`$5\cdot 9 - 0$`, to: S`q = 45\text{ mC}`, why: S`Check: triangle $\frac12\cdot 3\cdot 30 = 45$.` },
          ] },
        ] },
      { label: '(c)', prompt: S`The capacitor voltage after these $3$ s, in V.`, kind: 'numeric', answer: '5', tol: 0.001,
        hints: [S`How are charge, capacitance and voltage related?`, S`$v = \frac{q}{C}$.`, S`$v = \frac{45\text{ mC}}{9\text{ mF}}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>The capacitor started empty, so $v = q/C$.</p>` },
          { type: 'derive', colors: INT, steps: [
            { kind: 'sub', label: 'Values in', from: S`v = \dfrac{\T{q-x}{q}}{\T{C-x}{C}}\qquad q = \T{q-1}{45\text{ mC}},\ C = \T{C-1}{9\text{ mF}}`, to: S`v = \dfrac{\T{q-1}{45\text{ mC}}}{\T{C-1}{9\text{ mF}}}`, arrows: { 'q-1': '', 'C-1': '' }, why: 'The milli cancels.' },
            { kind: 'calc', label: S`$45 \div 9$`, to: S`v = 5\text{ V}`, why: 'Coulomb per farad is volt.' },
          ] },
        ] },
      { label: '(d)', prompt: S`The inductor current at $t = 3$ s, in A.`, kind: 'numeric', answer: '9', tol: 0.001,
        hints: [S`The inductor current is the area under the voltage, divided by $L$.`, S`$i(3) = \frac{1}{2}\int_0^3 4\,t\,\mathrm d t$ and $\int 4t\,\mathrm d t = 2t^2$.`, S`Area $= 2\cdot 9 = 18$ V·s.`],
        walkthrough: [
          { type: 'text', html: S`<p>We integrate the voltage, then divide by $L$.</p>` },
          { type: 'derive', steps: [
            { kind: 'calculus', label: 'Antiderivative', from: S`\int_0^3 4\,t\,\mathrm d t`, to: S`\Big[4\cdot\dfrac{t^2}{2}\Big]_0^3 = \Big[2\,t^2\Big]_0^3`, why: S`Power rule backwards; $4\div 2 = 2$.` },
            { kind: 'calc', label: 'Upper minus lower', to: S`2\cdot 3^2 - 2\cdot 0^2 = 18\text{ V}\cdot\text{s}`, why: S`$3^2 = 9$, $2\cdot 9 = 18$.` },
            { kind: 'calc', label: S`$\div L = 2$ H`, to: S`i(3) = \dfrac{18}{2} = 9\text{ A}`, why: 'Volt-seconds per henry is ampere; i(0) = 0 adds nothing.' },
          ] },
        ] },
    ],
  },
  {
    id: 'cc-time-constant',
    title: 'Problem 3 — RC discharge and the time constant',
    difficulty: 'core',
    examples: ['calculus-circuits'],
    statement: S`<p>A capacitor $C = 40\ \mu$F charged to $V_0 = 20$ V discharges through $R = 5\,\mathrm{k\Omega}$ from $t = 0$: $v(t) = V_0\,e^{-t/\tau}$ with $\tau = RC$.</p>`,
    parts: [
      { label: '(a)', prompt: S`The time constant $\tau$ in ms.`, kind: 'numeric', answer: '200', tol: 0.001,
        hints: [S`$\tau = RC$ in base units.`, S`$R = 5000\ \Omega$, $C = 40\cdot 10^{-6}$ F.`, S`$\tau = 5000\cdot 0.00004$ s.`],
        walkthrough: [
          { type: 'text', html: S`<p>We multiply $R$ and $C$ in base units.</p>` },
          { type: 'derive', colors: STEP, steps: [
            { kind: 'sub', label: 'Values in', from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{5000},\ C = \T{C-1}{0.00004}`, to: S`\tau = \T{R-1}{5000}\cdot\T{C-1}{0.00004}`, arrows: { 'R-1': '', 'C-1': '' }, why: S`$40\ \mu\text{F} = 0.00004$ F.` },
            { kind: 'calc', label: 'Multiply', to: S`\tau = 0.2\text{ s} = 200\text{ ms}`, why: 'Ohm times farad is second.' },
          ] },
        ] },
      { label: '(b)', prompt: S`The voltage after one time constant, in V.`, kind: 'numeric', answer: '20*exp(-1)', tol: 0.005,
        hints: [S`At $t = \tau$ the exponent is $-1$.`, S`$v(\tau) = 20\,e^{-1}$.`, S`$e^{-1} \approx 0.3679$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We put $t = \tau$ into the formula.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: S`$t = \tau$`, from: S`v = 20\,e^{-t/\tau}`, to: S`v(\tau) = 20\,e^{-\tau/\tau} = 20\,e^{-1}`, why: S`$\tau/\tau = 1$.` },
            { kind: 'calc', label: S`$e^{-1} \approx 0.3679$`, to: S`v(\tau) \approx 20\cdot 0.3679 \approx 7.36\text{ V}`, why: '37 % left, 63 % of the way down.' },
          ] },
        ] },
      { label: '(c)', prompt: S`The voltage at $t = 0.5$ s, in V.`, kind: 'numeric', answer: '20*exp(-2.5)', tol: 0.005,
        hints: [S`How many time constants is 0.5 s?`, S`$v(0.5) = 20\,e^{-0.5/0.2}$.`, S`$0.5/0.2 = 2.5$, so $v = 20\,e^{-2.5}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We put $t = 0.5$ s and $\tau = 0.2$ s into the formula.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Values in', from: S`v(t) = 20\,e^{-\T{t-x}{t}/0.2}\qquad t = \T{t-1}{0.5}`, to: S`v = 20\,e^{-\T{t-1}{0.5}/0.2}`, arrows: { 't-1': '' }, why: 'Time in seconds, like τ.' },
            { kind: 'calc', label: S`$0.5 \div 0.2 = 2.5$`, to: S`v = 20\,e^{-2.5}`, why: '2.5 time constants.' },
            { kind: 'calc', label: S`$e^{-2.5} \approx 0.0821$`, to: S`v \approx 20\cdot 0.0821 \approx 1.64\text{ V}`, why: 'About 8 % is left.' },
          ] },
        ] },
      { label: '(d)', prompt: S`After how many seconds is the transient finished (five time constants)?`, kind: 'numeric', answer: '1', tol: 0.001,
        hints: [S`Finished means $5\tau$.`, S`$5\cdot 0.2$ s.`],
        walkthrough: [
          { type: 'text', html: S`<p>Five time constants.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: S`$5\tau$`, from: S`5\,\tau = 5\cdot 0.2\text{ s}`, to: S`5\,\tau = 1\text{ s}`, why: S`Then $v = 20\,e^{-5} \approx 0.13$ V, less than 1 % of 20 V.` },
          ] },
        ] },
      { label: '(e)', prompt: S`Check the equation $RC\,\frac{dv}{dt} + v = 0$: what is $\frac{dv}{dt}$ at $t = 0$, in V/s?`, kind: 'numeric', answer: '-100', tol: 0.001,
        hints: [S`Differentiate $e^{at}$ with $a = -\frac{1}{\tau}$.`, S`$\frac{dv}{dt} = -\frac{V_0}{\tau}\,e^{-t/\tau}$.`, S`At $t = 0$: $-\frac{20}{0.2}\cdot e^{0}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We differentiate, put $t = 0$, and then check the equation.</p>` },
          { type: 'derive', steps: [
            { kind: 'calculus', label: S`$\frac{d}{dt}e^{at} = a\,e^{at}$`, from: S`v = 20\,e^{-t/0.2}`, to: S`\dfrac{\mathrm d v}{\mathrm d t} = -\dfrac{20}{0.2}\,e^{-t/0.2} = -100\,e^{-t/0.2}`, why: S`$a = -\frac{1}{0.2}$; $20\cdot(-\frac{1}{0.2}) = -100$.` },
            { kind: 'sub', label: S`$t = 0$, $e^0 = 1$`, to: S`\dfrac{\mathrm d v}{\mathrm d t}\Big|_{t=0} = -100\cdot 1 = -100\text{ V/s}`, why: 'Any number to the power 0 is 1.' },
            { kind: 'check', label: 'Into the equation', to: S`RC\,\dfrac{\mathrm d v}{\mathrm d t} + v = 0.2\cdot(-100) + 20 = 0\ \checkmark`, why: S`At $t = 0$, $v = 20$ V.` },
          ] },
        ] },
    ],
  },
];
