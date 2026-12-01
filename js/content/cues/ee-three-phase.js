// Pre-scripted lecture highlights for ee-three-phase (format: js/content/cues.js).
export default {
  'ee-three-phase/three-phase-voltages': {
    'Almost all electrical energy is generated, transmitted and used as three-phase. In this lesson you will see what three-phase means as phasors, and how the voltage between two lines is related to the voltage of one phase.':
      [['how the voltage', '@write:2'], ['one phase', '@done:2']],
    'A generator has three identical coils, 120 degrees apart. Each produces a sinusoid of the same size; the three are shifted by 120 degrees.':
      [['the three are shifted', ['Va', 'Vb', 'Vc']], ['three identical coils', '@write:2'], ['Each produces', '@done:2']],
    'The course writes this with the operator a, which is 1 at an angle of 120 degrees. The voltage of phase b is a squared times the voltage of phase a, and the voltage of phase c is a times the voltage of phase a. The three sum to zero.':
      [['voltage of phase b', 'Vb'], ['a squared', 'a'], ['voltage of phase c', 'Vc'], ['sum to zero', '0'], ['voltage of phase b', '@write:2'], ['sum to zero', '@done:2']],
    'The voltage between two lines is the difference of two phase voltages. The line-to-line voltage from a to b is equal to the voltage of phase a, minus the voltage of phase b. The claim: it is root 3 times bigger and 30 degrees ahead.':
      [['line-to-line voltage from a to b', 'Vab'], ['equal to the voltage of phase a', 'Va'], ['minus the voltage of phase b', 'Vb'], ['phase voltages', '@write:2'], ['minus the voltage of phase b', '@done:2'], ['The claim', '@write:3'], ['30 degrees ahead', '@done:3']],
    'One tool: 1 at minus 120 degrees is minus 0.5 minus j 0.866 in rectangular form.':
      [['minus 0.5 minus j 0.866', ['0.5', 'j 0.866']], ['1 at minus', '@write'], ['is minus 0.5', '@done']],
    'Start from the line-to-line voltage: the voltage of phase a minus the voltage of phase b. Insert the two phase voltages.':
      [['line-to-line voltage', 'Vab'], ['Start', '@done:1'], ['line-to-line voltage', '@write:2'], ['phase voltages', '@done:2']],
    'The magnitude V at 0 degrees replaces the voltage of phase a.':
      [['replaces the voltage of phase a', 'Va']],
    'The magnitude V at minus 120 degrees replaces the voltage of phase b.':
      [['replaces the voltage of phase b', 'Vb']],
    'V at minus 120 degrees becomes minus 0.5 V minus j 0.866 V, in brackets.':
      [['minus 0.5 V minus j 0.866', ['0.5', 'j 0.866']]],
    'V plus 0.5 V is 1.5 V. So the line-to-line voltage is 1.5 V plus j 0.866 V.':
      [['is 1.5 V', '1.5'], ['So the line-to-line voltage', 'Vab']],
    'The magnitude: 1.5 squared is 2.25, 0.866 squared is 0.75, together 3. The square root of 3 times V.':
      [['The magnitude', 'Vab'], ['is 2.25', '2.25'], ['is 0.75', '0.75']],
    'The angle: the arc tangent of 0.866 over 1.5, which is 30 degrees.':
      [['The angle', 'θab']],
    'So the line-to-line voltage is root 3 times V, at 30 degrees. The other two follow by symmetry: from b to c at minus 90, and from c to a at 150 degrees.':
      [['So the line-to-line voltage', 'Vab']],
    'With numbers: a phase voltage of 230 volts.':
      [['numbers', '@done:1'], ['230', '@done:2']],
    '230 volts replaces the phase voltage V.':
      [['230 volts', '230'], ['replaces the phase voltage V', 'V']],
    'Root 3 times 230 is 398.4 volts, the 400 volts of a three-phase socket.':
      [['400 volts', '400']],
    'Check in rectangular form: 345 plus j 199.2, and its magnitude is 398.4 volts again.':
      [['398.4 volts', '398.4']],
    'Loads are connected in one of two ways. In star, each impedance sits between a line and the neutral point. In delta, each sits between two lines.':
      [['In star', 'fig:ZY'], ['neutral point', 'fig:N'], ['In delta', 'fig:ZΔ'], ['Loads are', '@draw']],
    'So in star, each impedance sees the phase voltage and the line current flows straight through it. In delta, each impedance sees the full line voltage, and each line current is root 3 times the current in one impedance.':
      [['in star', 'fig:ZY'], ['the phase voltage', 'UP#1'], ['the line current', ['IL#1', 'IP#1']], ['In delta', 'fig:ZΔ'], ['full line voltage', ['UP#2', 'U#2']], ['each line current', ['IL#2', 'IP#2']]],
    'Your turn: a 6.35 kilovolt phase voltage and a delta load.':
      [['6.35 kilovolt', '6.35']],
    'Good. The line voltage is 11 kilovolts at 30 degrees, the line voltage from b to c sits at minus 90 degrees, and the delta line current is 17.3 amps.':
      [['The line voltage', 'Vab']],
    'To sum up: three equal phasors 120 degrees apart, summing to zero. Line-to-line voltage is root 3 times the phase voltage, 30 degrees ahead.':
      [['Line-to-line voltage', 'Vab'], ['summing to zero', '@write:2'], ['30 degrees ahead', '@done:2']],
  },
  'ee-three-phase/three-phase-power': {
    'A single-phase load takes power in pulses, twice per cycle. A large motor fed like that would shake. Three-phase removes the pulsation completely, and gives one formula for the power.':
      [['one formula for the power', 'P'], ['would shake', '@write:2'], ['removes', '@done:2'], ['the power', '@done:3']],
    'Here is the power of each phase, each pulsing at twice the frequency, and in the fourth colour their total. The total is a flat line.':
      [['power of each phase', ['pa', 'pb', 'pc']]],
    'Make the angle phi bigger: each phase pulses more, but the total stays flat. It only gets lower, three times cos phi.':
      [['angle phi', 'φ']],
    'Each phase gives the phase voltage times the phase current, times cos phi. The total is three times that. In line quantities it becomes root 3 times the line voltage times the line current, times cos phi, for star and for delta.':
      [['phase voltage times the phase current', ['UP', 'IP']], ['the line voltage times the line current', 'U I'], ['Each phase', '@done:1'], ['gives', '@write:2'], ['three times', '@done:2']],
    'Let us derive it for star. In star the phase voltage is U over root 3, and the phase current is the line current.':
      [['the phase voltage', 'UP'], ['the phase current', 'IP'], ['for star', '@done:1'], ['In star', '@write:2'], ['line current', '@done:2']],
    'The line voltage over root 3 takes the place of the phase voltage.':
      [['The line voltage over root 3', 'U'], ['place of the phase voltage', 'UP']],
    'The line current takes the place of the phase current.':
      [['The line current takes', 'I'], ['place of the phase current', 'IP']],
    'So the power P is root 3 times the line voltage times the line current, times cos phi. In delta, each phase sees the line voltage and carries the line current over root 3, and the product is the same.':
      [['So the power P is', 'P']],
    'Now use it backwards: a 400 volt motor takes 30 kilowatts at a power factor of 0.866. What line current?':
      [['400 volt', '400'], ['What line current', '@done:1']],
    '30000 watts replaces the power P.':
      [['replaces the power P', 'P']],
    '400 volts replaces the line voltage U.':
      [['400 volts', '400'], ['replaces the line voltage U', 'U']],
    'And 0.866 replaces the power factor, cos phi.':
      [['0.866', '0.866'], ['replaces the power factor', 'φ']],
    'Root 3 times 0.866 is 1.5, and 1.5 times 400 is 600.':
      [['is 600', '600']],
    'Divide both sides by 600, to leave the line current I alone.':
      [['leave the line current I alone', 'I']],
    'The 600 leaves the right side and goes underneath 30000.':
      [['The 600', '600']],
    '30000 over 600 is 50 amps.':
      [['50 amps', '50']],
    'Check: root 3 times 400 times 50 times 0.866 gives 30 kilowatts back.':
      [['30 kilowatts', '30.0']],
    'For balanced circuits, we solve only one phase: the single-line equivalent. A delta load is first turned into a star with one third of the impedance: the star impedance is equal to the delta impedance divided by 3.':
      [['the star impedance', 'ZY'], ['the delta impedance', 'ZΔ'], ['A delta load', '@write:2'], ['is first turned', '@done:2'], ['the star impedance is equal', '@done:3']],
    'Example: a delta load of 36 plus j 27 ohms on 400 volts. Divide by 3: the equivalent star is 12 plus j 9, which is 15 ohms at 36.87 degrees.':
      [['36 plus j 27', ['36', 'j 27']], ['12 plus j 9', ['12', 'j 9']], ['400 volts', '@done:1'], ['Divide by 3', '@write:2'], ['equivalent star', '@done:2']],
    'The single phase sees 400 over root 3, 230.9 volts.':
      [['230.9 volts', '230.9']],
    '230.9 volts goes on top.':
      [['230.9 volts', '230.9']],
    '15 ohms goes underneath.':
      [['15 ohms', '15']],
    'The line current is 15.4 amps. Inside the delta, each impedance carries root 3 less, 8.89 amps.':
      [['The line current is 15.4 amps', ['I', '15.40']]],
    'Power: 3 times 12 ohms times 15.4 squared, 8533 watts.':
      [['12 ohms', '12'], ['8533 watts', '8533']],
    'And root 3 times the line voltage times the line current, times cos phi, gives the same 8533 watts.':
      [['the line voltage times the line current', 'U I'], ['8533 watts', '8533']],
    'Your turn: a delta load of 48 plus j 36 ohms on 690 volts.':
      [['48 plus j 36', ['48', 'j 36']], ['690 volts', '690']],
    'Well done: 16 plus j 12 ohms in star, 19.9 amps in the lines, and 19 kilowatts in total.':
      [['16 plus j 12', 'ZY']],
    'To sum up: the power P is equal to root 3 times the line voltage, times the line current, times cos phi. Delta becomes star by dividing by 3, and one phase is enough.':
      [['the power P is equal', 'P'], ['delta becomes star', ['ZΔ', 'ZY']], ['To sum up', '@done:1'], ['the power P is equal', '@write:2'], ['and one', '@done:2']],
  },
  'ee-three-phase/per-unit': {
    'A real network has many voltage levels. Calculating in volts and ohms means reflecting every impedance through every transformer. The per-unit system does that bookkeeping once, at the start, and then the transformers disappear. One transformer is 25.19 ohms from its high-voltage side and 0.84 ohms from its low-voltage side, but 0.104 per unit from both.':
      [['25.19 ohms', '25.19'], ['0.84 ohms', '0.84'], ['0.104 per unit', '0.104'], ['The per-unit system', '@write:2'], ['One transformer is', ['@done:2', '@write:3']], ['low-voltage side', '@done:3']],
    'Each transformer starts a new voltage zone. We choose one base power for the whole system, and one base voltage per zone, linked by the transformer ratios.':
      [['Each transformer', ['fig:T1', 'fig:T2']], ['one base voltage per zone', 'fig:Ubase'], ['transformer ratios', ['fig:11/132kV', 'fig:132/33kV']], ['Each transformer', '@draw']],
    'Every quantity is then divided by its base. A typical transformer becomes about 0.1 per unit, whatever its size.':
      [['Every quantity', '@write:2'], ['A typical transformer', ['@done:2', '@write:3']], ['whatever its size', '@done:3']],
    'Choose the three-phase base power, one for the whole system, and the line-to-line base voltage, one per zone. The base current is the base power, divided by root 3 times the base voltage. The base impedance is the base voltage squared, divided by the base power.':
      [['three-phase base power', 'Sbase'], ['line-to-line base voltage', 'Ubase'], ['The base current', 'Ibase'], ['the base impedance', 'Zbase'], ['Choose', ['@done:1', '@write:2']], ['and the line-to-line', ['@done:2', '@write:3']], ['The base current', '@done:3']],
    'Why is the base impedance the base voltage squared, divided by the base power? An impedance is per phase: phase voltage over current.':
      [['base impedance', 'Zbase'], ['phase voltage', 'UPbase'], ['over current', 'Ibase'], ['divided by the base power', '@done:1'], ['An impedance', '@write:2'], ['over current', '@done:2']],
    'The base voltage over root 3 replaces the phase base voltage.':
      [['The base voltage over root 3', 'Ubase'], ['phase base voltage', 'UPbase']],
    'The base current comes from the three-phase power formula: the base power, divided by root 3 times the base voltage.':
      [['The base current', 'Ibase']],
    'The base power over root 3 times the base voltage drops into the denominator.':
      [['The base power', 'Sbase'], ['the base voltage', 'Ubase']],
    'So the base impedance is the base voltage squared, divided by the base power. In practice: kilovolts squared over megavolt-amperes gives ohms.':
      [['base impedance', 'Zbase']],
    'With numbers: 132 kilovolts and 100 megavolt-amperes.':
      [['100 megavolt-amperes', '@done:1']],
    '132000 volts replaces the base voltage.':
      [['replaces the base voltage', 'Ubase']],
    '100 million volt-amperes replaces the base power.':
      [['replaces the base power', 'Sbase']],
    '132 squared over 100 is 174.24 ohms.':
      [['174.24 ohms', '174.24']],
    'A 40 ohm line in this zone is 40 over 174.24, 0.23 per unit.':
      [['40 ohm line', 'X'], ['0.23 per unit', ['Xpu', '0.230']]],
    'The base current is 100 megavolt-amperes over root 3 times 132 kilovolts, 437 amps.':
      [['The base current', 'Ibase'], ['437 amps', '437.4']],
    'Check: the phase voltage, 76210 volts, over 437.4 amps gives 174.2 ohms again.':
      [['437.4 amps', '437.4'], ['174.2 ohms', '174.2']],
    "Next problem: nameplates give per-unit values on the device's own rating. We need them on the system base. That is the change of base.":
      [['That is the change', '@done:2']],
    'The old base voltage squared, over the old base power, replaces the old base impedance: now we have real ohms.':
      [['old base voltage squared', 'Uold'], ['over the old base power', 'Sold'], ['replaces the old base impedance', 'Zbaseold'], ['real ohms', 'ZΩ']],
    'The new per-unit value is those ohms over the new base impedance.':
      [['new per-unit value', 'Zpunew'], ['those ohms', 'ZΩ'], ['new base impedance', 'Zbasenew']],
    'The ohms go on top: the old per-unit value, times the old base voltage squared, over the old base power.':
      [['old per-unit value', 'Zpuold'], ['old base voltage', 'Uold'], ['old base power', 'Sold']],
    'And the new base impedance is the new base voltage squared, over the new base power.':
      [['new base impedance', 'Zbasenew'], ['new base voltage', 'Unew'], ['new base power', 'Snew']],
    'The new base voltage squared, over the new base power, goes underneath.':
      [['new base voltage', 'Unew'], ['new base power', 'Snew']],
    'Dividing by a fraction: multiply by its reciprocal, the new base power over the new base voltage squared.':
      [['new base power', 'Snew'], ['new base voltage', 'Unew']],
    'The new base power moves to the first fraction, over the old base power.':
      [['new base power', 'Snew'], ['old base power', 'Sold']],
    'The old base voltage squared moves to the second fraction, over the new base voltage squared.':
      [['old base voltage', 'Uold'], ['new base voltage', 'Unew']],
    'The change-of-base formula: multiply by the power ratio, new over old, and by the voltage ratio squared, old over new.':
      [['power ratio', ['Snew', 'Sold']], ['voltage ratio squared', ['Uold', 'Unew']]],
    'The lecture example: a 63 megavolt-ampere, 115 to 21 kilovolt transformer with 12 percent, moved to 50 megavolt-amperes and 110 kilovolts.':
      [['110 kilovolts', '@done:1']],
    '0.12 replaces the old per-unit reactance.':
      [['0.12', '0.12'], ['old per-unit reactance', 'xold']],
    '50 replaces the new base power.':
      [['50', '50'], ['new base power', 'Snew']],
    '63 replaces the old base power.':
      [['63', '63'], ['old base power', 'Sold']],
    '115 replaces the old base voltage.':
      [['115', '115'], ['old base voltage', 'Uold']],
    'And 110 replaces the new base voltage.':
      [['110', '110'], ['new base voltage', 'Unew']],
    '50 over 63 is 0.794, and 115 over 110, squared, is 1.093.':
      [['is 0.794', '0.7937'], ['is 1.093', '1.0930']],
    'Multiplied: 0.104 per unit.':
      [['0.104 per unit', ['xnew', '0.1041']]],
    'Check through the ohms: 25.19 ohms over the new base of 242 ohms gives 0.104 again.':
      [['25.19 ohms', '25.19'], ['242 ohms', '242'], ['0.104', '0.1041']],
    'Across a transformer, the base voltage follows the rated ratio: the low-voltage base is the high-voltage base times the rated voltages, low over high.':
      [['low-voltage base', 'UbaseLV'], ['high-voltage base', 'UbaseHV'], ['low over high', ['ULVn', 'UHVn']], ['rated ratio', ['@done:1', '@write:2']], ['low over high', '@done:2']],
    'Our transformer has the base 110 kilovolts on its 115 kilovolt side. So the base on its 21 kilovolt side is 110 times 21 over 115, which is 20.09 kilovolts.':
      [['the base on its 21 kilovolt side', 'UbaseLV'], ['is 110 times', '110'], ['20.09 kilovolts', '20.09'], ['115 kilovolt', '@write'], ['which is 20.09', '@done']],
    'On that side the reactance is 0.12 times 21 squared over 63, which is 0.84 ohms, and the base impedance is 20.09 squared over 50, which is 8.07 ohms.':
      [['the reactance', 'XLV'], ['0.84 ohms', '0.84'], ['the base impedance', 'ZbaseLV'], ['8.07 ohms', '8.07'], ['8.07 ohms', '@done']],
    '0.84 over 8.07 is 0.104 per unit, the same as from the high-voltage side. So in per unit a transformer is one series reactance.':
      [['0.104 per unit', ['x', '0.104']], ['per unit', '@done']],
    'To sum up: the base impedance is the base voltage squared over the base power, and the change of base multiplies by the power ratio and the voltage ratio squared.':
      [['the base impedance', 'Zbase'], ['power ratio', ['Snew', 'Sold']], ['voltage ratio squared', ['Uold', 'Unew']], ['To sum up', ['@done:1', '@write:2']], ['voltage ratio squared', '@done:2']],
  },
  'ee-three-phase/impedance-diagram': {
    'Exercise 2.2 asks for three things: every impedance in per unit, the impedance diagram, and the Thevenin impedance at the point of common coupling, P C C. This lesson works through a system of the same kind.':
      [['P C C', 'fig:PCC'], ['Exercise 2.2', '@draw']],
    // the 66 kV line is not pointed at: its label "line X = 13.068 Ω" has no single name both check-cues and the app accept
    'Here is the one-line diagram: two generators on bus 1, a step-up transformer, a 66 kilovolt line, a step-down transformer, and an induction motor at the P C C.':
      [['two generators', ['fig:G150MVA11kV15%', 'fig:G225MVA11kV15%']], ['step-up transformer', 'fig:T1100MVA'], ['step-down transformer', 'fig:T250MVA'], ['induction motor', 'fig:M'], ['P C C', 'fig:PCC'], ['Here is', '@draw']],
    'Each element has a simple per-unit model. Generators and transformers are reactances: j times their per-unit reactance x. The line is its ohms over the zone base, and the motor is a constant impedance: a resistance R plus j times a reactance X.':
      [['j times their per-unit reactance x', 'j x'], ['zone base', 'Zbase'], ['resistance R plus j times a reactance X', ['R', 'X']], ['Generators and', '@write:2'], ['resistance R plus j times a reactance X', '@done:2']],
    'For the motor, we get the impedance magnitude from its rating, the reactance from its percent reactance, and the resistance from the impedance triangle: resistance R along the bottom, reactance X up the side, and the impedance magnitude as the long side.':
      [['resistance R along the bottom', 'fig:R'], ['reactance X up the side', 'fig:X'], ['impedance magnitude as', 'fig:|Z|'], ['the impedance triangle', '@draw']],
    'Pythagoras gives the triangle formula. Square both sides of it first.':
      [['gives the', '@done:1'], ['Square both', '@done:2']],
    'Subtract the reactance squared from both sides.':
      [['the reactance squared', 'X']],
    'Read it from right to left: the resistance R is the square root of the impedance magnitude squared, minus the reactance squared.':
      [['the resistance R is', 'R']],
    'The resistance R crosses to the left side.':
      [['resistance R crosses', 'R']],
    'Now the motor: 25 megavolt-amperes, 10 kilovolts, 20 percent. Its nominal impedance is 10 squared over 25, 4 ohms.':
      [['nominal impedance', 'Z'], ['4 ohms', '4'], ['20 percent', '@done:1'], ['over 25', '@done:2']],
    'Its reactance is 20 percent of that: 0.8 ohms.':
      [['Its reactance', 'X'], ['0.8 ohms', '0.8']],
    '4 ohms replaces the impedance magnitude.':
      [['4 ohms', '4'], ['the impedance magnitude', 'Z']],
    '0.8 ohms replaces the reactance X.':
      [['0.8 ohms', '0.8'], ['replaces the reactance X', 'X']],
    '16 minus 0.64 is 15.36, and its square root is 3.919 ohms.':
      [['is 15.36', '15.36'], ['3.919 ohms', '3.919']],
    "The motor sits on an 11 kilovolt bus, so its base impedance is 11 squared over 100, 1.21 ohms. Not the motor's own 10 kilovolts.":
      [['base impedance', 'Zbase'], ['1.21 ohms', '1.21']],
    'Divide by the base: 3.239 plus j 0.661 per unit.':
      [['the base', 'Zbase'], ['3.239 plus j 0.661', ['3.239', 'j 0.661']]],
    'Check: 3.919 and 0.8 give back 4 ohms.':
      [['4 ohms', '4.000']],
    'Now the rest of the system. Here is its impedance diagram, with the values we are about to work out: plain per-unit impedances, and the transformers are just series reactances.':
      [['the transformers', ['fig:T1j0.10', 'fig:T2j0.12']], ['Here is its', '@draw']],
    'Generator 1: same voltage, so only the power ratio: 0.15 times 2, 0.3 per unit.':
      [['Generator 1', 'fig:j0.30#2'], ['0.3 per unit', ['xG1', '0.30']], ['power ratio', '@done:1'], ['0.3 per unit', '@done:2']],
    'Generator 2: 0.15 times 4, 0.6 per unit.':
      [['Generator 2', 'fig:j0.60'], ['0.6 per unit', ['xG2', '0.60']]],
    'With their voltage sources shorted, both generators lie between bus 1 and the reference: in parallel. Product over sum gives 0.2 per unit.':
      [['both generators', ['fig:j0.30#2', 'fig:j0.60']], ['0.2 per unit', ['xG', '0.20']]],
    'Transformer 1 is already on 100 megavolt-amperes: 0.1 per unit.':
      [['Transformer 1', 'fig:T1j0.10'], ['0.1 per unit', ['xT1', '0.10']]],
    'The line sits in the 66 kilovolt zone, base 43.56 ohms. 13.068 over 43.56 is 0.3 per unit.':
      [['The line', 'fig:linej0.30'], ['base 43.56 ohms', 'Zbase66'], ['0.3 per unit', ['xline', '0.30']]],
    'Transformer 2: 0.06 times 100 over 50, 0.12 per unit.':
      [['Transformer 2', 'fig:T2j0.12'], ['0.12 per unit', ['xT2', '0.12']]],
    'Seen from the P C C, with the motor as a load, everything is in series: j 0.72 per unit. That is the Thevenin impedance of exercise 2.2 part 3.':
      [['P C C', 'fig:PCC'], ['j 0.72', ['Zsrc', '0.72']]],
    'If the motor is included in parallel, as the exercise note suggests, use admittances. 1 over j 0.72 is minus j 1.389.':
      [['use admittances', 'Ysrc'], ['minus j 1.389', '1.389'], ['suggests', '@done:1'], ['use admittances', '@write:2'], ['1 over j', '@done:2']],
    'The motor admittance: 1 over 3.306 at 11.54 degrees, which is 0.2964 minus j 0.0605.':
      [['motor admittance', 'YM'], ['0.2964 minus j 0.0605', ['0.2964', '0.0605']]],
    'Parallel branches: the admittances add.':
      [['admittances add', 'YTh']],
    'Invert: 0.676 at 78.44 degrees, or 0.135 plus j 0.662 per unit. Lower than j 0.72.':
      [['Invert', 'ZTh'], ['0.135 plus j 0.662', ['0.135', '0.662']]],
    'Check with product over sum: the same 0.676 at 78.44 degrees.':
      [['product over sum', ['Zsrc', 'ZM']]],
    'One more model from lecture 2: how loads react to voltage. The power P is equal to the reference power, times the voltage over the reference voltage, to the power N. The exponent N is 2 for a constant impedance, 1 for a constant current, and 0 for a constant power.':
      [['The power P is equal', 'P'], ['the reference power', 'P0'], ['the voltage over the reference voltage', ['V', 'V0']], ['how loads', '@write'], ['The power P is equal', '@write:2'], ['to the power', '@done:2'], ['N is 2', '@write:3'], ['constant power', '@done:3']],
    'A 10 megawatt constant-impedance load, with the exponent N equal to 2, at 0.95 per unit.':
      [['unit', '@done:1']],
    '10 megawatts replaces the reference power.':
      [['10 megawatts', '10'], ['the reference power', 'P0']],
    '0.95 replaces the voltage V.':
      [['0.95', '0.95'], ['replaces the voltage V', 'V']],
    '1 replaces the reference voltage.':
      [['1 replaces', '1'], ['the reference voltage', 'V0']],
    'And 2 replaces the exponent N.':
      [['2 replaces', '2'], ['the exponent N', 'N']],
    '0.95 squared is 0.9025, so 9.025 megawatts.':
      [['9.025 megawatts', '9.025']],
    'A constant-current load would take 9.5, a constant-power load still 10 megawatts.':
      [['take 9.5', '9.5']],
    'Right: the exponent N is 1, so 4 times 1.05, 4.2 megawatts.':
      [['the exponent N is 1', 'N']],
    'To sum up: every element in per unit on the right zone base, motors as a resistance plus j times a reactance, series adds, parallel adds as admittances.':
      [['right zone base', 'Zbase'], ['a resistance plus j times a reactance', ['RM', 'X']], ['as admittances', 'YTh'], ['To sum up', '@done:1'], ['every element', '@write:2'], ['motors as', '@done:2']],
  },
};
