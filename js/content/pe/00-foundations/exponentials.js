// Power Electronics chapter 0 — lesson exponentials: e^x, decay and rise, time constants, solving for t with ln.
// Numbers computed in the scratchpad (pe-foundations-a.py).
const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes), as in js/content/ee/03-thevenin.js.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const indV = (x, y) => `M${x} ${y}v10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10v10`;
const capV = (x, y) => `M${x} ${y}v25M${x - 12} ${y + 25}h24M${x - 12} ${y + 35}h24M${x} ${y + 35}v25`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
// one charging circuit: source, switch S, series R, then the storage part (capacitor or inductor) to the return wire
const charging = (ox, part, name) => `<path class="sch" d="M${ox + 50} 40V82M${ox + 50} 118V160H${ox + 200}M${ox + 50} 40H${ox + 70}M${ox + 70} 40L${ox + 96} 26M${ox + 100} 40H${ox + 120}M${ox + 180} 40H${ox + 200}V65M${ox + 200} 125V160"/>
  <circle class="sch" cx="${ox + 70}" cy="40" r="3"/><circle class="sch" cx="${ox + 100}" cy="40" r="3"/>
  <path class="sch" d="${resH(ox + 120, 40)} ${part === 'C' ? capV(ox + 200, 65) : indV(ox + 200, 65)}"/>${vsrc(ox + 50, 100)}
  ${txt(ox + 78, 20, 'S')}${txt(ox + 144, 24, 'R')}${txt(ox + 216, 100, name)}${txt(ox + 4, 104, 'V_s')}`;

const RCRL_SVG = `<svg viewBox="0 0 470 195" role="img" aria-label="Two charging circuits. Left: source V_s, switch S, resistor R and capacitor C, time constant tau = RC. Right: source V_s, switch S, resistor R and inductor L, time constant tau = L/R.">
  ${charging(0, 'C', 'C')}${charging(240, 'L', 'L')}
  ${txt(70, 188, 'τ = RC', 'sch-m')}${txt(306, 188, 'τ = L/R', 'sch-m')}
</svg>`;

const RISE = { xf: 1, xi: 2, Vs: 3, z: 4, n: 5, tau: 6, t: 7 };
const SOLVE = { v: 1, Vi: 2, e: 3, t: 4, tau: 5, m: 6, L: 7, s: 8 };

