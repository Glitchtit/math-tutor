// Pre-scripted lecture highlights for ee-transformer (format: js/content/cues.js).
export default {
  'ee-transformer/ideal-transformer': {
    'A power system has many voltage levels: 400 kilovolts for transmission, 20 kilovolts for distribution, 400 volts in your house. To calculate across them you need to know exactly what a transformer does to voltage, current and impedance. For example, why a 1.6 ohm load on the 400 volt side looks like 4000 ohms from the 20 kilovolt side.':
      [['For example', '@write:2'], ['20 kilovolt side', '@done:2']],
    'Here is the ideal transformer: two coils wound on one iron core. The number of turns on the primary is N 1, on the secondary N 2, and the secondary feeds a load impedance Z.':
      [['The number of turns on the primary', 'fig:N1:N2'], ['a load impedance Z', 'fig:Z'], ['Here is', '@draw']],
    'An alternating flux in the core, with amplitude phi m, induces a voltage E in each coil. By Faraday, the induced voltage E is proportional to the number of turns N.':
      [['alternating flux', 'Φm'], ['induces a voltage', 'E'], ['number of turns', 'N'], ['in the core', '@done']],
    'Both coils see the same flux phi. So the voltage ratio, U 1 over U 2, is simply the turns ratio, N 1 over N 2.':
      [['voltage ratio', ['U2', 'U1']], ['turns ratio', ['N2', 'N1']], ['same flux', '@write'], ['the turns ratio', '@done']],
    'The currents I 1 and I 2 go the other way. The ampere turns balance: the primary turns N 1 times the primary current I 1 is equal to the secondary turns N 2 times the secondary current I 2. Divide both sides by the secondary turns N 2 and by the primary current I 1: the turns ratio N 1 over N 2 is equal to the secondary current I 2 divided by the primary current I 1. The side with more turns carries the smaller current.':
      [['The currents', ['fig:I1', 'fig:I2']], ['The ampere', '@write'], ['the primary turns N 1 times the primary current I 1', ['@done:1', '@write:2']], ['the secondary current I 2 divided by the primary current I 1', '@done:2']],
    'And note: this only works with alternating current. With direct current the frequency f is zero, so Faraday gives an induced voltage E equal to zero: a constant flux induces nothing.':
      [['the frequency f is zero', 'f'], ['an induced voltage E equal to zero', 'E'], ['With direct current', '@write'], ['a constant flux', '@done']],
    'Now the trick you will use all the time. A load impedance Z sits on the secondary. What impedance Z dash does the primary source see?':
      [['What impedance Z dash does the primary source see', 'Z′'], ['What impedance', '@write'], ['source see', '@done']],
    'One tool first: dividing by a fraction is multiplying by its flip. 6 divided by two thirds is 6 times three halves, which is 9.':
      [['dividing by', '@write:2'], ['its flip', '@done:2']],
    'Start from what the source sees, the impedance Z dash: the primary voltage U 1 divided by the primary current I 1. Use the voltage ratio to write the primary voltage U 1 with secondary quantities.':
      [['the primary voltage U 1 divided by the primary current I 1', ['U1', 'I1']], ['sees', ['@done:1', '@write:2']], ['Use the voltage', '@done:2']],
    'The turns ratio N 1 over N 2, times the secondary voltage U 2, slides into the numerator, where the primary voltage U 1 was.':
      [['times the secondary voltage', 'U2'], ['where the primary voltage U 1 was', 'U1']],
    'Now the current ratio. The primary current I 1 is equal to the secondary turns N 2 divided by the primary turns N 1, times the secondary current I 2.':
      [['The primary current I 1 is equal', 'I1']],
    'The secondary turns N 2 over the primary turns N 1, times the secondary current I 2, drops into the denominator, in place of the primary current I 1.':
      [['times the secondary current', 'I2'], ['place of the primary current', 'I1']],
    "Finally, the secondary voltage U 2 divided by the secondary current I 2 is the load impedance Z itself, by Ohm's law on the secondary.":
      [['the secondary voltage U 2 divided by the secondary current I 2', ['U2', 'I2']], ['the load impedance', 'Z']],
    'So an impedance reflected to the primary, Z dash, is the load impedance Z multiplied by the turns ratio N 1 over N 2, squared. Its angle does not change.':
      [['reflected to the primary', 'Z′'], ['turns ratio N 1 over N 2 squared', ['N1', 'N2']]],
    'Numbers: a 20 thousand to 400 volt transformer, and a load impedance Z of 1.6 ohms at angle 30 degrees. First the turns ratio N 1 over N 2, from the rated voltages U 1 n and U 2 n.':
      [['the rated voltages', ['U1n', 'U2n']], ['and a load', ['@done:1', '@write:2']], ['degrees', '@done:2'], ['rated voltages', '@done:3']],
    'The rated secondary voltage U 2 n, 400 volts, goes underneath. The turns ratio N 1 over N 2 is 50.':
      [['400 volts', '400'], ['over N 2 is 50', '50']],
    'The turns ratio N 1 over N 2, 50, goes into the squared factor.':
      [['over N 2 50', '50']],
    'The load impedance, 1.6 ohms at 30 degrees, takes the place of Z.':
      [['place of Z', 'Z']],
    '50 squared is 2500.':
      [['is 2500', '2500']],
    "Check with Ohm's law on each side. The secondary current I 2 is 230.9 volts over 1.6 ohms, 144.3 amps. The primary current I 1 is 50 times smaller, and 11547 volts over 2.887 amps is again 4000 ohms.":
      [['secondary current', 'I2'], ['144.3 amps', '144.3'], ['2.887 amps', '2.887'], ['4000 ohms', '4000']],
    'Voltages and currents reflect too. The reflected voltage U 2 dash is the secondary voltage U 2 times the ratio, the reflected current I 2 dash is the secondary current I 2 divided by it, and the reflected impedance Z 2 dash is the impedance Z 2 times the ratio squared. After reflecting, the whole circuit is at one voltage level.':
      [['The reflected voltage U 2 dash', 'U2′'], ['the reflected current I 2 dash', 'I2′'], ['the reflected impedance Z 2 dash', 'Z2′'], ['too', ['@done:1', '@write:2']], ['After reflecting', '@done:2']],
    'To sum up: the voltage ratio U 1 over U 2 is the turns ratio N 1 over N 2, the current ratio I 1 over I 2 is its inverse, and impedances scale with the ratio squared, from Z to Z dash.':
      [['the voltage ratio', ['U2', 'U1']], ['the current ratio', ['I1', 'I2']], ['impedances scale', ['Z′', 'Z']], ['To sum up', ['@done:1', '@write:2']], ['impedances scale', '@done:2']],
  },
  'ee-transformer/rating-plate': {
    'A real transformer is not ideal. Its windings have resistance, some flux leaks, and the core heats up. The good news: for network calculations all of that collapses into one series impedance Z k, and the rating plate tells you its value. For example, 22.4 plus j 76.8 ohms for this 250 kilovolt ampere transformer.':
      [['22.4 plus j 76.8', ['22.4', 'j 76.8']], ['250 kilovolt ampere', '250'], ['one series impedance', '@write:2'], ['22.4 plus', '@done:2']],
    'Here is the full equivalent circuit, reflected to the primary. In series: the winding resistances R 1 and R 2 dash, and the leakage reactances X 1 and X 2 dash. Across the middle: the core, with a resistance R F e for the iron losses and a magnetising reactance X m for the magnetising current.':
      [['winding resistances', ['fig:R1', "fig:R2'"]], ['leakage reactances', ['fig:jX1', "fig:jX2'"]], ['the core', 'fig:core'], ['a resistance R F e for the iron losses', 'fig:RFe'], ['a magnetising reactance', 'fig:jXm'], ['Here is', '@draw']],
    'Two tests measure it. The open circuit test measures the core: the no load losses P 0. The short circuit test measures the windings: the short circuit impedance z k and the load losses P k.':
      [['measures the core', 'fig:core'], ['the no load losses', 'P0'], ['measures the windings', 'fig:windings(short-circuittest)'], ['the short circuit impedance', 'zk'], ['the load losses', 'Pk'], ['The open circuit', '@write:2'], ['the short circuit impedance', '@done:2']],
    'The magnetising current is only a few per cent of the load current. So in load flow and hand calculations we drop the core branch, and only the short circuit resistance R k in series with the short circuit reactance X k remains.':
      [['magnetising current', 'fig:jXm'], ['the core branch', 'fig:core'], ['the short circuit resistance R k in series with the short circuit reactance X k', ['fig:Rk', 'fig:jXk']], ['The magnetising', '@draw']],
    'These are the values on the rating plate: the rated power S N, the rated voltages U 1 n and U 2 n, the short circuit impedance z k in per cent, the load losses P k, and the no load losses P 0.':
      [['the rated power', 'SN'], ['rated voltages', ['U1n', 'U2n']], ['impedance z k in per cent', 'zk'], ['the load losses', 'Pk'], ['the no load losses', 'P0'], ['the rated power', '@write:2'], ['impedance z k in per cent', '@done:2']],
    'And these formulas turn the plate into ohms. The per unit resistance r k is the load losses P k divided by the rated power S N. The per unit reactance x k is the square root of the per unit impedance z k squared minus the per unit resistance r k squared. And the short circuit resistance R k in ohms is the per unit resistance r k times the rated voltage U N squared, divided by the rated power S N. Let us derive that one, so you see where it comes from.':
      [['The per unit resistance r k is', 'rk'], ['The per unit reactance x k is', 'xk'], ['the short circuit resistance R k in ohms is', 'Rk'], ['The per unit resistance r k is', '@write:2'], ['And the short circuit resistance', '@done:2']],
    'The load losses P k are the copper losses at the rated current I N. Each phase loses the short circuit resistance R k times the rated current I N squared, and there are three phases.':
      [['are the copper losses', 'Pk'], ['the short circuit resistance R k times the rated current', ['Rk', 'IN']], ['three phases', '3'], ['The load', ['@done:1', '@write:2']], ['the short circuit resistance R k times', '@done:2']],
    'The rated current I N comes from the rated power S N: it is the rated power S N divided by root 3 times the rated voltage U N. Substitute it.':
      [['rated current', 'IN']],
    'The rated power S N over root 3 times the rated voltage U N slides in where the rated current I N was, inside a square.':
      [['The rated power S N over root 3 times the rated voltage U N', ['SN', 'UN']], ['where the rated current I N was', 'IN']],
    'Square the fraction: square the top and the bottom. Root 3 squared is 3.':
      [['Root 3 squared', '3']],
    'The 3 phases in front and the 3 underneath cancel.':
      [['The 3 phases', '3']],
    'The rated voltage U N squared leaves the right side and lands on the left, on top.':
      [['The rated voltage U N squared', 'UN']],
    'The rated power S N squared leaves the right side and lands on the left, underneath.':
      [['The rated power S N squared', 'SN']],
    'Read it from right to left: the short circuit resistance R k is equal to the load losses P k times the rated voltage U N squared, divided by the rated power S N squared.':
      [['the short circuit resistance R k is equal', 'Rk']],
    'The short circuit resistance R k crosses over to the left.':
      [['The short circuit resistance R k crosses', 'Rk']],
    'Now in per unit. A per unit value, here the per unit resistance r k, is the ohm value over the base impedance Z b. Put in the short circuit resistance R k we just found.':
      [['A per unit value', 'rk'], ['the base impedance', 'Zb'], ['the short circuit resistance', 'Rk']],
    'The base impedance Z b is the base voltage U b squared over the base power S b: here the rated voltage U N squared over the rated power S N.':
      [['The base impedance', 'Zb']],
    'The rated voltage U N squared over the rated power S N takes the place of the base impedance Z b.':
      [['place of the base impedance', 'Zb']],
    'The rated voltage U N squared cancels completely, and the rated power S N over its own square leaves 1 over the rated power. So the per unit resistance r k is just the load losses P k divided by the rated power S N.':
      [['The rated voltage U N squared cancels', 'UN'], ['So the per unit resistance', 'rk']],
    'The rated power S N squared shrinks to the rated power S N.':
      [['The rated power S N squared shrinks', 'SN']],
    'Now a real plate: 250 kilovolt amperes, 20 thousand to 400 volts, a short circuit impedance z k of 5 per cent, and load losses P k of 3500 watts. First the per unit resistance r k.':
      [['First the per unit resistance', 'rk'], ['400 volts', '@done:1'], ['First the per unit resistance', '@done:2']],
    '3500 watts goes on top.':
      [['3500 watts', '3500']],
    '250 thousand volt amperes goes underneath. The per unit resistance r k is 0.014.':
      [['The per unit resistance r k is 0.014', ['rk', '0.014']]],
    'Then the per unit reactance x k, by Pythagoras: the square root of the per unit impedance z k squared minus the per unit resistance r k squared.':
      [['Then the per unit reactance', 'xk']],
    'The per unit impedance z k, 0.05, goes in first.':
      [['The per unit impedance z k 0.05', ['zk', '0.05']]],
    'The per unit resistance r k, 0.014, is subtracted.':
      [['The per unit resistance r k 0.014', ['rk', '0.014']]],
    '0.0025 minus 0.000196 is 0.002304, and its root is 0.048. Almost all of the 5 per cent is reactance.':
      [['is 0.002304', '0.002304'], ['is 0.048', '0.048']],
    'For ohms at the primary we need the base impedance Z b with the primary voltage U N: 20 thousand squared over 250 thousand, which is 1600 ohms.':
      [['base impedance', 'Zb'], ['1600 ohms', '1600']],
    'The short circuit resistance R k is 0.014 times 1600, which is 22.4 ohms.':
      [['The short circuit resistance R k is', 'Rk'], ['22.4 ohms', '22.4']],
    'The short circuit reactance X k is 0.048 times 1600, which is 76.8 ohms.':
      [['The short circuit reactance X k is', 'Xk'], ['76.8 ohms', '76.8']],
    'Check with the direct formula: 3500 times 20 thousand squared, over 250 thousand squared, is 22.4 ohms again.':
      [['22.4 ohms', '22.4']],
    'On the 400 volt side the per unit values are the same, but the base impedance Z b is only 400 squared over 250 thousand, 0.64 ohms. So the short circuit reactance X k is 0.048 times 0.64, which is 0.0307 ohms. In ohms the side matters, in per unit it does not.':
      [['the base impedance', 'Zb'], ['0.64 ohms', '0.64'], ['So the short circuit reactance', 'Xk'], ['0.0307 ohms', '0.0307'], ['0.0307 ohms', '@done']],
    'Your turn: a 160 kilovolt ampere transformer. Same five steps.':
      [['160 kilovolt ampere', '160']],
    'The per unit resistance r k from the load losses P k over the rated power S N, the per unit reactance x k by Pythagoras, then both times the base impedance Z b of the side you want.':
      [['The per unit resistance', 'rk']],
    'For large transformers the per unit reactance x k is practically the per unit impedance z k. That is why hand calculations often drop the resistance.':
      [['the per unit reactance', 'xk'], ['the per unit impedance', 'zk']],
    'The recipe: the per unit resistance r k is the load losses P k over the rated power S N. The per unit reactance x k is the square root of the per unit impedance z k squared minus the per unit resistance r k squared. And the ohms, R k and X k, are per unit times the rated voltage U N squared over the rated power S N.':
      [['the per unit resistance r k is', 'rk'], ['The per unit reactance x k is', 'xk'], ['the ohms R k and X k', ['Rk', 'Xk']], ['The recipe', ['@done:1', '@write:2']], ['times the rated voltage', '@done:2']],
  },
  'ee-transformer/per-unit-transformer': {
    'In ohms, a transformer impedance Z k depends on which side you look from. That is a nuisance in a network with five voltage levels. Per unit values remove it completely: this transformer is 30.25 ohms from its 110 kilovolt side, 1 ohm from its 20 kilovolt side, and 0.25 per unit from both.':
      [['30.25 ohms', '30.25'], ['1 ohm', '1'], ['0.25 per unit', '0.25'], ['Per unit values', '@write:2'], ['0.25 per unit', '@done:2']],
    'Here is the result first: a 110 to 20 kilovolt transformer becomes a single reactance x, j 0.25 per unit, between two buses. No ratio left.':
      [['a single reactance', 'fig:j0.25pu'], ['two buses', ['fig:110kVbus', 'fig:20kVbus']], ['No ratio left', 'fig:ratio110:20hasbecome1:1'], ['Here is', '@draw']],
    'The trick is how the base voltages U b 1 and U b 2 are chosen: one base power S b for the whole network, and on each side a base voltage in the turns ratio, set by the rated voltages U 1 n and U 2 n.':
      [['a base voltage', ['Ub1', 'Ub2']], ['the turns ratio', ['U1n', 'U2n']], ['on each side', '@write'], ['the turns ratio', '@done']],
    'Each base impedance, Z b 1 or Z b 2, is its own base voltage, U b 1 or U b 2, squared, over the same base power S b. So the two differ by the ratio squared, N 1 over N 2 squared, exactly the factor reflection adds. Divide by them, and the ratio cancels.':
      [['Each base impedance', ['Zb1', 'Zb2']], ['same base power', 'Sb'], ['the ratio squared', ['N1', 'N2']], ['the ratio squared', '@done']],
    "But plate values are per unit on the transformer's own rating. On the network base, the new per unit reactance x new is the reactance from the plate, x k, times the rated voltage U N over the base voltage U b, squared, times the base power S b over the rated power S N. Let us derive it.":
      [['the new per unit reactance x new is', 'xnew'], ['the reactance from the plate', 'xk'], ['the rated voltage U N over the base voltage U b', ['UN', 'Ub']], ['the base power S b over the rated power S N', ['Sb', 'SN']], ['On the network', '@write:2'], ['the base power S b over the rated power S N', '@done:2']],
    'The per unit reactance x on the new base is ohms over the new base impedance Z b. The ohms, the reactance X k, come from the plate.':
      [['new base impedance', 'Zb'], ['The ohms', 'Xk'], ['is ohms', ['@done:1', '@write:2']], ['from the plate', '@done:2']],
    'The reactance from the plate, x k, times the rated voltage U N squared over the rated power S N, goes into the numerator.':
      [['The reactance from the plate', 'xk'], ['the rated voltage', 'UN'], ['the rated power', 'SN']],
    'The new base impedance Z b is the base voltage U b squared over the base power S b.':
      [['new base impedance', 'Zb']],
    'The base voltage U b squared over the base power S b takes the place of the base impedance Z b.':
      [['The base voltage', 'Ub'], ['the base power', 'Sb'], ['place of the base impedance', 'Zb']],
    'It climbs up and turns over: the base power S b over the base voltage U b squared.':
      [['the base power', 'Sb'], ['the base voltage', 'Ub']],
    'The base voltage U b squared swaps places with the rated power S N.':
      [['The base voltage', 'Ub'], ['the rated power', 'SN']],
    'The rated power S N goes under the base power S b.':
      [['The rated power', 'SN'], ['the base power', 'Sb']],
    'Numbers: 40 megavolt amperes, 110 to 20 kilovolts, a reactance x k of 10 per cent on the plate, on a base of 100 megavolt amperes and 110 kilovolts.':
      [['110 kilovolts', '@done:1']],
    '110 kilovolts, the rated voltage U N, on top.':
      [['110 kilovolts the rated', '110#1']],
    '110 kilovolts, the base voltage U b, underneath.':
      [['110 kilovolts the base', '110#2']],
    '100 megavolt amperes, the base power S b, on top.':
      [['100 megavolt amperes', '100']],
    '40 megavolt amperes, the rated power S N, underneath.':
      [['40 megavolt amperes', '40']],
    'The voltage ratio U N over U b is 1, so only the power ratio, S b over S N, is left.':
      [['the power ratio', ['100', '40']]],
    '0.10 times 2.5 is 0.25 per unit.':
      [['0.25 per unit', '0.25']],
    'Check from the 20 kilovolt side in ohms: the reactance X k is 1 ohm, the base impedance Z b 2 there is 4 ohms, and 1 over 4 is 0.25 again.':
      [['the reactance X k is 1 ohm', 'Xk'], ['the base impedance Z b 2 there', 'Zb2'], ['0.25 again', '0.25']],
    'One more property of three phase transformers: the vector group. Star or delta windings can shift the phase.':
      [['shift the phase', '@done:2']],
    'In per unit the magnitudes are equal, U L V the same as U H V, a 1 to 1 ratio; the group only adds the phase shift. So load current calculations ignore it. It matters for paralleling transformers and for unbalanced faults.':
      [['the magnitudes are equal', ['ULV', 'UHV']], ['In per', ['@done:1', '@write:2']], ['are equal', '@done:2'], ['the group only', '@write:3'], ['unbalanced faults', '@done:3']],
    'To sum up: change the base with this formula, from the plate reactance x k to the new per unit reactance x new, and in per unit a transformer is just a series reactance with a 1 to 1 ratio.':
      [['change the base with this formula', 'xnew'], ['To sum up', ['@done:1', '@write:2']], ['and in per unit', '@done:2']],
  },
  'ee-transformer/loaded-transformer': {
    'Now we put everything together, exactly as in Exercise 2.3: a transformer feeding a load, and the question is the load current I load.':
      [['the load current', 'Iload'], ['together', '@done:1'], ['exactly as in', '@done:2'], ['load current', '@done:3']],
    'The circuit: the source at the primary, U 1 n, the transformer as its short circuit resistance R k and reactance X k in series, and the load reflected to the primary side, Z dash load.':
      [['the source at the primary', 'fig:primarybus'], ['its short circuit resistance R k and reactance X k', ['fig:Rk', 'fig:jXk']], ['the load reflected', "fig:Z'load"], ['The circuit', '@draw']],
    'Six steps: the transformer impedance Z k from the plate, the load impedance Z L from its rating, reflect it, add in series to get Z tot, divide to get the current I, and convert back to I 2.':
      [['transformer impedance', 'Zk'], ['load impedance', 'ZL'], ['reflect it', ['N2', 'N1']], ['add in series', 'Ztot'], ['divide', 'I'], ['convert back', 'I2'], ['Six steps', ['@done:1', '@write:2']], ['convert back', '@done:2']],
    'The new piece is the load impedance Z load, from the rated power of the load S N and its rated line voltage U N. Its magnitude is the rated voltage U N squared divided by the rated power S N, and its angle phi is the arc cosine of the power factor p f.':
      [['the load impedance', 'Zload'], ['the rated power of the load', 'SN'], ['rated line voltage', 'UN'], ['angle phi', 'φ'], ['the power factor', 'pf'], ['The new', ['@done:1', '@write:2']], ['Its magnitude', '@done:2']],
    'Where does voltage squared over power come from? Per phase, the impedance Z is the phase voltage, the line voltage U over root 3, divided by the current I. Substitute the current I: the apparent power S over root 3 times the line voltage U.':
      [['the impedance Z is', 'Z'], ['the current I', 'I'], ['the apparent power S over root 3 times the line voltage U', ['S', 'U']], ['Per phase', ['@done:1', '@write:2']], ['the apparent power S over root', '@done:2']],
    'The apparent power S over root 3 times the line voltage U drops into the denominator, in place of the current I.':
      [['The apparent power S over root 3 times the line voltage U', ['S', 'U']], ['place of the current', 'I']],
    'The fraction climbs up and turns over: root 3 times the line voltage U, over the apparent power S.':
      [['root 3 times the line voltage U over the apparent power S', ['U', 'S']]],
    'Root 3 below and root 3 above cancel.':
      [['Root 3 below', '3']],
    'The line voltage U times itself is the line voltage U squared. So the impedance magnitude Z is the line voltage U squared divided by the apparent power S.':
      [['The line voltage U times itself', 'U'], ['impedance magnitude', 'Z']],
    'Numbers: a 100 kilovolt ampere load at 400 volts, with a power factor p f of 0.8 lagging.':
      [['lagging', '@done:1']],
    '400 volts, squared, goes on top.':
      [['400 volts', '400']],
    '160 thousand over 100 thousand is 1.6 ohms.':
      [['1.6 ohms', '1.6']],
    'Next we add and divide complex numbers. Remember: add in rectangular form, divide in polar form, where magnitudes divide and angles subtract.':
      [['divide in polar', '@write:2'], ['angles subtract', '@done:2']],
    'Now the chain with the 250 kilovolt ampere transformer from lesson 2. First reflect the load impedance Z L to the 20 kilovolt side.':
      [['reflect the load', 'ZL′'], ['First reflect', '@done:1']],
    'The load impedance Z L, 1.6 ohms at 36.87 degrees, goes into the formula.':
      [['The load', 'ZL']],
    'We are about to add, so convert to rectangular form: 3200 plus j 2400 ohms.':
      [['3200 plus j 2400', ['3200', 'j 2400']]],
    'Transformer and load carry the same current: they are in series, so their impedances add up to the total impedance Z tot.':
      [['their impedances add', 'Ztot']],
    '22.4 plus j 76.8 ohms takes the place of the short circuit resistance R k and reactance X k.':
      [['22.4 plus j 76.8', ['22.4', '76.8']], ['the short circuit resistance R k and reactance X k', ['Rk', 'Xk']]],
    'Real parts together, imaginary parts together: 3222.4 plus j 2476.8 ohms.':
      [['3222.4 plus j 2476.8', ['3222.4', 'j 2476.8']]],
    'The current I is the phase voltage, U 1 over root 3, divided by the impedance: 20 thousand over root 3, over the total impedance Z tot.':
      [['The current', 'I'], ['the total impedance', 'Ztot']],
    'On the secondary the current I 2 is 50 times larger: 142.05 amps.':
      [['On the secondary the current', 'I2']],
    'Check: the load voltage U L is root 3 times 1.6 times 142.05, which is 393.7 volts. A small drop across the transformer, which is what we expect.':
      [['the load voltage', 'UL'], ['393.7 volts', '393.7']],
    'The base impedance Z b 2 on the 400 volt side is 0.64 ohms.':
      [['0.64 ohms', '0.64'], ['400 volt side', '@done:1']],
    'The load in per unit, z L, is 1.6 over 0.64: 2.5 at 36.87 degrees. No reflection needed.':
      [['The load in per unit', 'zL']],
    'The load impedance Z L goes on top.':
      [['The load impedance', 'ZL']],
    'The base impedance Z b 2, 0.64 ohms, goes underneath.':
      [['The base impedance', 'Zb2']],
    'Add the transformer impedance z k: the total impedance z tot is 2.014 plus j 1.548, which is 2.540 at 37.55 degrees. Same angle as before.':
      [['Add the transformer', 'zk'], ['2.014 plus j 1.548', ['2.014', 'j 1.548']]],
    'Rated voltage u is 1 per unit, so the current i is 1 over 2.540: 0.3937 per unit.':
      [['Rated voltage', 'u'], ['the current', 'i']],
    'Times the base current I b 2, 360.8 amps, this gives the secondary current I 2, 142.05 amps. Exactly the ohm answer.':
      [['the base current', 'Ib2'], ['360.8 amps', '360.8'], ['142.05 amps', ['I2', '142.05']]],
    'The recipe in one line: the load impedance Z L is the rated voltage U N squared over the rated power S N; reflect it, add R k plus j X k, and divide the phase voltage, U 1 over root 3, by the total.':
      [['load impedance', 'ZL'], ['reflect', ['N1', 'N2']], ['add', ['Rk', 'Xk']], ['phase voltage', 'U1'], ['The recipe', '@done:1'], ['over the rated power', '@done:2']],
  },
};
