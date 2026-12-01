// Pre-scripted lecture highlights for pe-l4 (format: js/content/cues.js).
export default {
  'pe-l4/chopper': {
    'Welcome to DC-DC converters. Electric cars, phones and laptops, spacecraft and DC microgrids all need one DC voltage turned into another, for example 24 volts down to 5 volts. That is stepping down.':
      [['24 volts down', '24'], ['to 5 volts', '5'], ['Welcome', '@write'], ['That is stepping down', '@done']],
    'Or 12 volts up to 48 volts: stepping up. The same family of circuits does both.':
      [['Or 12 volts', '12'], ['48 volts', '48'], ['The same family', '@done']],
    'First a quick recap of the parts inside. Two storage components: the capacitor C stores energy in its electric field, and the inductor L in its magnetic field. Two switching components: the diode D and the transistor switch S.':
      [['First a quick recap', '@draw'], ['the capacitor C', 'fig:C'], ['the inductor L', 'fig:L'], ['the diode D', 'fig:D'], ['transistor switch S', 'fig:S']],
    'Their laws. The capacitor voltage v is equal to one over the capacitance C, times the integral of the current i with respect to time. The inductor voltage v is equal to the inductance L, times the derivative of the current i with respect to time t.':
      [['Their laws', '@write'], ['the capacitance C', 'C'], ['the inductance L', 'L'], ['with respect to time t', '@done']],
    'The diode D blocks current in the reverse direction on its own, without being told. The transistor S is the switch you control: you decide when it conducts.':
      [['The diode D', '@write'], ['you decide', '@done']],
    'And the circuit laws for the whole lecture. Ohm\'s law: the voltage V is equal to the current I times the resistance R. Kirchhoff\'s current law: the currents i k into a node add up to zero. Kirchhoff\'s voltage law: the voltages v k around a loop add up to zero.':
      [['Ohm\'s law', '@write'], ['the voltage V', 'V'], ['the current I', 'I'], ['the resistance R', 'R'], ['the currents i k', 'ik'], ['the voltages v k', 'vk'], ['around a loop', '@done']],
    'Now the working principle. Converting one DC voltage into another needs a switching device. Put a switch S between a source and a load resistor R. While S is on, the load sees the full source voltage V s; while S is off, it sees zero.':
      [['Now the working principle', '@draw'], ['a switch S', 'fig:S'], ['load resistor R', 'fig:R'], ['source voltage V s', 'fig:Vs']],
    'The duty cycle D is the on-time t on divided by the switching period T s: the fraction of each period the switch is on. It is always between 0 and 1.':
      [['The duty cycle D', 'D'], ['the on-time t on', 'ton'], ['switching period T s', 'Ts'], ['between 0 and 1', '@done']],
    'The switching frequency f s is one over the switching period T s: how fast the switch toggles, tens of thousands of times a second.':
      [['The switching frequency f s', 'fs'], ['the switching period T s', 'Ts'], ['how fast', '@done']],
    'The average output voltage V o is the area under v o over one period, divided by the period T s. Split that area at D T s, where the switch changes state: an on-piece of height V s, and an off-piece of height zero.':
      [['The average output voltage V o', 'Vo'], ['divided by the period T s', 'Ts'], ['height V s', 'Vs'], ['The average', '@write'], ['Split that area', '@done']],
    'Each piece is a rectangle, so its area is height times width. The on-piece is the source voltage V s times the on-time D T s. The off-piece has height zero, so its area is zero.':
      [['the source voltage V s', 'Vs'], ['the on-time D T s', 'D Ts']],
    'One over T s, times something, is that something divided by T s. Write it as a single fraction.':
      [['One over T s', 'Ts']],
    'The period T s on top and the period T s underneath divide to 1. What is left: the average output voltage V o is equal to the duty cycle D times the source voltage V s.':
      [['The period T s on top', 'Ts'], ['output voltage V o', 'Vo'], ['the duty cycle D', 'D'], ['source voltage V s', 'Vs']],
    'Now with numbers: a source voltage V s of 24 volts, chopped at a duty cycle D of 0.4. Put each value into the formula.':
      [['24 volts', '24'], ['duty cycle D of 0.4', '0.4'], ['Now with numbers', '@write'], ['Put each value', '@done']],
    '0.4 times 24 is 9.6 volts. The switch is on 40 percent of the time, so the load sees 40 percent of 24 volts.':
      [['is 9.6 volts', '9.6']],
    'Check it: the duty cycle D is the output voltage V o divided by the source voltage V s, and 9.6 over 24 is 0.4.':
      [['the output voltage V o', 'Vo'], ['the source voltage V s', 'Vs'], ['is 0.4', '0.4']],
    'But the average is not the whole story. The real output v o is the DC value V o plus a ripple Delta v that jumps up and down. That is the issue with this simple model.':
      [['The real output v o', 'vo'], ['the DC value V o', 'Vo'], ['a ripple Delta v', 'Δ v'], ['But the average', '@write'], ['jumps up and down', '@done']],
    'The buck-boost can do either: the inductor sits across the middle, and the output comes out inverted.':
      [['The buck-boost', '@draw'], ['the inductor sits', 'fig:L']],
    'Where you meet them: a buck in a phone charger, a processor supply or a car\'s onboard electronics. A boost in a power bank, an electric-vehicle battery system or a solar plant. A buck-boost in battery storage, which charges as a buck and discharges as a boost, and in a UPS.':
      [['Where you meet them', '@write'], ['and in a UPS', '@done']],
    'To sum up: a switch chops the DC voltage, the duty cycle D sets the average, and the average output voltage V o is equal to D times the source voltage V s. An L C filter keeps that average and removes the pulses.':
      [['the duty cycle D sets', 'D'], ['output voltage V o', 'Vo'], ['source voltage V s', 'Vs'], ['To sum up', '@write'], ['An L C filter', '@done']],
  },
  'pe-l4/balance': {
    'A real converter has an inductor and a capacitor inside. To analyse it you need just two rules, and this lesson derives them: volt-second balance for the inductor, and amp-second balance for the capacitor.':
      [['you need just two rules', '@write'], ['for the capacitor', '@done']],
    'After the transient the waveform still ripples between an upper and a lower limit, because the transistor keeps switching. But every period repeats: the voltage v one period T s later is the same as now.':
      [['After the transient', '@write'], ['the voltage v one period', 'v'], ['the same as now', '@done']],
    'Second, the small-ripple approximation. The ripple Delta v is small next to the average V, so the voltage v is treated as its average V.':
      [['The ripple Delta v', 'Δ v'], ['the average V', 'V'], ['Second', '@write'], ['treated as its average V', '@done']],
    'The same for the inductor current: i L is treated as its average I L inside each interval. That turns every integral into a rectangle: height times width.':
      [['The same for', '@write'], ['average I L', 'IL'], ['inside each interval', '@done']],
    'Now the first rule. Start from the inductor law: the inductor voltage v L is equal to the inductance L times the derivative of the inductor current i L with respect to time. Divide both sides by the inductance L.':
      [['the inductor voltage v L', 'vL'], ['the inductance L times', 'L'], ['inductor current i L', 'iL'], ['Now the first rule', '@write']],
    'Integrate both sides over one period, from zero to T s. Doing the same to both sides keeps them equal.':
      [['from zero to T s', 'Ts']],
    'On the left you integrate a derivative. That gives the total change: the inductor current i L at the end of the period minus i L at the start.':
      [['the inductor current i L at the end', 'iL']],
    'Multiply both sides by the inductance L. Zero times L is still zero, and the one over L disappears. That is volt-second balance: the area under the inductor voltage v L over one period is zero.':
      [['inductor voltage v L over one period', 'vL']],
    'Exercise 3 says the same with magnetic flux. The flux change Delta phi on while the inductor charges, plus the flux change Delta phi off while it discharges, is zero.':
      [['Delta phi on', 'ϕON'], ['Delta phi off', 'ϕOFF'], ['Exercise 3 says', '@write'], ['is zero', '@done']],
    'The inductor voltage is the rate of change of the flux, so each flux change is an inductor voltage times how long it lasts: v L on times Delta t on, plus v L off times Delta t off, is equal to zero. That is equation 1 of the exercise.':
      [['each flux change', '@write'], ['v L on times', 'vL,ON'], ['Delta t on', 'tON'], ['v L off times', 'vL,OFF'], ['Delta t off', 'tOFF'], ['is equal to zero', '@done']],
    'The capacitor gives the second rule, by exactly the same steps. Its law: the capacitor current i C is equal to the capacitance C times the derivative of the capacitor voltage v C with respect to time. Divide both sides by the capacitance C.':
      [['the capacitor current i C', 'iC'], ['the capacitance C times', 'C'], ['capacitor voltage v C', 'vC'], ['The capacitor gives', '@write']],
    'The integral of a derivative is the total change: the capacitor voltage v C at the end of the period minus v C at the start.':
      [['the capacitor voltage v C at the end', 'vC']],
    'In steady state the capacitor voltage v C repeats, so that change is zero.':
      [['capacitor voltage v C repeats', 'vC']],
    'Multiply both sides by the capacitance C. That is amp-second balance: the average capacitor current i C over one period is zero.':
      [['average capacitor current i C', 'iC']],
    'Exercise 3 says it with charge: the net charge Delta Q into the capacitor over one cycle, the integral of the capacitor current i C over the period T, is zero.':
      [['net charge Delta Q', 'Δ Qcycle'], ['capacitor current i C', 'iC'], ['Exercise 3 says', '@write'], ['is zero', '@done']],
    'Divide by the period T, and the average capacitor current I C is zero.':
      [['the average capacitor current I C', 'IC'], ['is zero', '@done']],
    'Together they give a four-step recipe for any converter. One: draw the on and off circuits. Two: write KVL and KCL for each. Three: volt-second balance gives the voltage ratio. Four: amp-second balance gives the current ratio.':
      [['four-step recipe', '@write'], ['the current ratio', '@done']],
    'To sum up: in steady state, the inductor voltage v L and the capacitor current i C both average to zero over one period.':
      [['the inductor voltage v L', 'vL'], ['the capacitor current i C', 'iC'], ['To sum up', '@write'], ['over one period', '@done']],
  },
  'pe-l4/buck': {
    'The buck converter steps a DC voltage down: 12 volts to 5 volts for a phone, 48 volts to 12 in a car. It is the first circuit of Exercise 3, and this lesson is its question 1.':
      [['The buck converter', '@write'], ['for a phone', '@done']],
    'Here is the circuit. The source voltage V s on the left, then the switch S, the diode D across the switch node, the inductor L with its voltage v L, the capacitor C, and the load R with the output voltage V.':
      [['Here is the circuit', '@draw'], ['source voltage V s', 'fig:Vs'], ['the switch S', 'fig:S'], ['the diode D', 'fig:D'], ['the inductor L', 'fig:L'], ['its voltage v L', 'fig:vL'], ['the capacitor C', 'fig:C'], ['the load R', 'fig:R'], ['output voltage V', 'fig:V']],
    'Exercise 3 calls the switching period T and the on-time of the switch t 1. The duty cycle D is the on-time t 1 divided by the period T. The slides write the output voltage as V o; the exercise just writes V.':
      [['Exercise 3 calls', '@write'], ['switch t 1', 't1'], ['The duty cycle D', 'D'], ['the output voltage as V o', 'Vo'], ['The slides write', '@done']],
    'Step 1 of the recipe: the state circuits. Switch on. Current flows from the source V s through the switch S and the inductor L into the capacitor C and the load R, and back: the highlighted loop. The diode D is reverse biased, so it is off.':
      [['Step 1 of the recipe', '@draw'], ['from the source V s', 'fig:Vs'], ['the switch S', 'fig:S'], ['the inductor L', 'fig:L'], ['the capacitor C', 'fig:C'], ['the load R', 'fig:R'], ['The diode D', 'fig:D']],
    'Switch off. The inductor current i L cannot stop suddenly, so it forces the diode D on and keeps flowing: diode, inductor, capacitor and load, and back. The source V s is cut off.':
      [['Switch off', '@draw'], ['The inductor current i L', 'fig:iL#2'], ['the diode D on', 'fig:D#2'], ['The source V s', 'fig:Vs#2']],
    'Step 2: KVL around each loop. On state, walk round from the source: plus the source voltage V s, minus the inductor voltage v L, minus the output voltage V, is equal to zero. Add the inductor voltage v L to both sides.':
      [['the source voltage V s', 'Vs'], ['the inductor voltage v L', 'vL'], ['the output voltage V', 'V'], ['Step 2', '@write']],
    'The exercise wants the inductor voltage v L on the left, so read the equation from right to left.':
      [['the inductor voltage v L on the left', 'vL']],
    'Off state: the source is cut off, and the conducting diode is a short of zero volts. Minus the inductor voltage v L, minus the output voltage V, is equal to zero. Add v L to both sides.':
      [['Minus the inductor voltage v L', 'vL'], ['the output voltage V', 'V']],
    'Swap the sides again: the off-state inductor voltage v L is minus the output voltage V.':
      [['inductor voltage v L', 'vL'], ['the output voltage V', 'V']],
    'With the exercise numbers, a source voltage V s of 12 volts and an output voltage V of 5 volts: the on-state inductor voltage v L on is 12 minus 5, which is 7 volts.':
      [['With the exercise numbers', '@write'], ['inductor voltage v L on', 'vL,ON'], ['which is 7 volts', '7']],
    'And the off-state inductor voltage v L off is minus 5 volts: the inductor voltage reverses.':
      [['off-state inductor voltage v L off', 'vL,OFF'], ['the inductor voltage reverses', '@done']],
    'The area above zero must equal the area below: 7 times the on-time t 1 is equal to 5 times the off-time, T minus t 1. A tall thin rectangle balances a short wide one.':
      [['The area above zero', '@write'], ['7 times the on-time t 1', 't1'], ['short wide one', '@done']],
    'Now in symbols, as the exercise does it. Equation 1: the on-state inductor voltage times the on-time, plus the off-state inductor voltage times the off-time, is equal to zero. Substitute the heights and the widths.':
      [['Equation 1', '@write'], ['the on-state inductor voltage', 'vL,ON'], ['times the on-time', 'tON'], ['the off-state inductor voltage', 'vL,OFF'], ['times the off-time', 'tOFF'], ['the heights and the widths', '@done']],
    'Adding a negative is subtracting: plus minus the output voltage V is written minus V.':
      [['minus the output voltage V', 'V']],
    'Multiply the on-time t 1 into the first bracket.':
      [['the on-time t 1', 't1']],
    'Now multiply minus the output voltage V into the bracket T minus t 1. Watch the signs.':
      [['minus the output voltage V', 'V']],
    'Add T times V to both sides.':
      [['T times V', 'T V']],
    'Divide both sides by the period T. On the right, T V divided by T is just V.':
      [['by the period T', 'T']],
    'Swap the sides. That is equation 2 of the exercise: the output voltage V is equal to the on-time t 1 times the source voltage V s, divided by the period T.':
      [['the output voltage V is equal', 'V'], ['the on-time t 1', 't1'], ['the source voltage V s', 'Vs'], ['by the period T', 'T']],
    'The on-time t 1 divided by the period T is the duty cycle D.':
      [['The on-time t 1', 't1'], ['the duty cycle D', 'D']],
    'So the output voltage V is equal to the duty cycle D times the source voltage V s: the slides\' buck conversion ratio. D is at most 1, so V never exceeds V s: step down.':
      [['the output voltage V is equal', 'V'], ['the duty cycle D', 'D'], ['source voltage V s', 'Vs']],
    'Exercise 3, question 1 d: a period T of 100 microseconds, a source voltage V s of 12 volts, and we want an output voltage V of 5 volts. What on-time t 1? Put the values into equation 2.':
      [['question 1 d', '@done:1'], ['microseconds, a source', '@done:2'], ['of 12 volts', '12'], ['of 5 volts', '5'], ['What on-time t 1', 't1'], ['Put the values', '@done']],
    'The on-time t 1 is stuck in a fraction. Multiply both sides by 100 microseconds.':
      [['by 100 microseconds', '100']],
    '100 microseconds times 5 is 500 microseconds.':
      [['is 500 microseconds', '500']],
    'Divide both sides by 12.':
      [['Divide both sides by 12', '12']],
    '500 divided by 12 is 41.67 microseconds. That is the on-time t 1.':
      [['is 41.67 microseconds', '41.67'], ['the on-time t 1', 't1']],
    'Check: 41.67 times 12, divided by 100, gives back 5 volts.':
      [['Check: 41.67', '41.67'], ['gives back 5 volts', '5.0']],
    'As a duty cycle D: 41.67 over 100, about 0.42.':
      [['As a duty cycle D', '@write'], ['about 0.42', '@done']],
    'To sum up the buck: KVL gives the inductor voltage v L in each state, V s minus V while on and minus V while off. Volt-second balance then gives the output voltage V: the on-time t 1 over the period T, times the source voltage V s, which is D times V s.':
      [['V s minus V while on', 'vL,ON'], ['minus V while off', 'vL,OFF'], ['the on-time t 1', 't1'], ['which is D times V s', 'D'], ['To sum up', '@write'], ['Volt-second balance then', '@done']],
  },
  'pe-l4/buck-current': {
    'Question 2 of Exercise 3 asks about the currents in the buck converter: how big is the average inductor current I L?':
      [['Question 2 of Exercise 3', '@write'], ['average inductor current I L', 'IL']],
    'Here is the circuit with the currents labelled. The inductor current i L flows into the output node, and there it splits into the capacitor current i C and the load current i. The output voltage is v.':
      [['Here is the circuit', '@draw'], ['The inductor current i L', 'fig:iL'], ['the capacitor current i C', 'fig:iC'], ['the load current i', 'fig:i'], ['The output voltage is v', 'fig:v']],
    'KCL at the output node: the inductor current i L is equal to the capacitor current i C plus the load current i. By Ohm\'s law the load current i is the output voltage v divided by the load resistance R.':
      [['the inductor current i L', 'iL'], ['the capacitor current i C', 'iC'], ['the load current i.', 'i'], ['the output voltage v', 'v'], ['load resistance R', 'R'], ['KCL at the output node', '@write']],
    'In both states the node looks the same: the inductor feeds the capacitor and the load. So the same equation holds in the on state and in the off state.':
      [['In both states', '@write'], ['in the off state', '@done']],
    'In steady state the capacitor ends each cycle with the charge it started with, so the shaded area under the capacitor current i C over one period is zero: charge balance.':
      [['In steady state', '@write'], ['capacitor current i C', 'iC'], ['charge balance', '@done']],
    'Now the average inductor current I L: one over the period T, times the integral of the inductor current i L over one period. Split the integral at the on-time t 1, where the switch changes state.':
      [['average inductor current I L', 'IL'], ['over the period T', 'T'], ['inductor current i L', 'iL'], ['Now the average', '@write']],
    'Substitute KCL in each state: the inductor current i L is the capacitor current i C plus v over R, in both pieces.':
      [['the capacitor current i C', 'iC']],
    'Charge balance: the integral of the capacitor current i C over one period is zero.':
      [['capacitor current i C', 'iC']],
    'Small-ripple approximation: the output voltage v is treated as its average V, a constant.':
      [['output voltage v', 'v'], ['its average V', 'V']],
    'The integral of d t from zero to T is the integral of 1: a rectangle of height 1 and width T. So it is the period T.':
      [['the period T', 'T']],
    'The period T on top and the period T below cancel. The average inductor current I L is equal to the output voltage V divided by the load resistance R.':
      [['The period T on top', 'T'], ['average inductor current I L', 'IL'], ['the output voltage V', 'V'], ['load resistance R', 'R']],
    'And V over R is the average load current I o. In a buck the inductor carries the whole load current; the capacitor carries only the ripple.':
      [['average load current I o', 'Io'], ['the inductor carries', '@done']],
    'Exercise 3 numbers: an output voltage V of 5 volts and a load resistance R of 10 ohms. The switching frequency of 50 kilohertz does not appear in the answer.':
      [['Exercise 3 numbers', '@write'], ['an output voltage', '@done:2'], ['5 volts', '5'], ['10 ohms', '10'], ['The switching frequency', '@done']],
    '5 divided by 10 is 0.5 amps.':
      [['is 0.5 amps', '0.5']],
    'Check: 0.5 amps times 10 ohms gives back the 5 volts of the output voltage V.':
      [['Check: 0.5 amps', '0.5'], ['the output voltage V', 'V']],
    'The slides reach the same result with amp-second balance, written with the duty cycle D. The capacitor current is I L minus I o in both states. Substitute it into the two rectangles.':
      [['the duty cycle D', 'D'], ['I L minus', 'IL'], ['I o in both', 'Io'], ['The slides reach', '@write']],
    'Divide both sides by the switching period T s.':
      [['switching period T s', 'Ts']],
    'Inside the square bracket, D plus 1 minus D is just 1, and multiplying by 1 changes nothing.':
      [['D plus 1 minus D', 'D']],
    'Add the load current I o to both sides: the inductor current I L is equal to the load current I o.':
      [['the load current I o', 'Io'], ['the inductor current I L', 'IL']],
    'The slides\' numbers: a 4.8 ohm load on a 9.6 volt output. Ohm\'s law gives the load current I o.':
      [['a 4.8 ohm load', '4.8'], ['9.6 volt output', '9.6'], ['The slides\' numbers', '@write'], ['load current I o', '@done']],
    '9.6 divided by 4.8 is 2 amps.':
      [['is 2 amps', '2']],
    'And the inductor current I L equals the load current I o, so I L is 2 amps as well.':
      [['the inductor current I L', 'IL'], ['the load current I o', 'Io']],
    'To sum up: KCL gives i L equal to i C plus v over R in both states. Charge balance removes the capacitor current, and the average inductor current I L is V over R, the load current.':
      [['i L equal', 'iL'], ['i C plus', 'iC'], ['average inductor current I L', 'IL'], ['To sum up', '@write'], ['the load current', '@done']],
  },
  'pe-l4/boost': {
    'The boost converter does the opposite of the buck: it steps a voltage up. In Exercise 3 it charges a 48 volt battery from a solar panel whose voltage wanders between 18 and 36 volts.':
      [['The boost converter', '@write'], ['a 48 volt battery', '@done']],
    'Here is the circuit: the source voltage V s, then the inductor L with its voltage v L, the switch S across the line, the diode D, the capacitor C, and the load, a battery, with the output voltage V.':
      [['Here is the circuit', '@draw'], ['the source voltage V s', 'fig:Vs'], ['the inductor L', 'fig:L'], ['its voltage v L', 'fig:vL'], ['the switch S', 'fig:S'], ['the diode D', 'fig:D'], ['the capacitor C', 'fig:C'], ['the output voltage V', 'fig:V']],
    'Step 1, switch on. The closed switch S puts the inductor L straight across the source, so the source charges the inductor: the blue loop. The diode D blocks, so the capacitor C alone feeds the load: the pink loop.':
      [['Step 1, switch on', '@draw'], ['closed switch S', 'fig:S#2'], ['the inductor L', 'fig:L#2'], ['The diode D', 'fig:D#2'], ['the capacitor C', 'fig:C#2']],
    'Switch off. Now the source and the inductor are in series, pushing current through the diode D into the capacitor and the load. Their voltages add up: that is where the step-up comes from.':
      [['Switch off', '@draw'], ['the diode D', 'fig:D#3']],
    'Step 2, KVL. On state, around source, inductor and switch: plus the source voltage V s, minus the inductor voltage v L, is equal to zero. Add v L to both sides.':
      [['the source voltage V s', 'Vs'], ['the inductor voltage v L', 'vL'], ['Step 2', '@write']],
    'Off state, around source, inductor, diode and output: plus V s, minus v L, minus the output voltage V, is equal to zero. Add v L to both sides. So the off-state inductor voltage v L is V s minus V, which is negative, because V is bigger than V s.':
      [['minus the output voltage V', 'V'], ['off-state inductor voltage v L', 'vL']],
    'Now in symbols. The on-height times D T s, plus the off-height times 1 minus D, times T s, is equal to zero. Substitute the boost heights.':
      [['Now in symbols', '@write'], ['D T s', 'D Ts']],
    'Divide both sides by the switching period T s.':
      [['switching period T s', 'Ts']],
    'Add the output voltage V times 1 minus D to both sides.':
      [['the output voltage V times', 'V']],
    'Divide both sides by V s, and read it with V first. The boost conversion ratio, V over V s, is 1 over 1 minus D. Since 1 minus D is at most 1, the output is never below the input: step up.':
      [['with V first', 'V']],
    'The slides\' example: a source voltage V s of 24 volts at a duty cycle D of 0.5. Put the values into V equals V s over 1 minus D.':
      [['The slides\' example', '@write'], ['of 24 volts', '24'], ['of 0.5', '0.5'], ['Put the values', '@done']],
    '24 divided by 0.5 is 48 volts: a half duty cycle doubles the voltage.':
      [['is 48 volts', '48']],
    'Exercise 3 asks the other way round: which duty cycle D gives the output voltage V? Start from the conversion ratio and multiply both sides by 1 minus D.':
      [['which duty cycle D', 'D'], ['the output voltage V', 'V'], ['Exercise 3 asks', '@write']],
    'Multiply both sides by V s over V. On the left, V over V s times V s over V is 1.':
      [['V s over V', 'Vs']],
    'Add the duty cycle D to both sides.':
      [['the duty cycle D', 'D']],
    'Swap the sides: the duty cycle D is equal to 1 minus the source voltage V s divided by the output voltage V. The smaller the source voltage, the bigger the duty cycle.':
      [['the duty cycle D is equal', 'D'], ['the source voltage V s', 'Vs'], ['the output voltage V', 'V']],
    'Exercise 3, question 3 b: the source voltage V s goes from 18 to 36 volts, and the battery voltage V is 48 volts. The smallest source voltage needs the largest duty cycle. Put in 18 volts and 48 volts.':
      [['question 3 b', '@done:1'], ['18 to 36 volts', '18'], ['is 48 volts', '48'], ['Put in 18 volts', '@done']],
    '18 divided by 48 is 0.375.':
      [['is 0.375', '0.375']],
    '1 minus 0.375 is 0.625: the largest duty cycle, D max.':
      [['is 0.625', '0.625']],
    'Now the largest source voltage, 36 volts, for the smallest duty cycle.':
      [['36 volts', '36']],
    '36 divided by 48 is 0.75.':
      [['is 0.75', '0.75']],
    '1 minus 0.75 is 0.25: the smallest duty cycle, D min. So the duty cycle runs from 0.25 to 0.625.':
      [['is 0.25', '0.25']],
    'To sum up the boost: the inductor voltage v L is V s while on and V s minus V while off. Volt-second balance gives the conversion ratio, 1 over 1 minus D, and solved for the duty cycle, D is 1 minus V s over V.':
      [['To sum up the boost', '@write'], ['and solved for the duty cycle', '@done']],
  },
  'pe-l4/boost-current': {
    'The boost steps the voltage up, so the current must go down: an ideal converter puts out the power it takes in. Step 4 of the recipe, amp-second balance, tells by how much.':
      [['The boost steps', '@write'], ['tells by how much', '@done']],
    'Switch on: the diode D blocks, so nothing flows into the output node, and the capacitor C alone feeds the load: the pink loop.':
      [['Switch on', '@draw'], ['the diode D', 'fig:D'], ['the capacitor C', 'fig:C']],
    'Switch off: the inductor current flows through the diode D into the output node, charging the capacitor C and feeding the load.':
      [['Switch off', '@draw'], ['the diode D', 'fig:D#2'], ['the capacitor C', 'fig:C#2']],
    'KCL at the output node, switch on. Nothing flows in, so zero is equal to the capacitor current i C plus the load current i o. Subtract i o from both sides.':
      [['the capacitor current i C', 'iC'], ['the load current i o', 'io'], ['KCL at the output node', '@write']],
    'So the on-state capacitor current is minus I o. Switch off: the inductor current i L flows in. Subtract the load current i o from both sides again: the off-state capacitor current is I L minus I o.':
      [['the inductor current i L', 'iL']],
    'Amp-second balance: the two capacitor-current rectangles add up to zero. Substitute minus the load current I o while on, and the inductor current I L minus I o while off.':
      [['the load current I o', 'Io'], ['the inductor current I L', 'IL'], ['Amp-second balance', '@write']],
    'Divide both sides by the switching period T s.':
      [['switching period T s', 'Ts']],
    'Divide both sides by the load current I o to get the ratio. The inductor current, which is also the input current, is bigger than the load current by the same factor the voltage is boosted.':
      [['the load current I o', 'Io']],
    'Numbers: the slides\' boost, 24 volts in and 48 volts out at a duty cycle D of 0.5, with a 24 ohm load. Ohm\'s law gives the load current I o: 48 over 24 is 2 amps. Put the values in.':
      [['Numbers', '@write'], ['duty cycle D of 0.5', '0.5'], ['is 2 amps', '2'], ['Put the values in', '@done']],
    '2 divided by 0.5 is 4 amps: the inductor current I L.':
      [['is 4 amps', '4']],
    'To sum up: the capacitor current is minus I o while on and I L minus I o while off, and amp-second balance gives the current ratio I L over I o, equal to 1 over 1 minus D.':
      [['the current ratio I L over I o', 'IL'], ['To sum up', '@write'], ['equal to 1 over 1 minus D', '@done']],
  },
  'pe-l4/ripple': {
    'Three more results that are not on the slides but come up in design problems: the source current, the power balance, and the size of the inductor current ripple.':
      [['Three more results', '@write'], ['inductor current ripple', '@done']],
    'Its average is the pulse height times the fraction of the time it flows: the average source current I s is equal to the duty cycle D times the inductor current I L. Here, 0.4 times 3 is 1.2 amps.':
      [['the average source current I s', 'Is'], ['the inductor current I L', 'IL']],
    'Now the power check. The input power P in is the source voltage V s times the source current I s. Substitute I s equals D times I L.':
      [['The input power P in', 'Pin'], ['the source voltage V s', 'Vs'], ['the source current I s', 'Is'], ['Now the power check', '@write']],
    'For the output power P out, use the two buck results: the output voltage V o is D times V s, and the load current I o is I L.':
      [['the output power P out', 'Pout'], ['the output voltage V o', 'Vo'], ['the load current I o', 'Io']],
    'Numbers: a source voltage V s of 24 volts, a duty cycle D of 0.4, and an inductor current I L of 2 amps.':
      [['Numbers', '@write'], ['of 2 amps', '@done']],
    '24 times 0.4 is 9.6, and times 2 is 19.2 watts.':
      [['is 19.2 watts', '19.2']],
    'Divide the inductor law by the inductance L: the slope of the inductor current is the inductor voltage v L divided by L.':
      [['the inductance L', 'L'], ['the inductor voltage v L', 'vL'], ['Divide the inductor law', '@write']],
    'During the on-time, the inductor voltage v L is V s minus V o, a constant. So the current rises along a straight line.':
      [['the inductor voltage v L', 'vL']],
    'For a straight line, the change is slope times time, and the on-time lasts D T s.':
      [['D T s', 'D Ts']],
    'Write it as one fraction. A bigger inductance L, or a higher switching frequency, gives a smaller ripple Delta i L.':
      [['ripple Delta i L', 'Δ iL']],
    'Numbers: 100 kilohertz, so the switching period T s is 10 microseconds, and an inductance L of 100 microhenries. Put the values in.':
      [['Numbers', '@write'], ['Put the values in', '@done']],
    '24 minus 9.6 is 14.4.':
      [['is 14.4', '14.4']],
    '14.4 times 0.4 is 5.76, times 10 is 57.6, and divided by 100 is 0.576 amps.':
      [['is 0.576 amps', '0.576']],
    'The boost power check. The output power P out is the output voltage V o times the load current I o. Substitute the boost gain for V o.':
      [['The output power P out', 'Pout'], ['the output voltage V o', 'Vo'], ['the load current I o', 'Io'], ['The boost power check', '@write']],
    'Substitute the current result for the load current I o.':
      [['the load current I o', 'Io']],
    'Numbers: the 24 to 48 volt boost, with 4 amps through the inductor.':
      [['Numbers', '@write'], ['4 amps', '@done']],
    '24 times 4 is 96 watts.':
      [['is 96 watts', '96']],
    'To sum up: the buck source current I s is D times I L, an ideal converter puts out the power it takes in, and the ripple Delta i L is V s minus V o, times D T s, over L.':
      [['source current I s', 'Is'], ['ripple Delta i L', 'Δ iL'], ['To sum up', '@write'], ['over L', '@done']],
  },
  'pe-l4/explorer': {
    'In practice the losses limit the boost: real boost converters keep the duty cycle D well below 0.9.':
      [['In practice', '@write'], ['well below 0.9', '@done']],
    'Finally the third converter, the buck-boost. Here is its circuit: the switch S, then the inductor L down to ground, and a diode D facing back towards the switch node. The output voltage V o comes out inverted, minus on top.':
      [['Here is its circuit', '@draw'], ['the switch S', 'fig:S'], ['the inductor L', 'fig:L'], ['a diode D', 'fig:D'], ['output voltage V o', 'fig:Vo']],
    'When the switch is on, the inductor sits across the source; when it is off, across the output. Substitute those heights: v L on is V s, and v L off is V o.':
      [['is V s', 'Vs'], ['is V o', 'Vo']],
    'Divide both sides by the switching period T s.':
      [['switching period T s', 'Ts']],
    'Subtract V s times D from both sides.':
      [['Subtract V s times D', 'Vs']],
    'Numbers: a source voltage V s of 12 volts at a duty cycle D of 0.6.':
      [['Numbers', '@write'], ['of 12 volts', '12'], ['of 0.6', '@done']],
    'Minus 1.5 times 12 is minus 18 volts: boosted, and inverted.':
      [['minus 18 volts', '18']],
    'That is the whole lecture in three gains, all from volt-second balance: D for the buck, 1 over 1 minus D for the boost, and minus D over 1 minus D for the buck-boost.':
      [['That is the whole lecture', '@write'], ['for the buck-boost', '@done']],
  },
};