export const lesson = {
  id: 'exponentials',
  title: 'Exponentials and time constants',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Close a switch onto a resistor and a capacitor (or an inductor), and the voltage (or the current) does not jump: it moves fast at first, then ever more slowly towards its final value. The function behind every such curve is the exponential $e^{-t/\tau}$. This lesson draws it, gives the time constant $\tau$ its meaning (63 % after one $\tau$, settled after about $5\tau$) and turns the formula around with the natural logarithm to answer "how long until…?".</p>` },
    // 1
    { type: 'figure', svg: RCRL_SVG, caption: S`Lecture 2 and Exercise 1: an RC and an RL charging circuit. Their time constants are $\tau = RC$ and $\tau = L/R$.` },
    // 2
    { type: 'widget', name: 'plot', config: {
      title: S`$e^{x}$ and its mirror image $e^{-x}$`,
      functions: [{ expr: 'exp(x)', label: S`$e^{x}$` }, { expr: 'exp(-x)', label: S`$e^{-x}$`, dash: true }],
      points: [{ x: 0, y: 1, label: '1' }],
      xlim: [-3, 3], ylim: [0, 8],
      caption: S`$e \approx 2.718$. Both curves pass through $1$ at $x = 0$. $e^{x}$ grows faster and faster; $e^{-x}$ falls towards $0$ and never quite reaches it.`,
    } },
    // 3
    { type: 'table', head: ['Fact', 'Used for'], rows: [
      [S`$e^{0} = 1$`, S`the value at $t = 0$`],
      [S`$e^{-1} \approx 0.368$, so $1 - e^{-1} \approx 0.632$`, S`one time constant: $63\,\%$ of the way`],
      [S`$e^{-2} \approx 0.135$, $e^{-3} \approx 0.050$`, S`two and three time constants`],
      [S`$e^{-5} \approx 0.0067$`, S`five time constants: less than $1\,\%$ left, "settled"`],
      [S`$\ln(e^{a}) = a$`, S`the natural logarithm undoes $e$: gets $t$ out of the exponent`],
      [S`$\ln x < 0$ for $0 < x < 1$`, S`$\ln 0.5 \approx -0.693$, $\ln 0.1 \approx -2.303$`],
    ] },
    // 4
    { type: 'widget', name: 'plot', config: {
      title: 'Charge and discharge with the time constant τ',
      functions: [
        { expr: '12*(1-exp(-x./tau))', label: S`charge $V_s(1 - e^{-t/\tau})$` },
        { expr: '12*exp(-x./tau)', label: S`discharge $V_s\,e^{-t/\tau}$`, dash: true },
      ],
      params: { tau: { min: 0.02, max: 0.2, value: 0.1, step: 0.01, label: S`$\tau$ (s)` } },
      points: [{ x: 'tau', y: '12*(1-exp(-1))' }, { x: 'tau', y: '12*exp(-1)' }, { x: '5*tau', y: '12*(1-exp(-5))' }],
      xlim: [0, 1], ylim: [0, 13], xlabel: 't (s)', ylabel: 'v (V)',
      readout: S`$V_s = 12$ V. At $t = \tau = {{tau}}$ s the charge curve is at {{12*(1-exp(-1))}} V (63 %), the discharge curve at {{12*exp(-1)}} V (37 %). At $5\tau = {{5*tau}}$ s the charge curve is at {{12*(1-exp(-5))}} V.`,
    } },
    // 5
    { type: 'callout', kind: 'key', title: 'Time constant and the general form', html: S`<p>$\tau = RC$ for a resistor and a capacitor, $\tau = \frac{L}{R}$ for an inductor and a resistor (ohm times farad, and henry per ohm, are seconds). Every first-order transient has the form $$x(t) = x_f + (x_0 - x_f)\,e^{-t/\tau}$$ with the initial value $x_0$ and the final value $x_f$. After $\tau$ it has covered $63\,\%$ of the way from $x_0$ to $x_f$; after about $5\tau$ it is settled.</p>` },
    // 6
    { type: 'derive', symbolic: true, title: S`From the general form to the charging curve ($x_0 = 0$, $x_f = V_s$)`, colors: RISE, steps: [
      { kind: 'sub', label: S`Put in $x_0 = 0$ and $x_f = V_s$`,
        from: S`x(t) = \T{xf-1}{x_f} + (\T{xi-1}{x_0} - \T{xf-2}{x_f})\,e^{-t/\tau}\qquad x_0 = \T{z-1}{0},\ x_f = \T{Vs-1}{V_s}`,
        to: S`v(t) = \T{Vs-1}{V_s} + (\T{z-1}{0} - \T{Vs-2}{V_s})\,e^{-t/\tau}`, map: { 'Vs-1': ['Vs-1', 'Vs-2'] }, arrows: { 'z-1': 'x0 = 0', 'Vs-1': 'xf = Vs' },
        why: S`The capacitor starts empty ($x_0 = 0$) and ends at the source voltage ($x_f = V_s$). The final value appears twice, so $V_s$ goes into both places.` },
      { kind: 'calc', label: S`$0 - V_s = -V_s$`,
        from: S`v(t) = V_s + \T{n-1}{(0 - V_s)}\,e^{-t/\tau}`,
        to: S`v(t) = V_s + \T{n-1}{(-V_s)}\,e^{-t/\tau}`,
        why: S`Zero minus a number is minus that number.` },
      { kind: 'calc', label: S`$+(-a) = -a$`,
        from: S`v(t) = V_s + \T{n-1}{(-V_s)\,e^{-t/\tau}}`,
        to: S`v(t) = V_s - \T{n-1}{V_s\,e^{-t/\tau}}`,
        why: S`Adding a negative amount is the same as subtracting it.` },
      { kind: 'calc', label: S`Write $V_s$ as $V_s\cdot 1$`,
        from: S`v(t) = \T{Vs-1}{V_s} - V_s\,e^{-t/\tau}`,
        to: S`v(t) = \T{Vs-1}{V_s\cdot 1} - V_s\,e^{-t/\tau}`,
        why: S`Multiplying by $1$ changes nothing, but now both terms visibly contain the factor $V_s$.` },
      { kind: 'factor', label: S`Factor out $V_s$`,
        from: S`v(t) = \T{Vs-1}{V_s}\cdot 1 - \T{Vs-2}{V_s}\,e^{-t/\tau}`,
        to: S`v(t) = \T{Vs-1}{V_s}\,(1 - e^{-t/\tau})`, map: { 'Vs-2': ['Vs-1'] }, arrows: { 'Vs-2': 'pull out' },
        why: S`Both terms contain $V_s$. Pulling it out in front leaves what is left of each term inside the bracket: $1$ and $e^{-t/\tau}$.` },
    ] },
    // 7
    { type: 'derive', title: S`With numbers: $V_s = 12$ V, $\tau = 0.1$ s, after one time constant`, given: S`\T{Vs-0}{V_s} = 12\text{ V},\quad \T{tau-0}{\tau} = RC = 2000\ \Omega\cdot 0.000\,05\text{ F} = 0.1\text{ s}`, colors: RISE, steps: [
      { kind: 'sub', label: S`Put in $V_s$ and $\tau$`,
        from: S`v(t) = \T{Vs-x}{V_s}\,(1 - e^{-t/\T{tau-x}{\tau}})\qquad V_s = \T{Vs-1}{12},\ \tau = \T{tau-1}{0.1}`,
        to: S`v(t) = \T{Vs-1}{12}\,(1 - e^{-t/\T{tau-1}{0.1}})`, arrows: { 'Vs-1': 'Vs', 'tau-1': 'τ' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'sub', label: S`One time constant: $t = 0.1$ s`,
        from: S`v(t) = 12\,(1 - e^{-\T{t-x}{t}/0.1})\qquad t = \T{t-1}{0.1}`,
        to: S`v(0.1) = 12\,(1 - e^{-\T{t-1}{0.1}/0.1})`, arrows: { 't-1': 't' },
        why: S`$t = \tau$ is the moment the time constant describes.` },
      { kind: 'calc', label: S`$0.1 \div 0.1 = 1$`, to: S`v(0.1) = 12\,(1 - e^{-1})`, why: S`The exponent is $-\frac{\tau}{\tau} = -1$.` },
      { kind: 'calc', label: S`$e^{-1} \approx 0.368$`, to: S`v(0.1) \approx 12\,(1 - 0.368)`, why: 'Calculator, or the table.' },
      { kind: 'calc', label: S`$1 - 0.368$`, to: S`v(0.1) \approx 12\cdot 0.632`, why: S`$1 - 0.368 = 0.632$: $63.2\,\%$.` },
      { kind: 'calc', label: S`$12\cdot 0.632$`, to: S`v(0.1) \approx 7.58\text{ V}`, why: S`$63\,\%$ of the way from $0$ to $12$ V.` },
      { kind: 'check', label: S`The start: $t = 0$`, from: S`v(0) = 12\,(1 - e^{-0/0.1})`, to: S`12\,(1 - e^{0}) = 12\,(1 - 1) = 0\text{ V} = x_0\ \checkmark`,
        why: S`$e^{0} = 1$, so the curve starts at $0$ V, the initial value, as it must.` },
    ] },
    // 8
    { type: 'guided', title: 'Your turn: an RL circuit switched on', problem: S`An inductor $L = 30$ mH in series with $R = 6\ \Omega$ is switched onto $V_s = 24$ V at $t = 0$. The current starts at $0$ and ends at $I_f = \frac{V_s}{R}$ (the charged inductor is a plain wire): $i(t) = I_f\,(1 - e^{-t/\tau})$ with $\tau = \frac{L}{R}$.`, steps: [
      { prompt: S`The time constant $\tau = \frac{L}{R}$, in ms:`, ask: { kind: 'numeric', answer: '5', label: 'τ (ms) =' }, hint: S`$L = 0.03$ H; $\frac{0.03}{6}$ s.`, reveal: S`$\tau = \frac{0.03\text{ H}}{6\ \Omega} = 0.005$ s $= 5$ ms.` },
      { prompt: S`The final current $I_f = \frac{V_s}{R}$, in A:`, ask: { kind: 'numeric', answer: '4', label: 'If (A) =' }, hint: S`$\frac{24}{6}$.`, reveal: S`$I_f = \frac{24\text{ V}}{6\ \Omega} = 4$ A.` },
      { prompt: 'So the current is:', show: S`$i(t) = 4\,(1 - e^{-t/0.005})$ A` },
      { prompt: S`At $t = 10$ ms: the exponent $-\frac{t}{\tau}$ is`, ask: { kind: 'numeric', answer: '-2', label: '−t/τ =' }, hint: S`$\frac{0.010}{0.005} = 2$, with the minus sign.`, reveal: S`$-\frac{0.010}{0.005} = -2$: two time constants.` },
      { prompt: S`The current $i(10\text{ ms})$ in A ($e^{-2} \approx 0.135$):`, ask: { kind: 'numeric', answer: '4*(1-exp(-2))', tol: 0.01, label: 'i (A) =' }, hint: S`$4\,(1 - 0.135)$.`, reveal: S`$i = 4\,(1 - 0.135) = 4\cdot 0.865 \approx 3.46$ A.` },
      { prompt: S`When is the transient settled ($5\tau$), in ms?`, ask: { kind: 'numeric', answer: '25', label: '5τ (ms) =' }, hint: S`$5\cdot 5$ ms.`, reveal: S`$5\tau = 25$ ms; then $i \approx 4\,(1 - 0.0067) \approx 3.97$ A.` },
    ], finale: S`Same recipe as the capacitor: the time constant, the final value, then put the time into $1 - e^{-t/\tau}$.` },
    // 9
    { type: 'derive', symbolic: true, title: S`How long until…? Solve $v = V_0\,e^{-t/\tau}$ for the time $t$`, colors: SOLVE, steps: [
      { kind: 'both', label: S`Both sides $\div V_0$`,
        from: S`\T{v-1}{v} = \T{Vi-1}{V_0}\,\T{e-1}{e^{-t/\tau}}`,
        to: S`\frac{\T{v-1}{v}}{\T{Vi-2}{V_0}} = \frac{\T{Vi-1}{V_0}\,\T{e-1}{e^{-t/\tau}}}{\T{Vi-3}{V_0}}`,
        why: S`The exponential is multiplied by $V_0$. Dividing both sides by $V_0$ will leave it alone.` },
      { kind: 'cancel', label: S`$\frac{V_0}{V_0} = 1$`,
        to: S`\frac{\T{v-1}{v}}{\T{Vi-2}{V_0}} = \T{e-1}{e^{-t/\tau}}`,
        why: S`On the right, $V_0$ on top and underneath divide to $1$.` },
      { kind: 'both', label: S`$\ln$ of both sides`,
        to: S`\ln\frac{\T{v-1}{v}}{\T{Vi-2}{V_0}} = \ln\T{e-1}{e^{-t/\tau}}`,
        why: S`The unknown $t$ is in the exponent. The natural logarithm undoes $e$, so we take $\ln$ of both sides.` },
      { kind: 'calc', label: S`$\ln(e^{a}) = a$`,
        from: S`\ln\frac{v}{V_0} = \T{L-1}{\ln e^{-t/\tau}}`,
        to: S`\ln\frac{v}{V_0} = \T{L-1}{-\frac{t}{\tau}}`,
        why: S`$\ln$ of $e$ to a power gives the power back: here $a = -\frac{t}{\tau}$.` },
      { kind: 'both', label: S`Both sides $\times(-\tau)$`,
        from: S`\ln\frac{v}{V_0} = -\frac{\T{t-1}{t}}{\tau}`,
        to: S`\T{m-1}{-\tau}\cdot\ln\frac{v}{V_0} = -\frac{\T{t-1}{t}}{\tau}\cdot(\T{m-2}{-\tau})`,
        why: S`$t$ is divided by $\tau$ and carries a minus sign. Multiplying both sides by $-\tau$ undoes both.` },
      { kind: 'calc', label: 'Minus times minus is plus',
        from: S`-\tau\ln\frac{v}{V_0} = \T{s-1}{-\frac{t}{\tau}\cdot(-\tau)}`,
        to: S`-\tau\ln\frac{v}{V_0} = \T{s-1}{\frac{t}{\tau}\cdot\tau}`,
        why: S`$(-a)\cdot(-b) = a\cdot b$.` },
      { kind: 'cancel', label: S`$\frac{\tau}{\tau} = 1$`,
        from: S`-\tau\ln\frac{v}{V_0} = \frac{\T{t-1}{t}}{\T{c-1}{\tau}}\cdot\T{c-2}{\tau}`,
        to: S`-\tau\ln\frac{v}{V_0} = \T{t-1}{t}`,
        why: S`Divided by $\tau$ and multiplied by $\tau$ is $1$; $t$ stands alone.` },
      { kind: 'result', label: 'Read it from right to left',
        to: S`\T{t-1}{t} = -\tau\ln\frac{v}{V_0}`, arrows: { 't-1': 'swap sides' },
        why: S`Since $v < V_0$, $\frac{v}{V_0} < 1$ and its $\ln$ is negative: the minus in front makes $t$ positive.` },
    ] },
    // 10
    { type: 'derive', title: S`With numbers: a $400$ V DC link and its bleeder resistor`, given: S`\T{Vi-0}{V_0} = 400\text{ V},\quad \T{v-0}{v} = 50\text{ V},\quad \T{tau-0}{\tau} = RC = 50\,000\ \Omega\cdot 0.001\text{ F} = 50\text{ s}`, colors: SOLVE, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`t = -\T{tau-x}{\tau}\ln\frac{\T{v-x}{v}}{\T{Vi-x}{V_0}}\qquad \tau = \T{tau-1}{50},\ v = \T{v-1}{50},\ V_0 = \T{Vi-1}{400}`,
        to: S`t = -\T{tau-1}{50}\cdot\ln\frac{\T{v-1}{50}}{\T{Vi-1}{400}}`, arrows: { 'tau-1': 'τ', 'v-1': 'v', 'Vi-1': 'V0' },
        why: S`A $1$ mF DC-link capacitor charged to $400$ V discharges through a $50\ \mathrm{k\Omega}$ bleeder resistor. When is it down to a safe $50$ V?` },
      { kind: 'calc', label: S`$50 \div 400$`, to: S`t = -50\cdot\ln 0.125`, why: S`$\frac{50}{400} = 0.125$; the volts cancel.` },
      { kind: 'calc', label: S`$\ln 0.125 \approx -2.079$`, to: S`t \approx -50\cdot(-2.079)`, why: 'Calculator. The logarithm of a number below 1 is negative.' },
      { kind: 'calc', label: S`$-50\cdot(-2.079)$`, to: S`t \approx 104\text{ s}`, why: S`Minus times minus is plus: $50\cdot 2.079 \approx 104$ s, almost two minutes.` },
      { kind: 'check', label: 'Put the answer back in',
        from: S`v = 400\,e^{-\T{t-x}{t}/50}\qquad t = \T{t-1}{104}`,
        to: S`400\,e^{-\T{t-1}{104}/50} = 400\,e^{-2.08} \approx 50\text{ V}\ \checkmark`, arrows: { 't-1': '' },
        why: S`$e^{-2.08} \approx 0.125$, and $400\cdot 0.125 = 50$ V.` },
    ] },
    // 11
    { type: 'guided', title: 'Your turn: when is the DC link safe?', problem: S`A DC-link capacitor $C = 2$ mF is charged to $V_0 = 600$ V and discharges through a bleeder resistor $R = 10\ \mathrm{k\Omega}$: $v = V_0\,e^{-t/\tau}$. When has it fallen to $60$ V?`, steps: [
      { prompt: S`The time constant $\tau = RC$, in s:`, ask: { kind: 'numeric', answer: '20', label: 'τ (s) =' }, hint: S`$10\,000\ \Omega\cdot 0.002$ F.`, reveal: S`$\tau = 10\,000\cdot 0.002 = 20$ s.` },
      { prompt: 'The rearranged formula from the worked example:', show: S`$t = -\tau\,\ln\dfrac{v}{V_0}$` },
      { prompt: S`The ratio $\frac{v}{V_0}$:`, ask: { kind: 'numeric', answer: '0.1', label: 'v/V0 =' }, hint: S`$\frac{60}{600}$.`, reveal: S`$\frac{60}{600} = 0.1$.` },
      { prompt: S`$\ln 0.1$ (calculator):`, ask: { kind: 'numeric', answer: 'log(0.1)', tol: 0.01, label: 'ln 0.1 =' }, hint: S`Below 1, so negative.`, reveal: S`$\ln 0.1 \approx -2.303$.` },
      { prompt: S`The time $t = -\tau\ln\frac{v}{V_0}$, in s:`, ask: { kind: 'numeric', answer: '-20*log(0.1)', tol: 0.01, label: 't (s) =' }, hint: S`$-20\cdot(-2.303)$.`, reveal: S`$t \approx -20\cdot(-2.303) \approx 46.1$ s.` },
    ], finale: S`Divide, take $\ln$, multiply: about $46$ s, a bit more than two time constants ($e^{-2.3} \approx 0.1$).` },
    // 12
    { type: 'quiz', question: S`A converter's RL filter has the time constant $\tau = 2$ ms. After about how long is a switching transient practically finished?`,
      choices: ['2 ms', '5 ms', '10 ms', '63 ms'], answer: 2,
      explain: S`About $5\tau = 5\cdot 2 = 10$ ms: then $e^{-5} \approx 0.0067$, less than $1\,\%$ of the change is left. After one $\tau = 2$ ms only $63\,\%$ is done.` },
  ],
  lecture: [
    { say: 'Close the switch S, and the capacitor C charges through the resistor R. Its voltage does not jump: it climbs fast at first, then ever more slowly. Every switching circuit does this, and one function describes it: the exponential.', show: 1 },
    { say: 'Here is e to the x, where e is about 2.718. It passes through 1 at x equal to 0 and then grows faster and faster. Its mirror image, e to the minus x, starts at 1 and falls towards 0, but never quite reaches it.', clear: true, show: 2 },
    { say: 'A few values do almost all the work. e to the 0 is 1. e to the minus 1 is about 0.368, and e to the minus 5 is less than 0.007. And the natural logarithm, l n, undoes e.', clear: true, show: 3 },
    { say: 'In a circuit, the exponent is minus the time t divided by the time constant tau. The rising curve is the source voltage V s times, 1 minus e to the minus t over tau. The falling curve is the source voltage V s times e to the minus t over tau. Here the time constant tau is 0.1 seconds.', clear: true, show: 4 },
    { say: 'After one time constant tau, the rising curve has covered 63 percent of the way, because 1 minus 0.368 is 0.632. Make the time constant tau half as long, and everything happens twice as fast.', set: { tau: 0.05 } },
    { say: 'After five time constants, e to the minus 5 is less than 1 percent: engineers call the transient settled.',
      write: S`5\tau:\quad e^{-5} \approx 0.0067 < 1\,\%` },
    { say: 'Which time constant tau? For a resistor R and a capacitor C, it is the resistance R times the capacitance C. For an inductor L and a resistor R, it is the inductance L divided by the resistance R.', clear: true,
      show: { type: 'board', title: 'Time constant', tex: S`\tau = R\,C\qquad\qquad \tau = \frac{L}{R}` } },
    { say: 'Example: a resistance R of 2 kilo-ohms and a capacitance C of 50 microfarads. In base units, 2000 ohms times 0.00005 farads is 0.1 seconds. Ohms times farads is seconds.',
      write: S`\tau = 2\ \text{k}\Omega\cdot 50\ \mu\text{F} = 2000\ \Omega\cdot 0.000\,05\ \text{F} = 0.1\ \text{s}` },
    { say: 'One formula covers every case. The quantity x of t is equal to its final value x f, plus the initial value x 0 minus the final value x f, times e to the minus t over tau.', clear: true,
      show: { type: 'board', title: 'The general form', tex: S`x(t) = x_f + (x_0 - x_f)\,e^{-t/\tau}` } },
    { say: 'At time t equal to 0, e to the 0 is 1. The final value x f, plus the initial value x 0 minus the final value x f, leaves the initial value x 0. So the formula starts where it should.',
      write: S`x(0) = x_f + (x_0 - x_f)\cdot 1 = x_f + x_0 - x_f = x_0` },
    { say: 'Now the charging capacitor. It starts empty, so the initial value x 0 is 0, and it ends at the source voltage V s, so the final value x f is the source voltage V s. Substitute both.', clear: true, show: 6, step: 0,
      moves: { 'z-1': '0 takes the place of the initial value x 0.', 'Vs-1': 'And the source voltage V s takes the place of the final value x f, in both places.' } },
    { say: '0 minus the source voltage V s is minus the source voltage V s.', step: 1 },
    { say: 'Adding minus the source voltage V s, times e to the minus t over tau, is the same as subtracting it.', step: 2 },
    { say: 'Write the first source voltage V s as V s times 1. That changes nothing, but now both terms visibly contain the source voltage V s.', step: 3 },
    { say: 'Factor out the source voltage V s.', step: 4,
      moves: { 'Vs-2': 'The second source voltage V s slides to the front and joins the first, leaving 1 minus e to the minus t over tau in the bracket.' } },
    { say: 'With numbers: a source voltage V s of 12 volts, and the time constant tau of 0.1 seconds from before.', show: 7, step: 0,
      moves: { 'Vs-1': '12 takes the place of the source voltage V s.', 'tau-1': 'And 0.1 takes the place of the time constant tau.' } },
    { say: 'After one time constant, the time t is 0.1 seconds.', step: 1,
      moves: { 't-1': '0.1 takes the place of the time t in the exponent.' } },
    { say: '0.1 divided by 0.1 is 1, so the exponent is minus 1.', step: 2 },
    { say: 'e to the minus 1 is about 0.368.', step: 3 },
    { say: '1 minus 0.368 is 0.632.', step: 4 },
    { say: '12 times 0.632 is about 7.58 volts: 63 percent of the way to 12 volts.', step: 5 },
    { say: 'Check the start: at time t equal to 0, e to the 0 is 1, 1 minus 1 is 0, and the voltage v starts at 0 volts, the initial value.', step: 6 },
    { say: 'Your turn: an inductor L switched on through a resistor R. Same recipe: the time constant tau, the final current, then the current at a given time.', clear: true, show: 8 },
    { say: 'Right: about 3.46 amps after two time constants. Now a capacitor discharging from the initial voltage V 0 towards a final value of 0. Put that into the general form: 0, plus the initial voltage V 0 minus 0, times e to the minus t over tau, which is the initial voltage V 0 times e to the minus t over tau.', clear: true,
      show: { type: 'board', title: 'Discharge', tex: S`v = 0 + (V_0 - 0)\,e^{-t/\tau} = 0 + V_0\,e^{-t/\tau} = V_0\,e^{-t/\tau}` } },
    { say: 'How long until the voltage v has fallen to a given value? Get the time t out of the exponent. First divide both sides by the initial voltage V 0.', clear: true, show: 9, step: 0 },
    { say: 'On the right, the initial voltage V 0 over V 0 is 1, and the exponential is left alone.', step: 1 },
    { say: 'The natural logarithm undoes e, so take l n of both sides.', step: 2 },
    { say: 'l n of e to a power gives the power back. So l n of the voltage v over the initial voltage V 0 is equal to minus the time t over the time constant tau.', step: 3 },
    { say: 'The time t is divided by the time constant tau and carries a minus sign. Multiply both sides by minus tau.', step: 4 },
    { say: 'On the right, minus times minus is plus.', step: 5 },
    { say: 'The time constant tau over tau is 1, and the time t stands alone.', step: 6 },
    { say: 'Read it from right to left.', step: 7,
      moves: { 't-1': 'The time t crosses to the left: the time t is equal to minus the time constant tau, times l n of the voltage v over the initial voltage V 0.' } },
    { say: 'With numbers: a 1 millifarad D C link capacitor at 400 volts, with a 50 kilo-ohm bleeder resistor, so the time constant tau is 50 seconds. When is it down to a safe 50 volts?', clear: true, show: 10, step: 0,
      moves: { 'tau-1': '50 takes the place of the time constant tau.', 'v-1': '50 volts goes on top, in place of the voltage v.', 'Vi-1': 'And 400 volts goes underneath, in place of the initial voltage V 0.' } },
    { say: '50 divided by 400 is 0.125.', step: 1 },
    { say: 'l n of 0.125 is about minus 2.079: the logarithm of a number below 1 is negative.', step: 2 },
    { say: 'Minus 50 times minus 2.079 is about 104 seconds: almost two minutes before it is safe to touch.', step: 3 },
    { say: 'Check: put the time back in.', step: 4,
      moves: { 't-1': 'The time t of 104 seconds slides into the exponent. 400 times e to the minus 2.08 is about 50 volts.' } },
    { say: 'Your turn: a bigger link with its own bleeder. Divide, take l n, and multiply, one step at a time.', clear: true, show: 11 },
    { say: 'Right: about 46 seconds. A quick one on the time constant.', clear: true, show: 12 },
    { say: 'Right: five time constants, 10 milliseconds. To sum up: the time constant tau is R C or L over R, one tau covers 63 percent, five tau is settled, and l n gets the time t out of the exponent.', clear: true,
      show: { type: 'board', title: 'Exponentials', tex: S`x(t) = x_f + (x_0 - x_f)\,e^{-t/\tau},\qquad t = -\tau\ln\frac{v}{V_0}`, html: S`$\tau = RC$ or $L/R$ · $\tau$: 63 % · $5\tau$: settled` } },
  ],
};

