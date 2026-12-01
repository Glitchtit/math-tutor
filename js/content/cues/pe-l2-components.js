// Pre-scripted lecture highlights for pe-l2-components (format: js/content/cues.js).
export default {
  'pe-l2-components/quantities': {
    'Every component in a power converter does one of three jobs: it controls, converts or conditions electrical energy. To judge how well it does that job, you measure three quantities and use a handful of laws.':
      [['Every component', '@write'], ['handful of laws', '@done']],
    'Here is the simplest circuit. A source with voltage V pushes a current i around the loop, through a resistor R, and the resistor gets a voltage v across it.':
      [['Here is the simplest', '@draw'], ['source with voltage V', 'fig:V'], ['a current i', 'fig:i'], ['a resistor R', 'fig:R'], ['a voltage v', 'fig:v']],
    'The current i is the rate at which charge flows: the current i is equal to the derivative of the charge q with respect to time t. It counts the coulombs that pass each second.':
      [['The current i is the rate', '@write'], ['the current i is equal', 'i'], ['the charge q', 'q'], ['time t', 't'], ['each second', '@done']],
    'Its unit is the ampere: one ampere is one coulomb per second.':
      [['Its unit', '@write'], ['one coulomb per second', '@done']],
    'The voltage v is a potential difference: the voltage v is equal to the potential v 1 at one point minus the potential v 2 at the other. It says how hard the charges are pushed, in volts.':
      [['The voltage v is a potential', '@write'], ['the potential v 1', 'v1'], ['the potential v 2', 'v2'], ['in volts', '@done']],
    'The power P is the rate of energy transfer: the power P is equal to the voltage V times the current I. One watt is one joule per second.':
      [['The power P is the rate', '@write'], ['the power P is equal', 'P'], ['the voltage V', 'V'], ['the current I', 'I'], ['joule per second', '@done']],
    'With numbers: 0.3 coulombs pass in 0.06 seconds, at a steady rate, on a 12 volt source. For a steady flow, the derivative is just the charge passed, delta q, divided by the time taken, delta t.':
      [['0.3 coulombs pass', '@write:2'], ['For a steady flow', '@write:3'], ['delta q', 'Δq'], ['delta t', 'Δt']],
    'Put the charge passed delta q and the time delta t into the formula.':
      [['delta q', 'Δq'], ['delta t', 'Δt']],
    '0.3 divided by 0.06 is 5: the current I is 5 amps. A coulomb per second is an ampere.':
      [['the current I is 5', 'I']],
    'Now the power P is equal to the voltage V times the current I. Put in the 12 volts and the 5 amps.':
      [['the power P is equal', 'P'], ['the voltage V', 'V'], ['the current I', 'I']],
    '12 times 5 is 60: the power P is 60 watts, 60 joules every second.':
      [['the power P is 60', 'P']],
    'Ohm\'s law solved for the resistance R: the resistance R is equal to the voltage V divided by the current I.':
      [['the resistance R is equal', 'R'], ['the voltage V divided', 'V'], ['the current I', 'I']],
    'Check: the current I times the time delta t, 5 times 0.06, gives back the 0.3 coulombs.':
      [['the current I times', 'I'], ['the time delta t', 'Δt']],
    'That last line used Ohm\'s law. Georg Simon Ohm, 1827: the current through a conductor is proportional to the voltage across it. The voltage V is equal to the current I times the resistance R.':
      [['Georg Simon Ohm', '@write'], ['The voltage V is equal', 'V'], ['the current I times', 'I'], ['the resistance R', 'R']],
    'To sum up: the current I is the rate of charge flow, the power P is the voltage V times the current I, and Ohm\'s law says the voltage V is equal to the current I times the resistance R.':
      [['To sum up', '@write'], ['the power P', 'P'], ['the voltage V times', 'V'], ['the resistance R', 'R']],
  },
  'pe-l2-components/laws-fields': {
    'The resistor only needs Ohm. Inductors, transformers and motors run on two laws about magnetic fields: Faraday says a changing field makes a voltage, and Ampère says a current makes a field. Exercise 1 asks you to explain both.':
      [['The resistor only needs Ohm', '@write'], ['Exercise 1 asks', '@done']],
    'Faraday, 1831: a coil of N turns sits in a magnetic flux phi. When that flux changes, an induced E M F, e, appears between the ends of the coil.':
      [['Faraday, 1831', '@draw'], ['a coil of N turns', 'fig:N turns'], ['a magnetic flux phi', 'fig:Φ'], ['induced E M F', 'fig:e']],
    'Faraday\'s second law gives its size: the induced E M F e is equal to minus the number of turns N, times the derivative of the flux phi with respect to time t.':
      [['Faraday\'s second law', '@write'], ['E M F e is equal', 'e'], ['the number of turns N', 'N'], ['the flux phi', 'Φ'], ['with respect to time', '@done']],
    'Lenz, 1834, gives the direction: the induced E M F opposes the change in flux that causes it. That is the minus sign in front of the number of turns N.':
      [['Lenz, 1834', '@write'], ['That is the minus sign', '@done'], ['the number of turns N', 'N']],
    'With numbers: a coil of 200 turns, and the flux rises steadily from 1 to 4 milliwebers in 10 milliseconds. For a steady change, the derivative is the change in flux delta phi divided by the time delta t.':
      [['a coil of 200 turns', '@write:2'], ['the change in flux delta phi', 'ΔΦ'], ['the time delta t', 'Δt']],
    'The change in flux delta phi is the end minus the start: 4 minus 1 is 3 milliwebers, or 0.003 webers.':
      [['delta phi', 'ΔΦ']],
    'Put the number of turns N, the change in flux delta phi and the time delta t into Faraday\'s law.':
      [['the number of turns N', 'N'], ['delta phi', 'ΔΦ'], ['the time delta t', 'Δt']],
    '200 times 0.3 is 60, so the E M F e is minus 60 volts. The minus sign says it pushes against the rising flux.':
      [['the E M F e', 'e']],
    'Check: the E M F e divided by minus N, minus 60 over minus 200, gives back the 0.3 webers per second.':
      [['the E M F e', 'e'], ['minus N', 'N']],
    'Now the other half. Ampère: a current makes a magnetic field. Around a wire carrying the current I, the field strength H runs in circles. Point your right thumb along the current, and your fingers curl the way the field goes.':
      [['Now the other half', '@draw'], ['the current I', 'fig:I'], ['the field strength H', 'fig:H']],
    'Walk once around the wire and add up the field strength H along the path: Ampère\'s law says the total is the current I that passes through the loop.':
      [['Walk once', '@write'], ['the field strength H', 'H'], ['the current I', 'I']],
    'The exercise writes the full form, the Ampère Maxwell equation: the curl of the field strength H is equal to the current density J, plus the rate of change of the displacement field D. A changing electric field, like the one inside a charging capacitor, makes a magnetic field too.':
      [['the Ampère Maxwell equation', '@write'], ['the field strength H', 'H'], ['the current density J', 'J'], ['the displacement field D', 'D'], ['makes a magnetic field too', '@done']],
    'Why 1 over r? On a circle of radius r around the wire, the field strength H is the same all the way round, so the integral is the field strength H times the circumference, 2 pi r.':
      [['the field strength H is the same', 'H']],
    'Divide both sides by 2 pi r: the field strength H is equal to the current I divided by 2 pi r.':
      [['the field strength H is equal', 'H'], ['the current I', 'I']],
    'With numbers: a current I of 10 amps, at a distance r of 5 centimetres, which is 0.05 metres. Put them in.':
      [['With numbers', '@write:2'], ['a current I of 10', 'I'], ['a distance r', 'r']],
    '10 divided by 0.3142: the field strength H is 31.83 amps per metre.':
      [['the field strength H', 'H']],
    'Check: the field strength H times the circumference, 31.83 times 0.3142, gives back the 10 amps.':
      [['the field strength H', 'H']],
    'The last law is for whole circuits. Kirchhoff, 1845: at a junction the currents add up to zero, and around a closed loop the voltages add up to zero. They get a module of their own.':
      [['Kirchhoff, 1845', '@write'], ['the currents add up', 'i'], ['the voltages add up', 'v']],
    'To sum up: Faraday\'s law, the E M F e is equal to minus N times the rate of change of the flux phi. Ampère\'s law, the field strength H added up around a loop is equal to the current I inside it.':
      [['To sum up', '@write'], ['the E M F e', 'e'], ['minus N', 'N'], ['the flux phi', 'Φ'], ['the field strength H', 'H'], ['the current I', 'I']],
  },
  'pe-l2-components/resistors': {
    'Lecture 2 sorts the parts of a converter into groups. The transistor is the active one: it switches when it is told to. The diode, resistor, inductor, capacitor and transformer are passive. The transistor and the diode are the semiconductor devices.':
      [['Lecture 2 sorts', '@draw'], ['The transistor is', 'fig:transistor'], ['the active one', 'fig:active'], ['The diode', 'fig:diode'], ['resistor', 'fig:resistor'], ['inductor', 'fig:inductor'], ['capacitor', 'fig:capacitor'], ['transformer', 'fig:transformer'], ['are passive', 'fig:passive'], ['the semiconductor devices', 'fig:semiconductors']],
    'First the resistor. It opposes the current, its unit is the ohm, it obeys Ohm\'s law, and it turns electrical power into heat. How much heat decides how big it must be.':
      [['First the resistor', '@write'], ['obeys Ohm\'s law', 'V'], ['into heat', 'P'], ['How much heat', '@done']],
    'Where does that power formula come from? Start with two relations: the power P is equal to the voltage V times the current I, and Ohm\'s law, the voltage V is equal to the current I times the resistance R.':
      [['two relations', '@write:2'], ['the power P is equal', 'P'], ['the voltage V times', 'V#1'], ['the current I times', 'I R']],
    'Substitute: the voltage V and the product I R are equal, so I R can stand where V stood.':
      [['the voltage V and', 'V#2'], ['the product I R', 'I R']],
    'The current I times the current I is written I squared. So the power P is equal to the current I squared times the resistance R.':
      [['the power P is equal', 'P']],
    'Or swap out the current instead. Ohm\'s law solved for the current: the current I is equal to the voltage V divided by the resistance R.':
      [['the current I is equal', 'I'], ['the voltage V divided', 'V'], ['the resistance R', 'R']],
    'The voltage V times the voltage V on top is V squared. So the power P is also equal to the voltage V squared divided by the resistance R, and all of it becomes heat.':
      [['the power P is also', 'P'], ['the resistance R', 'R']],
    'With numbers: a current I of 2 amps through a resistance R of 5 ohms. Put the values into the current squared times the resistance.':
      [['With numbers', '@write:2'], ['a current I of 2', 'I'], ['a resistance R of 5', 'R']],
    '2 squared is 4, and 4 times 5 is 20. Amps squared times ohms gives watts: the power P is 20 watts.':
      [['the power P is 20', 'P']],
    'Check with the other form. The voltage V is the current I times the resistance R, 2 times 5, which is 10 volts. 10 squared over 5 is 100 over 5: 20 watts again.':
      [['The voltage V is', 'V'], ['the current I times', 'I'], ['the resistance R', 'R']],
    'Next: two resistors in a row, in series. There is only one path, so the same current I flows through resistor R 1 and resistor R 2, and their voltages add.':
      [['Next', '@draw'], ['the same current I', 'fig:I'], ['resistor R 1', 'fig:R1'], ['resistor R 2', 'fig:R2']],
    'Kirchhoff\'s voltage law adds the two drops: the voltage V is equal to the current I times resistor R 1, plus the current I times resistor R 2.':
      [['Kirchhoff\'s voltage law', '@write:2'], ['the voltage V is equal', 'V'], ['resistor R 1', 'R1'], ['resistor R 2', 'R2']],
    'Factor out the common current I; both terms contain it.':
      [['the common current I', 'I']],
    'Compare with Ohm\'s law, the voltage V is equal to the current I times the resistance R. The bracket plays the role of the resistance, so the series resistance R s is equal to resistor R 1 plus resistor R 2.':
      [['the series resistance R s', 'Rs'], ['resistor R 1', 'R1'], ['resistor R 2', 'R2']],
    'With numbers: resistor R 1 of 4 ohms and resistor R 2 of 6 ohms in series on a 20 volt supply. Put the values into the formula.':
      [['With numbers', '@write:2'], ['resistor R 1 of 4', 'R1'], ['resistor R 2 of 6', 'R2']],
    '4 plus 6 is 10: the series resistance R s is 10 ohms.':
      [['the series resistance R s', 'Rs']],
    'Check with Kirchhoff. The current I is 20 volts over 10 ohms, 2 amps. The drops are 2 times 4, 8 volts, and 2 times 6, 12 volts. 8 plus 12 is the full 20 volts.':
      [['The current I is', 'I']],
    'Now side by side, in parallel. Resistor R 1 and resistor R 2 connect between the same two nodes, so they share the same voltage V, and their currents add.':
      [['Now side by side', '@draw'], ['Resistor R 1', 'fig:R1'], ['resistor R 2', 'fig:R2'], ['their currents add', 'fig:I']],
    'Kirchhoff\'s current law adds the two branch currents, and each branch obeys Ohm: the current I is equal to the voltage V over resistor R 1, plus the voltage V over resistor R 2.':
      [['Kirchhoff\'s current law', '@write:2'], ['the current I is equal', 'I'], ['resistor R 1', 'R1'], ['resistor R 2', 'R2']],
    'Factor out the common voltage V. The voltage V over resistor R 1 is the voltage V times 1 over R 1, so both terms contain it.':
      [['the common voltage V', 'V']],
    'The parallel resistance R p is the voltage V across the pair divided by the current I into it. Substitute the current we just found.':
      [['The parallel resistance R p', 'Rp'], ['the voltage V', 'V'], ['the current I', 'I']],
    'The voltage V is a factor on top and underneath. V over V is 1, so it cancels and leaves a 1 on top.':
      [['The voltage V', 'V']],
    '1 divided by a fraction is that fraction flipped over. So the parallel resistance R p is equal to resistor R 1 times resistor R 2, divided by R 1 plus R 2: product over sum.':
      [['the parallel resistance R p', 'Rp']],
    'With numbers: resistor R 1 of 2 ohms and resistor R 2 of 3 ohms in parallel. Each value goes into two places, the product on top and the sum underneath.':
      [['With numbers', '@write:2'], ['resistor R 1 of 2', 'R1'], ['resistor R 2 of 3', 'R2']],
    '2 times 3 is 6, and 2 plus 3 is 5. 6 over 5: the parallel resistance R p is 1.2 ohms, smaller than the smaller resistor, as it must be.':
      [['the parallel resistance R p', 'Rp']],
    'To sum up: the power P is the current I squared times the resistance R, or the voltage V squared over R. In series the series resistance R s is R 1 plus R 2. In parallel the parallel resistance R p is product over sum.':
      [['To sum up', '@write'], ['the power P', 'P'], ['the series resistance R s', 'Rs'], ['the parallel resistance R p', 'Rp']],
  },
  'pe-l2-components/divider': {
    'A classic question from the slides: you have a 24 volt source, and you need 5 volts. Can two resistors do the job?':
      [['A classic question', '@write'], ['need 5 volts', '@done']],
    'Here are two resistors in series across the input voltage V in: a voltage divider. The output voltage V out is taken across the lower resistor, R 2.':
      [['Here are two resistors', '@draw'], ['the input voltage V in', 'fig:Vin'], ['The output voltage V out', 'fig:Vout'], ['R 2', 'fig:R2']],
    'First the current. With no load connected, resistor R 1 and resistor R 2 are in series, so the current I is equal to the input voltage V in divided by R 1 plus R 2.':
      [['First the current', '@write:2'], ['resistor R 1', 'R1'], ['resistor R 2', 'R2'], ['the current I is equal', 'I'], ['the input voltage V in', 'Vin']],
    'The output voltage V out is the voltage across resistor R 2, which by Ohm\'s law is the current I times R 2. Substitute the current into it.':
      [['The output voltage V out', 'Vout'], ['resistor R 2', 'R2'], ['the current I times', 'I']],
    'Read it like this: resistor R 2 takes the share R 2 over the total resistance, R 1 plus R 2, of the input voltage. The bigger resistor takes the bigger share.':
      [['resistor R 2 takes', 'R2']],
    'Now the slide example: an input voltage V in of 24 volts, resistor R 1 of 4.7 ohms and resistor R 2 of 1.2 ohms. Put the values in.':
      [['Now the slide example', '@write:2'], ['an input voltage V in', 'Vin'], ['resistor R 1 of', 'R1'], ['resistor R 2 of', 'R2']],
    'Divide: 1.2 over 5.9 is about 0.2034. That is the share resistor R 2 takes.':
      [['resistor R 2', 'R2']],
    'Multiply by 24: the output voltage V out is 4.88 volts, which the slide rounds to 4.9. Close to 5 volts. But at what cost?':
      [['the output voltage V out', 'Vout']],
    'The current I with nothing connected: 24 over 5.9, about 4.07 amps.':
      [['The current I', 'I']],
    'The power P drawn: 24 volts times 4.07 amps, about 97.6 watts. Almost 100 watts of heat, just to sit there.':
      [['The power P', 'P']],
    'One last check the other way: the current I times resistor R 2, 4.07 times 1.2, gives the same 4.88 volts.':
      [['the current I times', 'I'], ['resistor R 2', 'R2']],
    'Worse: connect a load resistor R L to the output. It sits in parallel with resistor R 2.':
      [['Worse', '@draw'], ['a load resistor R L', 'fig:RL'], ['resistor R 2', 'fig:R2']],
    'Take a load R L of 1.2 ohms. Resistor R 2 and the load R L in parallel: product over sum.':
      [['Take a load', '@write:2'], ['a load R L', 'RL'], ['Resistor R 2', 'R2']],
    '1.2 times 1.2 is 1.44, and 1.2 plus 1.2 is 2.4: the parallel pair R p is 0.6 ohms.':
      [['the parallel pair R p', 'Rp']],
    'The pair R p now takes the place of resistor R 2 in the divider.':
      [['The pair R p', 'Rp'], ['resistor R 2', 'R2']],
    '0.6 over 5.3, times 24: the output voltage V out has sagged to 2.72 volts. That is why power electronics uses switching converters instead.':
      [['the output voltage V out', 'Vout']],
    'Check: the current I is 24 over 5.3, 4.53 amps, and that current times the pair R p, 0.6 ohms, is again 2.72 volts.':
      [['the current I is', 'I'], ['the pair R p', 'Rp']],
    'To sum up: the output voltage V out is equal to resistor R 2 over R 1 plus R 2, times the input voltage V in. Simple, but lossy, and it sags under load.':
      [['To sum up', '@write'], ['the output voltage V out', 'Vout'], ['resistor R 2', 'R2'], ['the input voltage V in', 'Vin']],
  },
  'pe-l2-components/capacitor': {
    'A resistor only burns energy. A capacitor stores it, in an electric field, and gives it back. Its storage capacity is the capacitance C: the charge q is equal to the capacitance C times the voltage v. The unit is the farad.':
      [['A resistor only burns', '@write'], ['the capacitance C', 'C'], ['the charge q', 'q'], ['the voltage v', 'v'], ['The unit is the farad', '@done']],
    'How does that field form? This is Exercise 1, question 2 a. Two metal plates face each other with an insulator, the dielectric, between them. The dielectric is full of dipoles: tiny pairs of minus and plus charge, pointing every which way.':
      [['How does that field form', '@draw'], ['Two metal plates', 'fig:plate#1'], ['the dielectric', 'fig:dielectric']],
    'Connect a source V. It pulls electrons off the left plate and pushes them onto the right one. The left plate is left with a charge plus Q, the right plate gets minus Q, and an electric field E points from plus to minus across the gap d.':
      [['Connect', '@draw'], ['a source V', 'fig:V'], ['a charge plus Q', 'fig:+Q'], ['minus Q', 'fig:−Q'], ['an electric field E', 'fig:E'], ['the gap d', 'fig:d']],
    'The dipoles turn and line up with the field: minus ends toward the plus plate, plus ends toward the minus plate. That alignment is the stored energy. The field strength E is the voltage V across the gap divided by the gap d.':
      [['That alignment', '@write'], ['The field strength E', 'E'], ['the voltage V', 'V'], ['the gap d', 'd']],
    'When the capacitor discharges, the field pushes the stored charge back out as a current. Charging or discharging, the current i is the rate of change of the charge q.':
      [['When the capacitor discharges', '@write'], ['the current i', 'i'], ['the charge q', 'q']],
    'Turn that into the capacitor law. Start with the definition: the charge q is equal to the capacitance C times the voltage v.':
      [['Start with the definition', '@write:2'], ['the charge q', 'q'], ['the capacitance C', 'C'], ['the voltage v', 'v']],
    'The derivative of the charge q with respect to time is the current i, by definition. Substitute it.':
      [['the current i', 'i']],
    'The capacitance C is a constant, so it comes out of the derivative: the current i is equal to the capacitance C times the derivative of the voltage v with respect to time t.':
      [['The capacitance C', 'C'], ['the current i', 'i'], ['the voltage v', 'v']],
    'With numbers: a capacitance C of 10 microfarads whose voltage rises 5 volts every millisecond. Micro is ten to the minus 6, and 5 volts per millisecond is 5000 volts per second. Put them in.':
      [['With numbers', '@write:2'], ['a capacitance C', 'C']],
    'Multiply: 10 times ten to the minus 6 times 5000 is 0.05 amps: the current i is 50 milliamps.':
      [['the current i is 50', 'i']],
    'Check: divide by the capacitance C to get the slope back. 0.05 over 10 microfarads is 5000 volts per second.':
      [['the capacitance C', 'C']],
    'How much energy is stored? The energy W is the power added up over time, and the power p is the voltage v times the current i.':
      [['How much energy', '@write:2'], ['The energy W', 'W'], ['the power p', 'p'], ['the voltage v times', 'v'], ['the current i', 'i']],
    'Substitute the capacitor law: the current i is equal to the capacitance C times the derivative of the voltage v.':
      [['the current i is equal', 'i'], ['the capacitance C', 'C']],
    'The capacitance C is a constant: pull it out of the integral.':
      [['The capacitance C', 'C']],
    'The derivative of v with respect to t, times d t, is just d v. As the time runs from zero to T, the voltage runs from zero, empty, up to the final voltage V. So the limits become voltages.':
      [['the final voltage V', 'V']],
    'Zero squared over 2 is zero, which leaves the capacitance C times V squared over 2.':
      [['the capacitance C', 'C']],
    'Written the usual way: the stored energy W is equal to one half, times the capacitance C, times the voltage V squared.':
      [['the stored energy W', 'W'], ['the capacitance C', 'C'], ['the voltage V', 'V']],
    'With numbers: a capacitance C of 100 microfarads charged to a voltage V of 10 volts.':
      [['With numbers', '@write:2'], ['a capacitance C', 'C'], ['a voltage V', 'V']],
    'Half of ten to the minus 4, times 100, is 5 times ten to the minus 3: the stored energy W is 5 millijoules.':
      [['the stored energy W', 'W']],
    'Check: the square root of 2 times the energy W over the capacitance C is the square root of 100, the 10 volts we started with.':
      [['the energy W', 'W'], ['the capacitance C', 'C']],
    'To sum up: the charge q is the capacitance C times the voltage v, the current i is the capacitance C times the rate of change of the voltage, and the stored energy W is one half C V squared. The field forms because the source moves charge from one plate to the other.':
      [['To sum up', '@write'], ['the charge q', 'q'], ['the capacitance C', 'C'], ['the stored energy W', 'W']],
  },
  'pe-l2-components/inductor': {
    'The inductor is the capacitor\'s mirror image. It stores energy in a magnetic field. Its storage capacity is the inductance L: the magnetic flux phi B is equal to the inductance L times the current i. The unit is the henry.':
      [['The inductor is', '@write'], ['the inductance L', 'L'], ['the magnetic flux phi B', 'φB'], ['the current i', 'i'], ['The unit is the henry', '@done']],
    'How does the field form? This is Exercise 1, question 2 b. Ampère\'s law says every current makes a magnetic field that circles the wire. Wind the wire into loops, and inside the coil the circles of every turn point the same way: their fields add up.':
      [['How does the field form', '@draw'], ['point the same way', 'fig:φB']],
    'The field lines run through the coil, leave at the north end N and return around the outside to the south end S. The flux phi B is the field passing through the turns, and it is proportional to the current I.':
      [['the north end N', 'fig:N'], ['the south end S', 'fig:S'], ['The flux phi B', '@write'], ['proportional to the current I', 'fig:I#1']],
    'Now let the current change. The flux changes with it, and by Faraday\'s law an E M F appears across the coil, which by Lenz opposes the change. With the voltage v drawn as a drop along the current, the voltage v is equal to the rate of change of the flux phi B.':
      [['Now let the current change', '@write'], ['the voltage v is equal', 'v'], ['the flux phi B', 'φB']],
    'Start from the definition: the flux phi B is equal to the inductance L times the current i.':
      [['Start from the definition', '@write:2'], ['the flux phi B', 'φB'], ['the inductance L', 'L'], ['the current i', 'i']],
    'Faraday says the voltage v is the derivative of the flux phi B with respect to time. Substitute L times i for the flux.':
      [['the voltage v', 'v'], ['the flux phi B', 'φB']],
    'The inductance L is a constant, so it comes out: the voltage v is equal to the inductance L times the derivative of the current i with respect to time t.':
      [['The inductance L', 'L'], ['the voltage v is equal', 'v'], ['the current i', 'i']],
    'With numbers: an inductance L of 2 millihenries, with the current rising 1 amp per millisecond. Milli is ten to the minus 3, and 1 amp per millisecond is 1000 amps per second.':
      [['With numbers', '@write:2'], ['an inductance L', 'L']],
    'Ten to the minus 3 times 1000 is 1, so the voltage v is 2 volts.':
      [['the voltage v is 2', 'v']],
    'Check: divide by the inductance L. 2 over 2 millihenries is 1000 amps per second, the slope we started with.':
      [['the inductance L', 'L']],
    'The stored energy W is the power added up over time, and the power p is the current i times the voltage v.':
      [['The stored energy W', 'W'], ['the power p', 'p'], ['the current i times', 'i'], ['the voltage v', 'v']],
    'Substitute the inductor law: the voltage v is equal to the inductance L times the derivative of the current i.':
      [['the voltage v is equal', 'v'], ['the inductance L', 'L']],
    'The inductance L is a constant: pull it out of the integral.':
      [['The inductance L', 'L']],
    'The derivative of i with respect to t, times d t, is d i. As the time runs from zero to T, the current runs from zero up to its final value I, so the limits become currents.':
      [['its final value I', 'I']],
    'Zero squared over 2 is zero, which leaves the inductance L times I squared over 2.':
      [['the inductance L', 'L']],
    'So the stored energy W is equal to one half, times the inductance L, times the current I squared: the mirror of one half C V squared.':
      [['the stored energy W', 'W'], ['the inductance L', 'L'], ['the current I', 'I']],
    'With numbers: an inductance L of 2 millihenries carrying a current I of 3 amps.':
      [['With numbers', '@write:2'], ['an inductance L', 'L'], ['a current I', 'I']],
    'So the stored energy W is 9 times ten to the minus 3 joules: 9 millijoules.':
      [['the stored energy W', 'W']],
    'Check: the square root of 2 times the energy W over the inductance L is the square root of 9, the 3 amps we started with.':
      [['the energy W', 'W'], ['the inductance L', 'L']],
    'To sum up: the flux phi B is the inductance L times the current i, the voltage v is the inductance L times the rate of change of the current, and the stored energy W is one half L I squared. The field forms because every turn adds its own field inside the coil.':
      [['To sum up', '@write'], ['the flux phi B', 'φB'], ['the inductance L', 'L'], ['the stored energy W', 'W']],
  },
  'pe-l2-components/diode-transistor': {
    'Converters work by switching: turning current paths on and off, very fast. The two switches you meet everywhere are the diode, which switches by itself, and the transistor, which switches on command.':
      [['Converters work by switching', '@write'], ['on command', '@done']],
    'Here is the diode. It has two terminals, the anode A and the cathode K, and current flows only from anode to cathode. Forward bias, the anode voltage V A above the cathode voltage V K: it conducts. Reverse bias: it blocks.':
      [['Here is the diode', '@draw'], ['the anode A', 'fig:A#1'], ['the cathode K', 'fig:K#1']],
    'The slide example: the half-wave rectifier. An AC source v s, a diode D in series, and a load resistor R with the output voltage v across it.':
      [['the half-wave rectifier', '@draw'], ['An AC source v s', 'fig:vs'], ['a diode D', 'fig:D'], ['a load resistor R', 'fig:R'], ['the output voltage v', 'fig:v']],
    'With numbers: an input peak V m of 10 volts, a diode drop V F of 0.7 volts, and a load R of 10 ohms. At the peak, K V L says the source peak V m is equal to the diode drop V F plus the output v o.':
      [['With numbers', '@write:2'], ['an input peak V m', 'Vm'], ['a diode drop V F', 'VF'], ['the output v o', 'vo']],
    'Subtract the diode drop V F from both sides.':
      [['the diode drop V F', 'VF']],
    'Read it from right to left: the output v o is equal to the source peak V m minus the diode drop V F.':
      [['the output v o', 'vo'], ['the source peak V m', 'Vm'], ['the diode drop V F', 'VF']],
    '10 minus 0.7: the output peak v o is 9.3 volts.':
      [['the output peak v o', 'vo']],
    'Ohm\'s law on the load: the current I is equal to the output v o divided by the resistance R.':
      [['the current I is equal', 'I'], ['the output v o', 'vo'], ['the resistance R', 'R']],
    '9.3 divided by 10: the current I is 0.93 amps, through the load and the diode alike.':
      [['the current I is 0.93', 'I']],
    'The diode loss P D is equal to the diode drop V F times the current I.':
      [['The diode loss P D', 'PD'], ['the diode drop V F', 'VF'], ['the current I', 'I']],
    'Now the transistor, here a MOSFET, with three terminals: gate G, drain D and source S. Converter diagrams often draw it as a plain switch.':
      [['Now the transistor', '@draw'], ['gate G', 'fig:G#1'], ['drain D', 'fig:D#1'], ['source S', 'fig:S#1']],
    'The switching signal is applied between gate and source. When the gate-source voltage V G S is above the threshold voltage V t h, it turns on and conducts from drain to source. At zero gate-source voltage it is off. That command does not depend on the circuit: an active switch.':
      [['The switching signal', '@write'], ['voltage V G S', 'VGS'], ['the threshold voltage V t h', 'Vth'], ['an active switch', '@done']],
    'Right: the gate-source voltage V G S above the threshold V t h turns it on.':
      [['voltage V G S', 'VGS'], ['the threshold V t h', 'Vth']],
    'The slide example: a half-wave inverter. Two sources V d c in series, two switches S 1 and S 2 in series, and the load between the two midpoints.':
      [['a half-wave inverter', '@draw'], ['Two sources V d c', 'fig:Vdc#1'], ['two switches S 1', 'fig:S1'], ['and S 2', 'fig:S2'], ['the load between', 'fig:load']],
    'One rule you must never break: never turn both switches on at once. That shorts the supply.':
      [['never turn both', '@write']],
    'Which switch for which job? Thyristors and GTOs handle the highest power at low frequency, in HVDC links and traction. IGBTs cover the middle, drives, UPS units and welders. MOSFETs switch fastest, at lower power, in switch-mode supplies at 100 kilohertz and up.':
      [['Which switch for which job', '@draw'], ['Thyristors', 'fig:thyristor'], ['GTOs', 'fig:GTO'], ['IGBTs', 'fig:IGBT'], ['MOSFETs', 'fig:MOSFET']],
    'To sum up: a diode switches by itself, on when the anode voltage V A is above the cathode voltage V K. A transistor switches on command, on when the gate-source voltage V G S is above the threshold V t h.':
      [['To sum up', '@write'], ['the anode voltage V A', 'VA'], ['the cathode voltage V K', 'VK'], ['voltage V G S', 'VGS'], ['the threshold V t h', 'Vth']],
  },
};
