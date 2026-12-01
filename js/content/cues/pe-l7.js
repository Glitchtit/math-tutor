// Pre-scripted lecture highlights for pe-l7 (format: js/content/cues.js).
// Generated from beat-indexed cues by the scratchpad script pe-l7/pe-l7-cues-gen.mjs.
export default {
  'pe-l7/harmonics': {
    'In 1807 Joseph Fourier asked how heat flows through a metal rod. His answer, in 1822, was much bigger: any periodic wave, however strange, is a sum of simple sine and cosine waves. Today we call it the Fourier series.':
      [['any periodic wave', '@write:2'], ['sine and cosine waves', '@done:2']],
    'Sinusoids are all around us: the grid at 50 hertz, sound up to 20 kilohertz, radio around a million hertz, and light near 10 to the 14 hertz.':
      [['the grid at 50 hertz', '@write'], ['10 to the 14 hertz', '@done']],
    'In numbers: 2 pi over 3 is 2.094 radians.':
      [['2 pi over 3', '@write'], ['2.094 radians', '@done']],
    'The rule: the frequency f is equal to 1 over the period T. And the angular frequency omega is equal to 2 pi times the frequency f, which is 2 pi over the period T.':
      [['the frequency f', 'f'], ['the period T', 'T'], ['the angular frequency omega', 'ω'], ['The rule', '@write:2'], ['over the period T', '@done:2']],
    'Power electronic converters produce waves like these: periodic, repeating every period T. A DC-DC converter output ripples around its average. An inverter output jumps between plus and minus.':
      [['converters produce', '@draw'], ['A DC-DC converter', 'fig:DC-DC'], ['An inverter output', 'fig:DC-AC']],
    'Those sines have names. The one with the period of the wave itself is the fundamental, at the fundamental frequency f 1. A sine at a whole multiple, n times the fundamental frequency f 1, is the n-th harmonic, at the frequency f n.':
      [['the fundamental frequency f 1', 'f1'], ['the frequency f n', 'fn'], ['Those sines', '@write:2'], ['the n-th harmonic', '@done:2']],
    'For a 50 hertz wave, the harmonics sit at 100, 150 and 200 hertz, and so on.':
      [['For a 50 hertz wave', '@write'], ['and so on', '@done']],
    'A worked example. An inverter output repeats every period T of 20 milliseconds. First the fundamental frequency f 1, equal to 1 over the period T.':
      [['period T of 20 milliseconds', 'T'], ['the fundamental frequency f 1', 'f1']],
    'The seventh harmonic is at 7 times the fundamental frequency f 1.':
      [['the fundamental frequency f 1', 'f1']],
    'The period T 7 of that harmonic is 1 over its frequency f 7.':
      [['The period T 7', 'T7'], ['its frequency f 7', 'f7']],
    'Check: 7 of those short periods T 7 make exactly one period T of the fundamental, 20 milliseconds.':
      [['short periods T 7', 'T7'], ['one period T', 'T']],
    'To sum up: any periodic wave is a sum of sinusoids. The fundamental has the frequency f 1 of the wave, equal to 1 over the period T, and the n-th harmonic sits at n times f 1.':
      [['the frequency f 1', 'f1'], ['the period T', 'T'], ['n times f 1', 'fn'], ['To sum up', '@write:2'], ['n times f 1', '@done:2']],
  },
  'pe-l7/series-form': {
    'Last lesson a square wave appeared as a sum of sines. Now the recipe: how much of each sine does a wave contain? Here are a square wave and a sawtooth, both repeating every period T.':
      [['Here are', '@draw'], ['a square wave', 'fig:square'], ['a sawtooth', 'fig:sawtooth']],
    'Fourier wrote any such wave x of t as a constant a 0, plus a sum of cosines with coefficients a n, plus sines with coefficients b n.':
      [['any such wave x of t', 'x'], ['a constant a 0', 'a0'], ['coefficients a n', 'an'], ['coefficients b n', 'bn'], ['Fourier wrote', '@write:2'], ['coefficients b n', '@done:2']],
    'The constant a 0 is the average, the DC component: 1 over the period T, times the integral of x over one period.':
      [['The constant a 0', 'a0'], ['the period T', 'T'], ['1 over the period', '@write'], ['over one period', '@done']],
    'The cosine coefficient a n is 2 over the period T, times the integral of x times the cosine of n omega t.':
      [['The cosine coefficient a n', 'an'], ['2 over the period T', '@write'], ['n omega t', '@done']],
    'The sine coefficient b n is the same with the sine: 2 over the period T, times the integral of x times the sine of n omega t.':
      [['The sine coefficient b n', 'bn'], ['2 over the period T', '@write'], ['n omega t', '@done']],
    'And omega is the fundamental angular frequency, 2 pi times the frequency f, or 2 pi over the period T. These integrals measure how much of each harmonic the wave contains.':
      [['And omega', 'ω'], ['2 pi times the frequency f', 'f'], ['2 pi times', '@write'], ['over the period T', '@done']],
    'Power electronics prefers a second form. A cosine and a sine at the same frequency add up to one sine, with an amplitude C n and a phase shift phi n.':
      [['an amplitude C n', 'Cn'], ['a phase shift phi n', 'φn'], ['add up to one sine', '@write:2'], ['phase shift phi n', '@done:2']],
    'The amplitude C n is the square root of a n squared plus b n squared. The phase phi n is the inverse tangent of a n over b n.':
      [['The amplitude C n', 'Cn'], ['a n squared', 'an'], ['b n squared', 'bn'], ['The phase phi n', 'φn'], ['The amplitude', '@write'], ['over b n', '@done']],
    'Written out, the DC component a 0 comes first, then the fundamental with amplitude C 1, then the harmonics with C 2, C 3 and so on.':
      [['the DC component a 0', 'a0'], ['amplitude C 1', 'C1'], ['C 2', 'C2'], ['Written out', '@write'], ['and so on', '@done']],
    'An example: the third harmonic has a cosine coefficient a 3 of 3 volts and a sine coefficient b 3 of 4 volts. The amplitude C 3 is the square root of a 3 squared plus b 3 squared.':
      [['a cosine coefficient a 3', 'a3'], ['a sine coefficient b 3', 'b3'], ['The amplitude C 3', 'C3']],
    'The square root of 25 is 5 volts: the amplitude C 3.':
      [['the amplitude C 3', 'C3']],
    'The phase phi 3 is the inverse tangent of a 3 over b 3.':
      [['The phase phi 3', 'φ3']],
    'Check: 5 times the sine of 36.87 degrees is 3, the cosine coefficient a 3, and 5 times its cosine is 4, the sine coefficient b 3.':
      [['the cosine coefficient a 3', 'a3'], ['the sine coefficient b 3', 'b3']],
    'Symmetry saves most of the work. Even symmetry: the wave is its own mirror image in the vertical axis. Odd symmetry: it is mirrored through the origin.':
      [['Symmetry saves', '@draw'], ['Even symmetry', 'fig:even'], ['Odd symmetry', 'fig:odd']],
    'Half-wave symmetry: the second half of each period is the first half upside down. Then x of t is equal to minus x of t plus half a period T.':
      [['Half-wave symmetry', 'fig:half-wave'], ['x of t is equal to', '@write'], ['half a period T', '@done']],
    'The inverter square wave, started at the origin, is odd and half-wave symmetric. So its average a 0 and its cosine terms a n are zero, and it has sine terms b n only for odd n.':
      [['its average a 0', 'a0'], ['its cosine terms a n', 'an'], ['sine terms b n', 'bn'], ['So its average', '@write'], ['for odd n', '@done']],
    'To sum up: the coefficients a 0, a n and b n are averages of the wave, times a cosine or a sine. The amplitude C n combines a n and b n. And symmetry tells you which ones are zero before you integrate.':
      [['the coefficients a 0, a n and b n', 'bn'], ['The amplitude C n', 'Cn'], ['the coefficients', '@write:2'], ['combines a n and b n', '@done:2']],
  },
  'pe-l7/square-wave': {
    'An inverter puts out a square wave, and its harmonics are what we must filter. This lesson derives every one of them: the coefficients b n of a square wave of height A.':
      [['An inverter puts out', '@draw'], ['a square wave of height A', 'fig:A']],
    'The wave is odd, so its average a 0 and its cosine coefficients a n are zero. Only the sine coefficients b n are left to find.':
      [['its average a 0', 'a0'], ['its cosine coefficients a n', 'an'], ['The wave is odd', '@write'], ['are zero', '@done']],
    'Two facts from calculus first. The integral of the sine of n theta is minus the cosine of n theta, divided by n.':
      [['The integral of the sine', '@write:2'], ['divided by n', '@done:2']],
    'And the cosine at whole turns: the cosine of 0 is 1, the cosine of n pi is minus 1 to the power n, and the cosine of 2 n pi is 1.':
      [['the cosine of 0 is 1', '@write'], ['2 n pi is 1', '@done']],
    'Start from the definition of b n. Measure time as the angle theta, equal to omega t. Then one period T becomes 2 pi.':
      [['the angle theta', 'θ'], ['omega t', 'ω'], ['one period T', 'T']],
    'So for odd n, the coefficient b n is equal to 4 times the height A, divided by n pi. For even n, 1 minus 1 is 0: no even harmonics at all.':
      [['the coefficient b n', 'bn'], ['the height A', 'A']],
    'With numbers: a square wave of height A equal to 10 volts, and the third harmonic, n equal to 3.':
      [['height A equal to 10 volts', 'A'], ['n equal to 3', 'n']],
    'Divided by 3 pi, the coefficient b 3 is 4.244 volts.':
      [['the coefficient b 3', 'b3']],
    'To sum up: a square wave of height A has only odd sine harmonics, with coefficients b n equal to 4 A over n pi. So the series is 4 A over pi, times the sum of the sine of n omega t over n, for odd n.':
      [['coefficients b n', 'bn'], ['To sum up', '@write:2'], ['4 A over n pi', '@done:2']],
  },
  'pe-l7/inverter-spectrum': {
    'Exercise 5: a full-bridge inverter turns a 400 volt battery into a square-wave voltage across a 20 ohm load. Which harmonics does that load get, and how big are they?':
      [['a full-bridge inverter', '@draw'], ['a 20 ohm load', 'fig:R']],
    'Switches S 1 and S 4 conduct for the first half period, giving plus V d c across the load resistor R. Then S 2 and S 3 conduct, giving minus V d c.':
      [['Switches S 1 and S 4', ['fig:S1', 'fig:S4']], ['giving plus V d c', 'Vdc'], ['the load resistor R', 'fig:R'], ['Then S 2 and S 3', ['fig:S2', 'fig:S3']], ['conduct for the first', '@write'], ['giving minus V d c', '@done']],
    'That is the square wave of the last lesson, with the height A replaced by the DC voltage V d c. So the coefficient b n is equal to 4 V d c over n pi, for odd n.':
      [['the DC voltage V d c', 'Vdc'], ['the coefficient b n', 'bn'], ['So the coefficient', '@write'], ['for odd n', '@done']],
    'Now build the series. Start from the full Fourier series. The wave is odd, so its average a 0 is zero.':
      [['its average a 0', 'a0']],
    'Odd symmetry also makes every cosine coefficient a n zero.':
      [['every cosine coefficient a n', 'an']],
    'Put in the coefficient b n, equal to 4 V d c over n pi.':
      [['the coefficient b n', 'bn']],
    'So the n-th harmonic is a sine with amplitude V n, equal to 4 V d c over n pi. The first term is the fundamental component; all the others are harmonic components.':
      [['amplitude V n', 'Vn']],
    'Exercise 5 part c: the amplitude of the fundamental V 1, with V d c equal to 400 volts and n equal to 1.':
      [['the fundamental V 1', 'V1'], ['V d c equal to 400 volts', 'Vdc']],
    '1600 over pi is 509.3 volts. The fundamental V 1 is taller than the battery voltage.':
      [['The fundamental V 1', 'V1']],
    'Check: 509.3 times pi over 4 gives back the 400 volts of V d c.':
      [['the 400 volts of V d c', 'Vdc']],
    'Part d: the amplitude spectrum up to the tenth harmonic. Every amplitude V n is the fundamental V 1 divided by n.':
      [['Every amplitude V n', 'Vn'], ['the fundamental V 1', 'V1']],
    'The third harmonic V 3: 509.3 over 3 is 169.77 volts.':
      [['The third harmonic V 3', 'V3']],
    'Then V 5 is 101.86 volts, V 7 is 72.76 volts, and V 9 is 56.59 volts.':
      [['V 5', 'V5'], ['V 7', 'V7'], ['V 9', 'V9']],
    'As a spectrum: one bar per harmonic, at n times 50 hertz, because the period is 20 milliseconds. The bars shrink as 1 over n, and every even bar is missing.':
      [['As a spectrum', '@draw'], ['at n times 50 hertz', 'fig:50']],
    'Meters read R M S values. For a sine, the R M S value is the amplitude divided by root 2. So the R M S fundamental V 1 r m s is the amplitude V 1 over root 2.':
      [['the amplitude V 1 over root 2', 'V1']],
    '2 root 2 over pi is 0.900. The fundamental R M S voltage is 90 percent of the DC voltage V d c.':
      [['the DC voltage V d c', 'Vdc']],
    'With V d c equal to 400 volts.':
      [['With V d c equal to 400 volts', 'Vdc']],
    'Check: the amplitude V 1, 509.3 volts, over root 2 is 360.1 volts too.':
      [['the amplitude V 1', 'V1']],
    'The load current follows the same way. Through the resistor R, each current harmonic I n is the voltage harmonic V n divided by R. For Exercise 5, the fundamental current I 1 is 509.3 over 20 ohms, 25.46 amps.':
      [['each current harmonic I n', 'In'], ['the voltage harmonic V n', 'Vn'], ['divided by R', 'R'], ['the fundamental current I 1', 'I1'], ['each current harmonic', '@write'], ['25.46 amps', '@done']],
    'To sum up: a square-wave inverter output has only odd harmonics, with amplitudes V n equal to 4 V d c over n pi, shrinking as 1 over n. The R M S fundamental is 0.9 times V d c.':
      [['amplitudes V n', 'Vn'], ['times V d c', 'Vdc'], ['To sum up', '@write:2'], ['0.9 times V d c', '@done:2']],
  },
  'pe-l7/thd': {
    'One number measures how far a wave is from its fundamental: the total harmonic distortion, T H D. It is the R M S value of all the harmonics together, divided by the R M S value of the fundamental V 1.':
      [['the fundamental V 1', 'V1'], ['One number', '@write:2'], ['divided by the R M S value', '@done:2']],
    'For the square wave, every amplitude V n is the fundamental V 1 divided by n.':
      [['the fundamental V 1 divided by n', 'V1']],
    'The square root of V 1 squared is V 1.':
      [['V 1 squared is V 1', 'V1']],
    'Exercise 5 part e: T H D with the first 10 harmonics, for V d c equal to 400 volts. Harmonics 2 to 10 count, the even ones are zero, so V 3, V 5, V 7 and V 9 remain.':
      [['V 3, V 5, V 7 and V 9', ['V3', 'V5', 'V7', 'V9']]],
    'Divide by the fundamental V 1, 509.30 volts: 0.4288, so 42.88 percent.':
      [['the fundamental V 1', 'V1']],
    'More harmonics, more T H D. Up to the third harmonic it is 33.3 percent, up to the ninth 42.9, up to the fifteenth 45.0. It creeps up, more and more slowly.':
      [['More harmonics', '@draw'], ['33.3 percent', 'fig:33.3%'], ['the ninth 42.9', 'fig:42.9%'], ['the fifteenth 45.0', 'fig:45.0%']],
    'To sum up: T H D is the root of the sum of the squared harmonic amplitudes, divided by the fundamental V 1. R M S or peak values give the same ratio. A square wave has about 43 percent with ten harmonics, and 48.3 percent with all of them.':
      [['the fundamental V 1', 'V1'], ['To sum up', '@write:2'], ['divided by the fundamental', '@done:2']],
  },
  'pe-l7/transform-dft': {
    'On a phone call, your voice is split into sinusoids, sent, and added back together at the other end. The tool is the Fourier transform, and its digital version, the D F T, is what meters and controllers compute.':
      [['your voice is split', '@write'], ['at the other end', '@done']],
    'In the frequency domain the same signal is just two bars: one at 2 hertz and one at 3 hertz. The Fourier transform goes from time to frequency; the inverse transform comes back.':
      [['In the frequency domain', '@draw'], ['one at 2 hertz', 'fig:2'], ['one at 3 hertz', 'fig:3']],
    'The frequency domain shows which sinusoids are present, how often each repeats per second, and how big each one is.':
      [['which sinusoids', '@write'], ['how big each one is', '@done']],
    'Euler wrote it as a formula: e to the j omega t is equal to the cosine of omega t, plus j times the sine of omega t. The radius sets the amplitude; the speed sets the frequency.':
      [['e to the j omega t is equal to', '@write:2'], ['the sine of omega t', '@done:2']],
    'The Fourier transform F of j omega multiplies the signal f of t by a test phasor, e to the minus j omega t, and adds up the result over all time.':
      [['the signal f of t', 'f'], ['The Fourier transform F of j omega', '@write'], ['over all time', '@done']],
    'The inverse transform rebuilds the signal from all its frequencies: f of t is equal to 1 over 2 pi, times the integral of F of j omega times e to the j omega t. You can go back and forth as often as you like: nothing is lost.':
      [['f of t is equal to', '@write:2'], ['e to the j omega t', '@done:2']],
    'A computer has no continuous signal, only samples x n, taken every sampling period T s. The discrete Fourier transform turns N samples into N harmonic values X k.':
      [['samples x n', 'xn'], ['N harmonic values X k', 'Xk'], ['The discrete Fourier transform', '@write:2'], ['harmonic values X k', '@done:2']],
    'The index k is the harmonic number: k equal to 0 is the DC component, 1 the fundamental, 2 the second harmonic, up to the Nyquist index N over 2. Above N over 2, the harmonics repeat as mirror images.':
      [['The index k', '@write'], ['as mirror images', '@done']],
    'The DFT assumes the N samples repeat forever, so they span one fundamental period: the DFT period T 1, equal to N times the sampling period T s.':
      [['the DFT period T 1', 'T1'], ['the sampling period T s', 'Ts'], ['the DFT period', '@write'], ['sampling period T s', '@done']],
    'The lecture example: a 230 volt, 50 hertz utility voltage, sampled every 2 milliseconds, 10 samples. The DFT period T 1 is N times the sampling period T s.':
      [['The DFT period T 1', 'T1'], ['the sampling period T s', 'Ts']],
    'So the fundamental frequency f 1 of the DFT is 1 over the DFT period T 1.':
      [['the fundamental frequency f 1', 'f1'], ['the DFT period T 1', 'T1']],
    'Here are the 10 samples on the sine, and the DFT magnitude: a peak at k equal to 1, the fundamental, its mirror at k equal to 9, and nothing at DC.':
      [['Here are the 10 samples', '@draw'], ['a peak at k equal to 1', 'fig:1']],
    'More samples per period mean a higher sampling frequency and a more accurate DFT. A DFT period that matches the signal period avoids errors.':
      [['More samples per period', '@write'], ['avoids errors', '@done']],
    'To sum up: the Fourier series is for periodic waves; the transform handles any signal, and the inverse brings it back. The D F T works on N samples. Its period T 1 is N times the sampling period T s, harmonic k sits at k times f 1, and above N over 2 the harmonics repeat.':
      [['Its period T 1', 'T1'], ['the sampling period T s', 'Ts'], ['To sum up', '@write:2'], ['the harmonics repeat', '@done:2']],
  },
};
