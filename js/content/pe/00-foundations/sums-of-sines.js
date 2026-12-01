// Power Electronics chapter 0 — lesson sums-of-sines: adding sines of different frequencies, harmonic number n and
// frequency n·f0, sigma notation over odd n, the 1/n amplitude pattern of a square wave, the square root of a sum of
// squares (THD) and percentages. Numbers computed with python3 (scratchpad pe-foundations-b/nums.py):
// 4·400/π = 509.30 V, 169.77, 101.86, 72.76, 56.59 V; THD to the 9th = 42.88 %, to the 7th = 41.41 %; 4·48/π = 61.12 V …
const S = String.raw;

const HARM = { n: 1, f: 2, F: 3, c: 4 };
const SIG = { A: 1, n: 2 };
const THD = { a: 1, b: 2, c: 3, d: 4, e: 5, V: 6 };

// Amplitude spectrum of a 400 V square wave: bars at n = 1…10 (odd only), heights ∝ 4·400/(nπ).
const SPEC = [[1, '509.3'], [3, '169.8'], [5, '101.9'], [7, '72.8'], [9, '56.6']];
const SPEC_SVG = `<svg viewBox="0 0 440 230" role="img" aria-label="Amplitude spectrum of a 400 V square wave: bars at harmonic numbers 1, 3, 5, 7 and 9 with heights 509.3, 169.8, 101.9, 72.8 and 56.6 volts; the even harmonics 2, 4, 6, 8 and 10 have no bar (0 V).">
  <path class="ax" d="M40 190H425M40 190V20"/>
  <text class="svgtxt-i" x="410" y="212">n</text><text class="svgtxt" x="46" y="28">Vn (V)</text>
  ${Array.from({ length: 10 }, (_, i) => `<text class="svgtxt" x="${76 + i * 34}" y="208">${i + 1}</text>`).join('')}
  ${SPEC.map(([n, v]) => { const x = 46 + n * 34 - 6, h = (Number(v) / 509.3) * 145; return `<path class="sa" style="stroke-width:9" d="M${x + 6} 190V${(190 - h).toFixed(1)}"/><text class="ca" x="${x - 8}" y="${(184 - h).toFixed(1)}">${v}</text>`; }).join('')}
  <text class="svgtxt" x="230" y="226">frequency = n · 50 Hz</text>
</svg>`;

