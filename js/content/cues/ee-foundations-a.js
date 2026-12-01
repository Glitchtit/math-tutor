// Pre-scripted lecture highlights and timing for ee-foundations, part a (format: js/content/cues.js).
export default {
  'ee-foundations/units-algebra': {
    'Here is a heater plugged into the 230 volt mains, rated 1150 watts. By the end of this lesson you will work out the current I that it draws, and its resistance R, yourself, with every step written out.':
      [['230 volt', 'fig:230V'], ['1150 watts', 'fig:1150W'], ['the current', 'fig:I'], ['its resistance', 'fig:R'], ['Here is a heater', '@draw']],
    'Five quantities do all the work. The voltage V, in volts, pushes. The current I, in amperes, flows, and the resistance R, in ohms, opposes it. The power P, in watts, is the voltage V times the current I, and the energy E, in joules, is that power times the time t. Your electricity bill counts the energy E in kilowatt hours.':
      [['voltage V in volts', 'V'], ['current I in amperes', 'A'], ['resistance R in ohms', 'Ω'], ['power P in watts', 'W'], ['energy E in joules', 'J'], ['kilowatt hours', 'kWh']],
    'Real parts carry prefixes: micro is a millionth, milli a thousandth, kilo a thousand, mega a million. The rule is simple: before you calculate, replace each prefix by its power of ten.':
      [['micro is', 'μ'], ['milli', 'm'], ['kilo a thousand', 'k'], ['mega', 'M']],
    'Here is an example: a 2 kilo-ohm resistor R and a 50 microfarad capacitor C. First turn the prefixes into powers of ten.':
      [['a 50 microfarad', '@done:1'], ['First turn', '@done:2'], ['the prefixes', '@write:3'], ['powers of ten', '@done:3']],
    'The kilo becomes 10 to the 3, a thousand.':
      [['The kilo', 'k']],
    'And the micro becomes 10 to the minus 6, a millionth.':
      [['the micro', 'μ']],
    'Their time constant tau is the resistance R times the capacitance C. Substitute both values.':
      [['tau', 'τ'], ['resistance R times the capacitance C', ['R', 'C']]],
    '2 times 10 to the 3 takes the place of the resistance R.':
      [['2 times', '2']],
    'And 50 times 10 to the minus 6 takes the place of the capacitance C.':
      [['50 times', '50']],
    'The 50 slides over next to the 2.':
      [['The 50', '50'], ['the 2', '2']],
    'The plain numbers: 2 times 50 is 100.':
      [['2 times 50', ['2', '50']], ['is 100', '100']],
    '10 to the minus 3 is a thousandth, and 100 thousandths is 0.1. Ohms times farads gives seconds, so the time constant tau is 0.1 seconds.':
      [['100 thousandths', '100'], ['is 0.1', '0.1'], ['so the time constant', 'τ']],
    'Your turn. A 3 kilo-ohm resistor R and a 20 microfarad capacitor C. Same recipe: prefixes first, one step at a time.':
      [['3 kilo-ohm', '3'], ['20 microfarad', '20']],
    'Well done: 60 thousandths of a second. Now the most important skill of this lesson, rearranging a formula. The one rule: do the same operation to both sides. Start with the power P is equal to the voltage V times the current I, and get the current I alone.':
      [['rearranging a formula', '@write'], ['The one rule', '@done:1'], ['Start with the power', '@write:2'], ['times the current I', '@done:2'], ['get the current I alone', 'I']],
    'The current I is multiplied by the voltage V, so divide both sides by the voltage V.':
      [['The current', 'I'], ['multiplied by the voltage', 'V']],
    'On the right, the voltage V divided by the voltage V is 1, and 1 times the current I is just the current I.':
      [['the voltage V divided by the voltage V', 'V'], ['just the current', 'I']],
    'Read it from right to left: the current I is equal to the power P divided by the voltage V.':
      [['the current', 'I'], ['the power P divided by the voltage V', ['P', 'V']]],
    'The current I crosses to the left side. So the current I is equal to the power P divided by the voltage V.':
      [['The current I crosses', 'I']],
    'Now the heater: 1150 watts at 230 volts.':
      [['Now the heater', '@write'], ['230 volts', '@done']],
    '1150 drops into the place of the power P.':
      [['1150 drops', '1150']],
    'And 230 drops into the place of the voltage V.':
      [['230 drops', '230']],
    '1150 divided by 230 is 5. A watt per volt is an ampere, so the heater draws 5 amps.':
      [['1150 divided by 230', ['1150', '230']], ['is 5', '5']],
    'Check: 230 volts times 5 amps is 1150 watts, the rated power P.':
      [['230 volts times 5 amps', ['230', '5']], ['is 1150 watts', '1150'], ['the rated power', '✓']],
    'Your turn. The energy E is equal to the power P times the time t: rearrange it for the time t, then put in a 2 kilowatt heater that used 1.5 kilowatt hours.':
      [['The energy E', 'E'], ['for the time', 't'], ['a 2 kilowatt', '2'], ['1.5 kilowatt', '1.5']],
    'Right: 45 minutes. Now the harder one: the power P is equal to the voltage V squared, divided by the resistance R. We want the resistance R, but it sits under the fraction bar.':
      [['the harder one', '@done:1'], ['the power P is equal', '@write:2'], ['We want the resistance', '@done:2'], ['under the fraction bar', 'R']],
    'The resistance R divides the voltage V squared, and dividing is undone by multiplying. So multiply both sides by the resistance R.':
      [['The resistance R divides', 'R']],
    'On the right, divided by the resistance R and then multiplied by the resistance R is 1. Only the voltage V squared is left.':
      [['Only the voltage V squared', 'V']],
    'Now the resistance R is multiplied by the power P. Divide both sides by the power P.':
      [['Now the resistance', 'R'], ['Divide both sides by the power', 'P']],
    'The power P divided by the power P is 1. So the resistance R is equal to the voltage V squared, divided by the power P.':
      [['The power P divided by the power P', 'P'], ['So the resistance R is equal', 'R']],
    'For the voltage V, go back to this: the power P times the resistance R is equal to the voltage V squared. Read it from right to left.':
      [['For the voltage', 'V']],
    'The voltage V squared crosses to the left side.':
      [['voltage V squared crosses', 'V']],
    'The voltage V is squared, and a square is undone by a square root. Take the square root of both sides.':
      [['The voltage V is squared', 'V']],
    'The square root of the voltage V squared is the voltage V. We keep the positive root, because a voltage size is positive. So the voltage V is equal to the square root of the power P times the resistance R.':
      [['square root of the voltage V squared', 'V'], ['root of the power P times the resistance R', ['P', 'R']]],
    'Now the heater again: 230 volts, 1150 watts. Put them into the formula: the resistance R is equal to the voltage V squared, divided by the power P.':
      [['1150 watts', '@done:1'], ['Put them into', '@done:2'], ['divided by the power', '@done:3']],
    '230 takes the place of the voltage V.':
      [['230 takes', '230']],
    'And 1150 takes the place of the power P.':
      [['1150 takes', '1150']],
    'Square first: 230 squared is 52900.':
      [['230 squared', '230'], ['is 52900', '52 900']],
    '52900 divided by 1150 is 46. The heater has a resistance R of 46 ohms.':
      [['52900 divided by 1150', ['52 900', '1150']], ['is 46', '46'], ['46 ohms', 'Ω']],
    'Check with the other formula: the square root of 1150 times 46 is the square root of 52900, which is 230 volts. Both agree.':
      [['root of 1150 times 46', ['1150', '46']], ['which is 230 volts', '230'], ['Both agree', '✓']],
    'Your turn: the power P is equal to the current I squared, times the resistance R. Solve it for the current I: two operations, one at a time.':
      [['the power P is equal', 'P'], ['for the current', 'I']],
    'Exactly: divide by the resistance R, then take the square root, and the current I is 2 amps. One last habit: check the units. Put them into the formula for the resistance R: the voltage V squared, divided by the power P. Use a watt equals a volt times an ampere, and you get ohms.':
      [['check the units', '@write'], ['Put them', '@done:1'], ['formula for the resistance', '@write:2'], ['you get ohms', '@done:2'], ['a watt equals', 'W'], ['ohms', 'Ω']],
    'Right: that formula gives amperes, so it is the current I, not the voltage V. To sum up: prefixes to powers of ten, one operation on both sides per line, and a units check at the end.':
      [['To sum up', '@done:2'], ['prefixes to powers', '@write:3'], ['at the end', '@done:3']],
  },
  'ee-foundations/trig-ac': {
    'This is the voltage v at your wall socket, written as a function of the time t. By the end of this lesson you can read every number in it: the peak voltage V m, the angular frequency omega, the period T and the phase angle theta.':
      [['at your wall socket', '@write:2'], ['By the end', '@done:2'], ['the peak', '325'], ['the angular frequency', '314']],
    'Angles come in two units. Half a turn is 180 degrees, or pi radians, so to go from degrees to radians you multiply by pi over 180. Convert 60 degrees.':
      [['so to go', '@done:1'], ['from degrees', '@write:2'], ['you multiply', '@done:2'], ['by pi over', '@write:3'], ['Convert 60', '@done:3']],
    'The 60 drops in for the angle in degrees and lands on top of the fraction.':
      [['The 60', '60']],
    'Divide the top and the bottom by 60: 60 over 180 is one third. So 60 degrees is pi over 3 radians.':
      [['60 over 180', ['60', '180']], ['pi over 3', ['π', '3']]],
    'Pi is about 3.1416, and divided by 3 that is about 1.047 radians.':
      [['about 1.047', '1.047']],
    'The way back: multiply radians by 180 degrees over pi. Convert 2 radians.':
      [['over pi', 'π']],
    'The 2 lands on top of the fraction, next to 180 degrees.':
      [['The 2', '2']],
    '2 times 180 is 360 degrees, still over pi.':
      [['is 360', '36 0'], ['still over pi', 'π']],
    '360 divided by 3.1416 is about 114.6 degrees. One radian is about 57 degrees.':
      [['about 114.6', '114. 6']],
    'Your turn: 45 degrees into radians, then 1.2 radians back into degrees.':
      [['45 degrees', '45'], ['1.2 radians', '1.2']],
    'Right: pi over 4, and about 68.75 degrees. Now sine and cosine. An arrow of length 1 turns around the unit circle. Its width, the shadow on the horizontal axis, is the cosine of the angle; its height is the sine. On the right both are traced as the angle grows, and they become two waves.':
      [['cosine of the angle', 'θ']],
    'Right: at 150 degrees the arrow is just as high as at 30 degrees, so the sine is 0.5. Now arrows of any length r. The tip has a width x and a height y, and together with r they form a right triangle. A 3 ohm resistor and a 4 ohm coil make exactly the blue triangle.':
      [['Now arrows', '@draw'], ['any length r', 'fig:r'], ['a width x', 'fig:x'], ['a height y', 'fig:y'], ['3 ohm resistor', 'fig:x=3'], ['4 ohm coil', 'fig:y=4']],
    'First the length, with Pythagoras: r is the square root of x squared plus y squared. Put in x equals 3 and y equals 4.':
      [['r is the', '@done:1'], ['square root', '@done:2'], ['Put in', '@done:3'], ['x equals 3', 'fig:x=3'], ['y equals 4', 'fig:y=4']],
    '3 takes the place of x.':
      [['3 takes', '3']],
    'And 4 takes the place of y.':
      [['4 takes', '4']],
    'Square each leg: 3 squared is 9, and 4 squared is 16.':
      [['is 9', '9'], ['is 16', '16']],
    '9 plus 16 is 25.':
      [['9 plus 16', ['9', '16']], ['is 25', '25']],
    'The square root of 25 is 5. The arrow is 5 long.':
      [['is 5', '5'], ['arrow is 5 long', 'fig:r']],
    'Now the angle. The tangent of theta is the height over the width, y over x, so theta is the arc tangent of y over x.':
      [['so theta', 'θ'], ['tangent of y over x', ['y', 'x']]],
    'The height 4 goes on top.':
      [['The height 4', '4']],
    'And the width 3 goes underneath.':
      [['the width 3', '3']],
    '4 divided by 3 is 1.333.':
      [['4 divided by 3', ['4', '3']], ['is 1.333', '1.333']],
    'The arc tangent of 1.333 is 53.13 degrees. The width is positive, so that is the answer.':
      [['tangent of 1.333', '1.333'], ['is 53.13 degrees', '53.1 3'], ['The width is positive', 'fig:x=3']],
    'Now the trap: the pink arrow, with x equal to minus 3 and the same height 4. Put them into the arc tangent.':
      [['with x equal', '@done:1'], ['Put them into', '@done:2'], ['the arc tangent', '@done:3'], ['x equal to minus 3', 'fig:x=−3'], ['same height 4', 'fig:y=4']],
    '4 goes on top.':
      [['4 goes', '4']],
    'And minus 3 goes underneath.':
      [['minus 3', '− 3']],
    '4 divided by minus 3 is minus 1.333.':
      [['is minus 1.333', '− 1.333']],
    'The calculator says minus 53.13 degrees: an arrow pointing down and to the right. But ours points up and to the left. The arc tangent only returns angles between minus 90 and 90 degrees.':
      [['minus 53.13 degrees', '53.1 3'], ['ours points up and to the left', 'fig:x=−3']],
    'So whenever x is negative, add 180 degrees. That turns the arrow round: 126.87 degrees.':
      [['add 180 degrees', '18 0'], ['126.87 degrees', '126.8 7']],
    'Check: 5 times the cosine of 126.87 degrees is minus 3, and 5 times the sine is 4. That is our arrow.':
      [['cosine of 126.87', '126.8 7'], ['is minus 3', '− 3'], ['the sine is 4', '4'], ['That is our arrow', '✓']],
    'Your turn: an arrow to x equals minus 8, y equals 6. Length, calculator angle, then the correction.':
      [['x equals minus 8', '− 8'], ['y equals 6', '6']],
    'Right: 143.13 degrees. Now let an arrow as long as the peak voltage V m turn steadily, and its shadow is an AC voltage v. It is the peak voltage V m times the cosine of the angular frequency omega times the time t, plus the phase angle theta. The peak voltage V m is the top of the wave. Watch the phase angle theta grow: the wave slides to the left, earlier in time.':
      [['peak voltage V m', 'Vm'], ['angular frequency omega', 'ω'], ['The peak voltage V m is the top', 'Vm'], ['Watch the phase angle theta', 'θ']],
    'The mains is 230 volts r m s. The r m s voltage V r m s is the peak voltage V m divided by root 2, so the peak voltage V m is root 2 times 230.':
      [['The r m s voltage', '@done:1'], ['divided by', '@done:2'], ['so the peak', '@write:3'], ['times 230', '@done:3']],
    '230 takes the place of the r m s voltage V r m s.':
      [['230 takes', '230']],
    'That is 325 volts: the mains swings between plus and minus 325 volts.':
      [['325 volts', '325.3']],
    'The angle turns 2 pi radians every cycle, and there are 50 cycles per second, so the angular frequency omega is 2 pi times 50.':
      [['so the angular frequency omega', 'ω']],
    '50 hertz takes the place of the frequency f.':
      [['50 hertz', '50']],
    '2 pi times 50 is 100 pi, about 314 radians per second.':
      [['about 314', '314.16']],
    'One cycle lasts the period T, 1 over the frequency f.':
      [['the period', 'T'], ['the frequency', 'f']],
    '50 drops in under the 1.':
      [['50 drops', '50']],
    '1 over 50 is 0.02 seconds: 20 milliseconds per cycle. That is every number of our wall socket voltage v.':
      [['is 0.02', '0.02'], ['20 milliseconds', '20']],
    'Your turn: an aircraft supply of 115 volts r m s at 400 hertz.':
      [['115 volts', '115'], ['400 hertz', '400']],
    'Right: the period T is only 2.5 milliseconds. Last idea: leading and lagging. Here a voltage v and a current i at the same frequency. As the current i falls behind in phase, its peaks come later: the current i lags the voltage v. The wave that peaks first leads.':
      [['a voltage v', 'v'], ['a current i', 'i'], ['falls behind in phase', 'θi']],
    'Right: the voltage angle theta v minus the current angle theta i is minus 35 degrees, so the current i leads. To sum up: convert angles with pi over 180, find length and angle with Pythagoras and the arc tangent, add 180 degrees when x is negative, and the angular frequency omega is 2 pi times the frequency f.':
      [['To sum up', '@write:2'], ['add 180 degrees', '@done:2'], ['Pythagoras', 'r'], ['the arc tangent', 'θ'], ['omega is', 'ω']],
  },
  'ee-foundations/complex-numbers': {
    'Every AC voltage, current and impedance in this course is a complex number. By the end of this lesson you can work out this one: a coil in parallel with a capacitor, 50 minus j 25 ohms.':
      [['complex number', '@write:2'], ['work out this one', '@done:2'], ['a coil in parallel', '@write:3'], ['50 minus j 25', ['50#2', 'j 25']]],
    'In electrical engineering the letter i already means current, so the imaginary unit is called j. It has one rule: j squared is minus 1.':
      [['engineering the letter', '@done:2'], ['i already means', '@write:3'], ['so the imaginary', '@done:3'], ['called j', 'j'], ['minus 1', '− 1']],
    'One consequence you will use all the time: 1 over j is minus j, because j times minus j is minus j squared, which is plus 1.':
      [['1 over j', '@write'], ['plus 1', '@done:1']],
    'A complex number x plus j y is a point in the plane: x along the real axis, y up the imaginary axis. Here is 3 plus j 4, drawn as an arrow from the origin.':
      [['is a point', '@draw'], ['the real axis', 'fig:Re'], ['the imaginary axis', 'fig:Im'], ['Here is 3 plus j 4', 'fig:z=3+j4']],
    'The same arrow is also fixed by its length r and its angle phi. This one is 5 long at 53.13 degrees. That is the polar form: 5 at an angle of 53.13 degrees.':
      [['That is the polar', '@write'], ['an angle', '@done:1'], ['its length r', 'fig:r=5'], ['its angle phi', 'fig:φ'], ['angle of 53.13', '5∠53.1']],
    'The conversions come straight from that triangle. Cosine is adjacent over hypotenuse, sine is opposite over hypotenuse. Multiply both sides by r, and swap the sides.':
      [['Cosine is', '@done:1'], ['is adjacent', '@write:2'], ['Multiply both', '@done:2']],
    'r leaves the bottom of x over r and lands in front of cos phi.':
      [['r leaves', 'r']],
    'The same for y: r lands in front of sin phi.':
      [['for y', 'y']],
    'x swaps to the left: x equals r cos phi.':
      [['x swaps', 'x']],
    'And y equals r sin phi.':
      [['y equals', 'y']],
    'The way back. Pythagoras gives r as the square root of x squared plus y squared. Tan phi is sine over cosine, which is y over x. Take the inverse tangent, and when x is negative, add 180 degrees.':
      [['Tan phi', 'φ'], ['y over x', ['y', 'x']], ['add 180 degrees', '18 0']],
    'Sin phi becomes y over r.':
      [['y over r', 'y']],
    'Cos phi becomes x over r. Then the two r cancel.':
      [['x over r', 'x']],
    'Now with numbers: minus 4 plus j 3. The length first.':
      [['Now with numbers', '@write'], ['first', '@done']],
    'Minus 4 goes in for x. Squared, it gives plus 16.':
      [['plus 16', '16']],
    '3 goes in for y, and 3 squared is 9. The square root of 25 is 5.':
      [['3 squared is 9', '9'], ['root of 25', '25'], ['is 5', '5']],
    'The angle: 3 over minus 4 is minus 0.75, and the calculator says minus 36.87 degrees.':
      [['minus 0.75', '− 0.75'], ['minus 36.87', '− 36.8 7']],
    'But look where that angle points: down and to the right, the arrow w. Our number z points up and to the left, exactly the opposite way.':
      [['the arrow w', 'w'], ['Our number z', 'z']],
    'x is negative, so add 180 degrees: 143.13 degrees. Check by going back: 5 cos 143.13 is minus 4, and 5 sin 143.13 is 3. It matches.':
      [['143.13 degrees', '5∠143.']],
    'Your turn: one number to polar form, one back to rectangular form. One step at a time.':
      [['one number to polar', 'z'], ['one back', 'w']],
    'Adding is easiest in rectangular form. Here two impedances in series are added tip to tail: the impedance Z 1, 40 plus j 30, then the impedance Z 2, 10 minus j 50.':
      [['40 plus j 30', '50∠36.'], ['10 minus j 50', '50.99∠']],
    'Real parts with real parts, imaginary with imaginary: 50 minus j 20 ohms. Subtracting works the same way, but the minus sign goes to both parts of the bracket.':
      [['with imaginary', '@done:1'], ['Subtracting works', '@done:2']],
    '10 joins the real part 40.':
      [['real part 40', '40']],
    'j 30 joins the imaginary part, next to minus j 50.':
      [['j 30', 'j 30']],
    'For multiplying we need Euler. E to the j phi is the arrow of length 1 at angle phi: cos phi plus j sin phi. So r at an angle phi is r times e to the j phi.':
      [['we need Euler', '@write'], ['E to the j', '@write:2'], ['times e to', '@done:2'], ['an angle phi', '∠']],
    'That makes multiplying easy. Write both numbers as r e to the j phi, put the lengths together, and the exponents add.':
      [['Write both', '@done:1'], ['r e to', '@write:2'], ['put the lengths', '@done:2'], ['lengths together', ['r1', 'r2']], ['exponents add', ['φ1', 'φ2']]],
    'r 2 moves next to r 1.':
      [['r 2', 'r2'], ['r 1', 'r1']],
    'Phi 2 joins phi 1 in one exponent: the angles add.':
      [['Phi 2', 'φ2']],
    'Dividing: split into two fractions, and the exponents subtract. Divide the lengths, subtract the angles.':
      [['Divide the lengths', ['r1', 'r2']], ['subtract the angles', ['φ1', 'φ2']]],
    'Phi 2 moves up into the exponent with a minus sign.':
      [['Phi 2', 'φ2']],
    'With numbers: 2 amps at minus 30 degrees through 50 ohms at 53.13 degrees. 2 times 50 is 100, and minus 30 plus 53.13 is 23.13 degrees.':
      [['through 50 ohms', '@done:1'], ['2 times 50', '@done:2'], ['is 23.13', '@done:3']],
    'The other way: 230 volts at 0 degrees over the same impedance Z. 230 over 50 is 4.6 amps, at 0 minus 53.13 degrees. And the impedance Z times the current I gives back 230 volts.':
      [['is 4.6 amps', '4.6∠'], ['the impedance Z times the current I', ['Z', 'I']], ['gives back 230', '✓']],
    'The complex power S is the voltage V times I star, the conjugate of the current I. The conjugate flips the sign of the angle. Multiply: 1058 volt amperes at 53.13 degrees, which is 634.8 plus j 846.4.':
      [['Complex power', 'S'], ['1058 volt amperes', '1058'], ['634.8 plus j 846.4', ['634.8', 'j 846.4']]],
    'Multiplying by j is special. j is 1 at 90 degrees, so it keeps the length and adds 90 degrees: the arrow z turns a quarter turn anticlockwise, to j z.':
      [['the arrow z', '5∠53.'], ['to j z', '5∠143.']],
    'In rectangular form: j times 3 plus j 4 is j 3 plus 4 j squared. j squared is minus 1, so we get minus 4 plus j 3, the arrow from our first example.':
      [['In rectangular form', '@write'], ['j times', '@done:1'], ['times 3 plus', '@write:2'], ['is j 3', '@done:2']],
    'j multiplies each term of the bracket.':
      [['j multiplies', 'j']],
    'Your turn: multiply and divide in polar form, and finish with a complex power S.':
      [['complex power', 'S']],
    'Right: minus j is 1 at minus 90 degrees, so the capacitor voltage V lags its current I by a quarter turn.':
      [['minus j is', '− j'], ['capacitor voltage', 'V'], ['its current', 'I']],
    'Dividing in rectangular form needs the conjugate: flip the sign of j. A number times its conjugate is x squared plus y squared, with no j left.':
      [['flip the sign', '@done:1'], ['the sign of j', '@write:2'], ['x squared', '@done:2']],
    'x multiplies both terms of the second bracket.':
      [['x multiplies', 'x']],
    'j squared becomes minus 1, so minus j squared y squared turns into plus y squared.':
      [['plus y squared', 'y']],
    'Now the problem from the start: 40 plus j 30 in parallel with minus j 50, product over sum. The bottom is 40 plus j of 30 minus 50, so 40 minus j 20.':
      [['Now the problem', '@write'], ['in parallel with', '@done:1'], ['product over sum', '@done:2'], ['so 40 minus', '@done:3']],
    '40 plus j 30 goes in for impedance 1, Z 1, on top and underneath.':
      [['40 plus j 30', ['40', 'j 30']]],
    'Minus j 50 goes in for impedance 2, Z 2, on top and underneath.':
      [['Minus j 50', '− j 50']],
    'The top: multiply minus j 50 into the bracket. j 30 times minus j 50 is minus 1500 j squared, and that is plus 1500.':
      [['that is plus 1500', '1500']],
    'Multiply top and bottom by the conjugate of the bottom, 40 plus j 20. The bottom becomes 40 squared plus 20 squared, 2000: a real number.':
      [['conjugate of the bottom', 'j 20'], ['real number', '2000']],
    'Multiply out the top, each term by each term, and j squared is minus 1 again. 100000 minus j 50000, divided by 2000, is 50 minus j 25 ohms. The polar check agrees.':
      [['50 minus j 25 ohms', 'j 25'], ['The polar check agrees', '✓']],
    'Your turn: a different coil Z 1 with a capacitor Z 2. Same recipe, one step at a time.':
      [['a different coil', 'Z1'], ['with a capacitor', 'Z2']],
    'To sum up: add in rectangular form, multiply and divide in polar form, and divide in rectangular form with the conjugate.':
      [['To sum up', '@write'], ['multiply and divide', '@done:2'], ['in polar form', '@write:3'], ['the conjugate', '@done:3']],
  },
};
