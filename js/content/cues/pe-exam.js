// Pre-scripted lecture highlights for pe-exam (format: js/content/cues.js).
export default {
  'pe-exam/format': {
    'Before the physics, the exam itself. Knowing how Mini Exam 1 is marked is worth points on its own.':
      [['Before the physics', '@write'], ['Knowing how', '@write:2'], ['is marked', '@done:2']],
    'The last slide of lecture 2 says: enrolment is open in Moodle, and the deadline is the 3rd of November 2026, at 12 noon.':
      [['enrolment is open', '@write'], ['at 12 noon', '@done']],
    'The exam has five kinds of task. First, fill in the blanks, with negative marking. The exact term matters: rectifier, depletion layer, volt-second balance.':
      [['five kinds of task', '@write'], ['First, fill in the blanks', '@write:2'], ['with negative marking', '@done:2']],
    'Second, multiple choice, also with negative marking: the comparison tables, like Schottky against P I N diodes, or MOSFET against IGBT, and the conversion types.':
      [['Second, multiple choice', '@write'], ['also with negative marking', '@done']],
    'Third, drawings: the buck and boost circuits, their on and off states, and the inductor and capacitor waveforms.':
      [['Third, drawings', '@write'], ['their on and off states', '@done']],
    'Fourth, theory and calculation: explain a mechanism in a few sentences, or compute a duty cycle, a current or a time constant.':
      [['Fourth, theory and calculation', '@write'], ['in a few sentences', '@done']],
    'Fifth, the formula sheet is provided. You do not memorise formulas; you need to know which one applies, and how to rearrange it. Chapter 0 trains exactly that.':
      [['Fifth, the formula sheet', '@write'], ['is provided', '@done']],
    'Now negative marking. A wrong answer costs points, so is a guess worth it? The expected gain E is equal to the chance of being right, P right, times 1 point, minus the chance of being wrong, P wrong, times the penalty p.':
      [['Now negative marking', '@write'], ['The expected gain E', '@write:2'], ['minus the chance', '@done:2'], ['E is equal to', 'E'], ['P right', 'Pright'], ['P wrong', 'Pwrong'], ['the penalty p', 'p']],
    'The penalty p is not printed on the slides. Check Moodle for it.':
      [['The penalty p', 'p']],
    'An example: you ruled out one of four options, so three are left, and the penalty p is 0.5. Put the numbers into the formula.':
      [['An example', '@write'], ['Put the numbers', '@done'], ['the penalty p is 0.5', 'p']],
    'One third minus one third is zero. The expected gain E is zero: this guess breaks even.':
      [['The expected gain E', 'E']],
    'Where exactly does the line cross zero? With n options left, the chance of being right, P right, is 1 over n, and the chance of being wrong, P wrong, is n minus 1 over n. Substitute both.':
      [['Where exactly', '@write'], ['Substitute both', '@done'], ['P right', 'Pright'], ['P wrong', 'Pwrong']],
    'Breaking even means the expected gain E is zero. Set E equal to 0.':
      [['the expected gain E', 'E']],
    'Add n minus 1 over n, times the penalty p, to both sides. That cancels the term on the right and puts it on the left.':
      [['the penalty p', 'p']],
    'Divide both sides by n minus 1. The break-even penalty p is equal to 1 divided by n minus 1.':
      [['The break-even penalty p', 'p']],
    'With numbers: four options left, no idea at all. Put n equal to 4 into the formula.':
      [['With numbers', '@write'], ['Put n equal to 4', '@done'], ['n equal to 4', 'n']],
    'Four minus 1 is 3, so the penalty p is one third.':
      [['the penalty p', 'p']],
    'Check: put n equal to 4 and the penalty p equal to one third back into the expected gain E.':
      [['the penalty p', 'p'], ['the expected gain E', 'E']],
    'So the rule: guess only while the penalty p is below 1 over n minus 1, where n is the number of options you could not rule out.':
      [['So the rule', '@write'], ['guess only', '@write:2'], ['the penalty p', '@done:2'], ['the penalty p', 'p']],
    'With no idea, leave it blank. Blanks have no list of options at all, so fill one in only when you are fairly sure of the term.':
      [['With no idea', '@write'], ['Blanks have no list', '@done']],
    'Last, how to use the formula sheet in a calculation. Write the formula in symbols, and rearrange it in symbols first.':
      [['Last, how to use', '@write'], ['Write the formula', '@write:2'], ['in symbols first', '@done:2']],
    'Only then put in the numbers, with their units.':
      [['Only then', '@write'], ['with their units', '@done']],
    'Convert the prefixes first: kilo, milli, micro and nano are 10 to the 3, 10 to the minus 3, 10 to the minus 6 and 10 to the minus 9.':
      [['kilo, milli', '@write'], ['10 to the minus 9', '@done']],
    'And finish with a check: for an ideal converter, the input power P in is equal to the output power P out, and the duty cycle D lies between 0 and 1.':
      [['finish with a check', '@write'], ['the output power P out', '@done'], ['the input power P in', 'Pin'], ['the output power P out', 'Pout'], ['the duty cycle D', 'D']],
    'To sum up: guess only while the penalty p is below 1 over n minus 1, and in a calculation go symbols, rearrange, numbers, check.':
      [['To sum up', '@write'], ['1 over n minus 1', '@done:2'], ['and in a calculation', '@write:3'], ['numbers, check', '@done:3'], ['the penalty p', 'p']],
    'One of the three is right, so the chance of being right, P right, is one third.':
      [['P right', 'Pright']],
    'Two of the three are wrong, so the chance of being wrong, P wrong, is two thirds.':
      [['P wrong', 'Pwrong']],
    'And the penalty p, 0.5, lands next to it.':
      [['the penalty p', 'p']],
    'One over n replaces the chance of being right, P right.':
      [['P right', 'Pright']],
    'n minus 1 over n replaces the chance of being wrong, P wrong.':
      [['P wrong', 'Pwrong']],
    'The 0 takes the place of the expected gain E.':
      [['the expected gain E', 'E']],
    'The bracket n minus 1 leaves the penalty p and goes underneath the 1.':
      [['the penalty p', 'p']],
    'One third goes in for the penalty p. A quarter minus a quarter is zero.':
      [['the penalty p', 'p']],
  },
  'pe-exam/reading': {
    'Every derivation in this course is a chain of small steps, and each step changes exactly one thing. Here is a short one: the source voltage V s is equal to the resistor voltage v R plus the capacitor voltage v C.':
      [['Here is a short one', '@write'], ['the capacitor voltage v C', '@done'], ['the source voltage V s', 'Vs'], ['the resistor voltage v R', 'vR'], ['the capacitor voltage v C', 'vC']],
    'Three aids tell you what changed. The first is colour: the resistor voltage v R is coloured, because it is about to be swapped.':
      [['the resistor voltage v R', 'vR']],
    'The second is the chip above the step, which names the move: here, Substitute. The resistor voltage v R is replaced by what it equals.':
      [['The resistor voltage v R', 'vR']],
    'The third is the why under the step, the reason in plain words. Everything else, like the capacitor voltage v C, is copied unchanged.':
      [['the capacitor voltage v C', 'vC']],
    'Now the chips one by one. The most common is Both sides: do the same operation on the left and on the right, and the equation stays true.':
      [['Now the chips', '@write'], ['The most common', '@write:2'], ['and the equation stays true', '@done:2']],
    'Substitute swaps a symbol for something it equals, like a word for its definition.':
      [['Substitute swaps', '@write'], ['for its definition', '@done']],
    'Expand multiplies a bracket out, and Factor pulls a common piece back into a bracket. Same value, different shape.':
      [['Expand multiplies', '@write'], ['Same value', '@done']],
    'Cancel removes things that add up to zero, or that divide to one.':
      [['Cancel removes', '@write'], ['divide to one', '@done']],
    'Calculus takes a derivative, which is a slope, or an integral, which is an area.':
      [['Calculus takes', '@write'], ['which is an area', '@done']],
    'Calc is plain arithmetic, Check puts an answer back in, and Result is the finished formula.':
      [['Calc is plain', '@write'], ['the finished formula', '@done']],
    'A crossed-out term was cancelled. Here plus 2 and minus 2 add up to zero, so both are struck out.':
      [['A crossed-out term', '@write'], ['add up to zero', '@done']],
    'An arrow means a term changes place. Subtract 3 on both sides of 2 x plus 3 equals 11.':
      [['An arrow means', '@write'], ['equals 11', '@done']],
    'Now the symbols. Lowercase v and i are values that change with time, v of t and i of t. Uppercase V and I are constant or average values.':
      [['Now the symbols', '@write'], ['Lowercase v and i', '@write:2'], ['v of t and i of t', '@done:2'], ['Uppercase V and I', ['V', 'I']]],
    'The source voltage V s is what goes in, and the output voltage V o is what comes out.':
      [['The source voltage V s', '@write'], ['what comes out', '@done'], ['the output voltage V o', 'Vo']],
    'A subscript names the component: the inductor voltage v L and inductor current i L, the capacitor voltage v C and capacitor current i C.':
      [['A subscript names', '@write'], ['and inductor current i L', '@done'], ['the capacitor voltage v C', 'vC'], ['capacitor current i C', 'iC']],
    'The duty cycle D is the fraction of time the switch is on. The switching frequency f s is equal to 1 divided by the switching period T s.':
      [['The duty cycle D', '@write'], ['The switching frequency f s', '@done'], ['is equal to 1 divided by', 'fs'], ['the switching period T s', 'Ts']],
    'The time constant tau says how slow a circuit is. And delta x is a change: the end value x 2 minus the start value x 1.':
      [['The time constant tau', '@write'], ['And delta x', '@done'], ['the end value x 2', 'x2'], ['the start value x 1', 'x1']],
    'To sum up: read the chip, follow the colours, a crossed-out term was cancelled, and lowercase means it changes with time.':
      [['To sum up', '@write'], ['read the chip', '@write:2'], ['changes with time', '@done:2']],
    'The resistance R times the current i slides out of the second relation and lands where the resistor voltage v R was.':
      [['The resistance R', 'R'], ['the current i', 'i'], ['the resistor voltage v R', 'vR']],
  },
  'pe-exam/sheet': {
    'In the exam you get a formula sheet. What is tested is not remembering formulas: it is knowing when each one applies, and what every symbol means.':
      [['In the exam', '@write'], ['What is tested', '@write:2'], ['when each one applies', '@done:2']],
    'Start with the basic laws. Ohm\'s law: the voltage V is equal to the current I times the resistance R. And the power P is equal to the voltage V times the current I.':
      [['Start with the basic laws', '@write'], ['Ohm\'s law', '@write:2'], ['And the power P', '@done:2'], ['the current I times', 'I'], ['the resistance R', 'R'], ['And the power P', 'P']],
    'Put Ohm\'s law into the power, and the resistor power P is equal to the current I squared times the resistance R, or the voltage V squared divided by the resistance R.':
      [['Put Ohm\'s law into the power', '@write'], ['or the voltage V squared', '@done'], ['the current I squared', 'I'], ['the voltage V squared', 'V']],
    'In series, resistors R 1 and R 2 add up to the series resistance R s. In parallel, the parallel resistance R p is their product divided by their sum.':
      [['In series', '@write'], ['their product divided', '@done'], ['the series resistance R s', 'Rs'], ['the parallel resistance R p', 'Rp']],
    'The voltage divider: the output voltage V out is equal to resistor R 2, divided by the sum R 1 plus R 2, times the input voltage V in.':
      [['The voltage divider', '@write'], ['times the input voltage', '@done'], ['the output voltage V out', 'Vout'], ['the input voltage V in', 'Vin']],
    'Kirchhoff: the currents i k at a node add up to zero, and the voltages v k around a loop add up to zero.':
      [['Kirchhoff', '@write'], ['around a loop', '@done'], ['the currents i k', 'ik'], ['the voltages v k', 'vk']],
    'Then the two storage components. For a capacitor, the current i is equal to the capacitance C times the derivative of the voltage v with respect to time t.':
      [['Then the two storage components', '@write'], ['For a capacitor', '@write:2'], ['with respect to time t', '@done:2'], ['the capacitance C', 'C']],
    'For an inductor it is the mirror image: the voltage v is equal to the inductance L times the derivative of the current i with respect to time t.':
      [['For an inductor', '@write'], ['the derivative of the current i', '@done'], ['the inductance L', 'L']],
    'Faraday\'s law: the induced voltage e is equal to minus the number of turns N, times the rate of change of the magnetic flux Phi. The minus sign is Lenz: it opposes the change.':
      [['Faraday\'s law', '@write'], ['the magnetic flux Phi', '@done'], ['the number of turns N', 'N'], ['the magnetic flux Phi', 'Φ']],
    'R C charging: the capacitor voltage v C is equal to the source voltage V s, times 1 minus e to the minus t over tau. The time constant tau is the resistance R times the capacitance C.':
      [['R C charging', '@write'], ['the capacitor voltage v C', '@write:2'], ['The time constant tau', '@done:2'], ['the source voltage V s', 'Vs'], ['The time constant tau', 'τ'], ['the capacitance C', 'C']],
    'R L charging: the current i rises the same way towards the source voltage V s divided by the resistance R, and the time constant tau is the inductance L divided by the resistance R.':
      [['R L charging', '@write'], ['the time constant tau', '@done'], ['the inductance L', 'L']],
    'Switching: the switching frequency f s is equal to 1 divided by the switching period T s. The on-time t on is the duty cycle D times T s, and the off-time t off is 1 minus D, times T s.':
      [['Switching', '@write'], ['the switching frequency f s', '@write:2'], ['the off-time t off', '@done:2'], ['the switching period T s', 'Ts'], ['The on-time t on', 'ton'], ['the off-time t off', 'toff']],
    'Volt-second balance: the integral of the inductor voltage v L over one period T s is zero. Amp-second balance: the same for the capacitor current i C. Both hold only in steady state.':
      [['Volt-second balance', '@write'], ['the capacitor current i C', '@done'], ['the inductor voltage v L', 'vL'], ['the capacitor current i C', 'iC']],
    'The two converter results. A buck: the output voltage V o is equal to the duty cycle D times the source voltage V s. A boost: the output voltage V o is the source voltage V s divided by 1 minus D.':
      [['The two converter results', '@write'], ['divided by 1 minus D', '@done'], ['the duty cycle D', 'D'], ['the source voltage V s', 'Vs']],
    'And the currents: in a buck the output current I o is equal to the inductor current I L; in a boost it is the inductor current I L times 1 minus D.':
      [['And the currents', '@write'], ['times 1 minus D', '@done'], ['the output current I o', 'Io'], ['the inductor current I L', 'IL']],
    'Some numbers are not on the sheet, so learn them. The knee voltage of a silicon diode is 0.7 volts, and of germanium 0.3 volts.':
      [['Some numbers are not on the sheet', '@write'], ['The knee voltage', '@write:2'], ['0.3 volts', '@done:2'], ['0.7 volts', '0.7'], ['0.3 volts', '0.3']],
    'The reverse leakage current is below 20 microamps for silicon and below 50 microamps for germanium, and common diodes break down at 20 to 30 volts.':
      [['The reverse leakage current', '@write'], ['20 to 30 volts', '@done']],
    'Mains is 220 to 240 volts at 50 hertz in Europe, and 110 to 120 volts at 60 hertz in the U S.':
      [['Mains is', '@write'], ['in the U S', '@done']],
    'A practical converter output keeps a ripple of 1 to 3 percent, and wide-bandgap materials have a bandgap 2 to 3 times that of silicon.':
      [['A practical converter', '@write'], ['that of silicon', '@done']],
    'Before the exam, go through the sheet line by line and answer two questions for each: when does it apply, and what is every symbol?':
      [['Before the exam', '@write'], ['two questions', '@write:2'], ['what is every symbol', '@done:2']],
  },
};
