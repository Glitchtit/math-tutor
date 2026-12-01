// Power Electronics (EE.PEE.210) — Lecture 7: Fourier analysis in power electronics, with Exercise 5 (c)–(e).
// Numbers computed in the scratchpad (pe-l7/pe-l7-numbers.py).

const S = String.raw;

// ───────────── small SVG helpers (.pefig classes) ─────────────
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const wave = (d) => `<path class="sa" style="stroke-width:2.2;fill:none" d="${d}"/>`;
// A switch drawn vertically from (x, y) to (x, y + 80): an open blade between two contacts, its name to the right.
const swV = (x, y, name) => `<path class="sch" d="M${x} ${y}v26M${x} ${y + 54}v26M${x} ${y + 54}L${x - 14} ${y + 31}"/><circle class="sch" cx="${x}" cy="${y + 26}" r="2.5"/><circle class="sch" cx="${x}" cy="${y + 54}" r="2.5"/>${txt(x + 8, y + 46, name)}`;

// Single-phase full-bridge inverter (Exercise 5, Fig. 1) and its square-wave output (Fig. 5).
const INV_SVG = `<svg viewBox="0 0 600 220" role="img" aria-label="Full-bridge inverter: DC source Vdc, switches S1 and S3 in the left leg, S2 and S4 in the right leg, load resistor R between the two leg midpoints with load voltage v. Right: the load voltage, a square wave at plus Vdc from 0 to pi and minus Vdc from pi to 2 pi.">
  <path class="sch" d="M40 92V30H270M40 128V190H270M150 110H180M240 110H270"/>
  ${vsrc(40, 110)}${swV(150, 30, 'S1')}${swV(150, 110, 'S3')}${swV(270, 30, 'S2')}${swV(270, 110, 'S4')}
  <path class="sch" d="${resH(180, 110)}"/><circle class="dot" cx="150" cy="110" r="3.5"/><circle class="dot" cx="270" cy="110" r="3.5"/>
  ${txt(62, 114, 'Vdc')}${txt(204, 94, 'R')}${txt(176, 136, '+')}${txt(234, 136, '−')}${txt(204, 140, 'v', 'sch-m')}
  <path class="ax" d="M350 110H590M350 190V26"/>${wave('M350 110V60H450V160H550V60H585')}
  <path class="dim" d="M346 60H350M346 160H350"/>
  ${txt(314, 64, '+Vdc', 'svgtxt')}${txt(312, 164, '−Vdc', 'svgtxt')}${txt(445, 126, 'π', 'svgtxt')}${txt(536, 126, '2π', 'svgtxt')}${txt(568, 128, 'ωt', 'svgtxt')}${txt(358, 32, 'v', 'svgtxt-i')}
</svg>`;

// Lecture 7 slide 11: periodic converter outputs.
const PERIODIC_SVG = `<svg viewBox="0 0 560 190" role="img" aria-label="Two periodic converter outputs. Left: a DC-DC converter output, a triangular ripple around its average value, repeating every period T. Right: a DC-AC converter output, a square wave, positive for the first half period and negative for the second.">
  <path class="ax" d="M30 160H260M30 160V20"/><path class="dim" d="M30 85H255" style="stroke-dasharray:5 4"/>
  ${wave('M30 85L70 110L120 60L170 110L220 60L255 90')}
  <path class="dim" d="M120 160V60M220 160V60" style="stroke-dasharray:3 3"/>
  ${txt(36, 22, 'v0', 'svgtxt-i')}${txt(108, 178, 'T/2', 'svgtxt')}${txt(214, 178, 'T', 'svgtxt')}${txt(70, 40, 'DC-DC', 'sch-m')}
  <path class="ax" d="M310 100H540M310 170V20"/>${wave('M310 100V50H400V150H490V50H535')}
  ${txt(316, 22, 'v0', 'svgtxt-i')}${txt(392, 120, 'T/2', 'svgtxt')}${txt(484, 120, 'T', 'svgtxt')}${txt(410, 40, 'DC-AC', 'sch-m')}
</svg>`;

// Lecture 7 slide 14: a square wave and a sawtooth, both with period T.
const WAVES_SVG = `<svg viewBox="0 0 560 170" role="img" aria-label="Two periodic waveforms with period T: a square wave and a sawtooth wave, each drawn over two periods with ticks at T/2, T, 3T/2 and 2T.">
  <path class="ax" d="M30 85H260M30 150V20"/>${wave('M30 85V45H80V125H130V45H180V125H230V85')}
  ${txt(70, 102, 'T/2', 'svgtxt')}${txt(126, 102, 'T', 'svgtxt')}${txt(220, 102, '2T', 'svgtxt')}${txt(100, 162, 'square', 'sch-m')}
  <path class="ax" d="M310 85H540M310 150V20"/>${wave('M310 115L410 55V115L510 55V85')}
  ${txt(352, 102, 'T/2', 'svgtxt')}${txt(404, 132, 'T', 'svgtxt')}${txt(502, 132, '2T', 'svgtxt')}${txt(380, 162, 'sawtooth', 'sch-m')}
</svg>`;

// Lecture 7 slide 16: even, odd and half-wave symmetry.
const SYM_SVG = `<svg viewBox="0 0 620 180" role="img" aria-label="Three symmetric square waves. Even: symmetric about the vertical axis, high in the middle. Odd: point-symmetric about the origin, high just right of the origin and low just left of it. Half-wave: one period whose second half is the first half upside down.">
  <path class="ax" d="M10 75H190M100 135V15"/>${wave('M10 105H55V45H145V105H190')}${txt(76, 155, 'even', 'sch-m')}${txt(56, 174, 'x(t) = x(−t)', 'svgtxt')}
  <path class="ax" d="M220 75H400M310 135V15"/>${wave('M220 45H265V105H310V45H355V105H400')}${txt(292, 155, 'odd', 'sch-m')}${txt(258, 174, 'x(t) = −x(−t)', 'svgtxt')}
  <path class="ax" d="M430 75H610M450 135V15"/>${wave('M450 75V45H530V105H610V75')}${txt(486, 155, 'half-wave', 'sch-m')}${txt(452, 174, 'x(t) = −x(t + T/2)', 'svgtxt')}
</svg>`;

// Lecture 7 slide 18: the square wave of height A, in the angle θ = ωt.
const SQ_SVG = `<svg viewBox="0 0 400 180" role="img" aria-label="Square wave of height A drawn against the angle theta equal to omega t: plus A from 0 to pi, minus A from pi to 2 pi, then plus A again.">
  <path class="ax" d="M50 90H390M60 165V15"/>${wave('M60 90V40H190V140H320V40H380')}
  <path class="dim" d="M56 40H60M56 140H60"/>
  ${txt(36, 45, 'A', 'svgtxt-i')}${txt(28, 145, '−A', 'svgtxt-i')}${txt(186, 106, 'π', 'svgtxt')}${txt(312, 106, '2π', 'svgtxt')}${txt(336, 170, 'θ = ωt', 'svgtxt')}${txt(68, 22, 'x(θ)', 'svgtxt-i')}
</svg>`;

// Amplitude spectrum as a bar chart: bars = [{ x: label under the bar, v: height, t: text on top ('' for none) }].
function spectrumSvg(bars, { vmax, aria, ylab = 'amplitude', xlab = 'n', gap = 44, line = null } = {}) {
  const W = 70 + bars.length * gap, base = 170, top = 34, sc = (base - top) / vmax;
  let s = `<svg viewBox="0 0 ${W} 214" role="img" aria-label="${aria}"><path class="ax" d="M40 ${base}H${W - 8}M40 ${base}V${top - 16}"/>`;
  bars.forEach((b, i) => {
    const cx = 40 + gap * (i + 0.75), h = b.v * sc;
    if (h > 0.5) s += `<rect class="fa" x="${(cx - 10).toFixed(1)}" y="${(base - h).toFixed(1)}" width="20" height="${h.toFixed(1)}"/>`;
    else s += `<circle class="fa" cx="${cx.toFixed(1)}" cy="${base}" r="2.5"/>`;
    s += txt((cx - 4 * String(b.x).length).toFixed(1), base + 18, b.x, 'svgtxt');
    if (b.t) s += txt((cx - 3.6 * String(b.t).length).toFixed(1), (base - h - 6).toFixed(1), b.t, 'svgtxt');
  });
  if (line) s += `<path class="dim" style="stroke-dasharray:6 4" d="M40 ${(base - line.v * sc).toFixed(1)}H${W - 8}"/>${txt(W - 64, (base - line.v * sc - 6).toFixed(1), line.t, 'svgtxt')}`;
  return `${s}${txt(46, top - 20, ylab, 'svgtxt')}${txt(W - 46, base + 38, xlab, 'svgtxt')}</svg>`;
}

// Exercise 5 (d): amplitude spectrum of the 400 V square wave up to the 10th harmonic (T0 = 20 ms, so harmonic n is at n·50 Hz).
const EX5_AMPS = [509.3, 0, 169.77, 0, 101.86, 0, 72.76, 0, 56.59, 0];
const SPEC_SVG = spectrumSvg(EX5_AMPS.map((v, i) => ({ x: String(50 * (i + 1)), v, t: v ? v.toFixed(v > 500 ? 1 : 2) : '' })),
  { vmax: 560, ylab: 'amplitude Vn (V)', xlab: 'f (Hz)', aria: 'Amplitude spectrum of the 400 volt square wave: bars at 50 Hz (509.3 V), 150 Hz (169.77 V), 250 Hz (101.86 V), 350 Hz (72.76 V) and 450 Hz (56.59 V); the even harmonics at 100, 200, 300, 400 and 500 Hz are zero.' });

// THD of a square wave when the harmonics up to N are counted (sqrt of the sum of 1/n² over odd n from 3 to N).
const THD_N = [[3, 33.33], [5, 38.87], [7, 41.41], [9, 42.88], [11, 43.83], [13, 44.5], [15, 45.0]];
const THD_SVG = spectrumSvg(THD_N.map(([n, p]) => ({ x: String(n), v: p, t: `${p.toFixed(1)}%` })),
  { vmax: 55, gap: 56, ylab: 'THD (%)', xlab: 'up to n', line: { v: 48.34, t: '48.3%' }, aria: 'THD of a square wave against the highest harmonic counted: 33.3 % up to the 3rd, 38.9 % up to the 5th, 41.4 % up to the 7th, 42.9 % up to the 9th, 43.8 % up to the 11th, 44.5 % up to the 13th and 45.0 % up to the 15th, approaching the dashed limit of 48.3 %.' });

// Time and frequency domain of a 2 Hz + 3 Hz signal (slide 32).
const TF_SVG = spectrumSvg([1, 2, 3, 4, 5].map((f) => ({ x: `${f}`, v: f === 2 || f === 3 ? 1 : 0, t: f === 2 || f === 3 ? '1' : '' })),
  { vmax: 1.2, gap: 52, ylab: 'amplitude', xlab: 'f (Hz)', aria: 'Frequency domain of the 2 Hz plus 3 Hz signal: one bar of height 1 at 2 Hz and one at 3 Hz, nothing at 1, 4 or 5 Hz.' });

// Slide 37: 10 samples of the 230 V, 50 Hz utility voltage (Ts = 2 ms) and the DFT magnitude.
const DFT_SVG = (() => {
  const X = (t) => 40 + t * 11, Y = (v) => 100 - v * 0.22; // t in ms, v in volts
  let path = '';
  for (let k = 0; k <= 80; k++) { const t = k * 0.25; path += `${k ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(325.27 * Math.sin(2 * Math.PI * 50 * t / 1000)).toFixed(1)}`; }
  let s = `<svg viewBox="0 0 560 200" role="img" aria-label="Left: one period of the 230 volt, 50 hertz utility voltage with its 10 samples marked every 2 milliseconds, the first at 191.19 volts. Right: the DFT magnitude against the harmonic index k from 0 to 9: equal peaks at k = 1 and at its mirror k = 9, all other values zero.">
  <path class="ax" d="M40 100H275M40 180V20"/>${wave(path)}`;
  for (let n = 1; n <= 10; n++) { const x = X(2 * n), y = Y(325.27 * Math.sin(2 * Math.PI * 50 * 2 * n / 1000)); s += `<path class="sb" style="stroke-width:2;fill:none" d="M${(x - 4).toFixed(1)} ${(y - 4).toFixed(1)}l8 8m0 -8l-8 8"/>`; }
  s += `${txt(46, 22, 'v(t)', 'svgtxt-i')}${txt(246, 116, '20 ms', 'svgtxt')}${txt(4, 32, '325', 'svgtxt')}`;
  s += '<path class="ax" d="M320 170H545M320 170V20"/>';
  for (let k = 0; k <= 9; k++) {
    const x = 332 + k * 22, h = k === 1 || k === 9 ? 120 : 0;
    s += h ? `<path class="sa" style="stroke-width:2.5;fill:none" d="M${x} 170V${170 - h}"/><circle class="fa" cx="${x}" cy="${170 - h}" r="4"/>` : `<circle class="fa" cx="${x}" cy="170" r="3"/>`;
    s += txt(x - 4, 188, String(k), 'svgtxt');
  }
  return `${s}${txt(326, 22, '|Vk|', 'svgtxt-i')}${txt(538, 188, 'k', 'svgtxt-i')}</svg>`;
})();

// ───────────── plot widgets ─────────────
// Partial sum of the square wave's series (height 1) up to the odd harmonic N: (4/π)·Σ sin(nθ)/n.
const SQ_SUM = '(4/pi)*(sin(x)' + Array.from({ length: 24 }, (_, i) => 2 * i + 3).map((n) => `+(N>=${n})*sin(${n}*x)/${n}`).join('') + ')';
const buildPlot = (N) => ({ type: 'widget', name: 'plot', config: {
  title: 'A square wave built from its odd harmonics',
  functions: [
    { expr: 'sign(sin(x))', label: S`square wave, $A = 1$`, dash: true },
    { expr: SQ_SUM, label: S`sum of the harmonics up to $n = N$` },
    { expr: '(4/pi)*sin(N*x)/N', label: S`the newest harmonic, $\frac{4}{N\pi}\sin(N\theta)$` },
  ],
  params: { N: { min: 1, max: 49, value: N, step: 2, label: S`highest harmonic $N$` } },
  xlim: [0, 12.6], ylim: [-1.6, 1.6], xlabel: 'θ = ωt (rad)',
  readout: S`Harmonics $n = 1, 3, \dots$ up to {{N}} are added. The fundamental alone peaks at $4/\pi = 1.27$.`,
} });

const SONG_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'A "song": three tones added together',
  functions: [
    { expr: 'sin(x) + g*0.6*sin(3*x+0.5) + s*0.35*sin(7*x+1)', label: 'the song (sum of the tones)' },
    { expr: 'sin(x)', label: 'drum (slow)', dash: true },
    { expr: 'g*0.6*sin(3*x+0.5)', label: 'guitar', dash: true },
    { expr: 's*0.35*sin(7*x+1)', label: 'voice (fast)', dash: true },
  ],
  params: { g: { min: 0, max: 1, value: 1, step: 0.05, label: 'guitar volume' }, s: { min: 0, max: 1, value: 1, step: 0.05, label: 'voice volume' } },
  xlim: [0, 12.6], ylim: [-2.2, 2.2], xlabel: 't',
} };

const PERIOD_PLOT = { type: 'widget', name: 'plot', config: {
  title: S`$\sin(nx)$ repeats every $2\pi/n$`,
  functions: [{ expr: 'sin(x)', label: S`$\sin x$`, dash: true }, { expr: 'sin(n*x)', label: S`$\sin(nx)$` }],
  params: { n: { min: 1, max: 4, value: 1, step: 1, label: S`$n$` } },
  vlines: ['2*pi/n'],
  xlim: [0, 12.6], ylim: [-1.5, 1.5], xlabel: 'x (rad)',
  readout: S`Period $2\pi/n$ = {{2*pi/n}} rad, frequency $n/(2\pi)$ = {{n/(2*pi)}}.`,
} };

const DISTORT_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'A sinusoid distorted by its 3rd, 5th and 7th harmonics',
  functions: [
    { expr: 'sin(x)', label: 'fundamental', dash: true },
    { expr: 'sin(x) + h*(sin(3*x)/3 + sin(5*x)/5 + sin(7*x)/7)', label: 'fundamental + harmonics' },
  ],
  params: { h: { min: 0, max: 1, value: 0, step: 0.05, label: 'harmonic content' } },
  xlim: [0, 12.6], ylim: [-1.6, 1.6], xlabel: 'ωt (rad)',
} };

const TWO_TONE_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'Time domain: a 2 Hz sine plus a 3 Hz sine',
  functions: [{ expr: 'sin(4*pi*x) + sin(6*pi*x)', label: S`$f(t) = \sin(2\pi\cdot 2t) + \sin(2\pi\cdot 3t)$` }],
  xlim: [0, 2], ylim: [-2.2, 2.2], xlabel: 't (s)',
} };

const MATCH_PLOT = { type: 'widget', name: 'plot', config: {
  title: 'The transform as a test: signal × test sinusoid',
  functions: [{ expr: 'sin(4*pi*x) + sin(6*pi*x)', label: 'signal (2 Hz + 3 Hz)' }, { expr: 'sin(2*pi*f*x)', label: S`test sinusoid at $f$`, dash: true }],
  params: { f: { min: 0.5, max: 5, value: 1, step: 0.25, label: S`test frequency $f$ (Hz)` } },
  shade: { expr: '(sin(4*pi*x) + sin(6*pi*x)).*sin(2*pi*f*x)', from: 0, to: 4, signed: true },
  xlim: [0, 4], ylim: [-2.5, 2.5], xlabel: 't (s)',
  readout: S`Test frequency $f$ = {{f}} Hz. The shaded product adds up only when $f$ matches a frequency in the signal.`,
} };

const PHASOR_W = { type: 'widget', name: 'phasor', config: { phasors: [{ amp: 1, phase: 0, label: S`$e^{j\omega t}$` }], omega: Math.PI, showSum: false } };

// colour maps (tag prefix → colour slot)
const H1 = { T: 1, f: 2, n: 3, k: 4 };
const CP = { a: 1, b: 2, C: 3, p: 4 };
const SQ = { T: 1, k: 2, x: 3, A: 4, c: 5, h: 6, m: 7, s: 8 };
const SQN = { A: 1, n: 2, h: 3 };
const INV = { a: 1, b: 2, s: 3, V: 4, n: 5, w: 6 };
const RMS = { w: 1, k: 2, r: 3, V: 4 };
const TH = { r: 1, h: 2, q: 3, w: 4 };
const DF = { N: 1, s: 2, T: 3 };

