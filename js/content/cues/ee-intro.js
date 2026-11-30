// Pre-scripted lecture highlights for ee-intro (format: js/content/cues.js).
export default {
  'ee-intro/kirchhoff': {
    'Welcome to circuits. Every resistive circuit you will analyse rests on just three laws, and each of them is an equation. That is where your algebra pays off.':
      [['three laws', '@write:2'], ['pays off', '@done:2']],
    'First, Ohm\'s law. The voltage across a resistor is its resistance times the current through it.':
      [['The voltage', 'v'], ['its resistance', 'R'], ['the current', 'i'], ['The voltage', '@write:2'], ['the current', '@done:2']],
    'Second, Kirchhoff\'s voltage law, K V L. Walk around any closed loop and add up the voltages: they sum to zero.':
      [['the voltages', 'vk'], ['zero', '0'], ['Walk around', '@write:2'], ['zero', '@done:2']],
    'Third, Kirchhoff\'s current law, K C L. The currents leaving any node sum to zero. What flows in must flow out.':
      [['The currents leaving', 'ik'], ['zero', '0'], ['current law', '@write:2'], ['zero', '@done:2']],
    'Let us put them together. Here a source E drives two resistors, R 1 and R 2, in series, with one current i round the loop. We want that current, and the voltage v 2 across R 2.':
      [['source E', 'fig:E'], ['R 1', 'fig:R₁'], ['R 2', 'fig:R₂'], ['current i', 'fig:i'], ['v 2', 'fig:v₂'], ['Let us put', '@draw']],
    'K V L says E equals the two voltage drops added. Ohm writes each drop as resistance times current, and it is the same current i in both, because the resistors are in series.':
      [['added', ['v1', 'v2']], ['resistance times current', ['R1', 'R2']], ['same current i', 'i'], ['the two', '@done:1'], ['added', '@done:2']],
    'Both terms on the right contain i. Take out the common factor i.':
      [['common factor i', 'i']],
    'The second i slides over and merges with the first one, outside a bracket holding R 1 plus R 2.':
      [['a bracket holding', ['R1', 'R2']]],
    'Divide both sides by R 1 plus R 2, the total resistance. That leaves i alone on the right.':
      [['R 1 plus R 2', ['R1', 'R2']], ['leaves i', 'i']],
    'The bracket R 1 plus R 2 leaves the right side and drops underneath E, as the denominator.':
      [['The bracket', ['R1', 'R2']], ['underneath E', 'E']],
    'Now read the equation from right to left. Swapping the sides changes nothing, but it puts the unknown first.':
      [['the unknown', 'i']],
    'The i crosses to the left side. So i equals E over R 1 plus R 2.':
      [['The i crosses', 'i'], ['E over R 1 plus R 2', ['E', 'R1', 'R2']]],
    'Now the voltage across R 2. Ohm says it is R 2 times i, and we know i, so substitute it.':
      [['the voltage across R 2', 'v2'], ['R 2 times i', 'R2 i'], ['we know i', 'i#2']],
    'Tidy it up: v 2 equals R 2 over R 1 plus R 2, times E. This is the voltage divider.':
      [['v 2', 'v2'], ['R 2 over', 'R2#1'], ['R 1 plus R 2', ['R1', 'R2#2']], ['times E', 'E']],
    'R 2 gets its share of the source voltage: its own resistance over the total. The larger resistor takes the larger share.':
      [['source voltage', 'E'], ['its own resistance', 'R2#1'], ['over the total', ['R1', 'R2#2']]],
    'Now with numbers: E is 9 volts, R 1 is 1 kilo-ohm, R 2 is 2 kilo-ohms. First the current, using base units: ohms, not kilo-ohms.':
      [['E is 9', ['E', '9']], ['R 1 is', 'R1'], ['R 2 is', 'R2'], ['R 1 is', '@done:1'], ['R 2 is', '@done:2'], ['ohms, not', '@done:3'], ['ohms, not', ['1000', '2000']]],
    '9 divided by 3000 is 0.003 amperes, which is 3 milliamps.':
      [['3000', '3000'], ['0.003', '0.003'], ['3 milliamps', '3']],
    'Now the divider formula. In a ratio the kilo-ohms cancel, so we can simply use 1 and 2.':
      [['use 1', '1'], ['and 2', '2']],
    '1 plus 2 is 3, and two thirds of 9 volts is 6 volts.':
      [['is 3', '3'], ['6 volts', '6']],
    'Check with K V L. R 1 takes 1000 times 0.003, which is 3 volts. 3 plus 6 is 9 volts: the full source. It works.':
      [['R 1 takes', 'R1'], ['1000 times 0.003', ['1000', '0.003']], ['9 volts', '9'], ['the full source', 'E']],
    'Here is the divider as a graph: the output voltage as R 2 grows, with E at 12 volts and R 1 at 220 ohms.':
      [['the output voltage', 'v2'], ['R 2 grows', 'R2'], ['E at', 'E'], ['R 1 at', 'R1']],
    'Make R 1 bigger. Now R 1 takes a larger share, so the curve rises more slowly.':
      [['Make R 1 bigger', 'R1']],
    'Double the source to 24 volts, and every output voltage doubles. The divider always hands out a fraction of E.':
      [['Double the source', 'E']],
    'One point worth remembering: when R 2 equals R 1, the output is exactly half the source.':
      [['R 2 equals R 1', ['R2', 'R1']], ['the output', 'v2'], ['half the source', 'E'], ['One point', '@write'], ['the output', '@done:1']],
    'Bigger networks give many equations at once. Node analysis turns them into a linear system, G times v equals i.':
      [['G times', 'G'], ['v equals', 'v'], ['equals i', 'i'], ['Node analysis', '@write'], ['system', '@write:2'], ['equals i', '@done:2']],
    'Right: R 2 takes two thirds of the source, and two thirds of 12 is 8 volts.':
      [['R 2 takes', 'R2']],
    'To sum up: Ohm, K V L and K C L give the equations, and the voltage divider is the first formula they produce.':
      [['the voltage divider', 'v2'], ['K C L', '@write:2'], ['the voltage divider', '@done:2']],
  },
  'ee-intro/rc-transient': {
    'Here is a circuit with a capacitor in it: a source E, a switch, a resistor R and a capacitor C in series. Close the switch, and the capacitor voltage v does not jump. It creeps up. That creep is the solution of a differential equation, exactly the kind you met in module 15.':
      [['a source E', 'fig:E'], ['a switch', 'fig:t=0'], ['a resistor R', 'fig:R'], ['a capacitor C', 'fig:C'], ['the capacitor voltage v', 'fig:v'], ['Here is a circuit', '@draw']],
    'The capacitor law: the current is C times the rate of change of the voltage. A capacitor only passes current while its voltage is changing.':
      [['the current', 'i'], ['C times', 'C'], ['the rate of change', ['d', 'v', 't']], ['law', '@write:2'], ['the rate', '@done:2']],
    'Now K V L round this loop. The resistor drop is R times i, which is R C times d v by d t. Add the capacitor voltage v, and together they equal the source E. The capacitor starts empty, so v of 0 is 0.':
      [['The resistor drop', 'fig:R'], ['which is R C', 'RC'], ['the capacitor voltage v', 'v#2'], ['the source E', 'E'], ['v of 0 is 0', 'v#3'], ['R times i', '@write:2'], ['The capacitor starts', '@done:2']],
    'This is a separable first-order equation. Let us solve it one step at a time. First, subtract v from both sides.':
      [['subtract v', 'v#2'], ['Let us solve', '@write:2'], ['First, subtract', '@done:2']],
    'Next, divide both sides by R C, so the derivative stands alone.':
      [['by R C', 'RC']],
    'Separate the variables: multiply both sides by d t over E minus v. Now every v is on the left and every t is on the right.':
      [['every v', 'v'], ['every t', 't']],
    'Before integrating, look at the left side. d v over E minus v is the same as 1 over E minus v, times d v: dividing by something is multiplying by 1 over it. That is where the 1 comes from. The right side works the same way.':
      [['where the 1 comes from', '1#1']],
    'Do the easy side first. R and C do not change with time, so 1 over R C is a constant, and its integral is t over R C. The constants from both sides are collected into one constant, K.':
      [['one constant, K', 'K']],
    'For the left side, give the inside a name: u equals E minus v. When v grows by a little bit, u shrinks by the same amount, so d v equals minus d u.':
      [['u equals', 'u']],
    'Put E minus v back in place of u. The minus in front is the one that came from d v equals minus d u.':
      [['E minus v back', ['E', 'v']]],
    'To get rid of the natural log, take e to the power of both sides. The sides are equal, so e to the power of each side is equal too.':
      [['take e', 'e']],
    'On the left, e to the power of ln undoes the log. What is left is the absolute value of E minus v.':
      [['absolute value of E minus v', ['∣', 'E', 'v']]],
    'An absolute value equal to a number means the inside is that number, or minus that number. So E minus v is plus or minus e to the minus K, times the exponential.':
      [['plus or minus', '±']],
    'Plus or minus e to the minus K is just one unknown number. Call it A.':
      [['Call it A', 'A']],
    'Now find A from the initial condition. Put t equals 0 everywhere.':
      [['t equals 0', '0']],
    'Minus 0 over R C is 0, and e to the 0 is 1.':
      [['is 1', '1']],
    'A times 1 is A.':
      [['is A', 'A']],
    'The capacitor starts empty: v of 0 is 0.':
      [['v of 0', 'v']],
    'E minus 0 is E. So the constant A equals the source voltage E.':
      [['the constant A', 'A'], ['the source voltage E', 'E']],
    'Put A equals E back into the solution.':
      [['A equals E', ['A', 'E#2']]],
    'Add v to both sides. That cancels the minus v on the left.':
      [['the minus v', 'v']],
    'Subtract E e to the minus t over R C from both sides, to leave v alone.':
      [['Subtract E e', ['E#2', 'e']], ['leave v alone', 'v']],
    'Both terms on the left contain E, but the first one is a lone E. Write it as E times 1: multiplying by 1 changes nothing.':
      [['a lone E', 'E#1'], ['E times 1', '1']],
    'Now take out the common factor E. What is left in the bracket is 1 minus e to the minus t over R C.':
      [['the bracket', ['1', 'e']]],
    'As t grows, e to the minus t over R C dies away, and the voltage approaches E.':
      [['t grows', '∞'], ['dies away', '0'], ['approaches E', ['v', 'E']], ['As t grows', '@write'], ['dies away', '@done:1']],
    'The product R C is the time constant, tau. After one time constant, the capacitor has reached 1 minus e to the minus 1, about 63 percent of E.':
      [['the time constant, tau', 'τ'], ['about 63 percent', '0.63'], ['is the time', '@write:2'], ['about 63', '@done:2']],
    'Now with numbers: 5 volts, 1 kilo-ohm and 2 millifarads. The time constant is 1000 times 0.002, which is 2 seconds. Ohms times farads gives seconds.':
      [['constant is', 'τ'], ['1000 times 0.002', ['1000', '0.002']], ['2 seconds', '2'], ['kilo-ohm', '@done:1'], ['The time', '@done:2'], ['is 1000', '@done:3']],
    'e to the minus 1 is about 0.368. 5 times 1 minus 0.368 gives about 3.16 volts: 63 percent of 5 volts, as promised.':
      [['about 0.368', '0.3679'], ['3.16 volts', '3.16']],
    'Check it in the circuit equation. R C times v dash plus v gives 1.839 plus 3.161, which is 5 volts, the source. The solution works.':
      [['R C times v dash', ['RC', 'v′']], ['1.839', '1.839'], ['3.161', '3.161'], ['5 volts', '5.000']],
    'Here is the step response, computed numerically and compared with our formula. Try the R and C sliders: a bigger product R C means a slower climb.':
      [['the R and C sliders', ['R', 'C']], ['product R C', 'RC']],
    'Right: 2000 ohms times 500 microfarads, which is 500 millionths of a farad, gives exactly 1 second.':
      [['500 microfarads', '500']],
    'To sum up: K V L plus the capacitor law gives a first-order equation, and its solution climbs towards E with time constant R C.':
      [['towards E', 'E'], ['time constant R C', ['τ', 'RC']], ['and its solution', '@write:2'], ['time constant R C', '@done:2']],
  },
  'ee-intro/phasors': {
    'In AC circuits every voltage and current is a sinusoid. Differential equations full of sines and cosines are painful, so engineers found a shortcut: phasors. They turn the calculus into plain complex-number algebra.':
      [['a sinusoid', '@write:2'], ['a shortcut', '@done:2']],
    'A sinusoid has three numbers: the amplitude V m, the angular frequency omega, and the phase phi.':
      [['V m', 'Vm'], ['omega', 'ω'], ['phi', 'φ'], ['has three', '@write:2'], ['omega', '@done:2']],
    'By Euler\'s formula, this cosine is the real part of a complex number: V m times e to the j, omega t plus phi.':
      [['the real part', 'Re'], ['By Euler\'s', '@write'], ['times e', '@done:1']],
    'Here is that complex number drawn as an arrow of length V m, starting at angle phi and spinning round at speed omega. The dashed line drops its tip straight down onto the real axis. That shadow slides back and forth, and the right-hand graph traces it against time: it is the cosine.':
      [['length V m', 'Vm'], ['angle phi', 'φ'], ['speed omega', 'ω']],
    'All signals in a circuit spin at the same omega, so we drop that common factor e to the j omega t. What is left is the phasor: an amplitude and an angle.':
      [['an amplitude', 'Vm'], ['an angle', ['∠', 'φ']], ['What is left', '@write'], ['is the phasor', '@write:2'], ['an amplitude', '@done:2']],
    'They spin at the same speed, so the shape of the triangle never changes. Adding two sinusoids of the same frequency is just adding their arrows.':
      [['adding their arrows', ['V1', 'V2']], ['Adding two sinusoids', '@write'], ['is just', '@done:1']],
    'Differentiation becomes even easier: taking d by d t of a phasor signal just multiplies it by j omega. That is why AC analysis needs no differential equations at all.':
      [['d by d t', ['d', 't']], ['j omega', 'jω'], ['easier', '@write:2']],
    'For our two phasors, V 2 is 0.8 times cos 60 plus j sin 60, which is 0.4 plus 0.693 j.':
      [['V 2', 'V2'], ['0.4 plus 0.693 j', ['0.4', '0.693']], ['phasors', '@done:1'], ['which is', '@done:2']],
    'Add V 1, which is just 1, and the sum is 1.4 plus 0.693 j: amplitude about 1.56, phase about 26 degrees.':
      [['just 1', '1'], ['is 1.4', '1.4'], ['Add V 1', '@write'], ['about 1.56', '@done:1']],
    'To sum up: a sinusoid is a rotating arrow, the phasor is that arrow frozen, sums are arrow sums, and the derivative is multiplication by j omega.':
      [['j omega', 'jω'], ['a sinusoid', '@write:2'], ['j omega', '@done:2']],
  },
};
