// Chapter 0 lesson: Quantities, units and rearranging formulas. Exports the lesson and its assignment(s).
// Numbers checked with python3 (τ = 2 kΩ · 50 µF = 0.1 s, 230² / 1150 = 46 Ω, …).

const S = String.raw;

// A heater on the mains: source, one resistor, the current I round the loop (.pefig classes).
const HEATER_SVG = S`<svg viewBox="0 0 420 190" role="img" aria-label="A 230 volt AC source on the left drives a current I clockwise through a heater resistor R on the right, rated 1150 watts.">
  <path class="sch" d="M60 75 V30 H320 V65 M320 125 V160 H60 V115"/>
  <rect class="sch" x="310" y="65" width="20" height="60"/>
  <circle class="sch" cx="60" cy="95" r="20"/>
  <path class="sch" d="M48 95 q6 -10 12 0 t12 0"/>
  <text class="sch-t" x="2" y="99">230 V</text>
  <text class="sch-t" x="342" y="90">R</text>
  <text class="sch-t" x="342" y="112">1150 W</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M160 44 H196"/><polygon class="fa" points="196,39 206,44 196,49"/>
  <text class="ca" x="176" y="64" style="font-size:14px">I</text>
</svg>`;

const TAU = { R: 1, C: 2, k: 3, u: 4, a: 1, b: 2, p: 3, q: 4, n: 5, e: 6 };
const PVI = { P: 1, V: 2, I: 3 };
const PVR = { P: 1, V: 2, R: 3 };

