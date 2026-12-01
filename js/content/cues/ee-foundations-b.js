// Pre-scripted lecture highlights for ee-foundations, lessons linear-systems, calculus-circuits, logs-db (format: js/content/cues.js).
export default {
  'ee-foundations/linear-systems': {
    'Every circuit with more than one node gives you several equations in several unknowns. By the end of this lesson you can solve this one: the two node voltages of an AC circuit, with complex numbers in a matrix.':
      [['the two node voltages', ['V1', 'V2']], ['several equations', '@write:2'], ['solve this one', '@done:2'], ['the two node voltages', '@write:3'], ['in a matrix', '@done:3']],
    'Start with direct current. Two nodes, a current source at each, and three resistors. The unknowns are the node voltages, voltage 1 and voltage 2.':
      [['Two nodes', '@draw'], ['a current source at each', ['fig:7A', 'fig:6A']], ['three resistors', ['fig:1Ω', 'fig:0.5Ω']], ['voltage 1', ['fig:1']], ['voltage 2', ['fig:2']]],
    'Kirchhoff at each node gives one equation. First: 3 times voltage 1, minus voltage 2, is equal to 7. Second: minus voltage 1, plus 2 times voltage 2, is equal to 6.':
      [['is equal to 7', ['7', 'fig:7A']], ['is equal to 6', ['6', 'fig:6A']], ['gives one equation', '@write:2'], ['plus 2 times voltage 2', '@done:2']],
    'Method one, substitution: get one unknown on its own. Take equation 2 and solve it for voltage 1.':
      [['for voltage 1', 'V1'], ['Take equation 2', '@write:2'], ['solve it', '@done:2']],
    'Add voltage 1 to both sides: minus voltage 1 leaves the left and arrives on the right as plus voltage 1.':
      [['Add voltage 1', 'V1']],
    'Subtract 6 from both sides: the 6 arrives on the left as minus 6.':
      [['Subtract 6', '6']],
    'Put 2 times voltage 2, minus 6, in place of voltage 1 in equation 1. Multiply out, collect the voltage 2 terms, add 18 and divide by 5: voltage 2 is 5 volts.':
      [['voltage 2 is 5', 'V2']],
    'Put voltage 2 equal to 5 back in: voltage 1 is 2 times 5, minus 6, which is 4 volts. Check both equations: 12 minus 5 is 7, and minus 4 plus 10 is 6.':
      [['which is 4 volts', '4'], ['is 7', '7'], ['is 6', '6']],
    '5 takes the place of voltage 2.':
      [['5 takes', '5']],
    'Method two, elimination. Multiply equation 2 by 3, so its voltage 1 term is minus 3 times voltage 1, and add equation 1. Voltage 1 cancels, 5 times voltage 2 is equal to 25, and voltage 2 is 5 volts again. Voltage 1 follows as 4 volts.':
      [['Voltage 1 follows', 'V1'], ['4 volts', '4'], ['Multiply equation 2', '@write:2'], ['so its voltage 1', '@done:2']],
    'Engineers write the system as a matrix times a vector: A x equals b. Each row holds one equation, and row times column gives that equation back.':
      [['A x equals b', ['Y', 'V', 'I']]],
    'Now the general recipe. Multiply the first equation by d and the second by b, subtract, and the y terms cancel. Take out x, and divide by a d minus b c.':
      [['the second by b', 'b'], ['Take out x', 'x'], ['general recipe', '@write:2'], ['and the second', '@done:2']],
    'The two x terms join: x times the bracket a d minus b c.':
      [['The two x terms', 'x']],
    'The same trick gives y. The denominator a d minus b c is the determinant, delta. As a matrix this is the inverse: swap a and d, change the sign of b and c, divide by delta. Cramer says the same: replace a column by the right-hand side.':
      [['gives y', 'y'], ['the determinant, delta', 'Δ'], ['swap a and d', ['a', 'd']], ['sign of b and c', ['b', 'c']], ['the right-hand side', ['p', 'q']]],
    'The two y terms join into one.':
      [['two y terms', 'y']],
    'Our circuit: a is 3, b and c are minus 1, d is 2. The determinant is 6 minus 1, which is 5. And voltage 1 is 2 times 7, plus 6, all divided by 5: 4 volts.':
      [['which is 5', '5'], ['voltage 1 is', 'V1'], ['4 volts', '4'], ['a is 3', '@write:2'], ['d is 2', '@done:2'], ['The determinant', '@write:3'], ['which is 5', '@done:3']],
    'Voltage 2 is 3 times 6, plus 7, all divided by 5: 5 volts. Put both back into both equations: they hold.':
      [['they hold', '✓']],
    'Three nodes give three equations. Here is a ladder of 1 ohm resistors, fed by 4 amps and 2 amps.':
      [['Here is a ladder', '@draw'], ['1 ohm resistors', 'fig:1Ω'], ['4 amps', 'fig:4A'], ['2 amps', 'fig:2A']],
    'Elimination again, one unknown at a time. Double equation 2 and add equation 1: voltage 1 cancels. Then add equation 3: voltage 3 cancels, so 4 times voltage 2 is equal to 8, and voltage 2 is 2 volts.':
      [['4 times voltage 2 is equal to 8', ['4 V2', '8']], ['voltage 2 is 2 volts', 'V2'], ['one unknown', '@write:2'], ['and add equation 1', '@done:2'], ['Then add equation 3', '@write:3'], ['voltage 3 cancels', '@done:3']],
    'Divide both sides by 4: the 4 moves under the 8.':
      [['the 4 moves', '4']],
    'Work back up: equation 3 gives voltage 3 equal to 1 volt, and equation 1 gives voltage 1 equal to 3 volts.':
      [['voltage 1 equal to 3', 'V1']],
    'Check with a matrix times a vector: each row times the column 3, 2, 1 gives back 4, 2 and 0.':
      [['gives back 4', '4']],
    'Now an AC circuit: a 10 amp source, a 1 ohm resistor, an inductor of j 0.5 ohms, and a 0.5 ohm resistor. The admittances are complex, so the matrix is complex.':
      [['Now an AC circuit', '@draw'], ['10 amp source', 'fig:10A'], ['1 ohm resistor', 'fig:1Ω'], ['inductor of j 0.5', 'fig:j0.5Ω'], ['0.5 ohm resistor', 'fig:0.5Ω'], ['The admittances', 'Y']],
    'Write Kirchhoff in matrix form: the admittance matrix Y, times the node voltages V, is equal to the injected currents I. The determinant: multiply out, j squared is minus 1, and delta is 2 minus j 6.':
      [['delta is', 'Δ'], ['minus j 6', 'j 6'], ['in matrix form', '@write:2'], ['The determinant', '@write:3'], ['multiply out', '@done:3']],
    'Cramer for voltage 1: 20 minus j 20, divided by 2 minus j 6. Multiply top and bottom by the conjugate, 2 plus j 6. The bottom becomes 40, and voltage 1 is 4 plus j 2 volts.':
      [['becomes 40', '40'], ['voltage 1 is 4 plus j 2', ['V1', '4', 'j 2']]],
    'Voltage 2 the same way: 3 minus j 1 volts. Check with row 1: it gives back the 10 amps.':
      [['the 10 amps', ['10', 'fig:10A']]],
    'Last tool: a 3 by 3 matrix times a vector, the step behind symmetrical components. The matrix holds 1, a and a squared, where a is 1 at 120 degrees.':
      [['a and a squared', 'a'], ['1 at 120', '1∠12'], ['the step behind', '@write:2'], ['120 degrees', '@done:2']],
    'Row 1 times the column: 0 plus 100 plus 20 is 120 volts. Row 2: a squared times 100 plus a times 20. Multiply out and add: minus 60 minus j 69.28 volts.':
      [['Row 2', 'Vb'], ['minus 60 minus j 69.28', ['60', 'j 69.28']], ['the column', '@write:3'], ['is 120 volts', '@done:3']],
    'Row 3 has a and a squared swapped: minus 60 plus j 69.28 volts. Check: the three phase voltages add up to zero, which is three times the zero-sequence voltage of phase a.':
      [['Row 3', 'Vc'], ['add up to zero', ['Va', 'Vb', 'Vc']], ['the zero-sequence voltage of phase a', 'Va0']],
    'To sum up: eliminate or substitute, use the determinant for 2 by 2, and always check by multiplying back.':
      [['for 2 by 2', 'Δ'], ['use the determinant', '@write:2'], ['and always', '@done:2'], ['check by', '@write:3']],
  },
  'ee-foundations/calculus-circuits': {
    'Inductors and capacitors care about how fast things change. By the end of this lesson you can work out an inductor voltage, the charge on a capacitor, and a whole discharge curve.':
      [['inductor voltage', 'L'], ['the charge', 'q'], ['discharge curve', 'V0'], ['By the end', '@write:2'], ['and a whole', '@done:2']],
    'Here is a capacitor voltage climbing towards 10 volts, with a tangent line touching it. The slope of that tangent is the derivative: how many volts per second the voltage changes right now. Early on it is steep, about 6 volts per second.':
      [['about 6 volts per second', '6.0653']],
    'Slide the touching point later. The curve flattens, and the slope drops to about half a volt per second.':
      [['about half a volt', '0.4979']],
    'Two circuit laws use this slope. An inductor\'s voltage is equal to its inductance L, times the derivative of its current with respect to time. A capacitor\'s current is equal to its capacitance C, times the derivative of its voltage with respect to time. A current rising 3 amperes every second through 0.5 henry gives 1.5 volts.':
      [['its inductance L', 'L'], ['its capacitance C', 'C'], ['gives 1.5 volts', '1.5'], ['An inductor\'s voltage', '@write:2'], ['its voltage', '@done:2'], ['A current rising', '@write:3'], ['through 0.5', '@done:3']],
    'This short table holds every derivative the course needs: constants, powers of t, sine and cosine, and e to the a t. The chain rule is what puts the omega and the a in front.':
      [['the omega', 'ω'], ['the a in front', 'a']],
    'Let us find the inductor voltage for a sinusoidal current: the peak current I m, times the sine of omega t plus theta. Omega is the angular frequency, and theta the phase angle. Put the current into the inductor law.':
      [['the peak current I m, times the sine of omega t plus theta', ['Im', 'ω', 'θ']], ['the inductor law', 'L'], ['sinusoidal current', '@done:1'], ['Put the current', '@write:2']],
    'The current slides inside the derivative: the peak current, times the sine of omega t plus theta.':
      [['the peak current', 'Im']],
    'The peak current does not change with time, so it is a constant factor and comes out in front of the derivative.':
      [['The peak current', 'Im']],
    'The peak current moves out in front, next to the inductance.':
      [['next to the inductance', 'L']],
    'The derivative of omega t plus theta: omega t gives omega, and theta is a constant, so it gives 0. What is left is omega.':
      [['theta is a constant', 'θ'], ['What is left is omega', 'ω']],
    'The order of a product does not matter, so put omega in front. The voltage is omega, times the inductance, times the peak current, times the cosine.':
      [['put omega in front', 'ω'], ['omega, times the inductance, times the peak current', ['ω', 'L', 'Im']]],
    'Omega moves to the front: omega, times the inductance, times the peak current.':
      [['omega moves', 'ω']],
    'Now with numbers: the inductance is 0.2 henry, the peak current is 5 amperes, the angular frequency omega is 100 radians per second, and the phase angle theta is 0.':
      [['the inductance is 0.2', '@write:2'], ['and the phase angle theta', '@done:2'], ['theta is 0', '@write:3']],
    '100 takes the place of omega.':
      [['100 takes', '100']],
    '0.2 takes the place of the inductance.':
      [['0.2 takes', '0.2']],
    'And 5 takes the place of the peak current.':
      [['5 takes', '5']],
    '100 times 0.2 is 20, and 20 times 5 is 100. So the inductor voltage is 100 volts times the cosine of 100 t.':
      [['So the inductor voltage', 'v']],
    'Check it at t equals 0. The current crosses zero at its steepest there, rising 500 amperes per second. 0.2 times 500 is 100 volts: the same answer.':
      [['rising 500', '500'], ['is 100 volts', '100'], ['the same answer', '✓']],
    'Right: 1 ampere peak. Now the other direction. Charge is current added up over time, the area under the current graph. Here 3 milliamps flow for 4 seconds: a rectangle, 3 times 4, which is 12 millicoulombs.':
      [['which is 12', '12']],
    'Now let the current rise as a ramp instead, 6 milliamps per second for 2 seconds. The area becomes a triangle, and it is again 12 millicoulombs.':
      [['again 12', '12']],
    'Let us do that ramp properly with an integral. The charge is the integral of the current from 0 to 2 seconds, with the current equal to 6 t.':
      [['the current equal to 6 t', ['i', '6']], ['The charge is', '@write:2'], ['from 0 to 2', '@done:2']],
    '6 t slides into the integral in place of the current.':
      [['6 t slides', '6']],
    'The antiderivative: raise the power of t by one, to t squared, and divide by the new power, 2. The 6 stays in front.':
      [['the new power, 2', '2'], ['The 6 stays', '6']],
    '6 over 2 is 3, so we have 3 t squared. Then take the value at the upper limit, 2, minus the value at the lower limit, 0.':
      [['3 t squared', '3'], ['lower limit, 0', '0']],
    '2 squared is 4, and 3 times 4 is 12. The lower limit gives 0. So the charge is 12 millicoulombs.':
      [['the charge is 12', '12']],
    'The capacitor started empty, so its voltage is the charge q divided by the capacitance C: 12 millicoulombs divided by 2 millifarads, which is 6 volts.':
      [['which is 6 volts', '6']],
    '12 millicoulombs goes on top in place of the charge.':
      [['12 millicoulombs', '12']],
    'And 2 millifarads goes underneath in place of the capacitance.':
      [['2 millifarads', '2']],
    'Check with geometry: half the base, 2 seconds, times the height, 12 milliamps, is 12 millicoulombs. It matches.':
      [['half the base', 'base'], ['the height', 'height'], ['It matches', '✓']],
    'Your turn: an inductor turns its voltage into current the same way. Integrate, then divide by the inductance.':
      [['divide by the inductance', 'L']],
    'Right: 10 volt seconds divided by 2.5 henry is 4 amperes. Now the most important curve of the course. This capacitor discharges from 10 volts with a time constant tau of 1 second. After one time constant, 37 percent is left: it has gone 63 percent of the way. The dashed curve, charging, has climbed 63 percent.':
      [['time constant tau', 'τ']],
    'Make the time constant 2 seconds. Everything happens twice as slowly. After 5 time constants less than 1 percent is left, and we call the transient finished.':
      [['Make the time constant', 'τ']],
    'How do we know the formula is right? Put it into the circuit equation. First differentiate the starting voltage V 0, times e to the minus t over the time constant R C. The rule for e to the a t brings a, which is minus 1 over the time constant, down in front. Then tidy: the starting voltage times minus 1 over the time constant is minus the starting voltage divided by the time constant.':
      [['minus the starting voltage divided by the time constant', ['V0', 'RC']], ['Put it into', '@done:1'], ['First differentiate', '@write:2'], ['The rule for', '@done:2']],
    'Now put the derivative and the voltage v into the left side of the equation.':
      [['and the voltage v', 'v']],
    'The derivative slides in after the time constant.':
      [['after the time constant', 'RC']],
    'The time constant times something divided by the time constant: the two time constants cancel.':
      [['the two time constants cancel', 'RC']],
    'What is left is a term minus itself, which is 0 for every t. The left side equals the right side, so the formula solves the equation.':
      [['which is 0', '0'], ['the formula solves', '✓']],
    'Now with numbers: the resistance is 10 kilo-ohms, the capacitance is 100 microfarads, and the starting voltage is 12 volts. 10000 times 0.0001 is a time constant of 1 second.':
      [['a time constant', 'τ'], ['of 1 second', '1'], ['the resistance is 10', '@write:2'], ['the starting voltage is 12', '@done:2'], ['12 volts', '@write:3'], ['0.0001 is', '@done:3']],
    '10000 ohms takes the place of the resistance.':
      [['10000 ohms', '10 000']],
    'And 0.0001 farads takes the place of the capacitance.':
      [['0.0001 farads', '0.0001']],
    'At t equals 0 the exponent is 0, and e to the 0 is 1. So the voltage starts at 12 volts.':
      [['starts at 12', '12']],
    'At t equals 1 second, one time constant, e to the minus 1 is about 0.368, and 12 times that is about 4.41 volts.':
      [['about 0.368', '0.3679'], ['about 4.41', '4.41']],
    'Check in the equation: the slope is minus 4.41 volts per second, times the time constant of 1 second, plus 4.41 volts, gives 0.':
      [['times the time constant', 'RC'], ['gives 0', '0']],
    'Your turn: a discharge with new numbers. Find the time constant, the voltages, and check the equation.':
      [['Find the time constant', 'τ']],
    'Right: the time constant is 100 milliseconds, and the curve is finished after half a second. To sum up: the derivative is a slope, the integral is an area, and a first-order circuit decays with e to the minus t over the time constant. In module 11, the Laplace transform turns d by d t into s.':
      [['e to the minus t', 'e'], ['into s', 's'], ['To sum up', '@write:2'], ['and a first-order', '@done:2'], ['circuit decays', '@write:3'], ['the Laplace transform', '@done:3']],
  },
  'ee-foundations/logs-db': {
    'Two questions run through the whole course: how long does a transient take, and how big is a gain? Logarithms answer both. By the end you can solve for a time and read a Bode plot in decibels.':
      [['solve for a time', 't'], ['in decibels', 'GdB'], ['how long does', '@write:2'], ['Logarithms answer', '@done:2'], ['read a Bode plot', '@write:3'], ['in decibels', '@done:3']],
    'Here is e to the a t with a equal to 1. The number e is about 2.718, and e to the t grows faster and faster. At t equals 0 it is always 1.':
      [['with a equal to 1', 'a'], ['about 2.718', '2.7183']],
    'Now make a negative, minus 1. The curve decays towards zero instead. Every transient in this course has this shape.':
      [['make a negative', 'a']],
    'The natural log, l n, undoes e to the power. l n of e to the x is x, and e to the l n of y is y. And since e to the 0 is 1, l n of 1 is 0.':
      [['undoes e', '@write:2'], ['l n of e to the x', '@write:3'], ['And since', '@done:3']],
    'A capacitor discharges as its starting voltage V 0, times e to the minus t over the time constant tau. When does it reach a target voltage V? Set the two equal.':
      [['target voltage V', 'V'], ['When does it', '@write:2'], ['Set the two', '@done:2']],
    'Divide both sides by the starting voltage, so the exponential stands alone.':
      [['by the starting voltage', 'V0']],
    'The starting voltage leaves the left side and drops underneath the target voltage on the right.':
      [['The starting voltage leaves', 'V0']],
    'l n and e cancel: l n of e to the x is x. Only the exponent, minus t over the time constant, is left.':
      [['minus t over the time constant', ['t', 'τ']]],
    'Multiply both sides by minus the time constant. Minus times minus is plus, and the time constant divided by itself is 1, so t stands alone.':
      [['t stands alone', 't']],
    'Minus the time constant moves to the right, in front of the logarithm.':
      [['Minus the time constant', 'τ']],
    'Numbers: from 10 volts down to 1 volt with a time constant of 2 milliseconds. Put the values in; 1 over 10 is 0.1.':
      [['is 0.1', '0.1'], ['2 milliseconds', '@done:1'], ['Put the values', '@write:2'], ['1 over 10', '@done:3']],
    'The time constant becomes 2 milliseconds.':
      [['2 milliseconds', '2']],
    'The target voltage becomes 1.':
      [['becomes 1', '1']],
    'And the starting voltage becomes 10.':
      [['becomes 10', '10']],
    'l n of 0.1 is about minus 2.303. Minus 2 times minus 2.303 is plus 4.61 milliseconds.':
      [['about minus 2.303', '2.3026'], ['plus 4.61', '4.61']],
    'Check: 10 e to the minus 2.303 is 10 times 0.1, which is 1 volt. A fall to one tenth always takes 2.3 time constants.':
      [['10 times 0.1', '0.1'], ['which is 1 volt', '1']],
    'Right: about 6.93 milliseconds. Now base 10. Log 10 undoes 10 to the power: log 10 of 1000 is 3, and of 0.01 is minus 2. One decade is a factor of 10.':
      [['of 1000 is 3', '1000'], ['0.01 is minus 2', '0.01'], ['Now base 10', '@write'], ['Log 10 undoes', '@write:2'], ['and of 0.01', '@done:2'], ['One decade', '@write:3']],
    'Three rules turn products into sums. The log of a product is the sum of the logs, a quotient gives a difference, and a power comes down in front.':
      [['product is the sum', 'ab'], ['comes down in front', 'n'], ['The log of a product', '@write:2'], ['and a power', '@done:2']],
    'Decibels: the voltage gain in decibels is equal to 20 times the log 10 of the gain G. A power ratio uses 10 log 10, because power goes with voltage squared, and the power rule turns the square into a factor 2.':
      [['20 times the log 10', '20'], ['power ratio uses', ['P1', 'P2']], ['the voltage gain', '@write:2'], ['because power goes', '@done:2'], ['the power rule', '@write:3']],
    'An amplifier turns 0.05 volts into 2 volts. The gain is the output voltage divided by the input voltage, and 2 divided by 0.05 is 40.':
      [['is 40', '40'], ['The gain is', '@write:2']],
    '2 volts goes on top.':
      [['2 volts', '2']],
    'And 0.05 volts goes underneath.':
      [['0.05 volts', '0.05']],
    'Put a gain of 40 into 20 times the log 10 of the gain.':
      [['a gain of 40', '40'], ['20 times the log 10 of the gain', '20']],
    '40 takes the place of the gain.':
      [['40 takes', '40']],
    'Write 40 as 4 times 10, and the product rule splits the log into log 10 of 4 plus log 10 of 10.':
      [['as 4 times', '4']],
    'Log 10 of 10 is 1, and log 10 of 4 is about 0.602. 20 times 1.602 is about 32 decibels.':
      [['about 0.602', '0.602'], ['20 times 1.602', '1.602'], ['about 32 decibels', '32.0']],
    'Check: 40 lies between 10 and 100, and 32 decibels lies between 20 and 40. It fits.':
      [['32 decibels lies', '32.0'], ['It fits', '✓']],
    'These values come up all the time: times 10 is 20 decibels, times 2 is about 6, and 0.707 is minus 3 decibels, the corner of a filter.':
      [['is about 6', '6.02'], ['0.707 is', '0.707'], ['minus 3 decibels', '3']],
    'Right: 26 decibels and 20 decibels. Now go back from decibels to a ratio. Divide both sides by 20.':
      [['by 20', '20'], ['Now go back', '@write'], ['Divide both sides', '@write:2']],
    'The 20 leaves the right side and drops underneath the gain in decibels.':
      [['The 20 leaves', '20'], ['the gain in decibels', 'GdB']],
    '10 to the power and log 10 cancel, leaving the gain G.':
      [['leaving the gain G', 'G']],
    'Read it from right to left: the gain G is 10 to a power. That power is the gain in decibels, divided by 20.':
      [['the gain G is 10', 'G']],
    'The gain crosses to the left side.':
      [['The gain crosses', 'G']],
    'Numbers: 26 decibels. 26 over 20 is 1.3, so the gain is 10 to the 1.3.':
      [['so the gain is', 'G'], ['26 decibels', '@write:2'], ['26 over 20', '@write:3'], ['is 1.3', '@done:3']],
    'Split the power: 10 to the 1, times 10 to the 0.3. 10 to the 0.3 is about 2, so the gain is about 19.95.':
      [['is about 2', '1.995'], ['about 19.95', '19.95']],
    'Check: 20 log 10 of 19.95 is 26 decibels again.':
      [['26 decibels again', '26.0']],
    'Right: about 5, about 0.708, and 0.01. Here is a Bode plot. The horizontal axis counts decades of frequency; the vertical axis is the gain in decibels. Flat, minus 3 decibels at the corner, then down 20 decibels every decade.':
      [['decades of frequency', 'ω'], ['the gain in decibels', 'G'], ['minus 3 decibels', '3'], ['at the corner', 'ωc'], ['down 20 decibels', '20']],
    'Move the corner up a decade. The whole curve slides right, but the slope stays minus 20 decibels per decade.':
      [['Move the corner', 'ωc']],
    'Quick check: read a gain two decades above the corner.':
      [['above the corner', 'ωc']],
    'Right: minus 40 decibels, a ratio of 0.01. To sum up: l n solves for a time, 20 log 10 turns a gain into decibels, and 10 to the power of the decibels over 20 turns it back. In control, a gain margin of 6 decibels means the loop gain could double.':
      [['for a time', 't'], ['into decibels', 'GdB'], ['To sum up', '@write'], ['l n solves', '@write:2'], ['turns it back', '@done:2'], ['In control', '@write:3']],
  },
};
