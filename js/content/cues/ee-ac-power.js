// Pre-scripted lecture highlights for ee-ac-power (format: js/content/cues.js).
export default {
  'ee-ac-power/instantaneous-power': {
    'Every bill you pay for electricity is a bill for power. In AC circuits the power is not a single number at all: it pulses with time. This lesson splits it into the part that does work, and the part that only sloshes back and forth.':
      [['This lesson splits', '@write:2'], ['sloshes back', '@done:2']],
    'Here are the voltage, the current, and their product, the instantaneous power p, shown in green. The values are scaled so that the rms voltage and rms current are both 1.':
      [['the voltage', 'v'], ['the current', 'i'], ['instantaneous power p', 'p']],
    'Set the angle phi to 0, a pure resistor. Voltage and current rise and fall together, so their product is never negative. Power only flows into the load.':
      [['angle phi', 'φ'], ['their product', 'p']],
    'Now 90 degrees, a pure inductor. The green curve swings equally above and below zero. Its average, the dashed line, is zero: the energy goes in and comes straight back.':
      [['green curve', 'p'], ['Its average', 'P']],
    'And 30 degrees, a real motor-like load. The power is mostly positive, dips a little below zero, and its average sits at about 0.87.':
      [['The power is', 'p'], ['its average', 'P']],
    'Notice also that the power curve wiggles at twice the supply frequency. Let us find out why, and what the average is.':
      [['power curve', 'p'], ['wiggles at twice', '@write'], ['Let us find', '@done']],
    'Here is the result we are going to prove. A constant part, the voltage V times the current I times cos phi, plus a cosine at twice the frequency, whose amplitude is the voltage times the current.':
      [['the voltage V times the current I times cos phi', ['V I#1', 'φ#1']], ['twice the frequency', '2 ω'], ['amplitude is the voltage times the current', 'V I#2'], ['prove', '@write:2'], ['whose amplitude', '@done:2']],
    'One tool first: the product of two cosines is half the cosine of the difference, plus half the cosine of the sum.':
      [['two cosines', ['A#1', 'B#1']], ['the difference', ['A#2', 'B#2']], ['the sum', ['A#3', 'B#3']], ['first', '@done:1'], ['the product', '@write:2'], ['the sum', '@done:2']],
    'Start from the instantaneous power: it is equal to the voltage v times the current i. Insert both sinusoids. The voltage is our reference, and the current lags it by phi.':
      [['instantaneous power', 'p'], ['voltage v', 'v'], ['current i', 'i'], ['lags it by phi', 'φ'], ['Start', '@done:1'], ['instantaneous power', '@write:2'], ['lags it by phi', '@done:2']],
    'The peak voltage V m, times cos omega t, slides in where the voltage was.':
      [['peak voltage V m', 'Vm'], ['where the voltage', 'v']],
    'And the peak current I m, times cos of omega t minus phi, slides in where the current was.':
      [['peak current I m', 'Im'], ['minus phi', 'φ'], ['where the current', 'i']],
    'The peak current moves left, next to the peak voltage, so the two cosines are left side by side.':
      [['peak current', 'Im'], ['peak voltage', 'Vm']],
    'Now use the identity, with A equal to omega t and B equal to omega t minus phi. The difference A minus B is phi, and the sum is 2 omega t minus phi.':
      [['the sum is 2 omega t', '2 ω']],
    'And so does the second: together they become cos phi plus cos of 2 omega t minus phi, all times one half.':
      [['cos of 2 omega t', '2 ω']],
    'We work with rms values, so replace each peak value by root 2 times the rms value.':
      [['each peak value', ['Vm', 'Im']]],
    'The peak voltage becomes root 2 times the rms voltage.':
      [['peak voltage', 'Vm'], ['rms voltage', 'V']],
    'The peak current becomes root 2 times the rms current.':
      [['peak current', 'Im'], ['rms current', 'I']],
    'The voltage times the current goes onto each term: one with cos phi, and one with cos of 2 omega t minus phi.':
      [['voltage times the current goes', 'V I']],
    'Finally the average over one period. The double-frequency cosine has equal positive and negative halves, so its average is zero. What is left is the active power P. It is equal to the voltage times the current times cos phi.':
      [['one period', 'T'], ['double-frequency cosine', '2 ω'], ['active power P', 'P']],
    'Now with numbers: 230 volts, 10 amps, and a 30 degree lag.':
      [['Now', '@done:1'], ['230 volts', '@write:2'], ['30 degree lag', '@done:2']],
    '230 volts drops into both places where the voltage was.':
      [['230 volts', '230'], ['where the voltage', 'V']],
    '10 amps goes into both places where the current was.':
      [['10 amps', '10'], ['where the current', 'I']],
    'And 30 degrees takes the place of phi, twice.':
      [['place of phi', 'φ']],
    '230 times 10 is 2300. That is the amplitude of the oscillation.':
      [['230 times 10', ['230', '10']], ['is 2300', '2300']],
    '2300 times cos 30, which is 0.866, gives 1991.9 watts. That is the active power, about 2 kilowatts.':
      [['2300 times cos 30', '2300#1'], ['1991.9 watts', '1991.9']],
    'The largest value comes when the cosine is plus 1: about 4292 watts.':
      [['largest value', 'pmax'], ['4292 watts', '4291.9']],
    'The smallest when the cosine is minus 1: minus 308 watts. For a moment in every cycle, the load pushes energy back to the source.':
      [['The smallest', 'pmin'], ['minus 308 watts', '308.1']],
    'Check: the average of the largest and the smallest value is 1991.9 watts, exactly the active power. Good.':
      [['the largest', 'pmax'], ['the smallest', 'pmin'], ['1991.9 watts', '1991.9']],
    'So we have names for the pieces. The active power P, in watts. The reactive power Q, in var: the voltage times the current times sin phi. And the power factor, cos phi. Positive reactive power means inductive and lagging, negative reactive power means capacitive and leading.':
      [['active power P', 'P'], ['reactive power Q', 'Q'], ['the power factor', 'pf'], ['pieces', '@write:2'], ['cos phi', '@done:2'], ['Positive reactive power', '@write:3'], ['capacitive and leading', '@done:3']],
    'Here is the impedance as a triangle: the resistance R along the bottom, the reactance X up the side, and the magnitude of the impedance Z as the long side. The angle phi sits between the resistance and the impedance, so cos phi is the resistance divided by the magnitude of the impedance.':
      [['resistance R along the bottom', 'fig:R'], ['reactance X up the side', 'fig:X'], ['impedance Z as', 'fig:|Z|'], ['angle phi', 'fig:φ'], ['so cos phi', 'φ'], ['Here is', '@draw']],
    'Start from the active power: the voltage times the current times cos phi. Use Ohm\'s law: the voltage is equal to the magnitude of the impedance times the current.':
      [['the active power', 'P'], ['magnitude of the impedance times the current', 'Z'], ['Start', '@done:1'], ['the active power', '@write:2'], ['impedance times the current', '@done:2']],
    'The magnitude of the impedance times the current slides in where the voltage was.':
      [['magnitude of the impedance', 'Z'], ['where the voltage', 'V']],
    'The current times the current is the current squared.':
      [['current times the current', 'I']],
    'Now replace cos phi by the resistance divided by the magnitude of the impedance.':
      [['cos phi', 'φ'], ['resistance divided by', 'R']],
    'The resistance over the magnitude of the impedance slides in where cos phi was.':
      [['resistance over', 'R'], ['cos phi', 'φ']],
    'The magnitude of the impedance on top and underneath cancel.':
      [['magnitude of the impedance', 'Z']],
    'So the active power is equal to the resistance times the current squared. In the same way, the reactive power is equal to the reactance times the current squared. Only the resistance uses active power.':
      [['active power is equal', 'P'], ['reactive power is equal', 'Q'], ['the resistance', 'R']],
    'With numbers: the impedance is 8 plus j 6 ohms, carrying 10 amps.':
      [['numbers', '@done:1'], ['8 plus j 6', '@write:2'], ['10 amps', '@done:2']],
    'The resistance becomes 8 ohms.':
      [['resistance', 'R'], ['8 ohms', '8']],
    'The current becomes 10 amps.':
      [['current', 'I'], ['10 amps', '10']],
    '8 times 100 is 800 watts.':
      [['800 watts', '800']],
    'For the reactive power, put in the reactance, 6 ohms.':
      [['the reactance', 'X']],
    'The reactance becomes 6 ohms.':
      [['reactance', 'X'], ['6 ohms', '6']],
    'And the current becomes 10 amps again.':
      [['current becomes', 'I'], ['10 amps', '10']],
    '6 times 100 is 600 var, positive, so the load is inductive.':
      [['600 var', '600']],
    'Check the other way: the magnitude of the impedance is 10 ohms, so the voltage is 100 volts, and 100 times 10 times 0.8 is 800 watts. Both routes agree.':
      [['magnitude of the impedance', 'Z'], ['voltage is 100', 'V'], ['800 watts', '800']],
    'Your turn. A load on 120 volts drawing 5 amps, lagging by 60 degrees. One step at a time.':
      [['120 volts', '120'], ['5 amps', '5']],
    'Well done. The active power is 300 watts, the reactive power is about 520 var, and the resistance is 12 ohms. The lag makes it inductive.':
      [['active power is 300 watts', ['P', '300']], ['reactive power is about 520 var', ['Q', '520']], ['resistance is 12 ohms', ['R', '12']], ['resistance is 12 ohms', '@done']],
    'Right: the active power is the resistance times the current squared, 100 watts. The reactive power is the reactance times the current squared, minus 75 var, because the reactance is negative.':
      [['active power is', 'P'], ['reactive power is', 'Q']],
    'To sum up: power pulses at twice the frequency around its average, the active power. The active power is the voltage times the current times cos phi, or the resistance times the current squared. The reactive power is the voltage times the current times sin phi, or the reactance times the current squared.':
      [['The active power is the voltage', 'P'], ['resistance times the current squared', 'R'], ['reactive power is the voltage', 'Q'], ['reactance times the current squared', 'X'], ['active power is the voltage', '@write:2'], ['reactance times the current squared', '@done:2']],
  },
  'ee-ac-power/complex-power': {
    'In the last lesson, the active and the reactive power came from two separate formulas. Engineers prefer one calculation that gives both at once. That is complex power, and it has one trap that costs marks in every exam.':
      [['Engineers prefer', '@write'], ['That is complex power', '@write:2'], ['every exam', '@done:2']],
    'Here are a voltage phasor at 30 degrees and a current phasor at minus 15 degrees. The angle between them, 45 degrees, is phi.':
      [['voltage phasor', 'V'], ['current phasor', 'I'], ['is phi', 'φ']],
    'The rule: complex power S is the voltage phasor times the conjugate of the current phasor. Its real part is the active power P, and its imaginary part is the reactive power Q.':
      [['complex power S', 'S'], ['voltage phasor', 'V'], ['conjugate of the current phasor', 'I'], ['real part is the active power P', 'P'], ['imaginary part is the reactive power Q', 'Q'], ['complex power S', '@write:2'], ['real part is the active power P', '@done:2']],
    'Drawn in the complex plane, the active, reactive and complex power make a right triangle: the power triangle. For a lagging load the reactive power points up, for a leading load it points down.':
      [['lagging load the reactive power points up', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['leading load it points down', ['fig:leading(capacitive)', 'fig:Q<0']], ['Drawn in', '@draw']],
    'The long side is the apparent power, the magnitude of the complex power. It is equal to the voltage times the current, in volt-amperes. By Pythagoras, it is the square root of the active power squared plus the reactive power squared. The power factor is the active power divided by the apparent power.':
      [['The long side', 'fig:|S|(VA)'], ['voltage times the current', 'V I'], ['The power factor', 'pf'], ['the magnitude of the complex power', '@write'], ['active power divided by', '@done']],
    'Two reminders before the proof. The conjugate flips the sign of the angle. And when you multiply in polar form, the magnitudes multiply and the angles add.':
      [['The conjugate flips', '@write:2'], ['the angles add', '@done:2']],
    'Start from the complex power: the voltage phasor times the conjugate of the current phasor. Write both in polar form.':
      [['Start', '@done:1'], ['the complex power', '@write:2'], ['polar form', '@done:2']],
    'The voltage magnitude V, at the voltage angle theta v, takes the place of the voltage phasor.':
      [['voltage angle theta v', 'θv']],
    'The conjugate of the current arrives as the current magnitude I, at minus the current angle theta i: its angle sign has flipped.':
      [['minus the current angle theta i', 'θi']],
    'Multiply: the magnitudes give the voltage times the current. The angles add: the voltage angle plus minus the current angle, which is the voltage angle minus the current angle.':
      [['voltage angle plus', 'θv'], ['minus the current angle', 'θi']],
    'That difference is our familiar angle phi, how far the current lags.':
      [['angle phi', 'φ']],
    'phi replaces the voltage angle minus the current angle.':
      [['phi replaces', 'φ'], ['voltage angle minus the current angle', ['θv', 'θi']]],
    'The voltage times the current goes into both parts: times cos phi in the real part, and j times sin phi in the imaginary part.':
      [['voltage times the current goes', 'V I']],
    'And those are exactly the active power and the reactive power. One multiplication, both powers, with the right sign of the reactive power.':
      [['exactly the active power', 'P'], ['and the reactive power', 'Q']],
    'With numbers: 230 volts at 30 degrees, and 5 amps at minus 15 degrees.':
      [['numbers', '@done:1'], ['230 volts', '@write:2'], ['minus 15 degrees', '@done:2']],
    '230 angle 30 degrees takes the place of the voltage.':
      [['place of the voltage', 'V']],
    '5 angle minus 15 degrees takes the place of the current, still with its star.':
      [['place of the current', 'I']],
    'So the active power is 813 watts, the reactive power is 813 var, positive, and the power factor is 0.707 lagging.':
      [['active power is', 'P'], ['reactive power is', 'Q'], ['power factor', ['pf', '0.707']]],
    'Check with the voltage times the current times cos phi: phi is 30 minus minus 15, which is 45 degrees, and we get the same 813 watts.':
      [['phi is 30', 'φ']],
    'Now the trap. Forget the star, multiply the voltage by the current, and the angles add to 15 degrees instead of 45. Same magnitude, but the active and reactive power come out completely wrong.':
      [['multiply the voltage by the current', ['V', 'I']], ['multiply the voltage', '@write:2'], ['instead of 45', '@done:2']],
    'That would give 1110.8 watts and 297.6 var, instead of 813 and 813. Always conjugate the current.':
      [['1110.8 watts', '1110.8'], ['297.6 var', '297.6'], ['instead of', '@done']],
    'Nicely done. The conjugate turned minus 50 into plus 50, the angles added to 60 degrees, and the complex power is 480 volt-amperes at 60 degrees: a 0.5 lagging power factor.':
      [['complex power is 480', 'S'], ['0.5 lagging', '0.5'], ['complex power is 480', '@write'], ['power factor', '@done']],
    'One more: read the power factor straight from the complex power.':
      [['from the complex power', 'S']],
    'To sum up: the complex power is equal to the voltage times the conjugate of the current. Magnitudes multiply, angles subtract because of the star, and the real and imaginary parts are the active and the reactive power.':
      [['complex power is equal', 'S'], ['the active and the reactive power', ['P', 'Q']], ['complex power is equal', '@write:2'], ['the active and the reactive power', '@done:2']],
  },
  'ee-ac-power/source-feeder-load': {
    'Real loads sit at the end of a cable or an overhead line, the feeder. The feeder has its own impedance, so the source sees more than the load. This is exactly exercise 1.3.':
      [['The feeder has', '@write'], ['so the source', '@write:2'], ['exercise', '@done:2']],
    // shortcut: the feeder is not pointed at — its label "feeder Zf = Rf + jXf" fails check-cues (it splits labels after dropping spaces), though 'fig:Zf' works in the app
    'The source drives one current through the feeder and the load in series.':
      [['The source', 'fig:source#1'], ['one current', 'fig:I'], ['and the load', 'fig:load'], ['The source drives', '@draw']],
    'The recipe has three steps: find the current, then the power at the source, then the power at the load.':
      [['find the current', 'I'], ['power at the source', 'Ss'], ['power at the load', ['PL', 'QL']], ['find the current', '@write:2'], ['power at the load', '@done:2']],
    'You will need polar form: magnitude from Pythagoras, angle from the arctangent. Division divides the magnitudes and subtracts the angles. And a peak value becomes rms by dividing by root 2.':
      [['Division divides', '@write:2'], ['by root 2', '@done:2']],
    'Step one. The source voltage is 339.4 volts times cos of 314 t. Phasors are rms, so divide the amplitude by root 2.':
      [['339.4 volts times cos of 314 t', 'v'], ['Phasors are', '@done:1']],
    'The amplitude 339.4 moves into a fraction over root 2, at angle 0 degrees.':
      [['amplitude 339.4', '339.4'], ['over root 2', '2']],
    'Feeder and load carry the same current, so they are in series and their impedances add.':
      [['impedances add', ['Zf', 'ZL']]],
    '0.5 plus j 2 takes the place of the feeder impedance.':
      [['0.5 plus j 2', ['0.5', 'j 2']], ['feeder impedance', 'Zf']],
    '11.5 plus j 7 takes the place of the load impedance.':
      [['11.5 plus j 7', ['11.5', 'j 7']], ['load impedance', 'ZL']],
    'Real parts together, imaginary parts together: 12 plus j 9 ohms.':
      [['12 plus j 9', ['12', 'j 9']]],
    "Ohm's law: the current is the source voltage over the total impedance.":
      [['the current', 'I'], ['source voltage', 'Vs'], ['total impedance', 'Z']],
    'Step two, the source power: source voltage times the conjugate of the current.':
      [['the source power', 'Ss'], ['source voltage', 'Vs'], ['conjugate of the current', 'I'], ['Step two', '@done:1'], ['the source power', '@write:2'], ['the current', '@done:2']],
    '240 angle 0 replaces the source voltage.':
      [['source voltage', 'Vs']],
    '16 angle minus 36.87 replaces the current, with its star.':
      [['replaces the current', 'I']],
    'Cos 36.87 is 0.8 and sin 36.87 is 0.6, so the source power is 3072 plus j 2304 volt-amperes.':
      [['3072 plus j 2304', ['3072', '2304']]],
    'So the source gives 3072 watts and 2304 var, with a power factor of 0.8 lagging.':
      [['3072 watts', ['Ps', '3072']], ['2304 var', ['Qs', '2304']], ['power factor', 'pfs']],
    'Step three, the load. The load active power is equal to the load resistance times the current squared.':
      [['load active power', 'PL'], ['load resistance', 'RL'], ['current squared', 'I'], ['Step three', '@done:1'], ['load active power', '@write:2'], ['current squared', '@done:2']],
    '11.5 ohms replaces the load resistance.':
      [['11.5 ohms', '11.5'], ['load resistance', 'RL']],
    '16 amps replaces the current.':
      [['16 amps', '16'], ['replaces the current', 'I']],
    '16 squared is 256, and 11.5 times 256 is 2944 watts.':
      [['2944 watts', '2944']],
    'The load reactive power is equal to the load reactance times the current squared.':
      [['load reactive power', 'QL'], ['load reactance', 'XL'], ['current squared', 'I']],
    '7 ohms replaces the load reactance.':
      [['7 ohms', '7'], ['load reactance', 'XL']],
    '16 amps replaces the current again.':
      [['16 amps', '16'], ['replaces the current', 'I']],
    '7 times 256 is 1792 var.':
      [['1792 var', '1792']],
    'Pythagoras gives the apparent power: 3446.5 volt-amperes.':
      [['apparent power', 'SL'], ['3446.5', '3446.5']],
    'And the load power factor is 2944 over 3446.5, which is 0.854 lagging.':
      [['load power factor', 'pfL'], ['0.854', '0.854']],
    'Check the balance. The feeder takes 0.5 times 256, 128 watts, and 2 times 256, 512 var. Load plus feeder gives exactly the source values.':
      [['128 watts', '128'], ['512 var', '512'], ['the source values', ['Ps', 'Qs']]],
    'That is the power balance: powers add along the circuit, and the source pays for the feeder too.':
      [['the source pays', 'Ss'], ['the feeder', 'Sf'], ['powers add', '@write:2'], ['the source pays', '@done:2']],
    'Your turn: a capacitive load, 7 minus j 7 ohms, behind a 1 plus j 1 ohm feeder.':
      [['7 minus j 7', 'ZL'], ['1 plus j 1', 'Zf']],
    'Good. The current is 20 amps leading by 36.87 degrees, and the load takes 2800 watts and minus 2800 var: 0.707 leading.':
      [['The current is', 'I'], ['the load takes', 'SL'], ['The current is', '@write'], ['minus 2800', '@done']],
    'Right: 128 watts heat up the feeder resistance. Reactances only trade reactive power.':
      [['feeder resistance', 'Rf']],
    'To sum up: current from the total impedance, source power with the conjugate, load power from the load resistance and reactance, each times the current squared, and the difference is the feeder.':
      [['total impedance', ['Zf', 'ZL']], ['source power', 'Ss'], ['load power', 'SL'], ['load resistance', 'RL'], ['and reactance', 'XL'], ['current from', ['@done:1', '@write:2']], ['load power', '@done:2']],
  },
  'ee-ac-power/parallel-loads': {
    'A factory has heaters, motors and maybe a capacitor bank, all on the same supply. The utility wants to know the total power, the total current and the power factor. This is exercise 2.1.':
      [['the total power', 'PT'], ['the total current', 'I'], ['the power factor', 'pfT'], ['The utility wants', '@write'], ['the total power', '@write:2'], ['the power factor', '@done:2']],
    'Each load in parallel is given by its active power and its power factor. They all share the same voltage.':
      [['its active power', ['fig:P₁', 'fig:P₂', 'fig:P₃']], ['its power factor', ['fig:pf₁', 'fig:pf₂', 'fig:pf₃']], ['the same voltage', 'fig:V'], ['Each load', '@draw']],
    'The key idea: active powers add, and reactive powers add with their signs. Power factors do not add.':
      [['active powers add', 'PT'], ['reactive powers add', 'QT'], ['Power factors do not add', 'pfT'], ['The key', '@done:1'], ['active powers add', '@write:2'], ['Power factors do', '@done:2']],
    'So we need each load\'s reactive power from its active power and power factor. Here is the power triangle again: the active power P along the bottom, the reactive power Q up the side for a lagging load, and the apparent power S as the long side, at the angle phi.':
      [['P along the bottom', 'fig:P(W)#1'], ['Q up the side', 'fig:Q>0(var)'], ['S as the long side', 'fig:|S|(VA)#1'], ['the angle phi', 'fig:φ#1'], ['Here is the power triangle', '@draw']],
    'Start from the triangle: the active power is equal to the apparent power times cos phi. Divide both sides by cos phi.':
      [['by cos phi', 'φ'], ['active power is equal', '@done:1'], ['Divide both', '@done:2']],
    'cos phi leaves the right side and drops under the active power on the left.':
      [['cos phi leaves', 'φ'], ['under the active power', 'P']],
    'The other side of the triangle: the reactive power is equal to the apparent power times sin phi. Substitute the apparent power.':
      [['reactive power is equal to the apparent power times sin phi', 'Q'], ['Substitute the apparent power', 'S']],
    'The active power over cos phi slides in where the apparent power was.':
      [['active power over cos phi', ['P', 'φ']], ['where the apparent power was', 'S']],
    'Sin over cos is tan. So the reactive power is equal to the active power times tan phi, with phi the arc cosine of the power factor. Positive for lagging, negative for leading.':
      [['reactive power is equal to the active power times tan phi', 'Q'], ['Positive for lagging', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['negative for leading', ['fig:leading(capacitive)', 'fig:Q<0']]],
    'With numbers: 40 kilowatts at 0.8 lagging.':
      [['numbers', '@done:1'], ['40 kilowatts', '@write:2'], ['lagging', '@done:2']],
    '40 kilowatts takes the place of the active power.':
      [['40 kilowatts', '40'], ['place of the active power', 'P']],
    'Tan of 36.87 degrees is 0.75, so the reactive power is 30 kilovar.':
      [['is 0.75', '0.75'], ['reactive power is 30 kilovar', ['Q', '30']]],
    'Check: 40 and 30 give 50 kilovolt-amperes, and 40 over 50 is 0.8 again.':
      [['50 kilovolt-amperes', '50']],
    'Now three loads on 2400 volts: 12 kilowatts at unity power factor, 18 at 0.6 lagging, and 10 at 0.8 leading.':
      [['0.8 leading', '@done:1']],
    'Load 1 has power factor 1, angle 0, so no reactive power at all.':
      [['no reactive power', 'Q1']],
    'Load 2: the arc cosine of 0.6 is 53.13 degrees, its tan is 4 thirds, so the reactive power of load 2 is 24 kilovar.':
      [['arc cosine of 0.6', '0.6'], ['reactive power of load 2 is 24 kilovar', ['Q2', '24']]],
    'Load 3 is leading, so its reactive power is negative: minus 10 times 0.75, minus 7.5 kilovar.':
      [['its reactive power is negative', 'Q3'], ['minus 7.5 kilovar', '7.5']],
    'Add the active powers: 40 kilowatts.':
      [['active powers', 'PT'], ['40 kilowatts', '40']],
    'Add the reactive powers with their signs: 0 plus 24 minus 7.5 is 16.5 kilovar.':
      [['reactive powers', 'QT'], ['16.5 kilovar', '16.5']],
    'The apparent power comes from the totals: the square root of 40 squared plus 16.5 squared, 43.27 kilovolt-amperes.':
      [['apparent power', 'ST'], ['43.27 kilovolt-amperes', '43.27']],
    'The total power factor is 40 over 43.27, 0.924 lagging.':
      [['total power factor', 'pfT'], ['0.924 lagging', '0.924']],
    'For the current: the apparent power is equal to the voltage times the current. Divide both sides by the voltage.':
      [['apparent power', 'ST'], ['voltage times the current', 'V I']],
    'The voltage leaves the right side and goes under the apparent power on the left.':
      [['voltage leaves', 'V']],
    '43270 over 2400 is 18.03 amps.':
      [['18.03 amps', '18.03']],
    'And one warning: never average power factors, and never add apparent powers. Go through the total active power and the total reactive power.':
      [['average power factors', ['pf1', 'pf2', 'pf3']], ['add apparent powers', ['S1', 'S2', 'S3']], ['And one', '@done:1'], ['warning', '@write:2'], ['apparent powers', '@done:2']],
    'Well done. The total reactive power is 14 kilovar, the apparent power is 24.4 kilovolt-amperes, the power factor 0.819 lagging, and the current 24.4 amps.':
      [['total reactive power is 14 kilovar', ['QT', '14']], ['apparent power is 24.4', ['ST', '24.41']], ['power factor 0.819', ['pfT', '0.819']], ['the current', 'I'], ['and the current', '@done']],
    'To sum up: for each load, the reactive power is the active power times tan phi. Add the active powers and add the reactive powers. Then the apparent power, the power factor and the current come from the totals.':
      [['Add the active powers', 'PT'], ['add the reactive powers', 'QT'], ['Then the apparent power', 'ST'], ['the current', 'I'], ['To sum up', '@done:1'], ['reactive power is the active', '@write:2'], ['Then the apparent power', '@done:2']],
  },
};