export const lesson = {
  id: 'units-algebra',
  title: 'Quantities, units and rearranging formulas',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Every circuit calculation uses the same handful of quantities. A source pushes with a <b>voltage</b> $V$ (volts), a <b>current</b> $I$ (amperes) flows round the loop, a resistor opposes it with its <b>resistance</b> $R$ (ohms), and energy is delivered at a rate called <b>power</b> $P$ (watts). Power multiplied by time is <b>energy</b> $E$ (joules). The heater below is the example of this lesson: from its two rated numbers you will find its current and its resistance.</p>` },
    // 1
    { type: 'figure', svg: HEATER_SVG, caption: S`A heater on the $230$ V mains, rated $1150$ W. What current does it draw, and what is its resistance?` },
    // 2
    { type: 'table', head: ['Quantity', 'Symbol', 'Unit', 'Formula'], rows: [
      ['voltage', S`$V$ (or $U$)`, S`volt, $\mathrm V$`, S`$V = R\,I$ (Ohm)`],
      ['current', S`$I$`, S`ampere, $\mathrm A$`, S`$I = V/R$`],
      ['resistance', S`$R$`, S`ohm, $\Omega$`, S`$R = V/I$, so $\Omega = \mathrm V/\mathrm A$`],
      ['power', S`$P$`, S`watt, $\mathrm W$`, S`$P = V\,I$, so $\mathrm W = \mathrm V\cdot\mathrm A$`],
      ['energy', S`$E$ (or $W$)`, S`joule, $\mathrm J$`, S`$E = P\,t$, so $\mathrm J = \mathrm W\cdot\mathrm s$`],
      ['energy (billing)', S`$E$`, S`kilowatt-hour, $\mathrm{kWh}$`, S`$1\,\mathrm{kWh} = 1000\,\mathrm W\cdot 3600\,\mathrm s = 3.6\times 10^{6}\,\mathrm J$`],
    ] },
    // 3
    { type: 'text', html: S`<p>Real components come with <b>prefixes</b>: a $2\,\mathrm{k\Omega}$ resistor, a $5$ mH coil, a $50\,\mu$F capacitor, a $2$ MW generator. A prefix is a power of ten. <b>Before you calculate, replace every prefix by its power of ten</b> (convert to base units); then the answer comes out in base units too. Numbers written as $a\times 10^{n}$ are in <b>scientific notation</b>.</p>` },
    // 4
    { type: 'table', head: ['Prefix', 'Name', 'Power of ten', 'Example'], rows: [
      [S`$\mu$`, 'micro', S`$10^{-6}$ (a millionth)`, S`$50\,\mu\mathrm F = 50\times 10^{-6}\,\mathrm F = 0.00005\,\mathrm F$`],
      [S`$\mathrm m$`, 'milli', S`$10^{-3}$ (a thousandth)`, S`$5\,\mathrm{mH} = 5\times 10^{-3}\,\mathrm H = 0.005\,\mathrm H$`],
      [S`$\mathrm k$`, 'kilo', S`$10^{3}$ (a thousand)`, S`$2\,\mathrm{k\Omega} = 2\times 10^{3}\,\Omega = 2000\,\Omega$`],
      [S`$\mathrm M$`, 'mega', S`$10^{6}$ (a million)`, S`$2\,\mathrm{MW} = 2\times 10^{6}\,\mathrm W$`],
    ] },
    // 5
    { type: 'refresher', title: 'Refresher: multiplying powers of ten', html: S`<p>To multiply powers of ten, <b>add the exponents</b>: $10^{a}\cdot 10^{b} = 10^{a+b}$. Example: $10^{3}\cdot 10^{-6} = 10^{3+(-6)} = 10^{-3}$. To divide, subtract them: $\dfrac{10^{a}}{10^{b}} = 10^{a-b}$. In a product the order does not matter, so collect the plain numbers and the powers of ten separately: $(2\times 10^{3})(50\times 10^{-6}) = (2\cdot 50)\times(10^{3}\cdot 10^{-6})$.</p>` },
    // 6
    { type: 'derive', title: S`Prefixes first: the time constant $\tau = R\,C$ of $R = 2\,\mathrm{k\Omega}$ and $C = 50\,\mu\mathrm F$`, given: S`\T{R-0}{R} = 2\,\mathrm{k\Omega},\quad \T{C-0}{C} = 50\,\mu\mathrm F`, colors: TAU, steps: [
      { kind: 'sub', label: 'Prefixes become powers of ten', from: S`R = 2\,\T{k-1}{\mathrm k}\Omega,\qquad C = 50\,\T{u-1}{\mu}\mathrm F`, to: S`R = 2\times\T{k-1}{10^{3}}\,\Omega,\qquad C = 50\times\T{u-1}{10^{-6}}\,\mathrm F`, arrows: { 'k-1': 'k = 10³', 'u-1': 'µ = 10⁻⁶' },
        why: S`Kilo means a thousand, $10^{3}$; micro means a millionth, $10^{-6}$. Now both values are in base units: ohms and farads.` },
      { kind: 'sub', label: S`Put both into $\tau = R\,C$`, from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{2\times 10^{3}},\ C = \T{C-1}{50\times 10^{-6}}`, to: S`\tau = (\T{R-1}{2\times 10^{3}})(\T{C-1}{50\times 10^{-6}})`, arrows: { 'R-1': 'R', 'C-1': 'C' },
        why: S`The time constant of a resistor and a capacitor is their product (you will meet it with capacitor charging). Each value replaces its letter.` },
      { kind: 'calc', label: 'Collect numbers and powers of ten', from: S`\tau = (\T{a-1}{2}\times\T{p-1}{10^{3}})(\T{b-1}{50}\times\T{q-1}{10^{-6}})`, to: S`\tau = (\T{a-1}{2}\cdot\T{b-1}{50})\times(\T{p-1}{10^{3}}\cdot\T{q-1}{10^{-6}})`, arrows: { 'b-1': 'numbers together', 'p-1': 'powers together' },
        why: S`Everything here is multiplied, and in a product the order does not matter. So put the plain numbers side by side and the powers of ten side by side.` },
      { kind: 'calc', label: S`$2\cdot 50 = 100$`, from: S`\tau = \T{n-1}{(2\cdot 50)}\times(10^{3}\cdot 10^{-6})`, to: S`\tau = \T{n-1}{100}\times(10^{3}\cdot 10^{-6})`, why: 'Multiply the plain numbers.' },
      { kind: 'calc', label: S`$10^{a}\cdot 10^{b} = 10^{a+b}$`, from: S`\tau = 100\times\T{e-1}{(10^{3}\cdot 10^{-6})}`, to: S`\tau = 100\times\T{e-1}{10^{3+(-6)}}`, why: S`Multiplying powers of ten adds their exponents.` },
      { kind: 'calc', label: S`$3 + (-6) = -3$`, to: S`\tau = 100\times\T{e-1}{10^{-3}}`, why: S`Adding $-6$ is subtracting $6$: $3 - 6 = -3$.` },
      { kind: 'calc', label: S`$100\times 10^{-3} = 0.1$`, from: S`\tau = 100\times 10^{-3}`, to: S`\tau = 0.1\text{ s} = 100\text{ ms}`, why: S`$10^{-3}$ is a thousandth, and $100$ thousandths is $0.1$. Ohms times farads gives seconds, so $\tau = 0.1$ s.` },
    ] },
    // 7
    { type: 'guided', title: 'Your turn: prefixes, then calculate', problem: S`A resistor $R = 3\,\mathrm{k\Omega}$ and a capacitor $C = 20\,\mu\mathrm F$. Find the time constant $\tau = R\,C$ in seconds, converting the prefixes first.`, steps: [
      { prompt: S`<b>Resistance in ohms.</b> Replace k by $10^{3}$.`, ask: { kind: 'numeric', answer: '3000', tol: 1e-6, label: 'R =' }, hint: S`Kilo is a thousand: $3\times 10^{3} = 3000$.`, reveal: S`$R = 3\times 10^{3}\,\Omega = 3000\,\Omega$.` },
      { prompt: S`<b>Capacitance in farads.</b> Replace µ by $10^{-6}$ (you may type <code>20e-6</code>).`, ask: { kind: 'numeric', answer: '20e-6', tol: 1e-8, label: 'C =' }, hint: S`Micro is a millionth: $20\times 10^{-6}$ F.`, reveal: S`$C = 20\times 10^{-6}$ F $= 0.00002$ F.` },
      { prompt: S`<b>Put both into</b> $\tau = R\,C$ and collect the numbers and the powers of ten.`, show: S`$\tau = (3\times 10^{3})(20\times 10^{-6}) = (3\cdot 20)\times(10^{3}\cdot 10^{-6})$`, why: 'In a product the order does not matter.' },
      { prompt: S`<b>The numbers:</b> $3\cdot 20$.`, ask: { kind: 'numeric', answer: '60', tol: 1e-6, label: '3 · 20 =' }, hint: 'Three twenties.', reveal: S`$3\cdot 20 = 60$.` },
      { prompt: S`<b>The powers:</b> $10^{3}\cdot 10^{-6} = 10^{n}$. What is $n$?`, ask: { kind: 'numeric', answer: '-3', tol: 1e-6, label: 'n =' }, hint: S`Add the exponents: $3 + (-6)$.`, reveal: S`$10^{3+(-6)} = 10^{-3}$.` },
      { prompt: S`<b>The time constant</b> $\tau = 60\times 10^{-3}$ s, as a decimal in seconds.`, ask: { kind: 'numeric', answer: '0.06', tol: 1e-6, label: 'τ =' }, hint: S`$10^{-3}$ is a thousandth: $60$ thousandths.`, reveal: S`$\tau = 0.06$ s $= 60$ ms.` },
    ], finale: S`Same recipe as the worked example: prefixes to powers of ten, numbers together, exponents added. $\tau = 60$ ms.` },
    // 8
    { type: 'text', html: S`<p><b>Energy</b> is power times time, $E = P\,t$. With $P$ in watts and $t$ in seconds it comes out in joules. Electricity bills use the <b>kilowatt-hour</b>: $P$ in kW times $t$ in hours. Since $1\,\mathrm{kWh} = 1000\,\mathrm W\cdot 3600\,\mathrm s = 3.6\times 10^{6}$ J, both ways give the same energy.</p>` },
    // 9
    { type: 'derive', title: S`Energy: a $2$ kW kettle running for $3$ minutes`, given: S`\T{P-0}{P} = 2\text{ kW},\quad \T{t-0}{t} = 3\text{ min}`, colors: { P: 1, t: 2 }, steps: [
      { kind: 'sub', label: 'Base units: watts and seconds', from: S`E = \T{P-x}{P}\,\T{t-x}{t}\qquad P = \T{P-1}{2000\text{ W}},\ t = \T{t-1}{180\text{ s}}`, to: S`E = \T{P-1}{2000\text{ W}}\cdot\T{t-1}{180\text{ s}}`, arrows: { 'P-1': '2 kW = 2000 W', 't-1': '3 min = 180 s' },
        why: S`$2$ kW $= 2\times 10^{3}$ W $= 2000$ W, and $3$ min $= 3\cdot 60$ s $= 180$ s.` },
      { kind: 'calc', label: S`$2000\cdot 180$`, to: S`E = 360\,000\text{ J} = 3.6\times 10^{5}\text{ J}`, why: S`A watt times a second is a joule. In scientific notation: $360\,000 = 3.6\times 100\,000 = 3.6\times 10^{5}$.` },
      { kind: 'sub', label: 'Or in kilowatt-hours: kW and hours', from: S`E = \T{P-x}{P}\,\T{t-x}{t}\qquad P = \T{P-2}{2\text{ kW}},\ t = \T{t-2}{0.05\text{ h}}`, to: S`E = \T{P-2}{2\text{ kW}}\cdot\T{t-2}{0.05\text{ h}}`, arrows: { 'P-2': 'P in kW', 't-2': '3 min = 0.05 h' },
        why: S`An hour has $60$ minutes, so $3$ min $= \frac{3}{60}$ h $= 0.05$ h.` },
      { kind: 'calc', label: S`$2\cdot 0.05$`, to: S`E = 0.1\text{ kWh}`, why: 'A kilowatt times an hour is a kilowatt-hour.' },
      { kind: 'check', label: S`Both answers agree: $1\,\mathrm{kWh} = 3.6\times 10^{6}$ J`, from: S`0.1\text{ kWh}`, to: S`0.1\cdot 3.6\times 10^{6}\text{ J} = 3.6\times 10^{5}\text{ J}\ \checkmark`, why: S`$0.1\cdot 3.6 = 0.36$, and $0.36\times 10^{6} = 3.6\times 10^{5}$: the same energy as in joules.` },
    ] },
    // 10
    { type: 'callout', kind: 'key', title: 'Rearranging a formula: the one rule', html: S`<p>An equation stays true when you do <b>the same operation to both sides</b>. To get a letter alone, undo what is done to it, one operation per line: a multiplication is undone by dividing both sides, a division by multiplying both sides, a square by taking the square root of both sides. Never "move a term across": say which operation you do to both sides.</p>` },
    // 11
    { type: 'derive', symbolic: true, title: S`Rearranging $P = V\,I$ for the current`, colors: PVI, steps: [
      { kind: 'start', label: 'Power is voltage times current', from: S`P = V\,I`, to: S`\T{P-1}{P} = \T{V-1}{V}\,\T{I-1}{I}`, why: S`We want $I$ alone. On the right it is multiplied by $V$, so dividing by $V$ will undo that.` },
      { kind: 'both', label: S`Both sides $\div V$`, to: S`\frac{\T{P-1}{P}}{\T{V-2}{V}} = \frac{\T{V-1}{V}\,\T{I-1}{I}}{\T{V-3}{V}}`, why: S`Divide both sides by $V$. Doing the same to both sides keeps the equation true.` },
      { kind: 'cancel', label: S`$\frac{V}{V} = 1$`, to: S`\frac{\T{P-1}{P}}{\T{V-2}{V}} = \T{I-1}{I}`, why: S`On the right, $V$ divided by $V$ is $1$, and $1\cdot I = I$. The left side stays as it is.` },
      { kind: 'result', label: 'Read it from right to left', to: S`\T{I-1}{I} = \frac{\T{P-1}{P}}{\T{V-2}{V}}`, arrows: { 'I-1': 'swap sides' }, why: S`$a = b$ says the same as $b = a$. Current is power over voltage.` },
    ] },
    // 12
    { type: 'derive', title: S`With numbers: the heater, $P = 1150$ W at $V = 230$ V`, given: S`\T{P-0}{P} = 1150\text{ W},\quad \T{V-0}{V} = 230\text{ V}`, colors: PVI, steps: [
      { kind: 'sub', label: 'Put in the values', from: S`I = \frac{\T{P-x}{P}}{\T{V-x}{V}}\qquad P = \T{P-1}{1150},\ V = \T{V-1}{230}`, to: S`I = \frac{\T{P-1}{1150}}{\T{V-1}{230}}`, arrows: { 'P-1': 'P = 1150 W', 'V-1': 'V = 230 V' }, why: 'Both values are already in base units (W and V), so the answer comes out in amperes.' },
      { kind: 'calc', label: S`$1150 \div 230$`, to: S`I = 5\text{ A}`, why: S`$230\cdot 5 = 1150$. A watt per volt is an ampere.` },
      { kind: 'check', label: S`Put it back into $P = V\,I$`, from: S`P = V\,I`, to: S`230\cdot 5 = 1150\text{ W}\ \checkmark`, why: 'The rated power comes back, so the current is right.' },
    ] },
    // 13
    { type: 'guided', title: 'Your turn: rearrange E = P t for the time', problem: S`A $2$ kW heater uses $1.5$ kWh of energy. Rearrange $E = P\,t$ for $t$ and find how long it ran.`, steps: [
      { prompt: S`In $E = P\,t$ the time is multiplied by $P$. Which operation leaves $t$ alone?`, ask: { kind: 'choice', choices: ['Divide both sides by P', 'Multiply both sides by P', 'Subtract P from both sides', 'Divide both sides by t'], answer: 0 }, hint: 'A multiplication is undone by dividing both sides by the same thing.', reveal: S`$\dfrac{E}{P} = \dfrac{P\,t}{P}$` },
      { prompt: S`Cancel and read from right to left.`, show: S`$\dfrac{P}{P} = 1$, so $\dfrac{E}{P} = t$, and read from right to left: $t = \dfrac{E}{P}$.`, why: S`The same moves as $I = P/V$.` },
      { prompt: S`<b>Time in hours:</b> $t = \dfrac{1.5\text{ kWh}}{2\text{ kW}}$.`, ask: { kind: 'numeric', answer: '0.75', tol: 1e-6, label: 't (h) =' }, hint: S`kWh divided by kW leaves hours (the kilo cancels). $1.5\div 2$.`, reveal: S`$t = 0.75$ h.` },
      { prompt: S`<b>In minutes.</b>`, ask: { kind: 'numeric', answer: '45', tol: 1e-6, label: 't (min) =' }, hint: 'An hour is 60 minutes: multiply by 60.', reveal: S`$0.75\cdot 60 = 45$ min.` },
      { prompt: S`<b>The energy in joules</b>, using $1\,\mathrm{kWh} = 3.6\times 10^{6}$ J (you may type <code>5.4e6</code>).`, ask: { kind: 'numeric', answer: '1.5*3.6e6', tol: 1e-6, label: 'E (J) =' }, hint: S`$1.5\cdot 3.6\times 10^{6}$.`, reveal: S`$E = 5.4\times 10^{6}$ J.` },
    ], finale: S`Check: $P\,t = 2\text{ kW}\cdot 0.75\text{ h} = 1.5$ kWh ✓.` },
    // 14
    { type: 'derive', symbolic: true, title: S`Rearranging $P = \dfrac{V^2}{R}$ for $R$, then for $V$`, colors: PVR, steps: [
      { kind: 'start', label: 'Power in a resistor', from: S`P = \frac{V^2}{R}`, to: S`\T{P-1}{P} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}`, why: S`Put $I = V/R$ into $P = V\,I$ and you get $P = V\cdot\frac{V}{R} = \frac{V^2}{R}$. We want $R$ alone, but it sits under a fraction bar.` },
      { kind: 'both', label: S`Both sides $\times R$`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}\,\T{R-3}{R}`, why: S`$R$ divides $V^2$, and dividing is undone by multiplying. So multiply both sides by $R$.` },
      { kind: 'cancel', label: S`$\frac{R}{R} = 1$`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \T{V-1}{V^2}`, why: S`On the right, divided by $R$ and then multiplied by $R$ is $1$: only $V^2$ is left.` },
      { kind: 'both', label: S`Both sides $\div P$`, to: S`\frac{\T{P-1}{P}\,\T{R-2}{R}}{\T{P-2}{P}} = \frac{\T{V-1}{V^2}}{\T{P-3}{P}}`, why: S`Now $R$ is multiplied by $P$. Divide both sides by $P$ to undo that.` },
      { kind: 'cancel', label: S`$\frac{P}{P} = 1$`, to: S`\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{P-3}{P}}`, why: S`On the left, $P$ over $P$ is $1$. That is the resistance formula: $R = V^2/P$.` },
      { kind: 'result', label: S`For $V$: start again from $P\,R = V^2$, read right to left`, from: S`\T{P-1}{P}\,\T{R-2}{R} = \T{V-1}{V^2}`, to: S`\T{V-1}{V^2} = \T{P-1}{P}\,\T{R-2}{R}`, arrows: { 'V-1': 'swap sides' }, why: S`Two lines back we had $P\,R = V^2$. $a = b$ says the same as $b = a$, so write it with $V^2$ first.` },
      { kind: 'both', label: 'Square root of both sides', to: S`\sqrt{\T{V-1}{V^2}} = \sqrt{\T{P-1}{P}\,\T{R-2}{R}}`, why: S`A square is undone by a square root. Taking the square root of both sides keeps the equation true.` },
      { kind: 'calc', label: S`$\sqrt{V^2} = V$`, to: S`\T{V-1}{V} = \sqrt{\T{P-1}{P}\,\T{R-2}{R}}`, why: S`The square root undoes the square. We keep the positive root, because here $V$ is the size of a voltage.` },
    ] },
    // 15
    { type: 'derive', title: S`With numbers: the heater, $V = 230$ V and $P = 1150$ W`, given: S`\T{V-0}{V} = 230\text{ V},\quad \T{P-0}{P} = 1150\text{ W}`, colors: PVR, steps: [
      { kind: 'sub', label: S`Put the values into $R = V^2/P$`, from: S`R = \frac{\T{V-x}{V}^2}{\T{P-x}{P}}\qquad V = \T{V-1}{230},\ P = \T{P-1}{1150}`, to: S`R = \frac{\T{V-1}{230}^2}{\T{P-1}{1150}}`, arrows: { 'V-1': 'V = 230 V', 'P-1': 'P = 1150 W' }, why: 'Base units already, so the answer is in ohms.' },
      { kind: 'calc', label: S`$230^2 = 52\,900$`, to: S`R = \frac{52\,900}{1150}`, why: S`$230\cdot 230 = 52\,900$. Square first, then divide.` },
      { kind: 'calc', label: S`$52\,900 \div 1150$`, to: S`R = 46\ \Omega`, why: S`$1150\cdot 46 = 52\,900$. Volts squared per watt is ohms.` },
      { kind: 'check', label: S`Back with $V = \sqrt{P\,R}$`, from: S`V = \sqrt{P\,R}`, to: S`\sqrt{1150\cdot 46} = \sqrt{52\,900} = 230\text{ V}\ \checkmark`, why: 'The other rearranged formula gives back the mains voltage, so both rearrangements and the number agree.' },
    ] },
    // 16
    { type: 'guided', title: 'Your turn: rearrange P = I² R for the current', problem: S`A $25\ \Omega$ resistor dissipates $P = 100$ W. Rearrange $P = I^2 R$ for $I$, one operation at a time, and find the current.`, steps: [
      { prompt: S`In $P = I^2 R$ the $I^2$ is multiplied by $R$. Which operation comes first?`, ask: { kind: 'choice', choices: ['Divide both sides by R', 'Take the square root of both sides', 'Subtract R from both sides', 'Multiply both sides by R'], answer: 0 }, hint: S`Undo the outermost operation first: $I^2$ is multiplied by $R$.`, reveal: S`$\dfrac{P}{R} = \dfrac{I^2 R}{R}$` },
      { prompt: 'Cancel.', show: S`$\dfrac{R}{R} = 1$, so $\dfrac{P}{R} = I^2$.`, why: 'Divided by R and multiplied by R is 1.' },
      { prompt: S`Now $I$ is squared. Which operation leaves $I$ alone?`, ask: { kind: 'choice', choices: ['Take the square root of both sides', 'Divide both sides by 2', 'Square both sides', 'Multiply both sides by R'], answer: 0 }, hint: 'A square is undone by a square root.', reveal: S`$\sqrt{\dfrac{P}{R}} = \sqrt{I^2} = I$, so $I = \sqrt{\dfrac{P}{R}}$ (the positive root: the size of the current).` },
      { prompt: S`<b>With numbers:</b> $\dfrac{P}{R} = \dfrac{100}{25}$.`, ask: { kind: 'numeric', answer: '4', tol: 1e-6, label: 'P/R =' }, hint: S`$100\div 25$.`, reveal: S`$\dfrac{100}{25} = 4$ (in $\mathrm A^2$).` },
      { prompt: S`<b>The current</b> $I = \sqrt 4$, in A.`, ask: { kind: 'numeric', answer: '2', tol: 1e-6, label: 'I =' }, hint: S`Which positive number squared gives 4?`, reveal: S`$I = 2$ A.` },
    ], finale: S`Check: $I^2 R = 2^2\cdot 25 = 100$ W ✓. Same moves as the worked example: undo the multiplication by dividing, then undo the square with a square root.` },
    // 17
    { type: 'text', html: S`<p><b>Check the units.</b> After rearranging, put the units into the formula. If they do not give the unit of the quantity you wanted, the rearrangement is wrong. Useful facts: $\mathrm W = \mathrm V\cdot\mathrm A$ and $\Omega = \mathrm V/\mathrm A$.</p>` },
    // 18
    { type: 'derive', title: S`Units check: does $R = V^2/P$ give ohms?`, colors: { W: 1, a: 2, b: 2, c: 2 }, steps: [
      { kind: 'sub', label: 'Put in the units', from: S`R = \frac{V^2}{P}`, to: S`[R] = \frac{\mathrm V^2}{\T{W-1}{\mathrm W}}`, why: S`$[R]$ means "the unit of $R$". Voltage is in volts, power in watts.` },
      { kind: 'sub', label: S`A watt is a volt times an ampere`, to: S`[R] = \frac{\mathrm V^2}{\T{W-1}{\mathrm V\,\mathrm A}}`, arrows: { 'W-1': 'W = V·A' }, why: S`From $P = V\,I$: $\mathrm W = \mathrm V\cdot\mathrm A$.` },
      { kind: 'cancel', label: S`$\frac{\mathrm V\cdot\mathrm V}{\mathrm V} = \mathrm V$`, from: S`[R] = \frac{\T{a-1}{\mathrm V}\,\T{b-1}{\mathrm V}}{\T{c-1}{\mathrm V}\,\mathrm A}`, to: S`[R] = \frac{\T{a-1}{\mathrm V}}{\mathrm A}`, why: S`$\mathrm V^2 = \mathrm V\cdot\mathrm V$; one volt on top cancels the volt underneath.` },
      { kind: 'result', label: S`Ohm's law: $R = V/I$`, to: S`[R] = \Omega\ \checkmark`, why: S`A volt per ampere is an ohm. The formula gives the right unit.` },
    ] },
    // 19
    { type: 'quiz', question: S`A student rearranges $P = V^2/R$ and writes $V = \sqrt{P/R}$. Check the units of the right-hand side.`, choices: [S`volts: the formula is right`, S`amperes: the formula is wrong`, S`ohms: the formula is wrong`, S`watts: the formula is wrong`], answer: 1,
      explain: S`$\dfrac{\mathrm W}{\Omega} = \dfrac{\mathrm V\,\mathrm A}{\mathrm V/\mathrm A} = \mathrm A^2$, and the square root gives amperes. In fact $\sqrt{P/R}$ is the current. The voltage is $V = \sqrt{P\,R}$.` },
  ],
  lecture: [
    { say: 'Here is a heater plugged into the 230 volt mains, rated 1150 watts. By the end of this lesson you will work out the current I that it draws, and its resistance R, yourself, with every step written out.', show: 1 },
    { say: 'Five quantities do all the work. The voltage V, in volts, pushes. The current I, in amperes, flows, and the resistance R, in ohms, opposes it. The power P, in watts, is the voltage V times the current I, and the energy E, in joules, is that power times the time t. Your electricity bill counts the energy E in kilowatt hours.', show: 2 },
    { say: 'Real parts carry prefixes: micro is a millionth, milli a thousandth, kilo a thousand, mega a million. The rule is simple: before you calculate, replace each prefix by its power of ten.', clear: true, show: 4 },
    { say: 'Here is an example: a 2 kilo-ohm resistor R and a 50 microfarad capacitor C. First turn the prefixes into powers of ten.', show: 6, step: 0,
      moves: { 'k-1': 'The kilo becomes 10 to the 3, a thousand.', 'u-1': 'And the micro becomes 10 to the minus 6, a millionth.' } },
    { say: 'Their time constant tau is the resistance R times the capacitance C. Substitute both values.', step: 1,
      moves: { 'R-1': '2 times 10 to the 3 takes the place of the resistance R.', 'C-1': 'And 50 times 10 to the minus 6 takes the place of the capacitance C.' } },
    { say: 'Everything is multiplied, and in a product the order does not matter. So collect the plain numbers together and the powers of ten together.', step: 2,
      moves: { 'b-1': 'The 50 slides over next to the 2.', 'p-1': 'And 10 to the 3 slides over next to 10 to the minus 6.' } },
    { say: 'The plain numbers: 2 times 50 is 100.', step: 3 },
    { say: 'The powers of ten: when you multiply them, you add the exponents.', step: 4 },
    { say: '3 plus minus 6 is minus 3.', step: 5 },
    { say: '10 to the minus 3 is a thousandth, and 100 thousandths is 0.1. Ohms times farads gives seconds, so the time constant tau is 0.1 seconds.', step: 6 },
    { say: 'Your turn. A 3 kilo-ohm resistor R and a 20 microfarad capacitor C. Same recipe: prefixes first, one step at a time.', show: 7 },
    { say: 'Well done: 60 thousandths of a second. Now the most important skill of this lesson, rearranging a formula. The one rule: do the same operation to both sides. Start with the power P is equal to the voltage V times the current I, and get the current I alone.', clear: true, show: 11, step: 0 },
    { say: 'The current I is multiplied by the voltage V, so divide both sides by the voltage V.', step: 1 },
    { say: 'On the right, the voltage V divided by the voltage V is 1, and 1 times the current I is just the current I.', step: 2 },
    { say: 'Read it from right to left: the current I is equal to the power P divided by the voltage V.', step: 3,
      moves: { 'I-1': 'The current I crosses to the left side. So the current I is equal to the power P divided by the voltage V.' } },
    { say: 'Now the heater: 1150 watts at 230 volts.', show: 12, step: 0,
      moves: { 'P-1': '1150 drops into the place of the power P.', 'V-1': 'And 230 drops into the place of the voltage V.' } },
    { say: '1150 divided by 230 is 5. A watt per volt is an ampere, so the heater draws 5 amps.', step: 1 },
    { say: 'Check: 230 volts times 5 amps is 1150 watts, the rated power P.', step: 2 },
    { say: 'Your turn. The energy E is equal to the power P times the time t: rearrange it for the time t, then put in a 2 kilowatt heater that used 1.5 kilowatt hours.', show: 13 },
    { say: 'Right: 45 minutes. Now the harder one: the power P is equal to the voltage V squared, divided by the resistance R. We want the resistance R, but it sits under the fraction bar.', clear: true, show: 14, step: 0 },
    { say: 'The resistance R divides the voltage V squared, and dividing is undone by multiplying. So multiply both sides by the resistance R.', step: 1 },
    { say: 'On the right, divided by the resistance R and then multiplied by the resistance R is 1. Only the voltage V squared is left.', step: 2 },
    { say: 'Now the resistance R is multiplied by the power P. Divide both sides by the power P.', step: 3 },
    { say: 'The power P divided by the power P is 1. So the resistance R is equal to the voltage V squared, divided by the power P.', step: 4 },
    { say: 'For the voltage V, go back to this: the power P times the resistance R is equal to the voltage V squared. Read it from right to left.', step: 5,
      moves: { 'V-1': 'The voltage V squared crosses to the left side.' } },
    { say: 'The voltage V is squared, and a square is undone by a square root. Take the square root of both sides.', step: 6 },
    { say: 'The square root of the voltage V squared is the voltage V. We keep the positive root, because a voltage size is positive. So the voltage V is equal to the square root of the power P times the resistance R.', step: 7 },
    { say: 'Now the heater again: 230 volts, 1150 watts. Put them into the formula: the resistance R is equal to the voltage V squared, divided by the power P.', show: 15, step: 0,
      moves: { 'V-1': '230 takes the place of the voltage V.', 'P-1': 'And 1150 takes the place of the power P.' } },
    { say: 'Square first: 230 squared is 52900.', step: 1 },
    { say: '52900 divided by 1150 is 46. The heater has a resistance R of 46 ohms.', step: 2 },
    { say: 'Check with the other formula: the square root of 1150 times 46 is the square root of 52900, which is 230 volts. Both agree.', step: 3 },
    { say: 'Your turn: the power P is equal to the current I squared, times the resistance R. Solve it for the current I: two operations, one at a time.', show: 16 },
    { say: 'Exactly: divide by the resistance R, then take the square root, and the current I is 2 amps. One last habit: check the units. Put them into the formula for the resistance R: the voltage V squared, divided by the power P. Use a watt equals a volt times an ampere, and you get ohms.', clear: true,
      show: { type: 'board', title: 'Units check', tex: S`[R] = \frac{\mathrm V^2}{\mathrm W} = \frac{\mathrm V^2}{\mathrm V\,\mathrm A} = \frac{\mathrm V}{\mathrm A} = \Omega\ \checkmark` } },
    { say: 'Now you check one.', show: 19 },
    { say: 'Right: that formula gives amperes, so it is the current I, not the voltage V. To sum up: prefixes to powers of ten, one operation on both sides per line, and a units check at the end.', clear: true,
      show: { type: 'board', title: 'The toolkit', tex: S`I = \frac{P}{V},\qquad R = \frac{V^2}{P},\qquad V = \sqrt{P\,R}`, html: 'prefixes → powers of ten · same operation on both sides · check the units' } },
  ],
};