export const lesson = {
  id: 'sums-of-sines',
  title: 'Sums of sines: harmonics, Σ and THD',
  blocks: [
    // 0
    { type: 'text', html: S`<p>An inverter cannot make a clean sine: it switches its output between $+V_{dc}$ and $-V_{dc}$, a square wave. Fourier's idea, used in lectures 7 and 8, is that such a periodic wave is a <b>sum of sines</b>: a <b>fundamental</b> at the switching frequency $f_0$ plus <b>harmonics</b> at $2f_0, 3f_0, \dots$ This lesson teaches how to read that sum: harmonic numbers and frequencies, the sigma sign $\Sigma$, the $\frac1n$ amplitude pattern of a square wave, and the total harmonic distortion $\mathrm{THD}$, a square root of a sum of squares written as a percentage.</p>` },
    // 1
    { type: 'widget', name: 'plot', config: {
      title: 'A fundamental plus its 3rd harmonic',
      functions: [
        { expr: 'sin(x)', label: S`fundamental $\sin\alpha$`, dash: true },
        { expr: 'a3*sin(3*x)', label: S`3rd harmonic $a_3\sin 3\alpha$`, dash: true },
        { expr: 'sin(x) + a3*sin(3*x)', label: 'sum' },
      ],
      params: { a3: { min: 0, max: 0.5, value: 0, step: 0.01, label: S`$a_3$` } },
      animate: { param: 'a3', from: 0, to: 0.333, duration: 3000 },
      xlim: [0, 6.6], ylim: [-1.5, 1.5], xlabel: 'α (rad)',
      readout: S`$v = \sin\alpha + {{a3}}\sin 3\alpha$: the 3rd harmonic makes 3 cycles in one cycle of the fundamental.`,
    } },
    // 2
    { type: 'callout', kind: 'def', title: 'Harmonic number and harmonic frequency', html: S`<p>A wave that repeats with the fundamental frequency $f_0$ (period $T_0 = \frac{1}{f_0}$) can only contain sines that also repeat every $T_0$: frequencies $f_n = n\,f_0$ with $n = 1, 2, 3, \dots$ The whole number $n$ is the <b>harmonic number</b>; $n = 1$ is the fundamental. At $f_0 = 50$ Hz: the 3rd harmonic is at $150$ Hz, the 5th at $250$ Hz. In angle form the $n$-th harmonic is $\sin(n\alpha)$: $n$ cycles per $2\pi$.</p>` },
    // 3
    { type: 'derive', title: S`Harmonics of $f_0 = 50$ Hz: the 7th, and which one sits at $650$ Hz`, given: S`\T{f-0}{f_0} = 50\text{ Hz}`, colors: HARM, steps: [
      { kind: 'sub', label: S`The 7th harmonic: $f_n = n\,f_0$ with $n = 7$`,
        from: S`f_n = \T{n-x}{n}\,\T{f-x}{f_0}\qquad n = \T{n-1}{7},\ f_0 = \T{f-1}{50\text{ Hz}}`,
        to: S`f_7 = \T{n-1}{7}\cdot\T{f-1}{50\text{ Hz}}`, arrows: { 'n-1': 'n', 'f-1': 'f₀' },
        why: S`The $n$-th harmonic makes $n$ cycles while the fundamental makes one, so its frequency is $n$ times as high.` },
      { kind: 'calc', label: S`$7\cdot 50$`, to: S`f_7 = 350\text{ Hz}`, why: S`$7\cdot 50 = 350$.` },
      { kind: 'sub', label: S`Which harmonic is at $650$ Hz? Put in $f_n$ and $f_0$`,
        from: S`f_n = n\,f_0\qquad f_n = \T{F-1}{650},\ f_0 = \T{f-2}{50}`,
        to: S`\T{F-1}{650} = n\cdot\T{f-2}{50}`, arrows: { 'F-1': 'f_n', 'f-2': 'f₀' },
        why: S`Now the frequency is known and the harmonic number $n$ is the unknown.` },
      { kind: 'both', label: S`Both sides $\div 50$`,
        to: S`\dfrac{650}{50} = \dfrac{n\cdot 50}{50}`,
        why: S`Dividing both sides by $50$ keeps the equation true and will leave $n$ alone on the right.` },
      { kind: 'cancel', label: S`$\frac{50}{50} = 1$`,
        from: S`\dfrac{650}{50} = \dfrac{n\cdot\T{c-1}{50}}{\T{c-2}{50}}`,
        to: S`\dfrac{650}{50} = n`,
        why: S`$50$ divided by $50$ is $1$, and $n\cdot 1 = n$.` },
      { kind: 'calc', label: S`$650 \div 50$`, to: S`13 = n`,
        why: S`$650 \div 50 = 13$: the 13th harmonic. $13$ is odd, so a square wave contains it.` },
    ] },
    // 4
    { type: 'guided', title: 'Your turn: harmonics of 60 Hz', problem: S`The fundamental is $f_0 = 60$ Hz. Find the frequency of the 5th harmonic, then the harmonic number of the component at $660$ Hz.`, steps: [
      { prompt: S`$f_5 = 5\cdot f_0$, in Hz:`, ask: { kind: 'numeric', answer: '300', tol: 1e-6, label: 'f₅ (Hz) =' }, hint: S`$5\cdot 60$.`, reveal: S`$f_5 = 300$ Hz.` },
      { prompt: S`Write $660 = n\cdot 60$ and divide both sides by $60$:`, show: S`$\dfrac{660}{60} = \dfrac{n\cdot 60}{60} = n$`, why: S`$\frac{60}{60} = 1$ on the right.` },
      { prompt: S`The harmonic number $n$:`, ask: { kind: 'numeric', answer: '11', tol: 1e-6, label: 'n =' }, hint: S`$660 \div 60$.`, reveal: S`$n = 11$.` },
      { prompt: S`Does a square wave (only odd $n$) contain this harmonic?`, ask: { kind: 'choice', choices: ['Yes: 11 is odd', 'No: 11 is even', 'Only if the square wave is shifted'], answer: 0 }, hint: S`Is $11$ divisible by $2$?`, reveal: S`Yes: $11$ is odd.` },
    ], finale: S`Harmonic frequency $= n\cdot f_0$; harmonic number $= \frac{f}{f_0}$ (divide both sides by $f_0$).` },
    // 5
    { type: 'widget', name: 'plot', config: {
      title: 'Odd harmonics with amplitudes 1/n build a square wave',
      functions: [
        { expr: 'sign(sin(x))', label: 'square wave ±1', dash: true },
        { expr: '4/pi*(sin(x) + (N>=2).*sin(3*x)/3 + (N>=3).*sin(5*x)/5 + (N>=4).*sin(7*x)/7 + (N>=5).*sin(9*x)/9 + (N>=6).*sin(11*x)/11 + (N>=7).*sin(13*x)/13 + (N>=8).*sin(15*x)/15)', label: S`$\frac{4}{\pi}\sum \frac1n\sin(n\alpha)$` },
      ],
      params: { N: { min: 1, max: 8, value: 1, step: 1, label: 'number of terms' } },
      animate: { param: 'N', from: 1, to: 8, duration: 6000 },
      xlim: [0, 6.6], ylim: [-1.6, 1.6], xlabel: 'α (rad)',
      readout: S`Terms $n = 1, 3, \dots, {{2*N-1}}$: the sum gets closer to the square wave with every odd harmonic.`,
    } },
    // 6
    { type: 'callout', kind: 'key', title: 'Sigma notation and the square-wave series', html: S`<p>$\displaystyle\sum_{n=1,3,5,\dots}$ means: put $n = 1$, then $n = 3$, then $n = 5$, … into the expression after it, and add the results. A square wave switching between $+V_{dc}$ and $-V_{dc}$ is $$v(\alpha) = \frac{4V_{dc}}{\pi}\sum_{n=1,3,5,\dots}\frac{1}{n}\sin(n\alpha),$$ so the $n$-th harmonic has the amplitude $V_n = \frac{4V_{dc}}{n\pi}$ for odd $n$ (the fundamental $V_1 = \frac{4V_{dc}}{\pi}$, then $\frac{V_1}{3}, \frac{V_1}{5}, \dots$) and $V_n = 0$ for even $n$.</p>` },
    // 7
    { type: 'derive', symbolic: true, title: 'Write out the square-wave sum and read the amplitudes', colors: SIG, steps: [
      { kind: 'expand', label: S`Put $n = 1, 3, 5, \dots$ into the sum`,
        from: S`v(\alpha) = \dfrac{4V_{dc}}{\pi}\sum_{n=1,3,5,\dots}\dfrac{1}{n}\sin(n\alpha)`,
        to: S`v(\alpha) = \dfrac{4V_{dc}}{\pi}\Big[\dfrac{1}{1}\sin(1\alpha) + \dfrac{1}{3}\sin(3\alpha) + \dfrac{1}{5}\sin(5\alpha) + \dots\Big]`,
        why: S`The sigma sign is a short way of writing a sum: each odd $n$ gives one term, $\frac1n\sin(n\alpha)$, and the terms are added. The dots mean the pattern goes on.` },
      { kind: 'calc', label: S`$\frac11 = 1$, $1\alpha = \alpha$`,
        to: S`v(\alpha) = \dfrac{4V_{dc}}{\pi}\Big[\sin\alpha + \dfrac13\sin 3\alpha + \dfrac15\sin 5\alpha + \dots\Big]`,
        why: S`Dividing by $1$ and multiplying by $1$ change nothing.` },
      { kind: 'expand', label: S`Multiply $\frac{4V_{dc}}{\pi}$ into each term`,
        from: S`v(\alpha) = \T{A-1}{\dfrac{4V_{dc}}{\pi}}\Big[\sin\alpha + \dfrac13\sin 3\alpha + \dfrac15\sin 5\alpha + \dots\Big]`,
        to: S`v(\alpha) = \T{A-1}{\dfrac{4V_{dc}}{\pi}}\sin\alpha + \T{A-2}{\dfrac{4V_{dc}}{\pi}}\cdot\dfrac13\sin 3\alpha + \T{A-3}{\dfrac{4V_{dc}}{\pi}}\cdot\dfrac15\sin 5\alpha + \dots`,
        map: { 'A-1': ['A-1', 'A-2', 'A-3'] }, arrows: { 'A-1': '× each term' },
        why: S`A factor in front of a bracket multiplies every term inside it.` },
      { kind: 'calc', label: S`$\frac{4V_{dc}}{\pi}\cdot\frac1n = \frac{4V_{dc}}{n\pi}$`,
        to: S`v(\alpha) = \dfrac{4V_{dc}}{\pi}\sin\alpha + \dfrac{4V_{dc}}{3\pi}\sin 3\alpha + \dfrac{4V_{dc}}{5\pi}\sin 5\alpha + \dots`,
        why: S`Multiplying two fractions multiplies the tops and the bottoms: $\frac{4V_{dc}\cdot 1}{\pi\cdot 3} = \frac{4V_{dc}}{3\pi}$.` },
      { kind: 'result', label: S`The amplitude of the $n$-th harmonic`,
        to: S`V_n = \dfrac{4V_{dc}}{n\,\pi}\ \ (n\text{ odd}),\qquad V_n = 0\ \ (n\text{ even})`,
        why: S`The amplitude is the number in front of $\sin(n\alpha)$. Even harmonics never appear in the sum, so their amplitude is $0$.` },
    ] },
    // 8
    { type: 'derive', title: S`With numbers: a $400$ V square-wave inverter`, given: S`\T{A-0}{V_{dc}} = 400\text{ V}`, colors: SIG, steps: [
      { kind: 'sub', label: S`The fundamental: $n = 1$`,
        from: S`V_n = \dfrac{4\,\T{A-x}{V_{dc}}}{\T{n-x}{n}\,\pi}\qquad V_{dc} = \T{A-1}{400},\ n = \T{n-1}{1}`,
        to: S`V_1 = \dfrac{4\cdot\T{A-1}{400}}{\T{n-1}{1}\cdot\pi}`, arrows: { 'A-1': 'V_dc', 'n-1': 'n' },
        why: S`Each number keeps the colour of its symbol.` },
      { kind: 'calc', label: S`$4\cdot 400 = 1600$, $1\cdot\pi = \pi$`, to: S`V_1 = \dfrac{1600}{\pi}`, why: S`$4\cdot 400 = 1600$, and multiplying by $1$ changes nothing.` },
      { kind: 'calc', label: S`$1600 \div 3.1416$`, to: S`V_1 = 509.30\text{ V}`, why: S`The fundamental is larger than $V_{dc}$ itself: $\frac{4}{\pi} \approx 1.27$.` },
      { kind: 'sub', label: S`The 3rd harmonic: $n = 3$`,
        from: S`V_n = \dfrac{1600}{\T{n-x}{n}\,\pi}\qquad n = \T{n-2}{3}`,
        to: S`V_3 = \dfrac{1600}{\T{n-2}{3}\,\pi}`, arrows: { 'n-2': 'n' },
        why: S`Same formula, with $4V_{dc} = 1600$ already worked out.` },
      { kind: 'calc', label: S`$\frac{1600}{3\pi} = \frac13\cdot\frac{1600}{\pi}$`, to: S`V_3 = \dfrac13\cdot\dfrac{1600}{\pi}`,
        why: S`A $3$ in the bottom is the same as multiplying by $\frac13$. And $\frac{1600}{\pi}$ is the fundamental $V_1$: this is the $\frac1n$ pattern, $V_n = \frac{V_1}{n}$.` },
      { kind: 'calc', label: S`$\frac{1600}{\pi} = V_1 = 509.30$`, to: S`V_3 = \dfrac{509.30}{3} = 169.77\text{ V}`, why: S`$509.30 \div 3 = 169.77$. In the same way $V_5 = \frac{509.30}{5} = 101.86$ V, $V_7 = 72.76$ V, $V_9 = 56.59$ V.` },
      { kind: 'check', label: S`$n\cdot V_n$ is always $V_1$`, from: S`3\cdot V_3 = 3\cdot 169.77`, to: S`509.3 = V_1\ \checkmark`,
        why: S`Multiplying back by $3$ returns the fundamental, as $V_n = \frac{V_1}{n}$ demands.` },
    ] },
    // 9
    { type: 'figure', svg: SPEC_SVG, caption: S`The amplitude spectrum of the $400$ V square wave: one bar per harmonic, height $V_n = \frac{509.3}{n}$ V for odd $n$, nothing at even $n$. At $f_0 = 50$ Hz the bars sit at $50, 150, 250, \dots$ Hz.` },
    // 10
    { type: 'guided', title: 'Your turn: a 48 V battery inverter', problem: S`A square-wave inverter runs from a $48$ V battery: $v(\alpha) = \frac{4\cdot 48}{\pi}\sum_{n = 1,3,5,\dots}\frac1n\sin(n\alpha)$. Find the harmonic amplitudes.`, steps: [
      { prompt: S`The fundamental $V_1 = \dfrac{4\cdot 48}{\pi}$, in V:`, ask: { kind: 'numeric', answer: '4*48/pi', tol: 1e-3, label: 'V₁ (V) =' }, hint: S`$4\cdot 48 = 192$, then $\div 3.1416$.`, reveal: S`$V_1 = \frac{192}{\pi} = 61.12$ V.` },
      { prompt: S`The 3rd harmonic $V_3 = \dfrac{V_1}{3}$, in V:`, ask: { kind: 'numeric', answer: '4*48/(3*pi)', tol: 1e-3, label: 'V₃ (V) =' }, hint: S`$61.12 \div 3$.`, reveal: S`$V_3 = 20.37$ V.` },
      { prompt: S`The 7th harmonic $V_7$, in V:`, ask: { kind: 'numeric', answer: '4*48/(7*pi)', tol: 1e-3, label: 'V₇ (V) =' }, hint: S`$V_7 = \frac{V_1}{7}$.`, reveal: S`$V_7 = \frac{61.12}{7} = 8.73$ V.` },
      { prompt: S`The 4th harmonic $V_4$, in V:`, ask: { kind: 'numeric', answer: '0', tol: 1e-6, label: 'V₄ (V) =' }, hint: S`Is $4$ odd?`, reveal: S`$V_4 = 0$: a square wave has no even harmonics.` },
    ], finale: S`Check: $7\cdot 8.73 = 61.1 = V_1$ ✓. Every odd harmonic is the fundamental divided by its harmonic number.` },
    // 11
    { type: 'quiz', question: S`A $50$ Hz square-wave inverter output contains which of these frequencies?`, choices: ['100 Hz', '150 Hz', '200 Hz', '75 Hz'], answer: 1,
      explain: S`Only odd harmonics $n\cdot 50$ Hz with $n = 1, 3, 5, \dots$: $50, 150, 250$ Hz… $150$ Hz is the 3rd harmonic. $100$ and $200$ Hz are even harmonics (absent), and $75$ Hz is not a harmonic at all ($75 \div 50 = 1.5$ is not a whole number).` },
    // 12
    { type: 'callout', kind: 'key', title: 'Total harmonic distortion: a square root of a sum of squares', html: S`<p>$$\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + V_4^2 + \dots}}{V_1}\cdot 100\,\%$$ Square every harmonic amplitude, add the squares, take the square root, divide by the fundamental. Do not add the amplitudes first: $\sqrt{a^2 + b^2} \ne a + b$. The ratio is the same for peak and RMS values (each RMS value is the peak $\div\sqrt2$, and the $\sqrt2$ cancels), as long as all values are of the same kind. A ratio times $100\,\%$ is a percentage: $0.05 = 5\,\%$.</p>` },
    // 13
    { type: 'derive', symbolic: true, title: S`The THD of a square wave (harmonics up to the 9th)`, colors: THD, steps: [
      { kind: 'sub', label: S`The $\frac1n$ pattern: $V_n = \frac{V_1}{n}$`,
        from: S`\mathrm{THD} = \dfrac{\sqrt{\T{a-1}{V_3}^2 + \T{b-1}{V_5}^2 + \T{c-1}{V_7}^2 + \T{d-1}{V_9}^2}}{V_1}`,
        to: S`\mathrm{THD} = \dfrac{\sqrt{\T{a-1}{\big(\tfrac{V_1}{3}\big)}^2 + \T{b-1}{\big(\tfrac{V_1}{5}\big)}^2 + \T{c-1}{\big(\tfrac{V_1}{7}\big)}^2 + \T{d-1}{\big(\tfrac{V_1}{9}\big)}^2}}{V_1}`,
        why: S`The even harmonics are $0$ and add nothing under the root. Each odd one is the fundamental divided by its harmonic number.` },
      { kind: 'calc', label: S`$\big(\frac{a}{b}\big)^2 = \frac{a^2}{b^2}$`,
        to: S`\mathrm{THD} = \dfrac{\sqrt{\tfrac{V_1^2}{9} + \tfrac{V_1^2}{25} + \tfrac{V_1^2}{49} + \tfrac{V_1^2}{81}}}{V_1}`,
        why: S`Squaring a fraction squares its top and its bottom: $3^2 = 9$, $5^2 = 25$, $7^2 = 49$, $9^2 = 81$.` },
      { kind: 'factor', label: S`Common factor $V_1^2$`,
        to: S`\mathrm{THD} = \dfrac{\sqrt{V_1^2\big(\tfrac19 + \tfrac1{25} + \tfrac1{49} + \tfrac1{81}\big)}}{V_1}`,
        why: S`Every term is $V_1^2$ times a fraction: $\frac{V_1^2}{9} = V_1^2\cdot\frac19$. Take $V_1^2$ out of the sum.` },
      { kind: 'calc', label: S`$\sqrt{ab} = \sqrt a\,\sqrt b$`,
        to: S`\mathrm{THD} = \dfrac{\sqrt{V_1^2}\cdot\sqrt{\tfrac19 + \tfrac1{25} + \tfrac1{49} + \tfrac1{81}}}{V_1}`,
        why: S`The square root of a product is the product of the square roots.` },
      { kind: 'calc', label: S`$\sqrt{V_1^2} = V_1$`,
        to: S`\mathrm{THD} = \dfrac{\T{V-1}{V_1}\cdot\sqrt{\tfrac19 + \tfrac1{25} + \tfrac1{49} + \tfrac1{81}}}{\T{V-2}{V_1}}`,
        why: S`$V_1$ is positive and the root undoes the square.` },
      { kind: 'cancel', label: S`$\frac{V_1}{V_1} = 1$`,
        to: S`\mathrm{THD} = \sqrt{\tfrac19 + \tfrac1{25} + \tfrac1{49} + \tfrac1{81}}`,
        why: S`$V_1$ on top and below cancel: the THD of a square wave does not depend on $V_{dc}$ at all, only on its shape.` },
    ] },
    // 14
    { type: 'derive', title: S`With numbers: the $400$ V square wave, harmonics up to the 9th`, given: S`\T{e-0}{V_1} = 509.30,\ \T{a-0}{V_3} = 169.77,\ \T{b-0}{V_5} = 101.86,\ \T{c-0}{V_7} = 72.76,\ \T{d-0}{V_9} = 56.59\text{ V}`, colors: THD, steps: [
      { kind: 'sub', label: 'Put in the amplitudes',
        from: S`\mathrm{THD} = \dfrac{\sqrt{\T{a-x}{V_3}^2 + \T{b-x}{V_5}^2 + \T{c-x}{V_7}^2 + \T{d-x}{V_9}^2}}{\T{e-x}{V_1}}\qquad V_3 = \T{a-1}{169.77},\ V_5 = \T{b-1}{101.86},\ V_7 = \T{c-1}{72.76},\ V_9 = \T{d-1}{56.59},\ V_1 = \T{e-1}{509.30}`,
        to: S`\mathrm{THD} = \dfrac{\sqrt{\T{a-1}{169.77}^2 + \T{b-1}{101.86}^2 + \T{c-1}{72.76}^2 + \T{d-1}{56.59}^2}}{\T{e-1}{509.30}}`, arrows: { 'a-1': 'V₃', 'b-1': 'V₅', 'c-1': 'V₇', 'd-1': 'V₉', 'e-1': 'V₁' },
        why: S`The amplitudes from the spectrum. The even harmonics $V_2, V_4, V_6, V_8$ are $0$ and are left out.` },
      { kind: 'calc', label: 'Square each amplitude',
        to: S`\mathrm{THD} = \dfrac{\sqrt{28\,822 + 10\,375 + 5\,294 + 3\,202}}{509.30}`,
        why: S`$169.77^2 = 28\,822$, $101.86^2 = 10\,375$, $72.76^2 = 5\,294$, $56.59^2 = 3\,202$ (rounded to whole V²).` },
      { kind: 'calc', label: 'Add the squares', to: S`\mathrm{THD} = \dfrac{\sqrt{47\,693}}{509.30}`, why: S`$28\,822 + 10\,375 + 5\,294 + 3\,202 = 47\,693$.` },
      { kind: 'calc', label: 'Square root', to: S`\mathrm{THD} = \dfrac{218.39}{509.30}`, why: S`$\sqrt{47\,693} = 218.39$ V: all the harmonics together are as strong as one $218$ V sine.` },
      { kind: 'calc', label: S`$218.39 \div 509.30$`, to: S`\mathrm{THD} = 0.4288`, why: 'Divide by the fundamental.' },
      { kind: 'calc', label: S`$\times 100\,\%$`, to: S`\mathrm{THD} = 42.88\,\%`, why: S`A ratio times $100\,\%$ is a percentage.` },
      { kind: 'check', label: 'The shape-only formula', from: S`\sqrt{\tfrac19 + \tfrac1{25} + \tfrac1{49} + \tfrac1{81}} = \sqrt{0.18386}`, to: S`0.4288 = 42.88\,\%\ \checkmark`,
        why: S`$\frac19 + \frac1{25} + \frac1{49} + \frac1{81} = 0.1111 + 0.04 + 0.0204 + 0.0123 = 0.18386$, and its root is $0.4288$: the same as with the voltages. With all odd harmonics the THD of a square wave approaches $48.3\,\%$.` },
    ] },
    // 15
    { type: 'guided', title: 'Your turn: the THD of a distorted voltage', problem: S`A voltage has the fundamental $V_1 = 100$ V, a 3rd harmonic $V_3 = 12$ V and a 5th harmonic $V_5 = 9$ V (all RMS); the other harmonics are $0$. Find its THD.`, steps: [
      { prompt: 'Write the THD with the values put in:', show: S`$\mathrm{THD} = \dfrac{\sqrt{12^2 + 9^2}}{100}$`, why: 'Only the harmonics go under the root; the fundamental goes below.' },
      { prompt: S`The sum of the squares $12^2 + 9^2$, in V²:`, ask: { kind: 'numeric', answer: '225', tol: 1e-6, label: 'sum of squares =' }, hint: S`$144 + 81$.`, reveal: S`$144 + 81 = 225$.` },
      { prompt: S`Its square root, in V:`, ask: { kind: 'numeric', answer: '15', tol: 1e-6, label: '√ =' }, hint: S`$15\cdot 15 = 225$.`, reveal: S`$\sqrt{225} = 15$ V (not $12 + 9 = 21$).` },
      { prompt: S`The THD in percent:`, ask: { kind: 'numeric', answer: '15', tol: 1e-4, label: 'THD (%) =' }, hint: S`$\frac{15}{100}\cdot 100\,\%$.`, reveal: S`$\mathrm{THD} = 0.15 = 15\,\%$.` },
    ], finale: S`Square, add, root, divide, times $100\,\%$. Adding the amplitudes directly would have given $21\,\%$: wrong.` },
  ],
  lecture: [
    { say: 'A square-wave inverter switches its output between plus and minus the DC voltage V d c. Fourier says that square wave is a sum of sines. By the end of this lesson you can read this sum, find every harmonic amplitude V n, and work out the total harmonic distortion, T H D.',
      show: { type: 'board', title: 'Where we are heading', tex: S`v = \frac{4V_{dc}}{\pi}\Big(\sin\alpha + \tfrac13\sin 3\alpha + \tfrac15\sin 5\alpha + \dots\Big),\qquad \mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots}}{V_1}` } },
    { say: 'Start with two sines. The dashed fundamental makes one cycle in 2 pi. The other dashed wave, the 3rd harmonic, makes 3 cycles in the same time. Watch the 3rd harmonic grow to a third of the fundamental: the sum flattens its top, already a little square.',
      clear: true, show: 1 },
    { say: 'The harmonic number n counts the cycles per fundamental cycle, so the frequency of harmonic n, f n, is n times the fundamental frequency f 0. First the 7th harmonic of 50 hertz.',
      show: 3, step: 0, moves: { 'n-1': '7 takes the place of the harmonic number n.', 'f-1': 'And 50 hertz takes the place of the fundamental frequency f 0.' } },
    { say: '7 times 50 is 350 hertz.', step: 1 },
    { say: 'Now backwards: which harmonic sits at 650 hertz? Put 650 in for the harmonic frequency f n, and 50 for the fundamental frequency f 0.',
      step: 2, moves: { 'F-1': '650 takes the place of the harmonic frequency f n.', 'f-2': 'And 50 takes the place of the fundamental frequency f 0.' } },
    { say: 'Divide both sides by 50.', step: 3 },
    { say: 'On the right, 50 divided by 50 is 1, so the harmonic number n is left alone.', step: 4 },
    { say: '650 divided by 50 is 13: the 13th harmonic. 13 is odd, and that will matter.', step: 5 },
    { say: 'Your turn: harmonics of 60 hertz.', show: 4 },
    { say: 'Right: 300 hertz, and the 11th harmonic. Now keep adding odd harmonics, each with the amplitude 1 over its harmonic number n, all times 4 over pi. Watch the sum: with every new term it hugs the dashed square wave more tightly.',
      clear: true, show: 5 },
    { say: 'The series is written with a sigma, the sign for a sum. Put n equal to 1, 3, 5 and so on into 1 over n times the sine of n alpha, and add the terms.',
      show: 7, step: 0 },
    { say: '1 over 1 is 1, and 1 times alpha is alpha: the first term is just the sine of alpha.', step: 1 },
    { say: 'Multiply the factor in front, 4 times the DC voltage V d c, divided by pi, into every term of the bracket.',
      step: 2, moves: { 'A-1': '4 times the DC voltage V d c, over pi, copies itself in front of each term.' } },
    { say: 'Multiply the fractions: the 3 and the 5 move into the bottom, next to pi.', step: 3 },
    { say: 'The number in front of the sine of n alpha is the amplitude of harmonic n, V n: 4 times the DC voltage V d c, divided by n times pi, for odd n. Even harmonics never appear: their amplitude is 0.', step: 4 },
    { say: 'With numbers: a 400 volt inverter, so the DC voltage V d c is 400 volts. First the fundamental, n equal to 1.',
      show: 8, step: 0, moves: { 'A-1': '400 takes the place of the DC voltage V d c.', 'n-1': 'And 1 takes the place of the harmonic number n.' } },
    { say: '4 times 400 is 1600, and 1 times pi is pi.', step: 1 },
    { say: '1600 divided by pi is 509.3 volts: the fundamental amplitude V 1 is larger than the DC voltage V d c itself.', step: 2 },
    { say: 'Now the 3rd harmonic: put n equal to 3.', step: 3, moves: { 'n-2': '3 takes the place of the harmonic number n.' } },
    { say: 'A 3 in the bottom is the same as one third times the rest. And 1600 over pi is the fundamental amplitude V 1.', step: 4 },
    { say: '509.3 divided by 3 is 169.77 volts. This is the 1 over n pattern: the amplitude V n is the fundamental amplitude V 1 divided by n.', step: 5 },
    { say: 'Check: 3 times 169.77 is 509.3, the fundamental amplitude V 1 again.', step: 6 },
    { say: 'Drawn as a spectrum: one bar per harmonic number n. 509.3 volts at n equal to 1, 169.8 at 3, 101.9 at 5, then 72.8 and 56.6. The even harmonics have no bar.',
      clear: true, show: 9 },
    { say: 'Your turn: a 48 volt battery inverter.', show: 10 },
    { say: 'Right: the fundamental amplitude V 1 is 61.12 volts, the 3rd harmonic amplitude V 3 is a third of it, V 7 a seventh, and the 4th harmonic amplitude V 4 is 0. A quick check on frequencies.', show: 11 },
    { say: 'Right: 150 hertz, the 3rd harmonic. Now the distortion. The total harmonic distortion T H D is the square root of the sum of the squares of the harmonic amplitudes V 2, V 3 and so on, divided by the fundamental amplitude V 1. Times 100 percent, it is a percentage.',
      clear: true, write: S`\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + V_4^2 + \dots}}{V_1}\cdot 100\,\%` },
    { say: 'For a square wave, up to the 9th harmonic. The even harmonics are 0. Each odd amplitude is the fundamental amplitude V 1 divided by its harmonic number.', show: 13, step: 0 },
    { say: 'Square each fraction: the top becomes the fundamental amplitude V 1 squared, and the bottoms become 9, 25, 49 and 81.', step: 1 },
    { say: 'Every term holds the fundamental amplitude V 1 squared, so take it out of the sum as a common factor.', step: 2 },
    { say: 'The square root of a product is the product of the square roots.', step: 3 },
    { say: 'The square root of the fundamental amplitude V 1 squared is the fundamental amplitude V 1.', step: 4 },
    { say: 'The fundamental amplitude V 1 on top and below cancel. The T H D of a square wave depends only on its shape, not on the DC voltage V d c.', step: 5 },
    { say: 'With numbers: the amplitudes of the 400 volt square wave.',
      show: 14, step: 0, moves: { 'a-1': '169.77 takes the place of the 3rd harmonic amplitude V 3.', 'b-1': '101.86 takes the place of V 5.', 'c-1': '72.76 takes the place of V 7.', 'd-1': '56.59 takes the place of V 9.', 'e-1': 'And 509.3 goes underneath, for the fundamental amplitude V 1.' } },
    { say: 'Square each amplitude: 28822, 10375, 5294 and 3202.', step: 1 },
    { say: 'Add the squares: 47693.', step: 2 },
    { say: 'The square root of 47693 is 218.39 volts.', step: 3 },
    { say: '218.39 divided by 509.3 is 0.4288.', step: 4 },
    { say: 'Times 100 percent: a T H D of 42.88 percent.', step: 5 },
    { say: 'Check with the shape-only formula: one ninth plus one twenty-fifth plus one forty-ninth plus one eighty-first is 0.18386, and its square root is 0.4288 again.', step: 6 },
    { say: 'Your turn: a distorted voltage with a 12 volt 3rd harmonic and a 9 volt 5th harmonic. Square, add, root, divide.', show: 15 },
    { say: 'Right: 15 percent, not 21. To sum up: harmonic n sits at n times the fundamental frequency f 0, a square wave holds only odd harmonics with the amplitude V 1 over n, and the T H D is the root of the sum of the squares over the fundamental amplitude V 1.',
      clear: true, show: { type: 'board', title: 'The toolkit', tex: S`f_n = n\,f_0\qquad V_n = \frac{4V_{dc}}{n\pi} = \frac{V_1}{n}\ (n\text{ odd})\qquad \mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots}}{V_1}\cdot 100\,\%`, html: S`square, add, root, divide · RMS or peak: same ratio` } },
  ],
};

