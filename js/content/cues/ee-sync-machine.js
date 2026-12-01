// Pre-scripted lecture highlights for ee-sync-machine (format: js/content/cues.js).
export default {
  'ee-sync-machine/sync-generator': {
    'Almost all the electricity in the grid comes from synchronous generators. For network calculations we need one simple model of them, and that is what this lesson builds.':
      [['For network calculations', '@write:2'], ['one simple model', '@write:3'], ['what this lesson builds', '@done']],
    'How it works: the rotor carries a D C field, and the turbine drives the rotor.':
      [['the rotor carries', '@write:2'], ['drives the rotor', '@done']],
    'Here the arrow is the rotor field Phi f, turning round with the rotor. A stator coil feels only its shadow on the real axis, which rises and falls, as the wave shows. That alternating field induces an alternating voltage: the internal voltage E f.':
      [['the rotor field', 'Φf'], ['E f', 'Ef']],
    'The rotor turns at the synchronous speed n: 60 times the frequency f, divided by the number of pole pairs p. So the speed n is locked to the grid frequency f.':
      [['synchronous speed', 'n'], ['60 times the frequency f', ['60', 'f']], ['pole pairs', 'p'], ['The rotor turns', '@write'], ['divided by the number', '@done']],
    'Two rotor types: round rotors for fast steam and gas turbines, salient poles for slow hydro turbines.':
      [['round rotors', ['@done:1', '@write:2']], ['hydro turbines', '@done']],
    'Here is the model: per phase, a voltage source, the internal voltage E f, behind a resistance R and the synchronous reactance X s. Across the terminals is the terminal voltage V t. Blue is the direction of the armature current I a for a generator.':
      [['the internal voltage E f', 'fig:Ef'], ['a resistance', 'fig:R'], ['the synchronous reactance', 'fig:jXs'], ['the terminal voltage V t', 'fig:Vt'], ['Blue is', 'fig:Iagenerator'], ['Here is the model', '@draw']],
    'There are three reactances. The synchronous reactance X d for steady state, the transient reactance X d dash, and the subtransient reactance X d double dash, used in fault calculations. The subtransient reactance X d double dash is the smallest. Here we use the steady-state one, X d, and call it X s.':
      [['The synchronous reactance X d', 'Xd'], ['the transient reactance X d dash', 'Xd′'], ['the subtransient reactance X d double dash', 'Xd′′'], ['call it X s', 'Xs'], ['reactances', ['@done:1', '@write:2']], ['double dash', '@done:2'], ['The subtransient reactance', '@write:3'], ['call it X s', '@done']],
    'One tool: multiplying by j rotates a phasor 90 degrees forward. In polar form, magnitudes multiply and angles add.':
      [['multiplying by j', 'j'], ['tool', '@done:1'], ['angles add', '@done']],
    'This is the phasor diagram of a generator. The terminal voltage V t lies on the real axis. The armature current I a lags the terminal voltage V t by 36.87 degrees. The drop across the synchronous reactance X s is 90 degrees ahead of the armature current I a, and the green sum is the internal voltage E f.':
      [['The terminal voltage', 'Vt'], ['The armature current I a', 'Ia'], ['the drop', 'Xs'], ['the green sum is the internal voltage E f', 'Ef']],
    'Let us derive that equation. K V L around the loop, in the direction of the armature current I a: the internal voltage E f, minus the drop across the synchronous reactance X s, minus the terminal voltage V t, is equal to zero.':
      [['the internal voltage', 'Ef'], ['minus the drop', 'drop'], ['minus the terminal voltage', 'terminal'], ['of the armature current', ['@done:1', '@write:2']], ['minus the terminal', '@done']],
    'Add the terminal voltage V t to both sides.':
      [['the terminal voltage', 'Vt']],
    'Add the drop, j times the synchronous reactance X s times the armature current I a, to both sides.':
      [['the synchronous reactance X s times the armature current I a', ['Xs', 'Ia']]],
    'For a lagging current, the armature current I a is its magnitude at minus the power factor angle phi, with the terminal voltage V t as reference.':
      [['the armature current I a is its magnitude', 'Ia'], ['the power factor angle phi', 'φ'], ['the terminal voltage V t as reference', 'Vt']],
    'Multiplying by j adds 90 degrees. So the drop is the synchronous reactance X s times the magnitude of the armature current I a, at angle 90 degrees minus the power factor angle phi.':
      [['the synchronous reactance X s times the magnitude of the armature current I a', ['Xs', 'Ia']], ['minus the power factor angle phi', 'φ']],
    'Now numbers: a 6.6 kilovolt star generator, so the line voltage U is 6.6 kilovolts. It delivers an armature current I a of 200 amps at power factor 0.8 lagging, and its synchronous reactance X s is 12 ohms. First the phase voltage V t.':
      [['First the phase voltage', 'Vt'], ['0.8 lagging', ['@done:1', '@write:2']], ['ohms', ['@done:2', '@write:3']]],
    '6600 volts, the line voltage U, goes over root 3: 3810.5 volts for the phase voltage V t, our reference.':
      [['6600 volts', '6600'], ['3810.5 volts', '3810.5∠']],
    'The arc cosine of 0.8 is 36.87 degrees, the power factor angle phi. Lagging, so the armature current I a is at minus 36.87 degrees.':
      [['the armature current I a is at minus 36.87', 'Ia']],
    '12 ohms replaces the synchronous reactance X s.':
      [['12 ohms', '12']],
    '200 amps at minus 36.87 degrees replaces the armature current I a.':
      [['200 amps', '200∠']],
    'Magnitudes multiply, 12 times 200 is 2400 volts. Angles add, 90 minus 36.87 is 53.13 degrees.':
      [['12 times 200', ['12', '200∠']]],
    'We will add next, so go rectangular: 1440 plus j 1920 volts.':
      [['1440', '1440'], ['j 1920', 'j 1920']],
    'Add the terminal voltage V t, which is purely real: 5250.5 plus j 1920 volts.':
      [['Add the terminal voltage', '3810.5'], ['5250.5', '5250.5']],
    'Check with the right-angled triangle of the diagram: its legs are 5250.5 and 1920 volts.':
      [['and 1920 volts', 'fig:1920V'], ['Check with', '@draw']],
    'Pythagoras gives the hypotenuse: the same 5590.5 volts.':
      [['the hypotenuse', 'fig:Ef']],
    'In a generator the internal voltage E f leads the terminal voltage V t: the load angle delta is positive, here 20.09 degrees, and it grows with the active power P. More on that in lesson 3.':
      [['the internal voltage', 'Ef'], ['the terminal voltage', 'Vt'], ['the load angle delta', ['δ', 'fig:δ']], ['In a generator', '@write'], ['the load angle', '@done']],
    'Steady state uses the synchronous reactance X d. Faults use the small subtransient reactance X d double dash, which is why fault currents start so large.':
      [['Steady state uses the synchronous reactance X d', 'Xd'], ['the small subtransient reactance', 'Xd′′']],
    'To sum up: for a generator, the internal voltage E f is equal to the terminal voltage V t plus j times the synchronous reactance X s times the armature current I a. We take the terminal voltage V t as the reference.':
      [['the internal voltage E f is equal', 'Ef'], ['the terminal voltage V t plus', 'Vt'], ['for a generator', '@write:2'], ['as the reference', '@done']],
  },
  'ee-sync-machine/sync-motor': {
    'A synchronous machine can also run as a motor. Exercise 3.4 asks for its internal voltage E f at lagging and at leading power factor, and the two phasor diagrams. Here is how.':
      [['Exercise 3.4', '@write'], ['its internal voltage', '@write:2'], ['Here is how', '@done']],
    'The only change: the armature current I a now flows into the machine, the pink arrow.':
      [['the pink arrow', 'fig:Iamotor'], ['The only change', '@draw']],
    'K V L: the terminal voltage V t is equal to the internal voltage E f, plus the drop over the resistance R plus j times the synchronous reactance X s.':
      [['the terminal voltage', 'Vt'], ['the internal voltage E f', 'Ef'], ['the drop', 'drop'], ['K V L', ['@done:1', '@write:2']], ['the drop over the resistance', '@done']],
    'The impedance Z leaves the right side and arrives on the left with a minus.':
      [['The impedance', ['R', 'Xs']]],
    'And the armature current I a goes with it.':
      [['the armature current', 'Ia']],
    'Read it from right to left. The internal voltage E f is equal to the terminal voltage V t minus the drop: the impedance Z times the armature current I a.':
      [['The internal voltage E f is equal', 'Ef'], ['the terminal voltage V t minus', 'Vt'], ['times the armature current', 'Ia']],
    'Numbers: a 6.6 kilovolt star motor, so the line voltage U is 6.6 kilovolts. The armature current I a is 80 amps, the power factor cos phi is 0.8 lagging, and the impedance Z is 0.8 plus j 20 ohms. First the input power P.':
      [['80 amps', '80'], ['the power factor cos phi is 0.8', '0.8'], ['First the input power', 'P'], ['power factor', ['@done:1', '@write:2']], ['ohms', ['@done:2', '@write:3']]],
    '6600 volts for the line voltage U.':
      [['6600 volts', '6600']],
    '80 amps for the armature current I a.':
      [['80 amps', '80']],
    'Power factor cos phi, 0.8. Root 3 times all of that is the input power P, 731.6 kilowatts.':
      [['Power factor cos phi 0.8', '0.8'], ['731.6 kilowatts', '731.6']],
    'The phase voltage V t, 3810.5 volts, as the reference.':
      [['3810.5 volts', '3810.5∠']],
    'Lagging, so the armature current I a is at minus 36.87 degrees.':
      [['the armature current I a', 'Ia']],
    'Write the impedance Z in polar form, because we multiply next: 20.016 ohms at 87.71 degrees.':
      [['Write the impedance', 'Z'], ['20.016 ohms', '20.016∠87.7']],
    'Multiply: 1601.3 volts at 50.84 degrees. In rectangular form, 1011.2 plus j 1241.6.':
      [['1601.3 volts', '1601.3∠50.8'], ['1011.2', '1011.2'], ['j 1241.6', 'j 1241.6']],
    'In polar form: 3062.3 volts at minus 23.92 degrees. A motor\'s internal voltage E f lags the terminal voltage V t.':
      [['3062.3 volts', '3062.3∠'], ['internal voltage E f lags', 'Ef']],
    'Check: the internal voltage E f plus the drop gives back exactly the terminal voltage V t. And 3062 volts is less than 3810: under-excited.':
      [['the internal voltage E f plus the drop', 'Ef'], ['exactly the terminal voltage', 'Vt']],
    'Here is the phasor diagram. The armature current I a lags the terminal voltage V t. Add minus the impedance Z times the armature current I a to the terminal voltage V t, and the green internal voltage E f is shorter than V t.':
      [['The armature current I a lags', 'Ia'], ['minus the impedance', 'Z'], ['the green internal voltage', 'Ef'], ['shorter than V t', 'Vt']],
    'Now the same motor at leading power factor. Only the angle of the armature current I a changes sign.':
      [['Now the same motor', '@write'], ['Only the angle', ['@done:1', '@write:2']], ['changes sign', ['@done:2', '@write:3']]],
    'The armature current I a, 80 amps at plus 36.87 degrees, goes into the drop.':
      [['80 amps at plus 36.87', '80∠36.8']],
    'Angles add: 124.58 degrees, in the second quadrant, so the real part is negative.':
      [['the real part is negative', '908.8']],
    'Minus a negative real part adds. The internal voltage E f is 4719.3 minus j 1318.4.':
      [['The internal voltage E f is', 'Ef'], ['4719.3', '4719.3']],
    '4900 volts at minus 15.61 degrees.':
      [['4900 volts', '4900.0∠']],
    'Check with K V L. And 4900 volts is more than the terminal voltage V t: over-excited.':
      [['more than the terminal voltage', 'Vt']],
    'The leading diagram: the armature current I a now leads the terminal voltage V t, and the green internal voltage E f is longer than V t.':
      [['the armature current I a now leads', 'Ia'], ['the green internal voltage', 'Ef'], ['longer than V t', 'Vt']],
    'The rule: lagging means the internal voltage E f is shorter than the terminal voltage V t, under-excited. Leading means the internal voltage E f is longer than the terminal voltage V t, over-excited. And the active power P is the same in both cases.':
      [['the internal voltage E f is shorter than the terminal voltage V t', ['Ef#1', 'Vt#1']], ['the internal voltage E f is longer than the terminal voltage V t', ['Ef#2', 'Vt#2']], ['rule', ['@done:1', '@write:2']], ['than the terminal voltage', '@done:2'], ['under-excited', '@write:3'], ['same in both', '@done']],
    'Leading current, so the internal voltage E f came out larger than the terminal voltage V t. Over-excited, as the rule says.':
      [['the internal voltage E f came out larger', 'Ef']],
    'To sum up: for a motor, the internal voltage E f is equal to the terminal voltage V t minus the impedance Z times the armature current I a, with that current flowing in.':
      [['the internal voltage E f is equal', 'Ef'], ['the terminal voltage V t minus', 'Vt'], ['the impedance Z times the armature current I a', ['R', 'Xs', 'Ia']], ['for a motor', '@write:2'], ['with that current', '@done']],
  },
  'ee-sync-machine/sync-power': {
    'In a power plant, two things are adjusted: the turbine and the field current. This lesson shows what each one controls: the active power P and the reactive power Q.':
      [['the turbine', 'turbine'], ['active power', 'P'], ['reactive power', 'Q'], ['two things', '@write:2'], ['This lesson', '@done']],
    'This is the power angle curve. The active power P rises with the load angle delta and peaks at 90 degrees.':
      [['The active power P rises', 'P'], ['the load angle delta', 'δ']],
    'Raise the internal voltage E f with more excitation, and the whole curve grows: a stronger field can carry more active power P.':
      [['the internal voltage E f', 'Ef']],
    'Where does this curve come from? From the generator phasor equation.':
      [['From the generator', '@done']],
    'Take the imaginary parts. The terminal voltage V t is real, so it drops out. And j times the synchronous reactance X s turns the active current, the magnitude of the armature current I a times the power factor cos phi, into an imaginary part.':
      [['The terminal voltage V t is real', 'Vt'], ['the active current', ['Ia', 'φ']], ['imaginary parts', ['@done:1', '@write:2']], ['so it drops out', '@done']],
    'Divide both sides by the synchronous reactance X s.':
      [['the synchronous reactance', 'Xs']],
    'Put this active current into the active power: P is equal to 3 times the terminal voltage V t, times the magnitude of the armature current I a, times the power factor cos phi.':
      [['P is equal to 3 times the terminal voltage V t times the magnitude of the armature current I a times the power factor cos phi', 'P']],
    'The internal voltage E f times the sine of the load angle delta, divided by the synchronous reactance X s, replaces the active current.':
      [['The internal voltage E f times the sine of the load angle delta divided by the synchronous reactance X s', ['Ef', 'δ', 'Xs']]],
    'Tidy up: the active power P is equal to 3 times the terminal voltage V t times the internal voltage E f, divided by the synchronous reactance X s, times the sine of the load angle delta. With line voltages, the 3 disappears.':
      [['P is equal', 'P'], ['the 3 disappears', '3']],
    'Numbers: our generator from lesson 1.':
      [['Numbers', '@write'], ['from lesson 1', ['@done:1', '@write:2']]],
    '3810.5 volts for the terminal voltage V t.':
      [['3810.5 volts', '3810.5']],
    '5590.5 volts for the internal voltage E f.':
      [['5590.5 volts', '5590.5']],
    '12 ohms underneath.':
      [['12 ohms', '12']],
    'The sine of 20.09 degrees is 0.3434.':
      [['0.3434', '0.3434']],
    'Multiply: 1829 kilowatts.':
      [['1829 kilowatts', '1829']],
    'Root 3 times the line voltage U, times the line current I, times the power factor cos phi gives the same 1829 kilowatts. Both formulas agree.':
      [['1829 kilowatts', '1829']],
    'Now the reactive power Q. Same idea, but take the real parts.':
      [['Same idea', ['@done:1', '@write:2']], ['the real parts', '@done']],
    'The real part of the internal voltage E f is equal to the terminal voltage V t plus the synchronous reactance X s times the reactive current: the magnitude of the armature current I a times the sine of the power factor angle phi.':
      [['The real part of the internal voltage', 'Ef'], ['the terminal voltage V t plus', 'Vt'], ['the reactive current', ['Ia', 'φ']], ['of the internal voltage', ['@done:1', '@write:2']], ['the synchronous reactance X s times', '@done']],
    'Subtract the terminal voltage V t from both sides.':
      [['the terminal voltage', 'Vt']],
    'Put it into the reactive power: Q is equal to 3 times the terminal voltage V t, times the magnitude of the armature current I a, times the sine of the power factor angle phi. The reactive power Q is positive when the internal voltage E f times the cosine of the load angle delta is bigger than the terminal voltage V t: over-excited.':
      [['Q is equal', 'Q'], ['the internal voltage E f times the cosine of the load angle delta', ['Ef', 'δ']]],
    'The bracket over the synchronous reactance X s replaces the reactive current.':
      [['The bracket over the synchronous reactance', 'Xs']],
    'With our generator numbers.':
      [['With', '@write'], ['generator numbers', ['@done:1', '@write:2']]],
    '3810.5 volts.':
      [['3810.5 volts', '3810.5']],
    'The real part of the internal voltage E f, 5250.5 volts.':
      [['5250.5 volts', '5250.5']],
    '12 ohms.':
      [['12 ohms', '12']],
    '5250.5 minus 3810.5 is 1440, and the reactive power Q comes out as 1371.8 kilovars, delivered.':
      [['is 1440', '1440'], ['1371.8 kilovars', '1371.8']],
    'Root 3 times the line voltage U, times the line current I, times the sine of the power factor angle phi gives the same. Good.':
      [['gives the same', '1371.8']],
    'So: the turbine sets the active power P and the load angle delta; the field current sets the internal voltage E f and the reactive power Q.':
      [['the turbine', 'turbine'], ['the load angle delta', 'δ'], ['the internal voltage', 'Ef'], ['turbine sets', ['@done:1', '@write:2']], ['and the reactive', '@done']],
    'Same active power P, two excitations. Over-excited: the internal voltage E f is long, its real part 1.6 is above 1. The machine delivers reactive power Q.':
      [['the internal voltage E f is long', 'Ef'], ['its real part 1.6', '1.6']],
    'Under-excited: the internal voltage E f is short, its real part 0.4 is below 1. The machine absorbs reactive power Q. Its height, the active power P, is the same in both.':
      [['the internal voltage E f is short', 'Ef'], ['its real part 0.4', '0.4']],
    'Salient pole machines have one extra term, the reluctance power, with the sine of 2 times the load angle delta.':
      [['the sine of 2 times the load angle delta', '2 δ'], ['have one', ['@done:1', '@write:2']], ['the reluctance power', '@done']],
    'Back to the graph: make the quadrature-axis reactance X q smaller than the direct-axis reactance X d, and the reluctance term bends the curve and shifts its peak to below 90 degrees.':
      [['make the quadrature-axis reactance X q', 'Xq'], ['than the direct-axis reactance X d', 'Xd']],
    'Numbers: the internal voltage E f is 1.5, the direct-axis reactance X d is 1, and the quadrature-axis reactance X q is 0.6 per unit, at a load angle delta of 30 degrees.':
      [['internal voltage E f is 1.5', 'Ef'], ['direct-axis reactance X d is 1', 'Xd'], ['quadrature-axis reactance X q is 0.6', 'Xq'], ['per unit', ['@done:1', '@write:2']], ['degrees', ['@done:2', '@write:3']]],
    '1.5 for the internal voltage E f.':
      [['1.5', '1.5']],
    '1.0 for the direct-axis reactance X d.':
      [['1.0', '1.0']],
    '0.6 for the quadrature-axis reactance X q.':
      [['0.6', '0.6']],
    'The excitation term is 0.75.':
      [['0.75', '0.75']],
    'The reluctance term adds 0.2887, for a total of 1.039 per unit.':
      [['0.2887', '0.2887'], ['1.039', '1.039']],
    'Check: with the two reactances X d and X q equal, only the round rotor term, 0.75, remains.':
      [['0.75', '0.75']],
    'To sum up: the active power P from the load angle delta, the reactive power Q from the excitation.':
      [['active power', 'P'], ['the load angle', 'δ'], ['reactive power', 'Q'], ['the excitation', 'Ef'], ['sum up', ['@done:1', '@write:2']], ['from the excitation', '@done']],
  },
};