export const assignments = [
  {
    id: 'u-a1-prefixes',
    title: 'Problem 1 — Prefixes, powers of ten and energy',
    difficulty: 'core',
    examples: ['units-algebra'],
    statement: S`<p>Convert every prefix to its power of ten before you calculate.</p>`,
    parts: [
      { label: '(a)', prompt: S`A resistor $R = 8\,\mathrm{k\Omega}$ and a capacitor $C = 25\,\mu\mathrm F$. Time constant $\tau = R\,C$, in seconds.`, kind: 'numeric', answer: '0.2', tol: 1e-4,
        hints: [S`Replace k by $10^{3}$ and µ by $10^{-6}$ first.`, S`$\tau = (8\times 10^{3})(25\times 10^{-6})$: multiply the numbers, add the exponents.`, S`$(8\cdot 25)\times 10^{3+(-6)} = 200\times 10^{-3}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We convert the prefixes, then multiply numbers and powers of ten separately.</p>` },
          { type: 'derive', colors: TAU, steps: [
            { kind: 'sub', label: 'Prefixes become powers of ten', from: S`R = 8\,\T{k-1}{\mathrm k}\Omega,\qquad C = 25\,\T{u-1}{\mu}\mathrm F`, to: S`R = 8\times\T{k-1}{10^{3}}\,\Omega,\qquad C = 25\times\T{u-1}{10^{-6}}\,\mathrm F`, arrows: { 'k-1': 'k = 10³', 'u-1': 'µ = 10⁻⁶' }, why: 'Base units: ohms and farads.' },
            { kind: 'sub', label: S`Put both into $\tau = R\,C$`, from: S`\tau = \T{R-x}{R}\,\T{C-x}{C}\qquad R = \T{R-1}{8\times 10^{3}},\ C = \T{C-1}{25\times 10^{-6}}`, to: S`\tau = (\T{R-1}{8\times 10^{3}})(\T{C-1}{25\times 10^{-6}})`, arrows: { 'R-1': 'R', 'C-1': 'C' }, why: 'Each value replaces its letter.' },
            { kind: 'calc', label: 'Collect numbers and powers', to: S`\tau = (8\cdot 25)\times(10^{3}\cdot 10^{-6})`, why: 'In a product the order does not matter.' },
            { kind: 'calc', label: S`$8\cdot 25 = 200$`, to: S`\tau = 200\times(10^{3}\cdot 10^{-6})`, why: 'Multiply the plain numbers.' },
            { kind: 'calc', label: 'Add the exponents', to: S`\tau = 200\times 10^{3+(-6)}`, why: S`$10^{a}\cdot 10^{b} = 10^{a+b}$.` },
            { kind: 'calc', label: S`$3 + (-6) = -3$`, to: S`\tau = 200\times 10^{-3}`, why: S`$3 - 6 = -3$.` },
            { kind: 'result', label: S`$200\times 10^{-3} = 0.2$`, to: S`\tau = 0.2\text{ s} = 200\text{ ms}`, why: S`$200$ thousandths is $0.2$; $\Omega\cdot\mathrm F = \mathrm s$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`A $1.5$ kW heater runs for $40$ minutes. Energy used, in kWh.`, kind: 'numeric', answer: '1', tol: 1e-4,
        hints: [S`For kWh you need the power in kW and the time in hours.`, S`$40$ min $= \frac{40}{60}$ h.`, S`$E = 1.5\cdot\frac{40}{60}$.`],
        walkthrough: [
          { do: S`$E = P\,t$`, why: 'Energy is power times time.' },
          { do: S`$t = \dfrac{40}{60}\text{ h} = 0.6667\text{ h}$`, why: 'An hour has 60 minutes.' },
          { do: S`$E = 1.5\text{ kW}\cdot\dfrac{40}{60}\text{ h}$`, why: S`Substitute $P$ in kW and $t$ in hours.` },
          { do: S`$E = \dfrac{1.5\cdot 40}{60} = \dfrac{60}{60} = 1\text{ kWh}$`, why: S`$1.5\cdot 40 = 60$. kW times h gives kWh.` },
        ] },
      { label: '(c)', prompt: S`The same energy in joules (you may type <code>3.6e6</code> style).`, kind: 'numeric', answer: '3.6e6', tol: 1e-4,
        hints: [S`$1\,\mathrm{kWh} = 1000\,\mathrm W\cdot 3600\,\mathrm s$.`, S`$1\,\mathrm{kWh} = 3.6\times 10^{6}$ J.`, S`Or in base units: $1500\text{ W}\cdot 2400\text{ s}$.`],
        walkthrough: [
          { do: S`$P = 1.5\text{ kW} = 1500\text{ W},\quad t = 40\cdot 60\text{ s} = 2400\text{ s}$`, why: 'Base units: watts and seconds.' },
          { do: S`$E = 1500\cdot 2400\text{ J}$`, why: S`$E = P\,t$; W·s = J.` },
          { do: S`$E = 3\,600\,000\text{ J} = 3.6\times 10^{6}\text{ J}$`, why: S`$15\cdot 24 = 360$, then the four zeros.` },
          { do: S`$1\text{ kWh} = 3.6\times 10^{6}\text{ J}\ \checkmark$`, why: 'Agrees with (b): 1 kWh.' },
        ] },
    ],
  },
  {
    id: 'u-a2-rearrange',
    title: 'Problem 2 — Rearranging power formulas',
    difficulty: 'core',
    examples: ['units-algebra'],
    statement: S`<p>A lamp is rated $46$ W at $230$ V. A loudspeaker of $8\ \Omega$ takes $50$ W. Rearrange first, then put in numbers.</p>`,
    parts: [
      { label: '(a)', prompt: S`Current drawn by the lamp, in A.`, kind: 'numeric', answer: '0.2', tol: 1e-4,
        hints: [S`Start from $P = V\,I$.`, S`Divide both sides by $V$: $I = P/V$.`, S`$I = 46/230$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We rearrange $P = V\,I$ for $I$, then substitute.</p>` },
          { type: 'derive', colors: PVI, steps: [
            { kind: 'both', label: S`Both sides $\div V$`, from: S`\T{P-1}{P} = \T{V-1}{V}\,\T{I-1}{I}`, to: S`\frac{\T{P-1}{P}}{\T{V-2}{V}} = \frac{\T{V-1}{V}\,\T{I-1}{I}}{\T{V-3}{V}}`, why: 'Same operation on both sides.' },
            { kind: 'cancel', label: S`$\frac{V}{V} = 1$`, to: S`\frac{\T{P-1}{P}}{\T{V-2}{V}} = \T{I-1}{I}`, why: S`$V/V = 1$ on the right.` },
            { kind: 'result', label: 'Read right to left', to: S`\T{I-1}{I} = \frac{\T{P-1}{P}}{\T{V-2}{V}}`, arrows: { 'I-1': 'swap sides' }, why: S`$a = b$ is $b = a$.` },
            { kind: 'sub', label: 'Put in the values', from: S`I = \frac{\T{P-1}{P}}{\T{V-2}{V}}`, to: S`I = \frac{\T{P-1}{46}}{\T{V-2}{230}}`, why: 'P = 46 W, V = 230 V.' },
            { kind: 'result', label: S`$46 \div 230$`, to: S`I = 0.2\text{ A}`, why: S`$230\cdot 0.2 = 46$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`Resistance of the lamp, in Ω.`, kind: 'numeric', answer: '1150', tol: 1e-4,
        hints: [S`Use $P = V^2/R$ and get $R$ alone.`, S`Multiply both sides by $R$, then divide both sides by $P$: $R = V^2/P$.`, S`$R = 230^2/46 = 52\,900/46$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We rearrange $P = V^2/R$ for $R$ one operation at a time, then substitute.</p>` },
          { type: 'derive', colors: PVR, steps: [
            { kind: 'both', label: S`Both sides $\times R$`, from: S`\T{P-1}{P} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}\,\T{R-3}{R}`, why: 'Undo the division by R.' },
            { kind: 'cancel', label: S`$\frac{R}{R} = 1$`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \T{V-1}{V^2}`, why: 'Only V² is left on the right.' },
            { kind: 'both', label: S`Both sides $\div P$`, to: S`\frac{\T{P-1}{P}\,\T{R-2}{R}}{\T{P-2}{P}} = \frac{\T{V-1}{V^2}}{\T{P-3}{P}}`, why: 'Undo the multiplication by P.' },
            { kind: 'cancel', label: S`$\frac{P}{P} = 1$`, to: S`\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{P-3}{P}}`, why: S`$R = V^2/P$.` },
            { kind: 'sub', label: 'Put in the values', from: S`R = \frac{\T{V-1}{V}^2}{\T{P-3}{P}}`, to: S`R = \frac{\T{V-1}{230}^2}{\T{P-3}{46}}`, why: 'V = 230 V, P = 46 W.' },
            { kind: 'calc', label: S`$230^2 = 52\,900$`, to: S`R = \frac{52\,900}{46}`, why: 'Square first.' },
            { kind: 'result', label: S`$52\,900\div 46$`, to: S`R = 1150\ \Omega`, why: S`Check: $V/I = 230/0.2 = 1150\ \Omega$ ✓.` },
          ] },
        ] },
      { label: '(c)', prompt: S`Voltage across the $8\ \Omega$ loudspeaker taking $50$ W, in V.`, kind: 'numeric', answer: '20', tol: 1e-4,
        hints: [S`You need $V$ from $P = V^2/R$.`, S`Multiply by $R$, read right to left, take the square root: $V = \sqrt{P\,R}$.`, S`$V = \sqrt{50\cdot 8} = \sqrt{400}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We get $V$ alone from $P = V^2/R$, then substitute.</p>` },
          { type: 'derive', colors: PVR, steps: [
            { kind: 'both', label: S`Both sides $\times R$`, from: S`\T{P-1}{P} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}\,\T{R-3}{R}`, why: 'Undo the division by R.' },
            { kind: 'cancel', label: S`$\frac{R}{R} = 1$`, to: S`\T{P-1}{P}\,\T{R-2}{R} = \T{V-1}{V^2}`, why: 'Only V² is left.' },
            { kind: 'result', label: 'Read right to left', to: S`\T{V-1}{V^2} = \T{P-1}{P}\,\T{R-2}{R}`, arrows: { 'V-1': 'swap sides' }, why: S`$a = b$ is $b = a$.` },
            { kind: 'both', label: 'Square root of both sides', to: S`\sqrt{\T{V-1}{V^2}} = \sqrt{\T{P-1}{P}\,\T{R-2}{R}}`, why: 'A square root undoes a square.' },
            { kind: 'calc', label: S`$\sqrt{V^2} = V$`, to: S`\T{V-1}{V} = \sqrt{\T{P-1}{P}\,\T{R-2}{R}}`, why: 'Positive root: the size of the voltage.' },
            { kind: 'sub', label: 'Put in the values', to: S`V = \sqrt{\T{P-1}{50}\cdot\T{R-2}{8}}`, why: 'P = 50 W, R = 8 Ω.' },
            { kind: 'calc', label: S`$50\cdot 8 = 400$`, to: S`V = \sqrt{400}`, why: 'Multiply under the root first.' },
            { kind: 'result', label: S`$\sqrt{400} = 20$`, to: S`V = 20\text{ V}`, why: S`Check: $20^2/8 = 400/8 = 50$ W ✓.` },
          ] },
        ] },
      { label: '(d)', prompt: S`Current through the loudspeaker, in A.`, kind: 'numeric', answer: '2.5', tol: 1e-4,
        hints: [S`Either $I = V/R$ with the voltage from (c), or rearrange $P = I^2 R$.`, S`$P = I^2 R$: divide both sides by $R$, then take the square root: $I = \sqrt{P/R}$.`, S`$I = \sqrt{50/8} = \sqrt{6.25}$.`],
        walkthrough: [
          { do: S`$P = I^2 R$`, why: S`Power in a resistor in terms of the current.` },
          { do: S`$\dfrac{P}{R} = \dfrac{I^2 R}{R}$`, why: S`Divide both sides by $R$.` },
          { do: S`$\dfrac{P}{R} = I^2$`, why: S`$R/R = 1$.` },
          { do: S`$I = \sqrt{\dfrac{P}{R}}$`, why: 'Square root of both sides, read right to left (positive root).' },
          { do: S`$I = \sqrt{\dfrac{50}{8}} = \sqrt{6.25} = 2.5\text{ A}$`, why: S`Check: $V/R = 20/8 = 2.5$ A ✓.` },
        ] },
      { label: '(e)', prompt: S`How long can a $1.5$ kW heater run on $3$ kWh, in hours?`, kind: 'numeric', answer: '2', tol: 1e-4,
        hints: [S`Rearrange $E = P\,t$ for $t$.`, S`Divide both sides by $P$: $t = E/P$.`, S`$t = 3\text{ kWh}/1.5\text{ kW}$.`],
        walkthrough: [
          { do: S`$E = P\,t$`, why: 'Energy is power times time.' },
          { do: S`$\dfrac{E}{P} = \dfrac{P\,t}{P}$`, why: S`Divide both sides by $P$.` },
          { do: S`$t = \dfrac{E}{P}$`, why: S`$P/P = 1$, read right to left.` },
          { do: S`$t = \dfrac{3\text{ kWh}}{1.5\text{ kW}} = 2\text{ h}$`, why: 'kWh divided by kW leaves hours.' },
        ] },
    ],
  },
  {
    id: 'u-a3-units',
    title: 'Problem 3 — Check the units',
    difficulty: 'core',
    examples: ['units-algebra'],
    statement: S`<p>Use $\mathrm W = \mathrm V\cdot\mathrm A$ and $\Omega = \mathrm V/\mathrm A$ to check formulas without any numbers.</p>`,
    parts: [
      { label: '(a)', prompt: S`Which expression has the unit ampere?`, kind: 'choice', choices: [S`$\sqrt{P/R}$`, S`$\sqrt{P\,R}$`, S`$V^2/P$`, S`$P\,t$`], answer: 0,
        hints: [S`Put the units in each and simplify.`, S`$\mathrm W/\Omega = \dfrac{\mathrm V\,\mathrm A}{\mathrm V/\mathrm A} = \mathrm A^2$.`, S`The square root of $\mathrm A^2$ is $\mathrm A$.`],
        solution: S`$\sqrt{\mathrm W/\Omega} = \sqrt{\mathrm A^2} = \mathrm A$. The others give volts ($\sqrt{\mathrm W\,\Omega} = \sqrt{\mathrm V^2}$), ohms and joules.` },
      { label: '(b)', prompt: S`A student writes $R = P/V^2$. What unit does the right side have?`, kind: 'choice', choices: [S`$\Omega$, so it is right`, S`$1/\Omega$ (siemens), so it is wrong`, S`$\mathrm A$, so it is wrong`, S`$\mathrm W$, so it is wrong`], answer: 1,
        hints: [S`Replace $\mathrm W$ by $\mathrm V\cdot\mathrm A$.`, S`$\dfrac{\mathrm V\,\mathrm A}{\mathrm V^2} = \dfrac{\mathrm A}{\mathrm V}$.`, S`$\mathrm A/\mathrm V$ is one over an ohm.`],
        solution: S`$\dfrac{\mathrm W}{\mathrm V^2} = \dfrac{\mathrm V\,\mathrm A}{\mathrm V\cdot\mathrm V} = \dfrac{\mathrm A}{\mathrm V} = \dfrac{1}{\Omega}$: the formula is upside down. The right one is $R = V^2/P$.` },
    ],
  },
];