export const assignments = [
  {
    id: 'ss-square-inverter',
    title: 'Problem 1 — A 300 V square-wave inverter: spectrum and THD',
    difficulty: 'core',
    examples: ['sums-of-sines'],
    statement: S`<p>A full-bridge inverter switches a $300$ V DC source so that the load sees a square wave between $+300$ V and $-300$ V at $f_0 = 60$ Hz. Its Fourier series is $$v(\alpha) = \frac{4V_{dc}}{\pi}\sum_{n=1,3,5,\dots}\frac1n\sin(n\alpha).$$</p>`,
    parts: [
      { label: '(a)', prompt: S`The amplitude of the fundamental $V_1$, in V.`, kind: 'numeric', answer: '4*300/pi', tol: 1e-3,
        hints: [S`The amplitude is the number in front of $\sin\alpha$ (the $n = 1$ term).`, S`$V_1 = \frac{4V_{dc}}{\pi}$.`, S`$\frac{4\cdot 300}{\pi} = \frac{1200}{\pi}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We put $V_{dc} = 300$ V and $n = 1$ into $V_n = \frac{4V_{dc}}{n\pi}$.</p>` },
          { type: 'derive', colors: SIG, steps: [
            { kind: 'sub', label: 'Values in', from: S`V_n = \dfrac{4\,\T{A-x}{V_{dc}}}{\T{n-x}{n}\,\pi}\qquad V_{dc} = \T{A-1}{300},\ n = \T{n-1}{1}`, to: S`V_1 = \dfrac{4\cdot\T{A-1}{300}}{\T{n-1}{1}\cdot\pi}`, arrows: { 'A-1': '', 'n-1': '' }, why: 'The fundamental is the n = 1 term.' },
            { kind: 'calc', label: S`$4\cdot 300 = 1200$`, to: S`V_1 = \dfrac{1200}{\pi}`, why: S`$1\cdot\pi = \pi$.` },
            { kind: 'calc', label: S`$1200 \div 3.1416$`, to: S`V_1 = 381.97\text{ V}`, why: S`$\frac4\pi \approx 1.27$ times $V_{dc}$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`The amplitude of the 5th harmonic $V_5$, in V.`, kind: 'numeric', answer: '4*300/(5*pi)', tol: 1e-3,
        hints: [S`Use the $\frac1n$ pattern.`, S`$V_5 = \frac{V_1}{5}$.`, S`$\frac{381.97}{5}$.`],
        walkthrough: [
          { do: S`$V_5 = \dfrac{1200}{5\pi} = \dfrac15\cdot\dfrac{1200}{\pi}$`, why: S`A $5$ in the bottom is the same as multiplying by $\frac15$.` },
          { do: S`$V_5 = \dfrac{381.97}{5}$`, why: S`$\frac{1200}{\pi} = V_1 = 381.97$ V.` },
          { do: S`$V_5 = 76.39$ V`, why: S`Check: $5\cdot 76.39 = 381.97 = V_1$ ✓.` },
        ] },
      { label: '(c)', prompt: S`The frequency of the 5th harmonic, in Hz.`, kind: 'numeric', answer: '300', tol: 1e-6,
        hints: [S`Harmonic frequency $= n\cdot f_0$.`, S`$5\cdot 60$.`],
        walkthrough: [
          { do: S`$f_n = n\cdot f_0$`, why: S`The $n$-th harmonic makes $n$ cycles per fundamental cycle, so its frequency is $n$ times as high.` },
          { do: S`$f_5 = 5\cdot 60$`, why: S`Put in $n = 5$ and $f_0 = 60$ Hz.` },
          { do: S`$f_5 = 300$ Hz`, why: S`$5\cdot 60 = 300$.` },
        ] },
      { label: '(d)', prompt: S`The amplitude of the 4th harmonic $V_4$, in V.`, kind: 'numeric', answer: '0', tol: 1e-6,
        hints: [S`Which $n$ appear in the sum?`, S`Only odd $n$: $1, 3, 5, \dots$`],
        walkthrough: [
          { do: S`$\displaystyle\sum_{n=1,3,5,\dots}$: only odd $n$`, why: S`The sum runs over $n = 1, 3, 5, \dots$ only.` },
          { do: S`$n = 4$ is even`, why: S`$4 = 2\cdot 2$, so the 4th harmonic is not one of the terms.` },
          { do: S`$V_4 = 0$ V`, why: 'A harmonic that is not in the sum has the amplitude 0: no bar in the spectrum.' },
        ] },
      { label: '(e)', prompt: S`The THD of the load voltage counting the harmonics up to the 7th, in %.`, kind: 'numeric', answer: '100*sqrt(1/9+1/25+1/49)', tol: 1e-3,
        hints: [S`$\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots + V_7^2}}{V_1}$; the even ones are $0$.`, S`With $V_n = \frac{V_1}{n}$ the fundamental cancels: $\mathrm{THD} = \sqrt{\frac19 + \frac1{25} + \frac1{49}}$.`, S`$\frac19 + \frac1{25} + \frac1{49} = 0.1111 + 0.04 + 0.0204$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We use the amplitudes $V_3 = \frac{V_1}{3}$, $V_5 = \frac{V_1}{5}$, $V_7 = \frac{V_1}{7}$; the even harmonics are $0$.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Amplitudes in', from: S`\mathrm{THD} = \dfrac{\sqrt{V_3^2 + V_5^2 + V_7^2}}{V_1}`, to: S`\mathrm{THD} = \dfrac{\sqrt{127.32^2 + 76.39^2 + 54.57^2}}{381.97}`, why: S`$V_3 = \frac{381.97}{3} = 127.32$, $V_5 = 76.39$, $V_7 = \frac{381.97}{7} = 54.57$ V.` },
            { kind: 'calc', label: 'Square each', to: S`\mathrm{THD} = \dfrac{\sqrt{16\,210 + 5\,835 + 2\,978}}{381.97}`, why: S`$127.32^2 = 16\,210$, $76.39^2 = 5\,835$, $54.57^2 = 2\,978$.` },
            { kind: 'calc', label: 'Add', to: S`\mathrm{THD} = \dfrac{\sqrt{25\,023}}{381.97}`, why: S`$16\,210 + 5\,835 + 2\,978 = 25\,023$.` },
            { kind: 'calc', label: 'Root, then divide', to: S`\mathrm{THD} = \dfrac{158.19}{381.97} = 0.4141`, why: S`$\sqrt{25\,023} = 158.19$.` },
            { kind: 'calc', label: S`$\times 100\,\%$`, to: S`\mathrm{THD} = 41.41\,\%`, why: S`Check: $\sqrt{\frac19 + \frac1{25} + \frac1{49}} = \sqrt{0.17152} = 0.4141$ ✓, independent of $V_{dc}$.` },
          ] },
        ] },
    ],
  },
  {
    id: 'ss-thd-measured',
    title: 'Problem 2 — Harmonics and THD of a measured grid voltage',
    difficulty: 'core',
    examples: ['sums-of-sines'],
    statement: S`<p>A power-quality meter on a $50$ Hz grid measures the RMS values $V_1 = 230$ V, $V_3 = 6.9$ V and $V_5 = 9.2$ V; all other harmonics are negligible.</p>`,
    parts: [
      { label: '(a)', prompt: S`The frequency of the component $V_5$, in Hz.`, kind: 'numeric', answer: '250', tol: 1e-6,
        hints: [S`$V_5$ is the 5th harmonic.`, S`$f_5 = 5\cdot 50$.`],
        walkthrough: [
          { do: S`$f_n = n\cdot f_0$`, why: 'Harmonic number times the fundamental frequency.' },
          { do: S`$f_5 = 5\cdot 50$`, why: S`$V_5$ is the 5th harmonic and $f_0 = 50$ Hz.` },
          { do: S`$f_5 = 250$ Hz`, why: S`$5\cdot 50 = 250$.` },
        ] },
      { label: '(b)', prompt: S`The 3rd harmonic as a percentage of the fundamental, $\frac{V_3}{V_1}\cdot 100\,\%$.`, kind: 'numeric', answer: '3', tol: 1e-4,
        hints: [S`Divide, then multiply by $100\,\%$.`, S`$\frac{6.9}{230}$.`, S`$6.9 \div 230 = 0.03$.`],
        walkthrough: [
          { do: S`$\dfrac{V_3}{V_1} = \dfrac{6.9}{230}$`, why: 'The ratio of the two amplitudes: the harmonic on top, the fundamental below.' },
          { do: S`$\dfrac{6.9}{230} = 0.03$`, why: S`$6.9 \div 230 = 0.03$.` },
          { do: S`$0.03\cdot 100\,\% = 3\,\%$`, why: 'A ratio times 100 % is a percentage.' },
        ] },
      { label: '(c)', prompt: S`The THD of the voltage, in %.`, kind: 'numeric', answer: '100*sqrt(6.9^2+9.2^2)/230', tol: 1e-3,
        hints: [S`Square root of the sum of the squares of the harmonics, divided by $V_1$.`, S`$\sqrt{6.9^2 + 9.2^2} = \sqrt{47.61 + 84.64}$.`, S`$\sqrt{132.25} = 11.5$; then $\frac{11.5}{230}$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We square the harmonics, add, take the root and divide by the fundamental.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Values in', from: S`\mathrm{THD} = \dfrac{\sqrt{V_3^2 + V_5^2}}{V_1}`, to: S`\mathrm{THD} = \dfrac{\sqrt{6.9^2 + 9.2^2}}{230}`, why: 'All RMS values: the ratio is the same as with peaks.' },
            { kind: 'calc', label: 'Square each', to: S`\mathrm{THD} = \dfrac{\sqrt{47.61 + 84.64}}{230}`, why: S`$6.9^2 = 47.61$, $9.2^2 = 84.64$.` },
            { kind: 'calc', label: 'Add', to: S`\mathrm{THD} = \dfrac{\sqrt{132.25}}{230}`, why: S`$47.61 + 84.64 = 132.25$.` },
            { kind: 'calc', label: 'Square root', to: S`\mathrm{THD} = \dfrac{11.5}{230}`, why: S`$11.5\cdot 11.5 = 132.25$. (Not $6.9 + 9.2 = 16.1$.)` },
            { kind: 'calc', label: S`Divide, $\times 100\,\%$`, to: S`\mathrm{THD} = 0.05 = 5\,\%`, why: S`$11.5 \div 230 = 0.05$.` },
          ] },
        ] },
      { label: '(d)', prompt: S`If the meter had shown peak values instead of RMS values, the THD would be …`, kind: 'choice', choices: ['the same', S`$\sqrt2$ times larger`, S`$\sqrt2$ times smaller`, 'twice as large'], answer: 0,
        hints: [S`Every peak value is $\sqrt2$ times its RMS value.`, S`What happens to $\sqrt2$ in a ratio of the top and the bottom?`],
        solution: S`Every amplitude is multiplied by $\sqrt2$: under the root $\sqrt{(\sqrt2 V_3)^2 + (\sqrt2 V_5)^2} = \sqrt2\sqrt{V_3^2 + V_5^2}$, and the bottom becomes $\sqrt2 V_1$. The $\sqrt2$ cancels: the THD stays $5\,\%$.` },
    ],
  },
];
