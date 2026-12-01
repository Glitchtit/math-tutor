// Pre-scripted lecture highlights for ee-symmetrical (format: js/content/cues.js).
export default {
  'ee-symmetrical/symmetrical-components': {
    'Most faults in a power grid hit one phase only. About 70 percent are a single line touching ground. Then the three phases are no longer a tidy balanced set, and per-phase analysis breaks down.':
      [['hit one phase only', 'Ia'], ['in a power', ['@done:1', '@write:2']], ['About 70 percent', ['@done:2', '@write:3']], ['touching ground', '@done']],
    'This lesson gives you the rescue: symmetrical components. Any three phasors, however lopsided, are the sum of three balanced sets.':
      [['Any three phasors', 'unbalanced'], ['three balanced sets', ['zero', 'positive', 'negative']], ['gives you', '@write'], ['the sum of', '@done']],
    'Here are the three sets. Positive sequence: equal lengths, 120 degrees apart, a then b then c, like a healthy generator.':
      [['Positive sequence', 'fig:positive(1)'], ['a then b then c', 'fig:a→b→c'], ['Here are the three sets', '@draw']],
    'Negative sequence is also balanced, but the order is reversed: a, then c, then b. Zero sequence is three equal phasors, all pointing the same way.':
      [['Negative sequence', 'fig:negative(2)'], ['a, then c, then b', 'fig:a→c→b'], ['Zero sequence', 'fig:zero(0)'], ['three equal phasors', 'fig:allinphase'], ['Negative sequence', '@write'], ['three equal phasors', '@done']],
    'To write these sets compactly we use the operator a: a phasor of length 1 at 120 degrees. Multiplying by a turns anything by 120 degrees and keeps its length.':
      [['the operator a', 'a'], ['length 1 at 120 degrees', '1∠12'], ['we use the operator', '@write:2'], ['Multiplying by a', '@done']],
    'Two facts carry the whole lesson. a squared is 1 at 240 degrees, which is also the conjugate of a. And 1 plus a plus a squared is zero: three unit arrows 120 degrees apart cancel.':
      [['a squared is 1', '@write'], ['is zero', '@done']],
    'Phase a is the reference. Phase b gets the same zero part, the positive part turned by a squared, and the negative part turned by a. Phase c gets the turns the other way round.':
      [['Phase a is the reference', 'Va'], ['Phase b gets', 'Vb'], ['Phase c gets', 'Vc'], ['Phase a', ['@done:1', '@write:2']], ['the positive part', '@done']],
    'In matrix form, the vector of phase voltages is equal to the transformation matrix, times the vector of sequence voltages. Each row of the matrix is one of those three lines.':
      [['the vector of phase voltages', 'Vabc'], ['the transformation matrix', 'Ts'], ['the vector of sequence voltages', 'V012'], ['In matrix form', '@write'], ['Each row of the matrix', '@done']],
    'Where does the one third in the way back come from? Start by adding the three phase equations.':
      [['adding the three phase equations', ['Va', 'Vb', 'Vc']], ['Where does', '@write'], ['Start by adding', ['@done:1', '@write:2']], ['phase equations', '@done']],
    'The three zero sequence voltages gather into 3 times the zero sequence voltage.':
      [['The three zero sequence voltages', 'Va0']],
    'The three positive parts gather, leaving 1 plus a squared plus a in a bracket.':
      [['positive parts', 'Va1']],
    'The negative parts gather the same way.':
      [['negative parts', 'Va2']],
    'Zero times anything is zero, so only 3 times the zero sequence voltage survives.':
      [['3 times the zero sequence voltage', 'Va0']],
    'The 3 leaves the zero sequence voltage and goes underneath the sum on the left.':
      [['The 3 leaves', '3']],
    'Read it from right to left: the zero sequence part is the average of the three phases. The same trick, after turning the voltage of phase b by a and the voltage of phase c by a squared, gives the positive sequence voltage.':
      [['the zero sequence part', 'Va0'], ['the average of the three phases', ['Va', 'Vb', 'Vc']]],
    'Now the lecture example with numbers: the current in phase a is 1 at 0 degrees, the current in phase b is 1 at 20 degrees, and the current in phase c is 1 at 120 degrees, in amperes. Zero sequence first.':
      [['the current in phase a', 'Ia'], ['the current in phase b', 'Ib'], ['the current in phase c', 'Ic'], ['Zero sequence first', 'Ia0'], ['at 0 degrees', ['@done:1', '@write:2']], ['in amperes', ['@done:2', '@write:3']]],
    '1 at 0 degrees drops in for the current in phase a.':
      [['1 at 0 degrees', '1∠ 0']],
    '1 at 20 degrees for phase b.':
      [['1 at 20 degrees', '1∠2']],
    'And 1 at 120 degrees for phase c.':
      [['1 at 120 degrees', '1∠12']],
    'Polar phasors are added in rectangular form. 1 at 20 degrees is 0.940 plus j 0.342; 1 at 120 degrees is minus 0.5 plus j 0.866.':
      [['1 at 20 degrees is', '1∠2'], ['0.940', '0.940'], ['1 at 120 degrees is', '1∠12'], ['minus 0.5', '0.5']],
    'Add the real parts and the imaginary parts separately: 1.440 plus j 1.208.':
      [['1.440', '1.440'], ['j 1.208', '1.208']],
    'Back to polar: length 1.879, angle 40 degrees.':
      [['length 1.879', '1.879∠4']],
    'Divide by 3: the zero sequence current is 0.626 amperes at 40 degrees.':
      [['the zero sequence current is', 'Ia0'], ['0.626', '0.626∠4']],
    'Positive sequence: the current in phase b gets multiplied by a, and the current in phase c by a squared.':
      [['the current in phase b gets multiplied by a', 'Ib'], ['the current in phase c by a squared', 'Ic']],
    'The current in phase a goes in unchanged.':
      [['The current in phase a', 'Ia']],
    'The current in phase b goes in next to its a.':
      [['The current in phase b', 'Ib']],
    'The current in phase c goes in next to a squared.':
      [['The current in phase c', 'Ic']],
    'Multiplying by a adds 120 degrees, so 20 becomes 140. Multiplying by a squared adds 240, so 120 becomes 360, which is the same as 0.':
      [['20 becomes 140', '1∠14'], ['120 becomes 360', '1∠36']],
    'In rectangular form: 1, plus minus 0.766 plus j 0.643, plus 1.':
      [['minus 0.766', '0.766']],
    'The sum is 1.234 plus j 0.643, which is 1.391 at 27.5 degrees.':
      [['1.234', '1.234'], ['1.391', '1.391∠27.']],
    'Divide by 3: the positive sequence current is 0.464 amperes at 27.5 degrees.':
      [['the positive sequence current is', 'Ia1'], ['0.464', '0.464∠27.']],
    'Negative sequence: now the a terms swap. The current in phase b gets a squared, and the current in phase c gets a.':
      [['The current in phase b gets a squared', 'Ib'], ['the current in phase c gets a', 'Ic']],
    'The current in phase b goes in next to a squared.':
      [['The current in phase b', 'Ib']],
    'The current in phase c goes in next to a.':
      [['The current in phase c', 'Ic']],
    '20 plus 240 is 260 degrees, and 120 plus 120 is 240 degrees.':
      [['260 degrees', '1∠26'], ['240 degrees', '1∠24']],
    '1 at 260 degrees is minus 0.174 minus j 0.985. 1 at 240 degrees is minus 0.5 minus j 0.866.':
      [['1 at 260 degrees', '1∠26'], ['1 at 240 degrees', '1∠24']],
    'The sum is 0.326 minus j 1.851, which is 1.879 at minus 80 degrees.':
      [['0.326', '0.326'], ['1.879', '1.879∠']],
    'Divide by 3: the negative sequence current is 0.626 amperes at minus 80 degrees.':
      [['the negative sequence current is', 'Ia2'], ['0.626', '0.626∠']],
    'Check: add the three parts of phase a. The real parts give 1 and the imaginary parts cancel. We are back at the current in phase a, 1 at 0 degrees.':
      [['the three parts of phase a', ['Ia0', 'Ia1', 'Ia2']], ['back at the current in phase a', 'Ia']],
    'Here is that check as a picture: the three parts of phase a, tip to tail. Their sum is the current in phase a. Press Rotate and they spin together.':
      [['the three parts of phase a', ['0.626∠4', '0.464∠27.', '0.626∠']], ['Their sum is the current in phase a', '1∠']],
    'MATLAB does the whole split in one matrix product. Run it: the magnitudes and angles match our hand calculation, and the transformation matrix times the result gives the phase currents back.':
      [['the transformation matrix times the result', 'Ts']],
    'One more property: power. The three phase power is three times the sum of the sequence powers: the voltage times the conjugate of the current, for each sequence.':
      [['The three phase power', 'Sabc'], ['the sequence powers', ['Va0', 'Ia0', 'Va1', 'Ia1', 'Va2', 'Ia2']], ['property', '@done:1'], ['the sequence powers', '@done']],
    'With the power invariant transform, one over the square root of 3 times the transformation matrix, the factor 3 disappears.':
      [['the transformation matrix', 'Ts'], ['one over the square root of 3', '@write'], ['the factor 3', '@done']],
    'Right: only the positive sequence carries power here. 3 times 2300 times cos 30 degrees is about 5976 watts.':
      [['the positive sequence carries power', ['Va1', 'Ia1']], ['5976 watts', '5976'], ['3 times 2300', '@write'], ['is about', '@done']],
    'To sum up: the zero part is the average, and the positive and negative parts are averages after turning phases b and c by a and a squared.':
      [['the zero part', 'Va0'], ['the positive and negative parts', ['Va1', 'Va2']], ['sum up', ['@done:1', '@write:2']], ['by a and a squared', '@done']],
  },
  'ee-symmetrical/sequence-impedances': {
    'Now we know how to split currents into sequences. Next question: what impedance does each sequence see? A line, a machine and a transformer each answer differently.':
      [['what impedance does each sequence see', ['Z1', 'Z2', 'Z0']], ['split currents', '@write:2'], ['each sequence see', '@done']],
    'Three facts first. The neutral current is the sum of the line currents, which is 3 times the zero sequence current. With no neutral, there is no zero sequence current. And line to line voltages never have a zero sequence part.':
      [['The neutral current', 'In'], ['the sum of the line currents', ['Ia', 'Ib', 'Ic']], ['the zero sequence current', 'Ia0'], ['first', ['@done:1', '@write:2']], ['of the line', '@done:2'], ['With no neutral', '@write:3'], ['a zero sequence part', '@done']],
    'Here is a transposed line. Each conductor has its own impedance Z, and every pair of conductors is coupled by the same mutual impedance M.':
      [['its own impedance Z', 'fig:Z'], ['mutual impedance M', 'fig:M'], ['Here is a transposed line', '@draw']],
    'One fact we will need: since 1 plus a plus a squared is zero, a plus a squared is minus 1.':
      [['zero a plus', '@write'], ['minus 1', '@done']],
    'K V L along phase a: the drop is its own current times the self impedance, plus the currents of b and c times the mutual impedance.':
      [['its own current times the self impedance', ['Ia', 'Z']], ['the currents of b and c times the mutual impedance', ['Ib', 'Ic', 'M']], ['phase a', ['@done:1', '@write:2']], ['plus the currents', '@done']],
    'For positive sequence, the current in phase b is a squared times the current in phase a. The current in phase c is a times the current in phase a. Substitute them.':
      [['the current in phase b is a squared', 'Ib'], ['The current in phase c is a times', 'Ic']],
    'Every term ends in the current in phase a. Take it out as a common factor.':
      [['ends in the current in phase a', 'Ia']],
    'Both mutual terms contain the mutual impedance. Take it out too.':
      [['Take it out', 'M']],
    'a squared plus a is minus 1.':
      [['minus 1', '1']],
    'Plus the mutual impedance times minus 1 is minus the mutual impedance.':
      [['minus the mutual impedance', 'M']],
    'Divide both sides by the current in phase a: the impedance that positive sequence current sees is the self impedance minus the mutual impedance. Negative sequence gives the same, so the negative sequence impedance equals the positive sequence impedance.':
      [['the self impedance minus the mutual impedance', ['Z', 'M']], ['equals the positive sequence impedance', 'Z1']],
    'Zero sequence: all three currents are equal, the same zero sequence current.':
      [['the same zero sequence current', 'I0']],
    'Take out the zero sequence current.':
      [['the zero sequence current', 'I0']],
    'One mutual impedance plus another is 2 times the mutual impedance.':
      [['2 times', '2']],
    'Divide by the zero sequence current: the zero sequence impedance is the self impedance plus 2 times the mutual impedance. The neighbours no longer cancel, they push the same way. That is why the zero sequence impedance is so much bigger.':
      [['the zero sequence impedance is', 'Z0'], ['the self impedance plus 2 times the mutual impedance', ['Z', '2', 'M']]],
    'With numbers: the self impedance is j 1.2 ohms and the mutual impedance is j 0.4 ohms.':
      [['the self impedance is j 1.2', '1.2'], ['the mutual impedance is j 0.4', '0.4'], ['the self impedance is', ['@done:1', '@write:2']], ['and the mutual impedance is', ['@done:2', '@write:3']]],
    'j 1.2 takes the place of the self impedance.':
      [['j 1.2', '1.2']],
    'j 0.4 takes the place of the mutual impedance.':
      [['j 0.4', '0.4']],
    'j 1.2 minus j 0.4 is j 0.8 ohms, for both positive and negative sequence.':
      [['j 0.8 ohms', '0.8']],
    'j 1.2 for the self impedance.':
      [['j 1.2', '1.2']],
    'j 0.4 for the mutual impedance, twice.':
      [['j 0.4', '0.4']],
    'j 1.2 plus j 0.8 is j 2 ohms.':
      [['j 2 ohms', '2.0']],
    'The zero sequence impedance is 2.5 times the positive sequence impedance, right in the typical range of 2 to 3.5.':
      [['The zero sequence impedance', 'Z0'], ['2.5', '2.5'], ['the positive sequence impedance', 'Z1']],
    'Check: the zero sequence impedance plus 2 times the positive sequence impedance, divided by 3, must give back the self impedance. It gives j 1.2 ohms.':
      [['the zero sequence impedance plus 2 times the positive sequence impedance', ['Z0', 'Z1']], ['j 1.2 ohms', '1.2']],
    'Now the synchronous machine. Only the positive network has a source. Negative has just the negative sequence impedance. Zero has the zero sequence impedance of the winding, plus 3 times the neutral impedance.':
      [['the positive network', 'fig:positive'], ['a source', 'fig:Ea'], ['just the negative sequence impedance', 'fig:Z₂'], ['the zero sequence impedance of the winding', 'fig:Z₀g'], ['3 times the neutral impedance', 'fig:3Zₙ'], ['Now the synchronous machine', '@draw']],
    'Why 3 times the neutral impedance? K V L from the terminal through the winding and the neutral impedance to ground.':
      [['the winding', 'Z0g'], ['the neutral impedance', 'Zn'], ['Why 3 times', '@write'], ['K V L', ['@done:1', '@write:2']], ['and the neutral impedance', '@done']],
    'The neutral carries all three zero sequence currents: the neutral current is 3 times the zero sequence current.':
      [['the neutral current is 3 times the zero sequence current', 'In']],
    'Take out minus the zero sequence current.':
      [['minus the zero sequence current', 'Ia0']],
    'The bracket is the zero sequence impedance: the winding impedance plus 3 times the neutral impedance.':
      [['the zero sequence impedance', 'Z0'], ['the winding impedance plus 3 times the neutral impedance', ['Z0g', 'Zn']]],
    'With the winding impedance equal to j 0.05 and the neutral impedance equal to j 0.04 per unit.':
      [['the winding impedance', 'Z0g'], ['the neutral impedance', 'Zn'], ['and the neutral impedance', ['@done:1', '@write:2']], ['per unit', ['@done:2', '@write:3']]],
    'j 0.05 for the winding impedance.':
      [['j 0.05', '0.05']],
    'j 0.04 for the neutral impedance.':
      [['j 0.04', '0.04']],
    '3 times j 0.04 is j 0.12, so the zero sequence impedance is j 0.17 per unit.':
      [['j 0.12', '0.12'], ['the zero sequence impedance', 'Z0']],
    'Check with the zero sequence current equal to 1: the two drops add up to j 0.17.':
      [['the zero sequence current equal to 1', 'Ia0'], ['j 0.17', '0.17']],
    'Transformers are simpler: the same leakage impedance in all three sequences. Only the zero sequence path depends on the winding connection. That is the next lesson.':
      [['the same leakage impedance', 'Zleakage'], ['are simpler', ['@done:1', '@write:2']], ['leakage impedance', '@done:2'], ['Only the zero sequence', '@write:3'], ['That is the next', '@done']],
    'Right: the neutral carries 3 times the zero sequence current, so the single phase zero network needs 3 times the neutral impedance to give the same drop.':
      [['3 times the zero sequence current', 'Ia0'], ['3 times the neutral impedance', 'Zn']],
    'Right: one third of the sum, 0.3 amperes at 30 degrees.':
      [['0.3 amperes', '0.3∠3'], ['Right', '@write'], ['0.3 amperes', '@done']],
    'To sum up the sequence impedances.':
      [['the sequence impedances', ['@done:1', '@write:2']]],
  },
  'ee-symmetrical/sequence-networks': {
    'To calculate a fault we need the three sequence networks of the whole system. The positive and negative networks copy the system element by element. The zero network does not, and transformers are the reason.':
      [['The positive and negative networks', ['fig:positivesequence', 'fig:negativesequence']], ['The zero network', 'fig:zerosequence'], ['transformers', ['fig:T1', 'fig:T2']], ['the three sequence networks', '@draw']],
    'A star winding passes zero sequence current only if its star point is grounded. A delta lets it circulate inside, but none reaches the lines.':
      [['zero sequence current', ['@done:1', '@write:2']], ['reaches the lines', '@done']],
    'That gives these zero sequence equivalents. Yg to Yg: the zero sequence impedance in series from the high side to the low side, the only connection that passes zero sequence through.':
      [['Yg to Yg', 'fig:Yg–Yg'], ['That gives these', '@draw']],
    'Yg to delta: the grounded side sees the zero sequence impedance down to the reference, and the delta side is open. Delta to delta, or any ungrounded star: open.':
      [['Yg to delta', 'fig:Yg–Δ'], ['Delta to delta', 'fig:Δ–Δ'], ['any ungrounded star', 'fig:Y–Yg'], ['Yg to delta', '@write'], ['any ungrounded star', '@done']],
    'The recipe has three steps. Positive network with sources. Negative network: same shape, no sources. Zero network: machine branches with 3 times the neutral impedance, and the transformers by the table.':
      [['3 times the neutral impedance', 'Zn'], ['Positive network', '@write:2'], ['machine branches', '@done']],
    'Here is our example: a generator grounded through a neutral reactance, a delta to grounded star step up transformer, a line, a grounded star to delta step down transformer, and an ungrounded motor.':
      [['a generator', 'fig:G'], ['through a neutral reactance', 'fig:Xn'], ['step up transformer', 'fig:T1'], ['a line', 'fig:line'], ['step down transformer', 'fig:T2'], ['an ungrounded motor', 'fig:M'], ['Here is our example', '@draw']],
    'All values must be on one base, 50 megavolt amperes. Remember: base impedance is base voltage squared, divided by base power.':
      [['base impedance', 'Zb'], ['base voltage squared', 'Ub'], ['base power', 'Sb'], ['Remember', '@write'], ['divided by base power', '@done']],
    'How do we move a per unit value to a new base? Start from the fact that the ohms do not change.':
      [['the ohms do not change', 'ZΩ'], ['How do we move', '@write'], ['Start from the fact', ['@done:1', '@write:2']], ['do not change', '@done']],
    'Divide both sides by the new base impedance.':
      [['the new base impedance', 'Zbnew']],
    'The new base impedance leaves the right side and goes underneath the left.':
      [['The new base impedance', 'Zbnew']],
    'The new per unit reactance crosses to the left side.':
      [['The new per unit reactance', 'Xnew']],
    'The old base voltage squared, divided by the old base power, replaces the old base impedance.':
      [['The old base voltage squared, divided by the old base power', ['Uold', 'Sold']], ['the old base impedance', 'Zbold']],
    'The new base voltage squared, divided by the new base power, replaces the new base impedance.':
      [['The new base voltage squared, divided by the new base power', ['Unew', 'Snew']], ['the new base impedance', 'Zbnew']],
    'Dividing by a fraction means multiplying by its flip. So the new per unit reactance is the old per unit reactance, times the new base power divided by the old base power. Then times the ratio of the old to the new base voltage, squared.':
      [['the new per unit reactance is', 'Xnew'], ['the old per unit reactance', 'Xold'], ['the new base power divided by the old base power', ['Snew', 'Sold']], ['the old to the new base voltage', ['Uold', 'Unew']]],
    'The generator: its subtransient reactance is 0.2 on its own 25 megavolt amperes. Move it to 50 megavolt amperes.':
      [['0.2', '0.2'], ['25 megavolt amperes', '25'], ['50 megavolt amperes', '50'], ['0.2 on its own', ['@done:1', '@write:2']], ['Move it to', ['@done:2', '@write:3']]],
    '0.2 for the old per unit reactance.':
      [['0.2', '0.2']],
    '50 for the new base power.':
      [['50', '50']],
    '25 for the old base power.':
      [['25', '25']],
    'And 11 kilovolts, the same on both bases.':
      [['11 kilovolts', '11']],
    '0.2 times 2 times 1 is 0.40 per unit.':
      [['0.40 per unit', '0.40']],
    'Check: both give 0.968 ohms. The reactance itself did not change, only its yardstick.':
      [['0.968 ohms', '0.968']],
    'Now the rest of the system. The generator values all double.':
      [['The generator values all double', ['0.32', '0.10', '0.08']], ['Now the rest', '@write'], ['The generator values', ['@done:1', '@write:2']], ['all double', '@done']],
    'The zero sequence branch of the generator is its zero sequence reactance plus 3 times the neutral reactance: 0.10 plus 0.24, which is 0.34.':
      [['its zero sequence reactance plus 3 times the neutral reactance', ['X0', 'Xn']], ['0.34', '0.34']],
    'Transformer 1 is already rated 50 megavolt amperes, so it stays 0.10.':
      [['Transformer 1', 'XT1'], ['0.10', '0.10']],
    'Transformer 2 is rated 25 megavolt amperes, so 0.08 doubles to 0.16.':
      [['Transformer 2', 'XT2'], ['0.16', '0.16']],
    'On the 110 kilovolt line the base impedance is 110 squared over 50, which is 242 ohms.':
      [['the base impedance', 'Zb'], ['242 ohms', '242']],
    '24.2 ohms over 242 is 0.10 per unit, and the zero sequence value is 2.5 times that, 0.25.':
      [['24.2 ohms', '24.2'], ['0.10 per unit', '0.10'], ['the zero sequence value', 'XL0']],
    'The motor goes from 20 to 50 megavolt amperes: 0.2 times 2.5 is 0.50, and its zero sequence reactance becomes 0.20.':
      [['The motor', 'XM1'], ['0.50', '0.50'], ['its zero sequence reactance becomes 0.20', 'XM0']],
    'And here are the three networks. Positive: both sources, all reactances in a chain. Negative: the same chain with no sources, and the generator at 0.32.':
      [['Positive', 'fig:positivesequence'], ['both sources', ['fig:EG', 'fig:EM']], ['Negative', 'fig:negativesequence'], ['the generator at 0.32', 'fig:j0.32'], ['And here are the three networks', '@draw']],
    'Zero: the generator is cut off by the delta of transformer 1. Transformers 1 and 2 connect their grounded star buses to the reference. Bus 4 floats, because transformer 2 has its delta there and the motor is ungrounded.':
      [['Zero', 'fig:zerosequence'], ['the delta of transformer 1', 'fig:T1'], ['Transformers 1 and 2', ['fig:T1', 'fig:T2']], ['Bus 4 floats', 'fig:Mfloats'], ['Zero the generator', '@write'], ['Bus 4 floats', '@done']],
    'Right: the grounded side sees the zero sequence impedance to the reference, and the delta side is open.':
      [['the zero sequence impedance', 'Z0']],
    'To sum up: one base for everything, 3 times the neutral impedance in the zero network, and the transformer connections decide where zero sequence current can flow.':
      [['3 times the neutral impedance', 'Zn'], ['sum up', ['@done:1', '@write:2']], ['3 times the neutral impedance', '@done']],
  },
  'ee-symmetrical/lg-fault': {
    'Seventy percent of faults are a single line touching ground. This lesson turns everything so far into one formula for that fault current.':
      [['one formula for that fault current', 'Ia'], ['This lesson turns', '@write:2'], ['for that fault current', '@done']],
    'Seen from the fault point F, each sequence network is a Thevenin equivalent. Only the positive network has a source, the pre fault voltage E.':
      [['the pre fault voltage E', 'E'], ['each sequence network', '@write:2'], ['Only the positive', '@done']],
    'The fault conditions: phases b and c carry no current, and phase a sits on the fault impedance.':
      [['phases b and c carry no current', ['Ib', 'Ic']], ['the fault impedance', 'Zf'], ['and phase a', ['@done:1', '@write:2']], ['on the fault', '@done']],
    'Put the current in phase b equal to zero, and the current in phase c equal to zero, into the formula for the positive sequence current.':
      [['the current in phase b equal to zero', 'Ib'], ['the current in phase c equal to zero', 'Ic'], ['the positive sequence current', 'Ia1']],
    'Zero times a is zero, so the positive sequence current is one third of the current in phase a.':
      [['the positive sequence current', 'Ia1'], ['of the current in phase a', 'Ia']],
    'The negative and zero sequence currents give exactly the same. All three sequence currents are equal, so the three networks must be in series.':
      [['The negative and zero sequence currents', ['Ia2', 'Ia0']]],
    'Now the voltage. Phase a voltage is the sum of its three sequence voltages, and it equals the fault impedance times the current in phase a.':
      [['Phase a voltage', 'Va'], ['three sequence voltages', ['Va1', 'Va2', 'Va0']], ['the fault impedance times the current in phase a', ['Zf', 'Ia']]],
    'The current in phase a is 3 times the positive sequence current. Substitute it. This is where 3 times the fault impedance comes from.':
      [['The current in phase a is', 'Ia'], ['3 times the positive sequence current', 'Ia1'], ['3 times the fault impedance', 'Zf']],
    'Replace each sequence voltage by its Thevenin equivalent.':
      [['each sequence voltage', ['Va1', 'Va2', 'Va0']]],
    'The pre fault voltage minus the positive sequence impedance times the positive sequence current replaces the positive sequence voltage.':
      [['the positive sequence voltage', 'Va1']],
    'Minus the negative sequence impedance times the positive sequence current replaces the negative sequence voltage.':
      [['the negative sequence voltage', 'Va2']],
    'Minus the zero sequence impedance times the positive sequence current replaces the zero sequence voltage.':
      [['the zero sequence voltage', 'Va0']],
    'Every term on the right ends in the positive sequence current. Take it out.':
      [['ends in the positive sequence current', 'Ia1']],
    'The bracket leaves the right side and goes underneath the pre fault voltage.':
      [['underneath the pre fault voltage', 'E']],
    'Read it from right to left: the positive sequence current is equal to the pre fault voltage, divided by a sum. The sum is the positive, negative and zero sequence impedances, plus 3 times the fault impedance.':
      [['the positive sequence current is', 'Ia1'], ['the pre fault voltage', 'E'], ['the positive, negative and zero sequence impedances', ['Z1', 'Z2', 'Z0']], ['3 times the fault impedance', 'Zf']],
    'And the fault current is three times that.':
      [['the fault current', 'Ia']],
    'Here is the picture: the three networks in series with 3 times the fault impedance, one current through all of them.':
      [['with 3 times the fault impedance', 'fig:3Zf'], ['one current', 'fig:Ia1'], ['Here is the picture', '@draw']],
    'Dividing complex numbers is easiest in polar form: divide the lengths and subtract the angles.':
      [['in polar form', '@write'], ['subtract the angles', '@done']],
    'The lecture example, at node 4. Put in the three Thevenin impedances, with the fault impedance equal to zero.':
      [['the fault impedance equal to zero', 'Zf'], ['Put in the three', ['@done:1', '@write:2']], ['equal to zero', ['@done:2', '@write:3']]],
    'The positive sequence impedance goes in first.':
      [['The positive sequence impedance', 'Z1']],
    'Then the negative sequence impedance.':
      [['the negative sequence impedance', 'Z2']],
    'Then the zero sequence impedance.':
      [['the zero sequence impedance', 'Z0']],
    'And zero for the fault impedance.':
      [['the fault impedance', 'Zf']],
    'Add the real parts and the imaginary parts: 0.9215 plus j 3.4123.':
      [['0.9215', '0.9215'], ['j 3.4123', '3.4123']],
    'In polar form that is 3.5345 at 74.89 degrees.':
      [['3.5345', '3.5345∠74.8']],
    '1 divided by it: 0.2829 at minus 74.89 degrees per unit.':
      [['0.2829', '0.2829∠']],
    'Times 3: the fault current is 0.849 per unit at minus 74.89 degrees, the lecture result.':
      [['the fault current', 'Ia'], ['0.849', '0.8488∠']],
    'Check: the total impedance times the positive sequence current gives back 1 at 0 degrees.':
      [['the total impedance', '3.5345∠74.8'], ['the positive sequence current', 'Ia1']],
    'Now a full example from a one line diagram, the type of Exercise 4.2. A generator, a line, a Yg to Yg transformer, another line, and the fault at node 4.':
      [['A generator', 'fig:G'], ['a line', 'fig:line#1'], ['a Yg to Yg transformer', 'fig:Yg–Yg'], ['another line', 'fig:line#2'], ['the fault at node 4', 'fig:LG'], ['Now a full example', '@draw']],
    'Positive network: with the source shorted, everything is one series chain. 0.15 plus 0.20 plus 0.10 plus 0.10 is j 0.55.':
      [['Positive network', 'Z1'], ['j 0.55', '0.55'], ['everything is one', ['@done:1', '@write:2']], ['0.15 plus', '@done']],
    'Negative: only the generator changes, so j 0.50.':
      [['Negative', 'Z2'], ['the generator changes', 'XG2'], ['j 0.50', '0.50']],
    'Zero: the generator is solidly grounded and Yg to Yg passes, so all four zero sequence values add: j 0.95.':
      [['Zero', 'Z0'], ['all four zero sequence values', ['XG0', 'XL120', 'XT', 'XL340']], ['j 0.95', '0.95']],
    'j 0.55 for the positive sequence impedance.':
      [['the positive sequence impedance', 'Z1']],
    'j 0.50 for the negative sequence impedance.':
      [['the negative sequence impedance', 'Z2']],
    'j 0.95 for the zero sequence impedance.':
      [['the zero sequence impedance', 'Z0']],
    'The sum is j 2. One over j 2 is minus j 0.5 per unit.':
      [['minus j 0.5', '0.5']],
    'Times 3: the fault current is 1.5 per unit.':
      [['the fault current', 'Ia'], ['1.5 per unit', '1.5']],
    'The base current at 110 kilovolts and 100 megavolt amperes is 525 amperes.':
      [['The base current', 'Ibase'], ['525 amperes', '525']],
    'So the fault current is about 787 amperes.':
      [['787 amperes', '787']],
    'Check: the three sequence voltages add up to zero. A bolted fault holds phase a at zero volts.':
      [['holds phase a', 'Va']],
    'Right: the loop carries the positive sequence current, but the fault impedance carries three times that.':
      [['the loop carries the positive sequence current', 'Ia1'], ['the fault impedance', 'Zf']],
    'To sum up: three Thevenin impedances in series with 3 times the fault impedance, and the fault current is three times the sequence current.':
      [['three Thevenin impedances', ['Z1', 'Z2', 'Z0']], ['3 times the fault impedance', 'Zf'], ['the fault current', 'Ia'], ['the sequence current', ['Ia1', 'Ia2', 'Ia0']], ['sum up', '@done:1'], ['and the fault current', '@done']],
  },
};
