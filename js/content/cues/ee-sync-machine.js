// Pre-scripted lecture highlights for ee-sync-machine (format: js/content/cues.js).
export default {
  'ee-sync-machine/sync-generator': {
    'Almost all the electricity in the grid comes from synchronous generators. For network calculations we need one simple model of them, and that is what this lesson builds.':
      [['For network calculations', '@write:2'], ['one simple model', '@write:3'], ['what this lesson builds', '@done']],
    'How it works: the rotor carries a D C field, and the turbine drives the rotor.':
      [['the rotor carries', '@write:2'], ['drives the rotor', '@done']],
    'Here the arrow is the rotor field, turning round with the rotor. A stator coil feels only its shadow on the real axis, which rises and falls, as the wave shows. That alternating field induces an alternating voltage, E f.':
      [['the rotor field', 'Φf'], ['E f', 'Ef']],
    'The rotor turns at synchronous speed, 60 f over the number of pole pairs, locked to the grid frequency.':
      [['synchronous speed', 'n'], ['60 f', ['60', 'f']], ['pole pairs', 'p'], ['The rotor turns', '@write'], ['over the number', '@done']],
    'Two rotor types: round rotors for fast steam and gas turbines, salient poles for slow hydro turbines.':
      [['round rotors', ['@done:1', '@write:2']], ['hydro turbines', '@done']],
    'Here is the model: per phase, a voltage source E f behind a resistance and the synchronous reactance j X s. V t is the terminal voltage. Blue is the current direction for a generator.':
      [['a voltage source E f', 'fig:Ef'], ['a resistance', 'fig:R'], ['j X s', 'fig:jXs'], ['V t is', 'fig:Vt'], ['Blue is', 'fig:Iagenerator'], ['Here is the model', '@draw']],
    'There are three reactances. X d for steady state, X d dash transient, X d double dash subtransient, used in fault calculations. The subtransient one is the smallest. Here we use X d, called X s.':
      [['X d for steady state', 'Xd'], ['X d dash', 'Xd′'], ['X d double dash', 'Xd′′'], ['called X s', 'Xs'], ['reactances', ['@done:1', '@write:2']], ['double dash', '@done:2'], ['The subtransient one', '@write:3'], ['called X s', '@done']],
    'One tool: multiplying by j rotates a phasor 90 degrees forward. In polar form, magnitudes multiply and angles add.':
      [['multiplying by j', 'j'], ['tool', '@done:1'], ['angles add', '@done']],
    'This is the phasor diagram of a generator. The terminal voltage lies on the real axis. The current I a lags it by 36.87 degrees, the drop j X s I a is 90 degrees ahead of the current, and the green sum is E f.':
      [['The terminal voltage', 'Vt'], ['The current I a', 'Ia'], ['the drop', 'Xs'], ['the green sum is E f', 'Ef']],
    'Let us derive that equation. K V L around the loop, in the direction of the current: E f, minus the drop, minus the terminal voltage, is zero.':
      [['E f', 'Ef'], ['minus the drop', 'drop'], ['minus the terminal voltage', 'terminal'], ['of the current', ['@done:1', '@write:2']], ['minus the terminal', '@done']],
    'Add V t to both sides.':
      [['V t', 'Vt']],
    'Add j X s I a to both sides.':
      [['j X s I a', ['Xs', 'Ia']]],
    'For a lagging current, I a is its magnitude at angle minus phi, with V t as reference.':
      [['I a is its magnitude', 'Ia'], ['minus phi', 'φ'], ['V t as reference', 'Vt']],
    'Multiplying by j adds 90 degrees. So the drop is X s times I a, at angle 90 degrees minus phi.':
      [['X s times I a', ['Xs', 'Ia']], ['minus phi', 'φ']],
    'Now numbers: a 6.6 kilovolt star generator, 200 amps at power factor 0.8 lagging, X s 12 ohms. First the phase voltage.':
      [['First the phase voltage', 'Vt'], ['0.8 lagging', ['@done:1', '@write:2']], ['ohms', ['@done:2', '@write:3']]],
    '6600 volts goes over root 3: 3810.5 volts, our reference.':
      [['6600 volts', '6600'], ['3810.5 volts', '3810.5∠']],
    'The arc cosine of 0.8 is 36.87 degrees. Lagging, so the current is at minus 36.87 degrees.':
      [['the current is at minus 36.87', 'Ia']],
    '12 ohms replaces X s.':
      [['12 ohms', '12']],
    '200 amps at minus 36.87 degrees replaces I a.':
      [['200 amps', '200∠']],
    'Magnitudes multiply, 12 times 200 is 2400 volts. Angles add, 90 minus 36.87 is 53.13 degrees.':
      [['12 times 200', ['12', '200∠']]],
    'We will add next, so go rectangular: 1440 plus j 1920 volts.':
      [['1440', '1440'], ['j 1920', 'j 1920']],
    'Add V t, which is purely real: 5250.5 plus j 1920 volts.':
      [['Add V t', '3810.5'], ['5250.5', '5250.5']],
    'Check with the right-angled triangle of the diagram: its legs are 5250.5 and 1920 volts.':
      [['and 1920 volts', 'fig:1920V'], ['Check with', '@draw']],
    'Pythagoras gives the hypotenuse: the same 5590.5 volts.':
      [['the hypotenuse', 'fig:Ef']],
    'In a generator E f leads V t: the load angle delta is positive, here 20.09 degrees, and it grows with the power. More on that in lesson 3.':
      [['E f', 'Ef'], ['V t', 'Vt'], ['the load angle delta', ['δ', 'fig:δ']], ['In a generator', '@write'], ['the load angle', '@done']],
    'Steady state uses X d. Faults use the small subtransient reactance, which is why fault currents start so large.':
      [['Steady state uses X d', 'Xd'], ['the small subtransient reactance', 'Xd′′']],
    'To sum up: for a generator, E f equals V t plus j X s I a, with V t as reference.':
      [['E f equals', 'Ef'], ['V t plus', 'Vt'], ['for a generator', '@write:2'], ['with V t', '@done']],
  },
  'ee-sync-machine/sync-motor': {
    'A synchronous machine can also run as a motor. Exercise 3.4 asks for its internal voltage at lagging and at leading power factor, and the two phasor diagrams. Here is how.':
      [['Exercise 3.4', '@write'], ['its internal voltage', '@write:2'], ['Here is how', '@done']],
    'The only change: the current now flows into the machine, the pink arrow.':
      [['the pink arrow', 'fig:Iamotor'], ['The only change', '@draw']],
    'K V L: the terminal voltage equals E f plus the drop over R plus j X s.':
      [['the terminal voltage', 'Vt'], ['equals E f', 'Ef'], ['the drop', 'drop'], ['K V L', ['@done:1', '@write:2']], ['the drop over R', '@done']],
    'The impedance leaves the right side and arrives on the left with a minus.':
      [['The impedance', ['R', 'Xs']]],
    'And I a goes with it.':
      [['I a', 'Ia']],
    'Read it from right to left. E f equals V t minus R plus j X s, times I a.':
      [['E f equals', 'Ef'], ['V t minus', 'Vt'], ['times I a', 'Ia']],
    'Numbers: a 6.6 kilovolt star motor, 80 amps, power factor 0.8 lagging, Z is 0.8 plus j 20 ohms. First the input power.':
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
    'Write Z in polar form, because we multiply next: 20.016 ohms at 87.71 degrees.':
      [['Write Z', 'Z'], ['20.016 ohms', '20.016∠87.7']],
    'Multiply: 1601.3 volts at 50.84 degrees. In rectangular form, 1011.2 plus j 1241.6.':
      [['1601.3 volts', '1601.3∠50.8'], ['1011.2', '1011.2'], ['j 1241.6', 'j 1241.6']],
    'In polar form: 3062.3 volts at minus 23.92 degrees. A motor\'s E f lags the terminal voltage.':
      [['3062.3 volts', '3062.3∠'], ['E f', 'Ef']],
    'Check: E f plus the drop gives back exactly V t. And 3062 volts is less than 3810: under-excited.':
      [['E f plus the drop', 'Ef'], ['exactly V t', 'Vt']],
    'Here is the phasor diagram. The current lags V t; add minus Z I a to V t, and the green E f is shorter than V t.':
      [['The current lags', 'Ia'], ['minus Z I a', 'Z'], ['the green E f', 'Ef'], ['shorter than V t', 'Vt']],
    'Now the same motor at leading power factor. Only the current angle changes sign.':
      [['Now the same motor', '@write'], ['Only the current', ['@done:1', '@write:2']], ['changes sign', ['@done:2', '@write:3']]],
    '80 amps at plus 36.87 degrees goes into the drop.':
      [['80 amps at plus 36.87', '80∠36.8']],
    'Angles add: 124.58 degrees, in the second quadrant, so the real part is negative.':
      [['the real part is negative', '908.8']],
    'Minus a negative real part adds. E f is 4719.3 minus j 1318.4.':
      [['E f is', 'Ef'], ['4719.3', '4719.3']],
    '4900 volts at minus 15.61 degrees.':
      [['4900 volts', '4900.0∠']],
    'Check with K V L. And 4900 volts is more than V t: over-excited.':
      [['more than V t', 'Vt']],
    'The leading diagram: the current now leads V t, and the green E f is longer than V t.':
      [['the current now leads', 'Ia'], ['the green E f', 'Ef'], ['longer than V t', 'Vt']],
    'The rule: lagging means E f shorter than V t, under-excited; leading means E f longer than V t, over-excited. And the power is the same in both cases.':
      [['E f shorter than V t', ['Ef#1', 'Vt#1']], ['E f longer than V t', ['Ef#2', 'Vt#2']], ['rule', ['@done:1', '@write:2']], ['than V t', '@done:2'], ['under-excited', '@write:3'], ['same in both', '@done']],
    'Leading current, so E f came out larger than V t. Over-excited, as the rule says.':
      [['E f came out larger', 'Ef']],
    'To sum up: for a motor, E f equals V t minus Z I a, with the current flowing in.':
      [['E f equals', 'Ef'], ['V t minus', 'Vt'], ['Z I a', ['R', 'Xs', 'Ia']], ['for a motor', '@write:2'], ['with the current', '@done']],
  },
  'ee-sync-machine/sync-power': {
    'In a power plant, two things are adjusted: the turbine and the field current. This lesson shows what each one controls: active power and reactive power.':
      [['the turbine', 'turbine'], ['active power', 'P'], ['reactive power', 'Q'], ['two things', '@write:2'], ['This lesson', '@done']],
    'This is the power angle curve. Power rises with the load angle delta and peaks at 90 degrees.':
      [['Power rises', 'P'], ['the load angle delta', 'δ']],
    'Raise the excitation E f, and the whole curve grows: a stronger field can carry more power.':
      [['the excitation E f', 'Ef']],
    'Where does this curve come from? From the generator phasor equation.':
      [['From the generator', '@done']],
    'Take the imaginary parts. V t is real, so it drops out. And j X s turns the active current, I a cos phi, into an imaginary part.':
      [['V t is real', 'Vt'], ['the active current', ['Ia', 'φ']], ['imaginary parts', ['@done:1', '@write:2']], ['so it drops out', '@done']],
    'Divide both sides by X s.':
      [['X s', 'Xs']],
    'Put this active current into P equals 3 V t I a cos phi.':
      [['P equals 3 V t I a cos phi', 'P']],
    'E f sine delta over X s replaces the active current.':
      [['E f sine delta over X s', ['Ef', 'δ', 'Xs']]],
    'Tidy up: P equals 3 V t E f over X s, times sine delta. With line voltages, the 3 disappears.':
      [['P equals', 'P'], ['the 3 disappears', '3']],
    'Numbers: our generator from lesson 1.':
      [['Numbers', '@write'], ['from lesson 1', ['@done:1', '@write:2']]],
    '3810.5 volts for V t.':
      [['3810.5 volts', '3810.5']],
    '5590.5 volts for E f.':
      [['5590.5 volts', '5590.5']],
    '12 ohms underneath.':
      [['12 ohms', '12']],
    'The sine of 20.09 degrees is 0.3434.':
      [['0.3434', '0.3434']],
    'Multiply: 1829 kilowatts.':
      [['1829 kilowatts', '1829']],
    'Root 3 U I cos phi gives the same 1829 kilowatts. Both formulas agree.':
      [['1829 kilowatts', '1829']],
    'Now reactive power. Same idea, but take the real parts.':
      [['Same idea', ['@done:1', '@write:2']], ['the real parts', '@done']],
    'The real part of E f is V t plus X s times the reactive current, I a sine phi.':
      [['The real part of E f', 'Ef'], ['V t plus', 'Vt'], ['the reactive current', ['Ia', 'φ']], ['of E f', ['@done:1', '@write:2']], ['X s times', '@done']],
    'Subtract V t from both sides.':
      [['V t', 'Vt']],
    'Put it into Q equals 3 V t I a sine phi. Q is positive when E f cos delta is bigger than V t: over-excited.':
      [['Q equals', 'Q'], ['E f cos delta', ['Ef', 'δ']]],
    'The bracket over X s replaces the reactive current.':
      [['The bracket over X s', 'Xs']],
    'With our generator numbers.':
      [['With', '@write'], ['generator numbers', ['@done:1', '@write:2']]],
    '3810.5 volts.':
      [['3810.5 volts', '3810.5']],
    'The real part of E f, 5250.5 volts.':
      [['5250.5 volts', '5250.5']],
    '12 ohms.':
      [['12 ohms', '12']],
    '5250.5 minus 3810.5 is 1440, and Q comes out as 1371.8 kilovars, delivered.':
      [['is 1440', '1440'], ['1371.8 kilovars', '1371.8']],
    'Root 3 U I sine phi gives the same. Good.':
      [['gives the same', '1371.8']],
    'So: the turbine sets the active power and the load angle delta; the field current sets E f and the reactive power.':
      [['the turbine', 'turbine'], ['the load angle delta', 'δ'], ['E f', 'Ef'], ['turbine sets', ['@done:1', '@write:2']], ['and the reactive', '@done']],
    'Same active power, two excitations. Over-excited: E f is long, its real part 1.6 is above 1. The machine delivers reactive power.':
      [['E f is long', 'Ef'], ['its real part 1.6', '1.6']],
    'Under-excited: E f is short, its real part 0.4 is below 1. The machine absorbs reactive power. The height of E f, the active power, is the same in both.':
      [['E f is short', 'Ef'], ['its real part 0.4', '0.4']],
    'Salient pole machines have one extra term, the reluctance power, with sine of 2 delta.':
      [['sine of 2 delta', '2 δ'], ['have one', ['@done:1', '@write:2']], ['the reluctance power', '@done']],
    'Back to the graph: make X q smaller than X d, and the reluctance term bends the curve and shifts its peak to below 90 degrees.':
      [['make X q', 'Xq'], ['than X d', 'Xd']],
    'Numbers: E f 1.5, X d 1, X q 0.6 per unit, at 30 degrees.':
      [['E f 1.5', 'Ef'], ['X d 1', 'Xd'], ['X q 0.6', 'Xq'], ['per unit', ['@done:1', '@write:2']], ['degrees', ['@done:2', '@write:3']]],
    '1.5 for E f.':
      [['1.5', '1.5']],
    '1.0 for X d.':
      [['1.0', '1.0']],
    '0.6 for X q.':
      [['0.6', '0.6']],
    'The excitation term is 0.75.':
      [['0.75', '0.75']],
    'The reluctance term adds 0.2887, for a total of 1.039 per unit.':
      [['0.2887', '0.2887'], ['1.039', '1.039']],
    'Check: with X q equal to X d, only the round rotor term, 0.75, remains.':
      [['0.75', '0.75']],
    'To sum up: active power from the load angle, reactive power from the excitation.':
      [['active power', 'P'], ['the load angle', 'δ'], ['reactive power', 'Q'], ['the excitation', 'Ef'], ['sum up', ['@done:1', '@write:2']], ['from the excitation', '@done']],
  },
};
