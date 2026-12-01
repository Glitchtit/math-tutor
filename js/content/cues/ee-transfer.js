// Pre-scripted lecture highlights for ee-transfer (format: js/content/cues.js).
export default {
  'ee-transfer/rc-step': {
    'Switch on a supply, and the voltages inside a circuit do not jump straight to their final values. This lesson gives you a recipe that finds the whole response in time, using the Laplace transform.':
      [['a recipe', '@write:2'], ['Laplace transform', '@done:2']],
    'Here is the circuit from exercise 6.1. A source, then the capacitor C with its small series resistance r C, then a load resistor R 1. The output voltage u o is the voltage across the load resistor R 1.':
      [['A source', 'fig:source#1'], ['the capacitor C', 'fig:C'], ['resistance r C', 'fig:rC'], ['load resistor R 1', 'fig:R1'], ['The output', 'fig:uo'], ['Here is the circuit', '@draw']],
    'Make the capacitor C bigger. The decay gets slower: the time constant tau grows with the capacitance C.':
      [['the capacitor', 'fig:C']],
    'A bigger load resistor R 1 does the same. The time constant tau is the load resistance R 1 plus the series resistance r C, times the capacitance C. The dashed line marks it.':
      [['A bigger load resistor', 'fig:R1'], ['The time constant', 'τ'], ['The time constant', '@write'], ['times the capacitance', '@done:1']],
    'Why does it fall to zero? A capacitor blocks D C. Once it has charged up, no current i flows, so there is no output voltage u o across the load resistor R 1.':
      [['A capacitor', 'fig:C'], ['no current', 'i'], ['no output voltage u o', 'uo'], ['Once it has charged', '@write'], ['across the load resistor', '@done:1']],
    'The recipe has three steps. Write the transfer function G of s with impedances. For a step of size U, multiply by U over s. Transform back with the table.':
      [['the transfer function', 'G'], ['size U', 'U'], ['three steps', '@done:1'], ['U over s', '@done:2'], ['the table', '@done:3']],
    'In the s domain a resistor keeps its resistance R, an inductor becomes s times its inductance L, and a capacitor becomes 1 over s times its capacitance C. After that, the usual circuit rules apply.':
      [['its resistance R', 'R'], ['its inductance L', 'L'], ['its capacitance C', 'C'], ['a resistor', '@write:2'], ['its capacitance C', '@done:2']],
    'These are the transform pairs you need. A step of size U becomes U over s, and 1 over s plus a becomes e to the minus a t.':
      [['size U', 'U'], ['e to the minus a t', 'e']],
    'One algebra trick comes up again and again: a fraction inside a fraction. Multiply the top and the bottom by the inner denominator, and it disappears.':
      [['a fraction inside', '@write'], ['it disappears', '@done:1']],
    'Start with the voltage divider. The output voltage U o, over the input voltage U in, is the load resistance R 1, divided by the total series impedance Z total. That total is the load resistance R 1, plus the series resistance r C, plus 1 over s times the capacitance C.':
      [['is the load resistance R 1', 'R1#1'], ['total series impedance', 'Ztotal'], ['R 1', 'R1#2'], ['the series resistance r C', 'rC'], ['s times the capacitance', 'C'], ['The output', '@done:1'], ['the total', '@done:2']],
    'That product is the time constant tau. Give it its name. This is the transfer function G of s.':
      [['tau', 'τ']],
    'Now apply the step of size U. Its transform is U over s, so multiply by U over s.':
      [['U over s', 'U']],
    'Now read the table backwards. 1 over s plus a is e to the minus a t, here with a equal to 1 over the time constant tau.':
      [['tau', 'τ']],
    'So the output voltage u o starts at the load resistance R 1, divided by the load resistance plus the series resistance r C, times the step size U. It decays with the time constant tau: the load resistance R 1 plus the series resistance r C, times the capacitance C.':
      [['the output voltage u o starts', 'uo 0'], ['the time constant', 'τ'], ['times the capacitance', '@done:1']],
    'Now with numbers: the step U is 12 volts, the series resistance r C is 0.2 ohms, the load resistance R 1 is 4.8 ohms, and the capacitance C is 2 millifarads. First the time constant tau.':
      [['First the time constant', 'τ'], ['the step U is 12', '@done:1'], ['and the capacitance C is 2', '@done:2'], ['time constant', '@done:3']],
    '4.8 plus 0.2 is 5 ohms, and 5 times 0.002 is 0.01 seconds: 10 milliseconds.':
      [['10 milliseconds', '10']],
    '4.8 over 5 is 0.96, and 0.96 times 12 is 11.52 volts.':
      [['11.52 volts', '11.52']],
    'Put both into the result: the output voltage u o is 11.52, times e to the minus t over 0.01 seconds, which is e to the minus 100 t.':
      [['the output voltage', 'uo t']],
    'After one time constant tau, 10 milliseconds, the exponential is e to the minus 1, about 0.368. The output voltage u o is down to about 4.24 volts.':
      [['about 0.368', '0.368'], ['about 4.24', '4.24']],
    'Check with the initial value theorem: s times the transformed output voltage U o of s, as s goes to infinity, gives 11.52 volts. The same start value.':
      [['11.52 volts', '11.52'], ['same start value', '✓']],
    'A word on poles and zeros. Roots of the numerator are zeros, roots of the denominator are poles, and each pole gives an exponential in time.':
      [['zeros', '@done:1'], ['of the numerator', '@write:3'], ['are poles', '@done:3']],
    'A pole in the left half plane, with a negative real part, gives a decaying exponential. A pole in the right half plane grows: the system is unstable.':
      [['decaying exponential', 'decays'], ['grows', 'grows'], ['with a negative', '@write:1'], ['A pole in the right', '@done:1'], ['is unstable', '@done:2']],
    'To sum up: impedances and the voltage divider give the transfer function G of s, multiply by U over s, and read the answer from the table.':
      [['and read the answer', '@write:2'], ['the table', '@done:2']],
  },
  'ee-transfer/second-order': {
    'Circuits with both an inductor and a capacitor are second order. Their step responses can overshoot and ring. Three numbers tell you exactly how: the natural frequency omega n, the damping factor zeta, and the quality factor Q.':
      [['the natural frequency omega n', 'ωn'], ['the damping factor zeta', 'ζ'], ['the quality factor Q', 'Q'], ['are second order', '@write:2'], ['the natural frequency', '@done:2']],
    'Here is the step response of a second-order system with a natural frequency omega n of 1 radian per second. The slider sets the damping factor zeta, now 0.3.':
      [['damping factor zeta', 'ζ']],
    'At a damping factor zeta of 0.3, the output y overshoots and rings around its final value: a decaying oscillation. This is the underdamped case.':
      [['the output y overshoots', '@write'], ['a decaying oscillation', '@done:1']],
    'Raise the damping factor zeta to 0.7. Much less overshoot, and the ringing is almost gone.':
      [['Raise the damping factor', 'ζ']],
    'With the damping factor zeta equal to 1, the curve lies on the first dashed curve: critically damped, the fastest response without overshoot.':
      [['the curve lies', '@write'], ['the fastest', '@done:1']],
    'The second dashed curve has a damping factor zeta of 2: overdamped. No overshoot at all, but slow.':
      [['has a damping factor', '@write'], ['No overshoot', '@done:1']],
    'Now a damping factor zeta of 0. Nothing damps the motion, and the output y oscillates forever at the natural frequency omega n.':
      [['oscillates forever', '@done:1']],
    'And a negative damping factor zeta: the oscillation grows. The poles have moved into the right half plane, and the system is unstable.':
      [['a negative damping factor', '@write'], ['The poles', '@done:1']],
    'The standard form: s squared, plus 2 times the damping factor zeta times the natural frequency omega n times s, plus the natural frequency omega n squared. The same polynomial is also written with the natural frequency omega n divided by the quality factor Q as the middle coefficient.':
      [['2 times the damping factor zeta times the natural frequency omega n', '2 ζ ωn'], ['the quality factor Q', 'Q'], ['s squared', '@done:1'], ['The same', '@done:2']],
    'Its roots are minus the damping factor zeta times the natural frequency omega n, plus or minus the natural frequency omega n times the square root of the damping factor zeta squared, minus 1.':
      [['minus the damping factor zeta times the natural frequency omega n', 'ζ ωn'], ['the damping factor zeta squared, minus 1', 'ζ 1'], ['roots are', '@write:2'], ['the square root', '@done:2']],
    'The damping factor zeta sorts every second-order system into five cases. Between 0 and 1 the roots are complex: underdamped, ringing at the damped frequency omega d.':
      [['damped frequency omega d', 'ωd']],
    'Given a denominator s squared, plus a 1 times s, plus a 0, how do we read off the numbers? Compare it term by term with the standard form. First the constant terms.':
      [['a 1 times s', 'a1'], ['a 0', 'a0'], ['Compare it term by term', '@write:2'], ['First the constant', '@done:2']],
    'Take the square root of both sides. The natural frequency omega n is the square root of a 0.':
      [['The natural frequency omega n', 'ωn']],
    'Divide both sides by 2 times the natural frequency omega n, to leave the damping factor zeta alone.':
      [['the damping factor zeta alone', 'ζ']],
    'Insert the natural frequency omega n: the square root of a 0.':
      [['Insert the natural frequency', 'ωn']],
    'Now the quality factor Q. Both standard forms have the same middle coefficient, so the natural frequency omega n divided by the quality factor Q is equal to 2 times the damping factor zeta times the natural frequency omega n.':
      [['quality factor', 'Q']],
    'Here are all of them, plus the damped frequency omega d: the natural frequency omega n times the square root of 1 minus the damping factor zeta squared.':
      [['damped frequency omega d', 'ωd']],
    'Now with numbers. The denominator is s squared, plus 1200 s, plus 4 times 10 to the 6.':
      [['The denominator', '@done:1'], ['to the 6', '@done:2']],
    '4 million goes under the square root: the natural frequency omega n is 2000 radians per second.':
      [['2000', '2000']],
    'The damping factor zeta is a 1 divided by 2 times the natural frequency omega n.':
      [['The damping factor zeta is', 'ζ']],
    '1200 over 4000 is 0.3.':
      [['is 0.3', '0.3']],
    'The quality factor Q is 1 divided by 2 times the damping factor zeta.':
      [['The quality factor Q is', 'Q']],
    'The damping factor zeta becomes 0.3, so the quality factor Q is 1 over 0.6, about 1.67.':
      [['about 1.67', '1.67']],
    'Now the damped frequency omega d.':
      [['damped frequency', 'ωd']],
    '1 minus 0.09 is 0.91. Its square root, times 2000, is about 1908 radians per second.':
      [['about 1908', '1908']],
    'The damping factor zeta lies between 0 and 1, so the system is underdamped. The poles are minus 600, plus or minus j 1908: it is resonant.':
      [['underdamped', 'underdamped'], ['minus 600', '600'], ['j 1908', 'j 1908']],
    'Check: s plus 600, squared, plus 1908 squared, multiplies back out to the given denominator.':
      [['the given denominator', '✓']],
    'The natural frequency omega n is 1000 radians per second, the damping factor zeta is 0.2 and the quality factor Q is 2.5: underdamped, and resonant.':
      [['The natural frequency', 'ωn'], ['the damping factor zeta is 0.2', 'ζ'], ['the quality factor Q is 2.5', 'Q']],
    'One more tool: the Bode diagram. Here is its first half for a single left half plane pole with its corner at 1 radian per second: the size of the transfer function G in decibels, 20 log 10 of the size, against the frequency omega on a log scale.':
      [['G', 'G']],
    'At the corner, the dashed vertical line, the curve is 3 decibels down. After that it falls by 20 decibels per decade, along the sloping asymptote.':
      [['3 decibels down', '3'], ['20 decibels per decade', '20'], ['per decade', '@done:1']],
    'A zero does the opposite: 3 decibels up at its corner, then 20 decibels per decade upwards. And in decibels, poles and zeros simply add up.':
      [['3 decibels up', '3'], ['20 decibels per decade', '20'], ['decade upwards', '@done:2'], ['And in decibels', '@write:3'], ['add up', '@done:3']],
    'To sum up: compare the denominator with the standard form, read the natural frequency omega n, the damping factor zeta and the quality factor Q, and let the damping factor zeta tell you the case.':
      [['the natural frequency', 'ωn'], ['the damping factor', 'ζ'], ['the quality factor', 'Q'], ['compare the', '@done:1'], ['the case', '@done:2']],
  },
  'ee-transfer/lc-step': {
    'Replace the resistor by an inductor, and the circuit has two energy stores. Now energy sloshes back and forth, between the inductor energy w L and the capacitor energy w C: the output voltage u o rings.':
      [['two energy stores', '@write'], ['the output voltage u o rings', '@done:2']],
    'This is the circuit of exercise 6.2. The capacitor C with its resistance r C is in series, and the output voltage u o is taken across the inductor L with its resistance r L.':
      [['The capacitor C', 'fig:C'], ['resistance r C', 'fig:rC'], ['the output', 'fig:uo'], ['the inductor L', 'fig:L'], ['resistance r L', 'fig:rL'], ['This is the circuit', '@draw']],
    'Make the series resistances r C and r L bigger. The envelope shrinks faster: resistance damps the oscillation.':
      [['series resistances', ['fig:rC', 'fig:rL']]],
    'Take the resistances r C and r L to zero. Nothing damps it, and the circuit rings forever. That is the oscillatory case.':
      [['the resistances', ['fig:rC', 'fig:rL']]],
    'Some resistance back, and a bigger inductor L. The ringing slows down, because the resonant frequency omega 0 is 1 over the square root of the inductance L times the capacitance C.':
      [['a bigger inductor', 'fig:L']],
    'Here is where we are heading: a cosine inside an envelope, with a time constant tau of 2 times the inductance L, divided by the inductor resistance r L plus the capacitor resistance r C.':
      [['time constant', 'τ'], ['2 times the inductance', '@done:2']],
    'One prerequisite: completing the square. Add and subtract the square of half the middle coefficient: s squared plus 2 alpha s plus b becomes s plus alpha, squared, plus b minus alpha squared.':
      [['completing the square', '@write'], ['Add and subtract', '@done:1'], ['s squared plus 2', '@write:2'], ['minus alpha squared', '@done:2']],
    'Start with the voltage divider again. The output voltage U o, over the input voltage U in, is the inductor branch Z out, the inductor resistance r L plus s times the inductance L, divided by the whole series impedance Z total.':
      [['the inductor branch', 'Zout'], ['whole series impedance', 'Ztotal'], ['The output', '@done:1'], ['the inductor resistance r L plus', '@done:2']],
    'Apply the step of size U: multiply by U over s.':
      [['U over s', 'U']],
    'Give the coefficients names. The middle one is 2 alpha, so the decay rate alpha is the sum of the two resistances, r L plus r C, divided by 2 times the inductance L. The last one is the resonant frequency omega 0, squared: 1 over the inductance L times the capacitance C.':
      [['2 alpha', 'α'], ['the resonant frequency omega 0', 'ω0']],
    'The resonant frequency omega 0 squared, minus the decay rate alpha squared, gets a name of its own: the damped frequency omega d, squared.':
      [['the damped frequency omega d', 'ωd']],
    'In our circuit the two resistances r L and r C are equal, so the inductor resistance r L divided by the inductance L is exactly the decay rate alpha.':
      [['exactly the decay rate', 'α']],
    'So the output voltage u o starts at the step U, rings at the damped frequency omega d, and decays with the time constant tau: 1 over the decay rate alpha, which is 2 times the inductance L, divided by the sum of the two resistances, r L plus r C.':
      [['starts at the step U', 'U'], ['omega d', 'ωd'], ['the time constant tau', 'τ']],
    'Now numbers: the inductance L is 100 microhenries, the capacitance C is 400 microfarads, both resistances r L and r C are 20 milliohms, and the step U is 12 volts. First the decay rate alpha.':
      [['First the decay rate', 'α'], ['the inductance L is 100', '@done:1'], ['and the step U is 12', '@done:2'], ['decay rate', '@done:3']],
    '0.04 over 2 times 10 to the minus 4 is 200 per second. The time constant tau is 1 over 200: 5 milliseconds.':
      [['200 per second', '200'], ['5 milliseconds', '5']],
    'Next the resonant frequency omega 0 squared: 1 over the inductance L times the capacitance C.':
      [['the resonant frequency omega 0 squared', 'ω0']],
    'The capacitance C becomes 4 times 10 to the minus 4 farads. The result is 2.5 times 10 to the 7.':
      [['result is 2.5', '2.5']],
    'The damped frequency omega d is the square root of 2.5 times 10 to the 7, minus 200 squared: about 4996 radians per second. Almost exactly the resonant frequency omega 0, which is 5000.':
      [['The damped frequency omega d is', 'ωd'], ['about 4996', '4996']],
    'So the output voltage u o is 12, times e to the minus 200 t, times cos 4996 t. That is a ringing frequency f d of about 795 hertz.':
      [['the output voltage', 'uo t'], ['795 hertz', '795']],
    'Check at the time t equals 0: e to the 0 times cos 0 is 1, so the output voltage u o starts at 12 volts. Right: at the first instant the capacitor C acts as a short and the inductor L as an open circuit.':
      [['starts at 12 volts', '12']],
    'The decay rate alpha is 500 per second, so the time constant tau is 2 milliseconds, and the damped frequency omega d is about 9987 radians per second. The damping factor zeta is only 0.05: very lightly damped.':
      [['The decay rate alpha is', 'α']],
    'Right. With no resistance the decay rate alpha is zero, the poles sit on the imaginary axis, and the circuit oscillates forever at the resonant frequency omega 0.':
      [['the resonant frequency', 'ω0']],
    'To sum up: the same three steps as before, plus completing the square. The answer is a cosine at the damped frequency omega d, inside an envelope whose time constant tau is 2 times the inductance L, divided by the sum of the two resistances, r L plus r C.':
      [['the damped frequency', 'ωd'], ['time constant', 'τ'], ['The answer', '@write:2'], ['the sum of the two resistances', '@done:2']],
  },
};
