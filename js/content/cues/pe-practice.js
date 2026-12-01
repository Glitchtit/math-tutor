// Pre-scripted lecture highlights for pe-practice (format: js/content/cues.js).
export default {
  'pe-practice/how-to-practise': {
    'Welcome to Mini Exam 1 practice. This first lesson is the map: what the exam asks of you, and where in this module you practise each part.':
      [['Welcome to', '@write'], ['This first lesson', '@write:2'], ['practise each part', '@done:2']],
    'The blanks and the multiple-choice questions are negatively marked: a wrong answer costs you points.':
      [['The blanks', '@write'], ['negatively marked', '@done']],
    'For the calculations you get a formula sheet, so the skill is choosing and rearranging a formula, not remembering it.':
      [['For the calculations', '@write'], ['formula sheet', '@done']],
    'In this module, six lessons work through every calculation type in full, and then let you do one yourself, one step at a time.':
      [['In this module', '@write'], ['six lessons', '@write:2'], ['in full', '@done:2']],
    'Then three practice lessons: fill in the blanks, drawing, and a 34-question quiz with negative marking.':
      [['Then three practice lessons', '@write'], ['34-question quiz', '@done']],
    'And under Assignments, ten exam-style problems, P1 to P10, each linked back to its worked example.':
      [['And under Assignments', '@write'], ['P1 to P10', '@done']],
    'First, negative marking. Should you guess? The expected gain E is equal to the chance of being right, P right, times 1, minus the chance of being wrong, P wrong, times the penalty p.':
      [['First, negative marking', '@write'], ['The expected gain E', '@write:2'], ['minus the chance', '@done:2'], ['E is equal to', 'E'], ['P right', 'Pright'], ['P wrong', 'Pwrong'], ['the penalty p', 'p']],
    'Example: three options are left and the penalty p is 0.5. One third times 1, minus two thirds times 0.5, gives exactly zero: guessing only breaks even.':
      [['One third times 1', '@write'], ['gives exactly zero', '@done'], ['the penalty p is 0.5', 'p']],
    'The exam module derives the general rule: a guess pays while the penalty p is below 1 over n minus 1, with n options left.':
      [['the general rule', '@write'], ['1 over n minus 1', '@done'], ['the penalty p', 'p'], ['with n options', 'n']],
    'Blanks have no list of options, so leave a blank empty unless you are fairly sure of the term. And check Moodle for the real penalty; it is not on the slides.':
      [['Blanks have no list', '@write'], ['check Moodle', '@done']],
    'Second, the formula sheet. In a calculation, first write the formula in symbols.':
      [['Second, the formula sheet', '@write'], ['first write the formula', '@write:2'], ['in symbols', '@done:2']],
    'Then rearrange it in symbols, so the unknown stands alone.':
      [['Then rearrange', '@write'], ['in symbols', '@done']],
    'Only then put in the numbers, with their units. Partial credit follows your written steps.':
      [['Only then', '@write'], ['with their units', '@done']],
    'Convert the prefixes first: kilo is 10 to the 3, milli is 10 to the minus 3, micro is 10 to the minus 6, and nano is 10 to the minus 9.':
      [['kilo is', '@write'], ['10 to the minus 9', '@done']],
    'And finish with a check. For an ideal converter, the input power P in is equal to the output power P out, and the duty cycle D always stays between 0 and 1.':
      [['And finish with a check', '@write'], ['the output power P out', '@done'], ['the input power P in', 'Pin'], ['the output power P out', 'Pout'], ['the duty cycle D', 'D']],
    'To sum up: symbols first, then rearrange, then numbers with units, then a check. And guess only while the penalty p is below 1 over n minus 1.':
      [['To sum up', '@write'], ['symbols first', '@write:3'], ['then a check', '@done:3'], ['guess only while', '@write:2'], ['1 over n minus 1', '@done:2'], ['the penalty p', 'p']],
  },
  'pe-practice/worked-converters': {
    'The buck calculation is always the same chain: the ratio, Ohm\'s law, amp-second balance, the source current, and a power check.':
      [['The buck calculation', '@write'], ['the same chain', '@write:2'], ['and a power check', '@done:2']],
    'The example: a source voltage V s of 60 volts, a duty cycle D of 0.4, and an 8 ohm load. Start with the buck ratio: the output voltage V o is equal to the duty cycle D times the source voltage V s.':
      [['The example', '@write'], ['an 8 ohm load', '@done:2'], ['Start with the buck ratio', '@write:3'], ['the output voltage V o', '@done:3'], ['a source voltage V s', 'Vs'], ['a duty cycle D', 'D'], ['the output voltage V o', 'Vo'], ['the duty cycle D times', 'D'], ['the source voltage V s', 'Vs']],
    '0.4 times 60 is 24, so the output voltage V o is 24 volts.':
      [['the output voltage V o', 'Vo']],
    'Next, Ohm\'s law on the load: the output current I o is equal to the output voltage V o divided by the load resistance R.':
      [['the output current I o', 'Io'], ['the output voltage V o', 'Vo'], ['the load resistance R', 'R']],
    '24 divided by 8 is 3, so the output current I o is 3 amps.':
      [['the output current I o', 'Io']],
    'Then amp-second balance. In steady state the capacitor current averages zero, so the inductor current I L is equal to the output current I o.':
      [['the inductor current I L', 'IL'], ['the output current I o', 'Io']],
    'The source carries the inductor current only while the switch is on, a fraction D of the time. So the source current I s is the duty cycle D times the inductor current I L.':
      [['the source current I s', 'Is'], ['the duty cycle D', 'D'], ['the inductor current I L', 'IL']],
    '0.4 times 3 is 1.2, so the source current I s is 1.2 amps.':
      [['the source current I s', 'Is']],
    'Check the power. The input power P in is the source voltage V s times the source current I s, and the output power P out is the output voltage V o times the output current I o.':
      [['The input power P in', 'Pin'], ['the source voltage V s', 'Vs'], ['the source current I s', 'Is'], ['the output power P out', 'Pout'], ['the output voltage V o', 'Vo'], ['the output current I o', 'Io']],
    '60 times 1.2 is 72 watts, and 24 times 3 is also 72 watts. The voltage went down by a factor 2.5, and the current went up by 2.5.':
      [['72 watts', '72']],
    'Now the boost. Its ratio: the output voltage V o is equal to the source voltage V s divided by 1 minus the duty cycle D. This time the unknown D sits inside the bottom of a fraction.':
      [['Now the boost', '@write'], ['Its ratio', '@write:2'], ['minus the duty cycle D', '@done:2'], ['the output voltage V o', 'Vo'], ['the source voltage V s', 'Vs'], ['the duty cycle D', 'D']],
    'The example: make an output voltage V o of 50 volts from a source voltage V s of 20 volts, delivering an output current I o of 2 amps. Put the two voltages into the ratio.':
      [['The example', '@write'], ['2 amps', '@done:2'], ['Put the two voltages', '@write:3'], ['into the ratio', '@done:3'], ['an output voltage V o', 'Vo#1'], ['a source voltage V s', 'Vs#1'], ['an output current I o', 'Io']],
    'Subtract 0.4 from both sides, which leaves the duty cycle D alone.':
      [['the duty cycle D', 'D']],
    '1 minus 0.4 is 0.6: the duty cycle D is 0.6, so the switch is on 60 percent of each period.':
      [['the duty cycle D', 'D']],
    'Now the inductor current. The boost amp-second result: the output current I o is equal to the inductor current I L times 1 minus D. Divide both sides by 1 minus D.':
      [['the output current I o', 'Io'], ['the inductor current I L', 'IL']],
    'Put in the output current I o, 2 amps, and 1 minus D, which we found is 0.4.':
      [['the output current I o', 'Io']],
    'Read it from right to left: the inductor current I L is 5 amps, more than the load current.':
      [['the inductor current I L', 'IL']],
    'Check the power. In a boost the inductor is in series with the source, so the source current is the inductor current I L.':
      [['the inductor current I L', 'IL']],
    '20 times 5 is 100 watts in, and 50 times 2 is 100 watts out.':
      [['100 watts in', '100']],
    'To sum up: for a buck, the output voltage V o is the duty cycle D times the source voltage V s; for a boost it is V s divided by 1 minus D.':
      [['To sum up', '@write'], ['for a buck', '@write:2'], ['divided by 1 minus D', '@done:2'], ['the output voltage V o', 'Vo'], ['the duty cycle D', 'D'], ['the source voltage V s', 'Vs']],
    'And every converter answer ends with a check: the input power P in is equal to the output power P out.':
      [['every converter answer', '@write'], ['the output power P out', '@done'], ['the input power P in', 'Pin'], ['the output power P out', 'Pout']],
    'The duty cycle D becomes 0.4.':
      [['The duty cycle D', 'D']],
    'The source voltage V s becomes 60.':
      [['The source voltage V s', 'Vs']],
    'The output voltage V o, 24 volts, goes on top.':
      [['The output voltage V o', 'Vo']],
    'The load resistance R, 8 ohms, goes underneath.':
      [['The load resistance R', 'R']],
    'The 3 amps of the output current I o carry over to the inductor current I L.':
      [['the output current I o', 'Io'], ['the inductor current I L', 'IL']],
    'The duty cycle D becomes 0.4.':
      [['The duty cycle D', 'D']],
    'The inductor current I L becomes 3.':
      [['The inductor current I L', 'IL']],
    'The output voltage V o becomes 50.':
      [['The output voltage V o', 'Vo']],
    'The source voltage V s becomes 20.':
      [['The source voltage V s', 'Vs']],
    'The bracket 1 minus D leaves the right side and goes underneath the output current I o.':
      [['the output current I o', 'Io']],
    'The output current I o becomes 2.':
      [['The output current I o', 'Io']],
    'The inductor current I L swaps over to the left side.':
      [['The inductor current I L', 'IL']],
  },
  'pe-practice/worked-timing': {
    'Three formulas. The switching period T s is equal to 1 divided by the switching frequency f s.':
      [['Three formulas', '@write'], ['The switching period T s', '@write:2'], ['the switching frequency f s', '@done:2'], ['the switching frequency f s', 'fs']],
    'The on-time t on is the duty cycle D times the switching period T s.':
      [['The on-time t on', '@write'], ['the switching period T s', '@done'], ['the duty cycle D', 'D'], ['the switching period T s', 'Ts']],
    'And the off-time t off is the rest: 1 minus D, times the switching period T s.':
      [['And the off-time t off', '@write'], ['the switching period T s', '@done'], ['the switching period T s', 'Ts']],
    'The example: a switching frequency f s of 200 kilohertz and a duty cycle D of 0.25. Put the frequency into the period formula, with kilo written as 10 to the 3.':
      [['The example', '@write'], ['a duty cycle D of 0.25', '@done:2'], ['Put the frequency', '@write:3'], ['into the period formula', '@done:3'], ['a switching frequency f s', 'fs'], ['a duty cycle D', 'D']],
    '10 to the minus 6 seconds is a microsecond: the switching period T s is 5 microseconds.':
      [['the switching period T s', 'Ts']],
    'The on-time t on is the duty cycle D times the switching period T s.':
      [['The on-time t on', 'ton'], ['the duty cycle D', 'D'], ['the switching period T s', 'Ts']],
    '0.25 times 5 is 1.25, so the on-time t on is 1.25 microseconds.':
      [['the on-time t on', 'ton']],
    'The off-time t off is 1 minus D, times the switching period T s.':
      [['The off-time t off', 'toff'], ['the switching period T s', 'Ts']],
    '0.75 times 5 is 3.75, so the off-time t off is 3.75 microseconds.':
      [['the off-time t off', 'toff']],
    'Check: the on-time t on plus the off-time t off, 1.25 plus 3.75, gives back the 5 microseconds of the switching period T s.':
      [['the on-time t on', 'ton'], ['the off-time t off', 'toff'], ['the switching period T s', 'Ts']],
    'To sum up: the switching period T s is 1 over the switching frequency f s, the on-time t on is D times T s, and the off-time t off is the rest. Convert kilohertz to hertz first.':
      [['To sum up', '@write'], ['the switching period T s', '@write:2'], ['the off-time t off', '@done:2'], ['the switching frequency f s', 'fs'], ['the on-time t on', 'ton'], ['the off-time t off', 'toff']],
    'The switching frequency f s becomes 200 times 10 to the 3 hertz.':
      [['The switching frequency f s', 'fs']],
    'The duty cycle D becomes 0.25.':
      [['The duty cycle D', 'D']],
    'The switching period T s becomes 5 microseconds.':
      [['The switching period T s', 'Ts']],
    'The duty cycle D becomes 0.25.':
      [['The duty cycle D', 'D']],
    'The switching period T s becomes 5 microseconds.':
      [['The switching period T s', 'Ts']],
  },
  'pe-practice/worked-transients': {
    'Problem P6 builds on this. The capacitor voltage v C is equal to the source voltage V s times 1 minus e to the minus t over tau. The time t sits in an exponent.':
      [['Problem P6', '@write'], ['The capacitor voltage v C', '@write:2'], ['e to the minus t over tau', '@done:2'], ['the source voltage V s', 'Vs'], ['The time t sits', 't']],
    'The plan: get the exponential alone on one side, then undo it with the natural logarithm, ln.':
      [['The plan', '@write'], ['natural logarithm', '@done']],
    'The circuit: a resistance R of 20 kilohms, a capacitance C of 100 microfarads, and a source voltage V s of 10 volts. First the time constant tau, the resistance R times the capacitance C, with the prefixes as powers of ten.':
      [['The circuit', '@write'], ['10 volts', '@done:2'], ['First the time constant', '@write:3'], ['with the prefixes', '@done:3'], ['a resistance R', 'R'], ['a capacitance C', 'C'], ['a source voltage V s', 'Vs'], ['the time constant tau', 'τ']],
    '2 times 1 is 2: the time constant tau is 2 seconds.':
      [['the time constant tau', 'τ']],
    'The start current. An empty capacitor has no voltage, so all of the source voltage V s is across the resistance R: the start current i of 0 is V s divided by R.':
      [['the source voltage V s', 'Vs'], ['the resistance R', 'R']],
    'Now the time to reach 8 volts. In the charging curve, put the capacitor voltage v C equal to 8, the source voltage V s equal to 10, and the time constant tau equal to 2.':
      [['the capacitor voltage v C', 'vC'], ['the source voltage V s', 'Vs'], ['the time constant tau', 'τ']],
    'A calculator gives ln of 0.2 as minus 1.609.':
      [['minus 1.609', '1.609']],
    '2 times 1.609 is 3.22: the time t is 3.22 seconds.':
      [['the time t', 't']],
    'To sum up: divide by the source voltage V s, get the exponential alone, take ln, and multiply by minus the time constant tau.':
      [['To sum up', '@write'], ['divide by the source voltage', '@write:2'], ['the time constant tau', '@done:2'], ['the time constant tau', 'τ']],
    'The resistance R becomes 20 times 10 to the 3 ohms.':
      [['The resistance R', 'R']],
    'The capacitance C becomes 100 times 10 to the minus 6 farads.':
      [['The capacitance C', 'C']],
    'The source voltage V s becomes 10.':
      [['The source voltage V s', 'Vs']],
    'The resistance R becomes 20 thousand ohms.':
      [['The resistance R', 'R']],
    'The capacitor voltage v C becomes 8.':
      [['The capacitor voltage v C', 'vC']],
    'The source voltage V s becomes 10.':
      [['The source voltage V s', 'Vs']],
    'The time constant tau becomes 2.':
      [['The time constant tau', 'τ']],
  },
  'pe-practice/worked-rl': {
    'Problem P7 builds on this. The time constant tau is the inductance L divided by the resistance R. The current i rises towards the source voltage V s divided by R, and the inductor voltage v L decays from V s.':
      [['Problem P7', '@write'], ['The time constant tau', '@write:2'], ['decays from V s', '@done:2'], ['the inductance L', 'L'], ['the resistance R', 'R'], ['The current i rises', 'i'], ['the inductor voltage v L', 'vL']],
    'The circuit: an inductance L of 100 millihenry, a resistance R of 20 ohms, and a source voltage V s of 10 volts. First write the inductance L in henry: milli is 10 to the minus 3, so it is 0.1 henry.':
      [['The circuit', '@write'], ['10 volts', '@done:2'], ['First write', '@write:3'], ['0.1 henry', '@done:3'], ['an inductance L', 'L'], ['a resistance R', 'R'], ['a source voltage V s', 'Vs']],
    'The time constant tau is the inductance L divided by the resistance R.':
      [['The time constant tau', 'τ'], ['the inductance L', 'L'], ['the resistance R', 'R']],
    'The final current. When the current stops changing, the inductor voltage is zero and the inductor acts like a wire, so the final current is the source voltage V s divided by the resistance R.':
      [['the source voltage V s', 'Vs'], ['the resistance R', 'R']],
    'At 10 milliseconds, find the ratio of the time t to the time constant tau.':
      [['the time t', 't'], ['the time constant tau', 'τ']],
    '0.5 times 0.8647 is 0.4323: the current i is 0.432 amps, 86 percent of its final value.':
      [['the current i', 'i']],
    'The inductor voltage v L starts at the source voltage V s and decays with the same exponential.':
      [['The inductor voltage v L', 'vL'], ['the source voltage V s', 'Vs']],
    '10 times 0.1353 is 1.353: the inductor voltage v L is 1.353 volts.':
      [['the inductor voltage v L', 'vL']],
    'Check with Kirchhoff\'s voltage law: the resistance R times the current i, plus the inductor voltage v L, must equal the source voltage V s.':
      [['the resistance R', 'R'], ['the current i', 'i'], ['the inductor voltage v L', 'vL'], ['the source voltage V s', 'Vs']],
    'To sum up: write the inductance L in henry, the time constant tau is L over R, the final current is V s over R, find t over tau, and check with Kirchhoff.':
      [['To sum up', '@write'], ['write the inductance L', '@write:2'], ['the final current', '@done:2'], ['find t over tau', '@write:3'], ['check with Kirchhoff', '@done:3'], ['the time constant tau', 'τ']],
    'The inductance L becomes 0.1.':
      [['The inductance L', 'L']],
    'The resistance R becomes 20.':
      [['The resistance R', 'R']],
    'The source voltage V s becomes 10.':
      [['The source voltage V s', 'Vs']],
    'The resistance R becomes 20.':
      [['The resistance R', 'R']],
    'The time t becomes 10 milliseconds.':
      [['The time t', 't']],
    'The time constant tau becomes 5 milliseconds.':
      [['The time constant tau', 'τ']],
    'The source voltage V s over the resistance R becomes 0.5.':
      [['The source voltage V s', 'Vs']],
    'The source voltage V s becomes 10.':
      [['The source voltage V s', 'Vs']],
    'The current i, 0.4323 amps, goes in.':
      [['The current i', 'i']],
    'The inductor voltage v L, 1.353 volts, goes in.':
      [['The inductor voltage v L', 'vL']],
  },
  'pe-practice/worked-component-laws': {
    'Three component laws, and all three have the same shape: a rate of change times a constant. Problem P8 builds on this lesson.':
      [['Three component laws', '@write'], ['the same shape', '@write:2'], ['times a constant', '@done:2']],
    'The constants are the inductance L, the capacitance C, and the number of turns N.':
      [['the inductance L', 'L'], ['the capacitance C', 'C'], ['the number of turns N', 'N']],
    'The usual trap is the time unit. Convert microseconds and milliseconds to seconds before you divide.':
      [['The usual trap', '@write'], ['to seconds', '@done']],
    'First the inductor: 5 millihenry, and its current ramps from 0.5 to 2.5 amps in 40 microseconds. The slope d i by d t is the rise divided by the run, and the rise is 2.5 minus 0.5, which is 2 amps.':
      [['First the inductor', '@write'], ['in 40 microseconds', '@done'], ['the rise is 2.5 minus 0.5', ['2.5', '0.5']]],
    'The inductor voltage v is equal to the inductance L times that slope, d i by d t.':
      [['The inductor voltage v', 'v'], ['the inductance L', 'L']],
    '25 times 10 is 250: the inductor voltage v is 250 volts.':
      [['the inductor voltage v', 'v']],
    'The capacitor current i is equal to the capacitance C times the slope d v by d t.':
      [['The capacitor current i', 'i'], ['the capacitance C', 'C']],
    '20 times 10 to the minus 2 is 0.2: the current i is 0.2 amps.':
      [['the current i', 'i']],
    'Faraday: 50 turns, and the flux changes by 0.04 webers in 20 milliseconds. First the time delta t: 20 milliseconds is 0.02 seconds.':
      [['the time delta t', 'Δ t']],
    'The induced voltage e is equal to minus the number of turns N, times the change in flux delta Phi divided by the time delta t.':
      [['The induced voltage e', 'e'], ['the number of turns N', 'N'], ['delta Phi', 'Δ Φ'], ['the time delta t', 'Δ t']],
    'Minus 50 times 2 is minus 100: the induced voltage e is minus 100 volts.':
      [['the induced voltage e', 'e']],
    'That minus sign is Lenz\'s law: the induced voltage opposes the change in flux.':
      [['That minus sign', '@write'], ['opposes the change', '@done']],
    'To sum up: convert the time to seconds, find the rate of change, multiply by the constant, and keep Lenz\'s minus sign.':
      [['To sum up', '@write'], ['convert the time', '@write:2'], ['minus sign', '@done:2']],
    'The inductance L becomes 5 times 10 to the minus 3 henry.':
      [['The inductance L', 'L']],
    'The capacitance C becomes 20 times 10 to the minus 6 farads.':
      [['The capacitance C', 'C']],
    'The number of turns N becomes 50.':
      [['The number of turns N', 'N']],
    'The change in flux delta Phi becomes 0.04 webers.':
      [['delta Phi', 'Δ Φ']],
    'The time delta t becomes 0.02 seconds.':
      [['The time delta t', 'Δ t']],
  },
  'pe-practice/worked-circuits': {
    'This lesson covers the circuit calculations: resistors in series and in parallel, and solving currents with Kirchhoff\'s laws. Problems P9 and P5 build on it.':
      [['This lesson covers', '@write'], ['resistors in series', '@write:2'], ['Kirchhoff\'s laws', '@done:2']],
    'And the power P in a resistor is the voltage V squared divided by the resistance R.':
      [['And the power P', '@write'], ['divided by the resistance R', '@done'], ['the power P', 'P'], ['the voltage V squared', 'V'], ['the resistance R', 'R']],
    'Two resistors: R 1 of 6 ohms and R 2 of 3 ohms. In series the same current flows through both, so the series resistance R s is R 1 plus R 2.':
      [['Two resistors', '@write'], ['3 ohms', '@done:2'], ['In series', '@write:3'], ['the series resistance R s', '@done:3'], ['R 1 of 6 ohms', 'R1'], ['R 2 of 3 ohms', 'R2'], ['the series resistance R s', 'Rs']],
    '6 plus 3 is 9: the series resistance R s is 9 ohms.':
      [['the series resistance R s', 'Rs']],
    'In parallel, the parallel resistance R p is the product divided by the sum.':
      [['the parallel resistance R p', 'Rp']],
    '18 divided by 9 is 2: the parallel resistance R p is 2 ohms, smaller than the smallest resistor, as a parallel pair always is.':
      [['the parallel resistance R p', 'Rp']],
    'Now the pair sits across 6 volts. Both resistors see the same voltage V, so the power P 1 is the voltage V squared divided by resistor R 1.':
      [['the power P 1', 'P1'], ['the voltage V squared', 'V'], ['resistor R 1', 'R1']],
    '36 divided by 6 is 6: the power P 1 is 6 watts.':
      [['the power P 1', 'P1']],
    'The same for resistor R 2: the power P 2 is the voltage V squared divided by R 2.':
      [['resistor R 2', 'R2'], ['the power P 2', 'P2']],
    '36 divided by 3 is 12: the power P 2 is 12 watts. In parallel the smaller resistor takes more power.':
      [['the power P 2', 'P2']],
    'Now two loops and a node: the circuit from slide 31 of lecture 2, here with a source voltage V 1 of 30 volts and V 2 of 10 volts. The currents I 1 and I 2 flow into node B, and I 3 flows down through resistor R 1.':
      [['Now two loops', '@draw'], ['a source voltage V 1', 'fig:V1'], ['V 2 of 10 volts', 'fig:V2'], ['The currents I 1', 'fig:I1'], ['and I 2', 'fig:I2'], ['into node B', 'fig:B'], ['and I 3 flows', 'fig:I3'], ['resistor R 1', 'fig:R1']],
    'Kirchhoff gives three equations: the current law at node B, and the voltage law around each loop. Start with the one that has only one unknown.':
      [['Kirchhoff gives', '@write'], ['three equations', '@write:2'], ['around each loop', '@done:2']],
    'Equation 2, loop 1, has only the current I 3 in it. Put in the values: the source voltage V 1 is 30 volts and resistor R 1 is 10 ohms.':
      [['Equation 2', '@write'], ['Put in the values', '@done'], ['the current I 3', 'I3'], ['the source voltage V 1', 'V1'], ['resistor R 1', 'R1']],
    'Add 10 times the current I 3 to both sides. That cancels it on the left.':
      [['the current I 3', 'I3']],
    'Divide both sides by 10 to free the current I 3.':
      [['the current I 3', 'I3']],
    '30 divided by 10 is 3: the current I 3 is 3 amps. Positive, so it really flows down through resistor R 1, as assumed.':
      [['the current I 3', 'I3']],
    'Now loop 2, equation 3. Put in the values and the current I 3 equal to 3. Only the current I 2 is unknown now.':
      [['the current I 3', 'I3'], ['the current I 2', 'I2']],
    'Collect the I 2 terms: minus 20 times the current I 2, minus 5 times I 2, is minus 25 times I 2.':
      [['the current I 2', 'I2']],
    '20 divided by minus 25 is minus 0.8: the current I 2 is minus 0.8 amps.':
      [['the current I 2', 'I2']],
    'Negative means the real current flows opposite to the arrow you assumed, from B to C. You do not redraw anything; just keep the sign.':
      [['Negative means', '@write'], ['from B to C', '@done']],
    'Last, the current law at node B. Add the current I 3 to both sides, so that what flows in equals what flows out.':
      [['the current I 3', 'I3']],
    'Subtract the current I 2 from both sides, which leaves the current I 1 alone.':
      [['the current I 2', 'I2'], ['the current I 1', 'I1']],
    'Put in the current I 3 equal to 3 and the current I 2 equal to minus 0.8.':
      [['the current I 3', 'I3'], ['the current I 2', 'I2']],
    'So the current I 1 is 3.8 amps.':
      [['the current I 1', 'I1']],
    'To sum up: start with the equation that has one unknown, feed each answer forward, keep negative signs, and finish with a loop check.':
      [['To sum up', '@write'], ['start with the equation', '@write:2'], ['a loop check', '@done:2']],
    'Resistor R 1 becomes 6.':
      [['Resistor R 1', 'R1']],
    'Resistor R 2 becomes 3.':
      [['Resistor R 2', 'R2']],
    'Resistor R 1 becomes 6, on top and in the sum.':
      [['Resistor R 1', 'R1']],
    'Resistor R 2 becomes 3, on top and in the sum.':
      [['Resistor R 2', 'R2']],
    'The voltage V becomes 6.':
      [['The voltage V', 'V']],
    'Resistor R 1 becomes 6.':
      [['Resistor R 1', 'R1']],
    'The voltage V becomes 6.':
      [['The voltage V', 'V']],
    'Resistor R 2 becomes 3.':
      [['Resistor R 2', 'R2']],
    'The current I 3 goes with it.':
      [['The current I 3', 'I3']],
    'The minus 25 leaves the current I 2 and goes underneath the 20.':
      [['the current I 2', 'I2']],
    'The current I 3 crosses to the right side with a plus sign.':
      [['The current I 3', 'I3']],
    'The current I 2 leaves the left side and arrives on the right as minus I 2.':
      [['The current I 2', 'I2']],
    'The current I 3 becomes 3.':
      [['The current I 3', 'I3']],
    'The current I 2 becomes minus 0.8, in brackets.':
      [['The current I 2', 'I2']],
  },
  'pe-practice/fill-in-the-blanks': {
    'This lesson drills the exact terms the exam asks for. You type the missing word or number; spelling is checked loosely.':
      [['This lesson drills', '@write'], ['You type', '@write:2'], ['the missing word', '@done:2']],
    'In the exam these blanks are negatively marked, so precise words matter: rectifier, depletion layer, threshold voltage, volt-second balance.':
      [['In the exam', '@write'], ['precise words matter', '@done']],
    'To sum up: name the converters by what goes in and what comes out, and learn the balance laws word for word: average inductor voltage zero, average capacitor current zero.':
      [['To sum up', '@write'], ['the balance laws', '@write:2'], ['average capacitor current zero', '@done:2']],
  },
  'pe-practice/drawing-practice': {
    'In the exam you will draw circuits and waveforms. This lesson has nine drawings to practise. Draw each one on paper first, then open the reference and tick off the checklist.':
      [['In the exam', '@write'], ['Draw each one', '@write:2'], ['tick off the checklist', '@done:2']],
    'Graders look for the checklist items, not artistic quality. For waveforms: stack the plots on one time axis, and mark the times 0, the on-time D times T s, and the switching period T s.':
      [['mark the times 0', '@write'], ['the switching period T s', '@done'], ['the on-time D times T s', ['D', 'Ts#1']], ['the switching period T s', 'Ts#2']],
    'Label every level, draw two periods, and use straight ramps wherever the inductor voltage is constant.':
      [['Label every level', '@write'], ['straight ramps', '@done']],
    'To sum up: label everything, mark the times, draw two periods, and compare with the checklist, because that is what the grader uses.':
      [['To sum up', '@write'], ['label everything', '@write:2'], ['compare with the checklist', '@done:2']],
  },
  'pe-practice/self-check-quiz': {
    'This is the dress rehearsal: 34 multiple-choice questions from all four lectures, with negative marking.':
      [['This is the dress rehearsal', '@write'], ['34 multiple-choice', '@write:2'], ['negative marking', '@done:2']],
    'First set the penalty to match your exam; check Moodle for it.':
      [['First set the penalty', '@write'], ['check Moodle', '@done']],
    'Use Skip whenever you would leave the question blank in the real exam: a skip scores zero.':
      [['Use Skip', '@write'], ['scores zero', '@done']],
    'The exam module derives where the line crosses zero: a guess pays while the penalty p is below 1 over n minus 1, with n options left.':
      [['The exam module', '@write'], ['a guess pays', '@write:2'], ['1 over n minus 1', '@done:2'], ['the penalty p', 'p'], ['with n options', 'n']],
    'So with four options left, guess only if the penalty p is below 0.33; with three, below 0.5; with two, below 1.':
      [['So with four options', '@write'], ['with two, below 1', '@done'], ['below 0.33', '0.33']],
    'Work through the quiz as you would in the exam. First, answer what you know.':
      [['Work through the quiz', '@write'], ['First, answer', '@write:2'], ['what you know', '@done:2']],
    'Then, for each hard question, rule options out and decide with the rule.':
      [['Then, for each hard question', '@write'], ['decide with the rule', '@done']],
    'And skip when the rule says a guess does not pay.':
      [['And skip', '@write'], ['does not pay', '@done']],
    'When you are done, look at the questions you got wrong, and go back to the lesson they came from.':
      [['When you are done', '@write'], ['the questions you got wrong', '@write:2'], ['they came from', '@done:2']],
    'To sum up: the expected gain E is the chance of being right, P right, minus the chance of being wrong, P wrong, times the penalty p. Guess only when it is positive. Good luck in the exam.':
      [['To sum up', '@write'], ['times the penalty p', '@done'], ['the expected gain E', 'E'], ['P right', 'Pright'], ['P wrong', 'Pwrong'], ['the penalty p', 'p']],
  },
};
