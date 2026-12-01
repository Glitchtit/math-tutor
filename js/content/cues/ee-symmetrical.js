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
    'Phase a is the reference: its voltage V a is the zero sequence voltage V a 0, plus the positive sequence voltage V a 1, plus the negative sequence voltage V a 2. Phase b gets the same zero sequence voltage V a 0, the positive sequence voltage V a 1 turned by a squared, and the negative sequence voltage V a 2 turned by a. Phase c gets the turns the other way round.':
      [['Phase a is the reference', 'Va'], ['Phase b gets', 'Vb'], ['Phase c gets', 'Vc'], ['Phase a', ['@done:1', '@write:2']], ['V a 1 turned by a squared', '@done']],
    'In matrix form, the vector of phase voltages V a b c is equal to the transformation matrix T s, times the vector of sequence voltages V 0 1 2. Each row of the matrix is one of those three lines.':
      [['the vector of phase voltages', 'Vabc'], ['the transformation matrix', 'Ts'], ['the vector of sequence voltages', 'V012'], ['In matrix form', '@write'], ['Each row of the matrix', '@done']],
    'Where does the one third in the way back come from? Start by adding the three phase equations.':
      [['adding the three phase equations', ['Va', 'Vb', 'Vc']], ['Where does', '@write'], ['Start by adding', ['@done:1', '@write:2']], ['phase equations', '@done']],
    'The three zero sequence voltages V a 0 gather into 3 times V a 0.':
      [['The three zero sequence voltages', 'Va0']],
    'The three positive sequence voltages V a 1 gather, leaving 1 plus a squared plus a in a bracket.':
      [['positive sequence voltages V a 1', 'Va1']],
    'The negative sequence voltages V a 2 gather the same way.':
      [['negative sequence voltages V a 2', 'Va2']],
    'Zero times anything is zero, so only 3 times the zero sequence voltage V a 0 survives.':
      [['3 times the zero sequence voltage', 'Va0']],
    'The 3 leaves the zero sequence voltage V a 0 and goes underneath the sum on the left.':
      [['The 3 leaves', '3']],
    'Read it from right to left: the zero sequence voltage V a 0 is the average of the three phase voltages V a, V b and V c. The same trick, after turning the voltage of phase b, V b, by a and the voltage of phase c, V c, by a squared, gives the positive sequence voltage V a 1.':
      [['the zero sequence voltage V a 0', 'Va0'], ['the average of the three phase voltages', ['Va', 'Vb', 'Vc']]],
    'Now the lecture example with numbers: the current in phase a, I a, is 1 at 0 degrees, the current in phase b, I b, is 1 at 20 degrees, and the current in phase c, I c, is 1 at 120 degrees, in amperes. The zero sequence current I a 0 comes first.':
      [['the current in phase a', 'Ia'], ['the current in phase b', 'Ib'], ['the current in phase c', 'Ic'], ['The zero sequence current I a 0', 'Ia0'], ['at 0 degrees', ['@done:1', '@write:2']], ['in amperes', ['@done:2', '@write:3']]],
    '1 at 0 degrees drops in for the current in phase a, I a.':
      [['1 at 0 degrees', '1∠ 0']],
    '1 at 20 degrees for the current in phase b, I b.':
      [['1 at 20 degrees', '1∠2']],
    'And 1 at 120 degrees for the current in phase c, I c.':
      [['1 at 120 degrees', '1∠12']],
    'Polar phasors are added in rectangular form. 1 at 20 degrees is 0.940 plus j 0.342; 1 at 120 degrees is minus 0.5 plus j 0.866.':
      [['1 at 20 degrees is', '1∠2'], ['0.940', '0.940'], ['1 at 120 degrees is', '1∠12'], ['minus 0.5', '0.5']],
    'Add the real parts and the imaginary parts separately: 1.440 plus j 1.208.':
      [['1.440', '1.440'], ['j 1.208', '1.208']],
    'Back to polar: length 1.879, angle 40 degrees.':
      [['length 1.879', '1.879∠4']],
    'Divide by 3: the zero sequence current I a 0 is 0.626 amperes at 40 degrees.':
      [['the zero sequence current I a 0', 'Ia0'], ['0.626', '0.626∠4']],
    'For the positive sequence current I a 1, the current in phase b, I b, gets multiplied by a, and the current in phase c, I c, by a squared.':
      [['the current in phase b, I b, gets multiplied by a', 'Ib'], ['the current in phase c, I c, by a squared', 'Ic']],
    'The current in phase a, I a, goes in unchanged.':
      [['The current in phase a', 'Ia']],
    'The current in phase b, I b, goes in next to its a.':
      [['The current in phase b', 'Ib']],
    'The current in phase c, I c, goes in next to a squared.':
      [['The current in phase c', 'Ic']],
    'Multiplying by a adds 120 degrees, so 20 becomes 140. Multiplying by a squared adds 240, so 120 becomes 360, which is the same as 0.':
      [['20 becomes 140', '1∠14'], ['120 becomes 360', '1∠36']],
    'In rectangular form: 1, plus minus 0.766 plus j 0.643, plus 1.':
      [['minus 0.766', '0.766']],
    'The sum is 1.234 plus j 0.643, which is 1.391 at 27.5 degrees.':
      [['1.234', '1.234'], ['1.391', '1.391∠27.']],
    'Divide by 3: the positive sequence current I a 1 is 0.464 amperes at 27.5 degrees.':
      [['the positive sequence current I a 1', 'Ia1'], ['0.464', '0.464∠27.']],
    'For the negative sequence current I a 2, the a terms swap. The current in phase b, I b, gets a squared, and the current in phase c, I c, gets a.':
      [['The current in phase b, I b, gets a squared', 'Ib'], ['the current in phase c, I c, gets a', 'Ic']],
    'The current in phase b, I b, goes in next to a squared.':
      [['The current in phase b', 'Ib']],
    'The current in phase c, I c, goes in next to a.':
      [['The current in phase c', 'Ic']],
    '20 plus 240 is 260 degrees, and 120 plus 120 is 240 degrees.':
      [['260 degrees', '1∠26'], ['240 degrees', '1∠24']],
    '1 at 260 degrees is minus 0.174 minus j 0.985. 1 at 240 degrees is minus 0.5 minus j 0.866.':
      [['1 at 260 degrees', '1∠26'], ['1 at 240 degrees', '1∠24']],
    'The sum is 0.326 minus j 1.851, which is 1.879 at minus 80 degrees.':
      [['0.326', '0.326'], ['1.879', '1.879∠']],
    'Divide by 3: the negative sequence current I a 2 is 0.626 amperes at minus 80 degrees.':
      [['the negative sequence current I a 2', 'Ia2'], ['0.626', '0.626∠']],
    'Check: add the three sequence currents of phase a, I a 0, I a 1 and I a 2. The real parts give 1 and the imaginary parts cancel. We are back at the current in phase a, I a, 1 at 0 degrees.':
      [['the three sequence currents of phase a', ['Ia0', 'Ia1', 'Ia2']], ['back at the current in phase a', 'Ia']],
    'Here is that check as a picture: the three sequence currents of phase a, I a 0, I a 1 and I a 2, tip to tail. Their sum is the current in phase a, I a. Press Rotate and they spin together.':
      [['the three sequence currents of phase a', ['0.626∠4', '0.464∠27.', '0.626∠']], ['Their sum is the current in phase a', '1∠']],
    'MATLAB does the whole split in one matrix product. Run it: the magnitudes and angles match our hand calculation, and the transformation matrix T s times the result gives the phase currents I a, I b and I c back.':
      [['the transformation matrix T s times the result', 'Ts']],
    'One more property: power. The three phase power S a b c is three times the sum of the sequence powers. Each one is a sequence voltage times the conjugate of the same sequence current: V a 0 times I a 0 conjugate, V a 1 times I a 1 conjugate, and V a 2 times I a 2 conjugate.':
      [['The three phase power', 'Sabc'], ['the sequence powers', ['Va0', 'Ia0', 'Va1', 'Ia1', 'Va2', 'Ia2']], ['property', '@done:1'], ['the sequence powers', '@done']],
    'With the power invariant transform, one over the square root of 3 times the transformation matrix T s, the factor 3 disappears.':
      [['the transformation matrix', 'Ts'], ['one over the square root of 3', '@write'], ['the factor 3', '@done']],
    'Right: only the positive sequence carries power here, the positive sequence voltage V a 1 times the conjugate of the positive sequence current I a 1. The active power P is 3 times 2300 times cos 30 degrees, which is about 5976 watts.':
      [['the positive sequence carries power', ['Va1', 'Ia1']], ['5976 watts', '5976'], ['3 times 2300', '@write'], ['is about', '@done']],
    'To sum up: the zero sequence voltage V a 0 is the average, and the positive and negative sequence voltages V a 1 and V a 2 are averages after turning phases b and c by a and a squared.':
      [['the zero sequence voltage V a 0', 'Va0'], ['the positive and negative sequence voltages', ['Va1', 'Va2']], ['sum up', ['@done:1', '@write:2']], ['by a and a squared', '@done']],
  },
  'ee-symmetrical/sequence-impedances': {
    'Now we know how to split currents into sequences. Next question: what impedance does each sequence see? Those are the sequence impedances Z 1, Z 2 and Z 0. A line, a machine and a transformer each answer differently.':
      [['what impedance does each sequence see', ['Z1', 'Z2', 'Z0']], ['split currents', '@write:2'], ['each sequence see', '@done']],
    'Three facts first. The neutral current I n is the sum of the line currents I a, I b and I c, which is 3 times the zero sequence current I a 0. With no neutral, there is no zero sequence current I a 0. And the line to line voltages V a b, V b c and V c a never have a zero sequence part.':
      [['The neutral current', 'In'], ['the sum of the line currents', ['Ia', 'Ib', 'Ic']], ['the zero sequence current', 'Ia0'], ['first', ['@done:1', '@write:2']], ['of the line', '@done:2'], ['With no neutral', '@write:3'], ['a zero sequence part', '@done']],
    'Here is a transposed line. Each conductor has its own impedance Z, and every pair of conductors is coupled by the same mutual impedance M.':
      [['its own impedance Z', 'fig:Z'], ['mutual impedance M', 'fig:M'], ['Here is a transposed line', '@draw']],
    'One fact we will need: since 1 plus a plus a squared is zero, a plus a squared is minus 1.':
      [['zero a plus', '@write'], ['minus 1', '@done']],
    'K V L along phase a: the voltage drop delta V a is its own current I a times the self impedance Z, plus the currents of b and c, I b and I c, times the mutual impedance M.':
      [['its own current I a times the self impedance Z', ['Ia', 'Z']], ['the currents of b and c, I b and I c, times the mutual impedance M', ['Ib', 'Ic', 'M']], ['phase a', ['@done:1', '@write:2']], ['plus the currents', '@done']],
    'For positive sequence, the current in phase b, I b, is a squared times the current in phase a, I a. The current in phase c, I c, is a times the current in phase a, I a. Substitute them.':
      [['the current in phase b, I b, is a squared', 'Ib'], ['The current in phase c, I c, is a times', 'Ic']],
    'Every term ends in the current in phase a, I a. Take the current I a out as a common factor.':
      [['ends in the current in phase a', 'Ia']],
    'Both mutual terms contain the mutual impedance M. Take the mutual impedance M out too.':
      [['Take the mutual impedance M out', 'M']],
    'a squared plus a is minus 1.':
      [['minus 1', '1']],
    'Plus the mutual impedance M, times minus 1, is minus the mutual impedance M.':
      [['minus the mutual impedance', 'M']],
    'Divide both sides by the current in phase a, I a. The impedance that positive sequence current sees, the positive sequence impedance Z 1, is the self impedance Z minus the mutual impedance M. Negative sequence gives the same, so the negative sequence impedance Z 2 equals the positive sequence impedance Z 1.':
      [['the self impedance Z minus the mutual impedance M', ['Z', 'M']], ['equals the positive sequence impedance', 'Z1']],
    'Zero sequence: all three currents are equal, the same zero sequence current I 0.':
      [['the same zero sequence current', 'I0']],
    'Take out the zero sequence current I 0.':
      [['the zero sequence current', 'I0']],
    'One mutual impedance M plus another is 2 times the mutual impedance, 2 M.':
      [['2 times', '2']],
    'Divide by the zero sequence current I 0: the zero sequence impedance Z 0 is the self impedance Z plus 2 times the mutual impedance M. The neighbours no longer cancel, they push the same way. That is why the zero sequence impedance Z 0 is so much bigger.':
      [['the zero sequence impedance Z 0', 'Z0'], ['the self impedance Z plus 2 times the mutual impedance M', ['Z', '2', 'M']]],
    'With numbers: the self impedance Z is j 1.2 ohms and the mutual impedance M is j 0.4 ohms.':
      [['the self impedance Z is j 1.2', '1.2'], ['the mutual impedance M is j 0.4', '0.4'], ['the self impedance Z is', ['@done:1', '@write:2']], ['and the mutual impedance M is', ['@done:2', '@write:3']]],
    'j 1.2 takes the place of the self impedance Z.':
      [['j 1.2', '1.2']],
    'j 0.4 takes the place of the mutual impedance M.':
      [['j 0.4', '0.4']],
    'j 1.2 minus j 0.4 is j 0.8 ohms, for both the positive sequence impedance Z 1 and the negative sequence impedance Z 2.':
      [['j 0.8 ohms', '0.8']],
    'j 1.2 for the self impedance Z.':
      [['j 1.2', '1.2']],
    'j 0.4 for the mutual impedance M, twice.':
      [['j 0.4', '0.4']],
    'j 1.2 plus j 0.8 is j 2 ohms: that is the zero sequence impedance Z 0.':
      [['j 2 ohms', '2.0']],
    'The zero sequence impedance Z 0 is 2.5 times the positive sequence impedance Z 1, right in the typical range of 2 to 3.5.':
      [['The zero sequence impedance', 'Z0'], ['2.5', '2.5'], ['the positive sequence impedance', 'Z1']],
    'Check: the zero sequence impedance Z 0 plus 2 times the positive sequence impedance Z 1, divided by 3, must give back the self impedance Z. It gives j 1.2 ohms.':
      [['the zero sequence impedance Z 0 plus 2 times the positive sequence impedance Z 1', ['Z0', 'Z1']], ['j 1.2 ohms', '1.2']],
    'Now the synchronous machine. Only the positive network has a source, the internal voltage E a. Negative has just the negative sequence impedance Z 2. Zero has the zero sequence impedance of the winding, Z 0 g, plus 3 times the neutral impedance Z n.':
      [['the positive network', 'fig:positive'], ['a source', 'fig:Ea'], ['just the negative sequence impedance', 'fig:Z₂'], ['the zero sequence impedance of the winding', 'fig:Z₀g'], ['3 times the neutral impedance', 'fig:3Zₙ'], ['Now the synchronous machine', '@draw']],
    'Why 3 times the neutral impedance Z n? K V L from the terminal through the winding impedance Z 0 g and the neutral impedance Z n to ground.':
      [['the winding impedance Z 0 g', 'Z0g'], ['the neutral impedance', 'Zn'], ['Why 3 times', '@write'], ['K V L', ['@done:1', '@write:2']], ['and the neutral impedance', '@done']],
    'The neutral carries all three zero sequence currents I a 0: the neutral current I n is 3 times the zero sequence current I a 0.':
      [['the neutral current I n is 3 times the zero sequence current I a 0', 'In']],
    'Take out minus the zero sequence current I a 0.':
      [['minus the zero sequence current', 'Ia0']],
    'The bracket is the zero sequence impedance Z 0: the winding impedance Z 0 g plus 3 times the neutral impedance Z n.':
      [['the zero sequence impedance', 'Z0'], ['the winding impedance Z 0 g plus 3 times the neutral impedance Z n', ['Z0g', 'Zn']]],
    'With the winding impedance Z 0 g equal to j 0.05 and the neutral impedance Z n equal to j 0.04 per unit.':
      [['the winding impedance', 'Z0g'], ['the neutral impedance', 'Zn'], ['and the neutral impedance', ['@done:1', '@write:2']], ['per unit', ['@done:2', '@write:3']]],
    'j 0.05 for the winding impedance Z 0 g.':
      [['j 0.05', '0.05']],
    'j 0.04 for the neutral impedance Z n.':
      [['j 0.04', '0.04']],
    '3 times j 0.04 is j 0.12, so the zero sequence impedance Z 0 is j 0.17 per unit.':
      [['j 0.12', '0.12'], ['the zero sequence impedance', 'Z0']],
    'Check with the zero sequence current I a 0 equal to 1: the two drops add up to j 0.17.':
      [['the zero sequence current I a 0 equal to 1', 'Ia0'], ['j 0.17', '0.17']],
    'Transformers are simpler: the same leakage impedance Z leakage in all three sequences, so the sequence impedances Z 1, Z 2 and Z 0 are all equal. Only the zero sequence path depends on the winding connection. That is the next lesson.':
      [['the same leakage impedance', 'Zleakage'], ['are simpler', ['@done:1', '@write:2']], ['leakage impedance', '@done:2'], ['Only the zero sequence', '@write:3'], ['That is the next', '@done']],
    'Right: the neutral carries 3 times the zero sequence current I a 0, so the single phase zero network needs 3 times the neutral impedance Z n to give the same drop.':
      [['3 times the zero sequence current', 'Ia0'], ['3 times the neutral impedance', 'Zn']],
    'Right: the zero sequence current I a 0 is one third of the sum, 0.3 amperes at 30 degrees.':
      [['0.3 amperes', '0.3∠3'], ['Right', '@write'], ['0.3 amperes', '@done']],
    'To sum up the sequence impedances Z 1, Z 2 and Z 0.':
      [['the sequence impedances', ['@done:1', '@write:2']]],
  },
  'ee-symmetrical/sequence-networks': {
    'To calculate a fault we need the three sequence networks of the whole system. The positive and negative networks copy the system element by element. The zero network does not, and transformers are the reason.':
      [['The positive and negative networks', ['fig:positivesequence', 'fig:negativesequence']], ['The zero network', 'fig:zerosequence'], ['transformers', ['fig:T1', 'fig:T2']], ['the three sequence networks', '@draw']],
    'A star winding passes zero sequence current I a 0 only if its star point is grounded. A delta lets it circulate inside, but none reaches the lines.':
      [['zero sequence current', ['@done:1', '@write:2']], ['reaches the lines', '@done']],
    'That gives these zero sequence equivalents. Yg to Yg: the zero sequence impedance Z 0 in series from the high side to the low side, the only connection that passes zero sequence through.':
      [['Yg to Yg', 'fig:Yg–Yg'], ['That gives these', '@draw']],
    'Yg to delta: the grounded side sees the zero sequence impedance Z 0 down to the reference, and the delta side is open. Delta to delta, or any ungrounded star: open.':
      [['Yg to delta', 'fig:Yg–Δ'], ['Delta to delta', 'fig:Δ–Δ'], ['any ungrounded star', 'fig:Y–Yg'], ['Yg to delta', '@write'], ['any ungrounded star', '@done']],
    'The recipe has three steps. Positive network with the sources E and the positive sequence impedances Z 1. Negative network: same shape with the negative sequence impedances Z 2, no sources. Zero network: machine branches with the zero sequence impedance Z 0 plus 3 times the neutral impedance Z n, and the transformers by the table.':
      [['3 times the neutral impedance', 'Zn'], ['Positive network', '@write:2'], ['machine branches', '@done']],
    'Here is our example: a generator grounded through a neutral reactance X n, a delta to grounded star step up transformer, a line, a grounded star to delta step down transformer, and an ungrounded motor.':
      [['a generator', 'fig:G'], ['through a neutral reactance', 'fig:Xn'], ['step up transformer', 'fig:T1'], ['a line', 'fig:line'], ['step down transformer', 'fig:T2'], ['an ungrounded motor', 'fig:M'], ['Here is our example', '@draw']],
    'All values must be on one base, 50 megavolt amperes. Remember: the base impedance Z b is the base voltage U b squared, divided by the base power S b.':
      [['base impedance', 'Zb'], ['base voltage U b', 'Ub'], ['base power', 'Sb'], ['Remember', '@write'], ['divided by the base power', '@done']],
    'How do we move a per unit reactance X to a new base? Start from the fact that the impedance in ohms, Z ohms, does not change.':
      [['the impedance in ohms, Z ohms, does not change', 'ZΩ'], ['How do we move', '@write'], ['Start from the fact', ['@done:1', '@write:2']], ['does not change', '@done']],
    'Divide both sides by the new base impedance Z b new.':
      [['the new base impedance', 'Zbnew']],
    'The new base impedance Z b new leaves the right side and goes underneath the left.':
      [['The new base impedance', 'Zbnew']],
    'The new per unit reactance X new crosses to the left side.':
      [['The new per unit reactance', 'Xnew']],
    'The old base voltage U old squared, divided by the old base power S old, replaces the old base impedance Z b old.':
      [['The old base voltage U old squared, divided by the old base power S old', ['Uold', 'Sold']], ['the old base impedance', 'Zbold']],
    'The new base voltage U new squared, divided by the new base power S new, replaces the new base impedance Z b new.':
      [['The new base voltage U new squared, divided by the new base power S new', ['Unew', 'Snew']], ['the new base impedance', 'Zbnew']],
    'Dividing by a fraction means multiplying by its flip. So the new per unit reactance X new is the old per unit reactance X old, times the new base power S new divided by the old base power S old. Then times the ratio of the old base voltage U old to the new base voltage U new, squared.':
      [['the new per unit reactance X new', 'Xnew'], ['the old per unit reactance', 'Xold'], ['the new base power S new divided by the old base power S old', ['Snew', 'Sold']], ['the old base voltage U old to the new base voltage U new', ['Uold', 'Unew']]],
    'The generator: its subtransient reactance X double dash is 0.2 on its own 25 megavolt amperes. Move it to 50 megavolt amperes.':
      [['0.2', '0.2'], ['25 megavolt amperes', '25'], ['50 megavolt amperes', '50'], ['0.2 on its own', ['@done:1', '@write:2']], ['Move it to', ['@done:2', '@write:3']]],
    '0.2 for the old per unit reactance X old.':
      [['0.2', '0.2']],
    '50 for the new base power S new.':
      [['50', '50']],
    '25 for the old base power S old.':
      [['25', '25']],
    'And 11 kilovolts for the base voltage U, the same on both bases.':
      [['11 kilovolts', '11']],
    '0.2 times 2 times 1 is 0.40 per unit.':
      [['0.40 per unit', '0.40']],
    'Check: both give 0.968 ohms. The reactance X double dash itself did not change, only its yardstick.':
      [['0.968 ohms', '0.968']],
    'Now the rest of the system. The generator reactances X 2, X 0 and X n all double.':
      [['The generator reactances X 2, X 0 and X n all double', ['0.32', '0.10', '0.08']], ['Now the rest', '@write'], ['The generator reactances', ['@done:1', '@write:2']], ['all double', '@done']],
    'The zero sequence branch of the generator, X G 0, is its zero sequence reactance X 0 plus 3 times the neutral reactance X n: 0.10 plus 0.24, which is 0.34.':
      [['its zero sequence reactance X 0 plus 3 times the neutral reactance X n', ['X0', 'Xn']], ['0.34', '0.34']],
    'Transformer 1 is already rated 50 megavolt amperes, so its reactance X T 1 stays 0.10.':
      [['Transformer 1', 'XT1'], ['0.10', '0.10']],
    'Transformer 2 is rated 25 megavolt amperes, so its reactance X T 2 doubles from 0.08 to 0.16.':
      [['Transformer 2', 'XT2'], ['0.16', '0.16']],
    'On the 110 kilovolt line the base impedance Z b is 110 squared over 50, which is 242 ohms.':
      [['the base impedance', 'Zb'], ['242 ohms', '242']],
    'The line reactance X L 1 is 24.2 ohms over 242, which is 0.10 per unit, and the zero sequence reactance X L 0 is 2.5 times that, 0.25.':
      [['24.2 ohms', '24.2'], ['0.10 per unit', '0.10'], ['the zero sequence reactance X L 0', 'XL0']],
    'The motor goes from 20 to 50 megavolt amperes: its positive sequence reactance X M 1 is 0.2 times 2.5, which is 0.50, and its zero sequence reactance X M 0 becomes 0.20.':
      [['The motor', 'XM1'], ['0.50', '0.50'], ['its zero sequence reactance X M 0 becomes 0.20', 'XM0']],
    'And here are the three networks. Positive: both sources, E G and E M, all reactances in a chain. Negative: the same chain with no sources, and the generator at 0.32.':
      [['Positive', 'fig:positivesequence'], ['both sources', ['fig:EG', 'fig:EM']], ['Negative', 'fig:negativesequence'], ['the generator at 0.32', 'fig:j0.32'], ['And here are the three networks', '@draw']],
    'Zero: the generator is cut off by the delta of transformer 1. Transformers 1 and 2 connect their grounded star buses to the reference. Bus 4 floats, because transformer 2 has its delta there and the motor is ungrounded.':
      [['Zero', 'fig:zerosequence'], ['the delta of transformer 1', 'fig:T1'], ['Transformers 1 and 2', ['fig:T1', 'fig:T2']], ['Bus 4 floats', 'fig:Mfloats'], ['Zero the generator', '@write'], ['Bus 4 floats', '@done']],
    'Right: the grounded side sees the zero sequence impedance Z 0 to the reference, and the delta side is open.':
      [['the zero sequence impedance', 'Z0']],
    'To sum up: one base for everything, 3 times the neutral impedance Z n in the zero network, and the transformer connections decide where zero sequence current I a 0 can flow.':
      [['3 times the neutral impedance', 'Zn'], ['sum up', ['@done:1', '@write:2']], ['3 times the neutral impedance', '@done']],
  },
  'ee-symmetrical/lg-fault': {
    'Seventy percent of faults are a single line touching ground. This lesson turns everything so far into one formula for that fault current I a.':
      [['one formula for that fault current', 'Ia'], ['This lesson turns', '@write:2'], ['for that fault current', '@done']],
    'Seen from the fault point F, each sequence network is a Thevenin equivalent. Only the positive network has a source, the pre fault voltage E.':
      [['the pre fault voltage E', 'E'], ['each sequence network', '@write:2'], ['Only the positive', '@done']],
    'The fault conditions: the currents in phases b and c, I b and I c, are zero, and phase a sits on the fault impedance Z f.':
      [['the currents in phases b and c, I b and I c, are zero', ['Ib', 'Ic']], ['the fault impedance', 'Zf'], ['and phase a', ['@done:1', '@write:2']], ['on the fault', '@done']],
    'Put the current in phase b, I b, equal to zero, and the current in phase c, I c, equal to zero, into the formula for the positive sequence current I a 1.':
      [['the current in phase b, I b, equal to zero', 'Ib'], ['the current in phase c, I c, equal to zero', 'Ic'], ['the positive sequence current', 'Ia1']],
    'Zero times a is zero, so the positive sequence current I a 1 is one third of the current in phase a, I a.':
      [['the positive sequence current', 'Ia1'], ['of the current in phase a', 'Ia']],
    'The negative and zero sequence currents, I a 2 and I a 0, give exactly the same. All three sequence currents, I a 1, I a 2 and I a 0, are equal, so the three networks must be in series.':
      [['The negative and zero sequence currents', ['Ia2', 'Ia0']]],
    'Now the voltage. Phase a voltage V a is the sum of its three sequence voltages, V a 1, V a 2 and V a 0, and it equals the fault impedance Z f times the current in phase a, I a.':
      [['Phase a voltage', 'Va'], ['three sequence voltages', ['Va1', 'Va2', 'Va0']], ['the fault impedance Z f times the current in phase a', ['Zf', 'Ia']]],
    'The current in phase a, I a, is 3 times the positive sequence current I a 1. Substitute it. This is where 3 times the fault impedance Z f comes from.':
      [['The current in phase a, I a, is', 'Ia'], ['3 times the positive sequence current', 'Ia1'], ['3 times the fault impedance', 'Zf']],
    'Replace each sequence voltage, V a 1, V a 2 and V a 0, by its Thevenin equivalent.':
      [['each sequence voltage', ['Va1', 'Va2', 'Va0']]],
    'The pre fault voltage E minus the positive sequence impedance Z 1, times the positive sequence current I a 1, replaces the positive sequence voltage V a 1.':
      [['the positive sequence voltage', 'Va1']],
    'Minus the negative sequence impedance Z 2, times the positive sequence current I a 1, replaces the negative sequence voltage V a 2.':
      [['the negative sequence voltage', 'Va2']],
    'Minus the zero sequence impedance Z 0, times the positive sequence current I a 1, replaces the zero sequence voltage V a 0.':
      [['the zero sequence voltage', 'Va0']],
    'Every term on the right ends in the positive sequence current I a 1, so take it out.':
      [['ends in the positive sequence current', 'Ia1']],
    'The bracket leaves the right side and goes underneath the pre fault voltage E.':
      [['underneath the pre fault voltage', 'E']],
    'Read it from right to left: the positive sequence current I a 1 is equal to the pre fault voltage E, divided by a sum. The sum is the positive, negative and zero sequence impedances Z 1, Z 2 and Z 0, plus 3 times the fault impedance Z f.':
      [['the positive sequence current I a 1', 'Ia1'], ['the pre fault voltage', 'E'], ['the positive, negative and zero sequence impedances', ['Z1', 'Z2', 'Z0']], ['3 times the fault impedance', 'Zf']],
    'And the fault current I a is three times that.':
      [['the fault current', 'Ia']],
    'Here is the picture: the three networks in series with 3 times the fault impedance Z f, and one current, the positive sequence current I a 1, through all of them.':
      [['with 3 times the fault impedance', 'fig:3Zf'], ['one current', 'fig:Ia1'], ['Here is the picture', '@draw']],
    'Dividing complex numbers is easiest in polar form: divide the lengths and subtract the angles.':
      [['in polar form', '@write'], ['subtract the angles', '@done']],
    'The lecture example, at node 4. Put in the three Thevenin impedances Z 1, Z 2 and Z 0, with the fault impedance Z f equal to zero.':
      [['the fault impedance Z f equal to zero', 'Zf'], ['Put in the three', ['@done:1', '@write:2']], ['equal to zero', ['@done:2', '@write:3']]],
    'The positive sequence impedance Z 1 goes in first.':
      [['The positive sequence impedance', 'Z1']],
    'Then the negative sequence impedance Z 2.':
      [['the negative sequence impedance', 'Z2']],
    'Then the zero sequence impedance Z 0.':
      [['the zero sequence impedance', 'Z0']],
    'And zero for the fault impedance Z f.':
      [['the fault impedance', 'Zf']],
    'Add the real parts and the imaginary parts: 0.9215 plus j 3.4123.':
      [['0.9215', '0.9215'], ['j 3.4123', '3.4123']],
    'In polar form that is 3.5345 at 74.89 degrees.':
      [['3.5345', '3.5345∠74.8']],
    '1 divided by it: 0.2829 at minus 74.89 degrees per unit.':
      [['0.2829', '0.2829∠']],
    'Times 3: the fault current I a is 0.849 per unit at minus 74.89 degrees, the lecture result.':
      [['the fault current', 'Ia'], ['0.849', '0.8488∠']],
    'Check: the total impedance times the positive sequence current I a 1 gives back the pre fault voltage E, 1 at 0 degrees.':
      [['the total impedance', '3.5345∠74.8'], ['the positive sequence current', 'Ia1']],
    'Now a full example from a one line diagram, the type of Exercise 4.2. A generator, a line, a Yg to Yg transformer, another line, and the fault at node 4.':
      [['A generator', 'fig:G'], ['a line', 'fig:line#1'], ['a Yg to Yg transformer', 'fig:Yg–Yg'], ['another line', 'fig:line#2'], ['the fault at node 4', 'fig:LG'], ['Now a full example', '@draw']],
    'Positive network: with the source shorted, everything is one series chain. The positive sequence impedance Z 1 is 0.15 plus 0.20 plus 0.10 plus 0.10, which is j 0.55.':
      [['Positive network', 'Z1'], ['j 0.55', '0.55'], ['everything is one', ['@done:1', '@write:2']], ['0.15 plus', '@done']],
    'Negative: only the generator changes, so the negative sequence impedance Z 2 is j 0.50.':
      [['Negative', 'Z2'], ['the generator changes', 'XG2'], ['j 0.50', '0.50']],
    'Zero: the generator is solidly grounded and Yg to Yg passes, so all four zero sequence values add, and the zero sequence impedance Z 0 is j 0.95.':
      [['Zero', 'Z0'], ['all four zero sequence values', ['XG0', 'XL120', 'XT', 'XL340']], ['j 0.95', '0.95']],
    'j 0.55 for the positive sequence impedance Z 1.':
      [['the positive sequence impedance', 'Z1']],
    'j 0.50 for the negative sequence impedance Z 2.':
      [['the negative sequence impedance', 'Z2']],
    'j 0.95 for the zero sequence impedance Z 0.':
      [['the zero sequence impedance', 'Z0']],
    'The sum is j 2. One over j 2 is minus j 0.5 per unit.':
      [['minus j 0.5', '0.5']],
    'Times 3: the fault current I a is 1.5 per unit.':
      [['the fault current', 'Ia'], ['1.5 per unit', '1.5']],
    'The base current I base at 110 kilovolts and 100 megavolt amperes is 525 amperes.':
      [['The base current', 'Ibase'], ['525 amperes', '525']],
    'So the fault current I a is about 787 amperes.':
      [['787 amperes', '787']],
    'Check: the three sequence voltages V a 1, V a 2 and V a 0 add up to zero. A bolted fault holds the phase a voltage V a at zero volts.':
      [['holds the phase a voltage V a', 'Va']],
    'Right: the loop carries the positive sequence current I a 1, but the fault impedance Z f carries three times that, the full current I a.':
      [['the loop carries the positive sequence current', 'Ia1'], ['the fault impedance', 'Zf']],
    'To sum up: three Thevenin impedances Z 1, Z 2 and Z 0 in series with 3 times the fault impedance Z f, and the fault current I a is three times the sequence current I a 1.':
      [['three Thevenin impedances', ['Z1', 'Z2', 'Z0']], ['3 times the fault impedance', 'Zf'], ['the fault current', 'Ia'], ['the sequence current', ['Ia1', 'Ia2', 'Ia0']], ['sum up', '@done:1'], ['and the fault current', '@done']],
  },
};
