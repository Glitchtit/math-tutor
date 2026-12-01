// Pre-scripted lecture highlights for ee-sync-machine (format: js/content/cues.js).
export default {
  'ee-sync-machine/sync-generator': {
    'Almost all the electricity in the grid comes from synchronous generators. For network calculations we need one simple model of them, and that is what this lesson builds.':
      [['For network calculations', '@write:2'], ['one simple model', '@write:3'], ['what this lesson builds', '@done']],
    'How it works: the rotor carries a D C field, and the turbine drives the rotor.':
      [['the rotor carries', '@write:2'], ['drives the rotor', '@done']],
    'Here the arrow is the rotor field, turning round with the rotor. A stator coil feels only its shadow on the real axis, which rises and falls, as the wave shows. That alternating field induces an alternating voltage: the internal voltage, E f.':
      [['the rotor field', 'Φf'], ['E f', 'Ef']],
    'The rotor turns at synchronous speed: 60 times the frequency f, divided by the number of pole pairs. So it is locked to the grid frequency.':
      [['synchronous speed', 'n'], ['60 times the frequency f', ['60', 'f']], ['pole pairs', 'p'], ['The rotor turns', '@write'], ['divided by the number', '@done']],
    'Two rotor types: round rotors for fast steam and gas turbines, salient poles for slow hydro turbines.':
      [['round rotors', ['@done:1', '@write:2']], ['hydro turbines', '@done']],
    'Here is the model: per phase, a voltage source, the internal voltage E f, behind a resistance and the synchronous reactance. Across the terminals is the terminal voltage, V t. Blue is the current direction for a generator.':
      [['the internal voltage E f', 'fig:Ef'], ['a resistance', 'fig:R'], ['the synchronous reactance', 'fig:jXs'], ['the terminal voltage V t', 'fig:Vt'], ['Blue is', 'fig:Iagenerator'], ['Here is the model', '@draw']],
    'There are three reactances. The synchronous reactance X d for steady state, the transient reactance X d dash, and the subtransient reactance X d double dash, used in fault calculations. The subtransient one is the smallest. Here we use the steady-state one, and call it X s.':
      [['The synchronous reactance X d', 'Xd'], ['the transient reactance X d dash', 'Xd′'], ['the subtransient reactance X d double dash', 'Xd′′'], ['call it X s', 'Xs'], ['reactances', ['@done:1', '@write:2']], ['double dash', '@done:2'], ['The subtransient one', '@write:3'], ['call it X s', '@done']],
    'One tool: multiplying by j rotates a phasor 90 degrees forward. In polar form, magnitudes multiply and angles add.':
      [['multiplying by j', 'j'], ['tool', '@done:1'], ['angles add', '@done']],
    'This is the phasor diagram of a generator. The terminal voltage lies on the real axis. The armature current I a lags it by 36.87 degrees. The drop across the synchronous reactance is 90 degrees ahead of the current, and the green sum is the internal voltage E f.':
      [['The terminal voltage', 'Vt'], ['The armature current I a', 'Ia'], ['the drop', 'Xs'], ['the green sum is the internal voltage E f', 'Ef']],
    'Let us derive that equation. K V L around the loop, in the direction of the current: the internal voltage, minus the drop, minus the terminal voltage, is equal to zero.':
      [['the internal voltage', 'Ef'], ['minus the drop', 'drop'], ['minus the terminal voltage', 'terminal'], ['of the current', ['@done:1', '@write:2']], ['minus the terminal', '@done']],
    'Add the terminal voltage to both sides.':
      [['the terminal voltage', 'Vt']],
    'Add the drop, j times the synchronous reactance times the armature current, to both sides.':
      [['the synchronous reactance times the armature current', ['Xs', 'Ia']]],
    'For a lagging current, the armature current is its magnitude at angle minus phi, with the terminal voltage as reference.':
      [['the armature current is its magnitude', 'Ia'], ['minus phi', 'φ'], ['the terminal voltage as reference', 'Vt']],
    'Multiplying by j adds 90 degrees. So the drop is the synchronous reactance times the current magnitude, at angle 90 degrees minus phi.':
      [['the synchronous reactance times the current magnitude', ['Xs', 'Ia']], ['minus phi', 'φ']],
    'Now numbers: a 6.6 kilovolt star generator, 200 amps at power factor 0.8 lagging, and a synchronous reactance of 12 ohms. First the phase voltage.':
      [['First the phase voltage', 'Vt'], ['0.8 lagging', ['@done:1', '@write:2']], ['ohms', ['@done:2', '@write:3']]],
    '6600 volts goes over root 3: 3810.5 volts, our reference.':
      [['6600 volts', '6600'], ['3810.5 volts', '3810.5∠']],
    'The arc cosine of 0.8 is 36.87 degrees. Lagging, so the current is at minus 36.87 degrees.':
      [['the current is at minus 36.87', 'Ia']],
    '12 ohms replaces the synchronous reactance.':
      [['12 ohms', '12']],
    '200 amps at minus 36.87 degrees replaces the armature current.':
      [['200 amps', '200∠']],
    'Magnitudes multiply, 12 times 200 is 2400 volts. Angles add, 90 minus 36.87 is 53.13 degrees.':
      [['12 times 200', ['12', '200∠']]],
    'We will add next, so go rectangular: 1440 plus j 1920 volts.':
      [['1440', '1440'], ['j 1920', 'j 1920']],
    'Add the terminal voltage, which is purely real: 5250.5 plus j 1920 volts.':
      [['Add the terminal voltage', '3810.5'], ['5250.5', '5250.5']],
    'Check with the right-angled triangle of the diagram: its legs are 5250.5 and 1920 volts.':
      [['and 1920 volts', 'fig:1920V'], ['Check with', '@draw']],
    'Pythagoras gives the hypotenuse: the same 5590.5 volts.':
      [['the hypotenuse', 'fig:Ef']],
    'In a generator the internal voltage leads the terminal voltage: the load angle delta is positive, here 20.09 degrees, and it grows with the power. More on that in lesson 3.':
      [['the internal voltage', 'Ef'], ['the terminal voltage', 'Vt'], ['the load angle delta', ['δ', 'fig:δ']], ['In a generator', '@write'], ['the load angle', '@done']],
    'Steady state uses the synchronous reactance X d. Faults use the small subtransient reactance, which is why fault currents start so large.':
      [['Steady state uses the synchronous reactance X d', 'Xd'], ['the small subtransient reactance', 'Xd′′']],
    'To sum up: for a generator, the internal voltage is equal to the terminal voltage plus j times the synchronous reactance times the armature current. We take the terminal voltage as the reference.':
      [['the internal voltage is equal', 'Ef'], ['the terminal voltage plus', 'Vt'], ['for a generator', '@write:2'], ['as the reference', '@done']],
  },
  'ee-sync-machine/sync-motor': {
    'A synchronous machine can also run as a motor. Exercise 3.4 asks for its internal voltage at lagging and at leading power factor, and the two phasor diagrams. Here is how.':
      [['Exercise 3.4', '@write'], ['its internal voltage', '@write:2'], ['Here is how', '@done']],
    'The only change: the current now flows into the machine, the pink arrow.':
      [['the pink arrow', 'fig:Iamotor'], ['The only change', '@draw']],
    'K V L: the terminal voltage is equal to the internal voltage E f, plus the drop over the resistance plus j times the synchronous reactance.':
      [['the terminal voltage', 'Vt'], ['the internal voltage E f', 'Ef'], ['the drop', 'drop'], ['K V L', ['@done:1', '@write:2']], ['the drop over the resistance', '@done']],
    'The impedance leaves the right side and arrives on the left with a minus.':
      [['The impedance', ['R', 'Xs']]],
    'And the armature current goes with it.':
      [['the armature current', 'Ia']],
    'Read it from right to left. The internal voltage is equal to the terminal voltage minus the drop: the impedance times the armature current.':
      [['The internal voltage is equal', 'Ef'], ['the terminal voltage minus', 'Vt'], ['times the armature current', 'Ia']],
    'Numbers: a 6.6 kilovolt star motor, 80 amps, power factor 0.8 lagging, and the impedance is 0.8 plus j 20 ohms. First the input power.':
      [['80 amps', '80'], ['power factor 0.8', '0.8'], ['First the input power', 'P'], ['power factor', ['@done:1', '@write:2']], ['ohms', ['@done:2', '@write:3']]],
    '6600 volts.':
      [['6600 volts', '6600']],
    '80 amps.':
      [['80 amps', '80']],
    'Power factor 0.8. Root 3 times all of that is 731.6 kilowatts.':
      [['Power factor 0.8', '0.8'], ['731.6 kilowatts', '731.6']],
    'Phase voltage, 3810.5 volts, as the reference.':
      [['3810.5 volts', '3810.5∠']],
    'Lagging, so the current is at minus 36.87 degrees.':
      [['the current', 'Ia']],
    'Write the impedance in polar form, because we multiply next: 20.016 ohms at 87.71 degrees.':
      [['Write the impedance', 'Z'], ['20.016 ohms', '20.016∠87.7']],
    'Multiply: 1601.3 volts at 50.84 degrees. In rectangular form, 1011.2 plus j 1241.6.':
      [['1601.3 volts', '1601.3∠50.8'], ['1011.2', '1011.2'], ['j 1241.6', 'j 1241.6']],
    'In polar form: 3062.3 volts at minus 23.92 degrees. A motor\'s internal voltage lags the terminal voltage.':
      [['3062.3 volts', '3062.3∠'], ['internal voltage lags', 'Ef']],
    'Check: the internal voltage plus the drop gives back exactly the terminal voltage. And 3062 volts is less than 3810: under-excited.':
      [['the internal voltage plus the drop', 'Ef'], ['exactly the terminal voltage', 'Vt']],
    'Here is the phasor diagram. The current lags the terminal voltage. Add minus the impedance times the current to the terminal voltage, and the green internal voltage is shorter than the terminal voltage.':
      [['The current lags', 'Ia'], ['minus the impedance', 'Z'], ['the green internal voltage', 'Ef'], ['shorter than the terminal voltage', 'Vt']],
    'Now the same motor at leading power factor. Only the current angle changes sign.':
      [['Now the same motor', '@write'], ['Only the current', ['@done:1', '@write:2']], ['changes sign', ['@done:2', '@write:3']]],
    '80 amps at plus 36.87 degrees goes into the drop.':
      [['80 amps at plus 36.87', '80∠36.8']],
    'Angles add: 124.58 degrees, in the second quadrant, so the real part is negative.':
      [['the real part is negative', '908.8']],
    'Minus a negative real part adds. The internal voltage is 4719.3 minus j 1318.4.':
      [['The internal voltage is', 'Ef'], ['4719.3', '4719.3']],
    '4900 volts at minus 15.61 degrees.':
      [['4900 volts', '4900.0∠']],
    'Check with K V L. And 4900 volts is more than the terminal voltage: over-excited.':
      [['more than the terminal voltage', 'Vt']],
    'The leading diagram: the current now leads the terminal voltage, and the green internal voltage is longer than the terminal voltage.':
      [['the current now leads', 'Ia'], ['the green internal voltage', 'Ef'], ['longer than the terminal voltage', 'Vt']],
    'The rule: lagging means the internal voltage is shorter than the terminal voltage, under-excited. Leading means it is longer than the terminal voltage, over-excited. And the power is the same in both cases.':
      [['the internal voltage is shorter than the terminal voltage', ['Ef#1', 'Vt#1']], ['it is longer than the terminal voltage', ['Ef#2', 'Vt#2']], ['rule', ['@done:1', '@write:2']], ['than the terminal voltage', '@done:2'], ['under-excited', '@write:3'], ['same in both', '@done']],
    'Leading current, so the internal voltage came out larger than the terminal voltage. Over-excited, as the rule says.':
      [['the internal voltage came out larger', 'Ef']],
    'To sum up: for a motor, the internal voltage is equal to the terminal voltage minus the impedance times the armature current, with the current flowing in.':
      [['the internal voltage is equal', 'Ef'], ['the terminal voltage minus', 'Vt'], ['the impedance times the armature current', ['R', 'Xs', 'Ia']], ['for a motor', '@write:2'], ['with the current', '@done']],
  },
  'ee-sync-machine/sync-power': {
    'In a power plant, two things are adjusted: the turbine and the field current. This lesson shows what each one controls: active power and reactive power.':
      [['the turbine', 'turbine'], ['active power', 'P'], ['reactive power', 'Q'], ['two things', '@write:2'], ['This lesson', '@done']],
    'This is the power angle curve. Power rises with the load angle delta and peaks at 90 degrees.':
      [['Power rises', 'P'], ['the load angle delta', 'δ']],
    'Raise the internal voltage E f with more excitation, and the whole curve grows: a stronger field can carry more power.':
      [['the internal voltage E f', 'Ef']],
    'Where does this curve come from? From the generator phasor equation.':
      [['From the generator', '@done']],
    'Take the imaginary parts. The terminal voltage is real, so it drops out. And j times the synchronous reactance turns the active current, the current magnitude times cos phi, into an imaginary part.':
      [['The terminal voltage is real', 'Vt'], ['the active current', ['Ia', 'φ']], ['imaginary parts', ['@done:1', '@write:2']], ['so it drops out', '@done']],
    'Divide both sides by the synchronous reactance.':
      [['the synchronous reactance', 'Xs']],
    'Put this active current into the active power: P is equal to 3 times the terminal voltage, times the current magnitude, times cos phi.':
      [['P is equal to 3 times the terminal voltage times the current magnitude times cos phi', 'P']],
    'The internal voltage times sine delta, divided by the synchronous reactance, replaces the active current.':
      [['The internal voltage times sine delta divided by the synchronous reactance', ['Ef', 'δ', 'Xs']]],
    'Tidy up: P is equal to 3 times the terminal voltage times the internal voltage, divided by the synchronous reactance, times sine delta. With line voltages, the 3 disappears.':
      [['P is equal', 'P'], ['the 3 disappears', '3']],
    'Numbers: our generator from lesson 1.':
      [['Numbers', '@write'], ['from lesson 1', ['@done:1', '@write:2']]],
    '3810.5 volts for the terminal voltage.':
      [['3810.5 volts', '3810.5']],
    '5590.5 volts for the internal voltage.':
      [['5590.5 volts', '5590.5']],
    '12 ohms underneath.':
      [['12 ohms', '12']],
    'The sine of 20.09 degrees is 0.3434.':
      [['0.3434', '0.3434']],
    'Multiply: 1829 kilowatts.':
      [['1829 kilowatts', '1829']],
    'Root 3 times the line voltage, times the current, times cos phi gives the same 1829 kilowatts. Both formulas agree.':
      [['1829 kilowatts', '1829']],
    'Now reactive power. Same idea, but take the real parts.':
      [['Same idea', ['@done:1', '@write:2']], ['the real parts', '@done']],
    'The real part of the internal voltage is equal to the terminal voltage plus the synchronous reactance times the reactive current: the current magnitude times sine phi.':
      [['The real part of the internal voltage', 'Ef'], ['the terminal voltage plus', 'Vt'], ['the reactive current', ['Ia', 'φ']], ['of the internal voltage', ['@done:1', '@write:2']], ['the synchronous reactance times', '@done']],
    'Subtract the terminal voltage from both sides.':
      [['the terminal voltage', 'Vt']],
    'Put it into the reactive power: Q is equal to 3 times the terminal voltage, times the current magnitude, times sine phi. Q is positive when the internal voltage times cos delta is bigger than the terminal voltage: over-excited.':
      [['Q is equal', 'Q'], ['the internal voltage times cos delta', ['Ef', 'δ']]],
    'The bracket over the synchronous reactance replaces the reactive current.':
      [['The bracket over the synchronous reactance', 'Xs']],
    'With our generator numbers.':
      [['With', '@write'], ['generator numbers', ['@done:1', '@write:2']]],
    '3810.5 volts.':
      [['3810.5 volts', '3810.5']],
    'The real part of the internal voltage, 5250.5 volts.':
      [['5250.5 volts', '5250.5']],
    '12 ohms.':
      [['12 ohms', '12']],
    '5250.5 minus 3810.5 is 1440, and Q comes out as 1371.8 kilovars, delivered.':
      [['is 1440', '1440'], ['1371.8 kilovars', '1371.8']],
    'Root 3 times the line voltage, times the current, times sine phi gives the same. Good.':
      [['gives the same', '1371.8']],
    'So: the turbine sets the active power and the load angle delta; the field current sets the internal voltage and the reactive power.':
      [['the turbine', 'turbine'], ['the load angle delta', 'δ'], ['the internal voltage', 'Ef'], ['turbine sets', ['@done:1', '@write:2']], ['and the reactive', '@done']],
    'Same active power, two excitations. Over-excited: the internal voltage is long, its real part 1.6 is above 1. The machine delivers reactive power.':
      [['the internal voltage is long', 'Ef'], ['its real part 1.6', '1.6']],
    'Under-excited: the internal voltage is short, its real part 0.4 is below 1. The machine absorbs reactive power. Its height, the active power, is the same in both.':
      [['the internal voltage is short', 'Ef'], ['its real part 0.4', '0.4']],
    'Salient pole machines have one extra term, the reluctance power, with sine of 2 delta.':
      [['sine of 2 delta', '2 δ'], ['have one', ['@done:1', '@write:2']], ['the reluctance power', '@done']],
    'Back to the graph: make the quadrature-axis reactance X q smaller than the direct-axis reactance X d, and the reluctance term bends the curve and shifts its peak to below 90 degrees.':
      [['make the quadrature-axis reactance X q', 'Xq'], ['than the direct-axis reactance X d', 'Xd']],
    'Numbers: internal voltage 1.5, direct-axis reactance 1, quadrature-axis reactance 0.6 per unit, at 30 degrees.':
      [['internal voltage 1.5', 'Ef'], ['direct-axis reactance 1', 'Xd'], ['quadrature-axis reactance 0.6', 'Xq'], ['per unit', ['@done:1', '@write:2']], ['degrees', ['@done:2', '@write:3']]],
    '1.5 for the internal voltage.':
      [['1.5', '1.5']],
    '1.0 for the direct-axis reactance.':
      [['1.0', '1.0']],
    '0.6 for the quadrature-axis reactance.':
      [['0.6', '0.6']],
    'The excitation term is 0.75.':
      [['0.75', '0.75']],
    'The reluctance term adds 0.2887, for a total of 1.039 per unit.':
      [['0.2887', '0.2887'], ['1.039', '1.039']],
    'Check: with the two reactances equal, only the round rotor term, 0.75, remains.':
      [['0.75', '0.75']],
    'To sum up: active power from the load angle, reactive power from the excitation.':
      [['active power', 'P'], ['the load angle', 'δ'], ['reactive power', 'Q'], ['the excitation', 'Ef'], ['sum up', ['@done:1', '@write:2']], ['from the excitation', '@done']],
  },
};
