// Pre-scripted lecture highlights for ee-phasors (format: js/content/cues.js).
export default {
  'ee-phasors/sinusoids-phasors': {
    'First the time scale. One cycle lasts T seconds, the cycle time. The frequency f is 1 over T, cycles per second. And the angular frequency omega is 2 pi f, radians per second.':
      [['lasts T seconds', 'T'], ['The frequency f', 'f#1'], ['1 over T', ['1', 'T']], ['angular frequency omega', 'ω']],
    'At 50 hertz one cycle lasts 20 milliseconds, and omega is 2 pi times 50, about 314 radians per second.':
      [['At 50 hertz', '50#1'], ['20 milliseconds', '20'], ['about 314', '314']],
    'Here is a voltage v and a current i as rotating arrows. Each arrow turns anticlockwise at omega. Its shadow on the real axis traces the waveform on the right. Press rotate and watch.':
      [['a voltage v', 'v'], ['a current i', 'i'], ['anticlockwise at omega', 'ω']],
    'Next, the r m s value. It is the DC value that would heat a resistor just as much. For a sinusoid it is the peak divided by the square root of 2.':
      [['the r m s value', 'Vrms'], ['the peak', 'Vm'], ['square root of 2', '2']],
    'Mains voltage of 230 volts is an r m s value. Its peak is 230 times the square root of 2, about 325 volts.':
      [['Its peak', 'Vm'], ['about 325', '325']],
    'The phasor keeps exactly two numbers: the r m s value and the phase angle. Omega is left out, because every signal in the circuit rotates at the same omega.':
      [['the r m s value', 'Vrms'], ['the phase angle', 'θ']],
    'To switch between polar and rectangular form you need Euler. The real part x is the length r times cos phi, the imaginary part y is r times sin phi. Going back, the length r is the square root of x squared plus y squared.':
      [['The real part x', 'x#1'], ['the imaginary part y', 'y#1'], ['the length r is', 'r#3']],
    'Now the recipe in symbols. Start from v of t equals V m times cos of omega t plus theta, and read off the three numbers.':
      [['V m', 'Vm'], ['omega', 'ω'], ['theta', 'θ']],
    'The amplitude V m goes down into the r m s value, divided by the square root of 2.':
      [['the r m s value', 'Vrms']],
    'Omega goes into the frequency, divided by 2 pi.':
      [['the frequency', 'f']],
    'The phase angle theta is kept just as it is.':
      [['theta', 'θ']],
    'The phasor is the r m s value at the angle theta. Insert V m over root 2 for the r m s value.':
      [['the r m s value', 'Vrms#1'], ['the angle theta', 'θ'], ['V m over root 2', ['Vm', '2']]],
    'Euler turns the polar form into rectangular form. The length multiplies both the cosine and the j sine.':
      [['the j sine', 'j']],
    'Now with numbers: v of t equals 311 cos of 314.16 t plus 60 degrees. First the frequency: put omega equals 314.16 into f equals omega over 2 pi.':
      [['omega equals 314.16', '314.16'], ['f equals omega over 2 pi', ['f', 'ω']]],
    '314.16 divided by 2 pi is 50 hertz. A normal 50 hertz supply.':
      [['50 hertz', '50.0']],
    'Next the r m s value: put the amplitude 311 volts into V m over root 2.':
      [['311 volts', '311'], ['V m over root 2', 'Vm']],
    '311 divided by 1.414 is 219.9, so about 220 volts r m s.':
      [['is 219.9', '219.9'], ['about 220', '220']],
    'Build the phasor from the r m s value and the angle.':
      [['the r m s value', 'Vrms'], ['the angle', 'θ']],
    'Euler: length times cos 60, plus j times length times sin 60.':
      [['plus j', 'j']],
    'Cos 60 is 0.5 and sin 60 is 0.866. So V is 110 plus j 190.5 volts.':
      [['110 plus j 190.5', ['110', 'j', '190.5']]],
    'Check by going back to polar form. The square root of 110 squared plus 190.5 squared is 220, and the angle is 60 degrees. It matches.':
      [['is 220', '220.0'], ['the angle', 'θ']],
    'The way back is just as easy: multiply the r m s value by root 2 to get the peak, and put omega t back into the cosine.':
      [['the r m s value', 'Irms'], ['by root 2', '2'], ['omega t', 'ω t']],
    'Your turn. A current of 14.14 cos of 1000 t minus 30 degrees. Same recipe: frequency, r m s value, phasor, then Euler. One step at a time.':
      [['14.14', '14.14'], ['1000 t', '1000']],
    'Right: the phasor length is the r m s value. Multiply by root 2 for the peak, 5.66 amps, and omega is 2 pi times 50.':
      [['5.66 amps', '5.66'], ['2 pi times 50', '50']],
    'To sum up: r m s is peak over root 2, the phasor is r m s value at the phase angle, and Euler gives the real and imaginary parts.':
      [['peak over root 2', ['Vm', '2']], ['the phase angle', 'θ']],
  },
  'ee-phasors/inductor-current': {
    'Exercise 1.1 gives you a voltage graph across an inductor and asks for the current. This lesson shows you how, one interval at a time. But first, the three basic elements.':
      [['a voltage graph', 'fig:v(V)']],
    'Here is the voltage of our worked example, in blue, and the current it drives through a quarter-henry inductor. The current keeps rising while the voltage is positive, and stays put once the voltage is zero.':
      [['the voltage of our worked example', 'v'], ['the current it drives', 'i'], ['quarter-henry inductor', 'L']],
    'Make the inductance bigger. The current reaches only half as far: a bigger inductor resists changes of current more.':
      [['the inductance', 'L']],
    'Here are the three laws. A resistor: v equals R i, and its power turns into heat. An inductor: v equals L times d i by d t. A capacitor: i equals C times d v by d t.':
      [['A resistor', 'R'], ['An inductor', 'L'], ['A capacitor', 'C']],
    'The inductor and the capacitor store energy: one half L i squared in the magnetic field, one half C v squared in the electric field. The example uses a quarter henry.':
      [['one half L i squared', 'wL'], ['one half C v squared', 'wC']],
    'The recipe: on every interval, start from the current at the end of the previous one. As the graph above shows, a flat voltage gives a straight line of current, a ramp gives a parabola, and zero voltage keeps the current constant.':
      [['start from the current', 'i#2'], ['a flat voltage', 'V']],
    'Now let us derive the current formula. Start from v equals L d i by d t, and divide both sides by L.':
      [['by L', 'L']],
    'Integrate both sides from t nought to t. The integral of d i by d tau is i of t minus i of t nought. We call the integration variable tau, so that t can be the upper limit.':
      [['from t nought', 't0'], ['is i of t minus i of t nought', 'i'], ['the integration variable tau', 'τ']],
    'Read it from right to left. The current at time t is the starting current plus 1 over L times the integral of the voltage.':
      [['1 over L', ['1', 'L']], ['the voltage', 'v']],
    'That integral is the area under the voltage graph. Here it is for our example: the shaded region from t nought to t. As t moves on, the area grows, and the current grows with it.':
      [['from t nought to t', 't0']],
    'The inductor is 0.25 henry and starts with no current. On the first interval, the shaded ramp, the voltage rises from 0 to 2 volts in 2 seconds, so v equals t.':
      [['0.25 henry', '0.25']],
    '1 over 0.25 is 4, and adding 0 changes nothing.':
      [['is 4', '4']],
    'The integral of tau is tau squared over 2.':
      [['tau squared over 2', '2']],
    'First we need its equation. It falls 2 volts in 1 second, so the slope is minus 2 volts per second.':
      [['the slope', 'k']],
    'So v equals minus 2 t plus c. Put in the known point: 2 volts at 3 seconds.':
      [['plus c', 'c']],
    'Add 6 to both sides, to get c alone.':
      [['c alone', 'c']],
    '2 plus 6 is 8. So the ramp is v equals minus 2 t plus 8. At 4 seconds it reaches 0, as it should.':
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
    'To sum up: the inductor current is the starting current plus 1 over L times the area under the voltage. Work interval by interval, and carry the end value forward.':
      [['the starting current', 'i#2'], ['1 over L', ['1', 'L']], ['the voltage', 'v']],
  },
  'ee-phasors/series-rlc': {
    'The circuit: 40 ohms, 5 millihenries and 1.25 microfarads in series, fed by 600 cos of 8000 t plus 20 degrees. The same current I flows through all three, so we use it as the reference.':
      [['40 ohms', 'fig:R40Ω'], ['5 millihenries', 'fig:jXLj40Ω'], ['1.25 microfarads', 'fig:−jXC−j100Ω'], ['fed by', 'fig:source#1'], ['The same current I', 'fig:I']],
    'Placed head to tail they add up to the source voltage, the green arrow. That picture is Kirchhoff’s voltage law for phasors. Notice the capacitor drop alone is bigger than the source voltage.':
      [['the source voltage', 'V'], ['the capacitor drop', 'VC']],
    'The impedances. A resistor is just R. An inductor is j omega L, which we write j X L. A capacitor is 1 over j omega C, which is minus j X C.':
      [['A resistor', 'ZR'], ['An inductor', 'ZL'], ['j X L', 'XL'], ['A capacitor', 'ZC'], ['minus j X C', 'XC']],
    'An impedance has a real part, the resistance, and an imaginary part, the reactance. Its inverse is the admittance Y, with conductance G and susceptance B.':
      [['the resistance', 'R'], ['the reactance', 'X'], ['admittance Y', 'Y'], ['conductance G', 'G'], ['susceptance B', 'B']],
    'One more tool: in polar form, to divide, divide the lengths and subtract the angles.':
      [['divide the lengths', ['r1', 'r2']], ['subtract the angles', ['φ1', 'φ2']]],
    'Now the derivation. K V L says the source equals the three drops, and each drop is impedance times the same current I.':
      [['the source', 'V'], ['the three drops', ['VR', 'VL', 'VC']], ['the same current I', 'I']],
    'All three terms contain I. Take out the common factor.':
      [['contain I', 'I']],
    'Take j out of the two reactances. X L minus X C is the net reactance.':
      [['Take j', 'j'], ['X L minus X C', ['XL', 'XC']]],
    'Call the whole bracket Z, the total impedance.':
      [['the whole bracket Z', 'Z']],
    'Divide both sides by Z.':
      [['by Z', 'Z']],
    'Read it from right to left: I equals V over Z.':
      [['I equals', 'I']],
    'In polar form: divide the lengths, and subtract the angle of Z from the angle of V.':
      [['the angle of Z', 'φ'], ['the angle of V', 'θV']],
    'Now the numbers of Example 1. Omega is 8000. The inductive reactance is 8000 times 0.005, which is 40 ohms.':
      [['inductive reactance', 'XL'], ['8000 times 0.005', ['8000', '0.005']], ['40 ohms', '40']],
    'The capacitive reactance is 1 over 8000 times 1.25 micro. That is 1 over 0.01, so 100 ohms.':
      [['capacitive reactance', 'XC'], ['100 ohms', '100']],
    'The voltage phasor: 600 over root 2 is 424.3 volts, at 20 degrees.':
      [['600 over root 2', '600']],
    '40 minus 100 is minus 60. So Z is 40 minus j 60 ohms. Negative reactance: the circuit is capacitive.':
      [['40 minus j 60', 'j 60']],
    'The length of Z: the square root of 40 squared plus 60 squared, 72.11 ohms.':
      [['72.11', '72.11']],
    'The angle: the inverse tangent of minus 60 over 40, minus 56.31 degrees.':
      [['The angle', 'φ']],
    'Now I equals V over Z.':
      [['V over Z', ['V', 'Z']]],
    '424.3 over 72.11 is 5.884 amps, and 20 plus 56.31 is 76.31 degrees. The current leads the voltage: capacitive.':
      [['5.884 amps', '5.884∠76.3']],
    'Back to the time domain: multiply by root 2 for the peak, 8.32 amps, and put 8000 t back.':
      [['8.32 amps', '8.32'], ['8000 t', '8000']],
    'Check: Z times I. 72.11 times 5.884 is 424.3, and the angles add to 20 degrees. That is the source voltage.':
      [['Z times I', ['Z', 'I']]],
    'Right: 1 over 50 at 36.87 degrees is 0.02 at minus 36.87 degrees, which is 0.016 minus j 0.012 siemens.':
      [['0.016 minus j 0.012', ['0.016', '0.012']]],
    'To sum up: find the reactances, add the impedances, divide the voltage phasor by Z in polar form, and multiply by root 2 to get back to i of t.':
      [['the reactances', ['XL', 'XC']], ['the voltage phasor', 'V']],
  },
};
