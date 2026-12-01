// Pre-scripted lecture highlights for ee-distribution (format: js/content/cues.js).
export default {
  'ee-distribution/voltage-drop': {
    'A distribution feeder starts at the substation and ends at the customers. The voltage sags along the way, and the standards say how far it may sag. This lesson gives you the formula for that sag: the exact one, and a quick one.':
      [['the formula', '@write:2'], ['the exact', '@done:2'], ['quick one', '@done:3']],
    'Here is the single-line picture: the sending bus with voltage U 1, the line with resistance R and reactance X, and the receiving bus with voltage U 2, feeding a load that draws active power P and reactive power Q.':
      [['sending bus with voltage U 1', 'fig:U₁#1'], ['resistance R', 'fig:R'], ['reactance X', 'fig:jX'], ['receiving bus with voltage U 2', 'fig:U₂#1'], ['a load that draws active power P and reactive power Q', 'fig:P+jQ'], ['Here is the single-line picture', '@draw']],
    'Underneath is the phasor diagram. The sending-end voltage U 1 is the receiving-end voltage U 2, plus a part in phase with it, plus a part at right angles to it. Remember those two parts: the whole lesson is about them.':
      [['The sending-end voltage U 1 is', 'U1'], ['the receiving-end voltage U 2, plus', 'U2'], ['a part in phase', 'fig:(RP+XQ)/U₂'], ['a part at right angles', 'fig:(XP−RQ)/U₂'], ['The sending-end voltage U 1 is', '@write'], ['to it', '@done:1']],
    'Here are both formulas. Exact: add the drop, the impedance Z times the current I, as phasors. The sending-end voltage U 1 is equal to the receiving-end voltage U 2, plus a fraction: the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the receiving-end voltage U 2. Then plus j times the other part: the reactance X times the active power P, minus the resistance R times the reactive power Q, divided by the receiving-end voltage U 2.':
      [['The sending-end voltage U 1 is', 'U1'], ['the resistance R times the active power P, plus the reactance X times the reactive power Q', ['RP', 'XQ']], ['j times the other part', ['XP', 'RQ']], ['The sending-end voltage U 1 is', '@write:2'], ['minus the resistance R times the reactive power Q, divided by the receiving-end voltage U 2', '@done:2']],
    'Quick: keep only the in-phase part. The voltage drop delta U is the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the voltage U.':
      [['The voltage drop delta U is', 'Δ U'], ['The voltage drop delta U is', '@write'], ['divided by the voltage U', '@done:1']],
    'And the series losses of the three phases: the active loss P l is 3 times the resistance R times the current I squared, and the reactive loss Q l is 3 times the reactance X times the current I squared.':
      [['the active loss P l', 'Pl'], ['the reactive loss Q l', 'Ql'], ['three phases', '@write'], ['the reactance X times the current I squared', '@done:1']],
    'Why does the line resistance R matter so much here? On transmission lines the reactance X is about ten times the resistance R, so the reactive power Q alone sets the voltage. On a 20 kilovolt line the resistance R is as big as the reactance X, so the active power P counts just as much.':
      [['transmission lines the reactance X', 'X#1'], ['ten times the resistance R', 'R#1'], ['the resistance R is as big as the reactance X', ['R#2', 'X#2']], ['On a 20 kilovolt', '@write:3'], ['as big as the reactance X', '@done:3']],
    'The derivation needs two complex rules: j squared is minus 1, and the conjugate flips the sign of the imaginary part.':
      [['j squared', 'j#1'], ['j squared', '@write:2'], ['imaginary part', '@done:2']],
    'Start with Kirchhoff for one phase: the sending-end voltage U 1 divided by root 3 is equal to the receiving-end voltage U 2 divided by root 3, plus the impedance Z times the current I. Multiply both sides by root 3 to get line-to-line voltages.':
      [['the sending-end voltage U 1 divided', 'U1'], ['the receiving-end voltage U 2 divided', 'U2'], ['the impedance Z times the current I', 'Z I'], ['for one phase', '@done:1'], ['the impedance Z times the current I', '@done:2']],
    'The current I comes from the load power: it is the conjugate of the complex power S, divided by root 3 times the receiving-end voltage U 2. And the conjugate of the complex power S is the active power P minus j times the reactive power Q.':
      [['The current I', 'I'], ['the active power P minus j times the reactive power Q', ['P', 'Q']]],
    'Root 3 over root 3 is 1, so both cancel, and the impedance Z moves up into the numerator.':
      [['the impedance Z moves up', 'Z']],
    'Write the impedance Z as the resistance R plus j times the reactance X.':
      [['the resistance R plus j times the reactance X', ['R', 'X']]],
    'Now the one approximation. The imaginary part is at right angles to the receiving-end voltage U 2: it tilts the sending-end voltage U 1 but hardly changes its length. So the length of the sending-end voltage U 1 is about the receiving-end voltage U 2 plus the real part.':
      [['The imaginary part', ['XP', 'RQ']], ['length of the sending-end voltage U 1', 'U1'], ['the real part', ['RP', 'XQ']]],
    'Subtract the receiving-end voltage U 2 from both sides. What is left is the voltage drop delta U: the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the receiving-end voltage U 2.':
      [['the voltage drop delta U', 'Δ U']],
    'The exercises often use the current I instead. The active power P is equal to root 3 times the receiving-end voltage U 2 times the current I times cos phi. The reactive power Q is equal to root 3 times the receiving-end voltage U 2 times the current I times sin phi.':
      [['The active power P is equal', 'P'], ['The reactive power Q is equal', 'Q']],
    'The receiving-end voltage U 2 divided by itself is 1. The voltage drop delta U is root 3 times the current I, times the bracket: the resistance R times cos phi, plus the reactance X times sin phi.':
      [['The voltage drop delta U is', 'Δ U']],
    'Now with numbers: a receiving-end voltage U 2 of 20 kilovolts at the load, a line resistance R of 5.4 ohms and a line reactance X of 3.8 ohms, an active power P of 3 megawatts and a reactive power Q of 1 megavar. Put them into the in-phase part a.':
      [['the in-phase part a', 'a'], ['20 kilovolts', '@done:1'], ['Q of 1 megavar', '@done:2'], ['the in-phase part a', '@done:3']],
    '5.4 times 3 is 16.2, plus 3.8 is 20, and 20 over 20 is exactly 1 kilovolt.':
      [['exactly 1 kilovolt', '1.0']],
    'The same values go into the perpendicular part b: the reactance X times the active power P, minus the resistance R times the reactive power Q, divided by the receiving-end voltage U 2.':
      [['perpendicular part b', 'b']],
    '11.4 minus 5.4 is 6, and 6 over 20 is 0.3 kilovolts.':
      [['0.3 kilovolts', '0.3']],
    'So the exact sending-end voltage U 1 is 20 plus 1, plus j 0.3 kilovolts.':
      [['the exact sending-end voltage U 1', 'U1'], ['j 0.3', 'j 0.3']],
    'The length of the sending-end voltage U 1 is the square root of 21 squared plus 0.3 squared: 21.002 kilovolts.':
      [['21.002 kilovolts', '21.002']],
    'The exact voltage drop delta U is 1.002 kilovolts, the quick one 1.000. Two volts apart.':
      [['exact voltage drop delta U is 1.002', '1.002'], ['the quick one 1.000', '1.000']],
    'Check with the current form. The current I is 91.3 amps, and root 3 times 91.3 times the bracket gives 1000 volts again.':
      [['91.3 amps', '91.3'], ['1000 volts', '1000']],
    'One warning before you try it: a capacitive load has a negative reactive power Q, so sin phi is negative and the reactance X term subtracts.':
      [['negative reactive power Q', 'Q'], ['the reactance X term', 'X'], ['a capacitive load', '@write:1'], ['has a negative', '@done:1'], ['term subtracts', '@done:2']],
    'Yes: a negative voltage drop delta U means the far end sits higher than the sending end.':
      [['a negative voltage drop delta U', 'Δ U']],
    'To sum up: exactly, add the impedance Z times the current I as phasors. Quickly, the voltage drop delta U is the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the voltage U.':
      [['the resistance R times the active power P, plus the reactance X times the reactive power Q', ['RP', 'XQ']], ['phasors', '@write:2'], ['divided by the voltage U', '@done:2']],
  },
  'ee-distribution/transformer-feeder': {
    'In lesson 1 there was just one line. Real networks put a transformer in between, so the voltages live on two levels. This is the type of problem in exercise 5.1.':
      [['This is the type', '@write:1'], ['exercise 5.1', '@done:2']],
    'Point A sits on the 20 kilovolt side. Then comes the transformer, then a 110 kilovolt line to point B, where the load is.':
      [['Point A', 'fig:A'], ['20 kilovolt side', 'fig:20kVside'], ['the transformer', 'fig:SN,zk,rk'], ['110 kilovolt line', 'fig:line:l,r,xperkm'], ['point B', 'fig:B'], ['the load', 'fig:load:P,cosφ'], ['Point A', '@draw']],
    'The trick is to put everything on one voltage level. A transformer impedance in ohms, Z m, is the per-unit short-circuit impedance z k, times the rated voltage U N squared, divided by the rated power S N. And an impedance Z moved to another level, Z dash, scales with the voltage ratio squared: the new level voltage U 2 over the old one U 1.':
      [['transformer impedance in ohms', 'Zm'], ['moved to another level', 'Z′'], ['A transformer impedance', '@write:2'], ['over the old one U 1', '@done:2']],
    'Here is the recipe: the impedances Z, the current I, the exact voltage U A dash, and back to 20 kilovolts, the voltage U A, with the turns ratio U N 1 over U N 2.':
      [['the current I', 'I'], ['the exact voltage U A dash', 'UA′'], ['U A, with', 'UA'], ['turns ratio', ['UN2', 'UN1']], ['the recipe', '@done:1'], ['the exact', '@done:2'], ['turns ratio', '@done:3']],
    'The worked example. First the transformer, on the 110 kilovolt side because the line is there: a resistance R m of 6.05 ohms and an impedance Z m of 54.45 ohms.':
      [['6.05 ohms', '6.05'], ['54.45 ohms', '54.45'], ['First the', '@done:1'], ['of 54.45 ohms', '@done:2']],
    'Here is the impedance triangle: the resistance R m and the reactance X m are the legs, and the impedance Z m is the hypotenuse.':
      [['the resistance R m', 'fig:Rm'], ['the reactance X m', 'fig:Xm'], ['the impedance Z m', 'fig:Zm'], ['Here is the impedance triangle', '@draw']],
    'So by Pythagoras, the transformer reactance X m is 54.11 ohms.':
      [['the transformer reactance X m', 'fig:Xm']],
    'Now a planning question: how much power can a feeder carry before the voltage drop delta U hits its limit? Take the quick formula and solve it for the active power P. First, the reactive power Q is the active power P times tan phi.':
      [['solve it for the active power P', 'P'], ['First, the reactive power Q', 'Q'], ['Take the quick', '@done:1'], ['First, the reactive power Q', '@done:2']],
    'Both terms on top contain the active power P. Take it out as a common factor.':
      [['contain the active power P', 'P']],
    'Divide both sides by the bracket: the resistance R plus the reactance X times tan phi.':
      [['the resistance R plus the reactance X times tan phi', ['R', 'X', 'φ']]],
    'Read it from right to left: the maximum power P max is equal to the allowed drop delta U max times the voltage U, divided by the resistance R plus the reactance X times tan phi.':
      [['the maximum power P max', 'P'], ['the allowed drop delta U max', 'Δ U'], ['the resistance R plus the reactance X times tan phi', ['R', 'X', 'φ']]],
    'With numbers: a voltage U of 20.5 kilovolts, a 4 percent limit, which is an allowed drop delta U max of 0.82 kilovolts, and 15 kilometres of Pigeon.':
      [['0.82 kilovolts', '0.820'], ['a 4 percent', '@done:1'], ['Pigeon', '@done:2']],
    '0.82 times 20.5 is 16.81. Underneath, 5.4 times 0.484 is 2.62, plus 5.1 is 7.72.':
      [['is 16.81', '16.81'], ['is 7.72', '7.715']],
    'Divide: the maximum power P max is 2.18 megawatts. Kilovolts squared over ohms gives megawatts.':
      [['2.18 megawatts', '2.18']],
    'At that power the current I is 68.2 amps.':
      [['68.2 amps', '68.2']],
    'And the losses: the active loss P l, 3 times the resistance R times the current I squared, is 71 kilowatts, and the reactive loss Q l, 3 times the reactance X times the current I squared, is 75 kilovars.':
      [['P l', 'Pl'], ['Q l', 'Ql']],
    'Check: put 2.18 megawatts back into the drop formula, and the voltage drop delta U comes out at exactly 0.82 kilovolts.':
      [['exactly 0.82 kilovolts', '0.820']],
    'To sum up: one voltage level for the whole path, the leading current I for capacitive loads, and the maximum power P max from the quick formula.':
      [['one voltage level', '@done:1'], ['quick formula', '@done:2']],
  },
  'ee-distribution/sweep': {
    'You now know the drop on one line. A real feeder is a tree: here two branches leave the substation, each with its own load. The loads draw constant power, not constant current, so we need a method that solves the whole tree.':
      [['two branches', ['fig:line1–2:R₁₂+jX₁₂', 'fig:line1–3:R₁₃+jX₁₃']], ['its own load', ['fig:load2:P₂,cosφ₂lag', 'fig:load3:P₃,cosφ₃lead']], ['A real feeder', '@draw']],
    'What do we know? The substation voltage V 1, set by the tap changer, and the load powers P and Q, from the smart meters. Everything else must be calculated.':
      [['The substation voltage V 1', 'fig:V₁known'], ['the load powers P and Q', ['fig:load2:P₂,cosφ₂lag', 'fig:load3:P₃,cosφ₃lead']], ['must be calculated', '@done:2']],
    'Our feeder: bus 1 at the substation, a lagging load at node 2, and a leading load at node 3.':
      [['bus 1', 'fig:1'], ['a lagging load', 'fig:load2:P₂,cosφ₂lag'], ['a leading load', 'fig:load3:P₃,cosφ₃lead'], ['a lagging load', '@write'], ['node 3', '@done:1']],
    'The method has two sweeps. Backward, from the ends towards the substation: the currents I and the voltage drops V d. Forward, from the substation outwards: the new node voltages V.':
      [['Backward', '@write:2'], ['node voltages', '@done:2']],
    'Here are the formulas. The current I i uses the voltage at the receiving end, V i, and in the first round you simply take the rated 20 kilovolts.':
      [['The current I i', 'Ii'], ['the voltage at the receiving end', 'Vi'], ['rated 20 kilovolts', '20'], ['rated 20', '@done:3']],
    'The worked example. First the line impedances Z 1 2 and Z 1 3: 8 kilometres of Raven and 12 kilometres of Pigeon.':
      [['Z 1 2', 'Z12'], ['Z 1 3', 'Z13'], ['First the line', '@done:1']],
    'Load 2 is lagging: an apparent power S 2 of 888.9 kilovolt-amperes, and sin phi 2 is plus 0.436.':
      [['888.9', '888.9'], ['plus 0.436', '0.436']],
    'Load 3 is leading: an apparent power S 3 of 631.6 kilovolt-amperes, and sin phi 3 is minus 0.312.':
      [['631.6', '631.6'], ['minus 0.312', '0.312']],
    'Backward sweep, round 1: the currents I 1 2 and I 1 3, using 20 kilovolts at both nodes. 25.66 amps and 18.23 amps.':
      [['25.66 amps', '25.66'], ['18.23 amps', '18.23']],
    'The voltage drop V d 1 2 on line 1 to 2 is root 3 times the current I 1 2, times the bracket: the resistance R 1 2 times cos phi 2, plus the reactance X 1 2 times sin phi 2. It comes to 231.7 volts.':
      [['231.7 volts', '231.7']],
    'On line 1 to 3 the load leads, so the reactance X 1 3 term subtracts: the voltage drop V d 1 3 is only 79.8 volts.':
      [['the reactance X 1 3 term', 'X13'], ['79.8 volts', '79.8']],
    'Forward sweep: subtract each voltage drop from the substation voltage V 1, 20.5 kilovolts. Node 2 gets a voltage V 2 of 20.268, node 3 gets a voltage V 3 of 20.420 kilovolts.':
      [['Node 2 gets a voltage V 2', 'V2'], ['node 3 gets a voltage V 3', 'V3']],
    'Round 2. The voltages V 2 and V 3 are above 20 kilovolts, so the same apparent power S needs a little less current I: 25.32 and 17.86 amps.':
      [['25.32', '25.32'], ['17.86', '17.86']],
    'The new voltage drops V d 1 2 and V d 1 3: 228.6 volts and 78.2 volts.':
      [['228.6 volts', '228.6'], ['78.2 volts', '78.2']],
    'Forward again: the voltages V 2 and V 3 are 20.271 and 20.422 kilovolts.':
      [['20.271', '20.271'], ['20.422', '20.422']],
    'Compare with round 1: changes of 3 volts and 2 volts. That is converged, so we stop.':
      [['3 volts', '0.003'], ['2 volts', '0.002'], ['converged', '✓']],
    'In longer feeders a branch carries everything downstream of it: the branch power P branch is the sum of the loads P loads, plus the losses P losses.':
      [['P branch', 'Pbranch'], ['the loads P loads', 'Ploads'], ['the losses P losses', 'Plosses'], ['feeders', '@done:1'], ['downstream', '@done:2'], ['the losses P losses', '@done:3']],
    'Right: the power P 1 2 is 500 plus 300 plus the 4 kilowatts lost on line 2 to 3.':
      [['500', '500'], ['300', '300'], ['4 kilowatts', '4']],
    'Why do a few hundred volts matter? Because of the voltage limits in E N 50160, which keep the voltage U within plus or minus 10 percent of the nominal voltage U n, and the tap changer that holds the busbar voltage.':
      [['the voltage limits', '@write:1'], ['and the tap', '@done:2'], ['busbar voltage', '@done:3']],
    'The planner’s rule: at maximum load the voltage of the furthest customer, U far, just above the lower limit U min; at minimum load the voltage of the nearest customer, U near, just below the upper limit U max.':
      [['furthest customer', 'Ufar'], ['nearest customer', 'Unear'], ['rule', '@write'], ['the upper limit', '@done:1']],
    'One surprise at light load: a long cable raises the voltage. Its charging current I S flows through the line inductance L. This is the Ferranti effect. The voltage at the far end V R is equal to the sending-end voltage V S, times 1 plus the angular frequency omega squared times the inductance per kilometre L, times the capacitance per kilometre C, times the length l squared.':
      [['The voltage at the far end V R', 'VR'], ['the sending-end voltage V S', 'VS'], ['This is the Ferranti', '@write:1'], ['The voltage at the far end V R', '@write:2'], ['the length l squared', '@done:2']],
    'A 20 kilometre cable rises only 0.4 percent. A 200 kilometre overhead line rises 4.3 percent.':
      [['0.4 percent', '0.4'], ['4.3 percent', '4.3'], ['overhead line', '@done:1']],
    'To sum up: backward for the currents I i and the drops V d i, forward for the voltages V i, and repeat until nothing changes.':
      [['the currents I i', 'Ii'], ['drops V d i', 'Vdi'], ['forward for the voltages V i', 'Vi'], ['up', '@done:1'], ['nothing changes', '@done:2']],
  },
  'ee-distribution/fault-current': {
    'A short circuit is the worst moment in a network’s life. Breakers must interrupt the current, cables must survive it, and the protection must see it. So we need the fault current I f, and Thevenin gives it.':
      [['the fault current I f', 'If'], ['So we need', '@write:2'], ['Thevenin gives it', '@done:2']],
    'Our network: the 110 kilovolt grid with its impedance R s plus j X s, the main transformer, the busbar, and a line with a three-phase fault some kilometres out.':
      [['110 kilovolt grid', 'fig:source#1'], ['its impedance R s plus j X s', 'fig:Rs+jXs(110kV)'], ['main transformer', 'fig:110/20kV'], ['the busbar', 'fig:1'], ['a line', 'fig:line:r+jxperkm'], ['three-phase fault', 'fig:fault'], ['Our network', '@draw']],
    'Seen from the fault, the whole network is the pre-fault phase voltage, U over root 3, behind one impedance, the Thevenin impedance Z t h. The fault current I f is the pre-fault phase voltage U over root 3, divided by the Thevenin impedance Z t h.':
      [['Seen from the fault', 'fig:fault'], ['the Thevenin impedance Z t h', 'Zth'], ['The fault current I f', 'If'], ['the pre-fault phase voltage', '@write:2'], ['The fault current I f', '@done:2']],
    'All impedances must be on one voltage level. 110 kilovolt ohms scale by 20 over 110 squared: an impedance Z becomes Z dash. A source reactance X can be given by its short-circuit current I k, and a transformer reactance X T by its per-unit reactance x p u.':
      [['Z dash', 'Z′'], ['short-circuit current I k', 'Ik'], ['per-unit reactance x p u', 'xpu'], ['110 kilovolt ohms', '@write:2'], ['per-unit reactance x p u', '@done:2']],
    'The worked example. First the line to the fault, the line resistance R l plus j times the line reactance X l: 1.62 plus j 1.98 ohms.':
      [['1.62', '1.62'], ['j 1.98', '1.98'], ['First the', '@done:1']],
    'The transformer reactance X T on the 20 kilovolt side: 0.1 times 20 squared over 16, which is 2.5 ohms.':
      [['The transformer reactance X T', 'XT'], ['2.5 ohms', '2.50']],
    'The 110 kilovolt source referred to 20 kilovolts: multiply by 20 over 110 squared, about 0.033. The source resistance R s, 8 ohms, becomes 0.264, and the source reactance X s, 30 ohms, becomes 0.992.':
      [['about 0.033', '0.03306'], ['becomes 0.264', '0.264'], ['becomes 0.992', '0.992']],
    'All in series: the Thevenin impedance Z t h is 1.884 plus j 5.472, which is 5.787 ohms at 71 degrees.':
      [['Z t h', 'Zth']],
    'The phase voltage before the fault, U over root 3: 20.5 over root 3, which is 11.84 kilovolts.':
      [['11.84 kilovolts', '11.836']],
    'Divide: the fault current I f is 2.045 kiloamps, lagging by 71 degrees.':
      [['the fault current I f', 'If']],
    'What happens at the busbar during the fault? The fault point is at zero volts, so the busbar voltage U s s is just the drop on the line, the line impedance Z l times the fault current I f. Times root 3 for line-to-line.':
      [['the busbar voltage U s s', 'Uss'], ['the drop on the line, the line impedance Z l times the fault current I f', 'Zl If'], ['The fault point', '@done:1'], ['so the busbar voltage U s s', '@write:2'], ['the fault current I f', '@done:2']],
    'Put in the fault current I f from Thevenin.':
      [['the fault current I f', 'If']],
    'The root 3 factors cancel. What is left is a voltage divider: the line impedance Z l divided by the Thevenin impedance Z t h, times the voltage U.':
      [['the line impedance Z l divided by the Thevenin impedance Z t h', ['Zl', 'Zth']]],
    'With numbers: a line impedance Z l of 2.558 ohms, a Thevenin impedance Z t h of 5.787 ohms, and a voltage U of 20.5 kilovolts.':
      [['2.558 ohms', '@done:1'], ['20.5 kilovolts', '@done:2']],
    'The busbar voltage U s s drops to 44 percent: 9.06 kilovolts. Every other feeder on this bus sees that dip.':
      [['44 percent', '0.4421'], ['9.06 kilovolts', '9.06']],
    'Check with root 3 times the line impedance Z l times the fault current I f: 9.06 again.':
      [['9.06 again', '9.06']],
    'Now two substations. The 20 kilovolt network can be fed from both when the disconnector at B is closed.':
      [['two substations', ['fig:A', 'fig:B']], ['the disconnector at B', 'fig:disconnectorB'], ['Now two substations', '@draw']],
    'Parallel paths combine as product over sum: the parallel impedance Z p is the impedance Z 1 times the impedance Z 2, divided by the impedance Z 1 plus the impedance Z 2, which is smaller than either. So the fault current I f grows. The 110 kilovolt source stays in series with both.':
      [['Z p', 'Zp'], ['110 kilovolt source', 'fig:110kV,Ik'], ['paths combine', '@done:1'], ['plus the impedance Z 2', '@done:2']],
    'The worked example. The 110 kilovolt source reactance X 110 from its 12 kiloamp short-circuit current I k: 110 over root 3, over 12, is 5.29 ohms.':
      [['short-circuit current I k', 'Ik'], ['5.29 ohms', '5.292'], ['The 110', '@done:1']],
    'Referred to 20 kilovolts, the source reactance X f is 0.175 ohms.':
      [['0.175 ohms', '0.175']],
    'Each transformer reactance X T: 0.08 times 20 squared over 16, which is 2 ohms.':
      [['Each transformer reactance X T', 'XT'], ['2 ohms', '2.00']],
    'Each line impedance Z l: 1.6 plus j 0.8 ohms.':
      [['Each line impedance Z l', 'Zl']],
    'Fault at A with the disconnector open: only transformer 1 feeds it. The Thevenin impedance Z t h is j 2.175 ohms.':
      [['only transformer 1', 'XT'], ['j 2.175', 'j 2.175']],
    'The fault current I f is 11.55 kilovolts over 2.175 ohms: 5.31 kiloamps.':
      [['5.31 kiloamps', '5.31']],
    'Close the disconnector. Now a second path reaches A: transformer 2, line 2 and line 1. The impedance of that path, Z 2, is 3.2 plus j 3.6 ohms.':
      [['Z 2', 'Z2']],
    'Transformer 1, with impedance Z 1, and this path, with impedance Z 2, are in parallel: product over sum. On top, multiply the lengths and add the angles.':
      [['in parallel', 'Zp']],
    'Divide the lengths and subtract the angles: the parallel impedance Z p is 1.494 ohms at 78 degrees, or 0.308 plus j 1.462.':
      [['0.308', '0.308'], ['j 1.462', 'j 1.462']],
    'Add the shared source reactance X f: the Thevenin impedance Z t h is 1.665 ohms.':
      [['shared source reactance X f', 'Xf'], ['1.665 ohms', '1.665']],
    'The fault current I f rises to 6.93 kiloamps, 31 percent more.':
      [['6.93 kiloamps', '6.93']],
    'Faults are not always three-phase. A line-to-line fault gives a current I L L of root 3 over 2 times the three-phase current I 3 p h.':
      [['I L L', 'ILL'], ['three-phase current I 3 p h', 'I3ph'], ['three-phase current I 3 p h', '@done:2']],
    'An earth fault in an isolated network is tiny by comparison: it closes through the line capacitances. The fault current I f is 3 times the angular frequency omega, times the earth capacitance C 0 of one phase, times the phase voltage U phase: with 4 microfarads per phase at 20 kilovolts, about 43.5 amps.':
      [['I f', 'If'], ['C 0', 'C0'], ['43.5 amps', '43.5'], ['about 43.5', '@done:1']],
    'Yes: the line-to-line fault current I L L is root 3 over 2 times 2.045, which is 1.77 kiloamps.':
      [['1.77 kiloamps', '1.77'], ['root 3', '@write'], ['kiloamps', '@done:1']],
    'To sum up: one voltage level, add the impedances, and divide the phase voltage U over root 3 by the Thevenin impedance Z t h.':
      [['the Thevenin impedance Z t h', 'Zth'], ['one voltage', '@done:1'], ['by the Thevenin impedance Z t h', '@done:2']],
  },
};
