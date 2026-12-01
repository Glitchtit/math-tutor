// Pre-scripted lecture highlights for ee-nodal (format: js/content/cues.js).
export default {
  'ee-nodal/ybus-rules': {
    'Every load flow program and every fault calculation starts from one matrix: the nodal admittance matrix, called the Y bus. In this lesson you learn to write it down by eye, and you see why the rules work.':
      [['the Y bus', 'Y'], ['one matrix', '@write:2'], ['In this lesson', '@done']],
    'Here is our network. A 0.2 ohm resistor from bus 1 to bus 2, a reactor of j 0.25 ohms from bus 2 to bus 3, and a capacitor of minus j 0.5 ohms from bus 2 to ground. Current sources feed buses 1 and 3.':
      [['0.2 ohm resistor', 'fig:0.2Ω'], ['a reactor of j 0.25', 'fig:j0.25Ω'], ['a capacitor', 'fig:−j0.5Ω'], ['Current sources', 'fig:source'], ['Here is our network', '@draw']],
    'Each branch obeys Ohm’s law written with admittance: the current from node l to node m is the admittance times the voltage difference.':
      [['the current from node l', 'Ik'], ['the admittance', 'yk'], ['the voltage difference', ['Vl', 'Vm']], ['with admittance', '@write:2'], ['the voltage difference', '@done']],
    'Careful: invert the whole complex impedance. Multiply top and bottom by the conjugate, and the bottom becomes a squared plus b squared. And 1 over j is minus j.':
      [['the whole complex impedance', ['a', 'jb']], ['1 over j is minus j', 'j'], ['Careful', '@write'], ['Multiply top and bottom', '@done']],
    'So the resistor gives 1 over 0.2, which is 5 siemens. The reactor gives 1 over j 0.25, which is minus j 4 siemens. The capacitor gives plus j 2 siemens.':
      [['the resistor', 'y12'], ['5 siemens', '5'], ['The reactor', 'y23'], ['minus j 4', 'j 4'], ['The capacitor', 'y20'], ['plus j 2', 'j 2'], ['So the resistor', '@write'], ['plus j 2', '@done']],
    'Now Kirchhoff’s current law at bus 2. Whatever a source injects into bus 2 must leave it through the three branches.':
      [['a source injects', 'I2'], ['the three branches', ['I21', 'I20', 'I23']], ['Whatever a source injects', '@write:2'], ['the three branches', '@done']],
    'Write each branch current with Ohm’s law: admittance times the voltage here minus the voltage at the far end. The shunt goes to ground, where the voltage is zero.':
      [['The shunt goes to ground', 'y20']],
    'The admittance between buses 1 and 2 multiplies both terms in its bracket: plus that admittance times voltage 2, and minus it times voltage 1.':
      [['The admittance between buses 1 and 2', 'y12']],
    'The admittance between buses 2 and 3 does the same: plus it times voltage 2, and minus it times voltage 3.':
      [['The admittance between buses 2 and 3', 'y23']],
    'Three terms contain voltage 2. Take voltage 2 out as a common factor.':
      [['Take voltage 2 out', 'V2']],
    'The voltage 2 from the shunt term joins the bracket in front of voltage 2.':
      [['the shunt term', 'y20']],
    'And so does the voltage 2 from the branch to bus 3.':
      [['the branch to bus 3', 'y23']],
    'Now read off the factor in front of each voltage. Those are the entries of row 2 of the Y bus.':
      [['the entries of row 2', ['Y21', 'Y22', 'Y23']]],
    'Look at the pattern. On the diagonal, all the admittances that touch bus 2. Off the diagonal, minus the branch admittance to that neighbour.':
      [['On the diagonal', 'Y22'], ['Off the diagonal', ['Y21', 'Y23']]],
    'Now with numbers. Put the three admittances into the diagonal entry for bus 2.':
      [['the diagonal entry for bus 2', 'Y22'], ['Now with numbers', '@write'], ['Put the three', ['@done:1', '@write:2']], ['into the diagonal entry for bus 2', ['@done:2', '@write:3']]],
    'The admittance between buses 1 and 2 becomes 5.':
      [['The admittance between buses 1 and 2', 'y12'], ['becomes 5', '5']],
    'The shunt admittance at bus 2 becomes j 2.':
      [['The shunt admittance at bus 2', 'y20'], ['j 2', 'j 2']],
    'The admittance between buses 2 and 3 becomes minus j 4.':
      [['The admittance between buses 2 and 3', 'y23'], ['minus j 4', 'j 4']],
    'Real parts and imaginary parts add separately: j 2 minus j 4 is minus j 2. So the diagonal entry for bus 2 is 5 minus j 2 siemens.':
      [['So the diagonal entry for bus 2', 'Y22']],
    'The 5 lands in the entry in row 2, column 1, with a minus sign.':
      [['the entry in row 2, column 1', 'Y21']],
    'Minus j 4 lands in the entry in row 2, column 3, and the minus in front turns it into plus j 4.':
      [['the entry in row 2, column 3', 'Y23']],
    'A quick check: add up the row. If all voltages were equal, only the shunt would carry current, so the row must add up to the shunt admittance, j 2. It does.':
      [['the shunt admittance', 'y20']],
    'Nobody writes Kirchhoff’s law every time. Three rules do the same job.':
      [['Three rules', '@write:2'], ['the same job', '@done']],
    'Rule one: a diagonal entry is the sum of all admittances ending at that node, shunts included.':
      [['a diagonal entry', 'Yii'], ['Rule one', '@write'], ['shunts included', '@done']],
    'Rule two: an off-diagonal entry is minus the admittance between the two nodes.':
      [['an off-diagonal entry', 'Yij'], ['the admittance between the two nodes', 'yij'], ['Rule two', '@write'], ['is minus', '@done']],
    'Rule three: no branch, zero.':
      [['Rule three', '@write'], ['zero', '@done']],
    'For our network the rules give the whole matrix at once. Row 2 is the one Kirchhoff gave us: minus 5, 5 minus j 2, and j 4.':
      [['the whole matrix', 'Y'], ['the rules give', '@write'], ['Row 2 is', '@done']],
    'Long overhead lines also carry charging capacitance. The pi model splits it into two halves: half the charging susceptance, j B over 2, at each end of the line.':
      [['j B over 2', 'fig:jB/2'], ['The pi model', '@draw']],
    'Take a line with series impedance j 0.125 per unit and a half shunt of j 0.04 at each end. Rule one at bus 1 collects both.':
      [['Rule one at bus 1', 'Y11'], ['Take a line', '@write'], ['at each end', ['@done:1', '@write:2']], ['collects both', '@done']],
    'Put in the values: 1 over j 0.125 is minus j 8.':
      [['j 0.125', '0.125'], ['minus j 8', 'j 8']],
    'The series admittance becomes minus j 8.':
      [['The series admittance', 'y12'], ['minus j 8', 'j 8']],
    'The shunt half becomes j 0.04.':
      [['j 0.04', '0.04']],
    'Add them: the diagonal entry for bus 1 is minus j 7.96 per unit.':
      [['the diagonal entry for bus 1', 'Y11'], ['minus j 7.96', '7.96']],
    'Off the diagonal only the series admittance appears, with a minus sign: plus j 8. The shunts never leave the diagonal.':
      [['the series admittance', 'y12'], ['plus j 8', 'j 8']],
    'Software builds the Y bus another way: a list of unconnected elements, and a connectivity matrix C. Then the Y bus is equal to C, times the primitive admittance matrix, times C transposed.':
      [['a connectivity matrix C', 'C'], ['Then the Y bus is equal to', 'Y'], ['the primitive admittance matrix', 'Yprim'], ['a list of unconnected', '@write:2'], ['a connectivity matrix', '@done']],
    'Last piece: a tap changing transformer. With tap ratio T, its own matrix holds the short circuit admittance, minus T times that admittance, and T squared times it.':
      [['tap ratio T', 'T'], ['the short circuit admittance', 'Ysc'], ['a tap changing transformer', ['@done:1', '@write:2']], ['its own matrix holds', '@done']],
    'With the tap ratio equal to 1 it is an ordinary branch. Otherwise only the entries of its two buses change; the rest of the matrix stays as it was.':
      [['the tap ratio equal to 1', 'T'], ['With the tap ratio', '@write'], ['an ordinary branch', '@done']],
    'Right: an off-diagonal entry is always minus the branch admittance, so 2 minus j 6 becomes minus 2 plus j 6.':
      [['an off-diagonal entry', 'Y12'], ['Right', '@write'], ['plus j 6', '@done']],
    'Yes: remove the old branch admittance, 2 G, from the diagonal entry for bus b, then add the tap ratio squared times 2 G. That is 3 plus 2.42, which is 5.42 siemens.':
      [['the diagonal entry for bus b', 'Ybb'], ['the tap ratio squared', 'T'], ['5.42 siemens', '5.42'], ['Yes', '@write'], ['5.42 siemens', '@done']],
    'To sum up: on the diagonal, the sum of everything at the node. Off the diagonal, minus the branch between. No branch, zero.':
      [['on the diagonal', 'Yii'], ['Off the diagonal', 'Yij'], ['sum up', ['@done:1', '@write:2']], ['No branch zero', '@done']],
  },
  'ee-nodal/current-sources': {
    'In the last lesson we built the Y bus. Now we use it: given the currents the sources inject, find every node voltage, every branch current and every branch power.':
      [['every node voltage', 'Vi'], ['every branch current', 'Ilm'], ['every branch power', 'Slm'], ['we use it', '@write:2'], ['every node voltage', '@done']],
    'Same network as before, now with the sources switched on: 2 amps into bus 1, and 1 amp into bus 3.':
      [['the sources', 'fig:source'], ['2 amps into bus 1', 'fig:I₁'], ['1 amp into bus 3', 'fig:I₃'], ['Same network as before', '@draw']],
    'The nodal equations say the injected currents are equal to the Y bus times the node voltages. Multiply both sides by the inverse of the Y bus, and you get the node voltages: that inverse times the injected currents. The inverse has its own name: the nodal impedance matrix, Z.':
      [['impedance matrix, Z', 'Z'], ['and you get the node voltages', '@write:2'], ['the nodal impedance matrix', '@done']],
    'Each entry of Z has a meaning. Inject one amp at bus k only; the entry in row i, column k is the voltage that appears at bus i. On the diagonal it is the driving point impedance, off the diagonal the transfer impedance.':
      [['Inject one amp', 'Ik'], ['the entry in row i, column k', 'Zik'], ['the voltage that appears at bus i', 'Vi'], ['On the diagonal', 'Zii'], ['appears at bus i', '@write:3'], ['the transfer impedance', '@done']],
    'Notice that the Y bus has zeros, but Z is full. A current injected anywhere changes the voltage everywhere.':
      [['the Y bus has zeros', 'Y13'], ['Z is full', 'Z13'], ['Notice that', '@write'], ['A current injected', '@done']],
    'This network also has a short hand route, because it has only one branch to ground. The dashed line is a boundary around the whole network: current crosses it only at the two sources and at the capacitor.':
      [['the two sources', 'fig:source'], ['the capacitor', 'fig:−j0.5Ω'], ['This network also', '@draw']],
    'So Kirchhoff’s current law for the whole boundary: what comes in through the sources goes out through the shunt.':
      [['in through the sources', ['I1', 'I2', 'I3']], ['out through the shunt', 'I20'], ['what comes in', ['@done:1', '@write:2']], ['the shunt', '@done']],
    'The only way out is the capacitor, and Ohm says its current is the shunt admittance at bus 2 times voltage 2.':
      [['the shunt admittance at bus 2', 'y20'], ['voltage 2', 'V2']],
    'The shunt admittance times voltage 2 takes the place of the shunt current.':
      [['the shunt current', 'I20']],
    'Divide both sides by the shunt admittance.':
      [['the shunt admittance', 'y20']],
    'The shunt admittance leaves the right side and drops underneath the sum of the currents.':
      [['the sum of the currents', ['I1', 'I2', 'I3']]],
    'Read it from right to left: voltage 2 is equal to the total injected current, divided by the shunt admittance.':
      [['voltage 2 is', 'V2'], ['the total injected current', ['I1', 'I2', 'I3']], ['the shunt admittance', 'y20']],
    'Now row 1 of the Y bus. Both terms contain the admittance between buses 1 and 2, so take it out.':
      [['the admittance between buses 1 and 2', 'y12']],
    'The second copy of that admittance merges with the first, in front of a bracket: voltage 1 minus voltage 2.':
      [['voltage 1 minus voltage 2', ['V1', 'V2']]],
    'That admittance goes underneath current 1 on the right.':
      [['current 1', 'I1']],
    'Add voltage 2 to both sides. That frees voltage 1. Row 3 gives voltage 3 the same way.':
      [['frees voltage 1', 'V1']],
    'With numbers. The total injection is 2 plus 0 plus 1 amps, and the shunt admittance is j 2.':
      [['the shunt admittance', 'y20'], ['is j 2', 'j 2'], ['With numbers', '@write'], ['2 plus 0', ['@done:1', '@write:2']], ['and the shunt admittance', ['@done:2', '@write:3']]],
    'j 2 slides into the denominator.':
      [['j 2', 'j 2']],
    '2 plus 0 plus 1 is 3. So voltage 2 is 3 over j 2.':
      [['So voltage 2', 'V2']],
    '1 over j is minus j, so voltage 2 is minus j 1.5 volts.':
      [['minus j 1.5 volts', '1.5']],
    'Now voltage 1. It is equal to voltage 2, plus current 1 divided by the admittance between buses 1 and 2.':
      [['Now voltage 1', 'V1'], ['current 1 divided by the admittance between buses 1 and 2', ['I1', 'y12']]],
    'Minus j 1.5 takes the place of voltage 2.':
      [['Minus j 1.5', '1.5']],
    'And 5 siemens goes under the 2 amps.':
      [['5 siemens', '5']],
    '2 over 5 is 0.4, so voltage 1 is 0.4 minus j 1.5 volts.':
      [['0.4 minus j 1.5', '0.4']],
    'And voltage 3 is equal to voltage 2, plus current 3 divided by the admittance between buses 2 and 3.':
      [['And voltage 3', 'V3'], ['current 3 divided by the admittance between buses 2 and 3', ['I3', 'y23']]],
    'Minus j 1.5 again for voltage 2.':
      [['Minus j 1.5', '1.5']],
    'Minus j 4 goes under the 1 amp.':
      [['Minus j 4', '4']],
    '1 over minus j 4 is plus j over 4, which is j 0.25.':
      [['j 0.25', '0.25']],
    'So voltage 3 is minus j 1.25 volts.':
      [['minus j 1.25 volts', '1.25']],
    'Check with row 2: it must give the injection at bus 2, which is zero. It does, and these are exactly the voltages MATLAB printed.':
      [['row 2', ['Y21', 'Y22', 'Y23']], ['the injection at bus 2', 'I2']],
    'Now the flows. The complex power is equal to the voltage times the conjugate of the current, and the conjugate flips the sign of the imaginary part.':
      [['The complex power', 'Slm'], ['the conjugate of the current', 'Ilm'], ['the flows', '@done:1'], ['is equal to the voltage times', '@done']],
    'Current in the branch from bus 1 to bus 2: the admittance between buses 1 and 2, times voltage 1 minus voltage 2.':
      [['the admittance between buses 1 and 2', 'y12'], ['from bus 1 to bus 2', ['@done:1', '@write:2']], ['minus voltage 2', '@done']],
    'The imaginary parts cancel, leaving 5 times 0.4, which is 2 amps. Of course: bus 1 has only this branch, so all of current 1 flows through it.':
      [['2 amps', '2']],
    'From bus 3 to bus 2: minus j 4 times j 0.25 is 1 amp.':
      [['From bus 3 to bus 2', 'I32'], ['1 amp', '1']],
    'Into the capacitor: j 2 times minus j 1.5 is 3 amps. All 3 injected amps return through it.':
      [['Into the capacitor', 'I20'], ['3 amps', '3']],
    'Power leaving bus 1 into the line: voltage 1 times 2. That is 0.8 watts and minus 3 var.':
      [['Power leaving bus 1', 'S12'], ['0.8 watts', '0.8']],
    'Power leaving bus 2 towards bus 1: the current is now minus 2 amps, which gives j 3. Together the two ends show 0.8 watts lost in the resistor, 2 squared times 0.2.':
      [['Power leaving bus 2', 'S21']],
    'In the reactor: j 1.5 at bus 2 and minus j 1.25 at bus 3. The difference, j 0.25, is what the reactor absorbs.':
      [['j 1.5 at bus 2', 'S23'], ['minus j 1.25 at bus 3', 'S32']],
    'And the capacitor: minus j 4.5. Its reactive power is negative, which means it delivers reactive power.':
      [['the capacitor', 'S20'], ['minus j 4.5', '4.5']],
    'Check at bus 2: everything leaving the bus adds up to zero, because no source sits there.':
      [['everything leaving the bus', ['S21', 'S23', 'S20']]],
    'Good. The total injection gives voltage 2, the rows give voltages 1 and 3, and the voltage times the conjugate current gives the powers.':
      [['gives voltage 2', 'V2']],
    'Right: the Y bus entry in row 1, column 3 is zero because there is no direct branch, but the current still reaches bus 1 through bus 2.':
      [['the Y bus entry in row 1, column 3', 'Y13']],
    'Yes: the driving point impedance of bus 2 is the voltage at bus 2 per amp injected there. It is not one over the diagonal Y bus entry for bus 2.':
      [['the driving point impedance of bus 2', 'Z22'], ['one over the diagonal Y bus entry', 'Y22'], ['Yes', '@write'], ['not one over', '@done']],
    'To sum up: solve for the node voltages with Y backslash I, then Ohm for each branch current, then the voltage times the conjugate current for each branch power.':
      [['Ohm for each branch current', 'Ilm'], ['each branch power', 'Slm'], ['solve for the node voltages', '@write:2'], ['for each branch power', '@done']],
  },
  'ee-nodal/mixed-sources': {
    'Real networks mix two kinds of source. Generators hold a voltage; loads and current sources fix a current. This lesson solves networks with both.':
      [['hold a voltage', 'VB'], ['fix a current', 'IA'], ['two kinds of source', '@done']],
    'This is the example from the lecture. A 2 volt source holds node 1. A 1 amp source feeds node 2. Every resistor is 1 ohm.':
      [['A 2 volt source', 'fig:2V'], ['A 1 amp source', 'fig:1A'], ['Every resistor', 'fig:1Ω'], ['This is the example', '@draw']],
    'At node 1 we know the voltage but not the current. At nodes 2 and 3 we know the injections but not the voltages. So split the nodes into two groups.':
      [['At node 1', 'fig:1'], ['At nodes 2 and 3', ['fig:2', 'fig:3']], ['At nodes 2 and 3', '@write:2'], ['So split the nodes', '@done']],
    'Reorder the Y bus to match. It splits into four blocks: the A A block, the A B block, the B A block and the B B block.':
      [['the A A block', 'YAA'], ['the A B block', 'YAB'], ['the B A block', 'YBA'], ['the B B block', 'YBB'], ['Reorder', '@write'], ['It splits into four blocks', ['@done:1', '@write:2']], ['and the B B block', '@done']],
    'Take the top block row and solve it for the group A voltages.':
      [['solve it for the group A voltages', 'VA'], ['and solve', ['@done:1', '@write:2']], ['for the group A voltages', '@done']],
    'Subtract the A B block times the group B voltages from both sides.':
      [['the A B block times the group B voltages', ['YAB', 'VB']]],
    'Multiply both sides from the left by the inverse of the A A block. With matrices the side matters, so it is the left on both sides.':
      [['the inverse of the A A block', 'YAA']],
    'The A A block leaves the group A voltages and arrives on the right as its inverse, in front of the bracket.':
      [['The A A block leaves', 'YAA']],
    'Once the group A voltages are known, the bottom block row gives the currents of the voltage sources.':
      [['the currents of the voltage sources', 'IB']],
    'We need the inverse of a 2 by 2 matrix: swap the diagonal, change the sign of the other two entries, and divide by the determinant, a d minus b c.':
      [['swap the diagonal', ['a', 'd']], ['the other two entries', ['b', 'c']], ['a 2 by 2 matrix', '@write:2'], ['a d minus b c', '@done']],
    'Now the numbers. First the right-hand side for node 2: current 2, minus the Y bus entry in row 2, column 1, times voltage 1.':
      [['current 2', 'I2'], ['the Y bus entry in row 2, column 1', 'Y21'], ['voltage 1', 'V1'], ['Now the numbers', '@write'], ['First the right-hand side', ['@done:1', '@write:2']], ['for node 2', ['@done:2', '@write:3']], ['times voltage 1', '@done']],
    'The 1 amp source slides in for current 2.':
      [['for current 2', 'I2']],
    'And the 2 volts for voltage 1.':
      [['for voltage 1', 'V1']],
    '1 minus minus 1 times 2 is 3 amps.':
      [['3 amps', '3']],
    'The same for node 3: 0 minus minus 1 times 2 is 2 amps.':
      [['for node 3', 'r3']],
    'Now the two equations for voltages 2 and 3. The left side is the A A block times the group A voltages.':
      [['voltages 2 and 3', ['V2', 'V3']]],
    'The determinant of the A A block: 2 times 3, minus 1, is 5.':
      [['The determinant', 'Δ'], ['is 5', '5']],
    'With the inverse: voltage 2 is 3 times 3 plus 2, over 5. That is eleven fifths, 2.2 volts.':
      [['voltage 2 is', 'V2'], ['2.2 volts', '2.2']],
    'And voltage 3 is 2 times 2 plus 3, over 5. Seven fifths, 1.4 volts.':
      [['voltage 3 is', 'V3'], ['1.4 volts', '1.4']],
    'Now the current from the voltage source. Use the row of node 1.':
      [['the current from the voltage source', 'I1']],
    '2 volts for voltage 1.':
      [['for voltage 1', 'V1']],
    '2.2 volts for voltage 2.':
      [['for voltage 2', 'V2']],
    '1.4 volts for voltage 3.':
      [['for voltage 3', 'V3']],
    '4 minus 2.2 minus 1.4 is 0.4 amps. The 2 volt source delivers 0.4 amps.':
      [['is 0.4 amps', '0.4']],
    'Check Kirchhoff at node 2: 0.2 amps to node 1 plus 0.8 amps to node 3 is the 1 amp injected. Correct.':
      [['0.2 amps', '0.2'], ['0.8 amps', '0.8']],
    'Now a layout you will meet in the exercise: two voltage sources with one free node in the middle. Group A is just node 2, so the inverse is one over the diagonal Y bus entry for node 2.':
      [['two voltage sources', ['fig:V₁', 'fig:V₃']], ['one free node in the middle', 'fig:2'], ['Now a layout', '@draw']],
    'Yes: the known voltage still pushes current into node 2, so the right-hand side is 2 amps.':
      [['the right-hand side is 2 amps', 'r2']],
    'To sum up: unknown voltages first, with the inverse of the A A block; then the source currents from the bottom row.':
      [['the inverse of the A A block', 'YAA'], ['the source currents', 'IB'], ['unknown voltages first', '@write:2'], ['from the bottom row', '@done']],
  },
  'ee-nodal/load-flow': {
    'So far the sources injected known currents. Real loads do not work that way: a motor or a heater draws a certain power, whatever the voltage. That makes the problem nonlinear, and we solve it by iteration.':
      [['That makes the problem nonlinear', '@write:2'], ['by iteration', '@done']],
    'The simplest case: a source bus holding 1 per unit, a line of reactance j 0.2, and a load of 0.4 plus j 0.2 per unit at bus 2.':
      [['a source bus', 'fig:V₁'], ['reactance j 0.2', 'fig:jX'], ['a load of 0.4', 'fig:0.4+j0.2pu'], ['The simplest case', '@draw']],
    'The trick of the course: turn the load into an admittance. Start from the complex power: S is equal to the voltage times the conjugate of the current. Ohm says the current is the admittance y times the voltage.':
      [['S is equal to the voltage times the conjugate of the current', 'S'], ['the current is the admittance y times the voltage', 'y'], ['The trick', '@write'], ['Start from the complex power', ['@done:1', '@write:2']], ['Ohm says', '@done']],
    'Read it from right to left: the load admittance is equal to the active power P minus j times the reactive power Q, divided by the voltage magnitude squared.':
      [['the load admittance', 'y'], ['the active power P minus j times the reactive power Q', ['P', 'Q']]],
    'With numbers, at the first guess of 1 per unit.':
      [['With numbers', '@write'], ['first guess', ['@done:1', '@write:2']], ['per unit', ['@done:2', '@write:3']]],
    'So the load admittance is 0.4 minus j 0.2 per unit.':
      [['the load admittance', 'yL']],
    'Now the load is just a shunt admittance. Write row 2 of the Y bus. No current is injected at bus 2, because the load is already inside Y.':
      [['No current is injected', 'I2'], ['Write row 2', '@write:2'], ['of the Y bus', '@done']],
    'Add the line admittance times voltage 1 to both sides.':
      [['the line admittance times voltage 1', ['y12', 'V1']]],
    'Divide both sides by the line admittance plus the load admittance. This is the partitioning formula from the last lesson, with one by one blocks.':
      [['the line admittance plus the load admittance', ['y12', 'yL']]],
    'Now the numbers: the line admittance is 1 over j 0.2, which is minus j 5.':
      [['the line admittance', 'y12'], ['minus j 5', '5'], ['the numbers', ['@done:1', '@write:2']], ['which is minus j 5', ['@done:2', '@write:3']]],
    'The load admittance, 0.4 minus j 0.2, joins it in the bottom.':
      [['The load admittance', 'yL']],
    'And voltage 1 is 1.':
      [['voltage 1 is 1', 'V1']],
    'In the bottom, minus j 5 minus j 0.2 is minus j 5.2.':
      [['minus j 5.2', '5.2']],
    'Divide: voltage 2 is 0.9559 minus j 0.0735 per unit, a magnitude of 0.9587.':
      [['voltage 2 is', 'V2'], ['a magnitude of 0.9587', '0.9587']],
    'Check: the line admittance plus the load admittance, times voltage 2, gives minus j 5. That is the line admittance times voltage 1. Correct.':
      [['the line admittance plus the load admittance, times voltage 2', ['y12', 'yL', 'V2']], ['times voltage 1', 'V1']],
    'But the load admittance was computed for 1 per unit, and the voltage is lower. So update the load admittance with the new voltage, and solve again.':
      [['update the load admittance', 'yL']],
    'The magnitude goes 0.9587, then 0.9550, then 0.9546, and then it stops changing. That is the load flow solution.':
      [['0.9587', '0.9587'], ['0.9550', '0.9550'], ['0.9546', '0.9546'], ['The magnitude', '@write'], ['and then it stops', '@done']],
    'With several load buses that are not connected to each other, each bus is solved on its own. Voltage k is equal to the line admittance from bus 1 to bus k, times voltage 1, divided by that line admittance plus the load admittance at bus k.':
      [['Voltage k is equal to', 'Vk'], ['the line admittance from bus 1 to bus k, times voltage 1', ['y1k', 'V1']], ['the load admittance at bus k', 'yLk'], ['solved on its own', '@write:2'], ['plus the load admittance at bus k', '@done']],
    'Right: the admittance goes with one over the voltage squared, so 5 percent less voltage means about 11 percent more admittance.':
      [['the admittance', 'yL'], ['the voltage squared', 'V']],
    'To sum up: load to admittance, solve, update, and repeat until the voltages stop changing.':
      [['load to admittance', ['@done:1', '@write:2']], ['and repeat', '@done']],
  },
};
