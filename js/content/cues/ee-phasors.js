// Pre-scripted lecture highlights for ee-phasors (format: js/content/cues.js).
export default {
  'ee-phasors/sinusoids-phasors': {
    'Every voltage and current in an AC power system is a sinusoid. Working with sines and cosines directly means differential equations, so engineers use a shortcut: phasors. By the end of this lesson you can turn any sinusoid into a phasor and back.':
      [['is a sinusoid', '@write:2'], ['phasors', '@done:2']],
    'First the time scale. One cycle lasts T seconds, the cycle time. The frequency f is equal to 1 divided by the cycle time, in cycles per second. And the angular frequency omega is equal to 2 pi times the frequency, in radians per second.':
      [['The frequency f', 'f#1'], ['1 divided by the cycle time', ['1', 'T']], ['angular frequency omega', 'ω'], ['the cycle time', '@write:2'], ['is equal to 2 pi', '@done:2']],
    'At 50 hertz one cycle lasts 20 milliseconds, and the angular frequency is 2 pi times 50, about 314 radians per second.':
      [['20 milliseconds', '20'], ['about 314', '314'], ['At 50', '@write'], ['about 314', '@done:1']],
    'Here is a voltage v and a current i as rotating arrows. Each arrow turns anticlockwise at the angular frequency omega. Its shadow on the real axis traces the waveform on the right. Press rotate and watch.':
      [['a voltage v', 'v'], ['a current i', 'i'], ['anticlockwise at the angular frequency omega', 'ω']],
    'The current arrow trails the voltage arrow by 40 degrees, so the current wave peaks a little later. We say the current lags the voltage by 40 degrees.':
      [['trails the voltage', '@write'], ['so the current', '@done:1'], ['We say', '@write:2'], ['40 degrees', '@done:2']],
    'Next, the r m s value. It is the DC value that would heat a resistor just as much. For a sinusoid it is the peak divided by the square root of 2.':
      [['It is the DC value', 'Vrms'], ['the peak', 'Vm'], ['square root of 2', '2'], ['r m s value', '@write:2'], ['It is the', '@done:2']],
    'Mains voltage of 230 volts is an r m s value. Its peak is 230 times the square root of 2, about 325 volts.':
      [['Its peak', 'Vm'], ['about 325', '325'], ['s value', '@write'], ['about 325', '@done:1']],
    'The phasor keeps exactly two numbers: the r m s value and the phase angle. The angular frequency omega is left out, because every signal in the circuit rotates at the same angular frequency.':
      [['the r m s value', 'Vrms'], ['the phase angle', 'θ'], ['exactly two', '@write:2'], ['omega is', '@done:2']],
    'To switch between polar and rectangular form you need Euler. The real part x is equal to the length r times the cosine of phi. The imaginary part y is equal to the length times the sine of phi. Going back, the length r is the square root of x squared plus y squared.':
      [['The real part x', 'x#1'], ['the imaginary part y', 'y#1'], ['the length r is', 'r#3'], ['Euler', '@write:2'], ['x squared', '@done:2']],
    'Now the recipe in symbols. The voltage v of t is equal to the amplitude V m, times the cosine of the angular frequency omega times t, plus the phase angle theta. Read off those three numbers.':
      [['V m', 'Vm'], ['omega', 'ω'], ['theta', 'θ'], ['v of t', '@done:1'], ['angular frequency omega', '@done:2']],
    'The amplitude V m goes down into the r m s value, divided by the square root of 2.':
      [['the r m s value', 'Vrms']],
    'The angular frequency omega goes into the frequency, divided by 2 pi.':
      [['the frequency', 'f']],
    'The phase angle theta is kept just as it is.':
      [['theta', 'θ']],
    'The phasor is the r m s value at the phase angle theta. Insert the amplitude V m divided by the square root of 2 for the r m s value.':
      [['the r m s value', 'Vrms#1'], ['phase angle theta', 'θ'], ['V m divided by the square root of 2', ['Vm', '2']]],
    'Euler turns the polar form into rectangular form. The length multiplies both the cosine and the j sine.':
      [['the j sine', 'j']],
    'Now with numbers: the voltage v of t is equal to 311 times the cosine of 314.16 t plus 60 degrees. First the frequency: put the angular frequency, 314.16, into the rule: the frequency is equal to the angular frequency divided by 2 pi.':
      [['angular frequency, 314.16', '314.16'], ['the frequency is equal to the angular frequency divided by 2 pi', ['f', 'ω']], ['314.16 t', '@done:1'], ['put the angular frequency', '@done:2'], ['the frequency is equal', '@done:3']],
    '314.16 divided by 2 pi is 50 hertz. A normal 50 hertz supply.':
      [['50 hertz', '50.0']],
    'Next the r m s value: put 311 volts in for the amplitude, and divide by the square root of 2.':
      [['311 volts', '311'], ['for the amplitude', 'Vm']],
    '311 divided by 1.414 is 219.9, so about 220 volts r m s.':
      [['is 219.9', '219.9'], ['about 220', '220']],
    'Build the phasor from the r m s value and the phase angle.':
      [['the r m s value', 'Vrms'], ['the phase angle', 'θ']],
    'Euler: the length times the cosine of 60 degrees, plus j times the length times the sine of 60 degrees.':
      [['plus j', 'j']],
    'The cosine of 60 degrees is 0.5, and the sine is 0.866. So the voltage phasor is 110 plus j 190.5 volts.':
      [['110 plus j 190.5', ['110', 'j', '190.5']]],
    'Check by going back to polar form. The square root of 110 squared plus 190.5 squared is 220, and the angle is 60 degrees. It matches.':
      [['is 220', '220.0'], ['the angle', 'θ']],
    'The way back is just as easy: multiply the r m s value by the square root of 2 to get the peak, and put omega t, the angular frequency times time, back into the cosine.':
      [['the r m s value', 'Irms'], ['by the square root of 2', '2'], ['omega t', 'ω t'], ['as easy', '@done:1'], ['to get the peak', '@done:2']],
    'Your turn. A current of 14.14 amps times the cosine of 1000 t minus 30 degrees. Same recipe: frequency, r m s value, phasor, then Euler. One step at a time.':
      [['14.14', '14.14'], ['1000 t', '1000']],
    'Right: the phasor length is the r m s value. Multiply by the square root of 2 for the peak, 5.66 amps, and the angular frequency is 2 pi times 50.':
      [['5.66 amps', '5.66'], ['2 pi times 50', '50']],
    'To sum up: the r m s value is the peak divided by the square root of 2. The phasor is the r m s value at the phase angle, and Euler gives the real and imaginary parts.':
      [['the peak divided by the square root of 2', 'Vm'], ['the phase angle', 'θ'], ['r m s value is', '@write:2'], ['the phasor is', '@done:2']],
  },
  'ee-phasors/inductor-current': {
    'Exercise 1.1 gives you a voltage graph across an inductor and asks for the current. This lesson shows you how, one interval at a time. But first, the three basic elements.':
      [['a voltage graph', 'fig:v(V)'], ['Exercise 1.1', '@draw']],
    'Here is the voltage of our worked example, in blue, and the current it drives through a quarter-henry inductor. The current keeps rising while the voltage is positive, and stays put once the voltage is zero.':
      [['the voltage of our worked example', 'v'], ['the current it drives', 'i'], ['quarter-henry inductor', 'L']],
    'Make the inductance bigger. The current reaches only half as far: a bigger inductor resists changes of current more.':
      [['the inductance', 'L']],
    'Here are the three laws. A resistor: the voltage is equal to the resistance R times the current, and its power turns into heat. An inductor: the voltage is equal to the inductance L, times the derivative of the current with respect to time. A capacitor: the current is equal to the capacitance C, times the derivative of the voltage with respect to time.':
      [['A resistor', 'R'], ['An inductor', 'L'], ['A capacitor', 'C']],
    'The inductor and the capacitor store energy. The inductor stores one half times the inductance times the current squared, in its magnetic field. The capacitor stores one half times the capacitance times the voltage squared, in its electric field. The example uses a quarter henry.':
      [['one half times the inductance times the current squared', 'wL'], ['one half times the capacitance times the voltage squared', 'wC'], ['store energy', '@write'], ['the voltage squared', '@done:1']],
    'The recipe: on every interval, start from the current at the end of the previous one. As the graph above shows, a flat voltage gives a straight line of current, a ramp gives a parabola, and zero voltage keeps the current constant.':
      [['the previous one', 'i#2'], ['a flat voltage', 'V'], ['start from', '@write:2'], ['the previous', '@done:2'], ['a flat voltage', '@write:3'], ['keeps the', '@done:3']],
    'Now let us derive the current formula. Start from: the voltage is equal to the inductance times the derivative of the current with respect to time, and divide both sides by the inductance L.':
      [['the inductance L', 'L'], ['Start from', '@write:2'], ['and divide', '@done:2']],
    'Integrate both sides from time t nought to time t. The integral of the derivative of the current is the current at time t, minus the current at time t nought. We call the integration variable tau, so that t can be the upper limit.':
      [['from time t nought', 't0'], ['is the current at time t, minus the current at time t nought', 'i'], ['the integration variable tau', 'τ']],
    'Read it from right to left. The current at time t is equal to the starting current, plus 1 over the inductance, times the integral of the voltage.':
      [['1 over the inductance', ['1', 'L']], ['the voltage', 'v']],
    'That integral is the area under the voltage graph. Here it is for our example: the shaded region from t nought to t. As t moves on, the area grows, and the current grows with it.':
      [['from t nought to t', 't0']],
    'The inductor is 0.25 henry and starts with no current. On the first interval, the shaded ramp, the voltage rises from 0 to 2 volts in 2 seconds, so the voltage in volts is equal to the time in seconds.':
      [['0.25 henry', '0.25'], ['no current', '@done:1'], ['rises from', '@done:2'], ['is equal', '@done:3']],
    '1 over 0.25 is 4, and adding 0 changes nothing.':
      [['is 4', '4']],
    'The integral of tau is tau squared over 2.':
      [['tau squared over 2', '2']],
    'First we need its equation. It falls 2 volts in 1 second, so the slope is minus 2 volts per second.':
      [['per second', 'k'], ['falls 2 volts', '@done:1'], ['minus 2', '@done:2']],
    'So the voltage is equal to minus 2 t plus c. Put in the known point: 2 volts at 3 seconds.':
      [['plus c', 'c']],
    'Add 6 to both sides, to get c alone.':
      [['c alone', 'c']],
    '2 plus 6 is 8. So on the ramp, the voltage is equal to minus 2 t plus 8. At 4 seconds it reaches 0, as it should.':
      [['is 8', '8']],
    'Now integrate on this interval, from 3 seconds, starting with 16 amps.':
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
    'To sum up: the inductor current is the starting current, plus 1 over the inductance, times the area under the voltage. Work interval by interval, and carry the end value forward.':
      [['the starting current', 'i#2'], ['1 over the inductance', ['1', 'L']], ['the voltage', 'v'], ['the inductor current', '@done:1'], ['the starting', '@done:2']],
  },
  'ee-phasors/series-rlc': {
    'With inductors and capacitors in a circuit, the time domain gives differential equations. In the frequency domain, every element simply obeys Ohm’s law with a complex impedance. This lesson works through Example 1 from the lecture.':
      [['gives differential', '@write:2'], ['complex impedance', '@done:2']],
    'The circuit: 40 ohms, 5 millihenries and 1.25 microfarads in series, fed by 600 volts times the cosine of 8000 t plus 20 degrees. The same current I flows through all three, so we use it as the reference.':
      [['40 ohms', 'fig:R40Ω'], ['5 millihenries', 'fig:jXLj40Ω'], ['1.25 microfarads', 'fig:−jXC−j100Ω'], ['fed by', 'fig:source#1'], ['The same current I', 'fig:I'], ['The circuit', '@draw']],
    'Placed head to tail they add up to the source voltage, the green arrow. That picture is Kirchhoff’s voltage law for phasors. Notice the capacitor drop alone is bigger than the source voltage.':
      [['the source voltage', 'V'], ['the capacitor drop', 'VC'], ['they add up', '@write'], ['law for phasors', '@done:1']],
    'The impedances. A resistor is just its resistance R. An inductor is j times the angular frequency times the inductance, which we write as j times the inductive reactance X L. A capacitor is 1 over j times the angular frequency times the capacitance, which is minus j times the capacitive reactance X C.':
      [['is just its resistance R', 'ZR'], ['An inductor', 'ZL'], ['inductive reactance X L', 'XL'], ['A capacitor', 'ZC'], ['capacitive reactance X C', 'XC'], ['A resistor', '@write:2'], ['over j times the angular frequency', '@done:2']],
    'An impedance has a real part, the resistance, and an imaginary part, the reactance. Its inverse is the admittance Y, with conductance G and susceptance B.':
      [['the resistance', 'R'], ['the reactance', 'X'], ['admittance Y', 'Y'], ['conductance G', 'G'], ['susceptance B', 'B'], ['real part', '@done:1'], ['is the admittance', '@done:2']],
    'One more tool: in polar form, to divide, divide the lengths and subtract the angles.':
      [['divide the lengths', ['r1', 'r2']], ['subtract the angles', ['φ1', 'φ2']], ['in polar form', '@write:2'], ['subtract the', '@done:2']],
    'Now the derivation. Kirchhoff’s voltage law says the source voltage is equal to the sum of the three drops, and each drop is its impedance times the same current I.':
      [['the source', 'V'], ['the three drops', ['VR', 'VL', 'VC']], ['the same current I', 'I'], ['says the', '@done:1'], ['is equal to the sum', '@done:2']],
    'All three terms contain the current I. Take out the common factor.':
      [['contain the current I', 'I']],
    'Take j out of the two reactances. The inductive reactance minus the capacitive reactance is the net reactance.':
      [['Take j', 'j'], ['The inductive reactance minus the capacitive reactance', ['XL', 'XC']]],
    'Call the whole bracket Z, the total impedance.':
      [['the whole bracket Z', 'Z']],
    'Divide both sides by the impedance Z.':
      [['the impedance Z', 'Z']],
    'Read it from right to left: the current is equal to the voltage divided by the impedance.':
      [['the current is equal', 'I']],
    'In polar form: divide the lengths, and subtract the angle of the impedance from the angle of the voltage.':
      [['the angle of the impedance', 'φ'], ['the angle of the voltage', 'θV']],
    'Now the numbers of Example 1. The angular frequency is 8000. The inductive reactance is 8000 times 0.005, which is 40 ohms.':
      [['8000 times 0.005', ['8000', '0.005']], ['40 ohms', ['XL', '40']], ['angular frequency is', '@done:1'], ['times 0.005', '@done:2'], ['40 ohms', '@done:3']],
    'The capacitive reactance is 1 over 8000 times 1.25 micro. That is 1 over 0.01, so 100 ohms.':
      [['capacitive reactance', 'XC'], ['100 ohms', '100']],
    'The voltage phasor: 600 divided by the square root of 2 is 424.3 volts, at 20 degrees.':
      [['600 divided by the square root of 2', '600']],
    '40 minus 100 is minus 60. So the impedance is 40 minus j 60 ohms. Negative reactance: the circuit is capacitive.':
      [['40 minus j 60', 'j 60']],
    'The length of the impedance: the square root of 40 squared plus 60 squared, 72.11 ohms.':
      [['72.11', '72.11']],
    'The angle of the impedance: the inverse tangent of minus 60 over 40, minus 56.31 degrees.':
      [['The angle', 'φ']],
    'Now the current is equal to the voltage divided by the impedance.':
      [['the voltage divided by the impedance', ['V', 'Z']]],
    '424.3 over 72.11 is 5.884 amps, and 20 plus 56.31 is 76.31 degrees. The current leads the voltage: capacitive.':
      [['5.884 amps', '5.884∠76.3']],
    'Back to the time domain: multiply by the square root of 2 for the peak, 8.32 amps, and put 8000 t back.':
      [['8.32 amps', '8.32'], ['8000 t', '8000']],
    'Check: the impedance times the current. 72.11 times 5.884 is 424.3, and the angles add to 20 degrees. That is the source voltage.':
      [['the impedance times the current', ['Z', 'I']]],
    'Right: 1 over 50 at 36.87 degrees is 0.02 at minus 36.87 degrees, which is 0.016 minus j 0.012 siemens.':
      [['0.016 minus j 0.012', ['0.016', '0.012']]],
    'To sum up: find the reactances, add the impedances, divide the voltage phasor by the impedance in polar form, and multiply by the square root of 2 to get back to the current i of t.':
      [['add the impedances', ['XL', 'XC']], ['the voltage phasor', 'V'], ['find the', '@done:1'], ['by the impedance', '@done:2']],
  },
};
