// Power Electronics chapter 0 — lesson units-algebra: SI prefixes, period and frequency, rearranging formulas, percentages.
// Numbers computed in the scratchpad (pe-foundations-a.py).
const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes), as in js/content/ee/03-thevenin.js.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const term = (x, y, name) => `<circle class="sch" cx="${x}" cy="${y}" r="4"/><text class="sch-t" x="${x + 8}" y="${y + 5}">${name}</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;

const DIVIDER_SVG = `<svg viewBox="0 0 400 190" role="img" aria-label="Voltage divider: a 24 V source feeds R1 of 4.7 ohms in series with R2 of 1.2 ohms; the output voltage V_out is taken across R2.">
  <path class="sch" d="M70 40V77M70 113V160H320M70 40H130M190 40H250V65M250 125V160M250 40H320"/>
  <path class="sch" d="${resH(130, 40)} ${resV(250, 65)}"/>${vsrc(70, 95)}${term(320, 40, '')}${term(320, 160, '')}
  ${txt(10, 100, '24 V')}${txt(146, 24, 'R1')}${txt(136, 66, '4.7 Ω')}${txt(266, 92, 'R2')}${txt(266, 112, '1.2 Ω')}${txt(332, 104, 'V_out')}
</svg>`;

const WAVE_SVG = `<svg viewBox="0 0 420 190" role="img" aria-label="Switching waveform: the voltage is V_s while the switch is on, for D times T_s, and 0 while it is off; one on plus one off is the switching period T_s.">
  <path class="ax" d="M40 140H405M40 140V20"/>
  <path class="sch" d="M40 140V60H96V140H180V60H236V140H320V60H376V140H400"/>
  <path class="dim" d="M40 40H180M40 34V46M180 34V46M40 160H96M40 154V166M96 154V166"/>
  ${txt(8, 64, 'V_s')}${txt(100, 32, 'T_s')}${txt(46, 182, 'D·T_s')}${txt(56, 84, 'on', 'svgtxt')}${txt(124, 130, 'off', 'svgtxt')}${txt(400, 158, 't', 'svgtxt')}${txt(26, 22, 'v', 'svgtxt')}
