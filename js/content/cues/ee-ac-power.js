// Pre-scripted lecture highlights for ee-ac-power (format: js/content/cues.js).
export default {
  'ee-ac-power/instantaneous-power': {
    'Every bill you pay for electricity is a bill for power. In AC circuits the power p is not a single number at all: it pulses with time. This lesson splits it into the part that does work, and the part that only sloshes back and forth.':
      [['This lesson splits', '@write:2'], ['sloshes back', '@done:2']],
    'Here are the voltage v, the current i, and their product, the instantaneous power p, shown in green. The values are scaled so that the rms voltage V and the rms current I are both 1.':
      [['the voltage v', 'v'], ['the current i', 'i'], ['instantaneous power p', 'p']],
    'Set the angle phi to 0, a pure resistor. The voltage v and the current i rise and fall together, so their product, the power p, is never negative. Power only flows into the load.':
      [['angle phi', 'φ'], ['their product', 'p']],
    'Now 90 degrees, a pure inductor. The green curve, the power p, swings equally above and below zero. Its average, the active power P on the dashed line, is zero: the energy goes in and comes straight back.':
      [['green curve', 'p'], ['Its average', 'P']],
    'And 30 degrees, a real motor-like load. The power p is mostly positive, dips a little below zero, and its average, the active power P, sits at about 0.87.':
      [['The power p is', 'p'], ['its average', 'P']],
    'Notice also that the power curve p wiggles at twice the supply frequency. Let us find out why, and what its average, the active power P, is.':
      [['power curve', 'p'], ['wiggles at twice', '@write'], ['Let us find', '@done']],
    'Here is the result we are going to prove. A constant part, the voltage V times the current I times cos phi, plus a cosine at twice the angular frequency omega, whose amplitude is the voltage V times the current I.':
      [['the voltage V times the current I times cos phi', ['V I#1', 'φ#1']], ['twice the angular frequency omega', '2 ω'], ['amplitude is the voltage V times the current I', 'V I#2'], ['prove', '@write:2'], ['whose amplitude', '@done:2']],
    'One tool first: the product of two cosines is half the cosine of the difference, plus half the cosine of the sum.':
      [['two cosines', ['A#1', 'B#1']], ['the difference', ['A#2', 'B#2']], ['the sum', ['A#3', 'B#3']], ['first', '@done:1'], ['the product', '@write:2'], ['the sum', '@done:2']],
    'Start from the instantaneous power p: it is equal to the voltage v times the current i. Insert both sinusoids. The voltage v is our reference, and the current i lags it by the angle phi.':
      [['instantaneous power', 'p'], ['voltage v', 'v'], ['current i', 'i'], ['lags it by the angle phi', 'φ'], ['Start', '@done:1'], ['instantaneous power', '@write:2'], ['lags it by the angle phi', '@done:2']],
    'The peak voltage V m, times cos omega t, slides in where the voltage v was.':
      [['peak voltage V m', 'Vm'], ['where the voltage', 'v']],
    'And the peak current I m, times cos of omega t minus phi, slides in where the current i was.':
      [['peak current I m', 'Im'], ['minus phi', 'φ'], ['where the current', 'i']],
    'The peak current I m moves left, next to the peak voltage V m, so the two cosines are left side by side.':
      [['peak current', 'Im'], ['peak voltage', 'Vm']],
    'Now use the identity, with A equal to omega t and B equal to omega t minus phi. The difference A minus B is phi, and the sum is 2 omega t minus phi.':
      [['the sum is 2 omega t', '2 ω']],
    'And so does the second: together they become cos phi plus cos of 2 omega t minus phi, all times one half.':
      [['cos of 2 omega t', '2 ω']],
    'We work with rms values, so replace each peak value, V m and I m, by root 2 times its rms value, V or I.':
      [['each peak value', ['Vm', 'Im']]],
    'The peak voltage V m becomes root 2 times the rms voltage V.':
      [['peak voltage', 'Vm'], ['rms voltage', 'V']],
    'The peak current I m becomes root 2 times the rms current I.':
      [['peak current', 'Im'], ['rms current', 'I']],
    'The voltage V times the current I goes onto each term: one with cos phi, and one with cos of 2 omega t minus phi.':
      [['voltage V times the current I goes', 'V I']],
    'Finally the average over one period T. The double-frequency cosine has equal positive and negative halves, so its average is zero. What is left is the active power P. It is equal to the voltage V times the current I times cos phi.':
      [['one period', 'T'], ['double-frequency cosine', '2 ω'], ['active power P', 'P']],
    'Now with numbers: the voltage V is 230 volts, the current I is 10 amps, and the angle phi is a 30 degree lag.':
      [['Now', '@done:1'], ['230 volts', '@write:2'], ['30 degree lag', '@done:2']],
    '230 volts drops into both places where the voltage V was.':
      [['230 volts', '230'], ['where the voltage', 'V']],
    '10 amps goes into both places where the current I was.':
      [['10 amps', '10'], ['where the current', 'I']],
    'And 30 degrees takes the place of the angle phi, twice.':
      [['place of the angle phi', 'φ']],
    '230 times 10 is 2300. That is the amplitude of the oscillation.':
      [['230 times 10', ['230', '10']], ['is 2300', '2300']],
    '2300 times cos 30, which is 0.866, gives 1991.9 watts. That is the active power P, about 2 kilowatts.':
      [['2300 times cos 30', '2300#1'], ['1991.9 watts', '1991.9']],
    'The largest value of the power, p max, comes when the cosine is plus 1: about 4292 watts.':
      [['largest value', 'pmax'], ['4292 watts', '4291.9']],
    'The smallest, p min, comes when the cosine is minus 1: minus 308 watts. For a moment in every cycle, the load pushes energy back to the source.':
      [['The smallest', 'pmin'], ['minus 308 watts', '308.1']],
    'Check: the average of the largest value p max and the smallest value p min is 1991.9 watts, exactly the active power P. Good.':
      [['the largest', 'pmax'], ['the smallest', 'pmin'], ['1991.9 watts', '1991.9']],
    'So we have names for the pieces. The active power P, in watts. The reactive power Q, in var: the voltage V times the current I times sin phi. And the power factor p f, cos phi. A positive reactive power Q means inductive and lagging, a negative reactive power Q means capacitive and leading.':
      [['active power P', 'P'], ['reactive power Q', 'Q'], ['the power factor', 'pf'], ['pieces', '@write:2'], ['cos phi', '@done:2'], ['positive reactive power Q', '@write:3'], ['capacitive and leading', '@done:3']],
    'Here is the impedance Z as a triangle: the resistance R along the bottom, the reactance X up the side, and the magnitude of the impedance Z as the long side. The angle phi sits between the resistance R and the impedance Z, so cos phi is the resistance R divided by the magnitude of the impedance Z.':
      [['resistance R along the bottom', 'fig:R'], ['reactance X up the side', 'fig:X'], ['impedance Z as', 'fig:|Z|'], ['angle phi', 'fig:φ'], ['so cos phi', 'φ'], ['Here is', '@draw']],
    "Start from the active power P: the voltage V times the current I times cos phi. Use Ohm's law: the voltage V is equal to the magnitude of the impedance Z times the current I.":
      [['the active power', 'P'], ['magnitude of the impedance Z times the current I', 'Z'], ['Start', '@done:1'], ['the active power', '@write:2'], ['impedance Z times the current I', '@done:2']],
    'The magnitude of the impedance Z times the current I slides in where the voltage V was.':
      [['magnitude of the impedance', 'Z'], ['where the voltage', 'V']],
    'The current I times the current I is the current squared, I squared.':
      [['current I times the current I', 'I']],
    'Now replace cos phi by the resistance R divided by the magnitude of the impedance Z.':
      [['cos phi', 'φ'], ['resistance R divided by', 'R']],
    'The resistance R over the magnitude of the impedance Z slides in where cos phi was.':
      [['resistance R over', 'R'], ['cos phi', 'φ']],
    'The magnitude of the impedance Z on top and the one underneath cancel.':
      [['magnitude of the impedance', 'Z']],
    'So the active power P is equal to the resistance R times the current I squared. In the same way, the reactive power Q is equal to the reactance X times the current I squared. Only the resistance R uses active power P.':
      [['active power P is equal', 'P'], ['reactive power Q is equal', 'Q'], ['the resistance', 'R']],
    'With numbers: the impedance Z is 8 plus j 6 ohms, carrying a current I of 10 amps.':
      [['numbers', '@done:1'], ['8 plus j 6', '@write:2'], ['10 amps', '@done:2']],
    'The resistance R becomes 8 ohms.':
      [['resistance', 'R'], ['8 ohms', '8']],
    'The current I becomes 10 amps.':
      [['current', 'I'], ['10 amps', '10']],
    '8 times 100 is 800 watts.':
      [['800 watts', '800']],
    'For the reactive power Q, put in the reactance X, 6 ohms.':
      [['the reactance', 'X']],
    'The reactance X becomes 6 ohms.':
      [['reactance', 'X'], ['6 ohms', '6']],
    'And the current I becomes 10 amps again.':
      [['current I becomes', 'I'], ['10 amps', '10']],
    '6 times 100 is 600 var, positive, so the load is inductive.':
      [['600 var', '600']],
    'Check the other way: the magnitude of the impedance Z is 10 ohms, so the voltage V is 100 volts, and 100 times 10 times 0.8 is 800 watts. Both routes agree.':
      [['magnitude of the impedance', 'Z'], ['voltage V is 100', 'V'], ['800 watts', '800']],
    'Your turn. A load on 120 volts drawing 5 amps, lagging by 60 degrees. One step at a time.':
      [['120 volts', '120'], ['5 amps', '5']],
    'Well done. The active power P is 300 watts, the reactive power Q is about 520 var, and the resistance R is 12 ohms. The lag makes it inductive.':
      [['active power P is 300 watts', ['P', '300']], ['reactive power Q is about 520 var', ['Q', '520']], ['resistance R is 12 ohms', ['R', '12']], ['resistance R is 12 ohms', '@done']],
    'Right: the active power P is the resistance R times the current I squared, 100 watts. The reactive power Q is the reactance X times the current I squared, minus 75 var, because the reactance X is negative.':
      [['active power P is', 'P'], ['reactive power Q is', 'Q']],
    'To sum up: the power p pulses at twice the frequency around its average, the active power P. The active power P is the voltage V times the current I times cos phi, or the resistance R times the current I squared. The reactive power Q is the voltage V times the current I times sin phi, or the reactance X times the current I squared.':
      [['The active power P is the voltage V', 'P'], ['resistance R times the current I squared', 'R'], ['reactive power Q is the voltage V', 'Q'], ['reactance X times the current I squared', 'X'], ['active power P is the voltage V', '@write:2'], ['reactance X times the current I squared', '@done:2']],
  },
  'ee-ac-power/complex-power': {
    'In the last lesson, the active power P and the reactive power Q came from two separate formulas. Engineers prefer one calculation that gives both at once. That is the complex power S, and it has one trap that costs marks in every exam.':
      [['Engineers prefer', '@write'], ['That is the complex power S', '@write:2'], ['every exam', '@done:2']],
    'Here are a voltage phasor V at 30 degrees and a current phasor I at minus 15 degrees. The angle between them, 45 degrees, is the angle phi.':
      [['voltage phasor', 'V'], ['current phasor', 'I'], ['is the angle phi', 'φ']],
    'The rule: the complex power S is the voltage phasor V times the conjugate of the current phasor I. Its real part is the active power P, and its imaginary part is the reactive power Q.':
      [['complex power S', 'S'], ['voltage phasor', 'V'], ['conjugate of the current phasor', 'I'], ['real part is the active power P', 'P'], ['imaginary part is the reactive power Q', 'Q'], ['complex power S', '@write:2'], ['real part is the active power P', '@done:2']],
    'Drawn in the complex plane, the active power P, the reactive power Q and the complex power S make a right triangle: the power triangle. For a lagging load the reactive power Q points up, for a leading load it points down.':
      [['lagging load the reactive power Q points up', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['leading load it points down', ['fig:leading(capacitive)', 'fig:Q<0']], ['Drawn in', '@draw']],
    'The long side is the apparent power, the magnitude of the complex power S. It is equal to the voltage V times the current I, in volt-amperes. By Pythagoras, it is the square root of the active power P squared plus the reactive power Q squared. The power factor p f is the active power P divided by the apparent power, the magnitude of S.':
      [['The long side', 'fig:|S|(VA)'], ['voltage V times the current I', 'V I'], ['The power factor', 'pf'], ['the magnitude of the complex power', '@write'], ['active power P divided by', '@done']],
    'Two reminders before the proof. The conjugate flips the sign of the angle. And when you multiply in polar form, the magnitudes multiply and the angles add.':
      [['The conjugate flips', '@write:2'], ['the angles add', '@done:2']],
    'Start from the complex power S: the voltage phasor V times the conjugate of the current phasor I. Write both in polar form.':
      [['Start', '@done:1'], ['the complex power', '@write:2'], ['polar form', '@done:2']],
    'The voltage magnitude V, at the voltage angle theta v, takes the place of the voltage phasor V.':
      [['voltage angle theta v', 'θv']],
    'The conjugate of the current arrives as the current magnitude I, at minus the current angle theta i: its angle sign has flipped.':
      [['minus the current angle theta i', 'θi']],
    'Multiply: the magnitudes give the voltage V times the current I. The angles add: the voltage angle theta v plus minus the current angle theta i, which is the voltage angle theta v minus the current angle theta i.':
      [['voltage angle theta v plus', 'θv'], ['minus the current angle', 'θi']],
    'That difference is our familiar angle phi, how far the current I lags.':
      [['angle phi', 'φ']],
    'The angle phi replaces the voltage angle theta v minus the current angle theta i.':
      [['phi replaces', 'φ'], ['voltage angle theta v minus the current angle theta i', ['θv', 'θi']]],
    'The voltage V times the current I goes into both parts: times cos phi in the real part, and j times sin phi in the imaginary part.':
      [['voltage V times the current I goes', 'V I']],
    'And those are exactly the active power P and the reactive power Q. One multiplication, both powers, with the right sign of the reactive power Q.':
      [['exactly the active power', 'P'], ['and the reactive power', 'Q']],
    'With numbers: the voltage V is 230 volts at 30 degrees, and the current I is 5 amps at minus 15 degrees.':
      [['numbers', '@done:1'], ['230 volts', '@write:2'], ['minus 15 degrees', '@done:2']],
    '230 angle 30 degrees takes the place of the voltage V.':
      [['place of the voltage', 'V']],
    '5 angle minus 15 degrees takes the place of the current I, still with its star.':
      [['place of the current', 'I']],
    'So the active power P is 813 watts, the reactive power Q is 813 var, positive, and the power factor p f is 0.707 lagging.':
      [['active power P is', 'P'], ['reactive power Q is', 'Q'], ['power factor', ['pf', '0.707']]],
    'Check with the voltage V times the current I times cos phi: the angle phi is 30 minus minus 15, which is 45 degrees, and we get the same active power P, 813 watts.':
      [['phi is 30', 'φ']],
    'Now the trap. Forget the star, multiply the voltage V by the current I, and the angles add to 15 degrees instead of 45. Same magnitude, but the active power P and the reactive power Q come out completely wrong.':
      [['multiply the voltage V by the current I', ['V', 'I']], ['multiply the voltage', '@write:2'], ['instead of 45', '@done:2']],
    'That would give 1110.8 watts and 297.6 var, instead of 813 and 813. Always conjugate the current I.':
      [['1110.8 watts', '1110.8'], ['297.6 var', '297.6'], ['instead of', '@done']],
    'Nicely done. The conjugate turned minus 50 into plus 50, the angles added to 60 degrees, and the complex power S is 480 volt-amperes at 60 degrees: a 0.5 lagging power factor p f.':
      [['complex power S is 480', 'S'], ['0.5 lagging', '0.5'], ['complex power S is 480', '@write'], ['power factor', '@done']],
    'One more: read the power factor p f straight from the complex power S.':
      [['from the complex power', 'S']],
    'To sum up: the complex power S is equal to the voltage V times the conjugate of the current I. Magnitudes multiply, angles subtract because of the star, and the real and imaginary parts are the active power P and the reactive power Q.':
      [['complex power S is equal', 'S'], ['the active power P and the reactive power Q', ['P', 'Q']], ['complex power S is equal', '@write:2'], ['the active power P and the reactive power Q', '@done:2']],
  },
  'ee-ac-power/source-feeder-load': {
    'Real loads sit at the end of a cable or an overhead line, the feeder. The feeder has its own impedance Z f, so the source sees more than the load. This is exactly exercise 1.3.':
      [['The feeder has', '@write'], ['so the source', '@write:2'], ['exercise', '@done:2']],
    // shortcut: the feeder is not pointed at — its label "feeder Zf = Rf + jXf" fails check-cues (it splits labels after dropping spaces), though 'fig:Zf' works in the app
    'The source drives one current I through the feeder and the load in series.':
      [['The source', 'fig:source#1'], ['one current', 'fig:I'], ['and the load', 'fig:load'], ['The source drives', '@draw']],
    'The recipe has three steps: find the current I, then the power at the source, S s, then the power at the load, P L and Q L.':
      [['find the current', 'I'], ['power at the source', 'Ss'], ['power at the load', ['PL', 'QL']], ['find the current', '@write:2'], ['power at the load', '@done:2']],
    'You will need polar form: magnitude from Pythagoras, angle from the arctangent. Division divides the magnitudes and subtracts the angles. And a peak value becomes rms by dividing by root 2.':
      [['Division divides', '@write:2'], ['by root 2', '@done:2']],
    'Step one. The source voltage v is 339.4 volts times cos of 314 t. Phasors are rms, so divide the amplitude by root 2.':
      [['339.4 volts times cos of 314 t', 'v'], ['Phasors are', '@done:1']],
    'The amplitude 339.4 moves into a fraction over root 2, at angle 0 degrees.':
      [['amplitude 339.4', '339.4'], ['over root 2', '2']],
    'Feeder and load carry the same current I, so they are in series and their impedances add: the feeder impedance Z f plus the load impedance Z L.':
      [['impedances add', ['Zf', 'ZL']]],
    '0.5 plus j 2 takes the place of the feeder impedance Z f.':
      [['0.5 plus j 2', ['0.5', 'j 2']], ['feeder impedance', 'Zf']],
    '11.5 plus j 7 takes the place of the load impedance Z L.':
      [['11.5 plus j 7', ['11.5', 'j 7']], ['load impedance', 'ZL']],
    'Real parts together, imaginary parts together: 12 plus j 9 ohms.':
      [['12 plus j 9', ['12', 'j 9']]],
    "Ohm's law: the current I is equal to the source voltage V s divided by the total impedance Z.":
      [['the current', 'I'], ['source voltage', 'Vs'], ['total impedance', 'Z']],
    'Step two, the source power S s: it is equal to the source voltage V s times the conjugate of the current I.':
      [['the source power', 'Ss'], ['source voltage', 'Vs'], ['conjugate of the current', 'I'], ['Step two', '@done:1'], ['the source power', '@write:2'], ['the current', '@done:2']],
    '240 angle 0 replaces the source voltage V s.':
      [['source voltage', 'Vs']],
    '16 angle minus 36.87 replaces the current I, with its star.':
      [['replaces the current', 'I']],
    'Cos 36.87 is 0.8 and sin 36.87 is 0.6, so the source power S s is 3072 plus j 2304 volt-amperes.':
      [['3072 plus j 2304', ['3072', '2304']]],
    'So the source gives an active power P s of 3072 watts and a reactive power Q s of 2304 var, with a power factor p f s of 0.8 lagging.':
      [['3072 watts', ['Ps', '3072']], ['2304 var', ['Qs', '2304']], ['power factor', 'pfs']],
    'Step three, the load. The load active power P L is equal to the load resistance R L times the current I squared.':
      [['load active power', 'PL'], ['load resistance', 'RL'], ['current I squared', 'I'], ['Step three', '@done:1'], ['load active power', '@write:2'], ['current I squared', '@done:2']],
    '11.5 ohms replaces the load resistance R L.':
      [['11.5 ohms', '11.5'], ['load resistance', 'RL']],
    '16 amps replaces the current I.':
      [['16 amps', '16'], ['replaces the current', 'I']],
    '16 squared is 256, and 11.5 times 256 is 2944 watts.':
      [['2944 watts', '2944']],
    'The load reactive power Q L is equal to the load reactance X L times the current I squared.':
      [['load reactive power', 'QL'], ['load reactance', 'XL'], ['current I squared', 'I']],
    '7 ohms replaces the load reactance X L.':
      [['7 ohms', '7'], ['load reactance', 'XL']],
    '16 amps replaces the current I again.':
      [['16 amps', '16'], ['replaces the current', 'I']],
    '7 times 256 is 1792 var.':
      [['1792 var', '1792']],
    'Pythagoras gives the load apparent power, the magnitude of S L: 3446.5 volt-amperes.':
      [['apparent power', 'SL'], ['3446.5', '3446.5']],
    'And the load power factor p f L is 2944 over 3446.5, which is 0.854 lagging.':
      [['load power factor', 'pfL'], ['0.854', '0.854']],
    'Check the balance. The feeder takes its resistance R f, 0.5 ohms, times 256: 128 watts. And its reactance X f, 2 ohms, times 256: 512 var. Load plus feeder gives exactly the source values, P s and Q s.':
      [['128 watts', '128'], ['512 var', '512'], ['the source values', ['Ps', 'Qs']]],
    'That is the power balance: powers add along the circuit, and the source pays for the feeder too. The source power S s is equal to the feeder power S f plus the load power S L.':
      [['the source pays', 'Ss'], ['the feeder', 'Sf'], ['powers add', '@write:2'], ['the source pays', '@done:2']],
    'Your turn: a capacitive load impedance Z L of 7 minus j 7 ohms, behind a feeder impedance Z f of 1 plus j 1 ohm.':
      [['7 minus j 7', 'ZL'], ['1 plus j 1', 'Zf']],
    'Good. The current I is 20 amps leading by 36.87 degrees, and the load takes an active power P L of 2800 watts and a reactive power Q L of minus 2800 var: a power factor p f L of 0.707 leading.':
      [['The current I is', 'I'], ['the load takes', 'SL'], ['The current I is', '@write'], ['minus 2800', '@done']],
    'Right: 128 watts heat up the feeder resistance R f. Reactances only trade reactive power.':
      [['feeder resistance', 'Rf']],
    'To sum up: the current I from the total impedance Z, the source power S s with the conjugate, and the load power S L from the load resistance R L and the load reactance X L, each times the current I squared. The difference is the feeder.':
      [['total impedance', ['Zf', 'ZL']], ['source power', 'Ss'], ['load power', 'SL'], ['load resistance', 'RL'], ['and the load reactance', 'XL'], ['current I from', ['@done:1', '@write:2']], ['load power', '@done:2']],
  },
  'ee-ac-power/parallel-loads': {
    'A factory has heaters, motors and maybe a capacitor bank, all on the same supply. The utility wants to know the total active power P T, the total current I and the total power factor p f T. This is exercise 2.1.':
      [['the total active power', 'PT'], ['the total current', 'I'], ['the total power factor', 'pfT'], ['The utility wants', '@write'], ['the total active power', '@write:2'], ['the total power factor', '@done:2']],
    'Each load in parallel is given by its active power P and its power factor p f. They all share the same voltage V.':
      [['its active power', ['fig:P₁', 'fig:P₂', 'fig:P₃']], ['its power factor', ['fig:pf₁', 'fig:pf₂', 'fig:pf₃']], ['the same voltage', 'fig:V'], ['Each load', '@draw']],
    'The key idea: active powers add up to the total active power P T, and reactive powers add with their signs to the total reactive power Q T. Power factors do not add.':
      [['active powers add', 'PT'], ['reactive powers add', 'QT'], ['Power factors do not add', 'pfT'], ['The key', '@done:1'], ['active powers add', '@write:2'], ['Power factors do', '@done:2']],
    "So we need each load's reactive power Q from its active power P and power factor p f. Here is the power triangle again: the active power P along the bottom, the reactive power Q up the side for a lagging load, and the apparent power S as the long side, at the angle phi.":
      [['P along the bottom', 'fig:P(W)#1'], ['Q up the side', 'fig:Q>0(var)'], ['S as the long side', 'fig:|S|(VA)#1'], ['the angle phi', 'fig:φ#1'], ['Here is the power triangle', '@draw']],
    'Start from the triangle: the active power P is equal to the apparent power S times cos phi. Divide both sides by cos phi.':
      [['by cos phi', 'φ'], ['active power P is equal', '@done:1'], ['Divide both', '@done:2']],
    'cos phi leaves the right side and drops under the active power P on the left.':
      [['cos phi leaves', 'φ'], ['under the active power', 'P']],
    'The other side of the triangle: the reactive power Q is equal to the apparent power S times sin phi. Substitute the apparent power S.':
      [['reactive power Q is equal to the apparent power S times sin phi', 'Q'], ['Substitute the apparent power', 'S']],
    'The active power P over cos phi slides in where the apparent power S was.':
      [['active power P over cos phi', ['P', 'φ']], ['where the apparent power S was', 'S']],
    'Sin over cos is tan. So the reactive power Q is equal to the active power P times tan phi, with the angle phi the arc cosine of the power factor p f. Positive for lagging, negative for leading.':
      [['reactive power Q is equal to the active power P times tan phi', 'Q'], ['Positive for lagging', ['fig:lagging(inductive)', 'fig:Q>0(var)']], ['negative for leading', ['fig:leading(capacitive)', 'fig:Q<0']]],
    'With numbers: an active power P of 40 kilowatts at a power factor p f of 0.8 lagging.':
      [['numbers', '@done:1'], ['40 kilowatts', '@write:2'], ['lagging', '@done:2']],
    '40 kilowatts takes the place of the active power P.':
      [['40 kilowatts', '40'], ['place of the active power', 'P']],
    'Tan of 36.87 degrees is 0.75, so the reactive power Q is 30 kilovar.':
      [['is 0.75', '0.75'], ['reactive power Q is 30 kilovar', ['Q', '30']]],
    'Check: 40 and 30 give 50 kilovolt-amperes, and 40 over 50 is 0.8 again.':
      [['50 kilovolt-amperes', '50']],
    'Now three loads on a voltage V of 2400 volts: 12 kilowatts at unity power factor, 18 at 0.6 lagging, and 10 at 0.8 leading.':
      [['0.8 leading', '@done:1']],
    'Load 1 has a power factor p f 1 of 1, angle 0, so no reactive power Q 1 at all.':
      [['no reactive power', 'Q1']],
    'Load 2: the arc cosine of 0.6 is 53.13 degrees, its tan is 4 thirds, so the reactive power of load 2, Q 2, is 24 kilovar.':
      [['arc cosine of 0.6', '0.6'], ['reactive power of load 2, Q 2, is 24 kilovar', ['Q2', '24']]],
    'Load 3 is leading, so its reactive power Q 3 is negative: minus 10 times 0.75, minus 7.5 kilovar.':
      [['its reactive power Q 3 is negative', 'Q3'], ['minus 7.5 kilovar', '7.5']],
    'Add the active powers: the total active power P T is 40 kilowatts.':
      [['active powers', 'PT'], ['40 kilowatts', '40']],
    'Add the reactive powers with their signs: the total reactive power Q T is 0 plus 24 minus 7.5, which is 16.5 kilovar.':
      [['reactive powers', 'QT'], ['16.5 kilovar', '16.5']],
    'The total apparent power S T comes from the totals: the square root of 40 squared plus 16.5 squared, 43.27 kilovolt-amperes.':
      [['apparent power', 'ST'], ['43.27 kilovolt-amperes', '43.27']],
    'The total power factor p f T is 40 over 43.27, 0.924 lagging.':
      [['total power factor', 'pfT'], ['0.924 lagging', '0.924']],
    'For the current I: the total apparent power S T is equal to the voltage V times the current I. Divide both sides by the voltage V.':
      [['apparent power', 'ST'], ['voltage V times the current I', 'V I']],
    'The voltage V leaves the right side and goes under the total apparent power S T on the left.':
      [['voltage V leaves', 'V']],
    '43270 over 2400 is 18.03 amps.':
      [['18.03 amps', '18.03']],
    'And one warning: never average power factors, p f 1 to p f 3, and never add apparent powers, S 1 to S 3. Go through the total active power P T and the total reactive power Q T.':
      [['average power factors', ['pf1', 'pf2', 'pf3']], ['add apparent powers', ['S1', 'S2', 'S3']], ['And one', '@done:1'], ['warning', '@write:2'], ['apparent powers', '@done:2']],
    'Well done. The total reactive power Q T is 14 kilovar, the total apparent power S T is 24.4 kilovolt-amperes, the total power factor p f T is 0.819 lagging, and the current I is 24.4 amps.':
      [['total reactive power Q T is 14 kilovar', ['QT', '14']], ['apparent power S T is 24.4', ['ST', '24.41']], ['power factor p f T is 0.819', ['pfT', '0.819']], ['the current', 'I'], ['and the current', '@done']],
    'To sum up: for each load, the reactive power Q is the active power P times tan phi. Add the active powers to get P T, and add the reactive powers to get Q T. Then the total apparent power S T, the total power factor p f T and the current I come from those totals.':
      [['Add the active powers', 'PT'], ['add the reactive powers', 'QT'], ['Then the total apparent power S T', 'ST'], ['the current', 'I'], ['To sum up', '@done:1'], ['reactive power Q is the active power P', '@write:2'], ['Then the total apparent power S T', '@done:2']],
  },
};
