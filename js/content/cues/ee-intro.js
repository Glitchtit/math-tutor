// Pre-scripted lecture highlights for ee-intro (format: js/content/cues.js).
export default {
  'ee-intro/kirchhoff': {
    'Welcome to circuits. Every resistive circuit you will analyse rests on just three laws, and each of them is an equation. That is where your algebra pays off.':
      [['three laws', '@write:2'], ['pays off', '@done:2']],
    'First, Ohm\'s law. The voltage v across a resistor is equal to its resistance R, times the current i through it.':
      [['The voltage', 'v'], ['its resistance', 'R'], ['the current', 'i'], ['The voltage', '@write:2'], ['the current', '@done:2']],
    'Second, Kirchhoff\'s voltage law, K V L. Walk around any closed loop and add up the voltages v k: they sum to zero.':
      [['the voltages', 'vk'], ['zero', '0'], ['Walk around', '@write:2'], ['zero', '@done:2']],
    'Third, Kirchhoff\'s current law, K C L. The currents i k leaving any node sum to zero. What flows in must flow out.':
      [['The currents i k leaving', 'ik'], ['zero', '0'], ['current law', '@write:2'], ['zero', '@done:2']],
    'Let us put them together. Here a source voltage E drives two resistors, resistor R 1 and resistor R 2, in series, with one current i round the loop. We want that current i, and the voltage v 2 across resistor R 2.':
      [['source voltage E', 'fig:E'], ['resistor R 1', 'fig:R₁'], ['resistor R 2', 'fig:R₂'], ['current i', 'fig:i'], ['voltage v 2', 'fig:v₂'], ['Let us put', '@draw']],
    'K V L says the source voltage E is equal to the two voltage drops, v 1 and v 2, added together. Ohm writes each drop as its resistance, R 1 or R 2, times the current i, the same current in both, because the resistors are in series.':
      [['added', ['v1', 'v2']], ['its resistance, R 1 or R 2', ['R1', 'R2']], ['the current i, the same current', 'i'], ['the two', '@done:1'], ['added', '@done:2']],
    'Both terms on the right contain the current i. Take the current i out as a common factor.':
      [['out as a common factor', 'i']],
    'The second current i slides over and merges with the first one, outside a bracket holding resistor R 1 plus resistor R 2.':
      [['a bracket holding', ['R1', 'R2']]],
    'Divide both sides by resistor R 1 plus resistor R 2, the total resistance. That leaves the current i alone on the right.':
      [['resistor R 1 plus resistor R 2', ['R1', 'R2']], ['leaves the current', 'i']],
    'The bracket, resistor R 1 plus resistor R 2, leaves the right side and drops underneath the source voltage E, as the denominator.':
      [['The bracket', ['R1', 'R2']], ['underneath the source voltage', 'E']],
    'Now read the equation from right to left. Swapping the sides changes nothing, but it puts the unknown current i first.':
      [['the unknown', 'i']],
    'The current i crosses to the left side. So the current i is equal to the source voltage E, divided by resistor R 1 plus resistor R 2.':
      [['The current i crosses', 'i'], ['the source voltage E, divided by resistor R 1 plus resistor R 2', ['E', 'R1', 'R2']]],
    'Now the voltage v 2 across resistor R 2. Ohm says the voltage v 2 is resistor R 2 times the current i, and we know that current, so substitute it.':
      [['the voltage v 2 across resistor R 2', 'v2'], ['resistor R 2 times the current i', 'R2 i'], ['we know that current', 'i#2']],
    'Tidy it up: the voltage v 2 is equal to resistor R 2, divided by resistor R 1 plus resistor R 2, times the source voltage E. This is the voltage divider.':
      [['voltage v 2', 'v2'], ['resistor R 2, divided', 'R2#1'], ['resistor R 1 plus resistor R 2', ['R1', 'R2#2']], ['times the source voltage', 'E']],
    'Resistor R 2 gets its share of the source voltage E: its own resistance R 2, divided by the total, R 1 plus R 2. The larger resistor takes the larger share.':
      [['source voltage', 'E'], ['its own resistance', 'R2#1'], ['divided by the total', ['R1', 'R2#2']]],
    'Now with numbers: the source voltage E is 9 volts, resistor R 1 is 1 kilo-ohm, resistor R 2 is 2 kilo-ohms. First the current i, using base units: ohms, not kilo-ohms.':
      [['E is 9', ['E', '9']], ['resistor R 1 is', 'R1'], ['resistor R 2 is', 'R2'], ['resistor R 1 is', '@done:1'], ['resistor R 2 is', '@done:2'], ['ohms, not', '@done:3'], ['ohms, not', ['1000', '2000']]],
    '9 divided by 3000 is 0.003 amperes, which is 3 milliamps.':
      [['3000', '3000'], ['0.003', '0.003'], ['3 milliamps', '3']],
    'Now the divider formula. In a ratio the kilo-ohms cancel, so we can simply use 1 and 2.':
      [['use 1', '1'], ['and 2', '2']],
    '1 plus 2 is 3, and two thirds of 9 volts is 6 volts.':
      [['is 3', '3'], ['6 volts', '6']],
    'Check with K V L. Resistor R 1 takes 1000 times 0.003, which is 3 volts. 3 plus 6 is 9 volts: the full source voltage E. It works.':
      [['Resistor R 1 takes', 'R1'], ['1000 times 0.003', ['1000', '0.003']], ['9 volts', '9'], ['the full source', 'E']],
    'Here is the divider as a graph: the output voltage v 2 as resistor R 2 grows, with the source voltage E at 12 volts and resistor R 1 at 220 ohms.':
      [['the output voltage', 'v2'], ['resistor R 2 grows', 'R2'], ['the source voltage E at', 'E'], ['resistor R 1 at', 'R1']],
    'Make resistor R 1 bigger. Now resistor R 1 takes a larger share, so the curve rises more slowly.':
      [['Make resistor R 1 bigger', 'R1']],
    'Double the source voltage E to 24 volts, and every output voltage v 2 doubles. The divider always hands out a fraction of the source voltage E.':
      [['Double the source', 'E']],
    'One point worth remembering: when resistor R 2 is equal to resistor R 1, the output voltage v 2 is exactly half the source voltage E.':
      [['resistor R 2 is equal to resistor R 1', ['R2', 'R1']], ['the output', 'v2'], ['half the source', 'E'], ['One point', '@write'], ['the output', '@done:1']],
    'Bigger networks give many equations at once. Node analysis turns them into a linear system: the conductance matrix G, times the vector of node voltages v, is equal to the vector of source currents i.':
      [['the conductance matrix G', 'G'], ['the vector of node voltages', 'v'], ['the vector of source currents', 'i'], ['Node analysis', '@write'], ['system', '@write:2'], ['is equal to', '@done:2']],
    'Right: resistor R 2 takes two thirds of the source voltage E, and two thirds of 12 is 8 volts.':
      [['resistor R 2 takes', 'R2']],
    'To sum up: Ohm, K V L and K C L give the equations, and the voltage divider is the first formula they produce.':
      [['the voltage divider', 'v2'], ['K C L', '@write:2'], ['the voltage divider', '@done:2']],
  },
  'ee-intro/rc-transient': {
    'Here is a circuit with a capacitor in it: a source E, a switch, a resistor R and a capacitor C in series. Close the switch, and the capacitor voltage v does not jump. It creeps up. That creep is the solution of a differential equation, exactly the kind you met in module 15.':
      [['a source E', 'fig:E'], ['a switch', 'fig:t=0'], ['a resistor R', 'fig:R'], ['a capacitor C', 'fig:C'], ['the capacitor voltage v', 'fig:v'], ['Here is a circuit', '@draw']],
    'The capacitor law: the instantaneous current i is equal to the capacitance C, times the derivative of the instantaneous voltage v with respect to time t. A capacitor only passes a current i while its voltage v is changing.':
      [['the instantaneous current', 'i'], ['the capacitance C', 'C'], ['the derivative of', ['d', 'v', 't']], ['law', '@write:2'], ['the derivative', '@done:2']],
    'Now K V L round this loop. The resistor drop is the resistance R times the current i. With the capacitor law, that is R C, times the derivative of the capacitor voltage v with respect to time t. Add the capacitor voltage v, and together they equal the source voltage E. The capacitor starts empty, so the capacitor voltage v at time 0 is 0.':
      [['The resistor drop', 'fig:R'], ['that is R C', 'RC'], ['Add the capacitor voltage v', 'v#2'], ['the source voltage E', 'E'], ['the capacitor voltage v at time 0', 'v#3'], ['the resistance R times', '@write:2'], ['The capacitor starts', '@done:2']],
    'This is a separable first-order equation. Let us solve it one step at a time. First, subtract the capacitor voltage v from both sides.':
      [['subtract the capacitor voltage', 'v#2'], ['Let us solve', '@write:2'], ['First, subtract', '@done:2']],
    'Next, divide both sides by R C, so the derivative of the capacitor voltage v stands alone.':
      [['by R C', 'RC']],
    'Separate the variables: multiply both sides by d t, divided by the source voltage E minus the capacitor voltage v. Now every voltage v is on the left and every time t is on the right.':
      [['every voltage v', 'v'], ['every time t', 't']],
    'Before integrating, look at the left side. d v, divided by the source voltage E minus the capacitor voltage v, is the same as 1 over that difference, times d v: dividing by something is multiplying by 1 over it. That is where the 1 comes from. The right side works the same way.':
      [['where the 1 comes from', '1#1']],
    'Do the easy side first. The resistance R and the capacitance C do not change with time, so 1 over R C is a constant, and its integral is the time t, divided by R C. The constants from both sides are collected into one constant, K.':
      [['one constant, K', 'K']],
    'For the left side, give the inside a name: u is equal to the source voltage E minus the capacitor voltage v. When the capacitor voltage v grows by a little bit, u shrinks by the same amount, so d v is equal to minus d u.':
      [['u is equal to', 'u']],
    'Put the source voltage E minus the capacitor voltage v back in place of u. The minus in front is the one that came from d v being equal to minus d u.':
      [['the source voltage E minus the capacitor voltage v back', ['E', 'v']]],
    'To get rid of the natural log, take e to the power of both sides. The sides are equal, so e to the power of each side is equal too.':
      [['take e', 'e']],
    'On the left, e to the power of the natural log undoes the log. What is left is the absolute value of the source voltage E minus the capacitor voltage v.':
      [['absolute value of the source voltage E minus the capacitor voltage v', ['∣', 'E', 'v']]],
    'An absolute value equal to a number means the inside is that number, or minus that number. So the source voltage E minus the capacitor voltage v is plus or minus e to the minus K, times the exponential.':
      [['plus or minus', '±']],
    'Plus or minus e to the minus K is just one unknown number. Call it A.':
      [['Call it A', 'A']],
    'Now find A from the initial condition. Put the time t equal to 0 everywhere.':
      [['the time t equal to 0', '0']],
    'Minus 0 over R C is 0, and e to the 0 is 1.':
      [['is 1', '1']],
    'A times 1 is A.':
      [['is A', 'A']],
    'The capacitor starts empty: its voltage v at time 0 is 0.':
      [['its voltage v at time 0', 'v']],
    'The source voltage E minus 0 is just that voltage. So the constant A is equal to the source voltage E.':
      [['the constant A', 'A'], ['the source voltage E', 'E']],
    'Put it back into the solution: A is equal to the source voltage E.':
      [['A is equal to the source voltage', ['A', 'E#2']]],
    'Add the capacitor voltage v to both sides. That cancels the capacitor voltage v subtracted on the left.':
      [['the capacitor voltage v subtracted', 'v']],
    'Subtract the source voltage E times e to the minus t over R C from both sides, to leave the capacitor voltage v alone.':
      [['Subtract the source voltage E times e', ['E#2', 'e']], ['leave the capacitor voltage v alone', 'v']],
    'Both terms on the left contain the source voltage E, but the first one is the source voltage E on its own. Write it as the source voltage E times 1: multiplying by 1 changes nothing.':
      [['the source voltage E on its own', 'E#1'], ['the source voltage E times 1', '1']],
    'Now take out the common factor, the source voltage E. What is left in the bracket is 1 minus e to the minus t over R C.':
      [['the bracket', ['1', 'e']]],
    'As the time t grows, e to the minus t over R C dies away, and the capacitor voltage v approaches the source voltage E.':
      [['the time t grows', '∞'], ['dies away', '0'], ['approaches the source voltage', ['v', 'E']], ['As the time t grows', '@write'], ['dies away', '@done:1']],
    'The product R C is the time constant, tau. After one time constant tau, the capacitor voltage v has reached 1 minus e to the minus 1, about 63 percent of the source voltage E.':
      [['the time constant, tau', 'τ'], ['about 63 percent', '0.63'], ['is the time', '@write:2'], ['about 63', '@done:2']],
    'Now with numbers: the source voltage E is 5 volts, the resistance R is 1 kilo-ohm and the capacitance C is 2 millifarads. The time constant tau is 1000 times 0.002, which is 2 seconds. Ohms times farads gives seconds.':
      [['constant tau is', 'τ'], ['1000 times 0.002', ['1000', '0.002']], ['2 seconds', '2'], ['kilo-ohm', '@done:1'], ['The time', '@done:2'], ['is 1000', '@done:3']],
    'e to the minus 1 is about 0.368. 5 times 1 minus 0.368 gives about 3.16 volts: 63 percent of 5 volts, as promised.':
      [['about 0.368', '0.3679'], ['3.16 volts', '3.16']],
    'Check it in the circuit equation. R C times the derivative of the capacitor voltage v, plus the capacitor voltage v, gives 1.839 plus 3.161, which is 5 volts, the source voltage E. The solution works.':
      [['R C times the derivative of the capacitor voltage', ['RC', 'v′']], ['1.839', '1.839'], ['3.161', '3.161'], ['5 volts', '5.000']],
    'Here is the step response, computed numerically and compared with our formula. Try the resistance R and capacitance C sliders: a bigger product R C means a slower climb.':
      [['the resistance R and capacitance C sliders', ['R', 'C']], ['product R C', 'RC']],
    'Right: 2000 ohms times 500 microfarads, which is 500 millionths of a farad, gives exactly 1 second.':
      [['500 microfarads', '500']],
    'To sum up: K V L plus the capacitor law gives a first-order equation, and its solution, the capacitor voltage v, climbs towards the source voltage E, with the time constant tau, R C.':
      [['towards the source voltage E', 'E'], ['time constant tau, R C', ['τ', 'RC']], ['and its solution', '@write:2'], ['time constant tau, R C', '@done:2']],
  },
  'ee-intro/phasors': {
    'In AC circuits every voltage and current is a sinusoid. Differential equations full of sines and cosines are painful, so engineers found a shortcut: phasors. They turn the calculus into plain complex-number algebra.':
      [['a sinusoid', '@write:2'], ['a shortcut', '@done:2']],
    'A sinusoid has three numbers: the amplitude V m, the angular frequency omega, and the phase phi.':
      [['V m', 'Vm'], ['omega', 'ω'], ['phi', 'φ'], ['has three', '@write:2'], ['omega', '@done:2']],
    'By Euler\'s formula, this cosine is the real part of a complex number: the amplitude V m, times e to the j, omega t plus phi, with the same angular frequency omega and phase phi.':
      [['the real part', 'Re'], ['By Euler\'s', '@write'], ['times e', '@done:1']],
    'Here is that complex number drawn as an arrow as long as the amplitude V m, starting at the phase angle phi and spinning round at the angular speed omega. The dashed line drops its tip straight down onto the real axis. That shadow slides back and forth, and the right-hand graph traces it against time t: it is the cosine, the voltage v of t.':
      [['as long as the amplitude', 'Vm'], ['angle phi', 'φ'], ['speed omega', 'ω']],
    'All signals in a circuit spin at the same angular frequency omega, so we drop that common factor e to the j omega t. What is left is the phasor V: an amplitude V m and an angle phi.':
      [['an amplitude', 'Vm'], ['an angle', ['∠', 'φ']], ['What is left', '@write'], ['is the phasor', '@write:2'], ['an amplitude', '@done:2']],
    'They spin at the same angular speed omega, so the shape of the triangle never changes. Adding two sinusoids of the same frequency is just adding their arrows, V 1 plus V 2.':
      [['adding their arrows', ['V1', 'V2']], ['Adding two sinusoids', '@write'], ['is just', '@done:1']],
    'Differentiation becomes even easier: taking the derivative with respect to time t of a phasor signal just multiplies it by j omega, j times the angular frequency omega. That is why AC analysis needs no differential equations at all.':
      [['the derivative with respect to time', ['d', 't']], ['j omega', 'jω'], ['easier', '@write:2']],
    'For our two phasors, phasor V 2 is 0.8 times the cosine of 60 degrees plus j times the sine of 60 degrees, which is 0.4 plus 0.693 j.':
      [['phasor V 2', 'V2'], ['0.4 plus 0.693 j', ['0.4', '0.693']], ['phasors', '@done:1'], ['which is', '@done:2']],
    'Add phasor V 1, which is just 1, and the sum V is 1.4 plus 0.693 j: amplitude about 1.56, phase about 26 degrees.':
      [['just 1', '1'], ['is 1.4', '1.4'], ['Add phasor V 1', '@write'], ['about 1.56', '@done:1']],
    'To sum up: a sinusoid is a rotating arrow, the phasor V m angle phi is that arrow frozen, sums are arrow sums, and the derivative is multiplication by j omega.':
      [['j omega', 'jω'], ['a sinusoid', '@write:2'], ['j omega', '@done:2']],
  },
};