</svg>`;

const BUCK = { Vo: 1, Vs: 2, D: 3 };
const BOOST = { Vo: 1, Vs: 2, D: 3, omd: 4, f: 5, c: 8 };
const PWR = { P: 1, V: 2, R: 3, s: 4 };

export const lesson = {
  id: 'units-algebra',
  title: 'Units, prefixes and rearranging formulas',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Power electronics lives at small times and high frequencies: a switch toggles every few <b>microseconds</b> at tens of <b>kilohertz</b>, through <b>millihenry</b> inductors and <b>microfarad</b> capacitors, while kilowatts flow. Before any formula, every prefix becomes a power of ten. Then the formulas of the course have to be turned around: the buck converter gives $V_o = D\,V_s$, but the question is usually <em>which</em> duty cycle $D$ to choose. This lesson does both, one operation per line.</p>` },
    // 1
    { type: 'figure', svg: DIVIDER_SVG, caption: S`Lecture 2's question: $5$ V from $24$ V with two resistors. $V_{out} = \frac{R_2}{R_1 + R_2}\,V_{in} = \frac{1.2}{5.9}\cdot 24 \approx 4.9$ V, but most of the power heats $R_1$.` },
    // 2
    { type: 'table', head: ['Prefix', 'Symbol', 'Factor', 'In power electronics'], rows: [
      ['nano', 'n', S`$10^{-9}$`, 'switching times of a MOSFET: 50 ns'],
      ['micro', 'µ', S`$10^{-6}$`, S`switching period $20\ \mu$s, filter capacitor $100\ \mu$F`],
      ['milli', 'm', S`$10^{-3}$`, S`inductor $2$ mH, line period $20$ ms`],
      ['kilo', 'k', S`$10^{3}$`, S`switching frequency $50$ kHz, power $3$ kW`],
      ['mega', 'M', S`$10^{6}$`, S`a wind turbine converter: $3$ MW`],
    ] },
    // 3
    { type: 'figure', svg: WAVE_SVG, caption: S`One on plus one off is the switching period $T_s = \frac{1}{f_s}$. The switch is on for the fraction $D$ (the duty cycle): the on-time is $t_{on} = D\,T_s$.` },
    // 4
    { type: 'callout', kind: 'key', title: 'Period, frequency and a units check', html: S`<p>$T_s = \frac{1}{f_s}$: at $f_s = 50$ kHz $= 50\,000$ Hz, $T_s = \frac{1}{50\,000}$ s $= 0.000\,02$ s $= 20\ \mu$s. The unit checks out: $\frac{1}{\text{Hz}} = \frac{1}{1/\text{s}} = \text{s}$. Always put the units into a result and see whether they reduce to the unit you expect.</p>` },
    // 5
    { type: 'callout', kind: 'key', title: 'The one rule of rearranging', html: S`<p>An equation is a balance. Whatever you do to one side, do to the other side, and do <b>one operation per line</b>: divide both sides, multiply both sides, add or subtract on both sides, take the square root (or $1/\ldots$) of both sides. "Move it across and flip the sign" is only a shortcut for one of these.</p>` },
    // 6
    { type: 'derive', symbolic: true, title: S`Buck converter: solve $V_o = D\,V_s$ for the duty cycle $D$`, colors: BUCK, steps: [
      { kind: 'both', label: S`Both sides $\div V_s$`,
        from: S`\T{Vo-1}{V_o} = \T{D-1}{D}\,\T{Vs-1}{V_s}`,
        to: S`\frac{\T{Vo-1}{V_o}}{\T{Vs-2}{V_s}} = \frac{\T{D-1}{D}\,\T{Vs-1}{V_s}}{\T{Vs-3}{V_s}}`,
        why: S`$D$ is multiplied by $V_s$. Dividing both sides by $V_s$ undoes that and keeps the balance.` },
      { kind: 'cancel', label: S`$\frac{V_s}{V_s} = 1$`,
        to: S`\frac{\T{Vo-1}{V_o}}{\T{Vs-2}{V_s}} = \T{D-1}{D}`,
        why: S`On the right, $V_s$ on top and $V_s$ underneath divide to $1$, and $D\cdot 1 = D$.` },
      { kind: 'result', label: 'Read it from right to left',
        to: S`\T{D-1}{D} = \frac{\T{Vo-1}{V_o}}{\T{Vs-2}{V_s}}`, arrows: { 'D-1': 'swap sides' },
        why: S`$a = b$ says the same as $b = a$. The duty cycle is the ratio of output to input voltage.` },
    ] },
    // 7
    { type: 'derive', title: S`With numbers: $V_s = 24$ V, wanted $V_o = 18$ V`, given: S`\T{Vs-0}{V_s} = 24\text{ V},\quad \T{Vo-0}{V_o} = 18\text{ V}`, colors: BUCK, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`D = \frac{\T{Vo-x}{V_o}}{\T{Vs-x}{V_s}}\qquad V_o = \T{Vo-1}{18},\ V_s = \T{Vs-1}{24}`,
        to: S`D = \frac{\T{Vo-1}{18\text{ V}}}{\T{Vs-1}{24\text{ V}}}`, arrows: { 'Vo-1': 'Vo', 'Vs-1': 'Vs' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$18 \div 24$`, to: S`D = 0.75`,
        why: S`$18 \div 24 = 0.75$. Volt over volt cancels: the duty cycle has no unit. The switch is on $75\,\%$ of each period.` },
      { kind: 'check', label: 'Put the answer back in',
        from: S`\T{D-x}{D}\,V_s\qquad D = \T{D-1}{0.75}`,
        to: S`\T{D-1}{0.75}\cdot 24\text{ V} = 18\text{ V} = V_o\ \checkmark`, arrows: { 'D-1': '' },
        why: S`It gives back the wanted $18$ V, so $D = 0.75$ is right.` },
    ] },
    // 8
    { type: 'guided', title: 'Your turn: period, duty cycle and on-time (Exercise 3 style)', problem: S`A buck converter switches at $f_s = 40$ kHz and must turn $V_s = 48$ V into $V_o = 12$ V. Find the switching period $T_s$, the duty cycle $D$ and the on-time $t_{on} = D\,T_s$.`, steps: [
      { prompt: S`Prefix first: $f_s = 40$ kHz in Hz:`, ask: { kind: 'numeric', answer: '40000', label: 'fs (Hz) =' }, hint: S`kilo means $10^3 = 1000$.`, reveal: S`$f_s = 40\cdot 1000 = 40\,000$ Hz.` },
      { prompt: S`The switching period $T_s = \frac{1}{f_s}$, in µs:`, ask: { kind: 'numeric', answer: '25', label: 'Ts (µs) =' }, hint: S`$\frac{1}{40\,000} = 0.000\,025$ s; one µs is $0.000\,001$ s.`, reveal: S`$T_s = \frac{1}{40\,000}$ s $= 0.000\,025$ s $= 25\ \mu$s.` },
      { prompt: S`Solve $V_o = D\,V_s$ for $D$: both sides $\div V_s$, then $\frac{V_s}{V_s} = 1$:`, show: S`$D = \dfrac{V_o}{V_s}$`, why: 'The same two steps as the worked example.' },
      { prompt: S`The duty cycle $D$:`, ask: { kind: 'numeric', answer: '0.25', label: 'D =' }, hint: S`$D = \frac{12}{48}$.`, reveal: S`$D = \frac{12\text{ V}}{48\text{ V}} = 0.25$.` },
      { prompt: S`The on-time $t_{on} = D\,T_s$, in µs:`, ask: { kind: 'numeric', answer: '6.25', label: 'on-time (µs) =' }, hint: S`$0.25\cdot 25\ \mu$s.`, reveal: S`$t_{on} = 0.25\cdot 25\ \mu\text{s} = 6.25\ \mu$s.` },
    ], finale: S`Prefixes to powers of ten, $T_s = 1/f_s$, one division to get $D$, and $t_{on} = D\,T_s$: the switch is on $6.25\ \mu$s of every $25\ \mu$s.` },
    // 9
    { type: 'derive', symbolic: true, title: S`Boost converter: solve $\frac{V_o}{V_s} = \frac{1}{1 - D}$ for $D$`, colors: BOOST, steps: [
      { kind: 'both', label: S`$1/\ldots$ of both sides`,
        from: S`\frac{\T{Vo-1}{V_o}}{\T{Vs-1}{V_s}} = \frac{1}{\T{omd-1}{1 - D}}`,
        to: S`\frac{\T{Vs-1}{V_s}}{\T{Vo-1}{V_o}} = \frac{\T{omd-1}{1 - D}}{1}`, arrows: { 'Vo-1': 'flip', 'Vs-1': 'flip', 'omd-1': 'flip' },
        why: S`If two numbers are equal, their reciprocals are equal too. One over a fraction turns it upside down, so both sides flip.` },
      { kind: 'calc', label: S`$\div 1$ changes nothing`,
        to: S`\frac{V_s}{V_o} = \T{omd-1}{1 - D}`,
        why: S`Anything divided by $1$ is itself.` },
      { kind: 'both', label: S`Both sides $+D$`,
        from: S`\frac{V_s}{V_o} = 1 - \T{D-1}{D}`,
        to: S`\frac{V_s}{V_o} + \T{D-2}{D} = 1 - \T{D-1}{D} + \T{D-3}{D}`,
        why: S`$D$ carries a minus sign on the right. Adding $D$ to both sides will remove it there.` },
      { kind: 'cancel', label: S`$-D + D = 0$`,
        from: S`\frac{V_s}{V_o} + \T{D-2}{D} = 1 - \T{c-1}{D} + \T{c-2}{D}`,
        to: S`\frac{V_s}{V_o} + \T{D-2}{D} = 1`,
        why: S`On the right, $-D$ and $+D$ add up to $0$, and $1$ is left.` },
      { kind: 'both', label: S`Both sides $-\frac{V_s}{V_o}$`,
        from: S`\T{f-1}{\frac{V_s}{V_o}} + D = 1`,
        to: S`\T{f-1}{\frac{V_s}{V_o}} + D - \T{f-2}{\frac{V_s}{V_o}} = 1 - \T{f-3}{\frac{V_s}{V_o}}`,
        why: S`$\frac{V_s}{V_o}$ is added to $D$ on the left. Subtracting it on both sides will remove it there.` },
      { kind: 'cancel', label: S`$\frac{V_s}{V_o} - \frac{V_s}{V_o} = 0$`,
        from: S`\T{c-3}{\frac{V_s}{V_o}} + D - \T{c-4}{\frac{V_s}{V_o}} = 1 - \T{f-3}{\frac{V_s}{V_o}}`,
        to: S`D = 1 - \T{f-3}{\frac{V_s}{V_o}}`,
        why: S`On the left the two copies of $\frac{V_s}{V_o}$ cancel, and $D$ stands alone.` },
    ] },
    // 10
    { type: 'derive', title: S`With numbers: $V_s = 12$ V boosted to $V_o = 30$ V`, given: S`\T{Vs-0}{V_s} = 12\text{ V},\quad \T{Vo-0}{V_o} = 30\text{ V}`, colors: BOOST, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`D = 1 - \frac{\T{Vs-x}{V_s}}{\T{Vo-x}{V_o}}\qquad V_s = \T{Vs-1}{12},\ V_o = \T{Vo-1}{30}`,
        to: S`D = 1 - \frac{\T{Vs-1}{12\text{ V}}}{\T{Vo-1}{30\text{ V}}}`, arrows: { 'Vs-1': 'Vs', 'Vo-1': 'Vo' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$12 \div 30$`, to: S`D = 1 - 0.4`, why: S`$12 \div 30 = 0.4$, and the volts cancel.` },
      { kind: 'calc', label: S`$1 - 0.4$`, to: S`D = 0.6`, why: S`$1 - 0.4 = 0.6$: the switch is on $60\,\%$ of the time.` },
      { kind: 'check', label: 'Into the starting equation',
        from: S`\frac{V_o}{V_s} = \frac{30}{12} = 2.5\qquad \frac{1}{1 - \T{D-x}{D}},\ \ D = \T{D-1}{0.6}`,
        to: S`\frac{1}{1 - \T{D-1}{0.6}} = \frac{1}{0.4} = 2.5 = \frac{V_o}{V_s}\ \checkmark`, arrows: { 'D-1': '' },
        why: S`Both sides of $\frac{V_o}{V_s} = \frac{1}{1 - D}$ give $2.5$, so $D = 0.6$ is right.` },
    ] },
    // 11
    { type: 'derive', symbolic: true, title: S`Load power: solve $P = \frac{V^2}{R}$ for the voltage $V$`, colors: PWR, steps: [
      { kind: 'both', label: S`Both sides $\times R$`,
        from: S`\T{P-1}{P} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}`,
        to: S`\T{P-1}{P}\cdot\T{R-2}{R} = \frac{\T{V-1}{V^2}}{\T{R-1}{R}}\cdot\T{R-3}{R}`,
        why: S`$V^2$ is divided by $R$. Multiplying both sides by $R$ undoes that.` },
      { kind: 'cancel', label: S`$\frac{R}{R} = 1$`,
        to: S`\T{P-1}{P}\cdot\T{R-2}{R} = \T{V-1}{V^2}`,
        why: S`On the right, divided by $R$ and then multiplied by $R$ is $1$; $V^2$ is left.` },
      { kind: 'result', label: 'Read it from right to left',
        to: S`\T{V-1}{V^2} = \T{P-1}{P}\,\T{R-2}{R}`, arrows: { 'V-1': 'swap sides' },
        why: S`$a = b$ says the same as $b = a$; now the unknown is on the left.` },
      { kind: 'both', label: S`$\sqrt{\ }$ of both sides`,
        to: S`\T{s-1}{\sqrt{V^2}} = \sqrt{\T{P-1}{P}\,\T{R-2}{R}}`,
        why: S`$V$ is squared. A square is undone by a square root, taken of both sides.` },
      { kind: 'calc', label: S`$\sqrt{V^2} = V$`,
        to: S`\T{s-1}{V} = \sqrt{P\,R}`,
        why: S`The square root of a square gives the number back. We keep the positive root: the size of a voltage is positive.` },
    ] },
    // 12
    { type: 'derive', title: S`With numbers: an $8\ \Omega$ load that must take $50$ W`, given: S`\T{P-0}{P} = 50\text{ W},\quad \T{R-0}{R} = 8\ \Omega`, colors: PWR, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`V = \sqrt{\T{P-x}{P}\,\T{R-x}{R}}\qquad P = \T{P-1}{50},\ R = \T{R-1}{8}`,
        to: S`V = \sqrt{\T{P-1}{50}\cdot\T{R-1}{8}}`, arrows: { 'P-1': 'P', 'R-1': 'R' },
        why: 'Each number keeps the colour of the symbol it replaces.' },
      { kind: 'calc', label: S`$50\cdot 8$`, to: S`V = \sqrt{400}`, why: S`$50\cdot 8 = 400$. Units: watt times ohm is $\text{V}\cdot\text{A}\cdot\frac{\text{V}}{\text{A}} = \text{V}^2$.` },
      { kind: 'calc', label: S`$\sqrt{400}$`, to: S`V = 20\text{ V}`, why: S`$20\cdot 20 = 400$, and the square root of $\text{V}^2$ is V.` },
      { kind: 'check', label: 'Put the answer back in',
        from: S`\frac{\T{V-x}{V}^2}{R}\qquad V = \T{V-1}{20}`,
        to: S`\frac{\T{V-1}{20}^2}{8} = \frac{400}{8} = 50\text{ W} = P\ \checkmark`, arrows: { 'V-1': '' },
        why: S`It gives back the $50$ W, so $V = 20$ V is right.` },
    ] },
    // 13
    { type: 'callout', kind: 'key', title: 'Percentages, efficiency and margins', html: S`<p>A percentage is hundredths: $95\,\% = \frac{95}{100} = 0.95$. The efficiency $\eta$ says what fraction of the input power reaches the output, $P_o = \eta\,P_{in}$; the rest, $P_{in} - P_o$, is lost as heat. A safety margin of $20\,\%$ means $100\,\% + 20\,\% = 120\,\%$, a factor $1.2$: a switch on a $400$ V link is rated at least $1.2\cdot 400 = 480$ V.</p><p>The divider of the first figure has the same current in both resistors, so $\eta = \frac{V_{out}\,I}{V_{in}\,I} = \frac{V_{out}}{V_{in}} = \frac{4.9}{24} \approx 20\,\%$. A switching converter reaches $95\,\%$ and more: that is why power electronics switches instead.</p>` },
    // 14
    { type: 'guided', title: 'Your turn: input power, losses and the switch rating', problem: S`A buck converter on a $V_s = 400$ V DC link delivers $P_o = 190$ W with the efficiency $\eta = 95\,\%$. Its switch needs a $20\,\%$ voltage margin.`, steps: [
      { prompt: S`$95\,\%$ as a decimal:`, ask: { kind: 'numeric', answer: '0.95', label: 'η =' }, hint: S`Percent means hundredths: $\frac{95}{100}$.`, reveal: S`$\eta = \frac{95}{100} = 0.95$.` },
      { prompt: S`Solve $P_o = \eta\,P_{in}$ for $P_{in}$: both sides $\div\eta$, then $\frac{\eta}{\eta} = 1$:`, show: S`$P_{in} = \dfrac{P_o}{\eta}$`, why: S`Exactly the buck step $V_o = D\,V_s \Rightarrow D = \frac{V_o}{V_s}$, with $\eta$ dividing instead of $V_s$.` },
      { prompt: S`The input power $P_{in}$ in W:`, ask: { kind: 'numeric', answer: '200', label: 'Pin (W) =' }, hint: S`$\frac{190}{0.95}$.`, reveal: S`$P_{in} = \frac{190}{0.95} = 200$ W.` },
      { prompt: S`The losses $P_{in} - P_o$ in W:`, ask: { kind: 'numeric', answer: '10', label: 'losses (W) =' }, hint: S`$200 - 190$.`, reveal: S`$200 - 190 = 10$ W of heat.` },
      { prompt: S`The switch voltage rating with a $20\,\%$ margin, $1.2\cdot V_s$, in V:`, ask: { kind: 'numeric', answer: '480', label: 'rating (V) =' }, hint: S`$100\,\% + 20\,\% = 1.2$; $1.2\cdot 400$.`, reveal: S`$1.2\cdot 400 = 480$ V: pick a $600$ V part, the next standard rating.` },
    ], finale: S`Percent to a decimal, one division for $P_{in}$, a subtraction for the losses, and a factor $1.2$ for the margin.` },
    // 15
    { type: 'quiz', question: S`A switch sits on a $600$ V DC link and needs a $25\,\%$ voltage margin. What must its rating be at least?`,
      choices: ['625 V', '750 V', '800 V', '1200 V'], answer: 1,
      explain: S`$100\,\% + 25\,\% = 125\,\% = 1.25$, and $1.25\cdot 600 = 750$ V. Adding $25$ V would be $25$ volts, not $25$ percent.` },
  ],
  lecture: [
    { say: 'Can you get 5 volts from a 24 volt source with only two resistors? Yes: this voltage divider, with resistor R 1 of 4.7 ohms and resistor R 2 of 1.2 ohms, gives an output voltage V out of almost 5 volts.', show: 1 },
    { say: 'The output voltage V out is equal to resistor R 2, divided by resistor R 1 plus resistor R 2, times the input voltage V in. 4.7 plus 1.2 is 5.9, and 1.2 over 5.9, times 24, is about 4.9 volts. It works, but you will see how much power it wastes.',
      write: S`V_{out} = \frac{R_2}{R_1 + R_2}\,V_{in} = \frac{1.2}{4.7 + 1.2}\cdot 24 = \frac{1.2}{5.9}\cdot 24 \approx 4.9\ \text{V}` },
    { say: 'Power electronics does the job with a fast switch instead, and its numbers carry prefixes: microseconds, kilohertz, millihenries, microfarads. Before you calculate, replace each prefix by its power of ten: micro is 10 to the minus 6, milli 10 to the minus 3, kilo 10 to the 3.', clear: true, show: 2 },
    { say: 'A converter switch turns on and off, again and again. One on plus one off is the switching period T s. The switch is on for the fraction D of it, the duty cycle D, so the on-time is the duty cycle D times the switching period T s.', clear: true, show: 3 },
    { say: 'The switching frequency f s counts the periods in one second. So the switching period T s is equal to 1 divided by the switching frequency f s.',
      show: { type: 'board', title: 'Period and frequency', tex: S`T_s = \frac{1}{f_s}` } },
    { say: 'At a switching frequency f s of 50 kilohertz, that is 1 divided by 50000 hertz: 0.00002 seconds, or 20 microseconds. And 1 over hertz is seconds, so the unit checks out.',
      write: S`T_s = \frac{1}{50\ \text{kHz}} = \frac{1}{50\,000\ \text{Hz}} = 0.000\,02\ \text{s} = 20\ \mu\text{s}` },
    { say: 'Now the most important skill: rearranging a formula. The one rule: whatever you do to one side, do to the other side, and do one operation per line.', clear: true,
      show: { type: 'board', title: 'The one rule', html: 'Same operation on both sides. One operation per line.' } },
    { say: 'The buck converter gives an output voltage V o equal to the duty cycle D times the source voltage V s. To get the duty cycle D alone, divide both sides by the source voltage V s, because the duty cycle D is multiplied by it.', show: 6, step: 0 },
    { say: 'On the right, the source voltage V s divided by the source voltage V s is 1, so only the duty cycle D is left.', step: 1 },
    { say: 'Read it from right to left: a equals b says the same as b equals a.', step: 2,
      moves: { 'D-1': 'The duty cycle D crosses to the left side. The duty cycle D is equal to the output voltage V o divided by the source voltage V s.' } },
    { say: 'With numbers: a source voltage V s of 24 volts, and we want an output voltage V o of 18 volts.', show: 7, step: 0,
      moves: { 'Vo-1': '18 volts goes on top, in place of the output voltage V o.', 'Vs-1': 'And 24 volts goes underneath, in place of the source voltage V s.' } },
    { say: '18 divided by 24 is 0.75. Volts over volts cancel, so the duty cycle D has no unit: the switch is on 75 percent of the time.', step: 1 },
    { say: 'Check: put the answer back in.', step: 2,
      moves: { 'D-1': 'The duty cycle D of 0.75 slides in. 0.75 times 24 volts is 18 volts, the output voltage V o we wanted.' } },
    { say: 'Your turn: the question of exercise 3. A switching frequency f s of 40 kilohertz, 48 volts in and 12 volts out. Find the switching period T s, the duty cycle D and the on-time, one step at a time.', clear: true, show: 8 },
    { say: 'Right: 6.25 microseconds of on-time. Now the boost converter: the output voltage V o divided by the source voltage V s is equal to 1 divided by 1 minus the duty cycle D. The duty cycle D sits under a fraction bar, so first take 1 over both sides.', clear: true, show: 9, step: 0,
      moves: { 'Vo-1': 'The output voltage V o drops from the top to the bottom.', 'Vs-1': 'The source voltage V s rises from the bottom to the top.', 'omd-1': 'And 1 minus the duty cycle D rises from under the fraction bar to the top.' } },
    { say: 'Dividing by 1 changes nothing, so the right side is just 1 minus the duty cycle D.', step: 1 },
    { say: 'The duty cycle D carries a minus sign. Add the duty cycle D to both sides.', step: 2 },
    { say: 'On the right, minus the duty cycle D plus the duty cycle D is 0, and 1 is left.', step: 3 },
    { say: 'Now subtract the source voltage V s over the output voltage V o from both sides.', step: 4 },
    { say: 'On the left, the two copies of V s over V o cancel. So the duty cycle D is equal to 1 minus the source voltage V s divided by the output voltage V o.', step: 5 },
    { say: 'With numbers: a source voltage V s of 12 volts, boosted to an output voltage V o of 30 volts.', show: 10, step: 0,
      moves: { 'Vs-1': '12 volts goes on top, in place of the source voltage V s.', 'Vo-1': 'And 30 volts goes underneath, in place of the output voltage V o.' } },
    { say: '12 divided by 30 is 0.4.', step: 1 },
    { say: '1 minus 0.4 is 0.6: the duty cycle D is 0.6.', step: 2 },
    { say: 'Check it in the starting equation.', step: 3,
      moves: { 'D-1': 'The duty cycle D of 0.6 slides in. 1 divided by 0.4 is 2.5, and 30 volts over 12 volts is 2.5 as well.' } },
    { say: 'A load resistor R takes the power P equal to the voltage V squared, divided by the resistance R. To find the voltage V, multiply both sides by the resistance R, because the resistance R divides.', clear: true, show: 11, step: 0 },
    { say: 'On the right, divided by the resistance R and then times the resistance R is 1, so the voltage V squared is left.', step: 1 },
    { say: 'Read it from right to left, so the unknown is on the left.', step: 2,
      moves: { 'V-1': 'The voltage V squared crosses to the left side: it is equal to the power P times the resistance R.' } },
    { say: 'The voltage V is squared. A square is undone by a square root, so take the square root of both sides.', step: 3 },
    { say: 'The square root of the voltage V squared is the voltage V, and we keep the positive root. So the voltage V is equal to the square root of the power P times the resistance R.', step: 4 },
    { say: 'With numbers: a load resistance R of 8 ohms must take a power P of 50 watts.', show: 12, step: 0,
      moves: { 'P-1': '50 takes the place of the power P.', 'R-1': 'And 8 takes the place of the resistance R.' } },
    { say: '50 times 8 is 400. Watts times ohms is volts squared.', step: 1 },
    { say: 'The square root of 400 is 20, so the voltage V is 20 volts.', step: 2 },
    { say: 'Check: put the answer back in.', step: 3,
      moves: { 'V-1': 'The voltage V of 20 slides in. 20 squared is 400, and 400 divided by 8 ohms is 50 watts, the power P.' } },
    { say: 'Last tool: percentages. A converter\'s output power P o is equal to its efficiency eta times its input power P in. A percentage is hundredths, so 95 percent is 0.95.', clear: true,
      show: { type: 'board', title: 'Efficiency', tex: S`P_o = \eta\,P_{in},\qquad 95\,\% = \frac{95}{100} = 0.95` } },
    { say: 'Back to the divider: the same current I flows through both resistors, so its efficiency eta is the output voltage V out over the input voltage V in. 4.9 over 24 is about 0.20: only 20 percent reaches the load.',
      write: S`\eta = \frac{V_{out}\,I}{V_{in}\,I} = \frac{V_{out}}{V_{in}} = \frac{4.9}{24} \approx 0.20 = 20\,\%` },
    { say: 'Margins work the same way. A 20 percent margin is 100 percent plus 20 percent, a factor 1.2. A switch on a 400 volt link must be rated for 1.2 times 400 volts, which is 480 volts.',
      write: S`V_{rated} = 1.2\cdot 400\ \text{V} = 480\ \text{V}` },
    { say: 'Your turn: the input power P in, the losses and the switch rating of a buck converter.', clear: true, show: 14 },
    { say: 'Right: 200 watts in, 10 watts lost as heat. A quick check on margins.', clear: true, show: 15 },
    { say: 'Right: 1.25 times 600 is 750 volts. To sum up: prefixes become powers of ten, the period is 1 over the frequency, one operation on both sides per line, and percentages become decimals.', clear: true,
      show: { type: 'board', title: 'The toolkit', tex: S`T_s = \frac{1}{f_s},\qquad D = \frac{V_o}{V_s},\qquad D = 1 - \frac{V_s}{V_o},\qquad V = \sqrt{P\,R}`, html: 'prefix → power of ten · same operation on both sides · % → decimal' } },
  ],
};

