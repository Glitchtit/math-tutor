// Pre-scripted lecture highlights for ee-distribution (format: js/content/cues.js).
export default {
  'ee-distribution/voltage-drop': {
    'A distribution feeder starts at the substation and ends at the customers. The voltage sags along the way, and the standards say how far it may sag. This lesson gives you the formula for that sag: the exact one, and a quick one.': [
      ['the formula', '@write:2'], ['the exact', '@done:2'], ['quick one', '@done:3']],
    'Here is the single-line picture: the sending bus with voltage U 1, the line with resistance R and reactance X, and the receiving bus with voltage U 2, feeding a load that draws active power P and reactive power Q.': [
      ['sending bus with voltage U 1', 'fig:U₁#1'], ['resistance R', 'fig:R'], ['reactance X', 'fig:jX'], ['receiving bus with voltage U 2', 'fig:U₂#1'], ['a load that draws active power P and reactive power Q', 'fig:P+jQ'], ['Here is the single-line picture', '@draw']],
    'Underneath is the phasor diagram. The sending-end voltage is the receiving-end voltage, plus a part in phase with it, plus a part at right angles to it. Remember those two parts: the whole lesson is about them.': [
      ['The sending-end voltage is', 'U1'], ['the receiving-end voltage, plus', 'U2'], ['a part in phase', 'fig:(RP+XQ)/U₂'], ['a part at right angles', 'fig:(XP−RQ)/U₂'], ['The sending-end voltage is', '@write'], ['to it', '@done:1']],
    'Here are both formulas. Exact: add the drop, impedance times current, as phasors. The sending-end voltage is equal to the receiving-end voltage, plus resistance times active power plus reactance times reactive power, divided by the receiving-end voltage. Then plus j times the other part: reactance times active power, minus resistance times reactive power, divided by the receiving-end voltage.': [
      ['The sending-end voltage is', 'U1'], ['resistance times active power plus reactance times reactive power', ['RP', 'XQ']], ['j times the other part', ['XP', 'RQ']], ['The sending-end voltage is', '@write:2'], ['minus resistance times reactive power, divided by the receiving-end voltage', '@done:2']],
    'Quick: keep only the in-phase part. The voltage drop is resistance times active power, plus reactance times reactive power, divided by the voltage.': [['The voltage drop is', 'Δ U'], ['The voltage drop is', '@write'], ['divided by the voltage', '@done:1']],
    'And the series losses of the three phases: the active loss is 3 times the resistance times the current squared, and the reactive loss is 3 times the reactance times the current squared.': [['the active loss', 'Pl'], ['the reactive loss', 'Ql'], ['three phases', '@write'], ['reactance times the current squared', '@done:1']],
    'Why does the resistance matter so much here? On transmission lines the reactance is about ten times the resistance, so reactive power alone sets the voltage. On a 20 kilovolt line the resistance is as big as the reactance, so active power counts just as much.': [
      ['transmission lines the reactance', 'X#1'], ['ten times the resistance', 'R#1'], ['the resistance is as big as the reactance', ['R#2', 'X#2']], ['On a 20 kilovolt', '@write:3'], ['as big as the reactance', '@done:3']],
    'The derivation needs two complex rules: j squared is minus 1, and the conjugate flips the sign of the imaginary part.': [['j squared', 'j#1'], ['j squared', '@write:2'], ['imaginary part', '@done:2']],
    'Start with Kirchhoff for one phase: the sending-end voltage divided by root 3 is equal to the receiving-end voltage divided by root 3, plus the impedance times the current. Multiply both sides by root 3 to get line-to-line voltages.': [
      ['the sending-end voltage divided', 'U1'], ['the receiving-end voltage divided', 'U2'], ['the impedance times the current', 'Z I'], ['for one phase', '@done:1'], ['the impedance times the current', '@done:2']],
    'The current comes from the load power: it is the conjugate of the complex power, divided by root 3 times the receiving-end voltage. And the conjugate of the complex power is the active power minus j times the reactive power.': [['The current', 'I'], ['the active power minus j times the reactive power', ['P', 'Q']]],
    'Root 3 over root 3 is 1, so both cancel, and the impedance moves up into the numerator.': [['the impedance moves up', 'Z']],
    'Write the impedance as the resistance R plus j times the reactance X.': [['the resistance R plus j times the reactance X', ['R', 'X']]],
    'Now the one approximation. The imaginary part is at right angles to the receiving-end voltage: it tilts the sending-end voltage but hardly changes its length. So the length of the sending-end voltage is about the receiving-end voltage plus the real part.': [
      ['The imaginary part', ['XP', 'RQ']], ['length of the sending-end voltage', 'U1'], ['the real part', ['RP', 'XQ']]],
    'Subtract the receiving-end voltage from both sides. What is left is the voltage drop: resistance times active power plus reactance times reactive power, divided by the receiving-end voltage.': [['the voltage drop', 'Δ U']],
    'The exercises often use the current instead. The active power is equal to root 3 times the voltage times the current times cos phi. The reactive power is equal to root 3 times the voltage times the current times sin phi.': [['The active power is equal', 'P'], ['The reactive power is equal', 'Q']],
    'The receiving-end voltage divided by itself is 1. The voltage drop is root 3 times the current, times the bracket: resistance times cos phi, plus reactance times sin phi.': [['The voltage drop is', 'Δ U']],
    'Now with numbers: 20 kilovolts at the load, a line resistance of 5.4 ohms and a line reactance of 3.8 ohms, 3 megawatts of active power and 1 megavar of reactive power. Put them into the in-phase part.': [['the in-phase part', 'a'], ['20 kilovolts', '@done:1'], ['and 1 megavar', '@done:2'], ['the in-phase part', '@done:3']],
    '5.4 times 3 is 16.2, plus 3.8 is 20, and 20 over 20 is exactly 1 kilovolt.': [['exactly 1 kilovolt', '1.0']],
    'The same values go into the perpendicular part: reactance times active power, minus resistance times reactive power, divided by the receiving-end voltage.': [['perpendicular part', 'b']],
    '11.4 minus 5.4 is 6, and 6 over 20 is 0.3 kilovolts.': [['0.3 kilovolts', '0.3']],
    'So the exact sending-end voltage is 20 plus 1, plus j 0.3 kilovolts.': [['the exact sending-end voltage', 'U1'], ['j 0.3', 'j 0.3']],
    'Its length is the square root of 21 squared plus 0.3 squared: 21.002 kilovolts.': [['21.002 kilovolts', '21.002']],
    'Exact drop 1.002 kilovolts, quick drop 1.000. Two volts apart.': [['Exact drop 1.002', '1.002'], ['quick drop 1.000', '1.000']],
    'Check with the current form. The current is 91.3 amps, and root 3 times 91.3 times the bracket gives 1000 volts again.': [['91.3 amps', '91.3'], ['1000 volts', '1000']],
    'One warning before you try it: a capacitive load has negative reactive power, so sin phi is negative and the reactance term subtracts.': [['negative reactive power', 'Q'], ['the reactance term', 'X'], ['a capacitive load', '@write:1'], ['has negative', '@done:1'], ['term subtracts', '@done:2']],
    'Yes: a negative drop means the far end sits higher than the sending end.': [['a negative drop', 'Δ U']],
    'To sum up: exactly, add impedance times current as phasors. Quickly, resistance times active power plus reactance times reactive power, divided by the voltage.': [['resistance times active power plus reactance times reactive power', ['RP', 'XQ']], ['phasors', '@write:2'], ['divided by the voltage', '@done:2']],
  },
  'ee-distribution/transformer-feeder': {
    'In lesson 1 there was just one line. Real networks put a transformer in between, so the voltages live on two levels. This is the type of problem in exercise 5.1.': [
      ['This is the type', '@write:1'], ['exercise 5.1', '@done:2']],
    'Point A sits on the 20 kilovolt side. Then comes the transformer, then a 110 kilovolt line to point B, where the load is.': [
      ['Point A', 'fig:A'], ['20 kilovolt side', 'fig:20kVside'], ['the transformer', 'fig:SN,zk,rk'], ['110 kilovolt line', 'fig:line:l,r,xperkm'], ['point B', 'fig:B'], ['the load', 'fig:load:P,cosφ'], ['Point A', '@draw']],
    'The trick is to put everything on one voltage level. A transformer impedance in ohms is the per-unit short-circuit impedance, times the rated voltage squared, divided by the rated power. And an impedance moved to another level scales with the voltage ratio squared.': [
      ['transformer impedance in ohms', 'Zm'], ['moved to another level', 'Z′'], ['A transformer impedance', '@write:2'], ['voltage ratio squared', '@done:2']],
    'Here is the recipe: impedances, the current, the exact voltage, and back to 20 kilovolts with the turns ratio.': [
      ['the current', 'I'], ['the exact voltage', 'UA′'], ['back to 20 kilovolts', 'UA'], ['turns ratio', ['UN2', 'UN1']], ['the recipe', '@done:1'], ['the exact', '@done:2'], ['turns ratio', '@done:3']],
    'The worked example. First the transformer, on the 110 kilovolt side because the line is there: 6.05 ohms of resistance and 54.45 ohms of impedance.': [
      ['6.05 ohms', '6.05'], ['54.45 ohms', '54.45'], ['First the', '@done:1'], ['of impedance', '@done:2']],
    'Here is the impedance triangle: resistance and reactance are the legs, and the impedance is the hypotenuse.': [
      ['resistance', 'fig:Rm'], ['reactance', 'fig:Xm'], ['the impedance', 'fig:Zm'], ['Here is the impedance triangle', '@draw']],
    'So by Pythagoras, the transformer reactance is 54.11 ohms.': [['the transformer reactance', 'fig:Xm']],
    'Now a planning question: how much power can a feeder carry before the drop hits its limit? Take the quick formula and solve it for the power. First, the reactive power is the active power times tan phi.': [
      ['solve it for the power', 'P'], ['First, the reactive power', 'Q'], ['Take the quick', '@done:1'], ['First, the reactive power', '@done:2']],
    'Both terms on top contain the active power. Take it out as a common factor.': [['contain the active power', 'P']],
    'Divide both sides by the bracket: resistance plus reactance times tan phi.': [['resistance plus reactance times tan phi', ['R', 'X', 'φ']]],
    'Read it from right to left: the maximum power is equal to the allowed drop times the voltage, divided by resistance plus reactance times tan phi.': [
      ['the maximum power', 'P'], ['the allowed drop', 'Δ U'], ['resistance plus reactance times tan phi', ['R', 'X', 'φ']]],
    'With numbers: 20.5 kilovolts, a 4 percent limit, which is 0.82 kilovolts, and 15 kilometres of Pigeon.': [['0.82 kilovolts', '0.820'], ['a 4 percent', '@done:1'], ['Pigeon', '@done:2']],
    '0.82 times 20.5 is 16.81. Underneath, 5.4 times 0.484 is 2.62, plus 5.1 is 7.72.': [['is 16.81', '16.81'], ['is 7.72', '7.715']],
    'Divide: 2.18 megawatts. Kilovolts squared over ohms gives megawatts.': [['2.18 megawatts', '2.18']],
    'At that power the current is 68.2 amps.': [['68.2 amps', '68.2']],
    'And the losses: 3 times the resistance times the current squared is 71 kilowatts, and 3 times the reactance times the current squared is 75 kilovars.': [['3 times the resistance times the current squared', 'Pl'], ['3 times the reactance times the current squared', 'Ql']],
    'Check: put 2.18 megawatts back into the drop formula and you get exactly 0.82 kilovolts.': [['exactly 0.82 kilovolts', '0.820']],
    'To sum up: one voltage level for the whole path, the leading current for capacitive loads, and the maximum power from the quick formula.': [
      ['one voltage level', '@done:1'], ['quick formula', '@done:2']],
  },
  'ee-distribution/sweep': {
    'You now know the drop on one line. A real feeder is a tree: here two branches leave the substation, each with its own load. The loads draw constant power, not constant current, so we need a method that solves the whole tree.': [
      ['two branches', ['fig:line1–2:R₁₂+jX₁₂', 'fig:line1–3:R₁₃+jX₁₃']], ['its own load', ['fig:load2:P₂,cosφ₂lag', 'fig:load3:P₃,cosφ₃lead']], ['A real feeder', '@draw']],
    'What do we know? The substation voltage, set by the tap changer, and the load powers, from the smart meters. Everything else must be calculated.': [
      ['The substation voltage', 'fig:V₁known'], ['the load powers', ['fig:load2:P₂,cosφ₂lag', 'fig:load3:P₃,cosφ₃lead']], ['must be calculated', '@done:2']],
    'Our feeder: bus 1 at the substation, a lagging load at node 2, and a leading load at node 3.': [
      ['bus 1', 'fig:1'], ['a lagging load', 'fig:load2:P₂,cosφ₂lag'], ['a leading load', 'fig:load3:P₃,cosφ₃lead'], ['a lagging load', '@write'], ['node 3', '@done:1']],
    'The method has two sweeps. Backward, from the ends towards the substation: currents and voltage drops. Forward, from the substation outwards: the new node voltages.': [
      ['Backward', '@write:2'], ['node voltages', '@done:2']],
    'Here are the formulas. The current uses the voltage at the receiving end, and in the first round you simply take the rated 20 kilovolts.': [
      ['The current', 'Ii'], ['the voltage at the receiving end', 'Vi'], ['rated 20 kilovolts', '20'], ['rated 20', '@done:3']],
    'The worked example. First the line impedances: 8 kilometres of Raven and 12 kilometres of Pigeon.': [
      ['8 kilometres of Raven', 'Z12'], ['12 kilometres of Pigeon', 'Z13'], ['First the line', '@done:1']],
    'Load 2 is lagging: 888.9 kilovolt-amperes, and sin phi is plus 0.436.': [['888.9', '888.9'], ['plus 0.436', '0.436']],
    'Load 3 is leading: 631.6 kilovolt-amperes, and sin phi is minus 0.312.': [['631.6', '631.6'], ['minus 0.312', '0.312']],
    'Backward sweep, round 1: the currents, using 20 kilovolts at both nodes. 25.66 amps and 18.23 amps.': [['25.66 amps', '25.66'], ['18.23 amps', '18.23']],
    'The drop on line 1 to 2: root 3 times the current, times the resistance times cos phi plus the reactance times sin phi. 231.7 volts.': [['231.7 volts', '231.7']],
    'On line 1 to 3 the load leads, so the reactance term subtracts: only 79.8 volts.': [['the reactance term', 'X13'], ['79.8 volts', '79.8']],
    'Forward sweep: subtract each drop from the 20.5 kilovolts at the substation. Node 2 gets 20.268, node 3 gets 20.420 kilovolts.': [
      ['Node 2 gets', 'V2'], ['node 3 gets', 'V3']],
    'Round 2. The voltages are above 20 kilovolts, so the same power needs a little less current: 25.32 and 17.86 amps.': [['25.32', '25.32'], ['17.86', '17.86']],
    'The new drops: 228.6 volts and 78.2 volts.': [['228.6 volts', '228.6'], ['78.2 volts', '78.2']],
    'Forward again: 20.271 and 20.422 kilovolts.': [['20.271', '20.271'], ['20.422', '20.422']],
    'Compare with round 1: changes of 3 volts and 2 volts. That is converged, so we stop.': [['3 volts', '0.003'], ['2 volts', '0.002'], ['converged', '✓']],
    'In longer feeders a branch carries everything downstream of it: the loads and the losses.': [
      ['a branch carries', 'Pbranch'], ['the loads', 'Ploads'], ['the losses', 'Plosses'], ['feeders', '@done:1'], ['downstream', '@done:2'], ['the losses', '@done:3']],
    'Right: 500 plus 300 plus the 4 kilowatts lost on line 2 to 3.': [['500', '500'], ['300', '300'], ['4 kilowatts', '4']],
    'Why do a few hundred volts matter? Because of the voltage limits in E N 50160, and the tap changer that holds the busbar voltage.': [
      ['the voltage limits', '@write:1'], ['and the tap', '@done:2'], ['busbar voltage', '@done:3']],
    'The planner’s rule: at maximum load the furthest customer just above the lower limit, at minimum load the nearest customer just below the upper limit.': [
      ['furthest customer', 'Ufar'], ['nearest customer', 'Unear'], ['rule', '@write'], ['the upper limit', '@done:1']],
    'One surprise at light load: a long cable raises the voltage. Its charging current flows through the line inductance. This is the Ferranti effect. The voltage at the far end is equal to the sending-end voltage, times 1 plus omega squared times the inductance per kilometre, times the capacitance per kilometre, times the length squared.': [
      ['The voltage at the far end', 'VR'], ['the sending-end voltage', 'VS'], ['This is the Ferranti', '@write:1'], ['The voltage at the far end', '@write:2'], ['the length squared', '@done:2']],
    'A 20 kilometre cable rises only 0.4 percent. A 200 kilometre overhead line rises 4.3 percent.': [['0.4 percent', '0.4'], ['4.3 percent', '4.3'], ['overhead line', '@done:1']],
    'To sum up: backward for the currents and drops, forward for the voltages, and repeat until nothing changes.': [
      ['the currents', 'Ii'], ['drops', 'Vdi'], ['forward for the voltages', 'Vi'], ['up', '@done:1'], ['nothing changes', '@done:2']],
  },
  'ee-distribution/fault-current': {
    'A short circuit is the worst moment in a network’s life. Breakers must interrupt the current, cables must survive it, and the protection must see it. So we need the fault current, and Thevenin gives it.': [
      ['the fault current', 'If'], ['So we need', '@write:2'], ['Thevenin gives it', '@done:2']],
    'Our network: the 110 kilovolt grid with its impedance, the main transformer, the busbar, and a line with a three-phase fault some kilometres out.': [
      ['110 kilovolt grid', 'fig:source#1'], ['its impedance', 'fig:Rs+jXs(110kV)'], ['main transformer', 'fig:110/20kV'], ['the busbar', 'fig:1'], ['a line', 'fig:line:r+jxperkm'], ['three-phase fault', 'fig:fault'], ['Our network', '@draw']],
    'Seen from the fault, the whole network is the pre-fault phase voltage behind one impedance, the Thevenin impedance. The fault current is that voltage divided by the Thevenin impedance.': [
      ['Seen from the fault', 'fig:fault'], ['the Thevenin impedance', 'Zth'], ['The fault current', 'If'], ['the pre-fault phase voltage', '@write:2'], ['The fault current', '@done:2']],
    'All impedances must be on one voltage level. 110 kilovolt ohms scale by 20 over 110 squared; a source can be given by its short-circuit current; a transformer by its per-unit reactance.': [
      ['scale by 20 over 110 squared', 'Z′'], ['short-circuit current', 'Ik'], ['per-unit reactance', 'xpu'], ['110 kilovolt ohms', '@write:2'], ['per-unit reactance', '@done:2']],
    'The worked example. First the line to the fault: 1.62 plus j 1.98 ohms.': [['1.62', '1.62'], ['j 1.98', '1.98'], ['First the', '@done:1']],
    'The transformer on the 20 kilovolt side: 0.1 times 20 squared over 16, which is 2.5 ohms.': [['The transformer', 'XT'], ['2.5 ohms', '2.50']],
    'The 110 kilovolt source referred to 20 kilovolts: multiply by 20 over 110 squared, about 0.033. 8 ohms becomes 0.264, and 30 ohms becomes 0.992.': [
      ['about 0.033', '0.03306'], ['becomes 0.264', '0.264'], ['becomes 0.992', '0.992']],
    'All in series: 1.884 plus j 5.472, which is 5.787 ohms at 71 degrees.': [['All in series', 'Zth']],
    'The phase voltage before the fault: 20.5 over root 3, which is 11.84 kilovolts.': [['11.84 kilovolts', '11.836']],
    'Divide: the fault current is 2.045 kiloamps, lagging by 71 degrees.': [['the fault current', 'If']],
    'What happens at the busbar during the fault? The fault point is at zero volts, so the busbar voltage is just the drop on the line. Times root 3 for line-to-line.': [
      ['the busbar voltage', 'Uss'], ['the drop on the line', 'Zl If'], ['The fault point', '@done:1'], ['so the busbar voltage', '@write:2'], ['on the line', '@done:2']],
    'Put in the fault current from Thevenin.': [['the fault current', 'If']],
    'The root 3 factors cancel. What is left is a voltage divider: the line impedance divided by the Thevenin impedance, times the voltage.': [['the line impedance divided by the Thevenin impedance', ['Zl', 'Zth']]],
    'With numbers: 2.558 ohms of line, 5.787 ohms in total, and 20.5 kilovolts.': [
      ['2.558 ohms', '@done:1'], ['20.5 kilovolts', '@done:2']],
    'The busbar drops to 44 percent: 9.06 kilovolts. Every other feeder on this bus sees that dip.': [['44 percent', '0.4421'], ['9.06 kilovolts', '9.06']],
    'Check with root 3 times the line impedance times the fault current: 9.06 again.': [['9.06 again', '9.06']],
    'Now two substations. The 20 kilovolt network can be fed from both when the disconnector at B is closed.': [
      ['two substations', ['fig:A', 'fig:B']], ['the disconnector at B', 'fig:disconnectorB'], ['Now two substations', '@draw']],
    'Parallel paths combine as product over sum: impedance 1 times impedance 2, divided by impedance 1 plus impedance 2, which is smaller than either. So the fault current grows. The 110 kilovolt source stays in series with both.': [
      ['combine as product', 'Zp'], ['110 kilovolt source', 'fig:110kV,Ik'], ['paths combine', '@done:1'], ['plus impedance 2', '@done:2']],
    'The worked example. The 110 kilovolt source from its 12 kiloamp short-circuit current: 110 over root 3, over 12, is 5.29 ohms.': [
      ['short-circuit current', 'Ik'], ['5.29 ohms', '5.292'], ['The 110', '@done:1']],
    'Referred to 20 kilovolts: 0.175 ohms.': [['0.175 ohms', '0.175']],
    'Each transformer: 0.08 times 20 squared over 16, which is 2 ohms.': [['Each transformer', 'XT'], ['2 ohms', '2.00']],
    'Each line: 1.6 plus j 0.8 ohms.': [['Each line', 'Zl']],
    'Fault at A with the disconnector open: only transformer 1 feeds it. j 2.175 ohms.': [['only transformer 1', 'XT'], ['j 2.175', 'j 2.175']],
    '11.55 kilovolts over 2.175 ohms: 5.31 kiloamps.': [['5.31 kiloamps', '5.31']],
    'Close the disconnector. Now a second path reaches A: transformer 2, line 2 and line 1. 3.2 plus j 3.6 ohms.': [['a second path', 'Z2']],
    'Transformer 1 and this path are in parallel: product over sum. On top, multiply the lengths and add the angles.': [['in parallel', 'Zp']],
    'Divide the lengths and subtract the angles: 1.494 ohms at 78 degrees, or 0.308 plus j 1.462.': [['0.308', '0.308'], ['j 1.462', 'j 1.462']],
    'Add the shared source reactance: 1.665 ohms.': [['shared source reactance', 'Xf'], ['1.665 ohms', '1.665']],
    'The fault current rises to 6.93 kiloamps, 31 percent more.': [['6.93 kiloamps', '6.93']],
    'Faults are not always three-phase. A line-to-line fault gives root 3 over 2 of the three-phase current.': [
      ['line-to-line fault', 'ILL'], ['three-phase current', 'I3ph'], ['three-phase current', '@done:2']],
    'An earth fault in an isolated network is tiny by comparison: it closes through the line capacitances. The current is 3 times omega, times the earth capacitance of one phase, times the phase voltage: with 4 microfarads per phase at 20 kilovolts, about 43.5 amps.': [
      ['An earth fault', 'If'], ['line capacitances', 'C0'], ['43.5 amps', '43.5'], ['about 43.5', '@done:1']],
    'Yes: root 3 over 2 times 2.045 is 1.77 kiloamps.': [['1.77 kiloamps', '1.77'], ['root 3', '@write'], ['kiloamps', '@done:1']],
    'To sum up: one voltage level, add the impedances, and divide the phase voltage by the Thevenin impedance.': [['the Thevenin impedance', 'Zth'], ['one voltage', '@done:1'], ['by the Thevenin impedance', '@done:2']],
  },
};
