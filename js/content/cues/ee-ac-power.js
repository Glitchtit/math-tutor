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
    'Here is the result we are going to prove. A constant part, V I cos phi, plus a cosine at twice the frequency, with amplitude V I.':
      [['V I cos phi', ['V I#1', 'φ#1']], ['twice the frequency', '2 ω'], ['amplitude V I', 'V I#2'], ['prove', '@write:2'], ['with amplitude', '@done:2']],
    'One tool first: the product of two cosines is half the cosine of the difference, plus half the cosine of the sum.':
      [['two cosines', ['A#1', 'B#1']], ['the difference', ['A#2', 'B#2']], ['the sum', ['A#3', 'B#3']], ['first', '@done:1'], ['the product', '@write:2'], ['the sum', '@done:2']],
    'Start from power equals v times i, and insert both sinusoids. The voltage is our reference, and the current lags it by phi.':
      [['power equals', 'p'], ['v times', 'v'], ['times i', 'i'], ['lags it by phi', 'φ'], ['Start', '@done:1'], ['power equals', '@write:2'], ['lags it by phi', '@done:2']],
    'V m cos omega t slides in where v of t was.':
      [['V m', 'Vm'], ['v of t', 'v']],
    'And I m cos of omega t minus phi slides in where i of t was.':
      [['I m', 'Im'], ['minus phi', 'φ'], ['i of t', 'i']],
    'I m moves left, next to V m, so the two cosines are left side by side.':
      [['I m', 'Im'], ['V m', 'Vm']],
    'Now use the identity, with A equal to omega t and B equal to omega t minus phi. The difference A minus B is phi, and the sum is 2 omega t minus phi.':
      [['the sum is 2 omega t', '2 ω']],
    'And so does the second: together they become cos phi plus cos of 2 omega t minus phi, all times one half.':
      [['cos of 2 omega t', '2 ω']],
    'We work with rms values, so replace each peak value by root 2 times the rms value.':
      [['each peak value', ['Vm', 'Im']]],
    'V m becomes root 2 times V.':
      [['V m', 'Vm'], ['times V', 'V']],
    'I m becomes root 2 times I.':
      [['I m', 'Im'], ['times I', 'I']],
    'V I goes onto each term: V I cos phi, plus V I cos of 2 omega t minus phi.':
      [['V I goes', 'V I']],
    'Finally the average over one period. The double-frequency cosine has equal positive and negative halves, so its average is zero. What is left is the active power, P equals V I cos phi.':
      [['one period', 'T'], ['double-frequency cosine', '2 ω'], ['P equals', 'P']],
    'Now with numbers: 230 volts, 10 amps, and a 30 degree lag.':
      [['Now', '@done:1'], ['230 volts', '@write:2'], ['30 degree lag', '@done:2']],
    '230 volts drops into both places where V was.':
      [['230 volts', '230'], ['where V', 'V']],
    '10 amps goes into both places where I was.':
      [['10 amps', '10'], ['where I', 'I']],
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
    'Check: the average of the largest and the smallest value is 1991.9 watts, exactly P. Good.':
      [['the largest', 'pmax'], ['the smallest', 'pmin'], ['1991.9 watts', '1991.9']],
    'So we have names for the pieces. P, the active power in watts. Q, the reactive power in var, V I sin phi. And the power factor, cos phi. Positive Q means inductive and lagging, negative Q means capacitive and leading.':
      [['P the active power', 'P'], ['Q the reactive power', 'Q'], ['the power factor', 'pf'], ['pieces', '@write:2'], ['cos phi', '@done:2'], ['Positive Q', '@write:3'], ['capacitive and leading', '@done:3']],
    'Here is the impedance as a triangle: R along the bottom, X up the side, and the magnitude of Z as the long side. The angle phi sits between R and Z, so cos phi is R over the magnitude of Z.':
      [['R along the bottom', 'fig:R'], ['X up the side', 'fig:X'], ['magnitude of Z as', 'fig:|Z|'], ['angle phi', 'fig:φ'], ['so cos phi', 'φ'], ['Here is', '@draw']],
    'Start from P equals V I cos phi, and use Ohm: V is the magnitude of Z times I.':
      [['P equals', 'P'], ['magnitude of Z times I', 'Z'], ['Start', '@done:1'], ['P equals', '@write:2'], ['times I', '@done:2']],
    'The magnitude of Z times I slides in where V was.':
      [['magnitude of Z', 'Z'], ['where V', 'V']],
    'I times I is I squared.':
      [['I times I', 'I']],
    'Now replace cos phi by R over the magnitude of Z.':
      [['cos phi', 'φ'], ['R over', 'R']],
    'R over the magnitude of Z slides in where cos phi was.':
      [['R over', 'R'], ['cos phi', 'φ']],
    'The magnitude of Z on top and underneath cancel.':
      [['magnitude of Z', 'Z']],
    'So P equals R I squared, and in the same way Q equals X I squared. Only the resistance uses active power.':
      [['P equals', 'P'], ['Q equals', 'Q'], ['the resistance', 'R']],
    'With numbers: Z is 8 plus j 6 ohms, carrying 10 amps.':
      [['numbers', '@done:1'], ['8 plus j 6', '@write:2'], ['10 amps', '@done:2']],
    'R becomes 8 ohms.':
      [['R', 'R'], ['8 ohms', '8']],
    'I becomes 10 amps.':
      [['I', 'I'], ['10 amps', '10']],
    '8 times 100 is 800 watts.':
      [['800 watts', '800']],
    'For Q, put in X equals 6 ohms.':
      [['X equals 6', 'X']],
    'X becomes 6 ohms.':
      [['X', 'X'], ['6 ohms', '6']],
    'And I becomes 10 amps again.':
      [['I becomes', 'I'], ['10 amps', '10']],
    '6 times 100 is 600 var, positive, so the load is inductive.':
      [['600 var', '600']],
    'Check the other way: the magnitude of Z is 10 ohms, so V is 100 volts, and 100 times 10 times 0.8 is 800 watts. Both routes agree.':
      [['magnitude of Z', 'Z'], ['V is 100', 'V'], ['800 watts', '800']],
    'Your turn. A load on 120 volts drawing 5 amps, lagging by 60 degrees. One step at a time.':
      [['120 volts', '120'], ['5 amps', '5']],
    'Well done. P is 300 watts, Q is about 520 var, and R is 12 ohms. The lag makes it inductive.':
      [['P is 300 watts', ['P', '300']], ['Q is about 520 var', ['Q', '520']], ['R is 12 ohms', ['R', '12']], ['R is 12 ohms', '@done']],
    'Right: P is R I squared, 100 watts, and Q is X I squared, minus 75 var, because the reactance is negative.':
      [['P is', 'P'], ['Q is', 'Q']],
    'To sum up: power pulses at twice the frequency around its average P. P is V I cos phi, or R I squared. Q is V I sin phi, or X I squared.':
      [['P is V I cos phi', 'P'], ['R I squared', 'R'], ['Q is V I sin phi', 'Q'], ['X I squared', 'X'], ['P is V I', '@write:2'], ['X I squared', '@done:2']],
  },
  'ee-ac-power/complex-power': {
    'In the last lesson, P and Q came from two separate formulas. Engineers prefer one calculation that gives both at once. That is complex power, and it has one trap that costs marks in every exam.':
      [['Engineers prefer', '@write'], ['That is complex power', '@write:2'], ['every exam', '@done:2']],
    'Here are a voltage phasor at 30 degrees and a current phasor at minus 15 degrees. The angle between them, 45 degrees, is phi.':
      [['voltage phasor', 'V'], ['current phasor', 'I'], ['is phi', 'φ']],
    'The rule: complex power S is the voltage phasor times the conjugate of the current phasor. Its real part is P and its imaginary part is Q.':
      [['complex power S', 'S'], ['voltage phasor', 'V'], ['conjugate of the current phasor', 'I'], ['real part is P', 'P'], ['imaginary part is Q', 'Q'], ['complex power S', '@write:2'], ['real part is P', '@done:2']],
    'Drawn in the complex plane, P, Q and S make a right triangle: the power triangle. For a lagging load Q points up, for a leading load Q points down.':
      [['lagging load Q points up', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['leading load Q points down', ['fig:leading(capacitive)', 'fig:Q<0']], ['Drawn in', '@draw']],
    'The long side is the apparent power, the magnitude of S. It equals V times I, in volt-amperes, and by Pythagoras it is the square root of P squared plus Q squared. The power factor is P over the magnitude of S.':
      [['The long side', 'fig:|S|(VA)'], ['V times I', 'V I'], ['The power factor', 'pf'], ['the magnitude of S', '@write'], ['P over the', '@done']],
    'Two reminders before the proof. The conjugate flips the sign of the angle. And when you multiply in polar form, the magnitudes multiply and the angles add.':
      [['The conjugate flips', '@write:2'], ['the angles add', '@done:2']],
    'Start from S equals V times I star, and write both in polar form.':
      [['Start', '@done:1'], ['S equals', '@write:2'], ['polar form', '@done:2']],
    'V angle theta v takes the place of the voltage phasor.':
      [['V angle theta v', 'θv']],
    'The conjugate of the current arrives as I angle minus theta i: its angle sign has flipped.':
      [['minus theta i', 'θi']],
    'Multiply: the magnitudes give V I, and the angles add, theta v plus minus theta i, which is theta v minus theta i.':
      [['theta v plus', 'θv'], ['minus theta i', 'θi']],
    'That difference is our familiar angle phi, how far the current lags.':
      [['angle phi', 'φ']],
    'phi replaces theta v minus theta i.':
      [['phi replaces', 'φ'], ['theta v minus theta i', ['θv', 'θi']]],
    'V I goes into both parts: V I cos phi and j V I sin phi.':
      [['V I goes', 'V I']],
    'And those are exactly P and Q. One multiplication, both powers, with the right sign of Q.':
      [['exactly P', 'P'], ['and Q', 'Q']],
    'With numbers: 230 volts at 30 degrees, and 5 amps at minus 15 degrees.':
      [['numbers', '@done:1'], ['230 volts', '@write:2'], ['minus 15 degrees', '@done:2']],
    '230 angle 30 degrees takes the place of V.':
      [['place of V', 'V']],
    '5 angle minus 15 degrees takes the place of I, still with its star.':
      [['place of I', 'I']],
    'So P is 813 watts, Q is 813 var, positive, and the power factor is 0.707 lagging.':
      [['P is', 'P'], ['Q is', 'Q'], ['power factor', ['pf', '0.707']]],
    'Check with V I cos phi: phi is 30 minus minus 15, which is 45 degrees, and we get the same 813 watts.':
      [['phi is 30', 'φ']],
    'Now the trap. Forget the star, multiply V by I, and the angles add to 15 degrees instead of 45. Same magnitude, but P and Q come out completely wrong.':
      [['multiply V by I', ['V', 'I']], ['multiply V', '@write:2'], ['instead of 45', '@done:2']],
    'That would give 1110.8 watts and 297.6 var, instead of 813 and 813. Always conjugate the current.':
      [['1110.8 watts', '1110.8'], ['297.6 var', '297.6'], ['instead of', '@done']],
    'Nicely done. The conjugate turned minus 50 into plus 50, the angles added to 60 degrees, and S is 480 at 60 degrees: a 0.5 lagging power factor.':
      [['S is 480', 'S'], ['0.5 lagging', '0.5'], ['S is 480', '@write'], ['power factor', '@done']],
    'One more: read the power factor straight from S.':
      [['from S', 'S']],
    'To sum up: S equals V times I star. Magnitudes multiply, angles subtract because of the star, and the real and imaginary parts are P and Q.':
      [['S equals', 'S'], ['P and Q', ['P', 'Q']], ['S equals', '@write:2'], ['P and Q', '@done:2']],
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
    'Step one. The source is 339.4 cos 314 t volts. Phasors are rms, so divide the amplitude by root 2.':
      [['339.4 cos 314 t', 'v'], ['Phasors are', '@done:1']],
    'The amplitude 339.4 moves into a fraction over root 2, at angle 0 degrees.':
      [['amplitude 339.4', '339.4'], ['over root 2', '2']],
    'Feeder and load carry the same current, so they are in series and their impedances add.':
      [['impedances add', ['Zf', 'ZL']]],
    '0.5 plus j 2 takes the place of Z f.':
      [['0.5 plus j 2', ['0.5', 'j 2']], ['Z f', 'Zf']],
    '11.5 plus j 7 takes the place of Z L.':
      [['11.5 plus j 7', ['11.5', 'j 7']], ['Z L', 'ZL']],
    'Real parts together, imaginary parts together: 12 plus j 9 ohms.':
      [['12 plus j 9', ['12', 'j 9']]],
    "Ohm's law: the current is the source voltage over the total impedance.":
      [['the current', 'I'], ['source voltage', 'Vs'], ['total impedance', 'Z']],
    'Step two, the source power: source voltage times the conjugate of the current.':
      [['the source power', 'Ss'], ['source voltage', 'Vs'], ['conjugate of the current', 'I'], ['Step two', '@done:1'], ['the source power', '@write:2'], ['the current', '@done:2']],
    '240 angle 0 replaces V s.':
      [['V s', 'Vs']],
    '16 angle minus 36.87 replaces I, with its star.':
      [['replaces I', 'I']],
    'Cos 36.87 is 0.8 and sin 36.87 is 0.6, so S is 3072 plus j 2304.':
      [['3072 plus j 2304', ['3072', '2304']]],
    'So the source gives 3072 watts and 2304 var, with a power factor of 0.8 lagging.':
      [['3072 watts', ['Ps', '3072']], ['2304 var', ['Qs', '2304']], ['power factor', 'pfs']],
    'Step three, the load. P L is the load resistance times the current squared.':
      [['P L', 'PL'], ['load resistance', 'RL'], ['current squared', 'I'], ['Step three', '@done:1'], ['P L', '@write:2'], ['current squared', '@done:2']],
    '11.5 ohms replaces R L.':
      [['11.5 ohms', '11.5'], ['R L', 'RL']],
    '16 amps replaces I.':
      [['16 amps', '16'], ['replaces I', 'I']],
    '16 squared is 256, and 11.5 times 256 is 2944 watts.':
      [['2944 watts', '2944']],
    'Q L is the load reactance times the current squared.':
      [['Q L', 'QL'], ['load reactance', 'XL'], ['current squared', 'I']],
    '7 ohms replaces X L.':
      [['7 ohms', '7'], ['X L', 'XL']],
    '16 amps replaces I again.':
      [['16 amps', '16'], ['replaces I', 'I']],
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
    'To sum up: current from the total impedance, source power with the conjugate, load power from R I squared and X I squared, and the difference is the feeder.':
      [['total impedance', ['Zf', 'ZL']], ['source power', 'Ss'], ['load power', 'SL'], ['R I squared', 'RL'], ['X I squared', 'XL'], ['current from', ['@done:1', '@write:2']], ['load power', '@done:2']],
  },
  'ee-ac-power/parallel-loads': {
    'A factory has heaters, motors and maybe a capacitor bank, all on the same supply. The utility wants to know the total power, the total current and the power factor. This is exercise 2.1.':
      [['the total power', 'PT'], ['the total current', 'I'], ['the power factor', 'pfT'], ['The utility wants', '@write'], ['the total power', '@write:2'], ['the power factor', '@done:2']],
    'Each load in parallel is given by its active power and its power factor. They all share the same voltage.':
      [['its active power', ['fig:P₁', 'fig:P₂', 'fig:P₃']], ['its power factor', ['fig:pf₁', 'fig:pf₂', 'fig:pf₃']], ['the same voltage', 'fig:V'], ['Each load', '@draw']],
    'The key idea: active powers add, and reactive powers add with their signs. Power factors do not add.':
      [['active powers add', 'PT'], ['reactive powers add', 'QT'], ['Power factors do not add', 'pfT'], ['The key', '@done:1'], ['active powers add', '@write:2'], ['Power factors do', '@done:2']],
    "So we need each load's Q from its P and power factor. Here is the power triangle again: P along the bottom, Q up the side for a lagging load, and S the long side, at the angle phi.":
      [['P along the bottom', 'fig:P(W)#1'], ['Q up the side', 'fig:Q>0(var)'], ['S the long side', 'fig:|S|(VA)#1'], ['the angle phi', 'fig:φ#1'], ['Here is the power triangle', '@draw']],
    'Start from the triangle: P equals S cos phi. Divide both sides by cos phi.':
      [['by cos phi', 'φ'], ['P equals', '@done:1'], ['Divide both', '@done:2']],
    'cos phi leaves the right side and drops under P on the left.':
      [['cos phi leaves', 'φ'], ['under P', 'P']],
    'The other side of the triangle is Q equals S sin phi. Substitute S.':
      [['Q equals S sin phi', 'Q'], ['Substitute S', 'S']],
    'P over cos phi slides in where S was.':
      [['P over cos phi', ['P', 'φ']], ['where S was', 'S']],
    'Sin over cos is tan. So Q equals P tan phi, with phi the arc cosine of the power factor. Positive for lagging, negative for leading.':
      [['Q equals P tan phi', 'Q'], ['Positive for lagging', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['negative for leading', ['fig:leading(capacitive)', 'fig:Q<0']]],
    'With numbers: 40 kilowatts at 0.8 lagging.':
      [['numbers', '@done:1'], ['40 kilowatts', '@write:2'], ['lagging', '@done:2']],
    '40 kilowatts takes the place of P.':
      [['40 kilowatts', '40'], ['place of P', 'P']],
    'Tan of 36.87 degrees is 0.75, so Q is 30 kilovar.':
      [['is 0.75', '0.75'], ['Q is 30 kilovar', ['Q', '30']]],
    'Check: 40 and 30 give 50 kilovolt-amperes, and 40 over 50 is 0.8 again.':
      [['50 kilovolt-amperes', '50']],
    'Now three loads on 2400 volts: 12 kilowatts at unity power factor, 18 at 0.6 lagging, and 10 at 0.8 leading.':
      [['0.8 leading', '@done:1']],
    'Load 1 has power factor 1, angle 0, so no reactive power at all.':
      [['no reactive power', 'Q1']],
    'Load 2: the arc cosine of 0.6 is 53.13 degrees, its tan is 4 thirds, so Q 2 is 24 kilovar.':
      [['arc cosine of 0.6', '0.6'], ['Q 2 is 24 kilovar', ['Q2', '24']]],
    'Load 3 is leading, so its Q is negative: minus 10 times 0.75, minus 7.5 kilovar.':
      [['its Q is negative', 'Q3'], ['minus 7.5 kilovar', '7.5']],
    'Add the active powers: 40 kilowatts.':
      [['active powers', 'PT'], ['40 kilowatts', '40']],
    'Add the reactive powers with their signs: 0 plus 24 minus 7.5 is 16.5 kilovar.':
      [['reactive powers', 'QT'], ['16.5 kilovar', '16.5']],
    'The apparent power comes from the totals: the square root of 40 squared plus 16.5 squared, 43.27 kilovolt-amperes.':
      [['apparent power', 'ST'], ['43.27 kilovolt-amperes', '43.27']],
    'The total power factor is 40 over 43.27, 0.924 lagging.':
      [['total power factor', 'pfT'], ['0.924 lagging', '0.924']],
    'For the current: the apparent power is V times I. Divide both sides by V.':
      [['apparent power', 'ST'], ['V times I', 'V I']],
    'V leaves the right side and goes under the apparent power on the left.':
      [['V leaves', 'V']],
    '43270 over 2400 is 18.03 amps.':
      [['18.03 amps', '18.03']],
    'And one warning: never average power factors, and never add apparent powers. Go through P total and Q total.':
      [['average power factors', ['pf1', 'pf2', 'pf3']], ['add apparent powers', ['S1', 'S2', 'S3']], ['And one', '@done:1'], ['warning', '@write:2'], ['apparent powers', '@done:2']],
    'Well done. Q total is 14 kilovar, S is 24.4 kilovolt-amperes, the power factor 0.819 lagging, and the current 24.4 amps.':
      [['Q total is 14 kilovar', ['QT', '14']], ['S is 24.4', ['ST', '24.41']], ['power factor 0.819', ['pfT', '0.819']], ['the current', 'I'], ['and the current', '@done']],
    'To sum up: Q equals P tan phi for each load, add P and add Q, then S, the power factor and the current come from the totals.':
      [['add P', 'PT'], ['add Q', 'QT'], ['then S', 'ST'], ['the current', 'I'], ['To sum up', '@done:1'], ['Q equals', '@write:2'], ['then S', '@done:2']],
  },
};
