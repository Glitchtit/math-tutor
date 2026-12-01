// Pre-scripted lecture highlights for ee-phasors (format: js/content/cues.js).
export default {
  'ee-phasors/sinusoids-phasors': {
    'Every voltage and current in an AC power system is a sinusoid. Working with sines and cosines directly means differential equations, so engineers use a shortcut: phasors. By the end of this lesson you can turn any sinusoid into a phasor and back.':
      [['is a sinusoid', '@write:2'], ['phasors', '@done:2']],
    'First the time scale. One cycle lasts T seconds, the cycle time. The frequency f is equal to 1 divided by the cycle time T, in cycles per second. And the angular frequency omega is equal to 2 pi times the frequency f, in radians per second.':
      [['The frequency f', 'f#1'], ['1 divided by the cycle time T', ['1', 'T']], ['angular frequency omega', 'ω'], ['the cycle time', '@write:2'], ['is equal to 2 pi', '@done:2']],
    'At 50 hertz the cycle time T is 20 milliseconds, and the angular frequency omega is 2 pi times 50, about 314 radians per second.':
      [['20 milliseconds', '20'], ['about 314', '314'], ['At 50', '@write'], ['about 314', '@done:1']],
    'Here is a voltage v and a current i as rotating arrows. Each arrow turns anticlockwise at the angular frequency omega. Its shadow on the real axis traces the waveform on the right. Press rotate and watch.':
      [['a voltage v', 'v'], ['a current i', 'i'], ['anticlockwise at the angular frequency omega', 'ω']],
    'The current arrow i trails the voltage arrow v by 40 degrees, so the current wave peaks a little later. We say the current i lags the voltage v by 40 degrees.':
      [['trails the voltage', '@write'], ['so the current', '@done:1'], ['We say', '@write:2'], ['40 degrees', '@done:2']],
    'Next, the r m s value V r m s: it is the DC value that would heat a resistor just as much. For a sinusoid, the r m s value V r m s is the peak value V m divided by the square root of 2.':
      [['It is the DC value', 'Vrms'], ['the peak value V m', 'Vm'], ['square root of 2', '2'], ['r m s value', '@write:2'], ['It is the', '@done:2']],
    'Mains voltage of 230 volts is an r m s value. Its peak value V m is 230 times the square root of 2, about 325 volts.':
      [['Its peak value V m', 'Vm'], ['about 325', '325'], ['s value', '@write'], ['about 325', '@done:1']],
    'The voltage phasor V keeps exactly two numbers: the r m s value V r m s and the phase angle theta. The angular frequency omega is left out, because every signal in the circuit rotates at the same angular frequency.':
      [['the r m s value V r m s', 'Vrms'], ['the phase angle theta', 'θ'], ['exactly two', '@write:2'], ['omega is', '@done:2']],
    'To switch between polar and rectangular form you need Euler. The real part x is equal to the length r times the cosine of phi. The imaginary part y is equal to the length times the sine of phi. Going back, the length r is the square root of x squared plus y squared.':
      [['The real part x', 'x#1'], ['the imaginary part y', 'y#1'], ['the length r is', 'r#3'], ['Euler', '@write:2'], ['x squared', '@done:2']],
    'Now the recipe in symbols. The voltage v of t is equal to the amplitude V m, times the cosine of the angular frequency omega times t, plus the phase angle theta. Read off those three numbers.':
      [['V m', 'Vm'], ['omega', 'ω'], ['theta', 'θ'], ['v of t', '@done:1'], ['angular frequency omega', '@done:2']],
    'The amplitude V m goes down into the r m s value V r m s, divided by the square root of 2.':
      [['the r m s value V r m s', 'Vrms']],
    'The angular frequency omega goes into the frequency f, divided by 2 pi.':
      [['the frequency f', 'f']],
    'The phase angle theta is kept just as it is.':
      [['theta', 'θ']],
    'The phasor V is the r m s value V r m s at the phase angle theta. Insert the amplitude V m divided by the square root of 2 for the r m s value V r m s.':
      [['the r m s value V r m s', 'Vrms#1'], ['phase angle theta', 'θ'], ['V m divided by the square root of 2', ['Vm', '2']]],
    'Euler turns the polar form into rectangular form. The length multiplies both the cosine and the j sine.':
      [['the j sine', 'j']],
    'Now with numbers: the voltage v of t is equal to 311 times the cosine of 314.16 t plus 60 degrees. First the frequency f: put the angular frequency omega, 314.16, into the rule: the frequency f is equal to the angular frequency omega divided by 2 pi.':
      [['angular frequency omega, 314.16', '314.16'], ['the frequency f is equal to the angular frequency omega divided by 2 pi', ['f', 'ω']], ['314.16 t', '@done:1'], ['put the angular frequency', '@done:2'], ['the frequency f is equal', '@done:3']],
    '314.16 divided by 2 pi is 50 hertz. A normal 50 hertz supply.':
      [['50 hertz', '50.0']],
    'Next the r m s value V r m s: put 311 volts in for the amplitude V m, and divide by the square root of 2.':
      [['311 volts', '311'], ['for the amplitude V m', 'Vm']],
    '311 divided by 1.414 is 219.9, so the r m s value V r m s is about 220 volts.':
      [['is 219.9', '219.9'], ['about 220', '220']],
    'Build the phasor V from the r m s value V r m s and the phase angle theta.':
      [['the r m s value V r m s', 'Vrms'], ['the phase angle theta', 'θ']],
    'Euler: the length times the cosine of 60 degrees, plus j times the length times the sine of 60 degrees.':
      [['plus j', 'j']],
    'The cosine of 60 degrees is 0.5, and the sine is 0.866. So the voltage phasor V is 110 plus j 190.5 volts.':
      [['110 plus j 190.5', ['110', 'j', '190.5']]],
    'Check by going back to polar form. The square root of 110 squared plus 190.5 squared is 220, and the phase angle theta is 60 degrees. It matches.':
      [['is 220', '220.0'], ['the phase angle theta', 'θ']],
    'The way back is just as easy: multiply the r m s value I r m s by the square root of 2 to get the peak, and put omega t, the angular frequency omega times the time t, back into the cosine.':
      [['the r m s value I r m s', 'Irms'], ['by the square root of 2', '2'], ['omega t', 'ω t'], ['as easy', '@done:1'], ['to get the peak', '@done:2']],
    'Your turn. A current i of 14.14 amps times the cosine of 1000 t minus 30 degrees. Same recipe: the frequency f, the r m s value I r m s, the phasor I, then Euler. One step at a time.':
      [['14.14', '14.14'], ['1000 t', '1000']],
    'Right: the length of the phasor I is the r m s value I r m s. Multiply by the square root of 2 for the peak, 5.66 amps, and the angular frequency omega is 2 pi times 50.':
      [['5.66 amps', '5.66'], ['2 pi times 50', '50']],
    'To sum up: the r m s value V r m s is the peak value V m divided by the square root of 2. The phasor V is the r m s value V r m s at the phase angle theta, and Euler gives the real and imaginary parts.':
      [['the peak value V m divided by the square root of 2', 'Vm'], ['the phase angle theta', 'θ'], ['r m s value V r m s is', '@write:2'], ['the phasor V is', '@done:2']],
  },
  'ee-phasors/inductor-current': {
    'Exercise 1.1 gives you a voltage graph across an inductor and asks for the current i. This lesson shows you how, one interval at a time. But first, the three basic elements.':
      [['a voltage graph', 'fig:v(V)'], ['Exercise 1.1', '@draw']],
    'Here is the voltage v of our worked example, in blue, and the current i it drives through an inductance L of a quarter henry. The current i keeps rising while the voltage v is positive, and stays put once the voltage is zero.':
      [['the voltage v of our worked example', 'v'], ['the current i it drives', 'i'], ['an inductance L of a quarter henry', 'L']],
    'Make the inductance L bigger. The current i reaches only half as far: a bigger inductor resists changes of current more.':
      [['the inductance L', 'L']],
    'Here are the three laws. A resistor: the voltage v is equal to the resistance R times the current i, and its power p turns into heat. An inductor: the voltage v is equal to the inductance L, times the derivative of the current i with respect to time t. A capacitor: the current i is equal to the capacitance C, times the derivative of the voltage v with respect to time t.':
      [['A resistor', 'R'], ['An inductor', 'L'], ['A capacitor', 'C']],
    'The inductor and the capacitor store energy. The inductor stores the energy w L, equal to one half times the inductance L times the current i squared, in its magnetic field. The capacitor stores the energy w C, equal to one half times the capacitance C times the voltage v squared, in its electric field. The example uses an inductance L of a quarter henry.':
      [['one half times the inductance L times the current i squared', 'wL'], ['one half times the capacitance C times the voltage v squared', 'wC'], ['store energy', '@write'], ['the voltage v squared', '@done:1']],
    'The recipe: on every interval, start from the current i at the end of the previous one. As the graph above shows, a flat voltage V gives a straight line of current, a ramp gives a parabola, and zero voltage keeps the current constant.':
      [['the previous one', 'i#2'], ['a flat voltage', 'V'], ['start from', '@write:2'], ['the previous', '@done:2'], ['a flat voltage', '@write:3'], ['keeps the', '@done:3']],
    'Now let us derive the current formula. Start from: the voltage v is equal to the inductance L times the derivative of the current i with respect to time t, and divide both sides by the inductance L.':
      [['by the inductance L', 'L'], ['Start from', '@write:2'], ['and divide', '@done:2']],
    'Integrate both sides from time t nought to time t. The integral of the derivative of the current i is the current i of t, minus the current i of t nought. We call the integration variable tau, so that t can be the upper limit.':
      [['from time t nought', 't0'], ['is the current i of t, minus the current i of t nought', 'i'], ['the integration variable tau', 'τ']],
    'Read it from right to left. The current i of t is equal to the starting current i of t nought, plus 1 over the inductance L, times the integral of the voltage v.':
      [['1 over the inductance', ['1', 'L']], ['the voltage', 'v']],
    'That integral is the area under the graph of the voltage v. Here it is for our example: the shaded region from t nought to t. As the time t moves on, the area grows, and the current i grows with it.':
      [['from t nought to t', 't0']],
    'The inductance L is 0.25 henry, and the inductor starts with no current. On the first interval, the shaded ramp, the voltage v rises from 0 to 2 volts in 2 seconds, so the voltage v in volts is equal to the time t in seconds.':
      [['0.25 henry', '0.25'], ['no current', '@done:1'], ['rises from', '@done:2'], ['is equal', '@done:3']],
    '1 over 0.25 is 4, and adding 0 changes nothing.':
      [['is 4', '4']],
    'The integral of tau is tau squared over 2.':
      [['tau squared over 2', '2']],
    'First we need its equation. It falls 2 volts in 1 second, so the slope k is minus 2 volts per second.':
      [['per second', 'k'], ['falls 2 volts', '@done:1'], ['minus 2', '@done:2']],
    'So the voltage v is equal to minus 2 t plus c. Put in the known point: 2 volts at 3 seconds.':
      [['plus c', 'c']],
    'Add 6 to both sides, to get c alone.':
      [['c alone', 'c']],
    '2 plus 6 is 8. So on the ramp, the voltage v is equal to minus 2 t plus 8. At 4 seconds the voltage v reaches 0, as it should.':
      [['is 8', '8']],
    'Now integrate on this interval, from 3 seconds, starting with 16 amps: the starting current i of 3.':
      [['from 3 seconds', '3'], ['16 amps', '16']],
    'Upper limit minus lower limit. At tau equals 3 we get minus 9 plus 24.':
      [['minus 9 plus 24', ['9', '24']]],
    'Minus 9 plus 24 is 15.':
      [['is 15', '15']],
    'Multiply the 4 into the bracket.':
      [['the 4', '4']],
    'Minus 60 plus 16 is minus 44.':
      [['is minus 44', '44']],
    'Your turn: a half-henry inductor with a new voltage graph. Flat at 3 volts, a ramp down to minus 3 volts, flat again, then zero.':
      [['a new voltage graph', '@draw']],
    'To sum up: the inductor current i of t is the starting current i of t nought, plus 1 over the inductance L, times the area under the voltage v. Work interval by interval, and carry the end value forward.':
      [['the starting current', 'i#2'], ['1 over the inductance', ['1', 'L']], ['the voltage', 'v'], ['the inductor current', '@done:1'], ['the starting', '@done:2']],
  },
  'ee-phasors/series-rlc': {
    'With inductors and capacitors in a circuit, the time domain gives differential equations. In the frequency domain, every element simply obeys Ohm’s law with a complex impedance Z. This lesson works through Example 1 from the lecture.':
      [['gives differential', '@write:2'], ['complex impedance', '@done:2']],
    'The circuit: 40 ohms, 5 millihenries and 1.25 microfarads in series, fed by 600 volts times the cosine of 8000 t plus 20 degrees. The same current I flows through all three, so we use it as the reference.':
      [['40 ohms', 'fig:R40Ω'], ['5 millihenries', 'fig:jXLj40Ω'], ['1.25 microfarads', 'fig:−jXC−j100Ω'], ['fed by', 'fig:source#1'], ['The same current I', 'fig:I'], ['The circuit', '@draw']],
    'Placed head to tail they add up to the source voltage V, the green arrow. That picture is Kirchhoff’s voltage law for phasors. Notice the capacitor drop V C alone is bigger than the source voltage V.':
      [['the source voltage', 'V'], ['the capacitor drop', 'VC'], ['they add up', '@write'], ['law for phasors', '@done:1']],
    'The impedances. The impedance Z R of a resistor is just its resistance R. The impedance Z L of an inductor is j times the angular frequency omega times the inductance L, which we write as j times the inductive reactance X L. The impedance Z C of a capacitor is 1 over j times the angular frequency omega times the capacitance C, which is minus j times the capacitive reactance X C.':
      [['is just its resistance R', 'ZR'], ['The impedance Z L of an inductor', 'ZL'], ['inductive reactance X L', 'XL'], ['The impedance Z C of a capacitor', 'ZC'], ['capacitive reactance X C', 'XC'], ['The impedance Z R of a resistor', '@write:2'], ['over j times the angular frequency', '@done:2']],
    'An impedance Z has a real part, the resistance R, and an imaginary part, the reactance X. The inverse of the impedance Z is the admittance Y, with the conductance G and the susceptance B.':
      [['the resistance R', 'R'], ['the reactance X', 'X'], ['admittance Y', 'Y'], ['conductance G', 'G'], ['susceptance B', 'B'], ['real part', '@done:1'], ['is the admittance', '@done:2']],
    'One more tool: in polar form, to divide, divide the lengths and subtract the angles.':
      [['divide the lengths', ['r1', 'r2']], ['subtract the angles', ['φ1', 'φ2']], ['in polar form', '@write:2'], ['subtract the', '@done:2']],
    'Now the derivation. Kirchhoff’s voltage law says the source voltage V is equal to the sum of the three drops V R, V L and V C, and each drop is its impedance times the same current I.':
      [['the source', 'V'], ['the three drops', ['VR', 'VL', 'VC']], ['the same current I', 'I'], ['says the', '@done:1'], ['is equal to the sum', '@done:2']],
    'All three terms contain the current I. Take out the common factor.':
      [['contain the current I', 'I']],
    'Take j out of the two reactances. The inductive reactance X L minus the capacitive reactance X C is the net reactance X.':
      [['Take j', 'j'], ['The inductive reactance X L minus the capacitive reactance X C', ['XL', 'XC']]],
    'Call the whole bracket Z, the total impedance.':
      [['the whole bracket Z', 'Z']],
    'Divide both sides by the impedance Z.':
      [['the impedance Z', 'Z']],
    'Read it from right to left: the current I is equal to the voltage V divided by the impedance Z.':
      [['the current I is equal', 'I']],
    'In polar form: divide the lengths, and subtract the angle phi of the impedance from the angle theta V of the voltage.':
      [['the angle phi of the impedance', 'φ'], ['the angle theta V of the voltage', 'θV']],
    'Now the numbers of Example 1. The angular frequency omega is 8000 radians per second. The inductive reactance X L is 8000 times 0.005, which is 40 ohms.':
      [['8000 times 0.005', ['8000', '0.005']], ['40 ohms', ['XL', '40']], ['angular frequency omega is', '@done:1'], ['times 0.005', '@done:2'], ['40 ohms', '@done:3']],
    'The capacitive reactance X C is 1 over 8000 times 1.25 micro. That is 1 over 0.01, so 100 ohms.':
      [['capacitive reactance X C', 'XC'], ['100 ohms', '100']],
    'The voltage phasor V: 600 divided by the square root of 2 is 424.3 volts, at 20 degrees.':
      [['600 divided by the square root of 2', '600']],
    '40 minus 100 is minus 60. So the impedance Z is 40 minus j 60 ohms. A negative reactance X: the circuit is capacitive.':
      [['40 minus j 60', 'j 60']],
    'The length of the impedance Z: the square root of 40 squared plus 60 squared, 72.11 ohms.':
      [['72.11', '72.11']],
    'The angle phi of the impedance Z: the inverse tangent of minus 60 over 40, minus 56.31 degrees.':
      [['The angle phi', 'φ']],
    'Now the current I is equal to the voltage V divided by the impedance Z.':
      [['the voltage V divided by the impedance Z', ['V', 'Z']]],
    '424.3 over 72.11 is 5.884 amps, and 20 plus 56.31 is 76.31 degrees. The current I leads the voltage V: capacitive.':
      [['5.884 amps', '5.884∠76.3']],
    'Back to the time domain: multiply by the square root of 2 for the peak, 8.32 amps, and put 8000 t back to get the current i of t.':
      [['8.32 amps', '8.32'], ['8000 t', '8000']],
    'Check: the impedance Z times the current I. 72.11 times 5.884 is 424.3, and the angles add to 20 degrees. That is the source voltage V.':
      [['the impedance Z times the current I', ['Z', 'I']]],
    'Right: 1 over 50 at 36.87 degrees is 0.02 at minus 36.87 degrees, which is 0.016 minus j 0.012 siemens.':
      [['0.016 minus j 0.012', ['0.016', '0.012']]],
    'To sum up: find the reactances X L and X C, add the impedances, divide the voltage phasor V by the impedance Z in polar form, and multiply by the square root of 2 to get back to the current i of t.':
      [['add the impedances', ['XL', 'XC']], ['the voltage phasor', 'V'], ['find the', '@done:1'], ['by the impedance', '@done:2']],
  },
};
