// Chapter 0 lesson: Exponentials, logarithms and decibels. Exports the lesson and its assignment(s).
const S = String.raw;

const LN = { Vs: 1, V: 2, tau: 3, t: 4, l: 5 };
const DB = { G: 1, o: 2, in: 3, P: 4 };
const INV = { dB: 1, G: 2, k: 3, l: 4 };

export const lesson = {
  id: 'logs-db',
  title: 'Exponentials, logarithms and decibels',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Every transient in a circuit is an exponential, $e^{-t/\tau}$, and the question "how long until it has fallen to 10 %?" is answered with the natural logarithm. Gains of amplifiers and filters span many powers of ten, so engineers measure them in <b>decibels</b>, a logarithmic scale; Bode plots and the gain margin of a control loop are read in dB.</p>` },
    // 1
    { type: 'widget', name: 'plot', config: {
      title: 'Growth and decay: e to the a t',
      functions: [{ expr: 'exp(a*x)', label: '$e^{at}$' }],
      params: { a: { min: -2, max: 2, value: 1, step: 0.1, label: '$a$ (1/s)' } },
      points: [{ x: 1, y: 'exp(a)' }],
      hlines: [1],
      xlim: [0, 4], ylim: [0, 8], xlabel: 't (s)',
      readout: S`At $t = 1$ s: $e^{a} = {{exp(a)}}$. For $a > 0$ it grows, for $a < 0$ it decays; at $t = 0$ it is always $e^0 = 1$.`,
    } },
    // 2
    { type: 'callout', kind: 'def', title: 'e and the natural logarithm', html: S`<p>$e \approx 2.718$. The natural logarithm $\ln$ undoes $e^{(\ )}$: $$y = e^{x}\iff x = \ln y,\qquad \ln(e^{x}) = x,\qquad e^{\ln y} = y.$$ Useful values: $e^0 = 1$ so $\ln 1 = 0$; $\ln 0.1 \approx -2.303$; $\ln 2 \approx 0.693$. The logarithm of a number between $0$ and $1$ is negative.</p>` },
    // 3
    { type: 'derive', symbolic: true, title: S`When does a discharge $V_0\,e^{-t/\tau}$ reach the voltage $V$?`, colors: LN, steps: [
      { kind: 'start', label: S`Set the voltage equal to the target $V$`, from: S`v(t) = V_0\,e^{-t/\tau}`, to: S`\T{Vs-1}{V_0}\,e^{-t/\tau} = \T{V-1}{V}`,
        why: S`We look for the time $t$ at which $v(t)$ equals the target voltage $V$.` },
      { kind: 'both', label: S`Both sides $\div V_0$`, to: S`e^{-t/\tau} = \dfrac{\T{V-1}{V}}{\T{Vs-1}{V_0}}`, arrows: { 'Vs-1': '÷ V₀' },
        why: S`Dividing both sides by $V_0$ leaves the exponential alone on the left.` },
      { kind: 'both', label: S`Take $\ln$ of both sides`, from: S`\T{l-1}{e^{-t/\tau}} = \dfrac{V}{V_0}`, to: S`\ln\big(\T{l-1}{e^{-t/\tau}}\big) = \ln\dfrac{V}{V_0}`,
        why: S`The two sides are equal numbers, so their natural logarithms are equal too. We do it because $\ln$ undoes $e^{(\ )}$.` },
      { kind: 'calc', label: S`$\ln$ and $e$ cancel: $\ln(e^{x}) = x$`, from: S`\T{l-2}{\ln\big(e^{-t/\tau}\big)} = \ln\dfrac{V}{V_0}`, to: S`\T{l-2}{-\dfrac{t}{\tau}} = \ln\dfrac{V}{V_0}`,
        why: S`$\ln(e^{x}) = x$ with $x = -\frac{t}{\tau}$: only the exponent is left.` },
      { kind: 'both', label: S`Both sides $\times(-\tau)$`, from: S`-\dfrac{t}{\T{tau-1}{\tau}} = \ln\dfrac{V}{V_0}`, to: S`t = \T{tau-1}{-\tau}\,\ln\dfrac{V}{V_0}`, arrows: { 'tau-1': '× (−τ)' },
        why: S`On the left $-\frac{t}{\tau}\cdot(-\tau) = t$: minus times minus is plus, and $\frac{\tau}{\tau} = 1$. Since $V < V_0$, $\ln\frac{V}{V_0}$ is negative, so $t$ comes out positive.` },
    ] },
    // 4
    { type: 'derive', title: S`With numbers: from $V_0 = 10$ V down to $V = 1$ V with $\tau = 2$ ms`, given: S`\T{Vs-0}{V_0} = 10\text{ V},\quad \T{V-0}{V} = 1\text{ V},\quad \T{tau-0}{\tau} = 2\text{ ms}`, colors: LN, steps: [
      { kind: 'sub', label: 'Put the values in',
        from: S`t = -\T{tau-x}{\tau}\,\ln\dfrac{\T{V-x}{V}}{\T{Vs-x}{V_0}}\qquad \tau = \T{tau-1}{2},\ V = \T{V-1}{1},\ V_0 = \T{Vs-1}{10}`,
        to: S`t = -\T{tau-1}{2}\,\ln\dfrac{\T{V-1}{1}}{\T{Vs-1}{10}}`, arrows: { 'tau-1': 'τ = 2 ms', 'V-1': 'V', 'Vs-1': 'V₀' },
        why: S`With $\tau$ in ms, $t$ comes out in ms. The volts cancel in the ratio.` },
      { kind: 'calc', label: S`$1 \div 10 = 0.1$`, to: S`t = -2\,\ln 0.1`, why: 'The target is a tenth of the start value.' },
      { kind: 'calc', label: S`$\ln 0.1 \approx -2.3026$`, to: S`t \approx -2\cdot(-2.3026)`, why: S`Calculator: $\ln 0.1 \approx -2.3026$ (negative, because $0.1 < 1$).` },
      { kind: 'calc', label: 'Minus times minus is plus', to: S`t \approx 4.61\text{ ms}`, why: S`$2\cdot 2.3026 = 4.605$. A fall to a tenth always takes $2.3\,\tau$.` },
      { kind: 'check', label: S`Put $t$ back into $v = V_0\,e^{-t/\tau}$`, from: S`v(4.605) = 10\,e^{-4.605/2}`, to: S`v = 10\,e^{-2.303} \approx 10\cdot 0.1 = 1\text{ V}\ \checkmark`,
        why: S`$e^{-2.303} \approx 0.1$, so the voltage is indeed $1$ V at that time.` },
    ] },
    // 5
    { type: 'guided', title: 'Your turn: time to fall to a quarter', problem: S`A capacitor discharges from $V_0 = 12$ V with $\tau = 5$ ms: $12\,e^{-t/5} = 3$ ($t$ in ms). When does it reach $3$ V?`, steps: [
      { prompt: S`Both sides $\div 12$: $e^{-t/5} = \;?$`, ask: { kind: 'numeric', answer: '0.25', label: 'right side =' }, hint: S`$3 \div 12$.`, reveal: S`$e^{-t/5} = 0.25$.` },
      { prompt: S`Take $\ln$ of both sides; $\ln$ and $e$ cancel. $-\frac{t}{5} = \ln 0.25 = \;?$`, ask: { kind: 'numeric', answer: 'log(0.25)', tol: 0.005, label: 'ln 0.25 =' }, hint: S`Use a calculator: $\ln 0.25$ is negative because $0.25 < 1$.`, reveal: S`$-\frac{t}{5} = \ln 0.25 \approx -1.386$.` },
      { prompt: S`Both sides $\times(-5)$. $t$ in ms:`, ask: { kind: 'numeric', answer: '-5*log(0.25)', tol: 0.005, label: 't (ms) =' }, hint: S`$(-5)\cdot(-1.386)$: minus times minus is plus.`, reveal: S`$t = -5\cdot(-1.386) \approx 6.93$ ms.` },
      { prompt: S`Check: $12\,e^{-6.93/5}$ in V:`, ask: { kind: 'numeric', answer: '3', tol: 0.01, label: 'v (V) =' }, hint: S`$6.93/5 = 1.386$ and $e^{-1.386} \approx 0.25$.`, reveal: S`$12\cdot 0.25 = 3$ V ✓.` },
    ], finale: S`Same recipe: divide by $V_0$, take $\ln$ of both sides ($\ln$ and $e$ cancel), multiply by $-\tau$.` },
    // 6
    { type: 'callout', kind: 'def', title: 'log10, powers of ten and decades', html: S`<p>$\log_{10}$ undoes $10^{(\ )}$: $\log_{10}10^{n} = n$ and $10^{\log_{10}x} = x$. So $\log_{10}1000 = 3$, $\log_{10}1 = 0$, $\log_{10}0.01 = -2$. A <b>decade</b> is a factor of $10$: one step of $1$ in $\log_{10}$. From $100$ rad/s to $10\,000$ rad/s is two decades. Useful: $\log_{10}2 \approx 0.301$.</p>` },
    // 7
    { type: 'callout', kind: 'key', title: 'The log rules', html: S`<p>For any base (ln or log10): $$\log(ab) = \log a + \log b,\qquad \log\frac{a}{b} = \log a - \log b,\qquad \log a^{n} = n\log a.$$ Example: $\log_{10}200 = \log_{10}2 + \log_{10}100 = 0.301 + 2 = 2.301$, and $\log_{10}0.5 = \log_{10}1 - \log_{10}2 = -0.301$.</p>` },
    // 8
    { type: 'callout', kind: 'key', title: 'Decibels', html: S`<p>A voltage (or current) gain $G = \frac{v_{out}}{v_{in}}$ in decibels is $G_{dB} = 20\log_{10}|G|$. A power ratio is $10\log_{10}\frac{P_2}{P_1}$. Both give the same dB, because power goes with voltage squared and $10\log_{10}G^2 = 20\log_{10}G$ (power rule). A gain above $1$ is positive dB, a gain below $1$ negative dB.</p>` },
    // 9
    { type: 'derive', title: S`An amplifier: $v_{in} = 0.05$ V, $v_{out} = 2$ V. The gain in dB`, colors: DB, steps: [
      { kind: 'sub', label: S`Gain $G = \frac{v_{out}}{v_{in}}$`,
        from: S`G = \dfrac{\T{o-x}{v_{out}}}{\T{in-x}{v_{in}}}\qquad v_{out} = \T{o-1}{2\text{ V}},\ v_{in} = \T{in-1}{0.05\text{ V}}`,
        to: S`G = \dfrac{\T{o-1}{2\text{ V}}}{\T{in-1}{0.05\text{ V}}}`, arrows: { 'o-1': 'v_out', 'in-1': 'v_in' },
        why: 'The gain is output over input; the volts cancel, so G is a plain number.' },
      { kind: 'calc', label: S`$2 \div 0.05$`, to: S`G = 40`, why: S`$0.05$ fits $40$ times into $2$ ($40\cdot 0.05 = 2$).` },
      { kind: 'sub', label: S`Into $G_{dB} = 20\log_{10}|G|$`, from: S`G_{dB} = 20\log_{10}\T{G-1}{G}\qquad G = \T{G-2}{40}`, to: S`G_{dB} = 20\log_{10}\T{G-2}{40}`, arrows: { 'G-2': 'G = 40' },
        why: 'A voltage gain uses 20 log10.' },
      { kind: 'calc', label: S`Write $40 = 4\cdot 10$`, to: S`G_{dB} = 20\log_{10}(4\cdot 10)`, why: S`Splitting off the power of ten makes the logarithm easy.` },
      { kind: 'expand', label: S`Product rule: $\log(ab) = \log a + \log b$`, to: S`G_{dB} = 20\,(\log_{10}4 + \log_{10}10)`, why: 'The log of a product is the sum of the logs.' },
      { kind: 'calc', label: S`$\log_{10}10 = 1$, $\log_{10}4 \approx 0.602$`, to: S`G_{dB} \approx 20\,(0.602 + 1) = 20\cdot 1.602`, why: S`$\log_{10}4 = \log_{10}2^2 = 2\cdot 0.301 = 0.602$ (power rule).` },
      { kind: 'calc', label: S`$20\cdot 1.602$`, to: S`G_{dB} \approx 32.0\text{ dB}`, why: S`$20\cdot 1.602 = 32.04$.` },
      { kind: 'check', label: S`Between $\times 10$ and $\times 100$`, from: S`10 < 40 < 100`, to: S`20\text{ dB} < 32.0\text{ dB} < 40\text{ dB}\ \checkmark`,
        why: S`$\times 10$ is $20$ dB and $\times 100$ is $40$ dB; a gain of $40$ lies between them, and so does $32$ dB.` },
    ] },
    // 10
    { type: 'table', head: ['Gain $G$', '$20\\log_{10}G$', 'Remember'], rows: [
      ['$100$', '$40$ dB', 'two decades'],
      ['$10$', '$20$ dB', 'one decade'],
      ['$2$', S`$\approx 6$ dB`, S`$20\cdot 0.301 = 6.02$`],
      ['$1$', '$0$ dB', 'no change'],
      [S`$0.707 = \frac{1}{\sqrt2}$`, S`$\approx -3$ dB`, 'half the power: the corner of a filter'],
      ['$0.5$', S`$\approx -6$ dB`, 'half the voltage'],
      ['$0.1$', '$-20$ dB', 'one decade down'],
    ] },
    // 11
    { type: 'guided', title: 'Your turn: gains in dB', problem: S`An amplifier turns $v_{in} = 0.1$ V into $v_{out} = 2$ V. Find its gain in dB. Then: a power stage turns $0.5$ W into $50$ W; find that power gain in dB.`, steps: [
      { prompt: S`The voltage gain $G = \frac{v_{out}}{v_{in}}$:`, ask: { kind: 'numeric', answer: '20', label: 'G =' }, hint: S`$2 \div 0.1$.`, reveal: S`$G = 20$.` },
      { prompt: S`Product rule: $\log_{10}20 = \log_{10}2 + \log_{10}10 \approx \;?$`, ask: { kind: 'numeric', answer: 'log10(20)', tol: 0.002, label: 'log10 20 =' }, hint: S`$\log_{10}2 \approx 0.301$ and $\log_{10}10 = 1$.`, reveal: S`$\log_{10}20 \approx 0.301 + 1 = 1.301$.` },
      { prompt: S`$G_{dB} = 20\log_{10}20$ in dB:`, ask: { kind: 'numeric', answer: '20*log10(20)', tol: 0.002, label: 'G (dB) =' }, hint: S`$20\cdot 1.301$.`, reveal: S`$G_{dB} \approx 26.0$ dB.` },
      { prompt: S`Power gain: $10\log_{10}\frac{50}{0.5}$ in dB:`, ask: { kind: 'numeric', answer: '20', tol: 0.001, label: 'power gain (dB) =' }, hint: S`$\frac{50}{0.5} = 100$ and $\log_{10}100 = 2$. Power ratios use $10\log_{10}$.`, reveal: S`$10\log_{10}100 = 10\cdot 2 = 20$ dB.` },
    ], finale: S`Voltage ratios: $20\log_{10}$. Power ratios: $10\log_{10}$. Split off powers of ten with the product rule.` },
    // 12
    { type: 'derive', symbolic: true, title: S`From dB back to a ratio`, colors: INV, steps: [
      { kind: 'both', label: S`Both sides $\div 20$`, from: S`\T{dB-1}{G_{dB}} = \T{k-1}{20}\,\log_{10} G`, to: S`\dfrac{\T{dB-1}{G_{dB}}}{\T{k-1}{20}} = \log_{10} G`, arrows: { 'k-1': '÷ 20' },
        why: S`Dividing both sides by $20$ leaves the logarithm alone on the right.` },
      { kind: 'both', label: S`$10^{(\ )}$ of both sides`, to: S`10^{\,G_{dB}/20} = 10^{\log_{10} G}`,
        why: S`The two sides are equal, so $10$ to the power of each side is equal too. We do it because $10^{(\ )}$ undoes $\log_{10}$.` },
      { kind: 'calc', label: S`$10^{\log_{10}x} = x$`, from: S`10^{\,G_{dB}/20} = \T{l-1}{10^{\log_{10} G}}`, to: S`10^{\,G_{dB}/20} = \T{l-1}{G}`,
        why: S`$10^{(\ )}$ and $\log_{10}$ cancel each other.` },
      { kind: 'result', label: 'Read it from right to left', from: S`10^{\,G_{dB}/20} = \T{G-1}{G}`, to: S`\T{G-1}{G} = 10^{\,G_{dB}/20}`, arrows: { 'G-1': 'swap sides' },
        why: S`$a = b$ is the same as $b = a$. To go back from dB: divide by $20$, then take $10$ to that power.` },
    ] },
    // 13
    { type: 'derive', title: S`With numbers: $G_{dB} = 26$ dB`, given: S`\T{dB-0}{G_{dB}} = 26\text{ dB}`, colors: INV, steps: [
      { kind: 'sub', label: 'Put the value in', from: S`G = 10^{\,\T{dB-x}{G_{dB}}/20}\qquad G_{dB} = \T{dB-1}{26}`, to: S`G = 10^{\,\T{dB-1}{26}/20}`, arrows: { 'dB-1': '26 dB' },
        why: 'The dB value goes into the exponent.' },
      { kind: 'calc', label: S`$26 \div 20 = 1.3$`, to: S`G = 10^{1.3}`, why: S`$26/20 = 1.3$.` },
      { kind: 'calc', label: S`$10^{1.3} = 10^{1}\cdot 10^{0.3}$`, to: S`G = 10^{1}\cdot 10^{0.3}`, why: S`Exponent rule $a^{m+n} = a^m\,a^n$ with $1.3 = 1 + 0.3$.` },
      { kind: 'calc', label: S`$10^{0.3} \approx 1.995$`, to: S`G \approx 10\cdot 1.995 \approx 19.95`, why: S`$10^{0.3} \approx 2$, because $\log_{10}2 \approx 0.301$. So $26$ dB is about $\times 20$.` },
      { kind: 'check', label: 'Back to dB', from: S`20\log_{10}19.95`, to: S`20\log_{10}19.95 \approx 20\cdot 1.300 = 26.0\text{ dB}\ \checkmark`, why: 'Going forward again gives the dB value we started with.' },
    ] },
    // 14
    { type: 'guided', title: 'Your turn: from dB to a ratio', problem: S`A Bode plot reads $14$ dB at one frequency. Find the gain as a ratio. Then find the ratio for $-3$ dB, and read a filter that falls $20$ dB per decade.`, steps: [
      { prompt: S`Divide by $20$: $\frac{14}{20} = \;?$`, ask: { kind: 'numeric', answer: '0.7', label: '14/20 =' }, hint: S`$14 \div 20$.`, reveal: S`$\log_{10}G = 0.7$.` },
      { prompt: S`$10$ to that power: $G = 10^{0.7} \approx \;?$`, ask: { kind: 'numeric', answer: '10^0.7', tol: 0.005, label: 'G =' }, hint: S`Calculator: $10^{0.7}$.`, reveal: S`$G = 10^{0.7} \approx 5.01$.` },
      { prompt: S`The ratio for $-3$ dB, $10^{-3/20}$:`, ask: { kind: 'numeric', answer: '10^(-0.15)', tol: 0.005, label: 'G =' }, hint: S`$-3/20 = -0.15$, then $10^{-0.15}$.`, reveal: S`$10^{-0.15} \approx 0.708 \approx \frac{1}{\sqrt2}$.` },
      { prompt: S`A low-pass filter falls $20$ dB per decade above its corner. Two decades above the corner, its gain in dB:`, ask: { kind: 'numeric', answer: '-40', tol: 0.001, label: 'gain (dB) =' }, hint: S`Two decades $\times(-20$ dB per decade$)$.`, reveal: S`$2\cdot(-20) = -40$ dB.` },
      { prompt: S`And as a ratio, $10^{-40/20}$:`, ask: { kind: 'numeric', answer: '0.01', tol: 0.001, label: 'G =' }, hint: S`$-40/20 = -2$ and $10^{-2} = 0.01$.`, reveal: S`$G = 10^{-2} = 0.01$: the output is one hundredth of the input.` },
    ], finale: S`Same recipe as the worked example: divide by $20$, then $10$ to that power.` },
    // 15
    { type: 'widget', name: 'plot', config: {
      title: 'A Bode magnitude plot: first-order low-pass',
      functions: [
        { expr: '-10*log10(1 + 10.^(2*(x-c)))', label: '$|G|$ in dB' },
        { expr: '-20*(x-c).*(x>c)', label: 'asymptotes', dash: true },
      ],
      params: { c: { min: 1, max: 4, value: 2, step: 0.1, label: S`corner: $\log_{10}\omega_c$` } },
      hlines: [-3, -20, -40],
      xlim: [0, 5], ylim: [-60, 10], xlabel: 'log₁₀ ω (one step = one decade)', ylabel: '|G| (dB)',
      readout: S`Corner $\omega_c = {{10^c}}$ rad/s: $-3$ dB there, then $-20$ dB per decade (one decade above: $-20$ dB, two decades: $-40$ dB).`,
    } },
    // 16
    { type: 'quiz', question: S`A first-order low-pass has its corner at $\omega_c = 100$ rad/s. What is its gain at $\omega = 10\,000$ rad/s?`, choices: ['$-20$ dB', '$-40$ dB', '$-3$ dB', '$-100$ dB'], answer: 1,
      explain: S`From $100$ to $10\,000$ rad/s is two decades ($\times 10$, $\times 10$). At $-20$ dB per decade that is $-40$ dB, a ratio of $10^{-2} = 0.01$.` },
    // 17
    { type: 'callout', kind: 'note', title: 'Where this comes back', html: S`<p>Transients (Module 11): times like $t = \tau\ln 10$. Transfer functions: $|G(j\omega)|$ in dB on a Bode plot, $-20$ dB per decade per pole. Control (Module 12): the <b>gain margin</b> is in dB; a gain margin of $6$ dB means the loop gain could grow by $10^{6/20} \approx 2$ before the loop becomes unstable.</p>` },
  ],
  lecture: [
    { say: 'Two questions run through the whole course: how long does a transient take, and how big is a gain G? Logarithms answer both. By the end you can solve for a time t and read a Bode plot in decibels.',
      show: { type: 'board', title: 'Today', tex: S`V_0\,e^{-t/\tau} = V \;\Rightarrow\; t = -\tau\ln\frac{V}{V_0},\qquad G_{dB} = 20\log_{10}|G|`, html: '−20 dB per decade on a Bode plot' } },
    { say: 'Here is e to the a t with a equal to 1. The number e is about 2.718, and e to the t grows faster and faster. At time t equals 0 it is always 1.', clear: true, show: 1 },
    { say: 'Now make a negative, minus 1. The curve decays towards zero instead. Every transient in this course has this shape.', set: { a: -1 } },
    { say: 'The natural log, l n, undoes e to the power. l n of e to the x is x, and e to the l n of y is y. And since e to the 0 is 1, l n of 1 is 0.', clear: true,
      show: { type: 'board', title: 'ln undoes e', tex: S`y = e^{x}\iff x = \ln y`, html: S`$\ln(e^{x}) = x$ · $e^{\ln y} = y$ · $e^{0} = 1$, $\ln 1 = 0$` } },
    { say: 'A capacitor discharges as its starting voltage V 0, times e to the minus t over the time constant tau. When does it reach a target voltage V? Set the two equal.', clear: true, show: 3, step: 0 },
    { say: 'Divide both sides by the starting voltage V 0, so the exponential stands alone.', step: 1, moves: { 'Vs-1': 'The starting voltage V 0 leaves the left side and drops underneath the target voltage V on the right.' } },
    { say: 'Now take l n of both sides. The sides are equal, so their logarithms are equal too.', step: 2 },
    { say: 'l n and e cancel: l n of e to the x is x. Only the exponent, minus the time t over the time constant tau, is left.', step: 3 },
    { say: 'Multiply both sides by minus the time constant tau. Minus times minus is plus, and the time constant tau divided by itself is 1, so the time t stands alone.', step: 4, moves: { 'tau-1': 'Minus the time constant tau moves to the right, in front of the logarithm.' } },
    { say: 'Numbers: from a starting voltage V 0 of 10 volts down to a target voltage V of 1 volt, with a time constant tau of 2 milliseconds. Put the values in; 1 over 10 is 0.1.', show: 4, step: 1, moves: { 'tau-1': 'The time constant tau becomes 2 milliseconds.', 'V-1': 'The target voltage V becomes 1.', 'Vs-1': 'And the starting voltage V 0 becomes 10.' } },
    { say: 'l n of 0.1 is about minus 2.303. Minus 2 times minus 2.303 is plus 4.61 milliseconds.', step: 3 },
    { say: 'Check: 10 e to the minus 2.303 is 10 times 0.1, which is 1 volt. A fall to one tenth always takes 2.3 times the time constant tau.', step: 4 },
    { say: 'Your turn: a fall to a quarter. Divide, take l n, multiply.', clear: true, show: 5 },
    { say: 'Right: about 6.93 milliseconds. Now base 10. Log 10 undoes 10 to the power: log 10 of 1000 is 3, and of 0.01 is minus 2. One decade is a factor of 10.', clear: true,
      show: { type: 'board', title: 'Powers of ten', tex: S`\log_{10}10^{n} = n:\quad \log_{10}1000 = 3,\ \ \log_{10}0.01 = -2`, html: 'one decade = a factor of 10 = one step of 1' } },
    { say: 'Three rules turn products into sums. The log of a product is the sum of the logs, a quotient gives a difference, and a power comes down in front.',
      show: { type: 'board', title: 'Log rules', tex: S`\log(ab) = \log a + \log b,\quad \log\frac{a}{b} = \log a - \log b,\quad \log a^{n} = n\log a` } },
    { say: 'Decibels: the voltage gain in decibels, G d B, is equal to 20 times the log 10 of the gain G. A power ratio uses 10 log 10 of the power P 2 over the power P 1, because power goes with voltage squared, and the power rule turns the square into a factor 2.', clear: true,
      show: { type: 'board', title: 'Decibels', tex: S`G_{dB} = 20\log_{10}|G|\qquad \frac{P_2}{P_1}\text{ in dB} = 10\log_{10}\frac{P_2}{P_1}`, html: S`$10\log_{10}G^2 = 20\log_{10}G$ · 1 W to 100 W: $10\log_{10}100 = 20$ dB` } },
    { say: 'An amplifier turns 0.05 volts into 2 volts. The gain G is the output voltage v out divided by the input voltage v in, and 2 divided by 0.05 is 40.', show: 9, step: 1, moves: { 'o-1': '2 volts goes on top.', 'in-1': 'And 0.05 volts goes underneath.' } },
    { say: 'Put a gain G of 40 into 20 times the log 10 of the gain G.', step: 2, moves: { 'G-2': '40 takes the place of the gain G.' } },
    { say: 'Write 40 as 4 times 10, and the product rule splits the log into log 10 of 4 plus log 10 of 10.', step: 4 },
    { say: 'Log 10 of 10 is 1, and log 10 of 4 is about 0.602. 20 times 1.602 is about 32 decibels.', step: 6 },
    { say: 'Check: 40 lies between 10 and 100, and 32 decibels lies between 20 and 40. It fits.', step: 7 },
    { say: 'These values come up all the time: times 10 is 20 decibels, times 2 is about 6, and 0.707 is minus 3 decibels, the corner of a filter.', clear: true, show: 10 },
    { say: 'Your turn: a voltage gain G and a power gain, both in decibels.', clear: true, show: 11 },
    { say: 'Right: 26 decibels and 20 decibels. Now go back from decibels to a ratio. Divide both sides by 20.', clear: true, show: 12, step: 0, moves: { 'k-1': 'The 20 leaves the right side and drops underneath the gain in decibels, G d B.' } },
    { say: 'Take 10 to the power of both sides. The sides are equal, so the powers are equal too.', step: 1 },
    { say: '10 to the power and log 10 cancel, leaving the gain G.', step: 2 },
    { say: 'Read it from right to left: the gain G is 10 to a power. That power is the gain in decibels G d B, divided by 20.', step: 3, moves: { 'G-1': 'The gain G crosses to the left side.' } },
    { say: 'Numbers: the gain in decibels, G d B, is 26 decibels. 26 over 20 is 1.3, so the gain G is 10 to the 1.3.', show: 13, step: 1, moves: { 'dB-1': '26 goes into the exponent.' } },
    { say: 'Split the power: 10 to the 1, times 10 to the 0.3. 10 to the 0.3 is about 2, so the gain G is about 19.95.', step: 3 },
    { say: 'Check: 20 log 10 of 19.95 is 26 decibels again.', step: 4 },
    { say: 'Your turn: from decibels back to ratios, and a first look at a Bode plot.', clear: true, show: 14 },
    { say: 'Right: about 5, about 0.708, and 0.01. Here is a Bode plot. The horizontal axis counts decades of the angular frequency omega; the vertical axis is the gain in decibels, G d B. Flat, minus 3 decibels at the corner frequency omega c, then down 20 decibels every decade.', clear: true, show: 15 },
    { say: 'Move the corner frequency omega c up a decade. The whole curve slides right, but the slope stays minus 20 decibels per decade.', set: { c: 3 } },
    { say: 'Quick check: read a gain G two decades above the corner frequency omega c.', show: 16 },
    { say: 'Right: minus 40 decibels, a ratio of 0.01. To sum up: l n solves for a time t, 20 log 10 turns a gain G into decibels, and 10 to the power of the decibels over 20 turns it back. In control, a gain margin of 6 decibels means the loop gain could double.', clear: true,
      show: { type: 'board', title: 'Summary', tex: S`t = -\tau\ln\frac{V}{V_0},\qquad G_{dB} = 20\log_{10}|G|,\qquad G = 10^{\,G_{dB}/20}`, html: S`×10 = 20 dB · ×2 ≈ 6 dB · ×0.707 ≈ −3 dB · −20 dB per decade` } },
  ],
};

const lnWalk = (V, frac, lnText, t) => [
  { type: 'text', html: S`<p>We use $t = -\tau\ln\frac{V}{V_0}$ from the worked example, with $\tau = 100$ ms and $V_0 = 24$ V.</p>` },
  { type: 'derive', colors: LN, steps: [
    { kind: 'sub', label: 'Values in', from: S`t = -\T{tau-x}{\tau}\,\ln\dfrac{\T{V-x}{V}}{\T{Vs-x}{V_0}}\qquad \tau = \T{tau-1}{100},\ V = \T{V-1}{${V}},\ V_0 = \T{Vs-1}{24}`,
      to: S`t = -\T{tau-1}{100}\,\ln\dfrac{\T{V-1}{${V}}}{\T{Vs-1}{24}}`, arrows: { 'tau-1': '', 'V-1': '', 'Vs-1': '' }, why: 'τ in ms gives t in ms.' },
    { kind: 'calc', label: 'The ratio', to: S`t = -100\,\ln ${frac}`, why: S`$${V} \div 24 = ${frac}$.` },
    { kind: 'calc', label: S`$\ln ${frac} \approx ${lnText}$`, to: S`t \approx -100\cdot(${lnText})`, why: 'Calculator; negative, because the ratio is below 1.' },
    { kind: 'calc', label: 'Minus times minus is plus', to: S`t \approx ${t}\text{ ms}`, why: S`Check: $24\,e^{-${t}/100} \approx ${V}$ V.` },
  ] },
];

export const assignments = [
  {
    id: 'ld-discharge-time',
    title: 'Problem 1 — How long does the discharge take?',
    difficulty: 'core',
    examples: ['logs-db'],
    statement: S`<p>A capacitor $C = 10\ \mu$F charged to $V_0 = 24$ V discharges through $R = 10\,\mathrm{k\Omega}$: $v(t) = V_0\,e^{-t/\tau}$, $\tau = RC$.</p>`,
    parts: [
      { label: '(a)', prompt: S`The time constant $\tau$ in ms.`, kind: 'numeric', answer: '100', tol: 0.001,
        hints: [S`$\tau = RC$ in base units.`, S`$10\,000\ \Omega\cdot 10\cdot 10^{-6}$ F.`, S`$\tau = 0.1$ s.`],
        walkthrough: [
          { type: 'text', html: S`<p>We multiply $R$ and $C$ in base units.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: S`$R\cdot C$`, from: S`\tau = RC`, to: S`\tau = 10\,000\cdot 0.00001 = 0.1\text{ s} = 100\text{ ms}`, why: S`$10\ \mu\text{F} = 0.00001$ F; ohm times farad is second.` },
          ] },
        ] },
      { label: '(b)', prompt: S`The time until the voltage has fallen to $2.4$ V, in ms.`, kind: 'numeric', answer: '100*log(10)', tol: 0.002,
        hints: [S`Set $24\,e^{-t/100} = 2.4$ and solve for $t$.`, S`Divide by $24$, take $\ln$ of both sides, multiply by $-100$: $t = -100\ln 0.1$.`, S`$\ln 0.1 \approx -2.3026$.`],
        walkthrough: lnWalk('2.4', '0.1', '-2.3026', '230.3') },
      { label: '(c)', prompt: S`The time until the voltage has halved (12 V), in ms.`, kind: 'numeric', answer: '100*log(2)', tol: 0.002,
        hints: [S`Same recipe with the target $12$ V.`, S`$t = -100\ln\frac{12}{24} = -100\ln 0.5$.`, S`$\ln 0.5 \approx -0.6931$.`],
        walkthrough: lnWalk('12', '0.5', '-0.6931', '69.31') },
    ],
  },
  {
    id: 'ld-gain-db',
    title: 'Problem 2 — Gains in decibels',
    difficulty: 'core',
    examples: ['logs-db'],
    statement: S`<p>Express each ratio in decibels. Use $\log_{10}2 \approx 0.301$ and the log rules, or a calculator.</p>`,
    parts: [
      { label: '(a)', prompt: S`An amplifier turns $10$ mV into $2$ V. Its voltage gain in dB.`, kind: 'numeric', answer: '20*log10(200)', tol: 0.002,
        hints: [S`First the ratio $G = \frac{v_{out}}{v_{in}}$ in the same units.`, S`$G = \frac{2}{0.01} = 200 = 2\cdot 100$; product rule.`, S`$20\,(\log_{10}2 + \log_{10}100) = 20\,(0.301 + 2)$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We find the ratio, then $20\log_{10}$ of it with the product rule.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: 'The ratio', from: S`G = \dfrac{2\text{ V}}{0.01\text{ V}}`, to: S`G = 200`, why: S`$10$ mV $= 0.01$ V.` },
            { kind: 'calc', label: S`$200 = 2\cdot 100$`, to: S`G_{dB} = 20\log_{10}(2\cdot 100)`, why: 'Split off the power of ten.' },
            { kind: 'expand', label: 'Product rule', to: S`G_{dB} = 20\,(\log_{10}2 + \log_{10}100)`, why: S`$\log(ab) = \log a + \log b$.` },
            { kind: 'calc', label: S`$0.301 + 2$`, to: S`G_{dB} \approx 20\cdot 2.301 \approx 46.0\text{ dB}`, why: S`$\log_{10}100 = 2$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`A voltage divider halves the voltage ($G = 0.5$). Its gain in dB.`, kind: 'numeric', answer: '20*log10(0.5)', tol: 0.002,
        hints: [S`A gain below 1 gives negative dB.`, S`Quotient rule: $\log_{10}0.5 = \log_{10}\frac{1}{2} = \log_{10}1 - \log_{10}2$.`, S`$20\,(0 - 0.301)$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We write $0.5$ as $\frac12$ and use the quotient rule.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: S`$0.5 = \frac{1}{2}$`, from: S`G_{dB} = 20\log_{10}0.5`, to: S`G_{dB} = 20\log_{10}\dfrac{1}{2}`, why: 'Same number.' },
            { kind: 'expand', label: 'Quotient rule', to: S`G_{dB} = 20\,(\log_{10}1 - \log_{10}2)`, why: S`$\log\frac{a}{b} = \log a - \log b$.` },
            { kind: 'calc', label: S`$\log_{10}1 = 0$`, to: S`G_{dB} \approx 20\,(0 - 0.301) \approx -6.02\text{ dB}`, why: S`$10^0 = 1$, so $\log_{10}1 = 0$.` },
          ] },
        ] },
      { label: '(c)', prompt: S`A power amplifier turns $4$ mW into $400$ mW. Its power gain in dB.`, kind: 'numeric', answer: '20', tol: 0.001,
        hints: [S`This is a power ratio: which factor, 10 or 20?`, S`$10\log_{10}\frac{P_2}{P_1}$ with $\frac{400}{4} = 100$.`, S`$10\cdot\log_{10}100 = 10\cdot 2$.`],
        walkthrough: [
          { type: 'text', html: S`<p>Power ratios use $10\log_{10}$.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: 'The ratio', from: S`\dfrac{P_2}{P_1} = \dfrac{400\text{ mW}}{4\text{ mW}}`, to: S`\dfrac{P_2}{P_1} = 100`, why: 'The milliwatts cancel.' },
            { kind: 'calc', label: S`$10\log_{10}100$`, to: S`10\log_{10}100 = 10\cdot 2 = 20\text{ dB}`, why: S`$\log_{10}10^2 = 2$.` },
          ] },
        ] },
    ],
  },
  {
    id: 'ld-db-to-ratio',
    title: 'Problem 3 — From decibels to ratios: Bode plots and gain margin',
    difficulty: 'core',
    examples: ['logs-db'],
    statement: S`<p>Convert decibels back to ratios with $G = 10^{\,G_{dB}/20}$. A first-order low-pass filter has its corner at $\omega_c = 200$ rad/s and falls $20$ dB per decade above it.</p>`,
    parts: [
      { label: '(a)', prompt: S`An amplifier has a gain of $34$ dB. The gain as a ratio.`, kind: 'numeric', answer: '10^1.7', tol: 0.003,
        hints: [S`Undo $20\log_{10}$: divide by 20, then 10 to that power.`, S`$G = 10^{34/20} = 10^{1.7}$.`, S`$10^{1.7} = 10\cdot 10^{0.7}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We use $G = 10^{\,G_{dB}/20}$.</p>` },
          { type: 'derive', colors: INV, steps: [
            { kind: 'sub', label: 'Value in', from: S`G = 10^{\,\T{dB-x}{G_{dB}}/20}\qquad G_{dB} = \T{dB-1}{34}`, to: S`G = 10^{\,\T{dB-1}{34}/20}`, arrows: { 'dB-1': '' }, why: 'The dB value goes into the exponent.' },
            { kind: 'calc', label: S`$34 \div 20 = 1.7$`, to: S`G = 10^{1.7}`, why: S`$34/20 = 1.7$.` },
            { kind: 'calc', label: S`$10^{1.7} = 10\cdot 10^{0.7}$`, to: S`G \approx 10\cdot 5.012 \approx 50.1`, why: S`$10^{0.7} \approx 5.012$. Check: $20\log_{10}50.1 \approx 34$ dB.` },
          ] },
        ] },
      { label: '(b)', prompt: S`A control loop has a gain margin of $6$ dB. By what factor could the loop gain grow before the loop becomes unstable?`, kind: 'numeric', answer: '10^0.3', tol: 0.005,
        hints: [S`A gain margin in dB is a ratio in dB: convert it back.`, S`$10^{6/20} = 10^{0.3}$.`, S`$10^{0.3} \approx 2$, because $\log_{10}2 \approx 0.301$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We convert $6$ dB to a ratio.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: S`$6 \div 20$`, from: S`G = 10^{6/20}`, to: S`G = 10^{0.3}`, why: S`$6/20 = 0.3$.` },
            { kind: 'calc', label: S`$10^{0.3}$`, to: S`G \approx 1.995 \approx 2`, why: 'So 6 dB ≈ a doubling.' },
          ] },
        ] },
      { label: '(c)', prompt: S`The filter's gain at $\omega = 20\,000$ rad/s, in dB.`, kind: 'numeric', answer: '-40', tol: 0.001,
        hints: [S`How many decades is it from 200 to 20 000 rad/s?`, S`$\frac{20\,000}{200} = 100 = 10^2$: two decades.`, S`$2\cdot(-20)$ dB.`],
        walkthrough: [
          { type: 'text', html: S`<p>We count decades and multiply by $-20$ dB per decade.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: 'Decades', from: S`\log_{10}\dfrac{20\,000}{200}`, to: S`\log_{10}100 = 2\text{ decades}`, why: 'One decade per factor of 10.' },
            { kind: 'calc', label: S`$\times(-20)$ dB per decade`, to: S`2\cdot(-20) = -40\text{ dB}`, why: 'The first-order slope.' },
          ] },
        ] },
      { label: '(d)', prompt: S`That gain as a ratio $|G|$.`, kind: 'numeric', answer: '0.01', tol: 0.001,
        hints: [S`Convert $-40$ dB back.`, S`$10^{-40/20} = 10^{-2}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We use $G = 10^{\,G_{dB}/20}$.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: S`$-40 \div 20$`, from: S`G = 10^{-40/20}`, to: S`G = 10^{-2}`, why: S`$-40/20 = -2$.` },
            { kind: 'calc', label: S`$10^{-2}$`, to: S`G = 0.01`, why: 'One hundredth of the input gets through.' },
          ] },
        ] },
    ],
  },
];
