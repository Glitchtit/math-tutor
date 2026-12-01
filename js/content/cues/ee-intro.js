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
    'Let us put them together. Here a source voltage E drives two resistors, resistor 1 and resistor 2, in series, with one current i round the loop. We want that current, and voltage 2, the voltage across resistor 2.':
      [['source voltage E', 'fig:E'], ['resistor 1', 'fig:R₁'], ['resistor 2', 'fig:R₂'], ['current i', 'fig:i'], ['voltage 2', 'fig:v₂'], ['Let us put', '@draw']],
    'K V L says the source voltage E is equal to the two voltage drops added together. Ohm writes each drop as resistance times current, and it is the same current i in both, because the resistors are in series.':
      [['added', ['v1', 'v2']], ['resistance times current', ['R1', 'R2']], ['same current i', 'i'], ['the two', '@done:1'], ['added', '@done:2']],
    'Both terms on the right contain the current i. Take it out as a common factor.':
      [['out as a common factor', 'i']],
    'The second current slides over and merges with the first one, outside a bracket holding resistor 1 plus resistor 2.':
      [['a bracket holding', ['R1', 'R2']]],
    'Divide both sides by resistor 1 plus resistor 2, the total resistance. That leaves the current alone on the right.':
      [['resistor 1 plus resistor 2', ['R1', 'R2']], ['leaves the current', 'i']],
    'The bracket, resistor 1 plus resistor 2, leaves the right side and drops underneath the source voltage, as the denominator.':
      [['The bracket', ['R1', 'R2']], ['underneath the source voltage', 'E']],
    'Now read the equation from right to left. Swapping the sides changes nothing, but it puts the unknown first.':
      [['the unknown', 'i']],
    'The current crosses to the left side. So the current is equal to the source voltage, divided by resistor 1 plus resistor 2.':
      [['The current crosses', 'i'], ['the source voltage, divided by resistor 1 plus resistor 2', ['E', 'R1', 'R2']]],
    'Now the voltage across resistor 2. Ohm says it is resistor 2 times the current, and we know the current, so substitute it.':
      [['the voltage across resistor 2', 'v2'], ['resistor 2 times the current', 'R2 i'], ['we know the current', 'i#2']],
    'Tidy it up: voltage 2 is equal to resistor 2, divided by resistor 1 plus resistor 2, times the source voltage. This is the voltage divider.':
      [['voltage 2', 'v2'], ['resistor 2, divided', 'R2#1'], ['resistor 1 plus resistor 2', ['R1', 'R2#2']], ['times the source voltage', 'E']],
    'Resistor 2 gets its share of the source voltage: its own resistance divided by the total. The larger resistor takes the larger share.':
      [['source voltage', 'E'], ['its own resistance', 'R2#1'], ['divided by the total', ['R1', 'R2#2']]],
    'Now with numbers: the source voltage E is 9 volts, resistor 1 is 1 kilo-ohm, resistor 2 is 2 kilo-ohms. First the current, using base units: ohms, not kilo-ohms.':
      [['E is 9', ['E', '9']], ['resistor 1 is', 'R1'], ['resistor 2 is', 'R2'], ['resistor 1 is', '@done:1'], ['resistor 2 is', '@done:2'], ['ohms, not', '@done:3'], ['ohms, not', ['1000', '2000']]],
    '9 divided by 3000 is 0.003 amperes, which is 3 milliamps.':
      [['3000', '3000'], ['0.003', '0.003'], ['3 milliamps', '3']],
    'Now the divider formula. In a ratio the kilo-ohms cancel, so we can simply use 1 and 2.':
      [['use 1', '1'], ['and 2', '2']],
    '1 plus 2 is 3, and two thirds of 9 volts is 6 volts.':
      [['is 3', '3'], ['6 volts', '6']],
    'Check with K V L. Resistor 1 takes 1000 times 0.003, which is 3 volts. 3 plus 6 is 9 volts: the full source. It works.':
      [['Resistor 1 takes', 'R1'], ['1000 times 0.003', ['1000', '0.003']], ['9 volts', '9'], ['the full source', 'E']],
    'Here is the divider as a graph: the output voltage as resistor 2 grows, with the source voltage at 12 volts and resistor 1 at 220 ohms.':
      [['the output voltage', 'v2'], ['resistor 2 grows', 'R2'], ['the source voltage at', 'E'], ['resistor 1 at', 'R1']],
    'Make resistor 1 bigger. Now resistor 1 takes a larger share, so the curve rises more slowly.':
      [['Make resistor 1 bigger', 'R1']],
    'Double the source to 24 volts, and every output voltage doubles. The divider always hands out a fraction of the source voltage.':
      [['Double the source', 'E']],
    'One point worth remembering: when resistor 2 is equal to resistor 1, the output is exactly half the source.':
      [['resistor 2 is equal to resistor 1', ['R2', 'R1']], ['the output', 'v2'], ['half the source', 'E'], ['One point', '@write'], ['the output', '@done:1']],
    'Bigger networks give many equations at once. Node analysis turns them into a linear system: the conductance matrix G, times the vector of node voltages, is equal to the vector of source currents.':
      [['the conductance matrix G', 'G'], ['the vector of node voltages', 'v'], ['the vector of source currents', 'i'], ['Node analysis', '@write'], ['system', '@write:2'], ['is equal to', '@done:2']],
    'Right: resistor 2 takes two thirds of the source, and two thirds of 12 is 8 volts.':
      [['resistor 2 takes', 'R2']],
    'To sum up: Ohm, K V L and K C L give the equations, and the voltage divider is the first formula they produce.':
      [['the voltage divider', 'v2'], ['K C L', '@write:2'], ['the voltage divider', '@done:2']],
  },
  'ee-intro/rc-transient': {
    'Here is a circuit with a capacitor in it: a source E, a switch, a resistor R and a capacitor C in series. Close the switch, and the capacitor voltage v does not jump. It creeps up. That creep is the solution of a differential equation, exactly the kind you met in module 15.':
      [['a source E', 'fig:E'], ['a switch', 'fig:t=0'], ['a resistor R', 'fig:R'], ['a capacitor C', 'fig:C'], ['the capacitor voltage v', 'fig:v'], ['Here is a circuit', '@draw']],
    'The capacitor law: the instantaneous current i is equal to the capacitance C, times the derivative of the instantaneous voltage with respect to time. A capacitor only passes current while its voltage is changing.':
      [['the instantaneous current', 'i'], ['the capacitance C', 'C'], ['the derivative of', ['d', 'v', 't']], ['law', '@write:2'], ['the derivative', '@done:2']],
    'Now K V L round this loop. The resistor drop is the resistance R times the current. With the capacitor law, that is R C, times the derivative of the capacitor voltage with respect to time. Add the capacitor voltage v, and together they equal the source voltage E. The capacitor starts empty, so the capacitor voltage at time 0 is 0.':
      [['The resistor drop', 'fig:R'], ['that is R C', 'RC'], ['the capacitor voltage v', 'v#2'], ['the source voltage E', 'E'], ['the capacitor voltage at time 0', 'v#3'], ['the resistance R times', '@write:2'], ['The capacitor starts', '@done:2']],
    'This is a separable first-order equation. Let us solve it one step at a time. First, subtract the capacitor voltage v from both sides.':
      [['subtract the capacitor voltage', 'v#2'], ['Let us solve', '@write:2'], ['First, subtract', '@done:2']],
    'Next, divide both sides by R C, so the derivative stands alone.':
      [['by R C', 'RC']],
    'Separate the variables: multiply both sides by d t, divided by the source voltage minus the capacitor voltage. Now every voltage v is on the left and every time t is on the right.':
      [['every voltage v', 'v'], ['every time t', 't']],
    'Before integrating, look at the left side. d v, divided by the source voltage minus the capacitor voltage, is the same as 1 over that difference, times d v: dividing by something is multiplying by 1 over it. That is where the 1 comes from. The right side works the same way.':
      [['where the 1 comes from', '1#1']],
    'Do the easy side first. The resistance and the capacitance do not change with time, so 1 over R C is a constant, and its integral is the time t, divided by R C. The constants from both sides are collected into one constant, K.':
      [['one constant, K', 'K']],
    'For the left side, give the inside a name: u is equal to the source voltage minus the capacitor voltage. When the capacitor voltage grows by a little bit, u shrinks by the same amount, so d v is equal to minus d u.':
      [['u is equal to', 'u']],
    'Put the source voltage minus the capacitor voltage back in place of u. The minus in front is the one that came from d v being equal to minus d u.':
      [['the source voltage minus the capacitor voltage back', ['E', 'v']]],
    'To get rid of the natural log, take e to the power of both sides. The sides are equal, so e to the power of each side is equal too.':
      [['take e', 'e']],
    'On the left, e to the power of the natural log undoes the log. What is left is the absolute value of the source voltage minus the capacitor voltage.':
      [['absolute value of the source voltage minus the capacitor voltage', ['∣', 'E', 'v']]],
    'An absolute value equal to a number means the inside is that number, or minus that number. So the source voltage minus the capacitor voltage is plus or minus e to the minus K, times the exponential.':
      [['plus or minus', '±']],
    'Plus or minus e to the minus K is just one unknown number. Call it A.':
      [['Call it A', 'A']],
    'Now find A from the initial condition. Put the time t equal to 0 everywhere.':
      [['the time t equal to 0', '0']],
    'Minus 0 over R C is 0, and e to the 0 is 1.':
      [['is 1', '1']],
    'A times 1 is A.':
      [['is A', 'A']],
    'The capacitor starts empty: its voltage at time 0 is 0.':
      [['its voltage at time 0', 'v']],
    'The source voltage minus 0 is just the source voltage. So the constant A is equal to the source voltage E.':
      [['the constant A', 'A'], ['the source voltage E', 'E']],
    'Put it back into the solution: A is equal to the source voltage.':
      [['A is equal to the source voltage', ['A', 'E#2']]],
    'Add the capacitor voltage to both sides. That cancels the capacitor voltage subtracted on the left.':
      [['the capacitor voltage subtracted', 'v']],
    'Subtract the source voltage times e to the minus t over R C from both sides, to leave the capacitor voltage alone.':
      [['Subtract the source voltage times e', ['E#2', 'e']], ['leave the capacitor voltage alone', 'v']],
    'Both terms on the left contain the source voltage, but the first one is the source voltage on its own. Write it as the source voltage times 1: multiplying by 1 changes nothing.':
      [['the source voltage on its own', 'E#1'], ['the source voltage times 1', '1']],
    'Now take out the common factor, the source voltage. What is left in the bracket is 1 minus e to the minus t over R C.':
      [['the bracket', ['1', 'e']]],
    'As the time t grows, e to the minus t over R C dies away, and the capacitor voltage approaches the source voltage.':
      [['the time t grows', '∞'], ['dies away', '0'], ['approaches the source voltage', ['v', 'E']], ['As the time t grows', '@write'], ['dies away', '@done:1']],
    'The product R C is the time constant, tau. After one time constant, the capacitor has reached 1 minus e to the minus 1, about 63 percent of the source voltage.':
      [['the time constant, tau', 'τ'], ['about 63 percent', '0.63'], ['is the time', '@write:2'], ['about 63', '@done:2']],
    'Now with numbers: 5 volts, 1 kilo-ohm and 2 millifarads. The time constant is 1000 times 0.002, which is 2 seconds. Ohms times farads gives seconds.':
      [['constant is', 'τ'], ['1000 times 0.002', ['1000', '0.002']], ['2 seconds', '2'], ['kilo-ohm', '@done:1'], ['The time', '@done:2'], ['is 1000', '@done:3']],
    'e to the minus 1 is about 0.368. 5 times 1 minus 0.368 gives about 3.16 volts: 63 percent of 5 volts, as promised.':
      [['about 0.368', '0.3679'], ['3.16 volts', '3.16']],
    'Check it in the circuit equation. R C times the derivative of the capacitor voltage, plus the capacitor voltage, gives 1.839 plus 3.161, which is 5 volts, the source. The solution works.':
      [['R C times the derivative of the capacitor voltage', ['RC', 'v′']], ['1.839', '1.839'], ['3.161', '3.161'], ['5 volts', '5.000']],
    'Here is the step response, computed numerically and compared with our formula. Try the resistance and capacitance sliders: a bigger product R C means a slower climb.':
      [['the resistance and capacitance sliders', ['R', 'C']], ['product R C', 'RC']],
    'Right: 2000 ohms times 500 microfarads, which is 500 millionths of a farad, gives exactly 1 second.':
      [['500 microfarads', '500']],
    'To sum up: K V L plus the capacitor law gives a first-order equation, and its solution climbs towards the source voltage E, with the time constant R C.':
      [['towards the source voltage E', 'E'], ['time constant R C', ['τ', 'RC']], ['and its solution', '@write:2'], ['time constant R C', '@done:2']],
  },
  'ee-intro/phasors': {
    'In AC circuits every voltage and current is a sinusoid. Differential equations full of sines and cosines are painful, so engineers found a shortcut: phasors. They turn the calculus into plain complex-number algebra.':
      [['a sinusoid', '@write:2'], ['a shortcut', '@done:2']],
    'A sinusoid has three numbers: the amplitude V m, the angular frequency omega, and the phase phi.':
      [['V m', 'Vm'], ['omega', 'ω'], ['phi', 'φ'], ['has three', '@write:2'], ['omega', '@done:2']],
    'By Euler\'s formula, this cosine is the real part of a complex number: the amplitude, times e to the j, omega t plus phi.':
      [['the real part', 'Re'], ['By Euler\'s', '@write'], ['times e', '@done:1']],
    'Here is that complex number drawn as an arrow as long as the amplitude, starting at the phase angle phi and spinning round at the angular speed omega. The dashed line drops its tip straight down onto the real axis. That shadow slides back and forth, and the right-hand graph traces it against time: it is the cosine.':
      [['as long as the amplitude', 'Vm'], ['angle phi', 'φ'], ['speed omega', 'ω']],
    'All signals in a circuit spin at the same angular frequency omega, so we drop that common factor e to the j omega t. What is left is the phasor: an amplitude and an angle.':
      [['an amplitude', 'Vm'], ['an angle', ['∠', 'φ']], ['What is left', '@write'], ['is the phasor', '@write:2'], ['an amplitude', '@done:2']],
    'They spin at the same speed, so the shape of the triangle never changes. Adding two sinusoids of the same frequency is just adding their arrows.':
      [['adding their arrows', ['V1', 'V2']], ['Adding two sinusoids', '@write'], ['is just', '@done:1']],
    'Differentiation becomes even easier: taking the derivative with respect to time of a phasor signal just multiplies it by j omega. That is why AC analysis needs no differential equations at all.':
      [['the derivative with respect to time', ['d', 't']], ['j omega', 'jω'], ['easier', '@write:2']],
    'For our two phasors, phasor 2 is 0.8 times the cosine of 60 degrees plus j times the sine of 60 degrees, which is 0.4 plus 0.693 j.':
      [['phasor 2', 'V2'], ['0.4 plus 0.693 j', ['0.4', '0.693']], ['phasors', '@done:1'], ['which is', '@done:2']],
    'Add phasor 1, which is just 1, and the sum is 1.4 plus 0.693 j: amplitude about 1.56, phase about 26 degrees.':
      [['just 1', '1'], ['is 1.4', '1.4'], ['Add phasor 1', '@write'], ['about 1.56', '@done:1']],
    'To sum up: a sinusoid is a rotating arrow, the phasor is that arrow frozen, sums are arrow sums, and the derivative is multiplication by j omega.':
      [['j omega', 'jω'], ['a sinusoid', '@write:2'], ['j omega', '@done:2']],
  },
};
