// Pre-scripted lecture highlights for pe-l2-transients (format: js/content/cues.js).
export default {
  'pe-l2-transients/rc-charging': {
    'Exercise 1, question 4. Connect a source to an empty capacitor through a resistor. The capacitor voltage v C does not jump to the source voltage V s: it climbs smoothly. In this lesson you build the differential equation of that climb and integrate it.':
      [['capacitor voltage v C', 'fig:vC'], ['source voltage V s', 'fig:Vs'], ['Exercise 1', '@draw']],
    'Back to the circuit. The current i flows clockwise: out of the source, through the resistor R, and into the capacitor C.':
      [['The current i', 'fig:i'], ['the resistor R', 'fig:R'], ['the capacitor C', 'fig:C'], ['Back to', '@draw']],
    'Step one is Kirchhoff’s voltage law. Walk once around the loop: the source voltage V s is equal to the resistor voltage v R, plus the capacitor voltage v C.':
      [['resistor voltage v R', 'vR'], ['capacitor voltage v C', 'vC'], ['Step one', '@write'], ['is equal to', '@done']],
    'Ohm’s law gives the resistor voltage v R: it is equal to the resistance R, times the current i.':
      [['resistor voltage v R', 'vR'], ['the resistance R', 'R'], ['the current i', 'i']],
    'The resistance R times the current i slides in and takes the place of the resistor voltage v R.':
      [['The resistance R', 'R'], ['the current i', 'i']],
    'The capacitor law gives the current i: it is equal to the capacitance C, times the derivative of the capacitor voltage v C with respect to time t.':
      [['the current i', 'i'], ['the capacitance C', 'C'], ['capacitor voltage v C', 'vC']],
    'The capacitance C, times d v C by d t, slides into the place of the current i.':
      [['The capacitance C', 'C'], ['times d v C', 'vC']],
    'Subtract the capacitor voltage v C from both sides, to collect the derivative on its own.':
      [['capacitor voltage v C', 'vC']],
    'On the right, plus the capacitor voltage v C and minus the capacitor voltage v C add to zero.':
      [['capacitor voltage v C', 'vC']],
    'The resistance R times the capacitance C is the time constant tau. Give it its name.':
      [['The resistance R', 'R'], ['the capacitance C', 'C'], ['time constant tau', 'τ']],
    'Read the equation: the time constant tau, times the slope of the capacitor voltage v C, is the gap, the source voltage V s minus the capacitor voltage v C. Watch the tangent slide along the curve: a big gap gives a steep slope, a small gap a flat one.':
      [['time constant tau', 'τ'], ['capacitor voltage v C', 'vC'], ['source voltage V s', 'Vs']],
    'Now separate the variables: everything with the capacitor voltage v C on one side, everything with the time t on the other. First multiply both sides by the small time step d t.':
      [['Now separate', '@write'], ['t on the', '@done']],
    'On the right, the time step d t divided by the time step d t is 1, so the two cancel. What is left on the right is the time constant tau, times the small change d v C.':
      [['time constant tau', 'τ'], ['change d v C', 'vC']],
    'Divide both sides by the time constant tau, times the source voltage V s minus the capacitor voltage v C.':
      [['time constant tau', 'τ'], ['source voltage V s', 'Vs'], ['capacitor voltage v C', 'vC']],
    'Now cancel what stands on top and underneath: the source voltage V s minus the capacitor voltage v C on the left, and the time constant tau on the right.':
      [['source voltage V s', 'Vs'], ['capacitor voltage v C', 'vC'], ['time constant tau', 'τ']],
    'The fraction with the small change d v C crosses to the left side.':
      [['change d v C', 'vC']],
    'The time step d t over the time constant tau crosses to the right side.':
      [['time constant tau', 'τ']],
    'The small change d v C steps out of the fraction and stands behind it as a factor.':
      [['change d v C', 'vC']],
    'The time step d t does the same on the right, behind 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'Integrate both sides: the left side with respect to the capacitor voltage v C, the right side with respect to the time t.':
      [['capacitor voltage v C', 'vC']],
    'The rule for the right side: the integral of a constant c with respect to t is c times t, plus a constant of integration K.':
      [['The rule', '@write'], ['to t is', '@done']],
    'One over the time constant tau does not change with time: it is a constant. So the right side is 1 over tau, times the time t, plus a constant of integration K 2.':
      [['time constant tau', 'τ'], ['of integration K 2', 'K2']],
    'One over the time constant tau, times the time t, is t over tau.':
      [['time constant tau', 'τ']],
    'Now the left side. Write the source voltage V s minus the capacitor voltage v C as minus, the capacitor voltage v C minus the source voltage V s. Swapping the order flips the sign, and the minus in front flips it back.':
      [['source voltage V s', 'Vs'], ['capacitor voltage v C', 'vC']],
    'The rule for the left side: the integral of 1 over x minus a, with respect to x, is the natural log of the absolute value of x minus a, plus a constant of integration K.':
      [['The rule', '@write'], ['the natural log', '@done']],
    'Use it with the source voltage V s as the constant a. The left side becomes minus, the natural log of the absolute value of the capacitor voltage v C minus the source voltage V s, plus a constant of integration K 1.':
      [['source voltage V s', 'Vs'], ['capacitor voltage v C', 'vC'], ['of integration K 1', 'K1']],
    'The minus stays on the natural log, and a copy lands on the constant K 1.':
      [['the constant K 1', 'K1']],
    'Now remove the absolute value bars. While the capacitor charges, the capacitor voltage v C stays below the source voltage V s, so the capacitor voltage v C minus the source voltage V s is negative, and its absolute value is the source voltage V s minus the capacitor voltage v C.':
      [['capacitor voltage v C', 'vC'], ['source voltage V s', 'Vs']],
    'Add the constant K 1 to both sides, to collect the constants on the right.':
      [['the constant K 1', 'K1']],
    'Minus K 1 leaves the left side and arrives on the right as plus K 1.':
      [['Minus K 1', 'K1']],
    'The constant K 2 plus the constant K 1 is just one unknown constant. Call it K.':
      [['The constant K 2', 'K2'], ['the constant K 1', 'K1']],
    'So far: Kirchhoff and the two component laws gave the differential equation. Integrating both sides gave minus the natural log of the source voltage V s minus the capacitor voltage v C, equal to t over the time constant tau, plus a constant K. The next lesson finds the constant K and solves for the capacitor voltage v C.':
      [['time constant tau', 'τ'], ['a constant K', 'K'], ['capacitor voltage v C', 'vC'], ['So far', '@write'], ['equal to t', '@done']],
  },
  'pe-l2-transients/rc-charging-solution': {
    'Last lesson ended here: minus the natural log of the source voltage V s minus the capacitor voltage v C, is equal to t over the time constant tau, plus a constant K. Now we solve it for the capacitor voltage v C, and then find the current i.':
      [['a constant K', 'K'], ['capacitor voltage v C', 'vC'], ['the current i', 'i'], ['Last lesson', '@write'], ['time constant tau', '@done']],
    'Three rules for e and the natural log do the work. e to the natural log of y is y. e to a sum is a product of two powers. And e to the 0 is 1.':
      [['Three rules', '@write'], ['e to a', '@done']],
    'Multiply both sides by minus 1, to clear the minus in front of the natural log.':
      [['Multiply both', '@write'], ['the minus in', '@done']],
    'The minus leaves the left side and lands on both terms on the right: minus t over tau, and minus the constant K.':
      [['t over tau', 'τ'], ['the constant K', 'K']],
    'e to the natural log of something is that something: e and the natural log cancel. On the left, the source voltage V s minus the capacitor voltage v C is left.':
      [['source voltage V s', 'Vs'], ['capacitor voltage v C', 'vC']],
    'e to the minus K is just a number that we do not know yet. Call it the constant A. This is the general solution.':
      [['the constant A', 'A']],
    'Now the initial condition. At the time t equal to 0, the capacitor voltage v C is 0, because the capacitor starts empty. Put both values in.':
      [['capacitor voltage v C', 'vC']],
    'The 0 for the capacitor voltage v C takes its place on the left.':
      [['capacitor voltage v C', 'vC']],
    'Minus 0 over the time constant tau is 0, so the exponent is 0.':
      [['time constant tau', 'τ']],
    'The source voltage V s minus 0 is just the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'The constant A times 1 is the constant A.':
      [['The constant A', 'A']],
    'Read it the other way round: the constant A is equal to the source voltage V s.':
      [['the constant A', 'A'], ['source voltage V s', 'Vs']],
    'The constant A crosses to the left side.':
      [['The constant A', 'A']],
    'The source voltage V s crosses to the right side.':
      [['source voltage V s', 'Vs']],
    'Put the constant A, equal to the source voltage V s, back into the general solution.':
      [['the constant A', 'A'], ['source voltage V s', 'Vs']],
    'The source voltage V s takes the place of the constant A.':
      [['source voltage V s', 'Vs'], ['the constant A', 'A']],
    'Add the capacitor voltage v C to both sides.':
      [['capacitor voltage v C', 'vC']],
    'Minus the capacitor voltage v C cancels on the left and arrives on the right as plus the capacitor voltage v C.':
      [['capacitor voltage v C', 'vC']],
    'Subtract the source voltage V s, times e to the minus t over tau, from both sides.':
      [['source voltage V s', 'Vs'], ['t over tau', 'τ']],
    'Write the first the source voltage V s as the source voltage V s times 1. Nothing changes, but now both terms show the same factor.':
      [['source voltage V s', 'Vs']],
    'Factor out the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'The second the source voltage V s joins the first one in front of a bracket, and what is left goes inside: 1 minus e to the minus t over tau.':
      [['source voltage V s', 'Vs'], ['t over tau', 'τ']],
    'The capacitor voltage v C crosses to the left: the capacitor voltage v C of t is equal to the source voltage V s, times 1 minus e to the minus t over the time constant tau.':
      [['capacitor voltage v C', 'vC'], ['source voltage V s', 'Vs']],
    'Check both ends. At the time t equal to 0, e to the 0 is 1, and the capacitor voltage v C is the source voltage V s times 0: empty. After a long time e to the minus t over tau dies away, and the capacitor voltage v C reaches the source voltage V s: full.':
      [['t over tau', 'τ'], ['capacitor voltage v C', 'vC'], ['source voltage V s', 'Vs'], ['Check both', '@write'], ['After a long', '@done']],
    'Now with numbers: a source voltage V s of 10 volts, a resistance R of 1 kilohm, a capacitance C of 1 millifarad, and the time t equal to 1 second. First the time constant tau, the resistance R times the capacitance C, in base units.':
      [['time constant tau', 'τ'], ['the resistance R', 'R'], ['the capacitance C', 'C'], ['Now with', '@write'], ['time t equal', '@done']],
    '1000 ohms takes the place of the resistance R.':
      [['the resistance R', 'R']],
    '0.001 farads takes the place of the capacitance C.':
      [['the capacitance C', 'C']],
    '1000 times 0.001 is 1. So the time constant tau is 1 second.':
      [['time constant tau', 'τ']],
    'Put the values into the capacitor voltage v C of t.':
      [['capacitor voltage v C', 'vC']],
    'The 10 volts takes the place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'And the 1 second of the time constant takes the place of tau.':
      [['place of tau', 'τ']],
    '1 minus 0.368 is 0.632, and 10 times 0.632 is 6.32 volts: 63.2 percent of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'Check the start: at the time t equal to 0, e to the 0 is 1, and the capacitor voltage v C is 0 volts, empty, as the initial condition said.':
      [['capacitor voltage v C', 'vC']],
    'Before the current, the derivative rules we need: the derivative of a constant is 0, a constant factor comes out, and the derivative of e to the a t is a times e to the a t.':
      [['Before the', '@write'], ['and the derivative', '@done']],
    'The current i is equal to the capacitance C, times the derivative of the capacitor voltage v C with respect to time t. Put the solution in.':
      [['The current', '@write'], ['capacitor voltage v', '@done']],
    'The solution slides into the derivative, in place of the capacitor voltage v C.':
      [['capacitor voltage v C', 'vC']],
    'The source voltage V s does not change with time, so it comes out in front of the derivative.':
      [['source voltage V s', 'Vs']],
    'The source voltage V s slides out in front, next to the capacitance C.':
      [['source voltage V s', 'Vs'], ['the capacitance C', 'C']],
    'The derivative of e to the a t is a, times e to the a t. Here a is minus 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'Write the time constant tau out as the resistance R times the capacitance C, so the expression can be simplified.':
      [['time constant tau', 'τ'], ['the resistance R', 'R'], ['the capacitance C', 'C']],
    'The resistance R times the capacitance C takes the place of the time constant tau in the fraction.':
      [['The resistance R', 'R'], ['the capacitance C', 'C']],
    'The capacitance C times the source voltage V s moves up onto the top of the fraction.':
      [['The capacitance C', 'C'], ['source voltage V s', 'Vs']],
    'The capacitance C stands on top and underneath, so it cancels. The current i is equal to the source voltage V s over the resistance R, times e to the minus t over the time constant tau.':
      [['The capacitance C', 'C'], ['The current i', 'i'], ['source voltage V s', 'Vs'], ['the resistance R', 'R']],
    'With numbers, in the same circuit. Put the values into the current i of t.':
      [['With numbers', '@write'], ['values into the', '@done']],
    'The 10 volts goes on top, in place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'The 1000 ohms goes underneath, in place of the resistance R.':
      [['the resistance R', 'R']],
    'And the 1 second of the time constant goes under it, in place of tau.':
      [['place of tau', 'τ']],
    '10 over 1000 is 0.01 amps, which is 10 milliamps. That is the current i at the time t equal to 0, just after connecting: the empty capacitor acts like a wire.':
      [['the current i', 'i']],
    '0.01 times 0.368 is 3.68 milliamps. After one time constant tau, the current i is down to 36.8 percent.':
      [['time constant tau', 'τ'], ['the current i', 'i']],
    'To sum up: the capacitor voltage v C rises as the source voltage V s, times 1 minus e to the minus t over tau. The current i falls as the source voltage V s over the resistance R, times e to the minus t over tau. And the time constant tau is R times C.':
      [['the resistance R', 'R'], ['t over tau', 'τ'], ['To sum', '@write'], ['the source voltage V s over', '@done']],
  },
  'pe-l2-transients/rc-discharging': {
    'Still Exercise 1, question 4, the other half. The capacitor has been charged to the source voltage V s, and now the source is removed. The capacitor drives the current i through the resistor R on its own.':
      [['source voltage V s', 'fig:Vs'], ['the current i', 'fig:i'], ['the resistor R', 'fig:R'], ['Still Exercise', '@draw']],
    'This is the decay we are after: the capacitor voltage v C falls from 20 volts towards 0. Watch it slow down as the time constant tau grows to 2 seconds.':
      [['capacitor voltage v C', 'fig:vC']],
    'Back to the circuit. The capacitor voltage v C keeps its plus at the top, but the current i now flows anticlockwise: out of the plus plate, through the resistor R.':
      [['capacitor voltage v C', 'fig:vC'], ['the current i', 'fig:i'], ['the resistor R', 'fig:R'], ['Back to', '@draw']],
    'Kirchhoff’s voltage law: the loop has only two parts, so the capacitor voltage v C is equal to the resistor voltage v R.':
      [['resistor voltage v R', 'vR'], ['Kirchhoff’s voltage', '@write'], ['voltage v C', '@done']],
    'Ohm’s law: the resistor voltage v R is equal to the resistance R, times the current i.':
      [['resistor voltage v R', 'vR'], ['the resistance R', 'R'], ['the current i', 'i']],
    'The resistance R times the current i takes the place of the resistor voltage v R.':
      [['The resistance R', 'R'], ['the current i', 'i']],
    'The capacitor law, with a minus this time. The current i leaves the plus plate, so the charge falls: the current i is equal to minus the capacitance C, times the derivative of the capacitor voltage v C with respect to time t.':
      [['The current i', 'i'], ['the capacitance C', 'C'], ['capacitor voltage v C', 'vC']],
    'Minus the capacitance C, times d v C by d t, slides into the place of the current i.':
      [['the capacitance C', 'C'], ['times d v C', 'vC']],
    'Multiply the resistance R into the bracket. The minus goes to the front.':
      [['the resistance R', 'R']],
    'The resistance R times the capacitance C is the time constant tau.':
      [['The resistance R', 'R'], ['the capacitance C', 'C'], ['time constant tau', 'τ']],
    'Read it: the slope of the capacitor voltage v C is minus that voltage, divided by the time constant tau. Watch the tangent: much voltage left, a steep fall. Little left, a gentle one.':
      [['capacitor voltage v C', 'vC'], ['time constant tau', 'τ']],
    'Now separate the variables: everything with the capacitor voltage v C on one side, everything with the time t on the other. First multiply both sides by the small time step d t.':
      [['Now separate', '@write'], ['t on the', '@done']],
    'On the right, the time step d t divided by the time step d t is 1, so the two cancel. Minus the time constant tau, times the small change d v C, is left.':
      [['time constant tau', 'τ'], ['change d v C', 'vC']],
    'Divide both sides by minus the time constant tau, times the capacitor voltage v C.':
      [['time constant tau', 'τ'], ['capacitor voltage v C', 'vC']],
    'Cancel what stands on top and underneath: the capacitor voltage v C on the left, and minus the time constant tau on the right.':
      [['capacitor voltage v C', 'vC'], ['time constant tau', 'τ']],
    'The fraction with the small change d v C crosses to the left side.':
      [['change d v C', 'vC']],
    'Minus the time step d t over the time constant tau crosses to the right side.':
      [['time constant tau', 'τ']],
    'The small change d v C steps out of the fraction and stands behind it as a factor.':
      [['change d v C', 'vC']],
    'Integrate both sides: the left side with respect to the capacitor voltage v C, the right side with respect to the time t.':
      [['capacitor voltage v C', 'vC']],
    'The rule for the right side: the integral of a constant c with respect to t is c times t, plus a constant of integration K.':
      [['The rule', '@write'], ['to t is', '@done']],
    'Minus 1 over the time constant tau is a constant. So the right side is minus 1 over tau, times the time t, plus a constant of integration K 2.':
      [['time constant tau', 'τ'], ['of integration K 2', 'K2']],
    'Minus 1 over the time constant tau, times the time t, is minus t over tau.':
      [['time constant tau', 'τ']],
    'The rule for the left side: the integral of 1 over x, with respect to x, is the natural log of the absolute value of x, plus a constant of integration K.':
      [['The rule', '@write'], ['the natural log', '@done']],
    'So the left side is the natural log of the absolute value of the capacitor voltage v C, plus a constant of integration K 1.':
      [['capacitor voltage v C', 'vC'], ['of integration K 1', 'K1']],
    'Remove the absolute value bars. The capacitor voltage v C falls towards 0 but never below it, so it stays positive, and the absolute value of a positive number is the number itself.':
      [['capacitor voltage v C', 'vC']],
    'Subtract the constant K 1 from both sides, to collect the constants on the right.':
      [['the constant K 1', 'K1']],
    'Plus K 1 leaves the left side and arrives on the right as minus K 1.':
      [['Plus K 1', 'K1']],
    'The constant K 2 minus the constant K 1 is just one unknown constant. Call it K.':
      [['The constant K 2', 'K2'], ['the constant K 1', 'K1']],
    'So far: the differential equation is the capacitor voltage v C equal to minus the time constant tau times its slope, and integrating both sides gave the natural log of the capacitor voltage v C, equal to minus t over tau, plus a constant K. Next lesson: the constant K and the solution.':
      [['t over tau', 'τ'], ['a constant K', 'K'], ['So far', '@write'], ['of the capacitor', '@done']],
  },
  'pe-l2-transients/rc-discharging-solution': {
    'Last lesson ended here: the natural log of the capacitor voltage v C is equal to minus t over the time constant tau, plus a constant K. Now we solve for the capacitor voltage v C, and find the current i.':
      [['capacitor voltage v C', 'vC'], ['the current i', 'i'], ['Last lesson', '@write'], ['tau, plus a', '@done']],
    'The same three rules as for charging: e to the natural log of y is y, e to a sum is a product, and e to the 0 is 1.':
      [['The same', '@write'], ['e to a', '@done']],
    'To undo the natural log, raise e to the power of each side.':
      [['To undo', '@write'], ['to the power', '@done']],
    'e to the natural log of something is that something. On the left, the capacitor voltage v C is left.':
      [['capacitor voltage v C', 'vC']],
    'e to the K is just a number that we do not know yet. Call it the constant A. This is the general solution.':
      [['the constant A', 'A']],
    'Now the initial condition. At the time t equal to 0, the capacitor voltage v C is still the starting voltage V s, because a capacitor voltage cannot jump. Put both values in.':
      [['capacitor voltage v C', 'vC'], ['starting voltage V s', 'Vs']],
    'The starting voltage V s takes the place of the capacitor voltage v C on the left.':
      [['starting voltage V s', 'Vs'], ['capacitor voltage v C', 'vC']],
    'Minus 0 over the time constant tau is 0, so the exponent is 0.':
      [['time constant tau', 'τ']],
    'The constant A times 1 is the constant A.':
      [['The constant A', 'A']],
    'Read it the other way round: the constant A is equal to the starting voltage V s.':
      [['the constant A', 'A'], ['starting voltage V s', 'Vs']],
    'The constant A crosses to the left side.':
      [['The constant A', 'A']],
    'The starting voltage V s crosses to the right side.':
      [['starting voltage V s', 'Vs']],
    'Put the constant A, equal to the starting voltage V s, back into the general solution. That is the solution.':
      [['the constant A', 'A'], ['starting voltage V s', 'Vs']],
    'The starting voltage V s takes the place of the constant A: the capacitor voltage v C of t is equal to the starting voltage V s, times e to the minus t over the time constant tau.':
      [['starting voltage V s', 'Vs'], ['the constant A', 'A']],
    'Check both ends. At the time t equal to 0, e to the 0 is 1, so the capacitor voltage v C starts at the starting voltage V s. After a long time, e to the minus t over tau dies away, and the capacitor is empty.':
      [['t over tau', 'τ'], ['Check both', '@write'], ['starting voltage V', '@done']],
    'Now with numbers: a starting voltage V s of 20 volts, a resistance R of 5 kilohms, a capacitance C of 100 microfarads, and the time t equal to half a second. First the time constant tau, the resistance R times the capacitance C.':
      [['time constant tau', 'τ'], ['the resistance R', 'R'], ['the capacitance C', 'C'], ['Now with', '@write'], ['the time t', '@done']],
    '5000 ohms takes the place of the resistance R.':
      [['the resistance R', 'R']],
    '0.0001 farads takes the place of the capacitance C.':
      [['the capacitance C', 'C']],
    '5000 times 0.0001 is 0.5. So the time constant tau is half a second.':
      [['time constant tau', 'τ']],
    'Put the values into the capacitor voltage v C of t.':
      [['capacitor voltage v C', 'vC']],
    'The 20 volts takes the place of the starting voltage V s.':
      [['starting voltage V s', 'Vs']],
    'And the 0.5 seconds of the time constant takes the place of tau.':
      [['place of tau', 'τ']],
    '0.5 divided by 0.5 is 1: one time constant tau has passed.':
      [['time constant tau', 'τ']],
    'Check the start: at the time t equal to 0, e to the 0 is 1, and the capacitor voltage v C is the full 20 volts.':
      [['capacitor voltage v C', 'vC']],
    'The current i leaves the plus plate, so it is equal to minus the capacitance C, times the derivative of the capacitor voltage v C with respect to time t. Put the solution in.':
      [['capacitor voltage v C', 'vC'], ['The current', '@write'], ['derivative of the', '@done']],
    'The solution slides into the derivative, in place of the capacitor voltage v C.':
      [['capacitor voltage v C', 'vC']],
    'The starting voltage V s does not change with time, so it comes out in front of the derivative.':
      [['starting voltage V s', 'Vs']],
    'The starting voltage V s slides out in front, next to the capacitance C.':
      [['starting voltage V s', 'Vs'], ['the capacitance C', 'C']],
    'The derivative of e to the a t is a, times e to the a t. Here a is minus 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'Write the time constant tau out as the resistance R times the capacitance C, so the expression can be simplified.':
      [['time constant tau', 'τ'], ['the resistance R', 'R'], ['the capacitance C', 'C']],
    'The resistance R times the capacitance C takes the place of the time constant tau in the fraction.':
      [['The resistance R', 'R'], ['the capacitance C', 'C']],
    'The capacitance C times the source voltage V s moves up onto the top of the fraction.':
      [['The capacitance C', 'C'], ['source voltage V s', 'Vs']],
    'The capacitance C stands on top and underneath, so it cancels. The current i is equal to the source voltage V s over the resistance R, times e to the minus t over the time constant tau.':
      [['The capacitance C', 'C'], ['The current i', 'i'], ['source voltage V s', 'Vs'], ['the resistance R', 'R']],
    'With numbers, in the same circuit. Put the values into the current i of t.':
      [['With numbers', '@write'], ['values into the', '@done']],
    'The 20 volts goes on top, in place of the starting voltage V s.':
      [['starting voltage V s', 'Vs']],
    'The 5000 ohms goes underneath, in place of the resistance R.':
      [['the resistance R', 'R']],
    'And the 0.5 seconds of the time constant goes under it, in place of tau.':
      [['place of tau', 'τ']],
    '20 over 5000 is 0.004 amps, 4 milliamps. That is the current i just after the switch: it jumps straight to that value, because the full capacitor voltage sits across the resistor R.':
      [['the current i', 'i'], ['the resistor R', 'R']],
    'Check with Ohm’s law: the capacitor voltage v C of 7.36 volts, divided by the resistance R of 5000 ohms, is 1.47 milliamps. It matches.':
      [['capacitor voltage v C', 'vC'], ['the resistance R', 'R']],
    'To sum up: the capacitor voltage v C decays as the starting voltage V s, times e to the minus t over tau. The current i decays as the starting voltage V s over the resistance R, times e to the minus t over tau. The time constant tau is still R times C.':
      [['the resistance R', 'R'], ['t over tau', 'τ'], ['To sum', '@write'], ['starting voltage V s over', '@done']],
  },
  'pe-l2-transients/rl-charging': {
    'Exercise 1, question 5. Now swap the capacitor for an inductor. Every buck and boost converter has one, so this is the transient you meet most in power electronics. The inductor current i cannot jump: it builds up gradually.':
      [['inductor current i', 'fig:i'], ['Exercise 1', '@draw']],
    'This is the build-up we are after: the inductor current i rises to the final current V s over R, here 3 amps. Watch it as the time constant tau grows to 2 seconds.':
      [['inductor current i', 'fig:i'], ['final current V s', 'fig:Vs']],
    'With a time constant tau of 0.3 seconds, the current i is up almost at once.':
      [['the current i', 'fig:i']],
    'Back to the circuit: the source voltage V s, the resistor R and the inductor L in one loop, with the current i flowing clockwise.':
      [['source voltage V s', 'fig:Vs'], ['the resistor R', 'fig:R'], ['the inductor L', 'fig:L'], ['the current i', 'fig:i'], ['Back to', '@draw']],
    'Kirchhoff’s voltage law: the source voltage V s is equal to the resistor voltage v R, plus the inductor voltage v L.':
      [['inductor voltage v L', 'vL'], ['Kirchhoff’s voltage', '@write'], ['resistor voltage v', '@done']],
    'Ohm’s law: the resistor voltage v R is equal to the resistance R, times the current i.':
      [['resistor voltage v R', 'vR'], ['the resistance R', 'R'], ['the current i', 'i']],
    'The resistance R times the current i takes the place of the resistor voltage v R.':
      [['The resistance R', 'R'], ['the current i', 'i']],
    'The inductor law: the inductor voltage v L is equal to the inductance L, times the derivative of the current i with respect to time t. Now the only unknown is the current i.':
      [['inductor voltage v L', 'vL'], ['the inductance L', 'L'], ['the current i', 'i']],
    'The inductance L, times d i by d t, slides into the place of the inductor voltage v L.':
      [['The inductance L', 'L'], ['inductor voltage v L', 'vL']],
    'Subtract the resistance R times the current i from both sides.':
      [['the resistance R', 'R'], ['the current i', 'i']],
    'Divide both sides by the resistance R. That brings the equation into the same shape as the RC one.':
      [['the resistance R', 'R']],
    'Split the left fraction: each term on top is divided by the resistance R.':
      [['the resistance R', 'R']],
    'The resistance R over the resistance R is 1, so the current i is left on its own.':
      [['The resistance R', 'R'], ['the current i', 'i']],
    'On the right, dividing the product by the resistance R divides the inductance L by it: L over R, times the slope.':
      [['the resistance R', 'R'], ['the inductance L', 'L']],
    'The inductance L over the resistance R is the time constant tau of the RL circuit.':
      [['The inductance L', 'L'], ['the resistance R', 'R'], ['time constant tau', 'τ']],
    'This is the RC equation again: the final current V s over R minus the inductor current i, is equal to the time constant tau times the slope. Watch the tangent: a big gap to the final current, a steep rise.':
      [['final current V s', 'Vs'], ['inductor current i', 'i'], ['time constant tau', 'τ']],
    'Now separate the variables: everything with the inductor current i on one side, everything with the time t on the other. First multiply both sides by the small time step d t.':
      [['Now separate', '@write'], ['t on the', '@done']],
    'On the right, the time step d t divided by the time step d t is 1, so the two cancel. What is left on the right is the time constant tau, times the small change d i.':
      [['time constant tau', 'τ']],
    'Divide both sides by the time constant tau, times the final current V s over R minus the inductor current i.':
      [['time constant tau', 'τ'], ['final current V s', 'Vs'], ['inductor current i', 'i']],
    'Now cancel what stands on top and underneath: the final current V s over R minus the inductor current i on the left, and the time constant tau on the right.':
      [['final current V s', 'Vs'], ['inductor current i', 'i'], ['time constant tau', 'τ']],
    'The time step d t over the time constant tau crosses to the right side.':
      [['time constant tau', 'τ']],
    'The time step d t does the same on the right, behind 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'Integrate both sides: the left side with respect to the inductor current i, the right side with respect to the time t.':
      [['inductor current i', 'i']],
    'The rule for the right side: the integral of a constant c with respect to t is c times t, plus a constant of integration K.':
      [['The rule', '@write'], ['to t is', '@done']],
    'One over the time constant tau does not change with time: it is a constant. So the right side is 1 over tau, times the time t, plus a constant of integration K 2.':
      [['time constant tau', 'τ'], ['of integration K 2', 'K2']],
    'One over the time constant tau, times the time t, is t over tau.':
      [['time constant tau', 'τ']],
    'Now the left side. Write the final current V s over R minus the inductor current i as minus, the inductor current i minus the final current V s over R. Swapping the order flips the sign, and the minus in front flips it back.':
      [['final current V s', 'Vs'], ['inductor current i', 'i']],
    'The rule for the left side: the integral of 1 over x minus a, with respect to x, is the natural log of the absolute value of x minus a, plus a constant of integration K.':
      [['The rule', '@write'], ['the natural log', '@done']],
    'Use it with the final current V s over R as the constant a. The left side becomes minus, the natural log of the absolute value of the inductor current i minus the final current V s over R, plus a constant of integration K 1.':
      [['final current V s', 'Vs'], ['inductor current i', 'i'], ['of integration K 1', 'K1']],
    'The minus stays on the natural log, and a copy lands on the constant K 1.':
      [['the constant K 1', 'K1']],
    'Now remove the absolute value bars. While the current builds up, the inductor current i stays below the final current V s over R, so the inductor current i minus the final current V s over R is negative, and its absolute value is the final current V s over R minus the inductor current i.':
      [['inductor current i', 'i'], ['final current V s', 'Vs']],
    'Add the constant K 1 to both sides, to collect the constants on the right.':
      [['the constant K 1', 'K1']],
    'Minus K 1 leaves the left side and arrives on the right as plus K 1.':
      [['Minus K 1', 'K1']],
    'The constant K 2 plus the constant K 1 is just one unknown constant. Call it K.':
      [['The constant K 2', 'K2'], ['the constant K 1', 'K1']],
    'So far: the differential equation, the final current V s over R minus the inductor current i, equal to the time constant tau times its slope. Integrating both sides gave minus the natural log of that gap, equal to t over tau plus a constant K.':
      [['t over tau', 'τ'], ['a constant K', 'K'], ['So far', '@write'], ['slope. Integrating both', '@done']],
  },
  'pe-l2-transients/rl-charging-solution': {
    'Last lesson ended here: minus the natural log of the final current V s over R minus the inductor current i, is equal to t over the time constant tau, plus a constant K. Now solve for the inductor current i, then find the inductor voltage v L.':
      [['a constant K', 'K'], ['inductor current i', 'i'], ['Last lesson', '@write'], ['the time constant', '@done']],
    'The same three rules for e and the natural log: e to the natural log of y is y, e to a sum is a product, and e to the 0 is 1.':
      [['The same', '@write'], ['y, e to', '@done']],
    'Multiply both sides by minus 1, to clear the minus in front of the natural log.':
      [['Multiply both', '@write'], ['the minus in', '@done']],
    'The minus leaves the left side and lands on both terms on the right: minus t over tau, and minus the constant K.':
      [['t over tau', 'τ'], ['the constant K', 'K']],
    'e to the natural log of something is that something: e and the natural log cancel. On the left, the final current V s over R minus the inductor current i is left.':
      [['final current V s', 'Vs'], ['inductor current i', 'i']],
    'e to the minus K is just a number that we do not know yet. Call it the constant A. This is the general solution.':
      [['the constant A', 'A']],
    'Now the initial condition. At the time t equal to 0, the inductor current i is 0, because it was 0 before and an inductor current cannot jump. Put both values in.':
      [['inductor current i', 'i']],
    'The 0 for the inductor current i takes its place on the left.':
      [['inductor current i', 'i']],
    'Minus 0 over the time constant tau is 0, so the exponent is 0.':
      [['time constant tau', 'τ']],
    'The final current V s over R minus 0 is just the final current V s over R.':
      [['final current V s', 'Vs']],
    'The constant A times 1 is the constant A.':
      [['The constant A', 'A']],
    'Read it the other way round: the constant A is equal to the final current V s over R.':
      [['the constant A', 'A'], ['final current V s', 'Vs']],
    'The constant A crosses to the left side.':
      [['The constant A', 'A']],
    'The final current V s over R crosses to the right side.':
      [['final current V s', 'Vs']],
    'Put the constant A, equal to the final current V s over R, back into the general solution.':
      [['the constant A', 'A'], ['final current V s', 'Vs']],
    'The final current V s over R takes the place of the constant A.':
      [['final current V s', 'Vs'], ['the constant A', 'A']],
    'Add the inductor current i to both sides.':
      [['inductor current i', 'i']],
    'Minus the inductor current i cancels on the left and arrives on the right as plus the inductor current i.':
      [['inductor current i', 'i']],
    'Subtract the final current V s over R, times e to the minus t over tau, from both sides.':
      [['final current V s', 'Vs'], ['t over tau', 'τ']],
    'Write the first the final current V s over R as the final current V s over R times 1. Nothing changes, but now both terms show the same factor.':
      [['final current V s', 'Vs']],
    'Factor out the final current V s over R.':
      [['final current V s', 'Vs']],
    'The second the final current V s over R joins the first one in front of a bracket, and what is left goes inside: 1 minus e to the minus t over tau.':
      [['final current V s', 'Vs'], ['t over tau', 'τ']],
    'The inductor current i crosses to the left: the inductor current i of t is equal to the final current V s over R, times 1 minus e to the minus t over the time constant tau.':
      [['inductor current i', 'i'], ['final current V s', 'Vs']],
    'Check both ends. At the time t equal to 0 the inductor current i is 0, because e to the 0 is 1. After a long time it reaches the final current V s over R, when the inductor is just a wire.':
      [['final current V s', 'Vs'], ['Check both', '@write'], ['After a long', '@done']],
    'Now with numbers: a source voltage V s of 12 volts, a resistance R of 4 ohms, an inductance L of 2 henries, and the time t equal to half a second. First the time constant tau, the inductance L over the resistance R.':
      [['time constant tau', 'τ'], ['the inductance L', 'L'], ['the resistance R', 'R'], ['Now with', '@write'], ['the time t', '@done']],
    '2 henries goes on top, in place of the inductance L.':
      [['the inductance L', 'L']],
    '4 ohms goes underneath, in place of the resistance R.':
      [['the resistance R', 'R']],
    '2 divided by 4 is 0.5. So the time constant tau is half a second.':
      [['time constant tau', 'τ']],
    'Put the values into the inductor current i of t.':
      [['inductor current i', 'i']],
    '12 takes the place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    '4 takes the place of the resistance R.':
      [['the resistance R', 'R']],
    'And 0.5 takes the place of the time constant tau.':
      [['time constant tau', 'τ']],
    'Check the start: at the time t equal to 0, the inductor current i is 3 times 1 minus 1, which is 0.':
      [['inductor current i', 'i']],
    'Before the inductor voltage, the rule we need: the derivative of e to the a t is a, times e to the a t.':
      [['Before the', '@write'], ['the a t', '@done']],
    'The inductor voltage v L is equal to the inductance L, times the derivative of the inductor current i with respect to time t. Put the solution in.':
      [['The inductor', '@write'], ['the inductor current', '@done']],
    'The solution slides into the derivative, in place of the inductor current i.':
      [['inductor current i', 'i']],
    'The final current V s over R does not change with time, so it comes out in front of the derivative.':
      [['final current V s', 'Vs']],
    'The final current V s over R slides out in front, next to the inductance L.':
      [['final current V s', 'Vs'], ['the inductance L', 'L']],
    'The derivative of e to the a t is a, times e to the a t. Here a is minus 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'The time constant tau is the inductance L over the resistance R, so 1 over tau is R over L: dividing by a fraction multiplies by its flip.':
      [['time constant tau', 'τ'], ['the inductance L', 'L'], ['the resistance R', 'R']],
    'The resistance R over the inductance L takes the place of 1 over the time constant tau.':
      [['The resistance R', 'R'], ['the inductance L', 'L']],
    'The inductance L and the resistance R each stand once on top and once underneath, so they cancel. The inductor voltage v L is equal to the source voltage V s, times e to the minus t over the time constant tau.':
      [['The inductance L', 'L'], ['the resistance R', 'R'], ['inductor voltage v L', 'vL'], ['source voltage V s', 'Vs']],
    'The same circuit at the same moment, half a second. Put the values into the inductor voltage v L of t.':
      [['inductor voltage v L', 'vL'], ['The same', '@write'], ['the values into', '@done']],
    '12 volts takes the place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'Check with Kirchhoff: 4 ohms times 1.896 amps is 7.59 volts on the resistor, plus 4.41 volts on the inductor, makes the 12 volts of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'To sum up: in RL charging the inductor current i rises to the final current V s over R, the inductor voltage v L decays from the source voltage V s, and the time constant tau is L over R.':
      [['source voltage V s', 'Vs'], ['time constant tau', 'τ'], ['To sum', '@write'], ['v L decays', '@done']],
  },
  'pe-l2-transients/rl-discharging': {
    'Exercise 1, question 5, the other half. The inductor carries the current V s over R, and now the source is removed. An inductor current cannot jump, so the current i keeps flowing, driven by the inductor itself.':
      [['the current V s', 'fig:Vs'], ['the current i', 'fig:i'], ['Exercise 1', '@draw']],
    'This is the decay we are after: the inductor current i falls from 3 amps towards 0. Watch it slow down as the time constant tau grows to 2 seconds.':
      [['inductor current i', 'fig:i']],
    'Back to the circuit. The current i keeps its clockwise direction, but the inductor voltage v L flips: its plus is now at the bottom, where the current comes out.':
      [['The current i', 'fig:i'], ['inductor voltage v L', 'fig:vL'], ['Back to', '@draw']],
    'Kirchhoff’s voltage law: two parts in the loop, so the inductor voltage v L is equal to the resistor voltage v R.':
      [['resistor voltage v R', 'vR'], ['Kirchhoff’s voltage', '@write'], ['v L is', '@done']],
    'Ohm’s law: the resistor voltage v R is equal to the resistance R, times the current i.':
      [['resistor voltage v R', 'vR'], ['the resistance R', 'R'], ['the current i', 'i']],
    'The resistance R times the current i takes the place of the resistor voltage v R.':
      [['The resistance R', 'R'], ['the current i', 'i']],
    'The inductor law, with a minus: the plus is where the current comes out, so the inductor voltage v L is equal to minus the inductance L, times the derivative of the current i with respect to time t.':
      [['inductor voltage v L', 'vL'], ['the inductance L', 'L'], ['the current i', 'i']],
    'Minus the inductance L, times d i by d t, takes the place of the inductor voltage v L.':
      [['the inductance L', 'L'], ['inductor voltage v L', 'vL']],
    'Divide both sides by the resistance R, to get the current i on its own.':
      [['the resistance R', 'R'], ['the current i', 'i']],
    'On the right, the resistance R over the resistance R is 1.':
      [['the resistance R', 'R']],
    'On the left, dividing the product by the resistance R divides the inductance L by it: minus L over R, times the slope.':
      [['the resistance R', 'R'], ['the inductance L', 'L']],
    'The inductance L over the resistance R is the time constant tau.':
      [['The inductance L', 'L'], ['the resistance R', 'R'], ['time constant tau', 'τ']],
    'Swap the two sides: the current i is equal to minus the time constant tau, times its slope. The same shape as the RC discharge.':
      [['the current i', 'i'], ['time constant tau', 'τ']],
    'The current i crosses to the left side.':
      [['The current i', 'i']],
    'Minus the time constant tau, times d i by d t, crosses to the right side.':
      [['time constant tau', 'τ']],
    'Read it: the slope of the current i is minus the current divided by the time constant tau. Watch the tangent: much current left, a steep fall.':
      [['the current i', 'i'], ['time constant tau', 'τ']],
    'Now separate the variables: everything with the inductor current i on one side, everything with the time t on the other. First multiply both sides by the small time step d t.':
      [['Now separate', '@write'], ['t on the', '@done']],
    'On the right, the time step d t divided by the time step d t is 1, so the two cancel. Minus the time constant tau, times the small change d i, is left.':
      [['time constant tau', 'τ']],
    'Divide both sides by minus the time constant tau, times the inductor current i.':
      [['time constant tau', 'τ'], ['inductor current i', 'i']],
    'Cancel what stands on top and underneath: the inductor current i on the left, and minus the time constant tau on the right.':
      [['inductor current i', 'i'], ['time constant tau', 'τ']],
    'Minus the time step d t over the time constant tau crosses to the right side.':
      [['time constant tau', 'τ']],
    'Integrate both sides: the left side with respect to the inductor current i, the right side with respect to the time t.':
      [['inductor current i', 'i']],
    'The rule for the right side: the integral of a constant c with respect to t is c times t, plus a constant of integration K.':
      [['The rule', '@write'], ['to t is', '@done']],
    'Minus 1 over the time constant tau is a constant. So the right side is minus 1 over tau, times the time t, plus a constant of integration K 2.':
      [['time constant tau', 'τ'], ['of integration K 2', 'K2']],
    'Minus 1 over the time constant tau, times the time t, is minus t over tau.':
      [['time constant tau', 'τ']],
    'The rule for the left side: the integral of 1 over x, with respect to x, is the natural log of the absolute value of x, plus a constant of integration K.':
      [['The rule', '@write'], ['the natural log', '@done']],
    'So the left side is the natural log of the absolute value of the inductor current i, plus a constant of integration K 1.':
      [['inductor current i', 'i'], ['of integration K 1', 'K1']],
    'Remove the absolute value bars. The inductor current i keeps flowing in the same direction and falls towards 0, so it stays positive, and the absolute value of a positive number is the number itself.':
      [['inductor current i', 'i']],
    'Subtract the constant K 1 from both sides, to collect the constants on the right.':
      [['the constant K 1', 'K1']],
    'Plus K 1 leaves the left side and arrives on the right as minus K 1.':
      [['Plus K 1', 'K1']],
    'The constant K 2 minus the constant K 1 is just one unknown constant. Call it K.':
      [['The constant K 2', 'K2'], ['the constant K 1', 'K1']],
    'So far: the inductor current i is equal to minus the time constant tau times its slope, and integrating both sides gave the natural log of the inductor current i, equal to minus t over tau, plus a constant K.':
      [['inductor current i', 'i'], ['t over tau', 'τ'], ['a constant K', 'K'], ['So far', '@write'], ['the natural log', '@done']],
  },
  'pe-l2-transients/rl-discharging-solution': {
    'Last lesson ended here: the natural log of the inductor current i is equal to minus t over the time constant tau, plus a constant K. Now solve for the inductor current i, then find the inductor voltage v L.':
      [['inductor current i', 'i'], ['Last lesson', '@write'], ['plus a constant', '@done']],
    'The same three rules: e to the natural log of y is y, e to a sum is a product, and e to the 0 is 1.':
      [['The same', '@write'], ['to a sum', '@done']],
    'To undo the natural log, raise e to the power of each side.':
      [['To undo', '@write'], ['to the power', '@done']],
    'e to the natural log of something is that something. On the left, the inductor current i is left.':
      [['inductor current i', 'i']],
    'e to the K is just a number that we do not know yet. Call it the constant A. This is the general solution.':
      [['the constant A', 'A']],
    'Now the initial condition. At the time t equal to 0, the inductor current i is still the starting current V s over R, because an inductor current cannot jump. Put both values in.':
      [['inductor current i', 'i'], ['starting current V s', 'Vs']],
    'The starting current V s over R takes the place of the inductor current i on the left.':
      [['starting current V s', 'Vs'], ['inductor current i', 'i']],
    'Minus 0 over the time constant tau is 0, so the exponent is 0.':
      [['time constant tau', 'τ']],
    'The constant A times 1 is the constant A.':
      [['The constant A', 'A']],
    'Read it the other way round: the constant A is equal to the starting current V s over R.':
      [['the constant A', 'A'], ['starting current V s', 'Vs']],
    'The constant A crosses to the left side.':
      [['The constant A', 'A']],
    'The starting current V s over R crosses to the right side.':
      [['starting current V s', 'Vs']],
    'Put the constant A, equal to the starting current V s over R, back into the general solution. That is the solution.':
      [['the constant A', 'A'], ['starting current V s', 'Vs']],
    'The starting current V s over R takes the place of the constant A: the inductor current i of t is equal to the starting current V s over R, times e to the minus t over the time constant tau.':
      [['starting current V s', 'Vs'], ['the constant A', 'A']],
    'Check both ends. At the time t equal to 0 the inductor current i is the starting current V s over R, because e to the 0 is 1. After a long time it has died away to 0.':
      [['Check both', '@write'], ['R, because e', '@done']],
    'Now with numbers: a source voltage V s of 24 volts and a resistance R of 8 ohms before the switch, an inductance L of 0.4 henries, and the time t equal to 0.1 seconds. First the time constant tau, the inductance L over the resistance R.':
      [['time constant tau', 'τ'], ['the inductance L', 'L'], ['the resistance R', 'R'], ['Now with', '@write'], ['0.4 henries, and', '@done']],
    '0.4 henries goes on top, in place of the inductance L.':
      [['the inductance L', 'L']],
    '8 ohms goes underneath, in place of the resistance R.':
      [['the resistance R', 'R']],
    '0.4 divided by 8 is 0.05. So the time constant tau is 50 milliseconds.':
      [['time constant tau', 'τ']],
    'Put the values into the inductor current i of t.':
      [['inductor current i', 'i']],
    '24 takes the place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    '8 takes the place of the resistance R.':
      [['the resistance R', 'R']],
    'And 0.05 takes the place of the time constant tau.':
      [['time constant tau', 'τ']],
    'Check the start: at the time t equal to 0, the inductor current i is 3 times 1, the full 3 amps it had before the switch.':
      [['inductor current i', 'i']],
    'The inductor voltage v L, with its plus where the current comes out, is equal to minus the inductance L, times the derivative of the inductor current i with respect to time t. Put the solution in.':
      [['inductor current i', 'i'], ['The inductor', '@write'], ['times the derivative', '@done']],
    'The solution slides into the derivative, in place of the inductor current i.':
      [['inductor current i', 'i']],
    'The starting current V s over R does not change with time, so it comes out in front of the derivative.':
      [['starting current V s', 'Vs']],
    'The starting current V s over R slides out in front, next to the inductance L.':
      [['starting current V s', 'Vs'], ['the inductance L', 'L']],
    'The derivative of e to the a t is a, times e to the a t. Here a is minus 1 over the time constant tau.':
      [['time constant tau', 'τ']],
    'The time constant tau is the inductance L over the resistance R, so 1 over tau is R over L: dividing by a fraction multiplies by its flip.':
      [['time constant tau', 'τ'], ['the inductance L', 'L'], ['the resistance R', 'R']],
    'The resistance R over the inductance L takes the place of 1 over the time constant tau.':
      [['The resistance R', 'R'], ['the inductance L', 'L']],
    'The inductance L and the resistance R each stand once on top and once underneath, so they cancel. The inductor voltage v L is equal to the source voltage V s, times e to the minus t over the time constant tau.':
      [['The inductance L', 'L'], ['the resistance R', 'R'], ['inductor voltage v L', 'vL'], ['source voltage V s', 'Vs']],
    'With numbers, at the same moment. Put the values into the inductor voltage v L of t.':
      [['With numbers', '@write'], ['into the inductor', '@done']],
    '24 volts takes the place of the source voltage V s.':
      [['source voltage V s', 'Vs']],
    'Check with Kirchhoff: the inductor voltage v L is equal to the resistance R times the current i, 8 times 0.406, which is 3.25 volts.':
      [['inductor voltage v L', 'vL'], ['the resistance R', 'R'], ['the current i', 'i']],
    'To sum up: in RL discharging the inductor current i decays as V s over R, times e to the minus t over tau, and the inductor voltage v L as the source voltage V s, times e to the minus t over tau. The time constant tau is L over R.':
      [['source voltage V s', 'Vs'], ['t over tau', 'τ'], ['To sum', '@write'], ['v L as', '@done']],
  },
  'pe-l2-transients/shortcut': {
    'Each row has a start value at the time t equal to 0, an end value after a long time, and the result. Read down the result column: either a rise, 1 minus e to the minus t over tau, or a decay, e to the minus t over tau.':
      [['t over tau', 'τ'], ['Each row', '@write'], ['column: either a', '@done']],
    'The start values come from one fact: a capacitor voltage and an inductor current cannot jump. The end values from another: in DC steady state, a capacitor carries no current, and an inductor has no voltage.':
      [['The start', '@write'], ['from another: in', '@done']],
    'Put together, every quantity x of t is the end value, plus the start value minus the end value, times e to the minus t over the time constant tau.':
      [['time constant tau', 'τ'], ['Put together', '@write'], ['the end value, times', '@done']],
    'Now the time to reach a value while charging. Start from x equal to the end value X, times 1 minus e to the minus t over tau, and divide both sides by the end value X.':
      [['t over tau', 'τ'], ['end value X', 'X'], ['Now the', '@write'], ['minus e to', '@done']],
    'The end value X leaves the right side and goes under x on the left.':
      [['end value X', 'X']],
    'Add e to the minus t over tau to both sides.':
      [['t over tau', 'τ']],
    'Multiply both sides by minus the time constant tau. On the left only the time t is left.':
      [['time constant tau', 'τ']],
    'The time constant tau leaves the bottom on the left and multiplies on the right.':
      [['time constant tau', 'τ']],
    'With numbers: a source voltage V s of 10 volts and a time constant tau of 1 second. How long until the capacitor voltage v C is 9 volts? Put the values in.':
      [['capacitor voltage v C', 'vC'], ['With numbers', '@write'], ['How long until', '@done']],
    '1 second takes the place of the time constant tau.':
      [['time constant tau', 'τ']],
    '9 volts takes the place of the target x.':
      [['the target x', 'x']],
    'And 10 volts takes the place of the end value X.':
      [['end value X', 'X']],
    'Decaying is shorter. Start from x equal to the start value X 0, times e to the minus t over tau, and divide by the start value X 0.':
      [['t over tau', 'τ'], ['start value X 0', 'X0'], ['Decaying is', '@write'], ['to the minus', '@done']],
    'The start value X 0 goes under x on the left.':
      [['start value X 0', 'X0']],
    'Multiply both sides by minus the time constant tau.':
      [['time constant tau', 'τ']],
    'The time constant tau multiplies on the left.':
      [['time constant tau', 'τ']],
    'Minus the log of a fraction is the log of the fraction flipped: the time t is the time constant tau, times the natural log of the start value X 0 over the target x.':
      [['time constant tau', 'τ'], ['start value X 0', 'X0'], ['the target x', 'x']],
    'With numbers: a starting voltage V s of 20 volts, a time constant tau of half a second, and a target of 5 volts.':
      [['With numbers', '@write'], ['tau of half', '@done']],
    '0.5 seconds takes the place of the time constant tau.':
      [['time constant tau', 'τ']],
    '20 volts takes the place of the start value X 0.':
      [['start value X 0', 'X0']],
    '5 volts takes the place of the target x.':
      [['the target x', 'x']],
    'To sum up: any quantity x is the end value plus the start value minus the end value, times e to the minus t over tau. To find a time, isolate the exponential and take the natural log.':
      [['t over tau', 'τ'], ['To sum', '@write'], ['to the minus', '@done']],
  },
};
