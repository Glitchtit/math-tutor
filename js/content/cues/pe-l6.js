// Pre-scripted lecture highlights for pe-l6 (format: js/content/cues.js). Generated from the scratchpad spec pe-l6-cues-gen.mjs.
export default {
  'pe-l6/inverter-basics': {
    'A solar panel or a battery gives you DC, but your home, the grid and most motors run on AC. The circuit that turns DC into AC is the inverter, and it is the topic of this lecture.':
      [['A solar panel', '@draw'], ['gives you DC', 'fig:DC'], ['run on AC', 'fig:AC']],
    'Turning DC power into AC power is called inversion. Because the transistors of an inverter conduct both ways, the same circuit can run backwards as a rectifier and send AC power into the DC side.':
      [['is called inversion', '@write'], ['inversion', 'fig:inversion'], ['as a rectifier', 'fig:rectification']],
    'Why does the direction of power matter? Here are two AC buses, with voltages V 1 and V 2 at angles delta 1 and delta 2, joined by a line reactance X L.':
      [['two AC buses', '@draw'], ['voltages V 1', 'fig:V1∠δ1'], ['and V 2', 'fig:V2∠δ2'], ['line reactance X L', 'fig:X_L']],
    'The active power P 1 2 from bus 1 to bus 2 is equal to the voltage V 1 times the voltage V 2, times the sine of the angle difference delta 1 minus delta 2, divided by the line reactance X L.':
      [['The active power', '@write'], ['P 1 2', 'P12'], ['the voltage V 1', 'V1'], ['the voltage V 2', 'V2'], ['delta 1 minus delta 2', ['δ1', 'δ2']], ['the line reactance X L', 'XL'], ['divided by', '@done']],
    'So when the angle delta 1 is ahead of the angle delta 2, the sine is positive and active power flows from bus 1 to bus 2. A grid-connected solar inverter pushes its voltage angle ahead of the grid to deliver power.':
      [['the angle delta 1', 'δ1'], ['the angle delta 2', 'δ2']],
    'The reactive power Q 1 2 is equal to the voltage V 1 squared, minus V 1 times V 2 times the cosine of the angle difference, all divided by the line reactance X L. It is set mainly by the voltage magnitudes: a STATCOM raises its voltage to send reactive power.':
      [['The reactive power', '@write'], ['Q 1 2', 'Q12'], ['the voltage V 1 squared', 'V1'], ['the line reactance X L', 'XL'], ['all divided by', '@done']],
    'An example with numbers: two 400 volt buses, an angle difference of 30 degrees, and a line reactance X L of 4 ohms. Put each value into the formula.':
      [['An example with numbers', '@write'], ['a line reactance X L', 'XL'], ['Put each value', '@done']],
    'Divide by 4: the active power P 1 2 is 20000 watts, 20 kilowatts, from bus 1 to bus 2.':
      [['the active power P 1 2', 'P12']],
    'Now reactive power. Bus 1 is raised to 420 volts, bus 2 stays at 400 volts, and the angles are equal. The voltage V 1 goes in twice: squared, and times the voltage V 2.':
      [['Now reactive power', '@write'], ['The voltage V 1', 'V1'], ['the voltage V 2', 'V2']],
    'Divide by 4: the reactive power Q 1 2 is 2100 var, flowing from bus 1, the bus with the higher voltage.':
      [['the reactive power Q 1 2', 'Q12']],
    'Check: with a cosine of 1, factor out the voltage V 1. 420 times the 20 volt difference, divided by 4, is again 2100 var.':
      [['the voltage V 1', 'V1']],
    'By input source. A voltage source inverter, V S I, has a constant DC voltage V d c, held by a large DC-link capacitor C D C. It sets the output voltage, and the load decides the current.':
      [['By input source', '@draw'], ['V S I', 'fig:VSI'], ['DC voltage V d c', 'fig:V_dc'], ['capacitor C D C', 'fig:C_DC']],
    'A current source inverter, C S I, has a constant DC current instead, held by a large DC inductor L D C. It sets the output current, and the load decides the voltage. It survives a short circuit, but the inductor is big and the switches see voltage spikes.':
      [['C S I', 'fig:CSI'], ['It sets the output current', '@write'], ['inductor L D C', 'fig:L_DC']],
    'By topology: a two-level leg connects its output to plus or minus half of the DC voltage V d c, a three-level leg adds the midpoint zero, and a multilevel leg chooses among many levels.':
      [['By topology', '@draw'], ['a two-level leg', 'fig:2-level'], ['a three-level leg', 'fig:3-level'], ['a multilevel leg', 'fig:multilevel']],
    'To sum up: active power follows the angle difference, reactive power the voltage difference, and inverters are classified by input, connection, phases, topology and waveform.':
      [['To sum up', '@write'], ['active power follows', 'P12']],
  },
  'pe-l6/half-bridge': {
    'The simplest inverter has one leg of two switches: the half-bridge. Here it is, with the DC source V d c, two capacitors C 1 and C 2, the switches S 1 and S 2, and a load resistor R.':
      [['Here it is', '@draw'], ['the DC source V d c', 'fig:V_dc'], ['capacitors C 1 and C 2', ['fig:C1', 'fig:C2']], ['the switches S 1 and S 2', ['fig:S1', 'fig:S2']], ['load resistor R', 'fig:R']],
    'The two capacitor voltages V C 1 and V C 2 add up to the DC voltage V d c, and their midpoint n is the reference for the load.':
      [['The two capacitor voltages', '@write'], ['V C 1', 'VC1'], ['V C 2', 'VC2'], ['the DC voltage V d c', 'Vdc'], ['midpoint n', 'fig:n']],
    'State 1: switch S 1 is on and S 2 is off. Current leaves the top of capacitor C 1, runs down through S 1 to point a, and back through the load R to the midpoint n.':
      [['State 1', '@draw'], ['switch S 1 is on', 'fig:S1'], ['capacitor C 1', 'fig:C1'], ['point a', 'fig:a'], ['the load R', 'fig:R'], ['the midpoint n', 'fig:n']],
    'So the load sits directly across capacitor C 1: the output voltage v o is the capacitor voltage V C 1.':
      [['So the load', '@write'], ['capacitor C 1', 'fig:C1'], ['the output voltage v o', 'vo'], ['the capacitor voltage V C 1', 'VC1']],
    'State 2: switch S 1 turns off and switch S 2 turns on. Now current leaves capacitor C 2 at the midpoint n, flows through the load from n to a, the other way round, and down through S 2.':
      [['State 2', '@draw'], ['S 2 turns on', 'fig:S2#2'], ['capacitor C 2', 'fig:C2#2'], ['the midpoint n', 'fig:n#2'], ['down through S 2', 'fig:S2#2']],
    'The load is across capacitor C 2 the other way round: the output voltage v o is minus the capacitor voltage V C 2.':
      [['The load is across', '@write'], ['capacitor C 2', 'fig:C2#2'], ['the output voltage v o', 'vo'], ['the capacitor voltage V C 2', 'VC2']],
    'Now the levels exactly. The capacitor voltages V C 1 and V C 2 add up to the DC voltage V d c, and equal capacitors share it equally, so call both the capacitor voltage V C.':
      [['Now the levels exactly', '@write'], ['V C 1', 'VC1'], ['V C 2', 'VC2'], ['the DC voltage V d c', 'Vdc']],
    'The capacitor voltage V C plus V C is 2 V C.':
      [['is 2 V C', 'VC']],
    'Divide both sides by 2: each capacitor voltage V C is half of the DC voltage V d c.':
      [['each capacitor voltage V C', 'VC'], ['the DC voltage V d c', 'Vdc']],
    'State 1: walk around the current loop with Kirchhoff’s voltage law. Up through capacitor C 1 is plus V C, through switch S 1 is minus its voltage v S 1, through the load is minus the output voltage v o. A closed ideal switch has no voltage.':
      [['plus V C', 'VC'], ['its voltage v S 1', 'vS1'], ['the output voltage v o', 'vo']],
    'Add the output voltage v o to both sides.':
      [['the output voltage v o', 'vo']],
    'Put in the capacitor voltage V C, equal to V d c over 2: in state 1 the output voltage v o is plus V d c over 2.':
      [['the capacitor voltage V C', 'VC'], ['the output voltage v o', 'vo']],
    'State 2: the loop runs through capacitor C 2, the load and switch S 2. Kirchhoff gives V C plus the output voltage v o, minus the switch voltage v S 2, equal to 0, and the closed switch S 2 has no voltage.':
      [['V C plus', 'VC'], ['the output voltage v o', 'vo'], ['the switch voltage v S 2', 'vS2']],
    'Subtract the capacitor voltage V C from both sides: the output voltage v o is minus V C.':
      [['the capacitor voltage V C', 'VC'], ['the output voltage v o', 'vo']],
    'Put in V C equal to V d c over 2: in state 2 the output voltage v o is minus V d c over 2.':
      [['the output voltage v o', 'vo']],
    'With numbers: a DC voltage V d c of 400 volts and a load resistance R of 10 ohms. Put 400 volts into the output voltage v o.':
      [['With numbers', '@write'], ['a DC voltage V d c', 'Vdc'], ['a load resistance R', 'R'], ['the output voltage v o', 'vo']],
    'The load current i o is the output voltage v o divided by the load resistance R.':
      [['The load current i o', 'io'], ['the output voltage v o', 'vo'], ['the load resistance R', 'R']],
    '200 divided by 10: the load current i o is plus or minus 20 amps.':
      [['the load current i o', 'io']],
    'The load power P is the output voltage v o squared, divided by the load resistance R.':
      [['The load power P', 'P'], ['the output voltage v o', 'vo'], ['the load resistance R', 'R']],
    '40000 divided by 10: the load power P is 4000 watts.':
      [['the load power P', 'P']],
    'Check: the output voltage v o times the load current i o, 200 times 20, is 4000 watts, and minus 200 times minus 20 gives the same.':
      [['the output voltage v o', 'vo'], ['the load current i o', 'io']],
    'With P W M instead of a square wave, the fundamental of the output voltage v o is the modulation index m a times V d c over 2. It can never exceed half the DC voltage V d c, so the DC voltage must be at least twice the peak AC voltage.':
      [['With P W M', '@write'], ['the output voltage v o', 'vo'], ['the modulation index m a', 'ma'], ['times V d c over 2', 'Vdc'], ['so the DC voltage must', '@write:3']],
    'In the lab, this leg is a ready-made power module. One module is a half-bridge inverter, a rectifier, or a buck or boost converter, depending only on how its switches are driven. Two modules make a full bridge, and three make a three-phase bridge.':
      [['In the lab', '@draw'], ['One module', 'fig:1 module'], ['Two modules', 'fig:2: full bridge'], ['three make', 'fig:3: three-phase']],
    'To sum up: two switches, two states, and the output voltage v o is plus or minus half the DC voltage V d c.':
      [['To sum up', '@write'], ['the output voltage v o', 'vo'], ['the DC voltage V d c', 'Vdc']],
  },
  'pe-l6/full-bridge': {
    'Put two half-bridge legs side by side and you get the full-bridge, also called the H-bridge. Exercise 5 is built on it: a 400 volt battery feeding a 20 ohm load resistor.':
      [['Put two half-bridge legs', '@draw'], ['a 400 volt battery', 'fig:V_dc'], ['20 ohm load resistor', 'fig:R']],
    'Four switches: S 1 and S 3 form the left leg with midpoint a, S 2 and S 4 the right leg with midpoint b, and the load R sits between a and b. They work in diagonal pairs: S 1 with S 4, and S 2 with S 3.':
      [['S 1 and S 3', ['fig:S1', 'fig:S3']], ['midpoint a', 'fig:a'], ['S 2 and S 4', ['fig:S2', 'fig:S4']], ['midpoint b', 'fig:b'], ['They work in diagonal pairs', '@write']],
    'State 1: switches S 1 and S 4 are on. Current leaves the plus terminal of the battery, runs through S 1 to point a, through the load R from a to b, and down through S 4 back to the minus terminal.':
      [['State 1', '@draw'], ['switches S 1 and S 4', ['fig:S1', 'fig:S4']], ['to point a', 'fig:a'], ['the load R', 'fig:R']],
    'Point a is tied to the plus rail and point b to the minus rail, so the output voltage v o is plus V d c, the full battery voltage.':
      [['Point a is tied', '@write'], ['Point a', 'fig:a'], ['point b', 'fig:b'], ['the output voltage v o', 'vo'], ['plus V d c', 'Vdc']],
    'State 2: switches S 2 and S 3 are on. Now the current runs through S 2 to point b, through the load R from b to a, the other way round, and down through S 3.':
      [['State 2', '@draw'], ['switches S 2 and S 3', ['fig:S2#2', 'fig:S3#2']], ['to point b', 'fig:b#2'], ['the load R', 'fig:R#2']],
    'The load is flipped across the battery: the output voltage v o is minus V d c, and the load current i o reverses.':
      [['The load is flipped', '@write'], ['the output voltage v o', 'vo'], ['minus V d c', 'Vdc']],
    'Now the levels with Kirchhoff’s voltage law. In state 1, go around the current loop: plus the DC voltage V d c, minus the switch voltage v S 1, minus the output voltage v o, minus the switch voltage v S 4, equal to 0. Closed ideal switches have no voltage.':
      [['Now the levels', '@write'], ['the DC voltage V d c', 'Vdc'], ['the switch voltage v S 1', 'vS1'], ['the output voltage v o', 'vo'], ['the switch voltage v S 4', 'vS4']],
    'Add the output voltage v o to both sides.':
      [['the output voltage v o', 'vo']],
    'Swap the sides: in state 1 the output voltage v o is plus V d c.':
      [['the output voltage v o', 'vo'], ['plus V d c', 'Vdc']],
    'State 2: around the other loop we pass the load the other way, so the output voltage v o enters with a plus. Again the switch voltages v S 2 and v S 3 are 0.':
      [['the output voltage v o', 'vo'], ['v S 2', 'vS2'], ['v S 3', 'vS3']],
    'Drop the two zeros: the DC voltage V d c plus the output voltage v o is 0.':
      [['the DC voltage V d c', 'Vdc'], ['the output voltage v o', 'vo']],
    'Subtract V d c from both sides: in state 2 the output voltage v o is minus V d c. Double the half-bridge levels, from the same DC voltage.':
      [['Subtract V d c', 'Vdc'], ['the output voltage v o', 'vo']],
    'Exercise 5 with numbers: the DC voltage V d c is 400 volts and the load resistance R is 20 ohms. The output voltage v o is plus or minus 400 volts.':
      [['Exercise 5 with numbers', '@write'], ['the DC voltage V d c', 'Vdc'], ['the load resistance R', 'R'], ['The output voltage v o', 'vo']],
    'The load current i o is the output voltage v o divided by the load resistance R.':
      [['The load current i o', 'io'], ['the output voltage v o', 'vo'], ['the load resistance R', 'R']],
    '400 divided by 20: the load current i o is a square wave of plus or minus 20 amps.':
      [['the load current i o', 'io']],
    'The load power P is the output voltage v o squared, divided by the load resistance R.':
      [['The load power P', 'P'], ['the output voltage v o', 'vo'], ['the load resistance R', 'R']],
    'Divided by 20: the load power P is 8000 watts, the same in both states.':
      [['the load power P', 'P']],
    'The battery current I d c is the power P divided by the DC voltage V d c.':
      [['The battery current I d c', 'Idc'], ['the power P', 'P'], ['the DC voltage V d c', 'Vdc']],
    'That is 20 amps, and it is constant: the bridge flips the load every half period, but the battery always sees the same current I d c.':
      [['the same current I d c', 'Idc']],
    'Check: the output voltage v o times the load current i o, 400 times 20, is 8000 watts in both states.':
      [['the output voltage v o', 'vo'], ['the load current i o', 'io']],
    'The full-bridge also runs backwards. With all transistors off, current from the AC side finds the anti-parallel diodes: up through diode D 1 into the DC capacitor C, and back through diode D 4. That is an uncontrolled diode rectifier.':
      [['The full-bridge also runs backwards', '@draw'], ['the AC side', 'fig:v_ac'], ['diode D 1', 'fig:D1'], ['capacitor C', 'fig:C'], ['diode D 4', 'fig:D4']],
    'Switch the pairs in the same sequence as for inverting, and current can also flow backwards through the transistor channels: controlled rectification, power from AC to DC. Regenerative braking and power factor correction use it.':
      [['controlled rectification', '@write']],
    'Exercise 5 continues in parts c to e with the spectrum of this square wave. Its Fourier series is 4 V d c over pi, times the sum over odd n of 1 over n times the sine of n omega nought t. That is the next module, Lecture 7.':
      [['Its Fourier series', '@write'], ['4 V d c over pi', 'Vdc']],
    'To sum up: switches S 1 and S 4 give plus V d c, switches S 2 and S 3 give minus V d c, and a resistive load R takes the power P, V d c squared over R.':
      [['To sum up', '@write'], ['plus V d c', 'Vdc'], ['load R', 'R'], ['the power P', 'P']],
  },
  'pe-l6/three-phase-2l': {
    'For three-phase loads, take three half-bridge legs: six switches, S 1 to S 6. The legs a, b and c feed a star-connected load of three resistors R with star point N.':
      [['take three half-bridge legs', '@draw'], ['S 1 to S 6', ['fig:S1', 'fig:S6']], ['The legs a, b and c', ['fig:a', 'fig:b', 'fig:c']], ['resistors R', 'fig:R'], ['star point N', 'fig:N']],
    'Switches in the same leg are complementary: S 1 and S 4, S 2 and S 5, S 3 and S 6. When one is on the other is off, so a leg never shorts the DC source.':
      [['are complementary', '@write'], ['S 1 and S 4', ['fig:S1', 'fig:S4']], ['S 2 and S 5', ['fig:S2', 'fig:S5']], ['S 3 and S 6', ['fig:S3', 'fig:S6']]],
    'In 180 degree conduction each switch is on for half a period. Leg b starts 120 degrees after leg a, and leg c another 120 degrees later.':
      [['each switch is on', '@write']],
    'The pole voltage v a of leg a, measured from the DC midpoint, is plus V d c over 2 while switch S 1 is on, and minus V d c over 2 while switch S 4 is on.':
      [['The pole voltage v a', '@write'], ['The pole voltage v a', 'va'], ['plus V d c over 2', 'Vdc'], ['while switch S 1 is on', 'fig:S1'], ['while switch S 4 is on', 'fig:S4']],
    'Now the line voltage levels. The line voltage v a b is the pole voltage v a minus the pole voltage v b. In state 1 0 0, v a is plus V d c over 2 and v b is minus V d c over 2.':
      [['Now the line voltage levels', '@write'], ['The line voltage v a b', 'vab'], ['the pole voltage v a', 'va'], ['the pole voltage v b', 'vb']],
    'Two halves of the DC voltage V d c make 2 V d c over 2.':
      [['the DC voltage V d c', 'Vdc']],
    '2 over 2 is 1: the line voltage v a b is the full DC voltage V d c.':
      [['the line voltage v a b', 'vab'], ['the full DC voltage V d c', 'Vdc']],
    'In state 1 1 0, both pole voltages v a and v b are plus V d c over 2.':
      [['pole voltages v a', 'va'], ['and v b', 'vb']],
    'They cancel: the line voltage v a b is 0. A line voltage has only three levels: plus V d c, 0 and minus V d c.':
      [['the line voltage v a b', 'vab']],
    'With a DC voltage V d c of 600 volts: the pole voltage v a is plus or minus 600 over 2.':
      [['With a DC voltage V d c', '@write'], ['a DC voltage V d c', 'Vdc'], ['the pole voltage v a', 'va']],
    'In state 1 0 0 the pole voltage v a is 300 volts and the pole voltage v b is minus 300 volts.':
      [['the pole voltage v a', 'va'], ['the pole voltage v b', 'vb']],
    'So the line voltage v a b is 600 volts.':
      [['the line voltage v a b', 'vab']],
    'Check: the formula said the line voltage v a b equals the DC voltage V d c, and that is 600 volts.':
      [['the line voltage v a b', 'vab'], ['the DC voltage V d c', 'Vdc']],
    'To sum up: 180 degree conduction, legs shifted by 120 degrees, six sectors, and a line voltage v a b stepping between plus V d c, 0 and minus V d c.':
      [['To sum up', '@write'], ['a line voltage v a b', 'vab'], ['plus V d c', 'Vdc']],
  },
  'pe-l6/six-step': {
    'The line voltage was easy. Now the voltage across each load resistor, the phase voltage, measured from the star point N. Take state 1 0 0: switches S 1, S 5 and S 6 are on.':
      [['The line voltage was easy', '@draw'], ['the star point N', 'fig:N'], ['switches S 1, S 5 and S 6', ['fig:S1', 'fig:S5', 'fig:S6']]],
    'The current flows in through phase a, splits at the star point N, and returns through phases b and c.':
      [['The current flows', '@write'], ['phase a', 'fig:a'], ['the star point N', 'fig:N'], ['phases b and c', ['fig:b', 'fig:c']]],
    'Redraw it as a circuit: the resistor R a of phase a in series with R b and R c in parallel, across the DC voltage V d c. The phase voltage v a N is the voltage across R a.':
      [['Redraw it', '@draw'], ['the resistor R a', 'fig:R_a'], ['R b and R c', ['fig:R_b', 'fig:R_c']], ['the DC voltage V d c', 'fig:V_dc#2'], ['The phase voltage v a N', 'fig:v_aN']],
    'First the parallel pair: product over sum, with resistors R b and R c both equal to R.':
      [['First the parallel pair', '@write'], ['resistors R b and R c', ['Rb', 'Rc']]],
    'One R cancels top and bottom: the parallel resistance R p is R over 2.':
      [['the parallel resistance R p', 'Rp']],
    'Now the voltage divider: the phase voltage v a N is the DC voltage V d c times R, over R plus the parallel resistance R p. Put in R over 2.':
      [['the phase voltage v a N', 'vaN'], ['the DC voltage V d c', 'Vdc'], ['the parallel resistance R p', 'Rp']],
    'So the phase voltage v a N is 2 V d c over 3: two thirds of the DC voltage.':
      [['the phase voltage v a N', 'vaN'], ['2 V d c over 3', 'Vdc']],
    'Now phase b. The line voltage v a b is the phase voltage v a N minus the phase voltage v b N, and in this state it is the full DC voltage V d c.':
      [['The line voltage v a b', 'vab'], ['the phase voltage v a N', 'vaN'], ['the phase voltage v b N', 'vbN'], ['the full DC voltage V d c', 'Vdc']],
    'Add the phase voltage v b N to both sides.':
      [['the phase voltage v b N', 'vbN']],
    'Subtract the DC voltage V d c from both sides.':
      [['the DC voltage V d c', 'Vdc']],
    'Put in the phase voltage v a N, 2 V d c over 3.':
      [['the phase voltage v a N', 'vaN']],
    'To subtract, write the DC voltage V d c as 3 V d c over 3.':
      [['the DC voltage V d c', 'Vdc']],
    '2 minus 3 is minus 1: the phase voltage v b N is minus V d c over 3, and v c N is the same.':
      [['the phase voltage v b N', 'vbN']],
    'With numbers: a DC voltage V d c of 600 volts and a resistance R of 10 ohms per phase. The parallel resistance R p is R over 2.':
      [['With numbers', '@write'], ['a DC voltage V d c', 'Vdc'], ['a resistance R', 'R'], ['The parallel resistance R p', 'Rp']],
    '10 over 2: the parallel resistance R p is 5 ohms.':
      [['the parallel resistance R p', 'Rp']],
    'The phase voltage v a N is 2 times the DC voltage V d c, over 3.':
      [['The phase voltage v a N', 'vaN'], ['the DC voltage V d c', 'Vdc']],
    '1200 over 3: the phase voltage v a N is 400 volts.':
      [['the phase voltage v a N', 'vaN']],
    'The phase voltage v b N is minus the DC voltage V d c over 3.':
      [['The phase voltage v b N', 'vbN'], ['the DC voltage V d c', 'Vdc']],
    'Minus 600 over 3: the phase voltages v b N and v c N are minus 200 volts.':
      [['the phase voltages v b N', 'vbN'], ['v c N', 'vcN']],
    'The phase current i a is the DC voltage V d c divided by the total resistance, R plus R p.':
      [['The phase current i a', 'ia'], ['the DC voltage V d c', 'Vdc'], ['R plus R p', 'Rp']],
    '600 over 15: the phase current i a is 40 amps, which splits into 20 amps in each of phases b and c.':
      [['the phase current i a', 'ia']],
    'Check with Ohm’s law: the phase current i a times the resistance R, 40 times 10, is 400 volts, the phase voltage v a N.':
      [['the phase current i a', 'ia'], ['the phase voltage v a N', 'vaN']],
    'To sum up: the phase voltage v a N steps through plus and minus V d c over 3 and 2 V d c over 3, and the line voltage v a b through plus and minus V d c and 0.':
      [['To sum up', '@write'], ['the phase voltage v a N', 'vaN'], ['the line voltage v a b', 'vab']],
  },
  'pe-l6/ac-filter': {
    'The inverter delivers a square wave or a train of P W M pulses, but the grid wants a clean sine. Between them sits a low-pass filter, L P F.':
      [['The inverter delivers', '@draw'], ['a low-pass filter', 'fig:LPF']],
    'The switching ripple sits at the switching frequency f s w, kilohertz, far above the 50 hertz fundamental f 1. A low-pass filter passes the low frequency and blocks the high one.':
      [['The switching ripple', '@write'], ['frequency f s w', 'fsw'], ['fundamental f 1', 'f1']],
    'Three filter types. The L-type is a single series inductor L: simple and cheap, but its attenuation is limited, so it has to be large.':
      [['Three filter types', '@draw'], ['The L-type', 'fig:L-type'], ['series inductor L', 'fig:L']],
    'The L C type adds a shunt capacitor C: better attenuation with a smaller inductor, but the capacitor can resonate, so it needs damping.':
      [['The L C type', 'fig:LC-type'], ['shunt capacitor C', 'fig:C'], ['better attenuation', '@write']],
    'The L C L type puts two inductors L 1 and L 2 around the capacitor: very high attenuation with small inductors, again with damping. It is the usual choice for grid-connected inverters.':
      [['The L C L type', 'fig:LCL-type'], ['inductors L 1 and L 2', ['fig:L1', 'fig:L2']]],
    'The size is set by the operating conditions, the load and the grid code. For low voltage, below 1 kilovolt, the voltage T H D must stay below 5 percent.':
      [['For low voltage', '@write'], ['the voltage T H D', 'THD']],
    'T H D, the total harmonic distortion, compares the harmonics V 2, V 3 and so on with the fundamental V 1. You will compute it for the square wave in Lecture 7.':
      [['T H D, the total harmonic distortion', '@write'], ['the harmonics V 2, V 3', ['V2', 'V3']], ['the fundamental V 1', 'V1']],
    'To sum up: a low-pass filter passes the fundamental and blocks the switching ripple; L, L C and L C L in order of attenuation, sized by the grid code.':
      [['To sum up', '@write']],
  },
  'pe-l6/three-level': {
    'Three-level inverters add a third level, zero, so the output can rest at the DC midpoint. The classic circuit is the neutral point clamped, N P C, half-bridge: four switches S 1 to S 4 in one leg and two clamping diodes D 1 and D 2 tied to the midpoint n.':
      [['The classic circuit', '@draw'], ['four switches S 1 to S 4', ['fig:S1', 'fig:S4']], ['clamping diodes D 1 and D 2', ['fig:D1', 'fig:D2']], ['the midpoint n', 'fig:n']],
    'Each switch only ever blocks half the DC voltage V d c, so smaller-rated switches can be used.':
      [['Each switch only ever blocks', '@write'], ['the DC voltage V d c', 'Vdc']],
    'State 1: switches S 1 and S 2 are on. Current leaves capacitor C 1, flows down through S 1 and S 2 to point a, and through the load R to the midpoint n. The output voltage v o is plus V d c over 2.':
      [['State 1', '@draw'], ['switches S 1 and S 2', ['fig:S1', 'fig:S2']], ['capacitor C 1', 'fig:C1'], ['point a', 'fig:a'], ['the load R', 'fig:R']],
    'State 2: only switch S 2 is on. Current starts at the midpoint n, climbs through the clamping diode D 1, goes down through S 2 to point a and through the load R back to n. The output is clamped to the midpoint: the output voltage v o is 0.':
      [['State 2', '@draw'], ['only switch S 2', 'fig:S2#2'], ['the clamping diode D 1', 'fig:D1#2'], ['the load R', 'fig:R#2']],
    'Two such legs make the three-level full-bridge. Each leg picks plus V d c over 2, 0 or minus V d c over 2, so there are 4 times 4, 16 switch combinations, and the line voltage v a b gets five levels.':
      [['Two such legs', '@draw'], ['Each leg picks', ['fig:leg a', 'fig:leg b']]],
    'Leg a up and leg b down, as drawn. The line voltage v a b is the pole voltage v a n minus the pole voltage v b n.':
      [['Leg a up', '@write'], ['The line voltage v a b', 'vab'], ['the pole voltage v a n', 'van'], ['the pole voltage v b n', 'vbn']],
    'Two halves of the DC voltage V d c make 2 V d c over 2.':
      [['2 V d c over 2', 'Vdc']],
    'So the line voltage v a b reaches the full DC voltage V d c.':
      [['the line voltage v a b', 'vab'], ['the full DC voltage V d c', 'Vdc']],
    'Now leg b sits at the midpoint: the pole voltage v b n is 0.':
      [['the pole voltage v b n', 'vbn']],
    'The line voltage v a b is V d c over 2: a middle level that the two-level bridge does not have.':
      [['The line voltage v a b', 'vab'], ['V d c over 2', 'Vdc']],
    'With a DC voltage V d c of 800 volts: each pole voltage v a n is plus or minus 800 over 2, or 0.':
      [['With a DC voltage V d c', '@write'], ['a DC voltage V d c', 'Vdc'], ['each pole voltage v a n', 'van']],
    'So the pole voltage v a n is plus 400, 0 or minus 400 volts.':
      [['the pole voltage v a n', 'van']],
    'The line voltage v a b is 800 volts.':
      [['The line voltage v a b', 'vab']],
    'The line voltage v a b is 400 volts.':
      [['The line voltage v a b', 'vab']],
    'Push the idea further and you get the modular multilevel converter, M M C. Each arm is a stack of N submodules, each a small bridge with its own capacitor, and an arm inductor L arm limits the circulating current. M M Cs run STATCOMs, H V D C links and battery storage.':
      [['Push the idea further', '@draw'], ['Each arm is a stack', ['fig:SM-1', 'fig:SM-N']], ['an arm inductor L arm', 'fig:L_arm']],
    'N submodules give N plus 1 voltage levels per phase leg. With 8 submodules, the number of levels n L is 8 plus 1.':
      [['N submodules give', '@write'], ['the number of levels n L', 'nL']],
    'The step between levels, delta V, is the DC voltage V d c divided by the number of submodules N.':
      [['delta V', 'ΔV'], ['the DC voltage V d c', 'Vdc'], ['the number of submodules N', 'N']],
    '800 over 8: each step delta V is 100 volts.':
      [['each step delta V', 'ΔV']],
    'Check: 8 steps of 100 volts span the whole 800 volt DC voltage V d c.':
      [['DC voltage V d c', 'Vdc']],
    'To sum up: two levels give plus and minus V d c over 2; three levels add 0 and a five-level line voltage; N submodules give N plus 1 levels.':
      [['To sum up', '@write'], ['plus and minus V d c over 2', 'Vdc']],
    'Next, Lecture 7 takes these waveforms apart into sine waves: the Fourier series, the spectrum and the T H D of the square wave from Exercise 5, parts c to e.':
      [['Next, Lecture 7', '@write']],
  },
};
