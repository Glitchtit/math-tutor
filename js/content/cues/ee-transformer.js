// Pre-scripted lecture highlights for ee-transformer (format: js/content/cues.js).
export default {
  'ee-transformer/ideal-transformer': {
    'A power system has many voltage levels: 400 kilovolts for transmission, 20 kilovolts for distribution, 400 volts in your house. To calculate across them you need to know exactly what a transformer does to voltage, current and impedance. For example, why a 1.6 ohm load on the 400 volt side looks like 4000 ohms from the 20 kilovolt side.':
      [['For example', '@write:2'], ['20 kilovolt side', '@done:2']],
    'Here is the ideal transformer: two coils wound on one iron core. The number of turns on the primary is N 1, on the secondary N 2, and the secondary feeds a load impedance Z.':
      [['The number of turns on the primary', 'fig:N1:N2'], ['a load impedance Z', 'fig:Z'], ['Here is', '@draw']],
    'An alternating flux in the core induces a voltage in each coil. By Faraday, that voltage is proportional to the number of turns.':
      [['alternating flux', 'Φm'], ['induces a voltage', 'E'], ['number of turns', 'N'], ['in the core', '@done']],
    'Both coils see the same flux. So the voltage ratio is simply the turns ratio.':
      [['voltage ratio', ['U2', 'U1']], ['turns ratio', ['N2', 'N1']], ['same flux', '@write'], ['the turns ratio', '@done']],
    'The currents go the other way. The ampere turns balance: the primary turns times the primary current is equal to the secondary turns times the secondary current. Divide both sides by the secondary turns and by the primary current: the turns ratio is equal to the secondary current divided by the primary current. The side with more turns carries the smaller current.':
      [['The currents', ['fig:I1', 'fig:I2']], ['The ampere', '@write'], ['the primary turns times the primary current', ['@done:1', '@write:2']], ['the secondary current divided by the primary current', '@done:2']],
    'And note: this only works with alternating current. With direct current the frequency f is zero, so Faraday gives an induced voltage of zero: a constant flux induces nothing.':
      [['the frequency f is zero', 'f'], ['an induced voltage of zero', 'E'], ['With direct current', '@write'], ['a constant flux', '@done']],
    'Now the trick you will use all the time. A load sits on the secondary. What impedance does the primary source see?':
      [['What impedance does the primary source see', 'Z′'], ['What impedance', '@write'], ['source see', '@done']],
    'One tool first: dividing by a fraction is multiplying by its flip. 6 divided by two thirds is 6 times three halves, which is 9.':
      [['dividing by', '@write:2'], ['its flip', '@done:2']],
    'Start from what the source sees: the primary voltage divided by the primary current. Use the voltage ratio to write the primary voltage with secondary quantities.':
      [['the primary voltage divided by the primary current', ['U1', 'I1']], ['sees', ['@done:1', '@write:2']], ['Use the voltage', '@done:2']],
    'The turns ratio times the secondary voltage slides into the numerator, where the primary voltage was.':
      [['times the secondary voltage', 'U2'], ['where the primary voltage was', 'U1']],
    'Now the current ratio. The primary current is equal to the secondary turns divided by the primary turns, times the secondary current.':
      [['The primary current is equal', 'I1']],
    'The secondary turns over the primary turns, times the secondary current, drops into the denominator, in place of the primary current.':
      [['times the secondary current', 'I2'], ['place of the primary current', 'I1']],
    "Finally, the secondary voltage divided by the secondary current is the load impedance itself, by Ohm's law on the secondary.":
      [['the secondary voltage divided by the secondary current', ['U2', 'I2']], ['the load impedance', 'Z']],
    'So an impedance reflected to the primary is multiplied by the turns ratio squared. Its angle does not change.':
      [['reflected to the primary', 'Z′'], ['turns ratio squared', ['N1', 'N2']]],
    'Numbers: a 20 thousand to 400 volt transformer, and a load of 1.6 ohms at angle 30 degrees. First the turns ratio, from the rated voltages.':
      [['the rated voltages', ['U1n', 'U2n']], ['and a load', ['@done:1', '@write:2']], ['degrees', '@done:2'], ['rated voltages', '@done:3']],
    '400 volts goes underneath. The ratio is 50.':
      [['400 volts', '400'], ['ratio is 50', '50']],
    'The ratio 50 goes into the squared factor.':
      [['ratio 50', '50']],
    'The load, 1.6 ohms at 30 degrees, takes the place of Z.':
      [['place of Z', 'Z']],
    '50 squared is 2500.':
      [['is 2500', '2500']],
    "Check with Ohm's law on each side. The secondary current is 230.9 volts over 1.6 ohms, 144.3 amps. The primary current is 50 times smaller, and 11547 volts over 2.887 amps is again 4000 ohms.":
      [['secondary current', 'I2'], ['144.3 amps', '144.3'], ['2.887 amps', '2.887'], ['4000 ohms', '4000']],
    'Voltages and currents reflect too: voltage times the ratio, current divided by it, impedance times the ratio squared. After reflecting, the whole circuit is at one voltage level.':
      [['voltage times the ratio', 'U2′'], ['current divided by it', 'I2′'], ['impedance times the ratio squared', 'Z2′'], ['too', ['@done:1', '@write:2']], ['After reflecting', '@done:2']],
    'To sum up: the voltage ratio is the turns ratio, the current ratio is its inverse, and impedances scale with the ratio squared.':
      [['the voltage ratio', ['U2', 'U1']], ['the current ratio', ['I1', 'I2']], ['impedances scale', ['Z′', 'Z']], ['To sum up', ['@done:1', '@write:2']], ['impedances scale', '@done:2']],
  },
  'ee-transformer/rating-plate': {
    'A real transformer is not ideal. Its windings have resistance, some flux leaks, and the core heats up. The good news: for network calculations all of that collapses into one series impedance, and the rating plate tells you its value. For example, 22.4 plus j 76.8 ohms for this 250 kilovolt ampere transformer.':
      [['22.4 plus j 76.8', ['22.4', 'j 76.8']], ['250 kilovolt ampere', '250'], ['one series impedance', '@write:2'], ['22.4 plus', '@done:2']],
    'Here is the full equivalent circuit, reflected to the primary. In series: the winding resistances and the leakage reactances. Across the middle: the core, with a resistance for the iron losses and a magnetising reactance for the magnetising current.':
      [['winding resistances', ['fig:R1', "fig:R2'"]], ['leakage reactances', ['fig:jX1', "fig:jX2'"]], ['the core', 'fig:core'], ['a resistance for the iron losses', 'fig:RFe'], ['a magnetising reactance', 'fig:jXm'], ['Here is', '@draw']],
    'Two tests measure it. The open circuit test measures the core: the no load losses. The short circuit test measures the windings: the short circuit impedance and the load losses.':
      [['measures the core', 'fig:core'], ['the no load losses', 'P0'], ['measures the windings', 'fig:windings(short-circuittest)'], ['the short circuit impedance', 'zk'], ['the load losses', 'Pk'], ['The open circuit', '@write:2'], ['the short circuit impedance', '@done:2']],
    'The magnetising current is only a few per cent of the load current. So in load flow and hand calculations we drop the core branch, and only the short circuit resistance in series with the short circuit reactance remains.':
      [['magnetising current', 'fig:jXm'], ['the core branch', 'fig:core'], ['the short circuit resistance in series with the short circuit reactance', ['fig:Rk', 'fig:jXk']], ['The magnetising', '@draw']],
    'These are the values on the rating plate: the rated power, the rated voltages, the short circuit impedance in per cent, the load losses, and the no load losses.':
      [['the rated power', 'SN'], ['rated voltages', ['U1n', 'U2n']], ['impedance in per cent', 'zk'], ['the load losses', 'Pk'], ['the no load losses', 'P0'], ['the rated power', '@write:2'], ['impedance in per cent', '@done:2']],
    'And these formulas turn the plate into ohms. The per unit resistance is the load losses divided by the rated power. The per unit reactance is the square root of the per unit impedance squared minus the per unit resistance squared. And the short circuit resistance in ohms is the per unit resistance times the rated voltage squared, divided by the rated power. Let us derive that one, so you see where it comes from.':
      [['The per unit resistance is', 'rk'], ['The per unit reactance is', 'xk'], ['the short circuit resistance in ohms is', 'Rk'], ['The per unit resistance is', '@write:2'], ['And the short circuit resistance', '@done:2']],
    'The load losses are the copper losses at rated current. Each phase loses the short circuit resistance times the rated current squared, and there are three phases.':
      [['are the copper losses', 'Pk'], ['the short circuit resistance times the rated current', ['Rk', 'IN']], ['three phases', '3'], ['The load', ['@done:1', '@write:2']], ['the short circuit resistance times', '@done:2']],
    'The rated current comes from the rated power: it is the rated power divided by root 3 times the rated voltage. Substitute it.':
      [['rated current', 'IN']],
    'The rated power over root 3 times the rated voltage slides in where the rated current was, inside a square.':
      [['The rated power over root 3 times the rated voltage', ['SN', 'UN']], ['where the rated current was', 'IN']],
    'Square the fraction: square the top and the bottom. Root 3 squared is 3.':
      [['Root 3 squared', '3']],
    'The 3 phases in front and the 3 underneath cancel.':
      [['The 3 phases', '3']],
    'The rated voltage squared leaves the right side and lands on the left, on top.':
      [['The rated voltage squared', 'UN']],
    'The rated power squared leaves the right side and lands on the left, underneath.':
      [['The rated power squared', 'SN']],
    'Read it from right to left: the short circuit resistance is equal to the load losses times the rated voltage squared, divided by the rated power squared.':
      [['the short circuit resistance is equal', 'Rk']],
    'The short circuit resistance crosses over to the left.':
      [['The short circuit resistance crosses', 'Rk']],
    'Now in per unit. A per unit value is the ohm value over the base impedance. Put in the short circuit resistance we just found.':
      [['A per unit value', 'rk'], ['the base impedance', 'Zb'], ['the short circuit resistance', 'Rk']],
    'The base impedance is the base voltage squared over the base power: here the rated voltage squared over the rated power.':
      [['The base impedance', 'Zb']],
    'The rated voltage squared over the rated power takes the place of the base impedance.':
      [['place of the base impedance', 'Zb']],
    'The rated voltage squared cancels completely, and the rated power over the rated power squared leaves 1 over the rated power. So the per unit resistance is just the load losses divided by the rated power.':
      [['The rated voltage squared cancels', 'UN'], ['So the per unit resistance', 'rk']],
    'The rated power squared shrinks to the rated power.':
      [['The rated power squared shrinks', 'SN']],
    'Now a real plate: 250 kilovolt amperes, 20 thousand to 400 volts, a short circuit impedance of 5 per cent, and load losses of 3500 watts. First the per unit resistance.':
      [['First the per unit resistance', 'rk'], ['400 volts', '@done:1'], ['First the per unit resistance', '@done:2']],
    '3500 watts goes on top.':
      [['3500 watts', '3500']],
    '250 thousand volt amperes goes underneath. The per unit resistance is 0.014.':
      [['The per unit resistance is 0.014', ['rk', '0.014']]],
    'Then the per unit reactance, by Pythagoras: the square root of the per unit impedance squared minus the per unit resistance squared.':
      [['Then the per unit reactance', 'xk']],
    'The per unit impedance, 0.05, goes in first.':
      [['The per unit impedance 0.05', ['zk', '0.05']]],
    'The per unit resistance, 0.014, is subtracted.':
      [['The per unit resistance 0.014', ['rk', '0.014']]],
    '0.0025 minus 0.000196 is 0.002304, and its root is 0.048. Almost all of the 5 per cent is reactance.':
      [['is 0.002304', '0.002304'], ['is 0.048', '0.048']],
    'For ohms at the primary we need the base impedance with the primary voltage: 20 thousand squared over 250 thousand, which is 1600 ohms.':
      [['base impedance', 'Zb'], ['1600 ohms', '1600']],
    'The short circuit resistance is 0.014 times 1600, which is 22.4 ohms.':
      [['The short circuit resistance is', 'Rk'], ['22.4 ohms', '22.4']],
    'The short circuit reactance is 0.048 times 1600, which is 76.8 ohms.':
      [['The short circuit reactance is', 'Xk'], ['76.8 ohms', '76.8']],
    'Check with the direct formula: 3500 times 20 thousand squared, over 250 thousand squared, is 22.4 ohms again.':
      [['22.4 ohms', '22.4']],
    'On the 400 volt side the per unit values are the same, but the base impedance is only 400 squared over 250 thousand, 0.64 ohms. So the short circuit reactance is 0.048 times 0.64, which is 0.0307 ohms. In ohms the side matters, in per unit it does not.':
      [['the base impedance', 'Zb'], ['0.64 ohms', '0.64'], ['So the short circuit reactance', 'Xk'], ['0.0307 ohms', '0.0307'], ['0.0307 ohms', '@done']],
    'Your turn: a 160 kilovolt ampere transformer. Same five steps.':
      [['160 kilovolt ampere', '160']],
    'The per unit resistance from the load losses over the rated power, the per unit reactance by Pythagoras, then both times the base impedance of the side you want.':
      [['The per unit resistance', 'rk']],
    'For large transformers the per unit reactance is practically the per unit impedance. That is why hand calculations often drop the resistance.':
      [['the per unit reactance', 'xk'], ['the per unit impedance', 'zk']],
    'The recipe: the per unit resistance is the load losses over the rated power. The per unit reactance is the square root of the per unit impedance squared minus the per unit resistance squared. And ohms are per unit times the rated voltage squared over the rated power.':
      [['the per unit resistance is', 'rk'], ['The per unit reactance is', 'xk'], ['ohms are per unit', ['Rk', 'Xk']], ['The recipe', ['@done:1', '@write:2']], ['times the rated voltage', '@done:2']],
  },
  'ee-transformer/per-unit-transformer': {
    'In ohms, a transformer impedance depends on which side you look from. That is a nuisance in a network with five voltage levels. Per unit values remove it completely: this transformer is 30.25 ohms from its 110 kilovolt side, 1 ohm from its 20 kilovolt side, and 0.25 per unit from both.':
      [['30.25 ohms', '30.25'], ['1 ohm', '1'], ['0.25 per unit', '0.25'], ['Per unit values', '@write:2'], ['0.25 per unit', '@done:2']],
    'Here is the result first: a 110 to 20 kilovolt transformer becomes a single reactance, j 0.25 per unit, between two buses. No ratio left.':
      [['a single reactance', 'fig:j0.25pu'], ['two buses', ['fig:110kVbus', 'fig:20kVbus']], ['No ratio left', 'fig:ratio110:20hasbecome1:1'], ['Here is', '@draw']],
    'The trick is how the base voltages are chosen: one base power for the whole network, and on each side a base voltage in the turns ratio.':
      [['a base voltage', ['Ub1', 'Ub2']], ['the turns ratio', ['U1n', 'U2n']], ['on each side', '@write'], ['the turns ratio', '@done']],
    'Each base impedance is its base voltage squared over the same base power. So the two differ by the ratio squared, exactly the factor reflection adds. Divide by them, and the ratio cancels.':
      [['Each base impedance', ['Zb1', 'Zb2']], ['same base power', 'Sb'], ['the ratio squared', ['N1', 'N2']], ['the ratio squared', '@done']],
    "But plate values are per unit on the transformer's own rating. On the network base, the new per unit reactance is the reactance from the plate, times the rated voltage over the base voltage, squared, times the base power over the rated power. Let us derive it.":
      [['the new per unit reactance is', 'xnew'], ['the reactance from the plate', 'xk'], ['the rated voltage over the base voltage', ['UN', 'Ub']], ['the base power over the rated power', ['Sb', 'SN']], ['On the network', '@write:2'], ['the base power over the rated power', '@done:2']],
    'Per unit on the new base is ohms over the new base impedance. The ohms come from the plate.':
      [['new base impedance', 'Zb'], ['The ohms', 'Xk'], ['is ohms', ['@done:1', '@write:2']], ['from the plate', '@done:2']],
    'The reactance from the plate, times the rated voltage squared over the rated power, goes into the numerator.':
      [['The reactance from the plate', 'xk'], ['the rated voltage', 'UN'], ['the rated power', 'SN']],
    'The new base impedance is the base voltage squared over the base power.':
      [['new base impedance', 'Zb']],
    'The base voltage squared over the base power takes the place of the base impedance.':
      [['The base voltage', 'Ub'], ['the base power', 'Sb'], ['place of the base impedance', 'Zb']],
    'It climbs up and turns over: the base power over the base voltage squared.':
      [['the base power', 'Sb'], ['the base voltage', 'Ub']],
    'The base voltage squared swaps places with the rated power.':
      [['The base voltage', 'Ub'], ['the rated power', 'SN']],
    'The rated power goes under the base power.':
      [['The rated power', 'SN'], ['the base power', 'Sb']],
    'Numbers: 40 megavolt amperes, 110 to 20 kilovolts, a reactance of 10 per cent on the plate, on a base of 100 megavolt amperes and 110 kilovolts.':
      [['110 kilovolts', '@done:1']],
    '110 kilovolts rated, on top.':
      [['110 kilovolts rated', '110#1']],
    '110 kilovolts base, underneath.':
      [['110 kilovolts base', '110#2']],
    '100 megavolt amperes base, on top.':
      [['100 megavolt amperes', '100']],
    '40 megavolt amperes rated, underneath.':
      [['40 megavolt amperes', '40']],
    'The voltage ratio is 1, so only the power ratio is left.':
      [['the power ratio', ['100', '40']]],
    '0.10 times 2.5 is 0.25 per unit.':
      [['0.25 per unit', '0.25']],
    'Check from the 20 kilovolt side in ohms: the reactance is 1 ohm, the base impedance there is 4 ohms, and 1 over 4 is 0.25 again.':
      [['the reactance is 1 ohm', 'Xk'], ['the base impedance there', 'Zb2'], ['0.25 again', '0.25']],
    'One more property of three phase transformers: the vector group. Star or delta windings can shift the phase.':
      [['shift the phase', '@done:2']],
    'In per unit the magnitudes are equal, a 1 to 1 ratio; the group only adds the phase shift. So load current calculations ignore it. It matters for paralleling transformers and for unbalanced faults.':
      [['the magnitudes are equal', ['ULV', 'UHV']], ['In per', ['@done:1', '@write:2']], ['are equal', '@done:2'], ['the group only', '@write:3'], ['unbalanced faults', '@done:3']],
    'To sum up: change the base with this formula, and in per unit a transformer is just a series reactance with a 1 to 1 ratio.':
      [['change the base with this formula', 'xnew'], ['To sum up', ['@done:1', '@write:2']], ['and in per unit', '@done:2']],
  },
  'ee-transformer/loaded-transformer': {
    'Now we put everything together, exactly as in Exercise 2.3: a transformer feeding a load, and the question is the load current.':
      [['the load current', 'Iload'], ['together', '@done:1'], ['exactly as in', '@done:2'], ['load current', '@done:3']],
    'The circuit: the source at the primary, the transformer as its short circuit resistance and reactance in series, and the load reflected to the primary side.':
      [['the source at the primary', 'fig:primarybus'], ['its short circuit resistance and reactance', ['fig:Rk', 'fig:jXk']], ['the load reflected', "fig:Z'load"], ['The circuit', '@draw']],
    'Six steps: transformer impedance from the plate, load impedance from its rating, reflect it, add in series, divide, and convert back.':
      [['transformer impedance', 'Zk'], ['load impedance', 'ZL'], ['reflect it', ['N2', 'N1']], ['add in series', 'Ztot'], ['divide', 'I'], ['convert back', 'I2'], ['Six steps', ['@done:1', '@write:2']], ['convert back', '@done:2']],
    'The new piece is the load impedance, from the rated power of the load and its rated line voltage. Its magnitude is the rated voltage squared divided by the rated power, and its angle phi is the arc cosine of the power factor.':
      [['the load impedance', 'Zload'], ['the rated power of the load', 'SN'], ['rated line voltage', 'UN'], ['angle phi', 'φ'], ['the power factor', 'pf'], ['The new', ['@done:1', '@write:2']], ['Its magnitude', '@done:2']],
    'Where does voltage squared over power come from? Per phase, the impedance is phase voltage over current. Substitute the current: the apparent power over root 3 times the line voltage.':
      [['the impedance is', 'Z'], ['over current', 'I'], ['the apparent power over root 3 times the line voltage', ['S', 'U']], ['Per phase', ['@done:1', '@write:2']], ['the apparent power over root', '@done:2']],
    'The apparent power over root 3 times the line voltage drops into the denominator, in place of the current.':
      [['The apparent power over root 3 times the line voltage', ['S', 'U']], ['place of the current', 'I']],
    'The fraction climbs up and turns over: root 3 times the line voltage, over the apparent power.':
      [['root 3 times the line voltage over the apparent power', ['U', 'S']]],
    'Root 3 below and root 3 above cancel.':
      [['Root 3 below', '3']],
    'The line voltage times itself is the line voltage squared. So the impedance magnitude is the line voltage squared divided by the apparent power.':
      [['The line voltage times itself', 'U'], ['impedance magnitude', 'Z']],
    'Numbers: a 100 kilovolt ampere load at 400 volts, power factor 0.8 lagging.':
      [['lagging', '@done:1']],
    '400 volts, squared, goes on top.':
      [['400 volts', '400']],
    '160 thousand over 100 thousand is 1.6 ohms.':
      [['1.6 ohms', '1.6']],
    'Next we add and divide complex numbers. Remember: add in rectangular form, divide in polar form, where magnitudes divide and angles subtract.':
      [['divide in polar', '@write:2'], ['angles subtract', '@done:2']],
    'Now the chain with the 250 kilovolt ampere transformer from lesson 2. First reflect the load to the 20 kilovolt side.':
      [['reflect the load', 'ZL′'], ['First reflect', '@done:1']],
    'The load, 1.6 ohms at 36.87 degrees, goes into the formula.':
      [['The load', 'ZL']],
    'We are about to add, so convert to rectangular form: 3200 plus j 2400 ohms.':
      [['3200 plus j 2400', ['3200', 'j 2400']]],
    'Transformer and load carry the same current: they are in series, so their impedances add.':
      [['their impedances add', 'Ztot']],
    '22.4 plus j 76.8 ohms takes the place of the short circuit resistance and reactance.':
      [['22.4 plus j 76.8', ['22.4', '76.8']], ['the short circuit resistance and reactance', ['Rk', 'Xk']]],
    'Real parts together, imaginary parts together: 3222.4 plus j 2476.8 ohms.':
      [['3222.4 plus j 2476.8', ['3222.4', 'j 2476.8']]],
    'The current is the phase voltage over the impedance: 20 thousand over root 3, over the total impedance.':
      [['The current', 'I'], ['the total impedance', 'Ztot']],
    'On the secondary the current is 50 times larger: 142.05 amps.':
      [['On the secondary the current', 'I2']],
    'Check: the load voltage is root 3 times 1.6 times 142.05, which is 393.7 volts. A small drop across the transformer, which is what we expect.':
      [['the load voltage', 'UL'], ['393.7 volts', '393.7']],
    'The base impedance on the 400 volt side is 0.64 ohms.':
      [['0.64 ohms', '0.64'], ['400 volt side', '@done:1']],
    'The load in per unit is 1.6 over 0.64: 2.5 at 36.87 degrees. No reflection needed.':
      [['The load in per unit', 'zL']],
    'The load impedance goes on top.':
      [['The load impedance', 'ZL']],
    'The base impedance, 0.64 ohms, goes underneath.':
      [['The base impedance', 'Zb2']],
    'Add the transformer: 2.014 plus j 1.548, which is 2.540 at 37.55 degrees. Same angle as before.':
      [['Add the transformer', 'zk'], ['2.014 plus j 1.548', ['2.014', 'j 1.548']]],
    'Rated voltage is 1 per unit, so the current is 1 over 2.540: 0.3937 per unit.':
      [['Rated voltage', 'u'], ['the current', 'i']],
    'Times the base current, 360.8 amps, gives 142.05 amps. Exactly the ohm answer.':
      [['the base current', 'Ib2'], ['360.8 amps', '360.8'], ['142.05 amps', ['I2', '142.05']]],
    'The recipe in one line: the load impedance is the rated voltage squared over the rated power; reflect it, add, and divide the phase voltage by the total.':
      [['load impedance', 'ZL'], ['reflect', ['N1', 'N2']], ['add', ['Rk', 'Xk']], ['phase voltage', 'U1'], ['The recipe', '@done:1'], ['over the rated power', '@done:2']],
  },
};