const walk = (intro, steps, colors) => [{ type: 'text', html: intro }, { type: 'derive', colors, steps }];

export const assignments = [
  {
    id: 'pf-rc-charge',
    title: 'Problem 3 — RC charging and the 63 % point',
    difficulty: 'core',
    examples: ['exponentials'],
    statement: S`<p>An empty capacitor $C = 50\ \mu$F is charged from $V_s = 15$ V through $R = 4\ \mathrm{k\Omega}$, starting at $t = 0$: $v(t) = V_s\,(1 - e^{-t/\tau})$ with $\tau = RC$.</p>`,
    parts: [
      { label: '(a)', prompt: S`The time constant $\tau$, in ms.`, kind: 'numeric', answer: '200', tol: 0.001,
        hints: [S`$\tau = RC$ in base units.`, S`$R = 4000\ \Omega$, $C = 0.000\,05$ F.`, S`$\tau = 4000\cdot 0.000\,05$ s.`],
        walkthrough: walk(S`<p>We put both values into $\tau = RC$ in base units.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{4000},\ C = \T{C-1}{0.000\,05}`, to: S`\tau = \T{R-1}{4000}\cdot\T{C-1}{0.000\,05}`, arrows: { 'R-1': '', 'C-1': '' }, why: S`kilo is $1000$, micro is $0.000\,001$.` },
          { kind: 'calc', label: 'Multiply', to: S`\tau = 0.2\text{ s} = 200\text{ ms}`, why: 'Ohm times farad is second.' },
        ], { R: 1, C: 2 }) },
      { label: '(b)', prompt: S`The voltage after one time constant, in V.`, kind: 'numeric', answer: '15*(1-exp(-1))', tol: 0.005,
        hints: [S`At $t = \tau$ the exponent is $-1$.`, S`$v(\tau) = 15\,(1 - e^{-1})$ and $e^{-1} \approx 0.368$.`, S`$15\cdot 0.632$.`],
        walkthrough: walk(S`<p>We put $t = \tau$ into the charging curve.</p>`, [
          { kind: 'sub', label: S`$t = \tau$`, from: S`v = 15\,(1 - e^{-t/\tau})`, to: S`v(\tau) = 15\,(1 - e^{-\tau/\tau})`, why: S`One time constant.` },
          { kind: 'calc', label: S`$\tau/\tau = 1$`, to: S`v(\tau) = 15\,(1 - e^{-1})`, why: 'The exponent is minus 1.' },
          { kind: 'calc', label: S`$e^{-1} \approx 0.368$`, to: S`v(\tau) \approx 15\cdot 0.632 \approx 9.48\text{ V}`, why: S`$1 - 0.368 = 0.632$: $63\,\%$ of $15$ V.` },
        ]) },
      { label: '(c)', prompt: S`The voltage at $t = 0.6$ s, in V.`, kind: 'numeric', answer: '15*(1-exp(-3))', tol: 0.005,
        hints: [S`How many time constants is $0.6$ s?`, S`$\frac{0.6}{0.2} = 3$, so $v = 15\,(1 - e^{-3})$.`, S`$e^{-3} \approx 0.050$.`],
        walkthrough: walk(S`<p>We put $t = 0.6$ s and $\tau = 0.2$ s into the charging curve.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`v(t) = 15\,(1 - e^{-\T{t-x}{t}/0.2})\qquad t = \T{t-1}{0.6}`, to: S`v = 15\,(1 - e^{-\T{t-1}{0.6}/0.2})`, arrows: { 't-1': '' }, why: 'Time in seconds, like τ.' },
          { kind: 'calc', label: S`$0.6 \div 0.2 = 3$`, to: S`v = 15\,(1 - e^{-3})`, why: 'Three time constants.' },
          { kind: 'calc', label: S`$e^{-3} \approx 0.0498$`, to: S`v \approx 15\cdot 0.9502 \approx 14.25\text{ V}`, why: S`$95\,\%$ of the way.` },
        ], { t: 1 }) },
      { label: '(d)', prompt: S`After how many seconds is the charging practically finished ($5\tau$)?`, kind: 'numeric', answer: '1', tol: 0.001,
        hints: [S`Settled means five time constants.`, S`$5\cdot 0.2$ s.`],
        walkthrough: walk(S`<p>Five time constants.</p>`, [
          { kind: 'calc', label: S`$5\tau$`, from: S`5\,\tau = 5\cdot 0.2\text{ s}`, to: S`5\,\tau = 1\text{ s}`, why: S`Then $v = 15\,(1 - e^{-5}) \approx 14.9$ V, within $1\,\%$ of $15$ V.` },
        ]) },
    ],
  },
  {
    id: 'pf-bleeder',
    title: 'Problem 4 — How long until the DC link is safe?',
    difficulty: 'core',
    examples: ['exponentials'],
    statement: S`<p>A DC-link capacitor $C = 0.5$ mF charged to $V_0 = 800$ V discharges through a bleeder resistor $R = 40\ \mathrm{k\Omega}$: $v = V_0\,e^{-t/\tau}$ with $\tau = RC$. The link counts as safe below $50$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`The time constant $\tau$, in s.`, kind: 'numeric', answer: '20', tol: 0.001,
        hints: [S`$\tau = RC$ in base units.`, S`$R = 40\,000\ \Omega$, $C = 0.0005$ F.`, S`$40\,000\cdot 0.0005$.`],
        walkthrough: walk(S`<p>We multiply $R$ and $C$ in base units.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{40\,000},\ C = \T{C-1}{0.0005}`, to: S`\tau = \T{R-1}{40\,000}\cdot\T{C-1}{0.0005}`, arrows: { 'R-1': '', 'C-1': '' }, why: S`$0.5$ mF $= 0.0005$ F.` },
          { kind: 'calc', label: 'Multiply', to: S`\tau = 20\text{ s}`, why: 'Ohm times farad is second.' },
        ], { R: 1, C: 2 }) },
      { label: '(b)', prompt: S`The time until the link is down to $50$ V, in s.`, kind: 'numeric', answer: '-20*log(50/800)', tol: 0.005,
        hints: [S`Rearrange $v = V_0\,e^{-t/\tau}$ for $t$ as in the worked example.`, S`$t = -\tau\ln\frac{v}{V_0}$.`, S`$t = -20\cdot\ln\frac{50}{800} = -20\cdot\ln 0.0625$.`],
        walkthrough: walk(S`<p>The worked example rearranged $v = V_0\,e^{-t/\tau}$ (divide by $V_0$, take $\ln$, $\ln e^{a} = a$, multiply by $-\tau$) to $t = -\tau\ln\frac{v}{V_0}$. We put in the values.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`t = -\T{tau-x}{\tau}\ln\frac{\T{v-x}{v}}{\T{Vi-x}{V_0}}\qquad \tau = \T{tau-1}{20},\ v = \T{v-1}{50},\ V_0 = \T{Vi-1}{800}`, to: S`t = -\T{tau-1}{20}\cdot\ln\frac{\T{v-1}{50}}{\T{Vi-1}{800}}`, arrows: { 'tau-1': '', 'v-1': '', 'Vi-1': '' }, why: 'Each number replaces its symbol.' },
          { kind: 'calc', label: S`$50 \div 800$`, to: S`t = -20\cdot\ln 0.0625`, why: S`$\frac{50}{800} = 0.0625$.` },
          { kind: 'calc', label: S`$\ln 0.0625 \approx -2.773$`, to: S`t \approx -20\cdot(-2.773)`, why: 'Below 1, so negative.' },
          { kind: 'calc', label: 'Minus times minus', to: S`t \approx 55.5\text{ s}`, why: S`Check: $800\,e^{-55.5/20} = 800\,e^{-2.77} \approx 50$ V.` },
        ], SOLVE) },
      { label: '(c)', prompt: S`The voltage left after $5\tau$, in V.`, kind: 'numeric', answer: '800*exp(-5)', tol: 0.005,
        hints: [S`At $t = 5\tau$ the exponent is $-5$.`, S`$v = 800\,e^{-5}$ and $e^{-5} \approx 0.0067$.`],
        walkthrough: walk(S`<p>We put $t = 5\tau$ into the discharge curve.</p>`, [
          { kind: 'sub', label: S`$t = 5\tau$`, from: S`v = 800\,e^{-t/\tau}`, to: S`v = 800\,e^{-5\tau/\tau} = 800\,e^{-5}`, why: S`$\frac{5\tau}{\tau} = 5$.` },
          { kind: 'calc', label: S`$e^{-5} \approx 0.006\,74$`, to: S`v \approx 800\cdot 0.006\,74 \approx 5.39\text{ V}`, why: S`Less than $1\,\%$ of $800$ V is left: settled.` },
        ]) },
    ],
  },
];