export default {
  id: 'pe-l7',
  number: 9,
  part: 'pe-control',
  title: 'Lecture 7: Fourier analysis in power electronics',
  summary: 'Lecture 7 and Exercise 5 (c)–(e): periodic waveforms as sums of sinusoids, harmonics, the Fourier series (sine-cosine and amplitude-phase form, coefficients, symmetry), the square-wave coefficients b_n = 4A/(nπ) derived step by step, the inverter output voltage and its amplitude spectrum, RMS components, total harmonic distortion, and the Fourier transform and DFT (sampling, DFT period, Nyquist index).',
  intro: S`<p>Every converter produces a periodic waveform, and Fourier's theorem says each one is a sum of sinusoids: a <b>fundamental</b> at the frequency of the waveform and <b>harmonics</b> at whole multiples of it. This module derives the Fourier coefficients of a square wave step by step, applies them to the output voltage of a full-bridge inverter, draws its amplitude spectrum and measures its <b>total harmonic distortion</b>.</p>
<p>The last lesson moves from periodic waves to any signal: the Fourier transform, its inverse, and the discrete Fourier transform that meters and controllers compute from samples. The module follows Lecture 7 and Exercise 5 (c)–(e).</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'harmonics',
      title: 'Sinusoids, periodic waveforms and harmonics',
      blocks: [
        { type: 'text', html: S`<p>A song is one sound wave, but it is the sum of the waves of a drum, a guitar and a voice. Joseph Fourier (1822) showed that <b>any periodic waveform</b>, however strange, is a sum of sines and cosines: the <b>Fourier series</b>. Power electronics uses it to analyse converter waveforms, filters, power quality and control.</p>` },
        SONG_PLOT,
        PERIOD_PLOT,
        { type: 'callout', kind: 'def', title: 'Period, frequency and harmonics', html: S`<p>The <b>period</b> $T$ is the distance after which the shape repeats; the <b>frequency</b> is $f = 1/T$ and the angular frequency $\omega = 2\pi f = 2\pi/T$. $\sin x$ repeats every $2\pi$; $\sin(nx)$ repeats every $2\pi/n$.</p><p>The <b>fundamental</b> has the frequency $f_1$ of the waveform itself. <b>Harmonics</b> are sinusoids at whole multiples of it: $f_n = n\,f_1$ (for 50 Hz: 100 Hz, 150 Hz, 200 Hz, …). Breaking a waveform into them is <b>Fourier analysis</b>.</p>` },
        { type: 'figure', svg: PERIODIC_SVG, caption: 'Converter outputs are periodic: a DC-DC output ripples around its average, an inverter output is a square wave.' },
        buildPlot(1),
        { type: 'table', head: ['Harmonics are caused by', 'Harmonics cause'], rows: [
          ['non-linear loads (computers, TVs)', 'losses in transformers and motors'],
          ['switching devices (rectifiers, inverters)', 'component heating'],
          ['unbalanced or asymmetric loads', 'poor power quality, electromagnetic interference (EMI)'],
        ] },
        { type: 'derive', title: 'Fundamental and 7th harmonic of a waveform with period 20 ms', given: S`\T{T-0}{T} = 20\text{ ms}`, colors: H1, steps: [
          { kind: 'sub', label: S`Fundamental: $f_1 = 1/T$`, from: S`f_1 = \frac{1}{\T{T-x}{T}}\qquad T = \T{T-1}{0.020\text{ s}}`, to: S`f_1 = \frac{1}{\T{T-1}{0.020\text{ s}}}`, arrows: { 'T-1': 'T = 20 ms = 0.020 s' },
            why: S`The fundamental repeats once per period of the waveform. Milliseconds are written as seconds first so the result comes out in hertz.` },
          { kind: 'calc', label: S`$1 \div 0.020$`, to: S`f_1 = 50\text{ Hz}`, why: S`$1/0.020 = 50$: fifty periods fit into one second.` },
          { kind: 'sub', label: S`7th harmonic: $f_7 = 7\,f_1$`, from: S`f_7 = 7\,\T{f-x}{f_1}\qquad f_1 = \T{f-1}{50\text{ Hz}}`, to: S`f_7 = 7\cdot\T{f-1}{50\text{ Hz}}`, arrows: { 'f-1': 'f₁ = 50 Hz' },
            why: S`The $n$-th harmonic is at $n$ times the fundamental frequency.` },
          { kind: 'calc', label: S`$7 \cdot 50$`, to: S`f_7 = 350\text{ Hz}`, why: S`$7\cdot 50 = 350$.` },
          { kind: 'sub', label: S`Its period: $T_7 = 1/f_7$`, from: S`T_7 = \frac{1}{\T{k-x}{f_7}}\qquad f_7 = \T{k-1}{350\text{ Hz}}`, to: S`T_7 = \frac{1}{\T{k-1}{350\text{ Hz}}}`, arrows: { 'k-1': 'f₇ = 350 Hz' },
            why: 'Period and frequency are reciprocals for every sinusoid, harmonics included.' },
          { kind: 'calc', label: S`$1 \div 350$`, to: S`T_7 = 0.002857\text{ s} = 2.857\text{ ms}`, why: S`$1/350 = 0.002857$ s.` },
          { kind: 'check', label: S`Seven short periods make one long one`, from: S`7\,T_7 = T\ ?`, to: S`7\cdot 2.857\text{ ms} = 20\text{ ms} = T\ \checkmark`,
            why: S`The 7th harmonic fits exactly 7 times into one period of the fundamental, as every harmonic must.` },
        ] },
        { type: 'guided', title: 'Your turn: harmonics of a 60 Hz waveform', problem: S`A converter output repeats every $T = 16.67$ ms. Find its fundamental, its 5th harmonic and that harmonic's period, then the period of $\sin(4x)$.`, steps: [
          { prompt: S`Fundamental frequency $f_1 = 1/T$, in Hz.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'f₁ =' }, hint: S`$1/0.01667$ s.`, reveal: S`$f_1 = 1/0.01667 = 60$ Hz.` },
          { prompt: S`Frequency of the 5th harmonic, in Hz.`, ask: { kind: 'numeric', answer: '300', tol: 0.01, label: 'f₅ =' }, hint: S`$f_n = n\,f_1$.`, reveal: S`$f_5 = 5\cdot 60 = 300$ Hz.` },
          { prompt: S`Period of the 5th harmonic, in ms.`, ask: { kind: 'numeric', answer: '1000/300', tol: 0.01, label: 'T₅ =' }, hint: S`$T_5 = 1/f_5$; multiply seconds by 1000 for ms.`, reveal: S`$T_5 = 1/300 = 0.003333$ s $= 3.333$ ms.` },
          { prompt: S`Period of $\sin(4x)$ along $x$, in rad.`, ask: { kind: 'numeric', answer: 'pi/2', tol: 0.01, label: 'period =' }, hint: S`$\sin(nx)$ repeats every $2\pi/n$.`, reveal: S`$2\pi/4 = \pi/2 = 1.571$ rad.` },
          { prompt: 'Check:', show: S`$5\cdot 3.333$ ms $= 16.67$ ms $= T$ ✓`, why: 'Five periods of the 5th harmonic fill one period of the fundamental.' },
        ], finale: S`Frequency is one over the period, and the $n$-th harmonic sits at $n\,f_1$.` },
        { type: 'quiz', question: 'Which list contains only harmonics of a 50 Hz waveform?', choices: ['100 Hz, 150 Hz, 250 Hz', '75 Hz, 100 Hz, 125 Hz', '25 Hz, 50 Hz, 100 Hz', '60 Hz, 120 Hz, 180 Hz'], answer: 0,
          explain: S`Harmonics are whole multiples $n\cdot 50$ Hz with $n \ge 2$: 100, 150, 250 Hz are $n = 2, 3, 5$. 75 and 125 Hz are not whole multiples, 25 Hz is below the fundamental, and 60 Hz belongs to a 60 Hz grid.` },
      ],
      lecture: [
        { say: 'Listening to a song, you hear one wave, but it is a drum, a guitar and a voice added together. Can you pull them apart again? That is the question of this lecture.', show: 1 },
        { say: 'Turn the guitar off, and the song wave changes shape.', set: { g: 0 } },
        { say: 'Turn the voice off too, and only the slow drum wave is left: one pure sinusoid.', set: { s: 0 } },
        { say: 'In 1807 Joseph Fourier asked how heat flows through a metal rod. His answer, in 1822, was much bigger: any periodic wave, however strange, is a sum of simple sine and cosine waves. Today we call it the Fourier series.', clear: true,
          show: { type: 'board', title: 'Fourier, 1822', tex: S`\text{periodic wave} = \textstyle\sum \text{sines and cosines}` } },
        { say: 'Sinusoids are all around us: the grid at 50 hertz, sound up to 20 kilohertz, radio around a million hertz, and light near 10 to the 14 hertz.', write: { html: 'grid 50 Hz · sound up to 20 kHz · radio ~10⁶ Hz · light ~10¹⁴ Hz' } },
        { say: 'Here is the sine of x, dashed, and on top of it the same sine. The shape repeats every 2 pi along x. That distance is the period, and the frequency is 1 over 2 pi.', clear: true, show: 2 },
        { say: 'Now make it the sine of 2 x. It squeezes: two full waves fit where one did, so the period halves to pi.', set: { n: 2 } },
        { say: 'The sine of 3 x repeats every 2 pi over 3. In general, the sine of n x repeats every 2 pi over n, and its frequency is n times higher.', set: { n: 3 } },
        { say: 'In numbers: 2 pi over 3 is 2.094 radians.', write: S`\sin(3x):\quad \text{period } \frac{2\pi}{3} = 2.094` },
        { say: 'The rule: the frequency f is equal to 1 over the period T. And the angular frequency omega is equal to 2 pi times the frequency f, which is 2 pi over the period T.', clear: true,
          show: { type: 'board', title: 'Period and frequency', tex: S`f = \frac{1}{T},\qquad \omega = 2\pi f = \frac{2\pi}{T}` } },
        { say: 'Power electronic converters produce waves like these: periodic, repeating every period T. A DC-DC converter output ripples around its average. An inverter output jumps between plus and minus.', clear: true, show: 4 },
        { say: 'Fourier says each of them is a sum of sinusoids. Let us test it on the square wave. The dashed line is a square wave of height A, equal to 1. The solid curve is one sine: 4 over pi, times the sine of theta.', clear: true, show: 5 },
        { say: 'Add the third harmonic, a sine three times as fast with a third of the height. The top starts to flatten.', set: { N: 3 } },
        { say: 'Add the fifth, at a fifth of the height. The edges get steeper.', set: { N: 5 } },
        { say: 'By the eleventh harmonic the sum hugs the square wave.', set: { N: 11 } },
        { say: 'And with every odd harmonic up to 49, it is nearly a perfect square. Only odd harmonics were needed.', set: { N: 49 } },
        { say: 'Those sines have names. The one with the period of the wave itself is the fundamental, at the fundamental frequency f 1. A sine at a whole multiple, n times the fundamental frequency f 1, is the n-th harmonic, at the frequency f n.', clear: true,
          show: { type: 'board', title: 'Harmonics', tex: S`f_n = n\,f_1,\qquad n = 1, 2, 3, \dots` } },
        { say: 'For a 50 hertz wave, the harmonics sit at 100, 150 and 200 hertz, and so on.', write: S`f_1 = 50\text{ Hz}:\quad f_2 = 100,\ f_3 = 150,\ f_4 = 200\text{ Hz}, \dots` },
        { say: 'Harmonics come from non-linear loads like computers and TVs, from switching converters like rectifiers and inverters, and from unbalanced loads. They heat transformers, motors and components, spoil power quality, and cause electromagnetic interference.', show: 6 },
        { say: 'A worked example. An inverter output repeats every period T of 20 milliseconds. First the fundamental frequency f 1, equal to 1 over the period T.', clear: true, show: 7, step: 0,
          moves: { 'T-1': 'The period T, 0.020 seconds, goes into the denominator.' } },
        { say: '1 divided by 0.020 seconds is 50 hertz.', step: 1 },
        { say: 'The seventh harmonic is at 7 times the fundamental frequency f 1.', step: 2,
          moves: { 'f-1': 'The fundamental frequency f 1, 50 hertz, takes its place next to the 7.' } },
        { say: '7 times 50 is 350 hertz.', step: 3 },
        { say: 'The period T 7 of that harmonic is 1 over its frequency f 7.', step: 4,
          moves: { 'k-1': 'The frequency f 7, 350 hertz, goes into the denominator.' } },
        { say: '1 divided by 350 is 2.857 milliseconds.', step: 5 },
        { say: 'Check: 7 of those short periods T 7 make exactly one period T of the fundamental, 20 milliseconds.', step: 6 },
        { say: 'Your turn: the same steps for a 60 hertz wave. Do one step at a time.', clear: true, show: 8 },
        { say: 'Good. Frequency is 1 over the period, and the n-th harmonic is n times the fundamental.' },
        { say: 'A quick check on which frequencies are harmonics.', show: 9 },
        { say: 'Right: only whole multiples of 50 hertz are harmonics of a 50 hertz wave.' },
        { say: 'To sum up: any periodic wave is a sum of sinusoids. The fundamental has the frequency f 1 of the wave, equal to 1 over the period T, and the n-th harmonic sits at n times f 1.', clear: true,
          show: { type: 'board', title: 'Harmonics', tex: S`f_1 = \frac{1}{T},\qquad f_n = n\,f_1,\qquad \sin(nx):\ \text{period } \frac{2\pi}{n}` } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'series-form',
      title: 'The Fourier series: coefficients, amplitude-phase form and symmetry',
      blocks: [
        { type: 'figure', svg: WAVES_SVG, caption: 'Two periodic waveforms with period $T$. Each is a Fourier series.' },
        { type: 'callout', kind: 'def', title: 'Fourier series (sine-cosine form)', html: S`<p>A signal $x(t)$ repeating every period $T$:</p>$$x(t) = a_0 + \sum_{n=1}^{\infty}\left(a_n\cos(n\omega t) + b_n\sin(n\omega t)\right)$$<p>$a_0 = \dfrac1T\displaystyle\int_0^T x(t)\,dt$ (average, DC component), $a_n = \dfrac2T\displaystyle\int_0^T x(t)\cos(n\omega t)\,dt$, $b_n = \dfrac2T\displaystyle\int_0^T x(t)\sin(n\omega t)\,dt$ (harmonic coefficients), $\omega = 2\pi f = 2\pi/T$ (fundamental).</p>` },
        { type: 'callout', kind: 'key', title: 'Amplitude-phase form (used for harmonic analysis)', html: S`<p>$$x(t) = a_0 + \sum_{n=1}^{\infty} C_n\sin(n\omega t + \varphi_n),\qquad C_n = \sqrt{a_n^2 + b_n^2},\qquad \varphi_n = \tan^{-1}\frac{a_n}{b_n}$$</p><p>$C_n$ is the amplitude of the $n$-th harmonic and $\varphi_n$ its phase shift. Expanded: DC component $a_0$, fundamental $C_1\sin(\omega t + \varphi_1)$, then the harmonics.</p>` },
        { type: 'derive', title: S`Amplitude and phase of a harmonic with $a_3 = 3$ V, $b_3 = 4$ V`, given: S`\T{a-0}{a_3} = 3\text{ V},\quad \T{b-0}{b_3} = 4\text{ V}`, colors: CP, steps: [
          { kind: 'sub', label: S`$C_n = \sqrt{a_n^2 + b_n^2}$`, from: S`C_3 = \sqrt{\T{a-x}{a_3}^2 + \T{b-x}{b_3}^2}\qquad a_3 = \T{a-1}{3},\ b_3 = \T{b-1}{4}`, to: S`C_3 = \sqrt{\T{a-1}{3}^2 + \T{b-1}{4}^2}`, arrows: { 'a-1': 'a₃ = 3 V', 'b-1': 'b₃ = 4 V' },
            why: 'The cosine and sine parts are at right angles, so the amplitude is the hypotenuse.' },
          { kind: 'calc', label: 'Square each', to: S`C_3 = \sqrt{9 + 16}`, why: S`$3^2 = 9$ and $4^2 = 16$.` },
          { kind: 'calc', label: S`$9 + 16$`, to: S`C_3 = \sqrt{25}`, why: S`$9 + 16 = 25$.` },
          { kind: 'calc', label: S`$\sqrt{25}$`, to: S`C_3 = 5\text{ V}`, why: S`$5\cdot 5 = 25$.` },
          { kind: 'sub', label: S`$\varphi_n = \tan^{-1}(a_n/b_n)$`, from: S`\varphi_3 = \tan^{-1}\frac{\T{a-x}{a_3}}{\T{b-x}{b_3}}\qquad a_3 = \T{a-1}{3},\ b_3 = \T{b-1}{4}`, to: S`\varphi_3 = \tan^{-1}\frac{\T{a-1}{3}}{\T{b-1}{4}}`, arrows: { 'a-1': 'a₃ on top', 'b-1': 'b₃ below' },
            why: S`The cosine coefficient goes on top because the form uses $\sin(n\omega t + \varphi_n)$.` },
          { kind: 'calc', label: S`$\tan^{-1} 0.75$`, to: S`\varphi_3 = 36.87^\circ`, why: S`$3/4 = 0.75$ and $\tan^{-1}0.75 = 36.87^\circ$.` },
          { kind: 'check', label: 'Expand the sine back', from: S`5\sin(3\omega t + 36.87^\circ) = 5\sin 36.87^\circ\cos(3\omega t) + 5\cos 36.87^\circ\sin(3\omega t)`, to: S`= 3\cos(3\omega t) + 4\sin(3\omega t)\ \checkmark`,
            why: S`$\sin(x + \varphi) = \sin x\cos\varphi + \cos x\sin\varphi$; $5\cdot 0.6 = 3 = a_3$ and $5\cdot 0.8 = 4 = b_3$.` },
        ] },
        { type: 'guided', title: 'Your turn: amplitude and phase of a 5th harmonic', problem: S`A waveform has $a_5 = 5$ V and $b_5 = 12$ V. Find $C_5$ and $\varphi_5$.`, steps: [
          { prompt: S`$a_5^2 + b_5^2$.`, ask: { kind: 'numeric', answer: '169', tol: 0.001, label: 'sum =' }, hint: S`$5^2 + 12^2$.`, reveal: S`$25 + 144 = 169$.` },
          { prompt: S`$C_5$ in V.`, ask: { kind: 'numeric', answer: '13', tol: 0.01, label: 'C₅ =' }, hint: S`The square root of 169.`, reveal: S`$C_5 = \sqrt{169} = 13$ V.` },
          { prompt: S`$\varphi_5$ in degrees.`, ask: { kind: 'numeric', answer: 'atan(5/12)*180/pi', tol: 0.01, label: 'φ₅ =' }, hint: S`$\tan^{-1}(a_5/b_5) = \tan^{-1}(5/12)$.`, reveal: S`$\varphi_5 = \tan^{-1}0.4167 = 22.62^\circ$.` },
          { prompt: 'Check:', show: S`$13\sin 22.62^\circ = 5 = a_5$ and $13\cos 22.62^\circ = 12 = b_5$ ✓`, why: 'Expanding the sine gives back both coefficients.' },
        ], finale: S`$C_n$ is the hypotenuse of $a_n$ and $b_n$; $\varphi_n$ is the angle whose tangent is $a_n/b_n$.` },
        { type: 'figure', svg: SYM_SVG, caption: 'Even, odd and half-wave symmetry.' },
        { type: 'table', head: ['Symmetry', 'Condition', 'Non-zero terms'], rows: [
          ['Even', S`$x(t) = x(-t)$`, S`$a_0$, $a_n$ (cosine terms only)`],
          ['Odd', S`$x(t) = -x(-t)$`, S`$b_n$ (sine terms only)`],
          ['Half-wave', S`$x(t) = -x(t + T/2)$`, 'only odd harmonics'],
        ] },
        { type: 'table', head: ['Waveform shifted', S`$a_0$`, S`$a_n$ and $b_n$`, S`$C_n$`], rows: [
          ['left / right', 'same', 'change', 'same'],
          ['up / down', 'change', 'same', 'same'],
        ] },
        { type: 'quiz', question: 'A waveform has even symmetry, $x(t) = x(-t)$. Which coefficients can be non-zero?', choices: [S`$a_0$ and $a_n$ (cosine terms)`, S`only $b_n$ (sine terms)`, 'only odd harmonics', 'all of them'], answer: 0,
          explain: S`A cosine is even and a sine is odd, so an even waveform is built from the average $a_0$ and cosines only.` },
        { type: 'quiz', question: 'A periodic waveform is shifted to the right by a quarter period. What happens to its harmonic amplitudes $C_n$?', choices: ['They stay the same', 'They all double', 'Only $a_0$ changes', 'The even ones vanish'], answer: 0,
          explain: S`A time shift changes how each harmonic splits into $a_n$ and $b_n$ (its phase $\varphi_n$), not its amplitude $C_n$.` },
      ],
      lecture: [
        { say: 'Last lesson a square wave appeared as a sum of sines. Now the recipe: how much of each sine does a wave contain? Here are a square wave and a sawtooth, both repeating every period T.', show: 0 },
        { say: 'Fourier wrote any such wave x of t as a constant a 0, plus a sum of cosines with coefficients a n, plus sines with coefficients b n.', clear: true,
          show: { type: 'board', title: 'Fourier series, sine-cosine form', tex: S`x(t) = a_0 + \sum_{n=1}^{\infty}\left(a_n\cos(n\omega t) + b_n\sin(n\omega t)\right)` } },
        { say: 'The constant a 0 is the average, the DC component: 1 over the period T, times the integral of x over one period.', write: S`a_0 = \frac{1}{T}\int_0^{T} x(t)\,dt` },
        { say: 'The cosine coefficient a n is 2 over the period T, times the integral of x times the cosine of n omega t.', write: S`a_n = \frac{2}{T}\int_0^{T} x(t)\cos(n\omega t)\,dt` },
        { say: 'The sine coefficient b n is the same with the sine: 2 over the period T, times the integral of x times the sine of n omega t.', write: S`b_n = \frac{2}{T}\int_0^{T} x(t)\sin(n\omega t)\,dt` },
        { say: 'And omega is the fundamental angular frequency, 2 pi times the frequency f, or 2 pi over the period T. These integrals measure how much of each harmonic the wave contains.', write: S`\omega = 2\pi f = \frac{2\pi}{T}` },
        { say: 'Power electronics prefers a second form. A cosine and a sine at the same frequency add up to one sine, with an amplitude C n and a phase shift phi n.', clear: true,
          show: { type: 'board', title: 'Amplitude-phase form', tex: S`x(t) = a_0 + \sum_{n=1}^{\infty} C_n\sin(n\omega t + \varphi_n)` } },
        { say: 'The amplitude C n is the square root of a n squared plus b n squared. The phase phi n is the inverse tangent of a n over b n.', write: S`C_n = \sqrt{a_n^2 + b_n^2},\qquad \varphi_n = \tan^{-1}\frac{a_n}{b_n}` },
        { say: 'Written out, the DC component a 0 comes first, then the fundamental with amplitude C 1, then the harmonics with C 2, C 3 and so on.', write: S`x(t) = a_0 + C_1\sin(\omega t + \varphi_1) + C_2\sin(2\omega t + \varphi_2) + \dots` },
        { say: 'An example: the third harmonic has a cosine coefficient a 3 of 3 volts and a sine coefficient b 3 of 4 volts. The amplitude C 3 is the square root of a 3 squared plus b 3 squared.', clear: true, show: 3, step: 0,
          moves: { 'a-1': 'The cosine coefficient a 3, 3 volts, goes under the root.', 'b-1': 'The sine coefficient b 3, 4 volts, joins it.' } },
        { say: '3 squared is 9, and 4 squared is 16.', step: 1 },
        { say: '9 plus 16 is 25.', step: 2 },
        { say: 'The square root of 25 is 5 volts: the amplitude C 3.', step: 3 },
        { say: 'The phase phi 3 is the inverse tangent of a 3 over b 3.', step: 4,
          moves: { 'a-1': 'The cosine coefficient a 3 goes on top.', 'b-1': 'The sine coefficient b 3 goes below.' } },
        { say: 'The inverse tangent of 0.75 is 36.87 degrees.', step: 5 },
        { say: 'Check: 5 times the sine of 36.87 degrees is 3, the cosine coefficient a 3, and 5 times its cosine is 4, the sine coefficient b 3.', step: 6 },
        { say: 'Your turn: amplitude and phase of a fifth harmonic.', clear: true, show: 4 },
        { say: 'Well done: 5, 12 and 13 make a right triangle, just like 3, 4 and 5.' },
        { say: 'Symmetry saves most of the work. Even symmetry: the wave is its own mirror image in the vertical axis. Odd symmetry: it is mirrored through the origin.', clear: true, show: 5 },
        { say: 'Half-wave symmetry: the second half of each period is the first half upside down. Then x of t is equal to minus x of t plus half a period T.', write: S`x(t) = -x\left(t + \frac{T}{2}\right)` },
        { say: 'Each symmetry kills terms. An even wave has only the average a 0 and the cosine terms a n. An odd wave has only the sine terms b n. A half-wave symmetric wave has only odd harmonics.', clear: true, show: 6 },
        { say: 'The inverter square wave, started at the origin, is odd and half-wave symmetric. So its average a 0 and its cosine terms a n are zero, and it has sine terms b n only for odd n.', write: S`\text{square wave: } a_0 = a_n = 0,\quad b_n \ne 0 \text{ only for odd } n` },
        { say: 'Shifting a wave has rules too. Shift it left or right, and a n and b n change, but the average a 0 and the amplitudes C n stay the same. Shift it up or down, and only the average a 0 changes.', show: 7 },
        { say: 'Check yourself on symmetry.', clear: true, show: 8 },
        { say: 'Right: cosines are even and sines are odd, so an even wave needs only cosines.' },
        { say: 'And one on shifting.', show: 9 },
        { say: 'Right: a time shift only moves the phases phi n. The amplitudes C n stay.' },
        { say: 'To sum up: the coefficients a 0, a n and b n are averages of the wave, times a cosine or a sine. The amplitude C n combines a n and b n. And symmetry tells you which ones are zero before you integrate.', clear: true,
          show: { type: 'board', title: 'Fourier coefficients', tex: S`b_n = \frac{2}{T}\int_0^{T} x(t)\sin(n\omega t)\,dt,\qquad C_n = \sqrt{a_n^2 + b_n^2}` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'square-wave',
      title: S`The square wave: deriving its coefficients $b_n$`,
      blocks: [
        { type: 'figure', svg: SQ_SVG, caption: S`A square wave of height $A$, odd and half-wave symmetric: $a_0 = a_n = 0$, only $b_n$ remain.` },
        { type: 'refresher', title: 'Refresher: integrating a sine, and cosines at whole turns', html: S`<p>$\displaystyle\int \sin(n\theta)\,d\theta = -\frac{\cos(n\theta)}{n}$ (check: the derivative of $-\cos(n\theta)/n$ is $\sin(n\theta)$ by the chain rule).</p><p>A definite integral is the antiderivative at the upper limit minus at the lower limit: $\left[F\right]_a^b = F(b) - F(a)$.</p><p>$\cos 0 = 1$, $\cos(2n\pi) = 1$ and $\cos(n\pi) = (-1)^n$: $-1$ for odd $n$, $+1$ for even $n$.</p>` },
        { type: 'derive', symbolic: true, title: S`Square wave of height $A$: the coefficients $b_n$`, colors: SQ, steps: [
          { kind: 'sub', label: S`Angle $\theta = \omega t$: one period is $2\pi$`, from: S`b_n = \frac{2}{\T{T-1}{T}}\int_0^{\T{T-2}{T}} x(t)\,\sin(n\omega t)\,dt`, to: S`b_n = \frac{2}{\T{T-1}{2\pi}}\int_0^{\T{T-2}{2\pi}} x(\theta)\,\sin(n\theta)\,d\theta`, arrows: { 'T-1': 'T → 2π', 'T-2': 'T → 2π' },
            why: S`Measuring time as the angle $\theta = \omega t$, one period $T$ becomes one full turn, $2\pi$, and $n\omega t$ becomes $n\theta$.` },
          { kind: 'calc', label: S`$\frac{2}{2\pi} = \frac{1}{\pi}$`, from: S`b_n = \T{k-1}{\frac{2}{2\pi}}\int_0^{2\pi} x(\theta)\,\sin(n\theta)\,d\theta`, to: S`b_n = \T{k-1}{\frac{1}{\pi}}\int_0^{2\pi} x(\theta)\,\sin(n\theta)\,d\theta`,
            why: S`Divide top and bottom by 2.` },
          { kind: 'expand', label: S`Split the integral at $\pi$`, from: S`b_n = \frac{1}{\pi}\int_0^{2\pi} \T{x-1}{x(\theta)}\,\sin(n\theta)\,d\theta`, to: S`b_n = \frac{1}{\pi}\left(\int_0^{\pi} \T{x-1}{x(\theta)}\,\sin(n\theta)\,d\theta + \int_{\pi}^{2\pi} \T{x-2}{x(\theta)}\,\sin(n\theta)\,d\theta\right)`,
            map: { 'x-1': ['x-1', 'x-2'] }, arrows: { 'x-1': 'one integral per half' },
            why: S`An integral over $0$ to $2\pi$ is the integral over $0$ to $\pi$ plus the integral over $\pi$ to $2\pi$. The wave has one value on each half.` },
          { kind: 'sub', label: S`$x = A$, then $x = -A$`, to: S`b_n = \frac{1}{\pi}\left(\int_0^{\pi} \T{A-1}{A}\,\sin(n\theta)\,d\theta + \int_{\pi}^{2\pi} \T{A-2}{(-A)}\,\sin(n\theta)\,d\theta\right)`,
            map: { 'x-1': ['A-1'], 'x-2': ['A-2'] }, arrows: { 'x-1': 'x = A', 'x-2': 'x = −A' },
            why: S`From the figure: $x(\theta) = A$ for $0 < \theta < \pi$ and $x(\theta) = -A$ for $\pi < \theta < 2\pi$.` },
          { kind: 'factor', label: 'Constants out of the integrals', to: S`b_n = \frac{1}{\pi}\left(\T{A-1}{A}\int_0^{\pi}\sin(n\theta)\,d\theta - \T{A-2}{A}\int_{\pi}^{2\pi}\sin(n\theta)\,d\theta\right)`,
            arrows: { 'A-1': 'out in front', 'A-2': 'out; its minus goes between' },
            why: S`A constant factor can be taken out of an integral: $\int c\,f = c\int f$. The minus of $-A$ becomes the minus sign between the two integrals.` },
          { kind: 'calculus', label: S`$\int\sin(n\theta)\,d\theta = -\frac{\cos(n\theta)}{n}$`, from: S`b_n = \frac{1}{\pi}\left(A\,\T{s-1}{\int_0^{\pi}\sin(n\theta)\,d\theta} - A\,\T{s-2}{\int_{\pi}^{2\pi}\sin(n\theta)\,d\theta}\right)`, to: S`b_n = \frac{1}{\pi}\left(A\,\T{s-1}{\left[-\frac{\cos(n\theta)}{n}\right]_0^{\pi}} - A\,\T{s-2}{\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}}\right)`,
            why: S`The antiderivative of $\sin(n\theta)$ is $-\cos(n\theta)/n$ (refresher above). The brackets with limits still have to be evaluated.` },
          { kind: 'sub', label: S`First bracket: value at $\pi$ minus value at $0$`, to: S`b_n = \frac{1}{\pi}\left(A\,\T{s-1}{\left(-\frac{\cos(n\pi)}{n} - \left(-\frac{\cos 0}{n}\right)\right)} - A\,\T{s-2}{\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}}\right)`,
            why: S`$\left[F\right]_0^{\pi} = F(\pi) - F(0)$, with $F(\theta) = -\cos(n\theta)/n$.` },
          { kind: 'calc', label: 'Minus times minus is plus', to: S`b_n = \frac{1}{\pi}\left(A\,\T{s-1}{\left(-\frac{\cos(n\pi)}{n} + \frac{\cos 0}{n}\right)} - A\,\T{s-2}{\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}}\right)`,
            why: S`$-\left(-\frac{\cos 0}{n}\right) = +\frac{\cos 0}{n}$.` },
          { kind: 'calc', label: S`$\cos 0 = 1$`, from: S`b_n = \frac{1}{\pi}\left(A\left(-\frac{\cos(n\pi)}{n} + \frac{\T{c-1}{\cos 0}}{n}\right) - A\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}\right)`, to: S`b_n = \frac{1}{\pi}\left(A\left(-\frac{\cos(n\pi)}{n} + \frac{\T{c-1}{1}}{n}\right) - A\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}\right)`,
            why: 'At angle 0 the cosine is 1.' },
          { kind: 'factor', label: S`One fraction over $n$`, to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}\right)`,
            why: S`Both fractions have the denominator $n$: $\frac{1}{n} - \frac{\cos(n\pi)}{n} = \frac{1 - \cos(n\pi)}{n}$ (the positive term written first).` },
          { kind: 'sub', label: S`Second bracket: value at $2\pi$ minus value at $\pi$`, from: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\,\T{s-2}{\left[-\frac{\cos(n\theta)}{n}\right]_{\pi}^{2\pi}}\right)`, to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\,\T{s-2}{\left(-\frac{\cos(2n\pi)}{n} - \left(-\frac{\cos(n\pi)}{n}\right)\right)}\right)`,
            why: S`$\left[F\right]_{\pi}^{2\pi} = F(2\pi) - F(\pi)$.` },
          { kind: 'calc', label: 'Minus times minus is plus', to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\,\T{s-2}{\left(-\frac{\cos(2n\pi)}{n} + \frac{\cos(n\pi)}{n}\right)}\right)`,
            why: S`$-\left(-\frac{\cos(n\pi)}{n}\right) = +\frac{\cos(n\pi)}{n}$.` },
          { kind: 'calc', label: S`$\cos(2n\pi) = 1$`, from: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\left(-\frac{\T{c-2}{\cos(2n\pi)}}{n} + \frac{\cos(n\pi)}{n}\right)\right)`, to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} - A\left(-\frac{\T{c-2}{1}}{n} + \frac{\cos(n\pi)}{n}\right)\right)`,
            why: S`$2n\pi$ is $n$ whole turns, and after whole turns the cosine is back at 1.` },
          { kind: 'expand', label: S`Multiply $-A$ into the bracket`, to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} + A\left(\frac{1}{n} - \frac{\cos(n\pi)}{n}\right)\right)`,
            why: S`$-A\cdot\left(-\frac1n\right) = +\frac{A}{n}$ and $-A\cdot\left(+\frac{\cos(n\pi)}{n}\right) = -\frac{A\cos(n\pi)}{n}$: both signs flip, and $A$ stays in front of the bracket.` },
          { kind: 'factor', label: S`One fraction over $n$`, to: S`b_n = \frac{1}{\pi}\left(A\,\frac{1 - \cos(n\pi)}{n} + A\,\frac{1 - \cos(n\pi)}{n}\right)`,
            why: S`The same denominator $n$ again. The negative half of the wave gives exactly the same as the positive half.` },
          { kind: 'calc', label: 'Two equal terms', from: S`b_n = \frac{1}{\pi}\left(\T{m-1}{A\,\frac{1 - \cos(n\pi)}{n}} + \T{m-2}{A\,\frac{1 - \cos(n\pi)}{n}}\right)`, to: S`b_n = \frac{1}{\pi}\cdot\T{m-1}{2A\,\frac{1 - \cos(n\pi)}{n}}`,
            map: { 'm-2': ['m-1'] }, arrows: { 'm-2': 'adds to the first' },
            why: S`Something plus the same thing is 2 times it.` },
          { kind: 'calc', label: S`Multiply by $\frac{1}{\pi}$`, from: S`b_n = \T{k-1}{\frac{1}{\pi}}\cdot 2A\,\frac{1 - \cos(n\pi)}{n}`, to: S`b_n = \frac{2A\,(1 - \cos(n\pi))}{n\,\T{k-1}{\pi}}`, arrows: { 'k-1': 'π joins n below' },
            why: S`Multiplying fractions: tops times tops, bottoms times bottoms. $2A$ and the bracket go on top, $n\pi$ below.` },
          { kind: 'sub', label: S`$\cos(n\pi) = (-1)^n$`, from: S`b_n = \frac{2A\,(1 - \T{c-3}{\cos(n\pi)})}{n\pi}`, to: S`b_n = \frac{2A\,(1 - \T{c-3}{(-1)^n})}{n\pi}`, arrows: { 'c-3': '= (−1)ⁿ' },
            why: S`$\cos\pi = -1$, $\cos 2\pi = 1$, $\cos 3\pi = -1$, …: the cosine at $n$ half-turns alternates, which is $(-1)^n$.` },
          { kind: 'sub', label: S`Odd $n$: $(-1)^n = -1$`, to: S`b_n = \frac{2A\,(1 - \T{c-3}{(-1)})}{n\pi}`,
            why: S`An odd number of factors $-1$ multiplies to $-1$.` },
          { kind: 'calc', label: S`$1 - (-1) = 2$`, from: S`b_n = \frac{2A\,\T{h-1}{(1 - (-1))}}{n\pi}`, to: S`b_n = \frac{2A\cdot\T{h-1}{2}}{n\pi}`,
            why: S`Subtracting $-1$ adds 1.` },
          { kind: 'result', label: S`$2A\cdot 2 = 4A$`, to: S`b_n = \frac{4A}{n\pi}\quad (n\ \text{odd})`,
            why: S`For even $n$, $(-1)^n = 1$ and $1 - 1 = 0$: $b_n = 0$. A square wave has only odd harmonics, with amplitudes falling as $1/n$.` },
        ] },
        { type: 'derive', title: S`With numbers: the 3rd harmonic of a 10 V square wave`, given: S`\T{A-0}{A} = 10\text{ V},\quad \T{n-0}{n} = 3`, colors: SQN, steps: [
          { kind: 'sub', label: 'Put A and n into the general formula', from: S`b_n = \frac{2\,\T{A-x}{A}\,(1 - (-1)^{\T{n-x}{n}})}{\T{n-y}{n}\,\pi}\qquad A = \T{A-1}{10\text{ V}},\ n = \T{n-1}{3}`, to: S`b_3 = \frac{2\cdot\T{A-1}{10}\,(1 - (-1)^{\T{n-1}{3}})}{\T{n-2}{3}\,\pi}`,
            map: { 'n-1': ['n-1', 'n-2'] }, arrows: { 'A-1': 'A = 10 V', 'n-1': 'n = 3, twice' },
            why: S`We use the form with $(-1)^n$, before choosing odd or even, so the sign does its own work.` },
          { kind: 'calc', label: S`$(-1)^3 = -1$`, from: S`b_3 = \frac{2\cdot 10\,(1 - \T{h-1}{(-1)^3})}{3\pi}`, to: S`b_3 = \frac{2\cdot 10\,(1 - \T{h-1}{(-1)})}{3\pi}`, why: S`$(-1)(-1)(-1) = -1$.` },
          { kind: 'calc', label: S`$1 - (-1) = 2$`, from: S`b_3 = \frac{2\cdot 10\,\T{h-2}{(1 - (-1))}}{3\pi}`, to: S`b_3 = \frac{2\cdot 10\cdot\T{h-2}{2}}{3\pi}`, why: S`Subtracting $-1$ adds 1.` },
          { kind: 'calc', label: S`$2\cdot 10\cdot 2 = 40$`, to: S`b_3 = \frac{40}{3\pi}`, why: S`$2\cdot 10 = 20$, $20\cdot 2 = 40$.` },
          { kind: 'calc', label: S`$40 \div 3\pi$`, to: S`b_3 = 4.244\text{ V}`, why: S`$3\pi = 9.425$ and $40/9.425 = 4.244$.` },
          { kind: 'check', label: S`Short form $4A/(n\pi)$`, from: S`b_n = \frac{4\,\T{A-x}{A}}{\T{n-x}{n}\,\pi}\qquad A = \T{A-1}{10},\ n = \T{n-1}{3}`, to: S`b_3 = \frac{4\cdot\T{A-1}{10}}{\T{n-1}{3}\,\pi} = \frac{40}{3\pi} = 4.244\text{ V}\ \checkmark`, arrows: { 'A-1': '', 'n-1': '' },
            why: S`The odd-$n$ result gives the same 4.244 V.` },
        ] },
        { type: 'guided', title: 'Your turn: harmonics of a 5 V square wave', problem: S`A square wave switches between $+5$ V and $-5$ V (height $A = 5$ V). Use $b_n = \dfrac{2A\,(1 - \cos(n\pi))}{n\pi}$.`, steps: [
          { prompt: S`What is $\cos(5\pi)$?`, ask: { kind: 'numeric', answer: '-1', tol: 0.001, label: 'cos 5π =' }, hint: S`$\cos(n\pi) = (-1)^n$, and 5 is odd.`, reveal: S`$\cos(5\pi) = (-1)^5 = -1$.` },
          { prompt: S`$b_5$ in V.`, ask: { kind: 'numeric', answer: '20/(5*pi)', tol: 0.01, label: 'b₅ =' }, hint: S`$\dfrac{2\cdot 5\,(1 - (-1))}{5\pi} = \dfrac{20}{5\pi}$.`, reveal: S`$b_5 = \dfrac{20}{5\pi} = 1.273$ V.` },
          { prompt: S`$b_4$ in V.`, ask: { kind: 'numeric', answer: '0', tol: 0.001, label: 'b₄ =' }, hint: S`$\cos(4\pi) = (-1)^4 = 1$.`, reveal: S`$1 - 1 = 0$, so $b_4 = 0$: no even harmonics.` },
          { prompt: S`$b_1$, the fundamental, in V.`, ask: { kind: 'numeric', answer: '20/pi', tol: 0.01, label: 'b₁ =' }, hint: S`$\dfrac{2\cdot 5\cdot 2}{1\cdot\pi}$.`, reveal: S`$b_1 = 20/\pi = 6.366$ V.` },
          { prompt: 'Compare with the height:', show: S`$b_1/A = 6.366/5 = 4/\pi = 1.273$`, why: 'The fundamental is 27 % taller than the square wave itself; the harmonics pull the sum back down to a flat top.' },
        ], finale: S`For odd $n$: $b_n = 4A/(n\pi)$. For even $n$: $b_n = 0$.` },
        { type: 'quiz', question: 'Why does a square wave of height A have no even harmonics?', choices: [S`For even $n$, $\cos(n\pi) = 1$, so $1 - \cos(n\pi) = 0$`, 'Even harmonics are too fast to measure', S`Because $a_0 = 0$`, S`Because $A$ is positive`], answer: 0,
          explain: S`In $b_n = 2A\,(1 - \cos(n\pi))/(n\pi)$ the bracket is $1 - 1 = 0$ for every even $n$. It is the half-wave symmetry showing up in the algebra.` },
      ],
      lecture: [
        { say: 'An inverter puts out a square wave, and its harmonics are what we must filter. This lesson derives every one of them: the coefficients b n of a square wave of height A.', show: 0 },
        { say: 'The wave is odd, so its average a 0 and its cosine coefficients a n are zero. Only the sine coefficients b n are left to find.', write: S`a_0 = a_n = 0` },
        { say: 'Two facts from calculus first. The integral of the sine of n theta is minus the cosine of n theta, divided by n.', clear: true,
          show: { type: 'board', title: 'Refresher', tex: S`\int \sin(n\theta)\,d\theta = -\frac{\cos(n\theta)}{n}` } },
        { say: 'And the cosine at whole turns: the cosine of 0 is 1, the cosine of n pi is minus 1 to the power n, and the cosine of 2 n pi is 1.', write: S`\cos 0 = 1,\qquad \cos(n\pi) = (-1)^n,\qquad \cos(2n\pi) = 1` },
        { say: 'Start from the definition of b n. Measure time as the angle theta, equal to omega t. Then one period T becomes 2 pi.', clear: true, show: 2, step: 0,
          moves: { 'T-1': 'The period T in the factor in front becomes 2 pi.', 'T-2': 'And the upper limit T becomes 2 pi as well.' } },
        { say: '2 over 2 pi cancels down to 1 over pi.', step: 1 },
        { say: 'Split the integral at pi, where the wave flips: one integral over the positive half, one over the negative half.', step: 2,
          moves: { 'x-1': 'The wave x of theta goes into both integrals.' } },
        { say: 'On the first half, the wave x is equal to plus A. On the second half, it is equal to minus A.', step: 3,
          moves: { 'x-1': 'In the first integral, x becomes the height A.', 'x-2': 'In the second, x becomes minus A.' } },
        { say: 'A constant can come out of an integral.', step: 4,
          moves: { 'A-1': 'The height A moves out in front of the first integral.', 'A-2': 'The second A moves out too, and its minus becomes the minus sign between the integrals.' } },
        { say: 'Integrate: the sine of n theta becomes minus the cosine of n theta, over n, still to be evaluated between the limits.', step: 5 },
        { say: 'Evaluate the first bracket: the value at the upper limit pi, minus the value at the lower limit 0.', step: 6 },
        { say: 'Minus times minus is plus.', step: 7 },
        { say: 'The cosine of 0 is 1.', step: 8 },
        { say: 'Both fractions have the denominator n, so they make one fraction: 1 minus the cosine of n pi, over n.', step: 9 },
        { say: 'Now the second bracket: the value at the upper limit 2 pi, minus the value at the lower limit pi.', step: 10 },
        { say: 'Minus times minus is plus again.', step: 11 },
        { say: 'The cosine of 2 n pi is 1.', step: 12 },
        { say: 'Multiply the minus A into the bracket: both signs inside flip.', step: 13 },
        { say: 'One fraction again: 1 minus the cosine of n pi, over n. The negative half gives exactly the same as the positive half.', step: 14 },
        { say: 'Two equal terms add up to 2 times one of them.', step: 15,
          moves: { 'm-2': 'The second term slides onto the first, and the two become 2 A times the fraction.' } },
        { say: 'Multiply by 1 over pi.', step: 16,
          moves: { 'k-1': 'Pi moves down and joins n in the denominator.' } },
        { say: 'Replace the cosine of n pi by minus 1 to the power n.', step: 17,
          moves: { 'c-3': 'The cosine of n pi turns into minus 1 to the power n.' } },
        { say: 'For odd n, minus 1 to the power n is minus 1.', step: 18 },
        { say: '1 minus minus 1 is 2.', step: 19 },
        { say: 'So for odd n, the coefficient b n is equal to 4 times the height A, divided by n pi. For even n, 1 minus 1 is 0: no even harmonics at all.', step: 20 },
        { say: 'With numbers: a square wave of height A equal to 10 volts, and the third harmonic, n equal to 3.', clear: true, show: 3, step: 0,
          moves: { 'A-1': 'The height A, 10 volts, goes on top.', 'n-1': 'And n equal to 3 goes into the power and into the denominator.' } },
        { say: 'Minus 1 to the power 3 is minus 1.', step: 1 },
        { say: '1 minus minus 1 is 2.', step: 2 },
        { say: '2 times 10 times 2 is 40.', step: 3 },
        { say: 'Divided by 3 pi, the coefficient b 3 is 4.244 volts.', step: 4 },
        { say: 'Check with the short form, 4 A over n pi: 40 over 3 pi is 4.244 volts again.', step: 5,
          moves: { 'A-1': 'The height A, 10 volts, goes on top.', 'n-1': 'And 3 goes below.' } },
        { say: 'Your turn: the harmonics of a 5 volt square wave.', clear: true, show: 4 },
        { say: 'Good. The fundamental b 1 is 4 over pi, 1.27 times the height A: it overshoots the square wave.' },
        { say: 'One more check on the even harmonics.', show: 5 },
        { say: 'Right: for even n the bracket 1 minus the cosine of n pi is zero.' },
        { say: 'To sum up: a square wave of height A has only odd sine harmonics, with coefficients b n equal to 4 A over n pi. So the series is 4 A over pi, times the sum of the sine of n omega t over n, for odd n.', clear: true,
          show: { type: 'board', title: 'Square wave', tex: S`b_n = \frac{4A}{n\pi}\ (n\text{ odd}),\qquad x(t) = \frac{4A}{\pi}\sum_{n=1,3,5,\dots}\frac{1}{n}\sin(n\omega t)` } },
      ],
    },
    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'inverter-spectrum',
      title: 'Inverter output voltage: Fourier expansion, components and amplitude spectrum',
      blocks: [
        { type: 'text', html: S`<p>Exercise 5: a single-phase full-bridge inverter turns a 400 V battery into a square-wave load voltage across $R = 20\ \Omega$, with period $T_0 = 20$ ms. S1 and S4 conduct in the first half period ($v = +V_{dc}$), S2 and S3 in the second ($v = -V_{dc}$). The output is the square wave of the previous lesson with $A = V_{dc}$.</p>` },
        { type: 'figure', svg: INV_SVG, caption: S`Full-bridge two-level inverter and its square-wave output: odd and half-wave symmetric, so only odd sine harmonics.` },
        { type: 'derive', symbolic: true, title: 'From the Fourier series to the inverter output voltage', colors: INV, steps: [
          { kind: 'cancel', label: S`Odd wave: $a_0 = 0$`, from: S`v(t) = \T{a-1}{a_0} + \sum_{n=1}^{\infty}\left(\T{a-2}{a_n\cos(n\omega t)} + \T{b-1}{b_n}\sin(n\omega t)\right)`, to: S`v(t) = \sum_{n=1}^{\infty}\left(\T{a-2}{a_n\cos(n\omega t)} + \T{b-1}{b_n}\sin(n\omega t)\right)`,
            why: S`The positive and negative halves have equal area, so the average (DC component) is zero.` },
          { kind: 'cancel', label: S`Odd wave: $a_n = 0$`, to: S`v(t) = \sum_{n=1}^{\infty}\T{b-1}{b_n}\sin(n\omega t)`,
            why: S`An odd waveform contains no cosine terms.` },
          { kind: 'cancel', label: S`Half-wave symmetry: odd $n$ only`, to: S`v(t) = \sum_{n=1,3,5,\dots}^{\infty}\T{b-1}{b_n}\sin(n\omega t)`,
            why: S`We derived $b_n = 0$ for even $n$; that is what half-wave symmetry promises.` },
          { kind: 'sub', label: S`$b_n = \frac{4V_{dc}}{n\pi}$`, to: S`v(t) = \sum_{n=1,3,5,\dots}^{\infty}\T{b-1}{\frac{4V_{dc}}{n\pi}}\sin(n\omega t)`, arrows: { 'b-1': 'A = V_dc' },
            why: S`The square-wave result $b_n = 4A/(n\pi)$ with the height $A = V_{dc}$.` },
          { kind: 'expand', label: S`Write out $n = 1, 3, 5$`, to: S`v(t) = \T{s-1}{\frac{4V_{dc}}{\pi}\sin(\omega t)} + \T{s-3}{\frac{4V_{dc}}{3\pi}\sin(3\omega t)} + \T{s-5}{\frac{4V_{dc}}{5\pi}\sin(5\omega t)} + \dots`,
            map: { 'b-1': ['s-1', 's-3', 's-5'] }, arrows: { 'b-1': 'n = 1, 3, 5' },
            why: S`The first term ($n = 1$) is the fundamental component; the others are the harmonic components.` },
          { kind: 'result', label: S`Amplitude of the $n$-th harmonic`, to: S`V_n = \frac{4V_{dc}}{n\pi}\quad (n\ \text{odd}),\qquad V_n = 0\quad (n\ \text{even})`,
            why: S`Each term is a sine with amplitude $V_n$. The amplitudes fall as $1/n$: $V_3 = V_1/3$, $V_5 = V_1/5$, …` },
        ] },
        { type: 'derive', title: 'With numbers: Exercise 5 (c), the fundamental amplitude', given: S`\T{V-0}{V_{dc}} = 400\text{ V}`, colors: INV, steps: [
          { kind: 'sub', label: S`$V_1 = \frac{4V_{dc}}{1\cdot\pi}$`, from: S`V_n = \frac{4\,\T{V-x}{V_{dc}}}{\T{n-x}{n}\,\pi}\qquad V_{dc} = \T{V-1}{400\text{ V}},\ n = \T{n-1}{1}`, to: S`V_1 = \frac{4\cdot\T{V-1}{400}}{\T{n-1}{1}\cdot\pi}`, arrows: { 'V-1': 'V_dc = 400 V', 'n-1': 'n = 1' },
            why: 'The fundamental is the harmonic with n = 1.' },
          { kind: 'calc', label: S`$4\cdot 400 = 1600$`, to: S`V_1 = \frac{1600}{\pi}`, why: S`$4\cdot 400 = 1600$, and $1\cdot\pi = \pi$.` },
          { kind: 'calc', label: S`$1600 \div \pi$`, to: S`V_1 = 509.3\text{ V}`, why: S`$1600/3.1416 = 509.3$. The fundamental peaks higher than the battery voltage, by the factor $4/\pi = 1.27$.` },
          { kind: 'check', label: S`Back to $V_{dc}$`, from: S`V_{dc} = \frac{\pi\,\T{w-x}{V_1}}{4}\qquad V_1 = \T{w-1}{509.3}`, to: S`V_{dc} = \frac{\pi\cdot\T{w-1}{509.3}}{4} = 400.0\text{ V}\ \checkmark`, arrows: { 'w-1': '' },
            why: S`Solving $V_1 = 4V_{dc}/\pi$ for $V_{dc}$ gives back the 400 V battery.` },
        ] },
        { type: 'steps', title: 'Exercise 5 (d): the amplitudes up to the 10th harmonic', steps: [
          { do: S`$V_n = \dfrac{4V_{dc}}{n\pi} = \dfrac{1}{n}\cdot\dfrac{4V_{dc}}{\pi} = \dfrac{V_1}{n}$`, why: S`Pull $1/n$ out: what is left is the fundamental amplitude $V_1 = 509.3$ V.` },
          { do: S`$V_3 = \dfrac{509.3}{3} = 169.77$ V`, why: 'The third harmonic is a third of the fundamental.' },
          { do: S`$V_5 = \dfrac{509.3}{5} = 101.86$ V`, why: 'A fifth of the fundamental.' },
          { do: S`$V_7 = \dfrac{509.3}{7} = 72.76$ V`, why: 'A seventh.' },
          { do: S`$V_9 = \dfrac{509.3}{9} = 56.59$ V`, why: 'A ninth.' },
          { do: S`$V_2 = V_4 = V_6 = V_8 = V_{10} = 0$`, why: 'No even harmonics in a square wave.' },
        ] },
        { type: 'figure', svg: SPEC_SVG, caption: S`Exercise 5 (d): amplitude spectrum of the load voltage. $T_0 = 20$ ms, so harmonic $n$ sits at $n\cdot 50$ Hz.` },
        { type: 'derive', symbolic: true, title: 'RMS value of the fundamental', colors: RMS, steps: [
          { kind: 'sub', label: S`$V_1 = \frac{4V_{dc}}{\pi}$`, from: S`V_{1,\mathrm{rms}} = \frac{\T{w-1}{V_1}}{\sqrt2}`, to: S`V_{1,\mathrm{rms}} = \frac{\T{w-1}{\frac{4V_{dc}}{\pi}}}{\sqrt2}`, arrows: { 'w-1': 'V₁ = 4V_dc/π' },
            why: S`For a sinusoid, the RMS value is the amplitude divided by $\sqrt2$.` },
          { kind: 'calc', label: 'One fraction', to: S`V_{1,\mathrm{rms}} = \frac{4V_{dc}}{\sqrt2\,\pi}`, why: S`Dividing a fraction by $\sqrt2$ multiplies its denominator by $\sqrt2$.` },
          { kind: 'expand', label: S`Write $4 = 2\sqrt2\cdot\sqrt2$`, from: S`V_{1,\mathrm{rms}} = \frac{\T{k-1}{4}\,V_{dc}}{\sqrt2\,\pi}`, to: S`V_{1,\mathrm{rms}} = \frac{\T{k-1}{2\sqrt2\cdot\sqrt2}\,V_{dc}}{\sqrt2\,\pi}`, why: S`$\sqrt2\cdot\sqrt2 = 2$, so $2\sqrt2\cdot\sqrt2 = 2\cdot 2 = 4$.` },
          { kind: 'cancel', label: S`Cancel $\sqrt2$`, from: S`V_{1,\mathrm{rms}} = \frac{2\sqrt2\cdot\T{r-1}{\sqrt2}\,V_{dc}}{\T{r-2}{\sqrt2}\,\pi}`, to: S`V_{1,\mathrm{rms}} = \frac{2\sqrt2\,V_{dc}}{\pi}`, why: S`$\frac{\sqrt2}{\sqrt2} = 1$.` },
          { kind: 'result', label: S`$2\sqrt2/\pi = 0.9003$`, to: S`V_{1,\mathrm{rms}} = \frac{2\sqrt2}{\pi}\,V_{dc} \approx 0.900\,V_{dc}`, why: S`$2\cdot 1.4142/3.1416 = 0.9003$. In the same way $V_{n,\mathrm{rms}} = V_{1,\mathrm{rms}}/n$.` },
        ] },
        { type: 'derive', title: 'With numbers: RMS fundamental of the 400 V inverter', given: S`\T{V-0}{V_{dc}} = 400\text{ V}`, colors: RMS, steps: [
          { kind: 'sub', label: S`Put in $V_{dc}$`, from: S`V_{1,\mathrm{rms}} = \frac{2\sqrt2}{\pi}\,\T{V-x}{V_{dc}}\qquad V_{dc} = \T{V-1}{400\text{ V}}`, to: S`V_{1,\mathrm{rms}} = \frac{2\sqrt2}{\pi}\cdot\T{V-1}{400}`, arrows: { 'V-1': 'V_dc = 400 V' }, why: 'Substitute the battery voltage.' },
          { kind: 'calc', label: S`$\frac{2\sqrt2}{\pi} = 0.9003$`, to: S`V_{1,\mathrm{rms}} = 0.9003\cdot 400`, why: S`$2\sqrt2 = 2.8284$ and $2.8284/3.1416 = 0.9003$.` },
          { kind: 'calc', label: S`$0.9003\cdot 400$`, to: S`V_{1,\mathrm{rms}} = 360.1\text{ V}`, why: S`$0.9003\cdot 400 = 360.1$.` },
          { kind: 'check', label: S`From the amplitude: $V_1/\sqrt2$`, from: S`V_{1,\mathrm{rms}} = \frac{\T{w-x}{V_1}}{\sqrt2}\qquad V_1 = \T{w-1}{509.3\text{ V}}`, to: S`V_{1,\mathrm{rms}} = \frac{\T{w-1}{509.3}}{\sqrt2} = 360.1\text{ V}\ \checkmark`, arrows: { 'w-1': '' },
            why: S`$509.3/1.4142 = 360.1$: both routes agree.` },
        ] },
        { type: 'guided', title: 'Your turn: a 250 V square-wave inverter', problem: S`A full-bridge inverter runs from $V_{dc} = 250$ V with a square-wave output at 50 Hz into a load $R = 10\ \Omega$.`, steps: [
          { prompt: S`Amplitude of the fundamental $V_1$, in V.`, ask: { kind: 'numeric', answer: '4*250/pi', tol: 0.01, label: 'V₁ =' }, hint: S`$V_1 = 4V_{dc}/\pi$.`, reveal: S`$V_1 = 1000/\pi = 318.31$ V.` },
          { prompt: S`Amplitude of the 3rd harmonic $V_3$, in V.`, ask: { kind: 'numeric', answer: '4*250/(3*pi)', tol: 0.01, label: 'V₃ =' }, hint: S`$V_3 = V_1/3$.`, reveal: S`$V_3 = 318.31/3 = 106.10$ V.` },
          { prompt: S`Amplitude of the 4th harmonic $V_4$, in V.`, ask: { kind: 'numeric', answer: '0', tol: 0.001, label: 'V₄ =' }, hint: 'Is 4 odd or even?', reveal: S`$V_4 = 0$: a square wave has no even harmonics.` },
          { prompt: 'Frequency of the 5th harmonic, in Hz.', ask: { kind: 'numeric', answer: '250', tol: 0.01, label: 'f₅ =' }, hint: S`$f_5 = 5\cdot 50$ Hz.`, reveal: S`$f_5 = 250$ Hz.` },
          { prompt: S`RMS value of the fundamental $V_{1,\mathrm{rms}}$, in V.`, ask: { kind: 'numeric', answer: '2*sqrt(2)*250/pi', tol: 0.01, label: 'V₁,rms =' }, hint: S`$V_1/\sqrt2$, or $0.9003\,V_{dc}$.`, reveal: S`$V_{1,\mathrm{rms}} = 318.31/\sqrt2 = 225.08$ V.` },
          { prompt: S`Amplitude of the 3rd-harmonic load current $I_3$, in A.`, ask: { kind: 'numeric', answer: '4*250/(3*pi)/10', tol: 0.01, label: 'I₃ =' }, hint: S`$I_n = V_n/R$.`, reveal: S`$I_3 = 106.10/10 = 10.61$ A.` },
        ], finale: S`Every amplitude is $V_1/n$ for odd $n$; the current harmonics of a resistive load are $V_n/R$.` },
        { type: 'quiz', question: 'A 50 Hz square-wave inverter: at which frequencies does its amplitude spectrum have bars, up to the 10th harmonic?', choices: ['50, 150, 250, 350, 450 Hz', '50, 100, 150, …, 500 Hz', '100, 200, 300, 400, 500 Hz', 'only at 50 Hz'], answer: 0,
          explain: S`Only odd harmonics $n = 1, 3, 5, 7, 9$, at $n\cdot 50$ Hz, with heights $V_1/n$.` },
      ],
      lecture: [
        { say: 'Exercise 5: a full-bridge inverter turns a 400 volt battery into a square-wave voltage across a 20 ohm load. Which harmonics does that load get, and how big are they?', show: 1 },
        { say: 'Switches S 1 and S 4 conduct for the first half period, giving plus V d c across the load resistor R. Then S 2 and S 3 conduct, giving minus V d c.', write: S`v = +V_{dc}\ (S_1, S_4\text{ on}),\qquad v = -V_{dc}\ (S_2, S_3\text{ on})` },
        { say: 'That is the square wave of the last lesson, with the height A replaced by the DC voltage V d c. So the coefficient b n is equal to 4 V d c over n pi, for odd n.', write: S`b_n = \frac{4V_{dc}}{n\pi}\quad (n\text{ odd})` },
        { say: 'Now build the series. Start from the full Fourier series. The wave is odd, so its average a 0 is zero.', clear: true, show: 2, step: 0 },
        { say: 'Odd symmetry also makes every cosine coefficient a n zero.', step: 1 },
        { say: 'Half-wave symmetry leaves only the odd harmonics: n equal to 1, 3, 5 and so on.', step: 2 },
        { say: 'Put in the coefficient b n, equal to 4 V d c over n pi.', step: 3,
          moves: { 'b-1': 'The coefficient b n becomes 4 V d c over n pi.' } },
        { say: 'Write out the first terms, for n equal to 1, 3 and 5.', step: 4,
          moves: { 'b-1': 'The general term splits into the fundamental, the third and the fifth harmonic.' } },
        { say: 'So the n-th harmonic is a sine with amplitude V n, equal to 4 V d c over n pi. The first term is the fundamental component; all the others are harmonic components.', step: 5 },
        { say: 'Exercise 5 part c: the amplitude of the fundamental V 1, with V d c equal to 400 volts and n equal to 1.', clear: true, show: 3, step: 0,
          moves: { 'V-1': 'The DC voltage V d c, 400 volts, goes on top.', 'n-1': 'And n equal to 1 goes below.' } },
        { say: '4 times 400 is 1600.', step: 1 },
        { say: '1600 over pi is 509.3 volts. The fundamental V 1 is taller than the battery voltage.', step: 2 },
        { say: 'Check: 509.3 times pi over 4 gives back the 400 volts of V d c.', step: 3,
          moves: { 'w-1': 'The amplitude V 1, 509.3 volts, goes on top.' } },
        { say: 'Part d: the amplitude spectrum up to the tenth harmonic. Every amplitude V n is the fundamental V 1 divided by n.', clear: true, show: 4, step: 0 },
        { say: 'The third harmonic V 3: 509.3 over 3 is 169.77 volts.', step: 1 },
        { say: 'Then V 5 is 101.86 volts, V 7 is 72.76 volts, and V 9 is 56.59 volts.', step: 4 },
        { say: 'And every even harmonic is zero.', step: 5 },
        { say: 'As a spectrum: one bar per harmonic, at n times 50 hertz, because the period is 20 milliseconds. The bars shrink as 1 over n, and every even bar is missing.', clear: true, show: 5 },
        { say: 'Meters read R M S values. For a sine, the R M S value is the amplitude divided by root 2. So the R M S fundamental V 1 r m s is the amplitude V 1 over root 2.', clear: true, show: 6, step: 0,
          moves: { 'w-1': 'The amplitude V 1 is replaced by 4 V d c over pi.' } },
        { say: 'Make it one fraction: root 2 joins pi in the denominator.', step: 1 },
        { say: 'Write 4 as 2 root 2, times root 2.', step: 2 },
        { say: 'Root 2 over root 2 cancels.', step: 3 },
        { say: '2 root 2 over pi is 0.900. The fundamental R M S voltage is 90 percent of the DC voltage V d c.', step: 4 },
        { say: 'With V d c equal to 400 volts.', clear: true, show: 7, step: 0,
          moves: { 'V-1': 'The DC voltage V d c, 400 volts, takes its place.' } },
        { say: '2 root 2 over pi is 0.9003.', step: 1 },
        { say: '0.9003 times 400 is 360.1 volts.', step: 2 },
        { say: 'Check: the amplitude V 1, 509.3 volts, over root 2 is 360.1 volts too.', step: 3,
          moves: { 'w-1': 'The amplitude V 1, 509.3 volts, goes on top.' } },
        { say: 'The load current follows the same way. Through the resistor R, each current harmonic I n is the voltage harmonic V n divided by R. For Exercise 5, the fundamental current I 1 is 509.3 over 20 ohms, 25.46 amps.', write: S`I_n = \frac{V_n}{R},\qquad I_1 = \frac{509.3}{20} = 25.46\text{ A}` },
        { say: 'Your turn: a 250 volt inverter at 50 hertz with a 10 ohm load.', clear: true, show: 8 },
        { say: 'Good: every amplitude is the fundamental V 1 over n, and the current harmonics are the voltage harmonics over R.' },
        { say: 'Which bars belong in the spectrum?', show: 9 },
        { say: 'Right: odd multiples of 50 hertz only.' },
        { say: 'To sum up: a square-wave inverter output has only odd harmonics, with amplitudes V n equal to 4 V d c over n pi, shrinking as 1 over n. The R M S fundamental is 0.9 times V d c.', clear: true,
          show: { type: 'board', title: 'Inverter output voltage', tex: S`V_n = \frac{4V_{dc}}{n\pi}\ (n\text{ odd}),\qquad V_{1,\mathrm{rms}} = \frac{2\sqrt2}{\pi}V_{dc} = 0.9\,V_{dc}` } },
      ],
    },
    // ───────────────────────────── Lesson 5 ─────────────────────────────
    {
      id: 'thd',
      title: 'Total harmonic distortion (THD)',
      blocks: [
        { type: 'text', html: S`<p>Harmonics distort a voltage or current from its ideal sinusoidal shape. The <b>total harmonic distortion</b> measures that deviation relative to the fundamental; in power electronics the goal is to keep it as low as possible.</p>` },
        DISTORT_PLOT,
        { type: 'callout', kind: 'def', title: 'Total harmonic distortion', html: S`<p>$$\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots + V_n^2}}{V_1}\times 100\,\%$$</p><p>$V_1$ is the fundamental and $V_2 \dots V_n$ the harmonics, all RMS. Because every RMS value is the amplitude over $\sqrt2$, amplitudes give the same ratio. Current THD is computed the same way.</p>` },
        { type: 'table', head: ['Bus voltage at PCC (IEEE 519-2014)', 'Individual harmonic (%)', 'Voltage THD (%)'], rows: [
          [S`$V \le 1$ kV`, '5.0', '8.0'], [S`1 kV $< V \le$ 69 kV`, '3.0', '5.0'], [S`69 kV $< V \le$ 161 kV`, '1.5', '2.5'], [S`$V >$ 161 kV`, '1.0', '1.5'],
        ] },
        { type: 'derive', symbolic: true, title: 'THD of a square wave', colors: TH, steps: [
          { kind: 'sub', label: S`RMS $=$ amplitude $\div\sqrt2$`, from: S`\mathrm{THD} = \frac{\sqrt{\T{r-3}{V_{3,\mathrm{rms}}^2} + \T{r-5}{V_{5,\mathrm{rms}}^2} + \dots}}{\T{r-1}{V_{1,\mathrm{rms}}}}`, to: S`\mathrm{THD} = \frac{\sqrt{\T{r-3}{\left(\frac{V_3}{\sqrt2}\right)^2} + \T{r-5}{\left(\frac{V_5}{\sqrt2}\right)^2} + \dots}}{\T{r-1}{\frac{V_1}{\sqrt2}}}`,
            arrows: { 'r-3': '÷√2', 'r-1': '÷√2' },
            why: S`The even harmonics of a square wave are zero, so only $n = 3, 5, \dots$ remain under the root. Each RMS value is the amplitude $V_n$ over $\sqrt2$.` },
          { kind: 'calc', label: S`Square: $(\sqrt2)^2 = 2$`, to: S`\mathrm{THD} = \frac{\sqrt{\T{r-3}{\frac{V_3^2}{2}} + \T{r-5}{\frac{V_5^2}{2}} + \dots}}{\frac{V_1}{\sqrt2}}`, why: S`$\left(\frac{a}{b}\right)^2 = \frac{a^2}{b^2}$ and $(\sqrt2)^2 = 2$.` },
          { kind: 'factor', label: S`Factor $\frac12$ out of the sum`, to: S`\mathrm{THD} = \frac{\sqrt{\T{h-1}{\frac{1}{2}}\left(\T{r-3}{V_3^2} + \T{r-5}{V_5^2} + \dots\right)}}{\frac{V_1}{\sqrt2}}`, why: S`Every term is $\frac12$ times a square: $\frac{V_3^2}{2} = \frac12 V_3^2$.` },
          { kind: 'expand', label: S`$\sqrt{ab} = \sqrt a\,\sqrt b$`, to: S`\mathrm{THD} = \frac{\T{h-1}{\frac{1}{\sqrt2}}\sqrt{V_3^2 + V_5^2 + \dots}}{\frac{V_1}{\sqrt2}}`, arrows: { 'h-1': 'out of the root' },
            why: S`The root of a product is the product of the roots, and $\sqrt{\frac12} = \frac{1}{\sqrt2}$.` },
          { kind: 'expand', label: S`Write $\frac{V_1}{\sqrt2}$ as $\frac{1}{\sqrt2}\,V_1$`, from: S`\mathrm{THD} = \frac{\frac{1}{\sqrt2}\sqrt{V_3^2 + V_5^2 + \dots}}{\T{w-1}{\frac{V_1}{\sqrt2}}}`, to: S`\mathrm{THD} = \frac{\frac{1}{\sqrt2}\sqrt{V_3^2 + V_5^2 + \dots}}{\T{w-1}{\frac{1}{\sqrt2}\,V_1}}`,
            why: S`Dividing by $\sqrt2$ is multiplying by $\frac{1}{\sqrt2}$. Now the same factor stands above and below.` },
          { kind: 'cancel', label: S`Cancel $\frac{1}{\sqrt2}$`, from: S`\mathrm{THD} = \frac{\T{h-1}{\frac{1}{\sqrt2}}\sqrt{V_3^2 + V_5^2 + \dots}}{\T{h-2}{\frac{1}{\sqrt2}}\,V_1}`, to: S`\mathrm{THD} = \frac{\sqrt{V_3^2 + V_5^2 + \dots}}{V_1}`,
            why: S`$\frac{1/\sqrt2}{1/\sqrt2} = 1$. THD can be computed from the amplitudes directly, which is what Exercise 5 does.` },
          { kind: 'sub', label: S`Square wave: $V_n = V_1/n$`, from: S`\mathrm{THD} = \frac{\sqrt{\T{q-3}{V_3^2} + \T{q-5}{V_5^2} + \dots}}{V_1}`, to: S`\mathrm{THD} = \frac{\sqrt{\T{q-3}{\left(\frac{V_1}{3}\right)^2} + \T{q-5}{\left(\frac{V_1}{5}\right)^2} + \dots}}{V_1}`, arrows: { 'q-3': 'V₃ = V₁/3', 'q-5': 'V₅ = V₁/5' },
            why: S`From the inverter lesson: $V_n = \frac{4V_{dc}}{n\pi} = \frac{V_1}{n}$.` },
          { kind: 'calc', label: 'Square each term', to: S`\mathrm{THD} = \frac{\sqrt{\frac{V_1^2}{9} + \frac{V_1^2}{25} + \dots}}{V_1}`, why: S`$3^2 = 9$, $5^2 = 25$.` },
          { kind: 'factor', label: S`Factor $V_1^2$ out of the sum`, to: S`\mathrm{THD} = \frac{\sqrt{\T{w-2}{V_1^2}\left(\frac{1}{9} + \frac{1}{25} + \dots\right)}}{V_1}`, why: S`Each term is $V_1^2\cdot\frac{1}{n^2}$.` },
          { kind: 'expand', label: S`$\sqrt{V_1^2\cdot s} = V_1\sqrt{s}$`, to: S`\mathrm{THD} = \frac{\T{w-2}{V_1}\sqrt{\frac{1}{9} + \frac{1}{25} + \dots}}{V_1}`, arrows: { 'w-2': 'out of the root' },
            why: S`$\sqrt{V_1^2} = V_1$ (an amplitude is positive).` },
          { kind: 'result', label: S`Cancel $V_1$`, from: S`\mathrm{THD} = \frac{\T{w-2}{V_1}\sqrt{\frac{1}{9} + \frac{1}{25} + \dots}}{\T{w-3}{V_1}}`, to: S`\mathrm{THD} = \sqrt{\frac{1}{9} + \frac{1}{25} + \frac{1}{49} + \dots}`,
            why: S`The THD of a square wave depends only on how many harmonics are counted, not on $V_{dc}$.` },
        ] },
        { type: 'derive', title: 'With numbers: Exercise 5 (e), THD with the first 10 harmonics', given: S`V_1 = 509.30,\ V_3 = 169.77,\ V_5 = 101.86,\ V_7 = 72.76,\ V_9 = 56.59\text{ V}`, steps: [
          { kind: 'sub', label: 'Put in the amplitudes', from: S`\mathrm{THD} = \frac{\sqrt{V_3^2 + V_5^2 + V_7^2 + V_9^2}}{V_1}`, to: S`\mathrm{THD} = \frac{\sqrt{169.77^2 + 101.86^2 + 72.76^2 + 56.59^2}}{509.30}`,
            why: S`Harmonics 2 to 10 count, but $V_2, V_4, \dots, V_{10}$ are zero and add nothing (amplitudes from part (d)).` },
          { kind: 'calc', label: 'Square each amplitude', to: S`\mathrm{THD} = \frac{\sqrt{28821.85 + 10375.46 + 5294.02 + 3202.43}}{509.30}`, why: S`$169.77^2 = 28821.85$, $101.86^2 = 10375.46$, $72.76^2 = 5294.02$, $56.59^2 = 3202.43$ (V²).` },
          { kind: 'calc', label: 'Add', to: S`\mathrm{THD} = \frac{\sqrt{47693.76}}{509.30}`, why: 'Sum of the four squares.' },
          { kind: 'calc', label: 'Square root', to: S`\mathrm{THD} = \frac{218.39}{509.30}`, why: S`$\sqrt{47693.76} = 218.39$ V: the combined harmonic amplitude.` },
          { kind: 'calc', label: S`Divide, then $\times 100\,\%$`, to: S`\mathrm{THD} = 0.4288 = 42.88\,\%`, why: S`$218.39/509.30 = 0.4288$, the value in the Exercise 5 solution.` },
          { kind: 'check', label: 'Short form, no volts needed', from: S`\mathrm{THD} = \sqrt{\frac{1}{9} + \frac{1}{25} + \frac{1}{49} + \frac{1}{81}}`, to: S`\mathrm{THD} = \sqrt{0.18386} = 0.4288\ \checkmark`, why: S`$0.11111 + 0.04 + 0.02041 + 0.01235 = 0.18386$: the same 42.88 %, without $V_{dc}$.` },
        ] },
        { type: 'derive', title: 'All harmonics: the THD of an ideal square wave', steps: [
          { kind: 'expand', label: S`Add the $n = 1$ term, and take it away again`, from: S`\mathrm{THD}_{\infty} = \sqrt{\frac{1}{3^2} + \frac{1}{5^2} + \frac{1}{7^2} + \dots}`, to: S`\mathrm{THD}_{\infty} = \sqrt{\left(\frac{1}{1^2} + \frac{1}{3^2} + \frac{1}{5^2} + \dots\right) - 1}`,
            why: S`$\frac{1}{1^2} = 1$, so adding it inside the bracket and subtracting 1 changes nothing. Now the bracket is a famous sum.` },
          { kind: 'sub', label: S`$\sum_{n\ \text{odd}} \frac{1}{n^2} = \frac{\pi^2}{8}$`, to: S`\mathrm{THD}_{\infty} = \sqrt{\frac{\pi^2}{8} - 1}`, why: S`The sum of $1/n^2$ over all odd $n$ is $\pi^2/8$ (a classical result; the exercise solution quotes it).` },
          { kind: 'calc', label: S`$\pi^2/8 = 1.2337$`, to: S`\mathrm{THD}_{\infty} = \sqrt{1.2337 - 1}`, why: S`$\pi^2 = 9.8696$ and $9.8696/8 = 1.2337$.` },
          { kind: 'calc', label: S`$1.2337 - 1$`, to: S`\mathrm{THD}_{\infty} = \sqrt{0.2337}`, why: 'Subtract.' },
          { kind: 'result', label: 'Square root', to: S`\mathrm{THD}_{\infty} = 0.4834 = 48.3\,\%`, why: S`With ten harmonics we got 42.88 %, already close; the rest add slowly because they shrink as $1/n$.` },
        ] },
        { type: 'figure', svg: THD_SVG, caption: 'THD of a square wave against the highest harmonic counted: it creeps up towards 48.3 %.' },
        { type: 'guided', title: 'Your turn: THD of a 600 V inverter with the first 7 harmonics', problem: S`A square-wave inverter runs from $V_{dc} = 600$ V. Compute the THD of its output voltage using the first 7 harmonics.`, steps: [
          { prompt: S`Fundamental amplitude $V_1$, in V.`, ask: { kind: 'numeric', answer: '4*600/pi', tol: 0.01, label: 'V₁ =' }, hint: S`$V_1 = 4V_{dc}/\pi$.`, reveal: S`$V_1 = 2400/\pi = 763.94$ V.` },
          { prompt: S`Which harmonics up to the 7th are non-zero (besides $n = 1$)? Give the amplitude of the highest one, $V_7$, in V.`, ask: { kind: 'numeric', answer: '4*600/(7*pi)', tol: 0.01, label: 'V₇ =' }, hint: S`Odd ones only: 3, 5, 7. $V_7 = V_1/7$.`, reveal: S`$V_3 = 254.65$ V, $V_5 = 152.79$ V, $V_7 = 109.13$ V.` },
          { prompt: S`$V_3^2 + V_5^2 + V_7^2$, in V².`, ask: { kind: 'numeric', answer: '(4*600/pi)^2*(1/9+1/25+1/49)', tol: 0.01, label: 'sum =' }, hint: S`$254.65^2 + 152.79^2 + 109.13^2$.`, reveal: S`$64846.6 + 23344.8 + 11909.4 = 100100.8$ V².` },
          { prompt: 'THD, in %.', ask: { kind: 'numeric', answer: '100*sqrt(1/9+1/25+1/49)', tol: 0.01, label: 'THD =' }, hint: S`$\sqrt{100100.8}/763.94$, then $\times 100$.`, reveal: S`$316.39/763.94 = 0.4141 = 41.41\,\%$.` },
          { prompt: 'Check with the short form:', show: S`$\sqrt{\tfrac19 + \tfrac1{25} + \tfrac1{49}} = \sqrt{0.17152} = 0.4141$ ✓`, why: S`$V_{dc}$ cancels: any square wave with harmonics up to 7 has 41.41 % THD.` },
        ], finale: S`Square the harmonic amplitudes, add, take the root, divide by the fundamental.` },
        { type: 'quiz', question: 'The battery voltage of a square-wave inverter is doubled from 400 V to 800 V. Its THD (first 10 harmonics)…', choices: ['stays 42.88 %', 'doubles to 85.8 %', 'halves to 21.4 %', 'rises by a factor √2'], answer: 0,
          explain: S`Every amplitude doubles, the fundamental too, so the ratio is unchanged: $\mathrm{THD} = \sqrt{1/9 + 1/25 + 1/49 + 1/81}$ for any $V_{dc}$.` },
        { type: 'quiz', question: 'A 400 V bus (≤ 1 kV) is allowed 8 % voltage THD (IEEE 519). A plain square-wave inverter…', choices: ['fails: its THD is about 48 %', 'meets it easily', 'meets it if only 10 harmonics are counted', 'fails only because of its even harmonics'], answer: 0,
          explain: 'Its THD is 48.3 % (42.9 % even with only 10 harmonics), and it has no even harmonics. It needs a filter or a better switching pattern (modulation, Lecture 8).' },
      ],
      lecture: [
        { say: 'Harmonics bend a wave away from its ideal sine shape. Here is a pure fundamental, dashed, and the same wave, which can take on its third, fifth and seventh harmonics.', show: 1 },
        { say: 'Turn the harmonics up, and the wave flattens and ripples.', set: { h: 1 } },
        { say: 'One number measures how far a wave is from its fundamental: the total harmonic distortion, T H D. It is the R M S value of all the harmonics together, divided by the R M S value of the fundamental V 1.', clear: true,
          show: { type: 'board', title: 'Total harmonic distortion', tex: S`\mathrm{THD} = \frac{\sqrt{V_2^2 + V_3^2 + \dots + V_n^2}}{V_1}\times 100\,\%`, html: 'all values RMS' } },
        { say: 'Grids set limits. The I E E E 519 standard allows 8 percent voltage T H D on buses up to 1 kilovolt, and less at higher voltages. Power electronics tries to keep T H D as low as possible.', show: 3 },
        { say: 'How big is the T H D of a square wave? Start from the definition with R M S values. The even harmonics are zero, so only odd ones appear. Each R M S value is the amplitude V n divided by root 2.', clear: true, show: 4, step: 0,
          moves: { 'r-3': 'The R M S value of the third harmonic becomes its amplitude V 3 over root 2.', 'r-1': 'And the R M S fundamental becomes the amplitude V 1 over root 2.' } },
        { say: 'Square each bracket: root 2 squared is 2.', step: 1 },
        { say: 'Every term has a factor one half: take it out of the sum.', step: 2 },
        { say: 'The square root of a product is the product of the square roots. The root of one half is 1 over root 2.', step: 3,
          moves: { 'h-1': 'The factor moves out of the root as 1 over root 2.' } },
        { say: 'Dividing by root 2 is multiplying by 1 over root 2, so write the bottom that way.', step: 4 },
        { say: '1 over root 2 above and below cancels. So T H D can be computed from the amplitudes V n directly.', step: 5 },
        { say: 'For the square wave, every amplitude V n is the fundamental V 1 divided by n.', step: 6,
          moves: { 'q-3': 'The amplitude V 3 becomes V 1 over 3.', 'q-5': 'The amplitude V 5 becomes V 1 over 5.' } },
        { say: 'Square each term: V 1 squared over 9, V 1 squared over 25, and so on.', step: 7 },
        { say: 'Factor V 1 squared out of the sum.', step: 8 },
        { say: 'The square root of V 1 squared is V 1.', step: 9,
          moves: { 'w-2': 'The fundamental V 1 comes out of the root.' } },
        { say: 'V 1 cancels. The T H D of a square wave does not depend on the DC voltage V d c at all: it is the square root of 1 over 9, plus 1 over 25, plus 1 over 49, and so on.', step: 10 },
        { say: 'Exercise 5 part e: T H D with the first 10 harmonics, for V d c equal to 400 volts. Harmonics 2 to 10 count, the even ones are zero, so V 3, V 5, V 7 and V 9 remain.', clear: true, show: 5, step: 0 },
        { say: 'Square each amplitude.', step: 1 },
        { say: 'Add them: 47693.76 volts squared.', step: 2 },
        { say: 'The square root is 218.39 volts.', step: 3 },
        { say: 'Divide by the fundamental V 1, 509.30 volts: 0.4288, so 42.88 percent.', step: 4 },
        { say: 'Check with the short form: the square root of 1 over 9, plus 1 over 25, plus 1 over 49, plus 1 over 81, is 0.4288 too.', step: 5 },
        { say: 'More harmonics, more T H D. Up to the third harmonic it is 33.3 percent, up to the ninth 42.9, up to the fifteenth 45.0. It creeps up, more and more slowly.', clear: true, show: 7 },
        { say: 'Where does it stop? Add the n equal to 1 term to the sum and take it away again: 1 over 1 squared is 1.', clear: true, show: 6, step: 0 },
        { say: 'A classical result says that the sum of 1 over n squared, over all odd n, is pi squared over 8.', step: 1 },
        { say: 'Pi squared over 8 is 1.2337, and minus 1 leaves 0.2337.', step: 3 },
        { say: 'Its square root is 0.483. An ideal square wave has 48.3 percent T H D, six times the 8 percent limit.', step: 4 },
        { say: 'Your turn: a 600 volt inverter, T H D with the first 7 harmonics.', clear: true, show: 8 },
        { say: 'Good: 41.41 percent, and the DC voltage V d c never mattered.' },
        { say: 'Check yourself.', show: 9 },
        { say: 'Right: doubling V d c doubles every amplitude, so the ratio stays.' },
        { say: 'And against the standard.', show: 10 },
        { say: 'Right: 48 percent is far above 8 percent. That is why the next lecture shapes the switching pattern with modulation.' },
        { say: 'To sum up: T H D is the root of the sum of the squared harmonic amplitudes, divided by the fundamental V 1. R M S or peak values give the same ratio. A square wave has about 43 percent with ten harmonics, and 48.3 percent with all of them.', clear: true,
          show: { type: 'board', title: 'THD', tex: S`\mathrm{THD} = \frac{\sqrt{V_3^2 + V_5^2 + \dots}}{V_1} = \sqrt{\frac{1}{9} + \frac{1}{25} + \dots} \le 48.3\,\%` } },
      ],
    },
    // ───────────────────────────── Lesson 6 ─────────────────────────────
    {
      id: 'transform-dft',
      title: 'The Fourier transform and the discrete Fourier transform (DFT)',
      blocks: [
        { type: 'text', html: S`<p>A Fourier series needs a periodic waveform. The <b>Fourier transform</b> takes any signal $f(t)$, periodic or not, from the time domain to the frequency domain $F(j\omega)$; the <b>inverse transform</b> brings it back without losing anything. Digital meters and controllers use the <b>discrete Fourier transform</b> (DFT) of a sampled signal.</p>` },
        TWO_TONE_PLOT,
        { type: 'figure', svg: TF_SVG, caption: 'The same signal in the frequency domain: one bar at 2 Hz and one at 3 Hz.' },
        PHASOR_W,
        { type: 'callout', kind: 'def', title: 'Euler, the transform and its inverse', html: S`<p>$e^{j\omega t} = \cos(\omega t) + j\sin(\omega t)$: a point rotating at angular speed $\omega$; its horizontal shadow is the cosine, its vertical shadow the sine.</p><p>$$F(j\omega) = \int_{-\infty}^{\infty} f(t)\,e^{-j\omega t}\,dt,\qquad f(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} F(j\omega)\,e^{j\omega t}\,d\omega$$</p><p>The transform scans $f(t)$ with a test phasor $e^{-j\omega t}$ and peaks wherever the signal contains that frequency.</p>` },
        MATCH_PLOT,
        { type: 'callout', kind: 'def', title: 'Discrete Fourier transform', html: S`<p>$$X_k = \sum_{n=1}^{N} x_n\,e^{-jk2\pi\frac{n-1}{N}},\qquad x_n = \frac1N\sum_{k=0}^{N-1} X_k\,e^{jk2\pi\frac{n-1}{N}}$$</p><p>$x_n = x(nT_s)$ are $N$ samples taken every sampling period $T_s$. $k$ is the harmonic number: $k = 0$ DC, $k = 1$ fundamental, …, $k = N/2$ the Nyquist frequency; above $N/2$ the harmonics repeat (mirror). DFT period: $T_1 = N\,T_s$.</p>` },
        { type: 'derive', title: 'The utility-voltage measurement: 10 samples at 2 ms', given: S`\T{N-0}{N} = 10,\quad \T{s-0}{T_s} = 2\text{ ms},\quad 230\text{ V},\ 50\text{ Hz}`, colors: DF, steps: [
          { kind: 'sub', label: S`DFT period $T_1 = N\,T_s$`, from: S`T_1 = \T{N-x}{N}\,\T{s-x}{T_s}\qquad N = \T{N-1}{10},\ T_s = \T{s-1}{2\text{ ms}}`, to: S`T_1 = \T{N-1}{10}\cdot\T{s-1}{2\text{ ms}}`, arrows: { 'N-1': 'N = 10', 's-1': 'Ts = 2 ms' },
            why: S`The DFT treats the $N$ samples as one period of a signal that repeats forever.` },
          { kind: 'calc', label: S`$10\cdot 2$ ms`, to: S`T_1 = 20\text{ ms}`, why: 'Exactly one period of the 50 Hz grid: a well-chosen DFT period.' },
          { kind: 'sub', label: S`Fundamental $f_1 = 1/T_1$`, from: S`f_1 = \frac{1}{\T{T-x}{T_1}}\qquad T_1 = \T{T-1}{0.020\text{ s}}`, to: S`f_1 = \frac{1}{\T{T-1}{0.020\text{ s}}}`, arrows: { 'T-1': 'T₁ = 20 ms' }, why: S`Harmonic $k = 1$ completes one cycle in the DFT period.` },
          { kind: 'calc', label: S`$1 \div 0.020$`, to: S`f_1 = 50\text{ Hz}`, why: S`Harmonic $k$ sits at $k\cdot 50$ Hz.` },
          { kind: 'sub', label: S`Nyquist index $N/2$`, from: S`k_{\mathrm{Nyq}} = \frac{\T{N-2}{N}}{2}\qquad N = \T{N-3}{10}`, to: S`k_{\mathrm{Nyq}} = \frac{\T{N-3}{10}}{2}`, arrows: { 'N-3': 'N = 10' }, why: 'The highest harmonic N samples can tell apart.' },
          { kind: 'calc', label: S`$10 \div 2$`, to: S`k_{\mathrm{Nyq}} = 5`, why: 'The 5th harmonic is the Nyquist frequency of this measurement.' },
          { kind: 'calc', label: S`Its frequency: $5\cdot f_1$`, from: S`f_{\mathrm{Nyq}} = k_{\mathrm{Nyq}}\,f_1 = 5\cdot 50\text{ Hz}`, to: S`f_{\mathrm{Nyq}} = 250\text{ Hz}`, why: 'Five times the fundamental.' },
          { kind: 'calc', label: S`Mirror of $k = 1$: $N - k$`, from: S`k_{\mathrm{mirror}} = N - k = 10 - 1`, to: S`k_{\mathrm{mirror}} = 9`, why: S`Above $N/2$ the harmonics repeat in mirror image: $|X_9| = |X_1|$. That is the second peak in the DFT plot.` },
          { kind: 'check', label: S`First sample, $n = 1$`, from: S`v_1 = 230\sqrt2\,\sin(2\pi\cdot 50\cdot 1\cdot 0.002)`, to: S`v_1 = 325.27\cdot\sin(0.2\pi) = 325.27\cdot 0.5878 = 191.19\text{ V}\ \checkmark`,
            why: S`$230\sqrt2 = 325.27$ V is the peak, and the angle is $2\pi\cdot 50\cdot 0.002 = 0.2\pi$. 191.19 V is the first value in the lecture's sample list.` },
        ] },
        { type: 'figure', svg: DFT_SVG, caption: 'Lecture 7 example: the 10 samples of one grid period and the DFT magnitude, with peaks at k = 1 and its mirror k = 9.' },
        { type: 'guided', title: 'Your turn: a 40-sample DFT', problem: S`A meter samples a 50 Hz voltage $N = 40$ times with sampling period $T_s = 0.5$ ms.`, steps: [
          { prompt: S`DFT period $T_1$, in ms.`, ask: { kind: 'numeric', answer: '20', tol: 0.01, label: 'T₁ =' }, hint: S`$T_1 = N\,T_s$.`, reveal: S`$T_1 = 40\cdot 0.5 = 20$ ms.` },
          { prompt: S`Fundamental frequency $f_1$ of the DFT, in Hz.`, ask: { kind: 'numeric', answer: '50', tol: 0.01, label: 'f₁ =' }, hint: S`$f_1 = 1/T_1$.`, reveal: S`$f_1 = 1/0.020 = 50$ Hz.` },
          { prompt: 'Nyquist index.', ask: { kind: 'numeric', answer: '20', tol: 0.001, label: 'k_Nyq =' }, hint: S`$N/2$.`, reveal: S`$k_{\mathrm{Nyq}} = 40/2 = 20$.` },
          { prompt: 'Nyquist frequency, in Hz.', ask: { kind: 'numeric', answer: '1000', tol: 0.01, label: 'f_Nyq =' }, hint: S`$k_{\mathrm{Nyq}}\cdot f_1$.`, reveal: S`$20\cdot 50 = 1000$ Hz.` },
          { prompt: S`Which index $k$ is the mirror of the 3rd harmonic?`, ask: { kind: 'numeric', answer: '37', tol: 0.001, label: 'k =' }, hint: S`$N - k$.`, reveal: S`$40 - 3 = 37$: $|X_{37}| = |X_3|$.` },
        ], finale: S`$T_1 = N\,T_s$, $f_1 = 1/T_1$, Nyquist at $k = N/2$, and harmonic $k$ is mirrored at $N - k$.` },
        { type: 'quiz', question: 'A signal is a 2 Hz sine plus a 3 Hz sine. Where does the magnitude of its Fourier transform peak?', choices: ['At 2 Hz and at 3 Hz', 'At 5 Hz', 'At 2.5 Hz', 'At 1 Hz, their difference'], answer: 0,
          explain: 'The transform peaks wherever a sinusoid in the signal rotates at the speed of the test phasor: at 2 Hz and at 3 Hz.' },
        { type: 'quiz', question: 'You transform a signal to the frequency domain and back again, many times. What is lost?', choices: ['Nothing: the inverse transform rebuilds it exactly', 'The phase', 'The amplitude', 'A little of the signal each time'], answer: 0,
          explain: 'Knowing the amplitude and phase of every frequency is enough to rebuild the signal: the two domains hold the same information.' },
      ],
      lecture: [
        { say: 'On a phone call, your voice is split into sinusoids, sent, and added back together at the other end. The tool is the Fourier transform, and its digital version, the D F T, is what meters and controllers compute.', show: { type: 'board', title: 'A phone call', html: 'voice → DFT → sinusoids → send → IDFT → voice' } },
        { say: 'Here is a signal in the time domain: a 2 hertz sine plus a 3 hertz sine. Drawn against time, its two ingredients are hard to see.', clear: true, show: 1 },
        { say: 'In the frequency domain the same signal is just two bars: one at 2 hertz and one at 3 hertz. The Fourier transform goes from time to frequency; the inverse transform comes back.', show: 2 },
        { say: 'The frequency domain shows which sinusoids are present, how often each repeats per second, and how big each one is.', write: { html: 'which sinusoids · how often (frequency) · how big (amplitude)' } },
        { say: 'To see how the transform works, look at one sinusoid as a rotating arrow. The arrow e to the j omega t turns at the angular speed omega, and its shadow on the real axis traces the cosine.', clear: true, show: 3 },
        { say: 'Euler wrote it as a formula: e to the j omega t is equal to the cosine of omega t, plus j times the sine of omega t. The radius sets the amplitude; the speed sets the frequency.',
          show: { type: 'board', title: 'Euler', tex: S`e^{j\omega t} = \cos(\omega t) + j\sin(\omega t)` } },
        { say: 'The Fourier transform F of j omega multiplies the signal f of t by a test phasor, e to the minus j omega t, and adds up the result over all time.', write: S`F(j\omega) = \int_{-\infty}^{\infty} f(t)\,e^{-j\omega t}\,dt` },
        { say: 'Watch it as a test. The solid curve is our signal, the dashed curve a test sinusoid at 1 hertz, and the shading is their product. At 1 hertz, the shaded area above and below cancels: no match.', clear: true, show: 5 },
        { say: 'Sweep the test frequency up to 2 hertz. Now the product stays mostly above the axis and the area adds up: a match, a peak at 2 hertz.', set: { f: 2 } },
        { say: 'At 2.5 hertz it cancels again.', set: { f: 2.5 } },
        { say: 'At 3 hertz, the second match. Sweep, match, detect: like tuning a radio.', set: { f: 3 } },
        { say: 'The inverse transform rebuilds the signal from all its frequencies: f of t is equal to 1 over 2 pi, times the integral of F of j omega times e to the j omega t. You can go back and forth as often as you like: nothing is lost.', clear: true,
          show: { type: 'board', title: 'Inverse transform', tex: S`f(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} F(j\omega)\,e^{j\omega t}\,d\omega` } },
        { say: 'A computer has no continuous signal, only samples x n, taken every sampling period T s. The discrete Fourier transform turns N samples into N harmonic values X k.', clear: true,
          show: { type: 'board', title: 'DFT', tex: S`X_k = \sum_{n=1}^{N} x_n\,e^{-jk2\pi\frac{n-1}{N}}` } },
        { say: 'The index k is the harmonic number: k equal to 0 is the DC component, 1 the fundamental, 2 the second harmonic, up to the Nyquist index N over 2. Above N over 2, the harmonics repeat as mirror images.', write: { html: 'k = 0: DC · k = 1: fundamental · k = N/2: Nyquist · above N/2: mirror' } },
        { say: 'The DFT assumes the N samples repeat forever, so they span one fundamental period: the DFT period T 1, equal to N times the sampling period T s.', write: S`T_1 = N\,T_s,\qquad f_1 = \frac{1}{T_1}` },
        { say: 'The lecture example: a 230 volt, 50 hertz utility voltage, sampled every 2 milliseconds, 10 samples. The DFT period T 1 is N times the sampling period T s.', clear: true, show: 7, step: 0,
          moves: { 'N-1': 'The number of samples N, 10, comes in.', 's-1': 'And the sampling period T s, 2 milliseconds, joins it.' } },
        { say: '10 times 2 milliseconds is 20 milliseconds: exactly one period of the grid.', step: 1 },
        { say: 'So the fundamental frequency f 1 of the DFT is 1 over the DFT period T 1.', step: 2,
          moves: { 'T-1': 'The DFT period T 1, 0.020 seconds, goes into the denominator.' } },
        { say: '1 over 0.020 seconds is 50 hertz.', step: 3 },
        { say: 'The Nyquist index is N over 2: 10 over 2 is 5.', step: 5,
          moves: { 'N-3': 'The number of samples N, 10, goes on top.' } },
        { say: 'That harmonic sits at 5 times 50 hertz: 250 hertz.', step: 6 },
        { say: 'The mirror of the fundamental, k equal to 1, is at N minus 1, which is 9.', step: 7 },
        { say: 'Check one sample. At n equal to 1, the peak 325.27 volts times the sine of 0.2 pi is 191.19 volts: the first value in the lecture list.', step: 8 },
        { say: 'Here are the 10 samples on the sine, and the DFT magnitude: a peak at k equal to 1, the fundamental, its mirror at k equal to 9, and nothing at DC.', clear: true, show: 8 },
        { say: 'More samples per period mean a higher sampling frequency and a more accurate DFT. A DFT period that matches the signal period avoids errors.', write: { html: 'more samples per period: more accurate · DFT period = signal period' } },
        { say: 'Your turn: a sampler with 40 samples at 0.5 milliseconds.', clear: true, show: 9 },
        { say: 'Good: the DFT period T 1, the fundamental f 1 and the Nyquist index describe any DFT.' },
        { say: 'A quick check on the transform.', show: 10 },
        { say: 'Right: one peak for each sinusoid in the signal.' },
        { say: 'And one on going back and forth.', show: 11 },
        { say: 'Right: the two domains hold the same information.' },
        { say: 'To sum up: the Fourier series is for periodic waves; the transform handles any signal, and the inverse brings it back. The D F T works on N samples. Its period T 1 is N times the sampling period T s, harmonic k sits at k times f 1, and above N over 2 the harmonics repeat.', clear: true,
          show: { type: 'board', title: 'DFT', tex: S`T_1 = N\,T_s,\qquad f_1 = \frac{1}{T_1},\qquad k_{\mathrm{Nyq}} = \frac{N}{2},\qquad |X_{N-k}| = |X_k|` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-harmonics',
      title: 'Problem 1 — Harmonics, amplitude and phase',
      difficulty: 'core',
      examples: ['harmonics', 'series-form'],
      statement: S`<p>A converter output voltage repeats every $T = 2.5$ ms. Its Fourier series contains, among others, a 3rd harmonic with cosine coefficient $a_3 = 8$ V and sine coefficient $b_3 = 6$ V.</p>`,
      parts: [
        { label: '(a)', prompt: S`Fundamental frequency $f_1$, in Hz.`, kind: 'numeric', answer: '400', tol: 0.01,
          hints: [S`Frequency and period are reciprocals.`, S`$f_1 = 1/T$ with $T$ in seconds.`, S`$f_1 = 1/0.0025$.`],
          walkthrough: [{ do: S`$T = 2.5\text{ ms} = 0.0025$ s`, why: 'Seconds, so the result is in hertz.' }, { do: S`$f_1 = \dfrac{1}{0.0025}$`, why: 'The fundamental repeats once per period.' }, { do: S`$f_1 = 400$ Hz`, why: 'Divide.' }] },
        { label: '(b)', prompt: 'Frequency of the 5th harmonic, in Hz.', kind: 'numeric', answer: '2000', tol: 0.01,
          hints: [S`Harmonics sit at whole multiples of $f_1$.`, S`$f_5 = 5\,f_1$.`],
          walkthrough: [{ do: S`$f_5 = 5\,f_1$`, why: S`The $n$-th harmonic is at $n\,f_1$.` }, { do: S`$f_5 = 5\cdot 400$`, why: 'From (a).' }, { do: S`$f_5 = 2000$ Hz`, why: 'Multiply.' }] },
        { label: '(c)', prompt: 'Period of the 5th harmonic, in ms.', kind: 'numeric', answer: '0.5', tol: 0.01,
          hints: [S`Period is one over frequency.`, S`$T_5 = 1/2000$ s, then convert to ms.`],
          walkthrough: [{ do: S`$T_5 = \dfrac{1}{f_5} = \dfrac{1}{2000}$ s`, why: 'Reciprocal.' }, { do: S`$T_5 = 0.0005$ s $= 0.5$ ms`, why: '× 1000 for milliseconds.' }, { do: S`$5\cdot 0.5$ ms $= 2.5$ ms $= T$ ✓`, why: 'Five harmonic periods fill one fundamental period.' }] },
        { label: '(d)', prompt: S`Period of $\sin(6x)$ along $x$, in rad.`, kind: 'numeric', answer: 'pi/3', tol: 0.01,
          hints: [S`$\sin(nx)$ repeats every $2\pi/n$.`, S`$2\pi/6$.`],
          walkthrough: [{ do: S`Period $= \dfrac{2\pi}{n}$`, why: S`$\sin(nx)$ completes $n$ waves in $2\pi$.` }, { do: S`$= \dfrac{2\pi}{6} = \dfrac{\pi}{3}$`, why: S`$n = 6$.` }, { do: S`$= 1.047$ rad`, why: S`$\pi/3 = 1.047$.` }] },
        { label: '(e)', prompt: S`Amplitude $C_3$ of the 3rd harmonic, in V.`, kind: 'numeric', answer: '10', tol: 0.01,
          hints: [S`Amplitude-phase form: $C_n = \sqrt{a_n^2 + b_n^2}$.`, S`$\sqrt{8^2 + 6^2}$.`, S`$\sqrt{64 + 36} = \sqrt{100}$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We combine the cosine and sine coefficients into one amplitude.</p>` },
            { type: 'derive', colors: CP, steps: [
              { kind: 'sub', label: S`$C_n = \sqrt{a_n^2 + b_n^2}$`, from: S`C_3 = \sqrt{\T{a-x}{a_3}^2 + \T{b-x}{b_3}^2}\qquad a_3 = \T{a-1}{8},\ b_3 = \T{b-1}{6}`, to: S`C_3 = \sqrt{\T{a-1}{8}^2 + \T{b-1}{6}^2}`, arrows: { 'a-1': '', 'b-1': '' }, why: 'Substitute the coefficients.' },
              { kind: 'calc', label: 'Square each', to: S`C_3 = \sqrt{64 + 36}`, why: S`$8^2 = 64$, $6^2 = 36$.` },
              { kind: 'calc', label: 'Add', to: S`C_3 = \sqrt{100}`, why: S`$64 + 36 = 100$.` },
              { kind: 'result', label: 'Square root', to: S`C_3 = 10\text{ V}`, why: S`$10^2 = 100$.` },
            ] },
          ] },
        { label: '(f)', prompt: S`Phase $\varphi_3$ of the 3rd harmonic, in degrees.`, kind: 'numeric', answer: 'atan(8/6)*180/pi', tol: 0.01,
          hints: [S`$\varphi_n = \tan^{-1}(a_n/b_n)$.`, S`$\tan^{-1}(8/6)$.`],
          walkthrough: [{ do: S`$\varphi_3 = \tan^{-1}\dfrac{a_3}{b_3} = \tan^{-1}\dfrac{8}{6}$`, why: 'Cosine coefficient on top.' }, { do: S`$= \tan^{-1}1.333$`, why: S`$8/6 = 1.333$.` }, { do: S`$= 53.13^\circ$`, why: S`Check: $10\sin 53.13^\circ = 8 = a_3$, $10\cos 53.13^\circ = 6 = b_3$.` }] },
        { label: '(g)', prompt: S`A waveform satisfies $x(t) = -x(-t)$ and $x(t) = -x(t + T/2)$. Its Fourier series contains…`, kind: 'choice',
          choices: [S`only sine terms $b_n$, and only for odd $n$`, S`only cosine terms $a_n$, and the average $a_0$`, 'all harmonics, odd and even', S`only the average $a_0$`], answer: 0,
          hints: ['The first condition is odd symmetry, the second half-wave symmetry.', 'Odd: sine terms only. Half-wave: odd harmonics only.'],
          walkthrough: [{ do: S`$x(t) = -x(-t)$: odd symmetry $\Rightarrow a_0 = a_n = 0$`, why: 'Only sines survive.' }, { do: S`$x(t) = -x(t + T/2)$: half-wave symmetry $\Rightarrow$ odd $n$ only`, why: 'Even harmonics cancel.' }, { do: S`Sine terms $b_n$ for odd $n$`, why: 'Like the inverter square wave.' }] },
      ],
    },
    {
      id: 'a2-coefficients',
      title: 'Problem 2 — Fourier coefficients of a square wave',
      difficulty: 'core',
      examples: ['square-wave'],
      statement: S`<p>A square wave switches between $+15$ V and $-15$ V (height $A = 15$ V): $x(\theta) = A$ for $0 < \theta < \pi$ and $x(\theta) = -A$ for $\pi < \theta < 2\pi$, with $\theta = \omega t$. Use $b_n = \dfrac{2A\,(1 - \cos(n\pi))}{n\pi}$ as derived in the lesson.</p>`,
      parts: [
        { label: '(a)', prompt: S`Fundamental coefficient $b_1$, in V.`, kind: 'numeric', answer: '60/pi', tol: 0.01,
          hints: [S`$n = 1$: $\cos\pi = -1$.`, S`$b_1 = \dfrac{2\cdot 15\,(1 - (-1))}{\pi}$.`, S`$= \dfrac{60}{\pi}$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We put $A = 15$ V and $n = 1$ into the general formula.</p>` },
            { type: 'derive', colors: SQN, steps: [
              { kind: 'sub', label: S`$A = 15$, $n = 1$`, from: S`b_n = \frac{2\,\T{A-x}{A}\,(1 - \cos(\T{n-x}{n}\pi))}{\T{n-y}{n}\,\pi}\qquad A = \T{A-1}{15},\ n = \T{n-1}{1}`, to: S`b_1 = \frac{2\cdot\T{A-1}{15}\,(1 - \cos\pi)}{\T{n-1}{1}\cdot\pi}`, arrows: { 'A-1': '', 'n-1': '' }, why: 'Substitute.' },
              { kind: 'calc', label: S`$\cos\pi = -1$`, to: S`b_1 = \frac{2\cdot 15\,(1 - (-1))}{\pi}`, why: 'Half a turn.' },
              { kind: 'calc', label: S`$1 - (-1) = 2$`, to: S`b_1 = \frac{2\cdot 15\cdot 2}{\pi} = \frac{60}{\pi}`, why: S`$2\cdot 15\cdot 2 = 60$.` },
              { kind: 'result', label: S`$60 \div \pi$`, to: S`b_1 = 19.10\text{ V}`, why: S`$4A/\pi = 1.273\cdot 15$.` },
            ] },
          ] },
        { label: '(b)', prompt: S`Coefficient $b_2$, in V.`, kind: 'numeric', answer: '0', tol: 0.001,
          hints: [S`$\cos(2\pi) = ?$`, S`$1 - \cos(2\pi) = 1 - 1$.`],
          walkthrough: [{ do: S`$b_2 = \dfrac{2\cdot 15\,(1 - \cos 2\pi)}{2\pi}$`, why: S`$n = 2$.` }, { do: S`$\cos 2\pi = 1 \Rightarrow 1 - 1 = 0$`, why: 'A whole turn.' }, { do: S`$b_2 = 0$`, why: 'No even harmonics.' }] },
        { label: '(c)', prompt: S`Coefficient $b_5$, in V.`, kind: 'numeric', answer: '60/(5*pi)', tol: 0.01,
          hints: [S`For odd $n$ the formula simplifies to $4A/(n\pi)$.`, S`$\dfrac{4\cdot 15}{5\pi}$.`],
          walkthrough: [{ do: S`$\cos 5\pi = (-1)^5 = -1$`, why: '5 is odd.' }, { do: S`$b_5 = \dfrac{2\cdot 15\cdot 2}{5\pi} = \dfrac{60}{5\pi}$`, why: S`$1 - (-1) = 2$.` }, { do: S`$b_5 = 3.820$ V`, why: S`$60/15.708 = 3.820$.` }] },
        { label: '(d)', prompt: S`Ratio $b_1/b_7$.`, kind: 'numeric', answer: '7', tol: 0.001,
          hints: [S`Write both as $4A/(n\pi)$.`, S`Everything cancels except the $n$ in the denominators.`],
          walkthrough: [{ do: S`$\dfrac{b_1}{b_7} = \dfrac{4A/\pi}{4A/(7\pi)}$`, why: 'Both odd.' }, { do: S`$= \dfrac{4A}{\pi}\cdot\dfrac{7\pi}{4A}$`, why: 'Dividing by a fraction is multiplying by its reciprocal.' }, { do: S`$= 7$`, why: S`$4A$ and $\pi$ cancel: amplitudes fall as $1/n$.` }] },
        { label: '(e)', prompt: S`$b_n$ for odd $n$, as an expression in $n$ (in V).`, kind: 'expression', variable: 'n', answer: '60./(n*pi)',
          hints: [S`Odd $n$: $1 - \cos(n\pi) = 2$.`, S`$b_n = \dfrac{4A}{n\pi}$ with $A = 15$.`],
          walkthrough: [{ do: S`$1 - \cos(n\pi) = 1 - (-1) = 2$ for odd $n$`, why: S`$\cos(n\pi) = (-1)^n$.` }, { do: S`$b_n = \dfrac{2A\cdot 2}{n\pi} = \dfrac{4A}{n\pi}$`, why: 'Collect the factors.' }, { do: S`$b_n = \dfrac{60}{n\pi}$`, why: S`$4\cdot 15 = 60$.` }] },
        { label: '(f)', prompt: S`Why are $a_0$ and all $a_n$ zero for this wave?`, kind: 'choice',
          choices: ['It is odd symmetric: equal positive and negative areas, and no cosine content', 'Because A is positive', 'Because the period is 2π', 'They are not zero'], answer: 0,
          hints: ['Look at the symmetry table.', 'Odd symmetry keeps only the sine terms.'],
          walkthrough: [{ do: S`$x(-\theta) = -x(\theta)$`, why: 'Odd symmetry.' }, { do: S`Average $a_0 = 0$`, why: 'The two halves have equal and opposite areas.' }, { do: S`$a_n = 0$`, why: 'An odd wave contains no (even) cosines.' }] },
      ],
    },
    {
      id: 'a3-spectrum',
      title: 'Problem 3 — Inverter output voltage and its spectrum (Exercise 5 (c)–(d) style)',
      difficulty: 'core',
      examples: ['inverter-spectrum'],
      statement: S`<p>A single-phase full-bridge inverter converts $V_{dc} = 300$ V into a square-wave load voltage at $f_0 = 60$ Hz across a load resistor $R = 12\ \Omega$. S1 and S4 conduct in the first half period, S2 and S3 in the second. The load voltage is $v(t) = \dfrac{4V_{dc}}{\pi}\displaystyle\sum_{n=1,3,5}^{\infty}\frac1n\sin(n\omega_0 t)$.</p>`,
      parts: [
        { label: '(a)', prompt: S`Amplitude of the fundamental $V_1$, in V.`, kind: 'numeric', answer: '4*300/pi', tol: 0.01,
          hints: [S`The fundamental is the $n = 1$ term.`, S`$V_1 = 4V_{dc}/\pi$.`, S`$V_1 = 1200/\pi$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We take the $n = 1$ term of the series.</p>` },
            { type: 'derive', colors: INV, steps: [
              { kind: 'sub', label: S`$V_n = \frac{4V_{dc}}{n\pi}$, $n = 1$`, from: S`V_n = \frac{4\,\T{V-x}{V_{dc}}}{\T{n-x}{n}\,\pi}\qquad V_{dc} = \T{V-1}{300},\ n = \T{n-1}{1}`, to: S`V_1 = \frac{4\cdot\T{V-1}{300}}{\T{n-1}{1}\cdot\pi}`, arrows: { 'V-1': '', 'n-1': '' }, why: 'Substitute.' },
              { kind: 'calc', label: S`$4\cdot 300$`, to: S`V_1 = \frac{1200}{\pi}`, why: S`$4\cdot 300 = 1200$.` },
              { kind: 'result', label: S`$1200 \div \pi$`, to: S`V_1 = 381.97\text{ V}`, why: S`$1200/3.1416 = 381.97$.` },
            ] },
          ] },
        { label: '(b)', prompt: S`Amplitude $V_3$, in V.`, kind: 'numeric', answer: '4*300/(3*pi)', tol: 0.01,
          hints: [S`$V_n = V_1/n$.`, S`$381.97/3$.`],
          walkthrough: [{ do: S`$V_3 = \dfrac{4V_{dc}}{3\pi} = \dfrac{V_1}{3}$`, why: 'Pull out 1/3.' }, { do: S`$V_3 = \dfrac{381.97}{3}$`, why: 'From (a).' }, { do: S`$V_3 = 127.32$ V`, why: 'Divide.' }] },
        { label: '(c)', prompt: S`Amplitude $V_9$, in V.`, kind: 'numeric', answer: '4*300/(9*pi)', tol: 0.01,
          hints: [S`$V_9 = V_1/9$.`, S`$381.97/9$.`],
          walkthrough: [{ do: S`$V_9 = \dfrac{V_1}{9}$`, why: 'Odd harmonic.' }, { do: S`$= \dfrac{381.97}{9}$`, why: 'From (a).' }, { do: S`$= 42.44$ V`, why: 'Divide.' }] },
        { label: '(d)', prompt: S`Amplitude $V_6$, in V.`, kind: 'numeric', answer: '0', tol: 0.001,
          hints: ['Is 6 odd or even?', 'A square wave has no even harmonics.'],
          walkthrough: [{ do: S`$n = 6$ is even`, why: 'Check the parity.' }, { do: S`$b_6 = \dfrac{2V_{dc}(1 - \cos 6\pi)}{6\pi} = 0$`, why: S`$\cos 6\pi = 1$.` }, { do: S`$V_6 = 0$`, why: 'No bar at 360 Hz.' }] },
        { label: '(e)', prompt: 'Frequency of the 7th harmonic, in Hz.', kind: 'numeric', answer: '420', tol: 0.01,
          hints: [S`$f_n = n\,f_0$.`, S`$7\cdot 60$.`],
          walkthrough: [{ do: S`$f_7 = 7\,f_0$`, why: 'Whole multiple of the fundamental.' }, { do: S`$= 7\cdot 60$`, why: S`$f_0 = 60$ Hz.` }, { do: S`$= 420$ Hz`, why: 'Multiply.' }] },
        { label: '(f)', prompt: S`RMS value of the fundamental $V_{1,\mathrm{rms}}$, in V.`, kind: 'numeric', answer: '2*sqrt(2)*300/pi', tol: 0.01,
          hints: [S`RMS of a sine = amplitude $/\sqrt2$.`, S`$381.97/\sqrt2$, or $0.9003\cdot 300$.`],
          walkthrough: [{ do: S`$V_{1,\mathrm{rms}} = \dfrac{V_1}{\sqrt2}$`, why: 'Sinusoid.' }, { do: S`$= \dfrac{381.97}{1.4142}$`, why: 'From (a).' }, { do: S`$= 270.09$ V $= 0.9003\cdot 300$ ✓`, why: S`$V_{1,\mathrm{rms}} = \frac{2\sqrt2}{\pi}V_{dc}$.` }] },
        { label: '(g)', prompt: S`Amplitude of the fundamental load current $I_1$, in A.`, kind: 'numeric', answer: '4*300/pi/12', tol: 0.01,
          hints: [S`Resistive load: each current harmonic is $I_n = V_n/R$.`, S`$381.97/12$.`],
          walkthrough: [{ do: S`$I_1 = \dfrac{V_1}{R}$`, why: "Ohm's law for each harmonic of a resistor." }, { do: S`$= \dfrac{381.97}{12}$`, why: 'From (a).' }, { do: S`$= 31.83$ A`, why: 'Divide.' }] },
        { label: '(h)', prompt: 'Which describes the amplitude spectrum of the load voltage up to the 10th harmonic?', kind: 'choice',
          choices: ['Bars at 60, 180, 300, 420, 540 Hz with heights 381.97, 127.32, 76.39, 54.57, 42.44 V', 'Bars at every multiple of 60 Hz up to 600 Hz, all 381.97 V', 'Bars at 120, 240, 360, 480, 600 Hz', 'One bar at 60 Hz only'], answer: 0,
          hints: ['Only odd harmonics, at n·60 Hz.', 'Heights V₁/n.'],
          walkthrough: [{ do: S`$n = 1, 3, 5, 7, 9 \Rightarrow 60, 180, 300, 420, 540$ Hz`, why: 'Odd harmonics only.' }, { do: S`$V_n = 381.97/n$: 381.97, 127.32, 76.39, 54.57, 42.44 V`, why: 'Falling as 1/n.' }, { do: 'Even bars (120, 240, … Hz) are zero', why: 'Half-wave symmetry.' }] },
      ],
    },
    {
      id: 'a4-thd',
      title: 'Problem 4 — THD of the square-wave inverter (Exercise 5 (e) style)',
      difficulty: 'core',
      examples: ['thd', 'inverter-spectrum'],
      statement: S`<p>The inverter of Problem 3 ($V_{dc} = 300$ V, square-wave output). Use $\mathrm{THD} = \sqrt{V_3^2 + V_5^2 + \dots}\,/\,V_1$ with amplitudes $V_n = 4V_{dc}/(n\pi)$ for odd $n$.</p>`,
      parts: [
        { label: '(a)', prompt: 'THD of the load voltage using the first 15 harmonics, in %.', kind: 'numeric', answer: '100*sqrt(1/9+1/25+1/49+1/81+1/121+1/169+1/225)', tol: 0.01,
          hints: [S`Only odd harmonics count: $n = 3, 5, \dots, 15$.`, S`With $V_n = V_1/n$, $V_1$ cancels: $\mathrm{THD} = \sqrt{\sum 1/n^2}$.`, S`$\sqrt{\frac19 + \frac1{25} + \frac1{49} + \frac1{81} + \frac1{121} + \frac1{169} + \frac1{225}}$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We use the square-wave short form: $V_1$ cancels, so only $1/n^2$ for the odd harmonics 3 to 15 remains.</p>` },
            { type: 'derive', steps: [
              { kind: 'start', label: 'Short form, odd n from 3 to 15', from: S`\mathrm{THD} = \sqrt{\frac{1}{3^2} + \frac{1}{5^2} + \frac{1}{7^2} + \frac{1}{9^2} + \frac{1}{11^2} + \frac{1}{13^2} + \frac{1}{15^2}}`, to: S`\mathrm{THD} = \sqrt{\frac{1}{9} + \frac{1}{25} + \frac{1}{49} + \frac{1}{81} + \frac{1}{121} + \frac{1}{169} + \frac{1}{225}}`, why: 'Square the denominators.' },
              { kind: 'calc', label: 'Each fraction', to: S`\mathrm{THD} = \sqrt{0.11111 + 0.04 + 0.02041 + 0.01235 + 0.00826 + 0.00592 + 0.00444}`, why: 'Five decimals are enough.' },
              { kind: 'calc', label: 'Add', to: S`\mathrm{THD} = \sqrt{0.20249}`, why: 'Sum of the seven terms.' },
              { kind: 'result', label: 'Square root', to: S`\mathrm{THD} = 0.4500 = 45.00\,\%`, why: S`Independent of $V_{dc}$; with volts: $\sqrt{127.32^2 + \dots + 25.46^2}/381.97$ gives the same.` },
            ] },
          ] },
        { label: '(b)', prompt: 'THD using only the first 5 harmonics, in %.', kind: 'numeric', answer: '100*sqrt(1/9+1/25)', tol: 0.01,
          hints: [S`Harmonics 2 to 5: only $n = 3$ and $n = 5$ are non-zero.`, S`$\sqrt{\frac19 + \frac1{25}}$.`],
          walkthrough: [{ do: S`$\mathrm{THD} = \sqrt{\tfrac{1}{9} + \tfrac{1}{25}}$`, why: 'Odd harmonics 3 and 5.' }, { do: S`$= \sqrt{0.15111}$`, why: S`$0.11111 + 0.04$.` }, { do: S`$= 0.3887 = 38.87\,\%$`, why: 'Fewer harmonics counted, lower THD.' }] },
        { label: '(c)', prompt: 'THD of the ideal square wave (all harmonics), in %.', kind: 'numeric', answer: '100*sqrt(pi^2/8-1)', tol: 0.01,
          hints: [S`$\sum_{n\ \text{odd}} 1/n^2 = \pi^2/8$, including $n = 1$.`, S`$\sqrt{\pi^2/8 - 1}$.`],
          walkthrough: [{ do: S`$\mathrm{THD}_\infty = \sqrt{\sum_{n = 1, 3, \dots}\tfrac{1}{n^2} - 1}$`, why: 'Add and remove the n = 1 term.' }, { do: S`$= \sqrt{\tfrac{\pi^2}{8} - 1} = \sqrt{0.2337}$`, why: S`$\pi^2/8 = 1.2337$.` }, { do: S`$= 0.4834 = 48.34\,\%$`, why: 'The limit approached in (a) and (b).' }] },
        { label: '(d)', prompt: S`If the battery voltage were raised from 300 V to 450 V, the THD with the first 15 harmonics would…`, kind: 'choice',
          choices: ['stay at 45.00 %', 'rise by a factor 1.5', 'fall by a factor 1.5', 'rise to 48.34 %'], answer: 0,
          hints: [S`Every amplitude is proportional to $V_{dc}$.`, S`THD is a ratio of amplitudes.`],
          walkthrough: [{ do: S`$V_n \propto V_{dc}$ for every $n$`, why: S`$V_n = 4V_{dc}/(n\pi)$.` }, { do: S`$V_{dc}$ cancels in $\sqrt{\sum V_n^2}/V_1$`, why: 'Numerator and denominator scale equally.' }, { do: 'THD stays 45.00 %', why: 'Only the waveform shape matters.' }] },
        { label: '(e)', kind: 'writeup', prompt: S`Write a short Live Script: compute the THD for the first 15 harmonics with the amplitudes in volts (MATLAB vector of odd $n$), and explain in two or three sentences why the result does not depend on $V_{dc}$, why it approaches 48.3 % from below, and why the inverter cannot be connected to a 400 V grid bus (IEEE 519: 8 %) without filtering or modulation.` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 4: THD of the square-wave inverter' },
        { type: 'text', content: 'First we compute the odd-harmonic amplitudes $V_n = 4V_{dc}/(n\\pi)$ for $n = 1, 3, \\dots, 15$ and the THD from them.' },
        { type: 'code', content: "Vdc = 300;\nn = 1:2:15;\nV = 4*Vdc./(n*pi);\nTHD = sqrt(sum(V(2:end).^2))/V(1)\nTHD_inf = sqrt(pi^2/8 - 1)" },
        { type: 'equation', content: S`\mathrm{THD} = \frac{\sqrt{V_3^2 + V_5^2 + \dots + V_{15}^2}}{V_1} = \sqrt{\frac19 + \frac1{25} + \dots + \frac1{225}} = 0.4500 = 45.00\,\%` },
        { type: 'text', content: 'Every amplitude is proportional to $V_{dc}$, so $V_{dc}$ cancels in the ratio: the THD depends only on the waveform shape. Each extra odd harmonic adds a positive term $1/n^2$, so the THD grows with the number of harmonics counted, but ever more slowly, towards $\\sqrt{\\pi^2/8 - 1} = 48.3\\,\\%$.' },
        { type: 'text', content: 'IEEE 519 allows 8 % voltage THD on buses up to 1 kV. A square wave has 45–48 %, about six times too much, so the inverter needs an output filter or a switching pattern with fewer low-order harmonics (pulse-width modulation, Lecture 8).' },
      ],
    },
    {
      id: 'a5-dft',
      title: 'Problem 5 — Sampling a grid voltage for a DFT',
      difficulty: 'core',
      examples: ['transform-dft'],
      statement: S`<p>A power-quality meter samples a 230 V (RMS), 50 Hz utility voltage $N = 80$ times with sampling period $T_s = 0.25$ ms, starting at $t = 0$ at a positive-going zero crossing, $v(t) = 230\sqrt2\,\sin(2\pi\cdot 50\,t)$. Sample $n$ is taken at $t = nT_s$.</p>`,
      parts: [
        { label: '(a)', prompt: S`DFT period $T_1$, in ms.`, kind: 'numeric', answer: '20', tol: 0.01,
          hints: [S`The DFT period is the time spanned by the samples.`, S`$T_1 = N\,T_s$.`],
          walkthrough: [{ do: S`$T_1 = N\,T_s$`, why: 'N samples, one every Ts.' }, { do: S`$= 80\cdot 0.25$ ms`, why: 'Substitute.' }, { do: S`$= 20$ ms`, why: 'Exactly one grid period.' }] },
        { label: '(b)', prompt: S`Frequency of DFT harmonic $k = 1$, in Hz.`, kind: 'numeric', answer: '50', tol: 0.01,
          hints: [S`$f_1 = 1/T_1$.`, S`$1/0.020$ s.`],
          walkthrough: [{ do: S`$f_1 = \dfrac{1}{T_1}$`, why: 'One cycle per DFT period.' }, { do: S`$= \dfrac{1}{0.020}$`, why: 'Seconds.' }, { do: S`$= 50$ Hz`, why: 'The grid frequency, as intended.' }] },
        { label: '(c)', prompt: 'Nyquist index.', kind: 'numeric', answer: '40', tol: 0.001,
          hints: [S`$k_{\mathrm{Nyq}} = N/2$.`, S`$80/2$.`],
          walkthrough: [{ do: S`$k_{\mathrm{Nyq}} = \dfrac{N}{2}$`, why: 'Highest harmonic the samples resolve.' }, { do: S`$= \dfrac{80}{2}$`, why: 'Substitute.' }, { do: S`$= 40$`, why: 'Divide.' }] },
        { label: '(d)', prompt: 'Nyquist frequency, in Hz.', kind: 'numeric', answer: '2000', tol: 0.01,
          hints: [S`Harmonic $k$ sits at $k\,f_1$.`, S`$40\cdot 50$.`],
          walkthrough: [{ do: S`$f_{\mathrm{Nyq}} = k_{\mathrm{Nyq}}\,f_1$`, why: 'Harmonic k at k·f₁.' }, { do: S`$= 40\cdot 50$`, why: 'From (b), (c).' }, { do: S`$= 2000$ Hz`, why: S`Also $1/(2T_s) = 1/0.0005$.` }] },
        { label: '(e)', prompt: S`At which index $k$ does the 5th harmonic appear again as a mirror image?`, kind: 'numeric', answer: '75', tol: 0.001,
          hints: [S`Above $N/2$ the harmonics repeat: $|X_{N-k}| = |X_k|$.`, S`$80 - 5$.`],
          walkthrough: [{ do: S`$k_{\mathrm{mirror}} = N - k$`, why: 'Mirror about N/2.' }, { do: S`$= 80 - 5$`, why: 'Substitute.' }, { do: S`$= 75$`, why: 'Subtract.' }] },
        { label: '(f)', prompt: S`Value of sample $n = 5$, in V.`, kind: 'numeric', answer: '230*sqrt(2)*sin(2*pi*50*5*0.25e-3)', tol: 0.01,
          hints: [S`$t = 5\cdot 0.25$ ms $= 1.25$ ms.`, S`$v = 325.27\,\sin(2\pi\cdot 50\cdot 0.00125)$.`, S`The angle is $0.125\pi$ rad $= 22.5^\circ$.`],
          walkthrough: [{ do: S`$t_5 = 5\,T_s = 1.25$ ms`, why: S`Sample $n$ at $nT_s$.` }, { do: S`$v_5 = 230\sqrt2\,\sin(2\pi\cdot 50\cdot 0.00125) = 325.27\,\sin(0.125\pi)$`, why: S`$230\sqrt2 = 325.27$ V peak.` }, { do: S`$v_5 = 325.27\cdot 0.3827 = 124.48$ V`, why: S`$\sin 22.5^\circ = 0.3827$.` }] },
        { label: '(g)', prompt: 'For this pure sinusoid, where are the non-zero DFT magnitudes?', kind: 'choice',
          choices: [S`At $k = 1$ and its mirror $k = 79$`, S`At $k = 0$ only`, S`At $k = 1$ only`, S`At every $k$`], answer: 0,
          hints: ['A pure 50 Hz sine has only a fundamental, and no DC.', 'Above N/2 every harmonic appears again at N − k.'],
          walkthrough: [{ do: 'No DC: k = 0 is zero', why: 'The sine averages to zero over the DFT period.' }, { do: 'Fundamental: k = 1', why: 'The DFT period is one grid period.' }, { do: 'Mirror: k = 80 − 1 = 79', why: 'Like k = 9 for N = 10 in the lecture example.' }] },
      ],
    },
  ],
};
