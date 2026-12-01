// Pre-scripted lecture highlights for pe-l5 (format: js/content/cues.js).
export default {
  'pe-l5/ac-systems': {
    'Take one phase alone: that is the single-phase supply of a home or an office. The instantaneous voltage v is equal to the peak voltage V m times the sine of omega t.':
      [['Take one', '@write'], ['equal to', '@done'], ['V m', 'Vm'], ['omega', 'ω']],
    'The angular frequency omega is equal to 2 pi times the frequency f, because one cycle is 2 pi radians.':
      [['The angular', '@write'], ['f, because', '@done'], ['omega', 'ω']],
    'Europe and most of Asia run at a frequency f of 50 hertz, the Americas mostly at 60. At 60 hertz, transformers and motors are smaller and lights flicker less; at 50 hertz, transmission losses are slightly lower.':
      [['frequency f', 'f']],
    'A three-phase supply has three such voltages. The phase voltage v b is the same sine as v a, delayed by 120 degrees, and v c is delayed by 240 degrees.':
      [['A three-phase', '@write'], ['delayed by', '@done'], ['120', '120'], ['v c', 'vc'], ['240', '240']],
    'The R M S value V R M S is the D C voltage that heats a resistor equally. Square the voltage v, average the square over one period T, and take the square root.':
      [['The R', '@write'], ['voltage v,', '@done'], ['period T,', 'T']],
    'For a sine wave, the R M S value V R M S is equal to the peak voltage V m divided by the square root of 2. You will derive it yourself in the lesson on R M S values.':
      [['For a', '@write'], ['root of', '@done'], ['V R M S', 'VRMS'], ['V m', 'Vm']],
    'Let us derive it. Start from the definition: the line-to-line voltage v A B is equal to the phase voltage v a minus the phase voltage v b. Put in both sines.':
      [['voltage v a minus', '@done'], ['v a minus', 'va'], ['v b.', 'vb']],
    'Look up the two values: cos 120 degrees is minus one half, and sine 120 degrees is root 3 over 2.':
      [['120', '120']],
    'Sine omega t times minus one half is minus one half sine omega t.':
      [['omega', 'ω']],
    'Multiply the minus V m into the bracket. Minus times minus is plus, so both terms come out positive.':
      [['V m', 'Vm']],
    'V m sine omega t is 1 times V m sine omega t. Write that 1, so you can see what is being added.':
      [['V m', 'Vm'], ['omega', 'ω']],
    'Now take V m sine omega t out of the first two terms: 1 plus one half, times V m sine omega t.':
      [['V m', 'Vm'], ['omega', 'ω']],
    'Now root 3 times the peak voltage V m sits in both terms. Take it out in front of a bracket.':
      [['V m', 'Vm']],
    'That is the angle-sum rule read backwards. So the line-to-line voltage v A B is root 3 times the peak voltage V m, times the sine of omega t plus 30 degrees: taller by root 3, and 30 degrees ahead of phase a.':
      [['v A B', 'vAB'], ['V m,', 'Vm'], ['omega', 'ω']],
    'Now with numbers. The European mains has a phase R M S voltage V R M S of 230 volts. The peak voltage V m is root 2 times that.':
      [['230 volts.', '@done'], ['230', '230'], ['V m', 'Vm']],
    'Root 2 times 230 is 325.3 volts: the peak of every phase.':
      [['230', '230'], ['325.3', '325.3']],
    'The line-to-line peak V L L p k is root 3 times the peak voltage V m.':
      [['V L L p k', 'VLL,pk'], ['V m.', 'Vm']],
    'Root 3 times 325.3 is 563.4 volts.':
      [['325.3', '325.3'], ['563.4', '563.4']],
    'Its R M S value V L L r m s is that peak divided by root 2.':
      [['V L L r m s', 'VLL,rms']],
    '563.4 divided by root 2 is 398.4 volts: the 400 volts of an industrial socket.':
      [['563.4', '563.4'], ['398.4', '398.4'], ['400', '400']],
    'Check with the shortcut: root 3 times the phase R M S voltage of 230 volts gives the same 398.4 volts.':
      [['230', '230'], ['398.4', '398.4']],
    'Last piece of the grid: power. The active power P is equal to the R M S voltage V R M S times the R M S current I R M S times the power factor cos phi. The reactive power Q uses sine phi instead, and the apparent power S has no angle factor at all.':
      [['Last piece', '@write'], ['power factor', '@done'], ['phi.', 'φ'], ['power Q', 'Q'], ['power S', 'S']],
    'Example: a load on 230 volts draws 8 amps at a power factor of 0.8. First the apparent power S: the R M S voltage V R M S times the R M S current I R M S.':
      [['S voltage', '@done'], ['V R M S', 'VRMS'], ['I R M S.', 'IRMS']],
    '230 times 8 is 1840 volt-amperes.':
      [['230', '230'], ['1840', '1840']],
    'The active power P is equal to the apparent power S times the power factor cos phi.':
      [['power P', 'P'], ['power S', 'S'], ['phi.', 'φ']],
    '1840 times 0.8 is 1472 watts.':
      [['1840', '1840'], ['0.8', '0.8'], ['1472', '1472']],
    'The sine of phi follows from the cosine: the square root of 1 minus 0.8 squared is 0.6.':
      [['phi', 'φ'], ['0.8', '0.8'], ['0.6.', '0.6']],
    'So the reactive power Q is 1840 times 0.6, which is 1104 volt-amperes reactive.':
      [['power Q', 'Q'], ['1840', '1840'], ['0.6,', '0.6'], ['1104', '1104']],
    'Check with the power triangle: the active power P squared plus the reactive power Q squared gives the apparent power S squared.':
      [['power P', 'P'], ['power Q', 'Q'], ['power S', 'S']],
    'To sum up: a phase voltage v is the peak voltage V m times sine omega t, the R M S value V R M S is the peak over root 2, and the line-to-line voltage v A B is root 3 times the peak voltage V m, 30 degrees ahead.':
      [['To sum', '@write'], ['2, and', '@done'], ['v A B', 'vAB'], ['V m,', 'Vm']],
  },
  'pe-l5/half-wave': {
    'Your phone charger, an L E D bulb and a battery charger all need D C, but the socket gives AC. A rectifier turns AC power into D C power; the process is called rectification.':
      [['Your phone', '@draw']],
    'Rectifiers are built from switching elements. A diode conducts whenever it is forward biased; you cannot control it. A thyristor, or S C R, also waits for a pulse on its gate. A MOSFET is switched on and off by its gate.':
      [['Rectifiers are', '@draw'], ['S C R,', 'fig:SCR']],
    'Diode rectifiers give a fixed, unregulated output voltage, but they are cheap and popular: single-phase ones in chargers and lighting, three-phase ones in industry and high-voltage D C transmission.':
      [['Diode rectifiers', '@write'], ['chargers and', '@done']],
    'The simplest one is the half-wave rectifier: the source v s, one diode D in series, and the load resistor R.':
      [['The simplest', '@draw'], ['v s,', 'fig:vs'], ['diode D', 'fig:D']],
    'In the positive half-cycle the diode is forward biased, so the current i flows and the output voltage v o follows the source. In the negative half-cycle the diode is reverse biased: no current, and the output is zero. Watch two cycles.':
      [['current i', 'fig:i'], ['output voltage v o', 'fig:vo']],
    'As a formula: the output voltage v is the peak voltage V m times sine omega t for omega t between 0 and pi, and 0 between pi and 2 pi.':
      [['As a', '@write'], ['t between', '@done']],
    'The average voltage V avg is the area under the output over one period T, divided by that period T.':
      [['The average', '@write'], ['one period', '@done'], ['period T,', 'T']],
    'Let us compute it. Measure time by the angle omega t: one period T is then 2 pi radians, so divide by 2 pi and integrate from 0 to 2 pi.':
      [['so divide', '@done']],
    'Put in the output on each half: the peak voltage V m times sine omega t while the diode conducts, and 0 while it blocks.':
      [['V m', 'Vm'], ['omega', 'ω']],
    'The peak voltage V m is a constant. Pull it out of the integral.':
      [['V m', 'Vm']],
    'One over 2 pi times V m is one fraction: V m over 2 pi.':
      [['V m', 'Vm']],
    'The 2 on top and the 2 below cancel. The average voltage V avg of a half-wave rectifier is the peak voltage V m divided by pi.':
      [['V avg', 'Vavg'], ['V m', 'Vm']],
    'With numbers: straight from the 230 volt mains, the peak voltage V m is 325.3 volts.':
      [['voltage V', '@done'], ['V m', 'Vm'], ['325.3', '325.3']],
    '325.3 divided by pi is 103.5 volts, less than a third of the peak.':
      [['325.3', '325.3'], ['103.5', '103.5']],
    'Check: pi times 103.5 gives back the peak voltage V m of 325.3 volts.':
      [['103.5', '103.5'], ['V m', 'Vm'], ['325.3', '325.3']],
    'That is the trade-off of the half-wave rectifier: very simple and cheap, but a low average, poor efficiency and high ripple. Fine for a small battery charger.':
      [['That is', '@write'], ['poor efficiency', '@done']],
    'To sum up: the half-wave rectifier passes only the positive half-cycles, and its average voltage V avg is the peak voltage V m over pi.':
      [['To sum', '@write'], ['V avg', '@done'], ['V avg', 'Vavg'], ['V m', 'Vm']],
  },
  'pe-l5/bridge-loops': {
    'Exercise 4 takes apart the bridge inside almost every mains adapter. The source v s joins node A on the left arm to node B on the right arm. Diodes D 1 and D 2 point up into the top rail P, diodes D 3 and D 4 point up out of the bottom rail N, and the load R sits between P and N.':
      [['Exercise 4', '@draw'], ['node B', 'fig:B'], ['D 1', 'fig:D1'], ['D 2', 'fig:D2'], ['rail P,', 'fig:P']],
    'The source voltage v s is equal to the peak voltage V p times sine alpha. Careful: in this exercise alpha is the phase angle, omega 0 times t, running from 0 to 2 pi over one period.':
      [['The source', '@write'], ['phase angle,', '@done'], ['v s', 'fig:vs'], ['omega 0', 'ω0']],
    'The diodes are ideal: no forward voltage drop, no resistance, no leakage. A conducting diode is just a wire, and a blocking diode is just a gap.':
      [['The diodes', '@write'], ['just a', '@done']],
    'The test for every loop: it can carry a forward current through diode D 1 only if it contains a source to drive the current, and it crosses no diode backwards, from cathode to anode.':
      [['The test', '@write'], ['to drive', '@done']],
    'Part a: list every loop that leaves node A forward through diode D 1. Follow each one on the bridge.':
      [['Part a:', '@draw'], ['node A', 'fig:A']],
    'Loop one: from A through D 1 to P, down the load R to N, and back up through D 3 to A. D 3 is crossed forward, but there is no source in this loop, so nothing drives a current.':
      [['D 1', 'fig:D1'], ['load R', 'fig:R'], ['D 3', 'fig:D3']],
    'Loop two: from P through D 2 to B. That crosses D 2 from its cathode to its anode, backwards. Blocked.':
      [['D 2', 'fig:D2']],
    'Loop three: through D 1 to P, down the load R to N, forward through D 4 to B, and through the source back to A. Every diode forward, and a source in the loop: this is the one.':
      [['D 1', 'fig:D1'], ['load R', 'fig:R'], ['D 4', 'fig:D4']],
    'Loop four crosses D 2 backwards again. Blocked.':
      [['D 2', 'fig:D2']],
    'Part b: do the same for the other diodes. Following D 4 forward lands in the loop you just found, so D 1 and D 4 conduct together.':
      [['D 4', 'fig:D4'], ['D 1', 'fig:D1']],
    'Start at B and cross D 2 forward to P. The way back runs down the load R, up through D 3 to A, and through the source to B. D 3 gives the same loop.':
      [['D 2', 'fig:D2'], ['load R,', 'fig:R'], ['D 3', 'fig:D3']],
    'So the four forward paths collapse to just two distinct loops: D 1 with D 4, and D 2 with D 3.':
      [['D 1', 'fig:D1'], ['D 4,', 'fig:D4'], ['D 2', 'fig:D2'], ['D 3.', 'fig:D3']],
    'And D 1 and D 2 can never conduct together: they need opposite source polarities, and both on would short-circuit the source.':
      [['D 1', 'fig:D1'], ['D 2', 'fig:D2']],
    'Part c: draw each loop as a circuit. In state 1, D 1 and D 4 are forward biased, so they become plain wires; D 2 and D 3 are reverse biased and left open. The current leaves the plus terminal, runs through D 1 to P, down the load R, and back through D 4 to B.':
      [['Part c:', '@draw'], ['D 2', 'fig:D2'], ['D 3', 'fig:D3'], ['D 1', 'fig:D1'], ['load R,', 'fig:R']],
    'In state 2 the roles swap: D 2 and D 3 are wires, D 1 and D 4 are open. The current now leaves the source at B, runs through D 2 to P, down the load R again, and back through D 3 to A.':
      [['In state', '@draw'], ['D 4', 'fig:D4'], ['D 2', 'fig:D2'], ['load R', 'fig:R'], ['D 3', 'fig:D3']],
    'Look at the load in both pictures: the load current i flows down through R, from P to N, in both states. The source current reverses; the load current never does. That is rectification.':
      [['Look at', '@write'], ['both states.', '@done'], ['current i', 'fig:i']],
    'To sum up: state 1 is D 1 with D 4, state 2 is D 2 with D 3, and in both the load current i flows from P to N.':
      [['To sum', '@write'], ['and in', '@done']],
  },
  'pe-l5/bridge-currents': {
    'Part d of Exercise 4: what current flows through the load in each state? Here is state 1: D 1 and D 4 are wires, D 2 and D 3 are open.':
      [['Part d', '@draw'], ['D 1', 'fig:D1'], ['D 4', 'fig:D4'], ['D 2', 'fig:D2'], ['D 3', 'fig:D3']],
    'Walk around the loop and add the voltage drops: across D 1, across the load v, across D 4, minus the source voltage v s. They add to zero. Ideal conducting diodes have no voltage across them, so put 0 for both.':
      [['They add', '@done'], ['D 1,', 'fig:D1'], ['D 4,', 'fig:D4'], ['v s.', 'fig:vs']],
    'The zeros drop out: the load voltage v minus the source voltage v s is 0.':
      [['load voltage v', 'v'], ['v s', 'vs']],
    'Add the source voltage v s to both sides. The load voltage v is equal to the source voltage v s.':
      [['v s', 'vs'], ['load voltage v', 'v']],
    'By Ohm\'s law, the load voltage v is the resistance R times the load current i.':
      [['load voltage v', 'v'], ['resistance R', 'R'], ['current i.', 'i']],
    'Divide both sides by the resistance R.':
      [['resistance R.', 'R']],
    'R over R is 1, so the load current i is equal to the source voltage v s divided by R.':
      [['current i', 'i'], ['v s', 'vs']],
    'Put in the source: the source voltage v s is V p times sine alpha.':
      [['v s', 'vs'], ['V p', 'Vp'], ['alpha.', 'α']],
    'So in state 1 the load current i is V p over R, times sine alpha. D 1, the load and D 4 are one series loop, so both diode currents are this same current i.':
      [['current i', 'i'], ['V p', 'Vp'], ['alpha.', 'α'], ['D 1,', 'fig:D1']],
    'With the exercise numbers: a peak voltage V p of 325.3 volts, a load resistance R of 50 ohms, at the phase angle alpha of pi over 6.':
      [['50 ohms,', '@done'], ['alpha', 'α']],
    '325.3 divided by 50 is 6.505 amps: the peak load current.':
      [['325.3', '325.3'], ['6.505', '6.505']],
    'So the load current i is 3.253 amps, positive, as a forward current must be.':
      [['current i', 'i'], ['3.253', '3.253']],
    'Check: the resistance R times the current i is 162.6 volts, exactly the source voltage at that angle.':
      [['resistance R', 'R'], ['current i', 'i'], ['162.6', '162.6']],
    'State 2: D 2 and D 3 are the wires. Walk around this loop the same way. This time the loop goes through the source from A to B, from plus to minus, so the source voltage v s is one more drop.':
      [['State 2:', '@draw'], ['v s', 'fig:vs']],
    'Put 0 for the two ideal diode voltages.':
      [['ideal diode', '@done']],
    'Drop the zeros: the load voltage v plus the source voltage v s is 0.':
      [['load voltage v', 'v'], ['v s', 'vs']],
    'Subtract the source voltage v s from both sides: the load voltage v is minus v s.':
      [['v s', 'vs'], ['load voltage v', 'v']],
    'Ohm again: the load voltage v is the resistance R times the load current i.':
      [['load voltage v', 'v'], ['resistance R', 'R'], ['current i.', 'i']],
    'R over R is 1: the load current i is minus the source voltage v s over R.':
      [['current i', 'i'], ['v s', 'vs']],
    'Put in the source voltage v s, V p sine alpha.':
      [['v s,', 'vs'], ['V p', 'Vp'], ['alpha.', 'α']],
    'In state 2 the load current i is minus V p over R, times sine alpha. Now the diode currents of D 2 and D 3 equal this current i.':
      [['current i', 'i'], ['V p', 'Vp'], ['alpha.', 'α'], ['D 2', 'fig:D2']],
    'Numbers again, at the phase angle alpha of 7 pi over 6, in the negative half-cycle.':
      [['over 6,', '@done']],
    '325.3 divided by 50 is 6.505 amps, the same peak current.':
      [['325.3', '325.3'], ['6.505', '6.505']],
    'Minus times minus: the load current i is plus 3.253 amps. Positive, so state 2 is the right state at this angle.':
      [['current i', 'i'], ['3.253', '3.253']],
    'Check: the resistance R times the current i, 162.6 volts, is the source voltage turned upside down.':
      [['resistance R', 'R'], ['current i,', 'i'], ['162.6', '162.6']],
    'To sum up: in state 1 the load current i is V p over R times sine alpha; in state 2 it is minus V p over R times sine alpha; and the conducting diodes carry that same current i.':
      [['To sum', '@write'], ['alpha; and', 'α'], ['current i.', 'i']],
  },
  'pe-l5/bridge-waveforms': {
    'Part e of Exercise 4: the formulas are known, but when does each state actually happen? The goal is this page of five aligned graphs.':
      [['Part e', '@draw']],
    'A diode conducts only forward, so its current must be positive. For state 1: V p over R, times sine alpha, is greater than 0.':
      [['p over', '@done'], ['alpha,', 'α']],
    'V p over R is positive, so dividing by it keeps the inequality: sine alpha is greater than 0.':
      [['V p', 'Vp'], ['alpha', 'α']],
    'Sine is positive in the first two quadrants: state 1 lasts from alpha 0 to pi.':
      [['alpha', 'α']],
    'For state 2: minus V p over R, times sine alpha, is greater than 0.':
      [['V p', 'Vp'], ['alpha,', 'α']],
    'Divide by minus V p over R. Dividing by a negative number flips the inequality: sine alpha is less than 0.':
      [['V p', 'Vp'], ['alpha', 'α']],
    'From alpha 0 to pi: state 1. D 1 and D 4 conduct, and the load voltage v follows the positive source.':
      [['From alpha', '@draw'], ['D 1', 'fig:D1'], ['D 4', 'fig:D4'], ['load voltage v', 'fig:v']],
    'Past pi the source goes negative. D 1 and D 4 switch off, D 2 and D 3 switch on: state 2. The source is connected the other way round, so the load voltage v is still positive.':
      [['Past pi', '@draw'], ['D 2', 'fig:D2'], ['D 3', 'fig:D3'], ['load voltage v', 'fig:v']],
    'Now all of it on one page, aligned at pi and 2 pi: the two diode pairs take turns, the source v s is a full sine, and the load voltage v and the load current i are two positive humps, peaking at V p and at V p over R. That is the answer to part e.':
      [['Now all', '@draw'], ['v s', 'fig:vs'], ['load voltage v', 'fig:v'], ['current i', 'fig:i']],
    'And the load current i is the load voltage v divided by the resistance R: the same two humps, with a peak of V p over R.':
      [['And the', '@write'], ['same two', '@done'], ['current i', 'fig:i'], ['load voltage v', 'fig:v'], ['V p', 'Vp']],
    'To sum up: state 1 runs from 0 to pi, state 2 from pi to 2 pi, and the load voltage v is the absolute value of V p sine alpha.':
      [['To sum', '@write'], ['load voltage', '@done'], ['load voltage v', 'v'], ['V p', 'Vp'], ['alpha.', 'α']],
  },
  'pe-l5/full-wave-values': {
    'So the output voltage v is the absolute value of V m sine omega t. It repeats every pi radians: two humps per period of the source.':
      [['So the', '@write'], ['repeats every', '@done']],
    'Because the output repeats every pi, its average over one hump equals its average over the whole period. So divide by pi and integrate from 0 to pi.':
      [['period. So', '@done']],
    'On that first hump the output voltage v is V m sine omega t.':
      [['output voltage v', 'v'], ['V m', 'Vm'], ['omega', 'ω']],
    'Pull the constant peak voltage V m out of the integral.':
      [['V m', 'Vm']],
    'One over pi times V m is V m over pi.':
      [['V m', 'Vm']],
    'So the average voltage V avg of the full-wave rectifier is 2 V m over pi: twice the half-wave average.':
      [['V avg', 'Vavg'], ['V m', 'Vm']],
    'On the 230 volt mains, the peak voltage V m is 325.3 volts.':
      [['V m', '@done'], ['V m', 'Vm'], ['325.3', '325.3']],
    '2 times 325.3, divided by pi, is 207.1 volts: twice the 103.5 volts of the half-wave rectifier.':
      [['325.3,', '325.3'], ['207.1', '207.1']],
    'Check: pi times 207.1, over 2, gives back the peak voltage V m.':
      [['207.1,', '207.1'], ['V m.', 'Vm']],
    'The mean sits exactly halfway up: half of the peak voltage V m, squared. Let us prove that.':
      [['The mean', '@write'], ['V m,', '@done'], ['V m,', 'Vm']],
    'Start from the definition, with one period of 2 pi.':
      [['period of', '@done']],
    'Put in the output: its absolute value squared is just V m sine omega t, squared.':
      [['V m', 'Vm'], ['omega', 'ω']],
    'Square the product: V m squared, times sine squared omega t.':
      [['V m', 'Vm'], ['omega', 'ω']],
    'Pull the constant V m squared out of the integral.':
      [['V m', 'Vm']],
    'Replace sine squared with the identity: 1 minus cos 2 omega t, over 2.':
      [['omega', 'ω']],
    'Integrate term by term: 1 gives omega t, and cos 2 omega t gives sine 2 omega t over 2.':
      [['omega', 'ω']],
    'Multiply everything under the root into one fraction: 2 pi V m squared, over 2 times 2 pi.':
      [['V m', 'Vm']],
    'The 2 pi on top and below cancel: V m squared over 2, the line on the graph.':
      [['V m', 'Vm']],
    'The root of V m squared is V m. So the R M S voltage V R M S is the peak voltage V m over root 2.':
      [['V m', 'Vm'], ['V R M S', 'VRMS']],
    'With the mains peak voltage V m of 325.3 volts.':
      [['m of', '@done'], ['325.3', '325.3']],
    '325.3 over root 2 is 230 volts: exactly the 230 volts on the socket. The socket voltage is an R M S value.':
      [['325.3', '325.3'], ['230', '230']],
    'Check: root 2 times 230 gives back the peak voltage V m.':
      [['230', '230'], ['V m.', 'Vm']],
    'So the full-wave bridge gives twice the average voltage, better efficiency and less ripple. The price: four diodes, and two diode drops in every current path.':
      [['So the', '@write'], ['four diodes,', '@done']],
    'To sum up: the full-wave average voltage V avg is 2 V m over pi, and the R M S voltage V R M S is V m over root 2, the same as the sine.':
      [['To sum', '@write'], ['R M S is', '@done'], ['V m over root', 'Vm']],
  },
  'pe-l5/form-factor': {
    'Square both sides of the R M S definition, to put the root aside for now.':
      [['put the', '@done']],
    'From pi to 2 pi the half-wave output v h is 0, so that part adds nothing.':
      [['v h', 'vh']],
    'One over pi times the integral from 0 to pi is exactly the full-wave mean square, because from 0 to pi the two outputs are the same hump. So the half-wave mean square is one half of the full-wave R M S voltage V R M S f, squared.':
      [['V R M S f,', 'VRMS,f']],
    'Put in the full-wave R M S voltage: V m over root 2.':
      [['V m', 'Vm']],
    'V m over root 2, squared, is V m squared over 2.':
      [['V m', 'Vm']],
    'One half times V m squared over 2 is V m squared over 4.':
      [['V m', 'Vm']],
    'The root of V m squared is V m, and the root of 4 is 2. So the half-wave R M S voltage V R M S h is the peak voltage V m over 2.':
      [['V m', 'Vm'], ['V R M S h', 'VRMS,h']],
    'On the mains, with a peak voltage V m of 325.3 volts.':
      [['V m', '@done'], ['V m', 'Vm'], ['325.3', '325.3']],
    '325.3 over 2 is 162.6 volts.':
      [['325.3', '325.3'], ['162.6', '162.6']],
    'Check: 2 times 162.6 gives back the peak voltage V m.':
      [['162.6', '162.6'], ['V m.', 'Vm']],
    'The form factor F F measures the shape of a rectified waveform: the R M S voltage V R M S divided by the average voltage V avg. Pure D C has both equal, a form factor of 1. The lower the form factor, the closer to pure D C.':
      [['The form', '@write'], ['C has', '@done']],
    'For the full-wave rectifier, put in the R M S voltage V R M S, V m over root 2, and the average voltage V avg, 2 V m over pi.':
      [['2, and', '@done'], ['V R M S,', 'VRMS'], ['V avg,', 'Vavg'], ['V m', 'Vm']],
    'The peak voltage V m cancels. The form factor does not depend on the size of the voltage, only on its shape.':
      [['V m', 'Vm']],
    'Pi over 2 root 2 is 1.111.':
      [['1.111.', '1.111']],
    'Check it with the mains numbers: 230 volts R M S over 207.1 volts average.':
      [['M S', '@done'], ['207.1', '207.1']],
    '230 divided by 207.1 is 1.111.':
      [['230', '230'], ['207.1', '207.1'], ['1.111.', '1.111']],
    'And pi over 2 root 2 gives the same 1.111.':
      [['1.111.', '1.111']],
    'To sum up: the half-wave R M S voltage is V m over 2, the full-wave one V m over root 2, and the form factor F F is the R M S voltage over the average voltage: 1.57 for half-wave, 1.11 for full-wave.':
      [['To sum', '@write'], ['F F', '@done'], ['F F', 'F F']],
  },
  'pe-l5/filter-discharge': {
    'This is problem 2 of Exercise 4: the same bridge, with a filter capacitor C in parallel with the load R. On the slides, an inductor on the grid side also smooths the input current and blocks interference.':
      [['This is', '@draw'], ['capacitor C', 'fig:C'], ['load R.', 'fig:R']],
    'The slides\' rules: too small a capacitor C gives a large voltage ripple, too large a capacitor risks resonance, and the capacitor charges and discharges once every half grid cycle.':
      [['The slides\'', '@write'], ['resonance, and', '@done'], ['capacitor C', 'fig:C']],
    'The data: a peak voltage V p of 230 root 2 volts, an angular frequency omega 0 of 2 pi times 50, a load resistance R of 50 ohms, and a ripple delta v of 16.26 volts. From alpha equal to pi over 2, the capacitor feeds the load instead of the source.':
      [['The data:', '@write'], ['delta v', '@done'], ['delta v', 'Δ v'], ['16.26', '16.26']],
    'Part a. After the peak at pi over 2, the source falls faster than the capacitor can discharge, so the diodes block and the capacitor C discharges alone through the load R. That is the R C discharge: the voltage v is V p times e to the minus 1 over R C, times t minus t 0. It starts at t 0, the time of the peak, pi over 2 divided by omega 0.':
      [['e to', '@done'], ['t 0.', 't0'], ['omega 0.', 'ω0']],
    'Time t and the phase angle alpha are linked by alpha equal to omega 0 t, so the time t is alpha over omega 0.':
      [['alpha', 'α'], ['omega 0', 'ω0']],
    'Both terms in the bracket are divided by omega 0. Take 1 over omega 0 out of the bracket.':
      [['omega 0.', 'ω0']],
    'Multiply the two fractions: 1 over omega 0 R C.':
      [['omega 0', 'ω0']],
    'Move the minus sign into the bracket: alpha minus pi over 2 becomes pi over 2 minus alpha. That is the discharge piece of the exercise.':
      [['alpha', 'α']],
    'The whole period has four pieces: the source from alpha 1 to pi over 2, and again half a period later; the discharge from pi over 2 until the source catches up at pi plus alpha 1; and the end of the previous discharge from 0 to alpha 1, and from 3 pi over 2 to 2 pi.':
      [['The whole', '@write'], ['alpha 1; and', '@done'], ['alpha 1; and', 'α1']],
    'A numbers check, with the capacitor C of 3.5 millifarads that part c will give, at the phase angle alpha equal to pi.':
      [['give, at', '@done'], ['alpha', 'α']],
    'Omega 0 R C is 54.98: the time constant measured in radians of phase angle.':
      [['Omega 0', 'ω0'], ['54.98:', '54.98']],
    'Pi over 2 minus pi is minus 1.5708.':
      [['1.5708.', '1.5708']],
    'Divide: the exponent is minus 0.02857.':
      [['0.02857.', '0.02857']],
    'E to the minus 0.02857 is 0.9718.':
      [['0.02857', '0.02857'], ['0.9718.', '0.9718']],
    'So the output voltage v is still 316.1 volts at pi, where the bare bridge output would be 0.':
      [['output voltage v', 'v'], ['316.1', '316.1']],
    'Check: 316.1 over 325.3 is 0.9717, the factor e to the minus 0.02857 up to rounding.':
      [['316.1', '316.1'], ['325.3', '325.3'], ['0.9717,', '0.9717'], ['0.02857', '0.02857']],
    'Part b: where does the source catch up? At alpha 1, the rising source voltage V p sine alpha 1 meets the capacitor voltage, which is one ripple delta v below the peak.':
      [['meets the', '@done'], ['delta v', 'Δ v']],
    'Divide both sides by the peak voltage V p.':
      [['V p.', 'Vp']],
    'V p over V p is 1: sine alpha 1 is equal to V p minus delta v, over V p.':
      [['V p', 'Vp'], ['alpha 1', 'α1'], ['delta v,', 'Δ v']],
    'Take the inverse sine of both sides: alpha 1 is the inverse sine of V p minus delta v, over V p.':
      [['alpha 1', 'α1'], ['V p', 'Vp'], ['delta v,', 'Δ v']],
    'With the exercise numbers: a peak voltage V p of 325.3 volts and a ripple delta v of 16.26 volts.':
      [['and a', '@done'], ['delta v', 'Δ v'], ['16.26', '16.26']],
    '325.3 minus 16.26 is 309.0 volts, the lowest capacitor voltage.':
      [['325.3', '325.3'], ['16.26', '16.26']],
    '309.0 divided by 325.3 is 0.95.':
      [['325.3', '325.3']],
    'The inverse sine of 0.95, in radians, is 1.253: the exercise\'s alpha 1 of about 1.25 radians.':
      [['1.253:', '1.253'], ['alpha 1', 'α1']],
    'Check: V p sine alpha 1 is 309.0 volts, exactly one ripple below the peak.':
      [['V p', 'Vp'], ['alpha 1', 'α1'], ['309.0', '309.0']],
    'To sum up: after the peak the output voltage v decays as V p times e to the pi over 2 minus alpha, over omega 0 R C, and the source catches up at alpha 1, the inverse sine of V p minus delta v, over V p.':
      [['To sum', '@write'], ['the source', '@done'], ['alpha 1,', 'α1'], ['V p', 'Vp'], ['delta v,', 'Δ v']],
  },
  'pe-l5/filter-capacitor': {
    'The condition: half a period after the peak, at pi plus alpha 1, the discharge must have fallen by exactly the ripple delta v. Put pi plus alpha 1 into the discharge formula.':
      [['the ripple', '@done'], ['delta v.', 'Δ v'], ['alpha 1', 'α1']],
    'Take the minus sign out of the bracket: the exponent is minus 1 over omega 0 R C, times pi over 2 plus alpha 1.':
      [['omega 0', 'ω0'], ['alpha 1.', 'α1']],
    'Divide both sides by the peak voltage V p.':
      [['V p.', 'Vp']],
    'The capacitance C is stuck inside an exponent. Take the natural logarithm of both sides.':
      [['capacitance C', 'C']],
    'Write the left side as one fraction: pi over 2 plus alpha 1, over omega 0 R C.':
      [['alpha 1,', 'α1'], ['omega 0', 'ω0']],
    'Multiply both sides by the capacitance C.':
      [['capacitance C.', 'C']],
    'Read it right to left. The ratio is below 1, so its logarithm is negative, and the minus sign makes the capacitance C positive.':
      [['capacitance C', 'C']],
    'With the exercise numbers: alpha 1 of 1.253 radians, omega 0 of 314.16 radians per second, a load resistance R of 50 ohms, and the ratio 0.95.':
      [['a load', '@done'], ['resistance R', 'R']],
    'Pi over 2 plus 1.253 is 2.824 radians: how long the capacitor carries the load alone.':
      [['1.253', '1.253']],
    'The natural logarithm of 0.95 is minus 0.05128.':
      [['0.05128.', '0.05128']],
    'Multiply the bottom: 314.16 times 50 times minus 0.05128 is minus 805.5.':
      [['314.16', '314.16'], ['0.05128', '0.05128'], ['805.5.', '805.5']],
    'Minus divided by minus is plus: 0.003506 farads.':
      [['0.003506', '0.003506']],
    'So the capacitance C is 3.5 millifarads, the exercise\'s answer.':
      [['capacitance C', 'C'], ['3.5', '3.5']],
    'To sum up: set the discharge at pi plus alpha 1 equal to V p minus delta v, take the logarithm, and solve for the capacitance C.':
      [['To sum', '@write'], ['delta v,', '@done'], ['delta v,', 'Δ v'], ['capacitance C.', 'C']],
  },
  'pe-l5/filter-dc': {
    'Start from the average voltage V: 1 over 2 pi, times the integral of the output voltage v over one period. The period holds two identical pieces, so take the piece from alpha 1 to pi plus alpha 1, twice.':
      [['two identical', '@done'], ['alpha 1', 'α1']],
    'Put in the two pieces of the output voltage v: V p sine alpha before pi over 2, and the discharge after it.':
      [['output voltage v:', 'v'], ['V p', 'Vp'], ['alpha', 'α']],
    'The peak voltage V p is in both integrals. Take it out in front.':
      [['V p', 'Vp']],
    '1 over pi times V p is V p over pi.':
      [['V p', 'Vp']],
    'Give the two integrals names: I 1 and I 2.':
      [['I 1', 'I1'], ['I 2.', 'I2']],
    'First I 1: the antiderivative of sine alpha is minus cos alpha.':
      [['I 1:', 'I1'], ['alpha', 'α']],
    'Upper limit pi over 2, minus lower limit alpha 1.':
      [['alpha 1.', 'α1']],
    'So I 1 is cos alpha 1.':
      [['I 1', 'I1'], ['alpha 1.', 'α1']],
    'Now I 2. The exponent changes at the rate minus 1 over omega 0 R C, so the antiderivative is the exponential times minus omega 0 R C. Differentiate it, and you get the exponential back.':
      [['I 2.', 'I2'], ['omega 0', 'ω0']],
    'Upper limit pi plus alpha 1, minus lower limit pi over 2. At pi over 2 the exponent is 0.':
      [['alpha 1,', 'α1']],
    'Pi over 2 minus pi minus alpha 1 is minus the bracket pi over 2 plus alpha 1.':
      [['alpha 1', 'α1']],
    'That exponential is exactly the ratio from part c: V p minus delta v, over V p. Put it in.':
      [['V p', 'Vp'], ['delta v,', 'Δ v']],
    'Swap the two terms, and write the lone omega 0 R C as omega 0 R C times 1.':
      [['omega 0', 'ω0']],
    'Take omega 0 R C out of both terms.':
      [['omega 0', 'ω0']],
    'Write the 1 as V p over V p, so both fractions have the same denominator.':
      [['V p', 'Vp']],
    'Subtract the numerators. Keep the bracket: all of V p minus delta v is subtracted.':
      [['V p', 'Vp'], ['delta v', 'Δ v']],
    'V p minus V p is 0, leaving delta v. So I 2 is omega 0 R C times delta v over V p.':
      [['V p', 'Vp'], ['delta v.', 'Δ v'], ['I 2', 'I2'], ['omega 0', 'ω0']],
    'Put I 1 and I 2 back: the average voltage V is V p over pi, times the sum of cos alpha 1 and omega 0 R C times delta v over V p.':
      [['I 1', 'I1'], ['I 2', 'I2'], ['V p', 'Vp'], ['alpha 1', 'α1']],
    'With the exercise numbers: a peak voltage V p of 325.3 volts, alpha 1 of 1.2533 radians, omega 0 R C of 55.07, and a ripple delta v of 16.26 volts.':
      [['R C', '@done'], ['55.07,', '55.07'], ['delta v', 'Δ v'], ['16.26', '16.26']],
    'Cos 1.2533 is 0.3122.':
      [['1.2533', '1.2533'], ['0.3122.', '0.3122']],
    '16.26 divided by 325.3 is 0.04999: the ripple is 5 percent of the peak.':
      [['16.26', '16.26'], ['325.3', '325.3'], ['0.04999:', '0.04999']],
    '55.07 times 0.04999 is 2.753. The discharge part dominates.':
      [['55.07', '55.07'], ['0.04999', '0.04999'], ['2.753.', '2.753']],
    'The bracket adds up to 3.065.':
      [['3.065.', '3.065']],
    '325.3 over pi is 103.54.':
      [['325.3', '325.3'], ['103.54.', '103.54']],
    'So the average voltage V is 317.35 volts, the exercise\'s answer, against 207.1 volts without the capacitor.':
      [['317.35', '317.35']],
    'Check: it lies between the lowest output, 309.0 volts, and the peak, 325.3 volts.':
      [['309.0', '309.0'], ['325.3', '325.3']],
    'To sum up: the average voltage V of the filtered bridge is V p over pi, times cos alpha 1 plus omega 0 R C times delta v over V p.':
      [['To sum', '@write'], ['1 plus', '@done'], ['omega 0', 'ω0'], ['delta v', 'Δ v'], ['V p.', 'Vp']],
  },
  'pe-l5/filter-power': {
    'Start from the average power P: 1 over 2 pi, times the integral of the voltage v times the current i. The load is a resistor, so the current i is the voltage v over the resistance R.':
      [['is a', '@done'], ['current i is', 'i'], ['resistance R.', 'R']],
    'V squared repeats every pi too: take the piece from alpha 1 to pi plus alpha 1, twice.':
      [['alpha 1', 'α1']],
    'The resistance R is a constant: take 1 over R out of the integral.':
      [['resistance R', 'R']],
    'Take V p squared out of both integrals.':
      [['V p', 'Vp']],
    '1 over pi R times V p squared is V p squared over pi R.':
      [['V p', 'Vp']],
    'Call the two integrals J 1 and J 2.':
      [['J 1', 'J1'], ['J 2.', 'J2']],
    'J 1: replace sine squared alpha with 1 minus cos 2 alpha, over 2.':
      [['J 1:', 'J1'], ['alpha', 'α']],
    'Integrate term by term: one half gives alpha over 2, and cos 2 alpha over 2 gives sine 2 alpha over 4.':
      [['alpha', 'α']],
    'Upper limit pi over 2, minus lower limit alpha 1.':
      [['alpha 1.', 'α1']],
    'J 2: the exponent changes at the rate minus 2 over omega 0 R C, so the antiderivative carries the factor minus omega 0 R C over 2.':
      [['J 2:', 'J2'], ['omega 0', 'ω0']],
    'Tidy the exponent: minus 2 over omega 0 R C, times pi over 2 plus alpha 1.':
      [['omega 0', 'ω0'], ['alpha 1.', 'α1']],
    'And that inner exponential is the ripple ratio from part c: V p minus delta v, over V p.':
      [['V p', 'Vp'], ['delta v,', 'Δ v']],
    'Swap the terms, and write the lone omega 0 R C over 2 times 1.':
      [['omega 0', 'ω0']],
    'Take omega 0 R C over 2 out of both terms.':
      [['omega 0', 'ω0']],
    'Put J 1 and J 2 back into the average power P.':
      [['J 1', 'J1'], ['J 2', 'J2'], ['power P.', 'P']],
    'With the exercise numbers: a peak voltage V p of 230 root 2 volts, a load resistance R of 50 ohms, alpha 1 of 1.2533, omega 0 R C of 55.07, and the ratio 0.95.':
      [['alpha 1', '@done'], ['alpha 1', 'α1'], ['1.2533,', '1.2533'], ['omega 0', 'ω0'], ['55.07,', '55.07']],
    '230 root 2, squared, is 105800, and divided by 50 pi that is 673.5 watts.':
      [['673.5', '673.5']],
    'J 1 is 0.3071 and J 2 is 2.685.':
      [['0.3071', '0.3071'], ['2.685.', '2.685']],
    'The bracket adds up to 2.992.':
      [['2.992.', '2.992']],
    'So the average power P is 2015 watts, about 2.01 kilowatts: the exercise\'s answer.':
      [['power P', 'P'], ['2015', '2015'], ['2.01', '2.01']],
    'Check: with only 5 percent ripple, the load sees an almost constant 317 volts, and 317.35 squared over 50 ohms is 2014 watts.':
      [['2014', '2014']],
    'Where do you meet this circuit? In an L E D bulb driver and in a hair dryer\'s motor supply: four diodes in a bridge, and a capacitor across the output.':
      [['Where do', '@write'], ['supply: four', '@done']],
    'To sum up: the average power P is V p squared over pi R, times the sum of the two integrals J 1 and J 2.':
      [['To sum', '@write'], ['sum of', '@done']],
  },
  'pe-l5/three-phase-diode': {
    'Industry and high-voltage D C links rectify all three phases at once, with six diodes in a bridge: D 1, D 3 and D 5 on top, D 2, D 4 and D 6 below, one column for each phase voltage v a, v b and v c.':
      [['Industry and', '@draw'], ['D 1,', 'fig:D1'], ['D 3', 'fig:D3'], ['D 5', 'fig:D5'], ['D 2,', 'fig:D2']],
    'The rule: two diodes in the same column never conduct together. One diode from the top row and one from the bottom row, in different columns, conduct as a pair.':
      [['The rule:', '@write'], ['one from', '@done']],
    'Example: D 1 and D 4 conduct. The current leaves phase a through D 1, flows down the load R, and returns through D 4 into phase b.':
      [['Example: D', '@draw'], ['D 1, flows', 'fig:D1'], ['load R,', 'fig:R'], ['D 4', 'fig:D4']],
    'So the output voltage V D C is the phase voltage v a minus the phase voltage v b: the line-to-line voltage v a b.':
      [['So the', '@write'], ['phase voltage v b:', '@done'], ['V D C', 'fig:VDC'], ['v a', 'fig:va'], ['v b:', 'vb'], ['v a b.', 'vab']],
    'Sixty degrees later, phase c has fallen below phase b. D 4 hands over to D 6, and the output becomes the line-to-line voltage v a c.':
      [['Sixty degrees', '@draw'], ['D 4', 'fig:D4'], ['D 6,', 'fig:D6']],
    'The average: six identical segments per period, so take one segment six times. Measure omega t from the peak of the segment: it runs from minus pi over 6 to pi over 6.':
      [['the segment:', '@done']],
    'Seen from its peak, the segment is the peak line-to-line voltage V L L p k times cos omega t.':
      [['V L L p k', 'VLL,pk'], ['omega', 'ω']],
    'Pull the constant peak V L L p k out of the integral.':
      [['V L L p k', 'VLL,pk']],
    '3 over pi times V L L p k is 3 V L L p k over pi.':
      [['V L L p k', 'VLL,pk']],
    'So the average voltage V avg is 3 times the peak line-to-line voltage V L L p k, over pi. In R M S terms: 3 root 2 over pi times V L L r m s.':
      [['V avg', 'Vavg'], ['V L L p k,', 'VLL,pk']],
    'With numbers: a 400 volt industrial supply. 400 volts is the R M S line-to-line voltage, so the peak V L L p k is root 2 times that.':
      [['the peak', '@done'], ['V L L p k', 'VLL,pk']],
    'Root 2 times 400 is 565.7 volts.':
      [['400', '400'], ['565.7', '565.7']],
    'Put it into the average: 3 times 565.7, over pi.':
      [['565.7,', '565.7']],
    '540.2 volts: 95 percent of the peak. The six-pulse output is already close to flat.':
      [['540.2', '540.2']],
    'Check with the phase peak: 565.7 over root 3 is 326.6 volts, and 3 root 3 over pi times that is again 540.2 volts.':
      [['565.7', '565.7'], ['326.6', '326.6'], ['540.2', '540.2']],
    'Larger converters use 12, 24 or even 48 pulses, with phase-shifting transformers: more, smaller caps, and less ripple. And a six-pulse rectifier is the input stage of a variable-frequency motor drive: grid AC to D C, then an inverter makes new AC.':
      [['Larger converters', '@write'], ['stage of', '@done']],
    'To sum up: six pairs take turns every 60 degrees, the output is the highest line-to-line voltage, and its average voltage V avg is 3 V L L p k over pi.':
      [['To sum', '@write'], ['average voltage', '@done'], ['V avg', 'Vavg'], ['V L L p k', 'VLL,pk']],
  },
  'pe-l5/scr-single-phase': {
    'A diode rectifier gives a fixed D C voltage. To control it, replace the diode with a thyristor, an S C R. It blocks until its gate gets a current pulse i g, at the firing angle alpha.':
      [['A diode', '@draw'], ['S C R.', 'fig:SCR'], ['i g,', 'fig:ig']],
    'Once fired, the S C R latches on by itself. It turns off only when the source crosses zero and its current dies out: line commutation. So the firing angle alpha ranges from 0 to 180 degrees.':
      [['Once fired,', '@write'], ['dies out:', '@done']],
    'The average output voltage V avg is 1 over 2 pi times the integral of the output voltage v o. The output is 0 except from alpha to pi.':
      [['voltage v o.', '@done'], ['alpha', 'α']],
    'While the S C R conducts, the output voltage v o is V m sine omega t.':
      [['output voltage v o', 'vo'], ['V m', 'Vm'], ['omega', 'ω']],
    'Pull the constant peak voltage V m out of the integral.':
      [['V m', 'Vm']],
    '1 over 2 pi times V m is V m over 2 pi.':
      [['V m', 'Vm']],
    'Upper limit pi, minus lower limit: now the lower limit is the firing angle alpha.':
      [['alpha.', 'α']],
    'Minus minus 1 is 1, and minus minus cos alpha is plus cos alpha. So the average voltage V avg is V m over 2 pi, times 1 plus cos alpha: at alpha 0 the diode value, V m over pi, and at 180 degrees, 0.':
      [['alpha', 'α'], ['V avg', 'Vavg'], ['V m', 'Vm']],
    'On the 230 volt mains, with a peak voltage V m of 325.3 volts, fired at alpha equal to 60 degrees.':
      [['volts, fired', '@done'], ['alpha', 'α']],
    '325.3 over 2 pi is 51.77.':
      [['325.3', '325.3'], ['51.77.', '51.77']],
    'Cos 60 degrees is 0.5, so the bracket is 1.5.':
      [['1.5.', '1.5']],
    '51.77 times 1.5 is 77.65 volts: three quarters of the diode value.':
      [['51.77', '51.77'], ['1.5', '1.5'], ['77.65', '77.65']],
    'Check: undo every operation and you get back cos 60 degrees, 0.5.':
      [['0.5.', '0.5']],
    'Two identical humps over the same period: the bridge average is twice the half-wave integral.':
      [['average is', '@done']],
    'And that integral is the half-wave result, V m over 2 pi, times 1 plus cos alpha.':
      [['V m', 'Vm'], ['alpha.', 'α']],
    'Cancel the 2: the bridge average V avg f is V m over pi, times 1 plus cos alpha.':
      [['V avg f', 'Vavg,f'], ['V m', 'Vm'], ['alpha.', 'α']],
    'Numbers: the same mains, the same firing angle alpha of 60 degrees.':
      [['angle alpha', '@done'], ['alpha', 'α']],
    '325.3 over pi is 103.54, and 1 plus cos 60 degrees is 1.5.':
      [['325.3', '325.3'], ['103.54,', '103.54'], ['1.5.', '1.5']],
    'So the bridge gives 155.3 volts.':
      [['155.3', '155.3']],
    'Check: exactly twice the half-wave 77.65 volts.':
      [['77.65', '77.65']],
    'Now the design question: which firing angle alpha gives 180 volts from the bridge? Put in the target and the peak voltage V m.':
      [['Put in', '@done'], ['V m.', 'Vm']],
    '325.3 over pi is 103.54.':
      [['325.3', '325.3'], ['103.54.', '103.54']],
    'Divide both sides by 103.54: 1.7385 is equal to 1 plus cos alpha.':
      [['103.54:', '103.54'], ['1.7385', '1.7385'], ['alpha.', 'α']],
    'Subtract 1 from both sides: cos alpha is 0.7385.':
      [['alpha', 'α'], ['0.7385.', '0.7385']],
    'The inverse cosine gives the firing angle alpha: 42.4 degrees.':
      [['alpha:', 'α'], ['42.4', '42.4']],
    'Check: fired at 42.4 degrees, the bridge gives 180.0 volts.':
      [['42.4', '42.4'], ['180.0', '180.0']],
    'To sum up: the half-wave average voltage V avg is V m over 2 pi times 1 plus cos alpha, and the bridge gives twice that.':
      [['To sum', '@write'], ['1 plus', '@done'], ['alpha,', 'α']],
  },
  'pe-l5/scr-three-phase': {
    'Careful with the angles. Rectification starts at omega t equal to 30 degrees, so a firing angle alpha of 30 degrees means the pair D 1, D 4 starts at 60 degrees and conducts for the next 60.':
      [['Careful with', '@write'], ['pair D', '@done']],
    'The average: still six identical segments per period, but each one is shifted by the firing angle alpha. It now runs from minus pi over 6 plus alpha to pi over 6 plus alpha.':
      [['runs from', '@done'], ['alpha to', 'α']],
    'The pair still connects the same two phases: the output voltage v o is V L L p k cos omega t.':
      [['output voltage v o', 'vo'], ['V L L p k', 'VLL,pk'], ['omega', 'ω']],
    'Pull the peak V L L p k out of the integral, into the numerator.':
      [['V L L p k', 'VLL,pk']],
    'Upper limit minus lower limit: sine of alpha plus pi over 6, minus sine of alpha minus pi over 6.':
      [['alpha', 'α']],
    'Sine alpha cos pi over 6 appears once with plus and once with minus: they cancel.':
      [['alpha', 'α']],
    'Two equal terms are left: 2 cos alpha sine pi over 6.':
      [['alpha', 'α']],
    '2 times one half is 1. So the average voltage V avg is 3 V L L p k over pi, times cos alpha: the diode value, times the cosine of the firing angle.':
      [['V avg', 'Vavg'], ['V L L p k', 'VLL,pk'], ['alpha:', 'α']],
    'Numbers: the 400 volt supply, with a peak V L L p k of 565.7 volts, fired at alpha equal to 30 degrees.':
      [['565.7 volts,', '@done'], ['565.7', '565.7'], ['alpha', 'α']],
    '3 times 565.7 over pi is 540.2 volts, the diode value.':
      [['565.7', '565.7'], ['540.2', '540.2']],
    'Cos 30 degrees is 0.866.':
      [['0.866.', '0.866']],
    'So the average voltage V avg is 467.8 volts.':
      [['V avg', 'Vavg'], ['467.8', '467.8']],
    'Check: 467.8 over 540.2 is exactly cos 30 degrees.':
      [['467.8', '467.8'], ['540.2', '540.2']],
    'Backwards: which firing angle alpha gives 300 volts? Put in the target and the peak.':
      [['in the', '@done']],
    'The front factor is again 540.2.':
      [['540.2.', '540.2']],
    'Divide both sides by 540.2: cos alpha is 0.5554.':
      [['540.2:', '540.2'], ['alpha', 'α'], ['0.5554.', '0.5554']],
    'The inverse cosine gives the firing angle alpha: 56.26 degrees.':
      [['alpha:', 'α'], ['56.26', '56.26']],
    'Check: 540.2 times cos 56.26 degrees is 300 volts.':
      [['540.2', '540.2'], ['56.26', '56.26'], ['300', '300']],
    'The cosine tells the whole story. At alpha 0, the diode rectifier. At 90 degrees, cos alpha is 0: zero D C voltage. Beyond 90 degrees, cos alpha is negative: the D C voltage turns negative and power flows back to the grid. That is inverter mode, possible when the D C side keeps the current flowing.':
      [['The cosine', '@write'], ['turns negative', '@done']],
    'To sum up: delaying the firing lowers the average voltage V avg, which is 3 V L L p k over pi times cos alpha.':
      [['To sum', '@write'], ['V L', '@done'], ['V L L p k', 'VLL,pk'], ['alpha.', 'α']],
  },
};
