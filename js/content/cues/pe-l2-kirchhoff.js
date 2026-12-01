// Pre-scripted lecture highlights for pe-l2-kirchhoff (format: js/content/cues.js).
export default {
  'pe-l2-kirchhoff/kirchhoff-laws': {
    'Ohm\'s law handles one resistor. For a whole circuit you need Kirchhoff\'s two laws: one for the currents that meet at a node, one for the voltages around a loop. With them you can solve every circuit in this course.':
      [['Ohm\'s law handles', '@write'], ['solve every circuit', '@done']],
    'Here is a junction, node A, with five branches. The currents I 1, I 2 and I 5 are drawn flowing in; the currents I 3 and I 4 flowing out.':
      [['Here is a junction', '@draw'], ['node A', 'fig:A'], ['The currents I 1', 'fig:I1'], ['I 2', 'fig:I2'], ['I 5', 'fig:I5'], ['the currents I 3', 'fig:I3'], ['I 4', 'fig:I4']],
    'Kirchhoff\'s current law: the algebraic sum of the currents at a junction is zero. Count the currents flowing in as plus and those flowing out as minus. Charge cannot pile up at a node: what comes in goes out.':
      [['Kirchhoff\'s current law', '@write'], ['the currents at a junction', 'i'], ['what comes in goes out', '@done']],
    'The arrows are only assumptions. If a current comes out positive, it flows the way its arrow points; if it comes out negative, it flows the other way.':
      [['If a current comes out positive', '@write']],
    'With numbers: the current I 1 of 5 amps and the current I 2 of 3 amps flow in; the current I 3 of 4 amps and the current I 4 of 2 amps flow out. Find the current I 5. Write the sum: the currents in with a plus, the currents out with a minus, equal to zero.':
      [['With numbers', '@write:2'], ['the current I 1', 'I1'], ['the current I 2', 'I2'], ['the current I 3', 'I3'], ['the current I 4', 'I4'], ['Find the current I 5', 'I5']],
    'Subtract 2 from both sides: the current I 5 is minus 2 amps.':
      [['the current I 5', 'I5']],
    'Negative: the current I 5 really flows out of node A, 2 amps. Check: in, 5 plus 3 minus 2 is 6; out, 4 plus 2 is 6.':
      [['the current I 5', 'I5']],
    'Kirchhoff\'s voltage law: around any closed loop, the algebraic sum of the voltages is zero. In the slide\'s words, the E M Fs applied add up to the voltage drops.':
      [['Kirchhoff\'s voltage law', '@write'], ['the voltages', 'v'], ['the voltage drops', '@done']],
    'Signs first, from slide 30. When the current i flows into the plus end of a resistor R, the voltage v is equal to R times i. When it flows the other way, the voltage v is equal to minus R times i.':
      [['Signs first', '@draw'], ['the current i', 'fig:i#1'], ['a resistor R', 'fig:R#1'], ['the voltage v is equal to R times i', 'fig:v=Ri'], ['minus R times i', 'fig:v=−Ri']],
    'Here is a loop: a source V s and three resistors R 1, R 2 and R 3, with the current I flowing clockwise. Each resistor voltage is marked plus where the current enters.':
      [['Here is a loop', '@draw'], ['a source V s', 'fig:Vs'], ['R 1', 'fig:R1'], ['R 2', 'fig:R2'], ['R 3', 'fig:R3'], ['the current I', 'fig:I']],
    'Walk once around the loop clockwise. Through the source from minus to plus you gain the source voltage V s; through each resistor along its current you drop its voltage. The sum is zero.':
      [['Walk once around', '@write:2'], ['the source voltage V s', 'Vs'], ['you drop its voltage', 'V1']],
    'Ohm\'s law for the first two resistors: the voltage V 1 is resistor R 1 times the current I, and the voltage V 2 is resistor R 2 times the current I.':
      [['the voltage V 1', 'V1'], ['resistor R 1', 'R1'], ['the voltage V 2', 'V2'], ['resistor R 2', 'R2']],
    'With numbers: a source voltage V s of 12 volts, a current I of 2 amps, resistor R 1 of 2 ohms and resistor R 2 of 3 ohms.':
      [['a source voltage V s', 'Vs'], ['a current I', 'I'], ['resistor R 1', 'R1'], ['resistor R 2', 'R2']],
    'Add the voltage V 3 to both sides: the voltage V 3 is 2 volts.':
      [['the voltage V 3', 'V3']],
    'Ohm\'s law backwards: resistor R 3 is the voltage V 3 divided by the current I, 2 over 2, which is 1 ohm.':
      [['resistor R 3', 'R3'], ['the voltage V 3', 'V3'], ['the current I', 'I']],
    'Check: the drops, 4 plus 6 plus 2, add up to the 12 volts of the source voltage V s.':
      [['the source voltage V s', 'Vs']],
    'Well done. The current I 4 came out at plus 4 amps, as drawn, and resistor R 3 is 4 ohms.':
      [['The current I 4', 'I4'], ['resistor R 3', 'R3']],
    'To sum up: at a node the currents sum to zero, and around a loop the voltages sum to zero. A negative answer means the real direction is opposite to the arrow.':
      [['To sum up', '@write']],
  },
  'pe-l2-kirchhoff/method': {
    'Lecture 2 gives a five-step recipe that solves any circuit with Kirchhoff\'s laws. One: identify the nodes, assume the branch currents and pick the loops. Two: K C L at each node. Three: K V L around each independent loop. Four: substitute. Five: solve.':
      [['Lecture 2 gives', '@write'], ['Five: solve', '@done']],
    'Here is the slide 31 example: a source V 1 of 20 volts, a source V 2 of 100 volts, resistor R 1 of 10 ohms down the middle, and resistors R 2 of 5 ohms and R 3 of 20 ohms along the top. Step one: the currents I 1 and I 2 flow into node B, and the current I 3 flows out, down through resistor R 1.':
      [['Here is the slide 31', '@draw'], ['a source V 1', 'fig:V1'], ['a source V 2', 'fig:V2'], ['resistor R 1', 'fig:R1'], ['resistors R 2', 'fig:R2'], ['R 3', 'fig:R3'], ['the currents I 1', 'fig:I1'], ['I 2', 'fig:I2'], ['the current I 3', 'fig:I3']],
    'Step two, K C L at node B: the current I 1 plus the current I 2 is equal to the current I 3. Subtract the current I 3 from both sides to write it as a sum equal to zero. That is equation 1.':
      [['Step two', '@write:2'], ['the current I 1 plus', 'I1'], ['the current I 2', 'I2'], ['is equal to the current I 3', 'I3']],
    'Step three, K V L around loop 1, from A to B to D and back. Up through source V 1 gives plus V 1. Down through resistor R 1, along the current I 3, gives minus R 1 times I 3. That is equation 2.':
      [['source V 1', 'V1'], ['resistor R 1', 'R1'], ['the current I 3', 'I3']],
    'Loop 2, from C to B to D. Up through source V 2 gives plus V 2, then three drops: resistors R 3 and R 2 along the current I 2, and resistor R 1 along the current I 3. That is equation 3.':
      [['source V 2', 'V2'], ['resistors R 3', 'R3'], ['R 2', 'R2'], ['the current I 2', 'I2'], ['resistor R 1', 'R1'], ['the current I 3', 'I3']],
    'Three unknowns, three equations. Now solve, starting with the equation with the fewest unknowns: equation 2 has only the current I 3. Add R 1 times I 3 to both sides.':
      [['the current I 3', 'I3']],
    'Divide both sides by resistor R 1.':
      [['resistor R 1', 'R1']],
    'Put in the source voltage V 1 of 20 volts and resistor R 1 of 10 ohms: the current I 3 is 20 over 10, which is 2 amps.':
      [['the source voltage V 1', 'V1'], ['resistor R 1', 'R1'], ['the current I 3', 'I3']],
    'And put in the current I 3 of 2 amps. Now only the current I 2 is unknown.':
      [['the current I 3', 'I3'], ['the current I 2', 'I2']],
    'Collect the current I 2 terms: minus 20 I 2 minus 5 I 2 is minus 25 I 2.':
      [['the current I 2', 'I2']],
    '80 over 25: the current I 2 is 3.2 amps. Positive, so it flows the way its arrow points.':
      [['the current I 2', 'I2']],
    'Back to node B for the last current. Add the current I 3 to both sides, to get in equals out again.':
      [['the current I 3', 'I3']],
    'Subtract the current I 2 from both sides, so that the current I 1 stands alone.':
      [['the current I 2', 'I2'], ['the current I 1', 'I1']],
    'Put in the two currents we found: the current I 1 is 2 minus 3.2, which is minus 1.2 amps.':
      [['the current I 1', 'I1']],
    'Negative! The real current flows from B to A, into the plus terminal of source V 1: the 100 volt source is charging the 20 volt one.':
      [['Negative', '@write'], ['source V 1', 'V1']],
    'Ohm\'s law on each resistor gives its voltage: 20 volts on resistor R 1, 16 volts on resistor R 2, and 64 volts on resistor R 3.':
      [['resistor R 1', 'R1'], ['resistor R 2', 'R2'], ['resistor R 3', 'R3']],
    'Check loop 2: 64 plus 16 plus 20 is 100 volts, the source voltage V 2. So the currents are right.':
      [['the source voltage V 2', 'V2']],
    'Well done. The current I 3 is 3 amps and the current I 2 is 2 amps, and this time the current I 1 is plus 1 amp: with the smaller source V 2, the current in source V 1 changes direction.':
      [['The current I 3', 'I3'], ['the current I 2', 'I2'], ['the current I 1', 'I1']],
    'To sum up: write K C L at the nodes and K V L around the loops, solve the equation with the fewest unknowns first, and read a negative current as a reversed arrow. The slide\'s food for thought, source V 1 of 100 volts and source V 2 of 20 volts, is Problem 2.':
      [['To sum up', '@write']],
  },
  'pe-l2-kirchhoff/exercise-circuit': {
    'Exercise 1, question 3: a current source I s, three resistors R 1, R 2 and R 3, and a diode with a forward drop V D. Find every resistor voltage and current, and the source voltage V s. The numbers: resistor R 1 is 1 ohm, R 2 is 2 ohms, R 3 is 3 ohms, the source current I s is 10 amps and the diode drop V D is 1 volt.':
      [['Exercise 1, question 3', '@draw'], ['a current source I s', 'fig:Is'], ['R 1', 'fig:R1'], ['R 2', 'fig:R2'], ['R 3', 'fig:R3'], ['a forward drop V D', 'fig:VD'], ['the source voltage V s', 'fig:Vs']],
    'Step one, label it. A conducting diode is a fixed voltage drop V D, plus at the anode. Resistor R 1 is in series with the source, so it carries the whole source current I s. At node A the current splits: the current I 2 down through resistor R 2, the current I 3 through the diode and resistor R 3.':
      [['A conducting diode', '@write'], ['a fixed voltage drop V D', 'fig:VD'], ['Resistor R 1', 'fig:R1'], ['At node A', 'fig:A'], ['the current I 2 down', 'fig:I2'], ['the current I 3 through', 'fig:I3']],
    'Step two, K C L at node A. The source current I s flows in, the currents I 2 and I 3 flow out: the source current I s is equal to the current I 2 plus the current I 3. Equation 1.':
      [['Step two', '@write:2'], ['The source current I s flows', 'Is'], ['the currents I 2', 'I2'], ['I 3 flow out', 'I3']],
    'Step three, K V L around loop 1, clockwise. A voltage counts plus when you walk from its plus to its minus, and minus the other way. Across resistor R 1, the voltage V 1; down resistor R 2, the voltage V 2; then up through the source, minus the source voltage V s. Equation 2.':
      [['the voltage V 1', 'V1'], ['the voltage V 2', 'V2'], ['minus the source voltage V s', 'Vs']],
    'Loop 2, clockwise: through the diode, plus the diode drop V D; down resistor R 3, plus the voltage V 3; and up resistor R 2, minus the voltage V 2. Equation 3.':
      [['the diode drop V D', 'VD'], ['the voltage V 3', 'V3'], ['minus the voltage V 2', 'V2']],
    'Step four, substitute Ohm\'s law. In equation 2, the voltage V 1 is resistor R 1 times the source current I s, and the voltage V 2 is resistor R 2 times the current I 2.':
      [['the voltage V 1 is', 'V1'], ['resistor R 1', 'R1'], ['the source current I s', 'Is'], ['the voltage V 2 is', 'V2'], ['resistor R 2', 'R2'], ['the current I 2', 'I2']],
    'In equation 3, the voltage V 3 is resistor R 3 times the current I 3, and the voltage V 2 is again resistor R 2 times the current I 2.':
      [['the voltage V 3', 'V3'], ['resistor R 3', 'R3'], ['the current I 3', 'I3']],
    'Step five, solve. Put the values into equation 3: the diode drop V D of 1 volt, resistor R 3 of 3 ohms and resistor R 2 of 2 ohms.':
      [['the diode drop V D', 'VD'], ['resistor R 3', 'R3'], ['resistor R 2', 'R2']],
    'Put the source current I s of 10 amps into equation 1.':
      [['the source current I s', 'Is']],
    'Subtract the current I 3 from both sides: the current I 2 is 10 minus I 3.':
      [['the current I 3', 'I3'], ['the current I 2', 'I2']],
    'Collect the current I 3 terms: 3 I 3 plus 2 I 3 is 5 I 3.':
      [['the current I 3', 'I3']],
    '19 over 5: the current I 3 is 3.8 amps. Positive, so the diode really conducts.':
      [['the current I 3', 'I3']],
    'Back to equation 1: the current I 2 is 10 minus the current I 3.':
      [['the current I 2', 'I2'], ['the current I 3', 'I3']],
    '10 minus 3.8: the current I 2 is 6.2 amps.':
      [['the current I 2', 'I2']],
    'Ohm\'s law on each resistor: the voltage V 1 is 1 times 10, 10 volts; the voltage V 2 is 2 times 6.2, 12.4 volts; the voltage V 3 is 3 times 3.8, 11.4 volts.':
      [['the voltage V 1', 'V1'], ['the voltage V 2', 'V2'], ['the voltage V 3', 'V3']],
    'The source voltage V s from equation 2: add the source voltage V s to both sides.':
      [['The source voltage V s', 'Vs']],
    'Put in the voltages V 1 and V 2.':
      [['V 1', 'V1'], ['V 2', 'V2']],
    '10 plus 12.4: the source voltage V s is 22.4 volts.':
      [['the source voltage V s', 'Vs']],
    'Check loop 2: the diode drop V D plus the voltage V 3 minus the voltage V 2, 1 plus 11.4 minus 12.4, is zero.':
      [['the diode drop V D', 'VD'], ['the voltage V 3', 'V3'], ['the voltage V 2', 'V2']],
    'Well done: the current I 3 is 4 amps, the current I 2 is 2 amps, and the source voltage V s is 18 volts.':
      [['the current I 3', 'I3'], ['the current I 2', 'I2'], ['the source voltage V s', 'Vs']],
    'To sum up: K C L at node A, K V L around both loops with the diode as a fixed drop V D, Ohm\'s law for each resistor, then one equation in the current I 3.':
      [['To sum up', '@write'], ['a fixed drop V D', 'VD'], ['the current I 3', 'I3']],
  },
  'pe-l2-kirchhoff/exercise-power': {
    'Part b: the power dissipated in each passive component, the three resistors and the diode. The voltages and currents come from part a.':
      [['Part b', '@draw']],
    'Each passive component absorbs the power P equal to its voltage V times its current I, when the current enters at its plus end, as it does here for all four.':
      [['Each passive component', '@write'], ['the power P', 'P'], ['its voltage V', 'V'], ['its current I', 'I']],
    'Start from the power P is equal to the voltage V times the current I.':
      [['Start from', '@write:2'], ['the power P', 'P'], ['the voltage V', 'V'], ['the current I', 'I']],
    'Resistor R 1: the voltage V 1 of 10 volts times the current of 10 amps. The power P 1 is 100 watts.':
      [['the voltage V 1', 'V1'], ['The power P 1', 'P1']],
    'Resistor R 2: 12.4 volts times 6.2 amps. The power P 2 is 76.88 watts.':
      [['The power P 2', 'P2']],
    'Resistor R 3: 11.4 volts times 3.8 amps. The power P 3 is 43.32 watts.':
      [['The power P 3', 'P3']],
    'The diode carries the current I 3 at its drop V D: 1 volt times 3.8 amps, so the diode loss P D is 3.8 watts.':
      [['the current I 3', 'I3'], ['its drop V D', 'VD'], ['the diode loss P D', 'PD']],
    'The source: its current leaves at its plus terminal, so it delivers power. The source voltage V s times the source current I s, 22.4 times 10, is 224 watts.':
      [['The source voltage V s', 'Vs'], ['the source current I s', 'Is']],
    'To sum up: each component absorbs the power P equal to its voltage V times its current I, the diode loss P D is its drop V D times its current, and the source power always equals the total absorbed.':
      [['To sum up', '@write'], ['the power P', 'P'], ['the diode loss P D', 'PD'], ['its drop V D', 'VD']],
  },
  'pe-l2-kirchhoff/bridge-equations': {
    'This circuit came up in Mini Exam 1: five resistors in a bridge, fed by a 12 volt battery. Part a asked for the K C L and K V L equations.':
      [['This circuit', '@draw'], ['a 12 volt battery', 'fig:12V']],
    'There are four nodes: L on the left, T at the top, B at the bottom and R on the right. The battery drives the source current I into node L, and it returns from node R. The middle resistor has no value in the sketch, so we call it R 5, with the current I 5.':
      [['There are four nodes', '@write'], ['L on the left', 'fig:L'], ['T at the top', 'fig:T'], ['B at the bottom', 'fig:B'], ['the source current I into', 'fig:I'], ['we call it R 5', 'fig:R5']],
    'Six unknown currents and six equations. Write this count down in the exam: it earns marks on its own.':
      [['Six unknown currents', '@write'], ['earns marks', '@done']],
    'Step two, K C L. At node L the source current I flows in, and the currents I 1 and I 2 flow out. Subtract both outgoing currents from both sides.':
      [['Step two', '@write:2'], ['the source current I', 'I'], ['the currents I 1', 'I1'], ['I 2 flow out', 'I2']],
    'Node T: the current I 1 flows in, the currents I 3 and I 5 flow out. Same move. Keep an eye on this equation: it answers part b.':
      [['the current I 1', 'I1'], ['the currents I 3', 'I3'], ['I 5 flow out', 'I5']],
    'Node B: the currents I 2 and I 5 flow in, the current I 4 flows out. Subtract the current I 4 from both sides. Node R adds nothing new: its equation is the sum of the other three.':
      [['the currents I 2', 'I2'], ['I 5 flow in', 'I5'], ['the current I 4 flows', 'I4']],
    'Step three, K V L around the three windows, walking clockwise. Loop 1, the upper left window: L to T with the current I 1 is a drop of 10 times I 1, T to B with the current I 5 is a drop of R 5 times I 5, and B to L against the current I 2 gives plus 20 times I 2.':
      [['Step three', '@write:2'], ['the current I 1', 'I1'], ['R 5 times I 5', 'R5'], ['the current I 2', 'I2']],
    'Loop 2, the right window: T to R with the current I 3 is a drop of 30 times I 3; R to B against the current I 4 gives plus 40 times I 4; B to T against the current I 5 gives plus R 5 times I 5.':
      [['the current I 3', 'I3'], ['the current I 4', 'I4'], ['the current I 5', 'I5']],
    'Loop 3, the bottom window through the battery: from minus to plus gives plus 12, then two drops along their currents, 20 times I 2 and 40 times I 4. That completes part a: three K C L and three K V L equations.':
      [['20 times I 2', 'I2'], ['40 times I 4', 'I4']],
    'Your turn: K C L at node B with two measured currents. Here is the bridge again: read the arrows at node B first.':
      [['Here is the bridge again', '@draw']],
    'Nice: in is the current I 2 plus the current I 5, out is the current I 4, so the current I 4 is 0.9 plus 0.4, which is 1.3 amps.':
      [['the current I 2', 'I2'], ['the current I 5', 'I5'], ['the current I 4', 'I4']],
    'To sum up: count the equations first, write K C L as in minus out equals zero, and walk each window for K V L with the sign rules.':
      [['To sum up', '@write']],
  },
  'pe-l2-kirchhoff/bridge-current-balance': {
    'Part b of the exam gave two currents, 0.5 amps and 0.2 amps, and asked for the current I 5 in the middle resistor, and what its sign means.':
      [['Part b', '@draw'], ['the current I 5', 'fig:I5']],
    'Look for a node where only known currents and the current I 5 meet. Node T has the current I 1 coming in, and the currents I 3 and I 5 going out. So read the 0.5 amps as the current I 1, and the 0.2 amps as the current I 3.':
      [['So read', '@write'], ['Node T', 'fig:T'], ['the current I 1 coming in', 'fig:I1'], ['the currents I 3', 'fig:I3']],
    'Start from K C L at node T: the current I 1 is equal to the current I 3 plus the current I 5. Write it as a sum equal to zero.':
      [['Start from', '@write:2'], ['the current I 1 is equal', 'I1'], ['the current I 3 plus', 'I3'], ['the current I 5', 'I5']],
    'Add the current I 5 to both sides.':
      [['the current I 5', 'I5']],
    'Read it from right to left: the current I 5 is equal to the current I 1 minus the current I 3.':
      [['the current I 5', 'I5'], ['the current I 1', 'I1'], ['the current I 3', 'I3']],
    'Now the exam numbers. Put the given currents in.':
      [['Now the exam numbers', '@write:2']],
    '0.5 minus 0.2: the current I 5 is plus 0.3 amps. Positive, so it flows along the arrow, down from T to B: node T is at the higher potential, and the bridge is unbalanced.':
      [['the current I 5', 'I5']],
    'Your turn: new currents. Here is the bridge with its arrows.':
      [['Here is the bridge', '@draw']],
    'Well done. The current I 5 is minus 0.4 amps, so 0.4 amps flows upward, from B to T.':
      [['The current I 5', 'I5']],
    'Can you tell the direction without solving anything? Take resistor R 5 out, as here, and each side becomes a voltage divider: 10 and 30 ohms along the top, 20 and 40 ohms along the bottom.':
      [['Take resistor R 5 out', '@draw'], ['10 and 30 ohms', 'fig:10Ω'], ['20 and 40 ohms', 'fig:20Ω']],
    'Each divider sets the voltage of its middle node: the voltage V T from the top path, the voltage V B from the bottom path. Current flows from the higher potential to the lower one; if the two are equal, no current flows in the middle, and the bridge is balanced.':
      [['Each divider', '@write'], ['the voltage V T', 'VT'], ['the voltage V B', 'VB']],
    'Find that balance condition. The current I 5 equal to zero means the voltage V T equals the voltage V B. Write each as a divider.':
      [['Find that balance', '@write:2'], ['the voltage V T', 'VT'], ['the voltage V B', 'VB']],
    'Divide both sides by the source voltage V s. Balance does not depend on the source voltage at all.':
      [['the source voltage V s', 'Vs']],
    'Expand the left side: resistor R 3 multiplies both terms in the bracket.':
      [['resistor R 3', 'R3']],
    'Expand the right side the same way: resistor R 4 multiplies both terms.':
      [['resistor R 4', 'R4']],
    'Now the exam values. Without resistor R 5 the top path is a divider of 10 ohms and 30 ohms. Put the values in.':
      [['Now the exam values', '@write:2']],
    '30 over 40 is 0.75, and 12 times 0.75 is 9: the voltage V T is 9 volts.':
      [['the voltage V T', 'VT']],
    '40 over 60 is 0.667, and 12 times that is 8: the voltage V B is 8 volts.':
      [['the voltage V B', 'VB']],
    'The voltage V T is higher than the voltage V B, so the current I 5 flows from T to B, downward. That agrees with our positive answer.':
      [['The voltage V T', 'VT'], ['the voltage V B', 'VB'], ['the current I 5', 'I5']],
    'Both nodes sit at 18 volts, and 6 over 18 equals 4 over 12. The bridge is balanced, so the current I 5 is zero, whatever the middle resistor is.':
      [['the current I 5', 'I5']],
    'To sum up: find the current I 5 from K C L at the node that links it to known currents, read its sign as a direction, and test balance with the ratio R 1 over R 3 against R 2 over R 4.':
      [['To sum up', '@write'], ['the current I 5', 'I5']],
  },
};