// walkthrough helper: one numbers derivation
const walk = (intro, steps, colors) => [{ type: 'text', html: intro }, { type: 'derive', colors, steps }];

export const assignments = [
  {
    id: 'pf-duty-cycles',
    title: 'Problem 1 — Period, duty cycle and on-time',
    difficulty: 'core',
    examples: ['units-algebra'],
    statement: S`<p>A buck converter switches at $f_s = 20$ kHz and turns $V_s = 36$ V into $V_o = 9$ V (the buck converter gives $V_o = D\,V_s$). Separately, a boost converter ($\frac{V_o}{V_s} = \frac{1}{1 - D}$) raises $V_s = 24$ V to $V_o = 40$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`The switching period $T_s$ of the buck converter, in µs.`, kind: 'numeric', answer: '50', tol: 0.001,
        hints: [S`The period is the reciprocal of the frequency.`, S`$T_s = \frac{1}{f_s}$ with $f_s = 20$ kHz $= 20\,000$ Hz.`, S`$T_s = \frac{1}{20\,000}$ s, then convert to µs.`],
        walkthrough: walk(S`<p>We turn the prefix into a power of ten and take the reciprocal.</p>`, [
          { kind: 'sub', label: S`$f_s = 20\,000$ Hz`, from: S`T_s = \frac{1}{\T{f-x}{f_s}}\qquad f_s = \T{f-1}{20\,000\text{ Hz}}`, to: S`T_s = \frac{1}{\T{f-1}{20\,000\text{ Hz}}}`, arrows: { 'f-1': '' }, why: S`kilo means $1000$, so $20$ kHz $= 20\,000$ Hz.` },
          { kind: 'calc', label: S`$1 \div 20\,000$`, to: S`T_s = 0.000\,05\text{ s}`, why: S`$\frac{1}{\text{Hz}}$ is seconds.` },
          { kind: 'calc', label: 'In µs', to: S`T_s = 50\ \mu\text{s}`, why: S`One µs is $0.000\,001$ s, and $0.000\,05 \div 0.000\,001 = 50$.` },
        ], { f: 1 }) },
      { label: '(b)', prompt: S`The duty cycle $D$ of the buck converter.`, kind: 'numeric', answer: '0.25', tol: 0.001,
        hints: [S`Solve $V_o = D\,V_s$ for $D$ first.`, S`Both sides $\div V_s$: $D = \frac{V_o}{V_s}$.`, S`$D = \frac{9}{36}$.`],
        walkthrough: walk(S`<p>From the worked example, $V_o = D\,V_s$ rearranges to $D = \frac{V_o}{V_s}$ (both sides $\div V_s$). We put in the values.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`D = \frac{\T{Vo-x}{V_o}}{\T{Vs-x}{V_s}}\qquad V_o = \T{Vo-1}{9},\ V_s = \T{Vs-1}{36}`, to: S`D = \frac{\T{Vo-1}{9\text{ V}}}{\T{Vs-1}{36\text{ V}}}`, arrows: { 'Vo-1': '', 'Vs-1': '' }, why: 'Each number replaces its symbol.' },
          { kind: 'calc', label: S`$9 \div 36$`, to: S`D = 0.25`, why: S`Check: $0.25\cdot 36 = 9$ V.` },
        ], BUCK) },
      { label: '(c)', prompt: S`The on-time $t_{on} = D\,T_s$ of the buck switch, in µs.`, kind: 'numeric', answer: '12.5', tol: 0.001,
        hints: [S`The switch is on for the fraction $D$ of each period.`, S`$t_{on} = D\,T_s$ with $D = 0.25$ and $T_s = 50\ \mu$s.`, S`$0.25\cdot 50$.`],
        walkthrough: walk(S`<p>We multiply the duty cycle by the period.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`t_{on} = \T{D-x}{D}\,T_s\qquad D = \T{D-1}{0.25},\ T_s = 50\ \mu\text{s}`, to: S`t_{on} = \T{D-1}{0.25}\cdot 50\ \mu\text{s}`, arrows: { 'D-1': '' }, why: S`$D$ from (b), $T_s$ from (a).` },
          { kind: 'calc', label: S`$0.25\cdot 50$`, to: S`t_{on} = 12.5\ \mu\text{s}`, why: S`The switch is on $12.5\ \mu$s and off $37.5\ \mu$s of every $50\ \mu$s.` },
        ], BUCK) },
      { label: '(d)', prompt: S`The duty cycle $D$ of the boost converter.`, kind: 'numeric', answer: '0.4', tol: 0.001,
        hints: [S`Rearrange the boost formula for $D$ as in the worked example.`, S`$D = 1 - \frac{V_s}{V_o}$.`, S`$D = 1 - \frac{24}{40}$.`],
        walkthrough: walk(S`<p>The worked example rearranged $\frac{V_o}{V_s} = \frac{1}{1 - D}$ to $D = 1 - \frac{V_s}{V_o}$. We put in the values.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`D = 1 - \frac{\T{Vs-x}{V_s}}{\T{Vo-x}{V_o}}\qquad V_s = \T{Vs-1}{24},\ V_o = \T{Vo-1}{40}`, to: S`D = 1 - \frac{\T{Vs-1}{24}}{\T{Vo-1}{40}}`, arrows: { 'Vs-1': '', 'Vo-1': '' }, why: 'Each number replaces its symbol.' },
          { kind: 'calc', label: S`$24 \div 40$`, to: S`D = 1 - 0.6`, why: S`$24 \div 40 = 0.6$.` },
          { kind: 'calc', label: S`$1 - 0.6$`, to: S`D = 0.4`, why: S`Check: $\frac{1}{1 - 0.4} = \frac{1}{0.6} \approx 1.667$ and $\frac{40}{24} \approx 1.667$.` },
        ], BOOST) },
    ],
  },
  {
    id: 'pf-power-margin',
    title: 'Problem 2 — Load voltage, efficiency and a safety margin',
    difficulty: 'core',
    examples: ['units-algebra'],
    statement: S`<p>A converter fed from $V_s = 48$ V must deliver $P_o = 72$ W into a load resistor $R = 8\ \Omega$ ($P = \frac{V^2}{R}$). Its efficiency is $\eta = 90\,\%$ ($P_o = \eta\,P_{in}$).</p>`,
    parts: [
      { label: '(a)', prompt: S`The load voltage $V$, in V.`, kind: 'numeric', answer: '24', tol: 0.001,
        hints: [S`Rearrange $P = \frac{V^2}{R}$ for $V$ first.`, S`$V = \sqrt{P\,R}$.`, S`$V = \sqrt{72\cdot 8}$.`],
        walkthrough: walk(S`<p>From the worked example, $P = \frac{V^2}{R}$ rearranges to $V = \sqrt{P\,R}$. We put in the values.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`V = \sqrt{\T{P-x}{P}\,\T{R-x}{R}}\qquad P = \T{P-1}{72},\ R = \T{R-1}{8}`, to: S`V = \sqrt{\T{P-1}{72}\cdot\T{R-1}{8}}`, arrows: { 'P-1': '', 'R-1': '' }, why: 'Each number replaces its symbol.' },
          { kind: 'calc', label: S`$72\cdot 8$`, to: S`V = \sqrt{576}`, why: S`$72\cdot 8 = 576$ (watt times ohm is volt squared).` },
          { kind: 'calc', label: S`$\sqrt{576}$`, to: S`V = 24\text{ V}`, why: S`$24\cdot 24 = 576$. Check: $\frac{24^2}{8} = 72$ W.` },
        ], PWR) },
      { label: '(b)', prompt: S`The input power $P_{in}$, in W.`, kind: 'numeric', answer: '80', tol: 0.001,
        hints: [S`Turn the percentage into a decimal, and rearrange $P_o = \eta\,P_{in}$.`, S`Both sides $\div\eta$: $P_{in} = \frac{P_o}{\eta}$ with $\eta = 0.9$.`, S`$P_{in} = \frac{72}{0.9}$.`],
        walkthrough: walk(S`<p>$90\,\% = 0.9$. Dividing both sides of $P_o = \eta\,P_{in}$ by $\eta$ gives $P_{in} = \frac{P_o}{\eta}$.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`P_{in} = \frac{\T{P-x}{P_o}}{\T{e-x}{\eta}}\qquad P_o = \T{P-1}{72},\ \eta = \T{e-1}{0.9}`, to: S`P_{in} = \frac{\T{P-1}{72}}{\T{e-1}{0.9}}`, arrows: { 'P-1': '', 'e-1': '' }, why: 'Each number replaces its symbol.' },
          { kind: 'calc', label: S`$72 \div 0.9$`, to: S`P_{in} = 80\text{ W}`, why: S`Check: $0.9\cdot 80 = 72$ W.` },
        ], { P: 1, e: 2 }) },
      { label: '(c)', prompt: S`The losses $P_{in} - P_o$, in W.`, kind: 'numeric', answer: '8', tol: 0.001,
        hints: [S`What goes in but does not come out is heat.`, S`$P_{in} - P_o = 80 - 72$.`],
        walkthrough: walk(S`<p>The losses are the input power minus the output power.</p>`, [
          { kind: 'calc', label: S`$80 - 72$`, from: S`P_{loss} = P_{in} - P_o = 80 - 72`, to: S`P_{loss} = 8\text{ W}`, why: S`$8$ W is $10\,\%$ of the $80$ W input, matching $\eta = 90\,\%$.` },
        ]) },
      { label: '(d)', prompt: S`The switch must block $V_s$ with a $20\,\%$ margin. Its voltage rating, in V.`, kind: 'numeric', answer: '57.6', tol: 0.001,
        hints: [S`A $20\,\%$ margin is a factor: $100\,\% + 20\,\%$.`, S`Rating $= 1.2\cdot V_s$.`, S`$1.2\cdot 48$.`],
        walkthrough: walk(S`<p>$100\,\% + 20\,\% = 120\,\% = 1.2$, so the rating is $1.2$ times the voltage.</p>`, [
          { kind: 'calc', label: S`$1.2\cdot 48$`, from: S`V_{rated} = 1.2\cdot V_s = 1.2\cdot 48\text{ V}`, to: S`V_{rated} = 57.6\text{ V}`, why: S`$48 + 0.2\cdot 48 = 48 + 9.6 = 57.6$ V; a $60$ V part would do.` },
        ]) },
    ],
  },
];
