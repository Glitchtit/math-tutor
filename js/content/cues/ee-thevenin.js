// Pre-scripted lecture highlights for ee-thevenin (format: js/content/cues.js).
export default {
  'ee-thevenin/network-reduction': {
    'A real network has many branches, but often you only care about one pair of terminals, a and b. Network reduction shrinks the circuit step by step. This lesson gives you the three tools.':
      [['terminals, a and b', ['fig:a', 'fig:b']], ['A real network', '@draw']],
    'The good news: in the frequency domain, all the D C rules still hold. You just use complex impedances Z instead of resistances R.':
      [['complex impedances', 'Z'], ['instead of resistances', 'R#1'], ['You just use', '@write:2'], ['instead of', '@done:2']],
    'Tool one: series and parallel. In series the impedances add, giving the series impedance Z s. In parallel the admittances add, and for two impedances Z 1 and Z 2 that gives product over sum, the parallel impedance Z p.':
      [['In series', 'Zs'], ['In parallel', 'Zp'], ['and parallel', '@done:1'], ['that gives', '@done:2']],
    'Let us derive product over sum. Start with: 1 over the equivalent impedance Z eq is equal to 1 over impedance Z 1, plus 1 over impedance Z 2. Then bring both fractions to the common denominator, impedance Z 1 times impedance Z 2.':
      [['equivalent impedance', 'Zeq'], ['1 over impedance Z 1', 'Z1'], ['1 over impedance Z 2', 'Z2'], ['Start with', '@done:1'], ['plus 1 over', '@done:2']],
    'With numbers: 40 plus j 30 ohms in parallel with minus j 50 ohms. Each impedance goes in twice: once on top, once below.':
      [['40 plus j 30', ['40', 'j 30']], ['minus j 50', 'j 50'], ['ohms', '@done:1'], ['Each impedance', '@done:2'], ['once below', '@done:3']],
    'For adding, rectangular form is easiest: 40 plus j 30 minus j 50 is 40 minus j 20.':
      [['40 minus j 20', 'j 20']],
    'Convert the bottom to polar form: 44.72 at minus 26.57 degrees.':
      [['Convert the bottom', ['40', 'j 20']]],
    'Back to rectangular form: 50 minus j 25 ohms.':
      [['50 minus j 25', ['50', 'j 25']]],
    'Check by multiplying back. 50 minus j 25 times 40 minus j 20 gives 1500 minus j 2000, which is exactly impedance Z 1 times impedance Z 2.':
      [['1500 minus j 2000', ['1500', 'j 2000']]],
    'Tool two: the source transformation. A voltage source V s behind an impedance Z behaves exactly like a current source I s, equal to that source voltage divided by that impedance, with the same impedance in parallel.':
      [['A voltage source', 'fig:Vs#1'], ['an impedance Z', 'fig:Z#1'], ['a current source', 'fig:Is'], ['the same impedance', 'fig:Z#2'], ['Tool two', '@draw']],
    'Example: a source voltage V s of 100 volts behind an impedance Z of 30 plus j 40 ohms. The current source I s is the source voltage V s divided by the impedance Z.':
      [['30 plus j 40', ['30', 'j 40']], ['source I s', 'Is'], ['the source voltage V s divided by the impedance Z', ['Vs', 'Z']], ['40', '@done:1'], ['current', '@done:2'], ['by the impedance', '@done:3']],
    'So the current source I s is 2 amps at minus 53.13 degrees, with the same 30 plus j 40 in parallel.':
      [['the current source', 'Is'], ['the same 30 plus j 40', 'fig:Z#2']],
    'Check: with the terminals open, all of that current I s flows through the impedance Z, and 2 times 50 at zero degrees gives back the 100 volts of the source voltage V s.':
      [['all of that current', 'Is'], ['through the impedance', 'Z'], ['the 100 volts', 'Vs']],
    'Tool three: delta to wye. Three impedances in a triangle can be replaced by three in a star.':
      [['in a triangle', 'fig:Δ'], ['three in a star', 'fig:Y'], ['Tool three', '@draw']],
    'Each wye arm, such as Z 1, is the product of the two delta impedances that touch its node, over the sum of all three. Node 1 touches impedances Z b and Z c.':
      [['is the product', 'Z1'], ['the two delta impedances', ['Zb#1', 'Zc#1']], ['Node 1', 'fig:1#1'], ['impedances Z b and Z c', ['fig:Zb', 'fig:Zc']], ['is the', '@done:1'], ['over the sum', '@done:2']],
    'If all three are equal, the wye impedance Z Y is one third of the delta impedance Z delta.':
      [['the wye impedance', 'ZY'], ['one third', '3'], ['the delta impedance', 'ZΔ'], ['are equal', '@write'], ['one third', '@done:1']],
    'An example with impedance Z a of 20 ohms, Z b of j 20 ohms and Z c of 20 ohms. First the sum Sigma: 40 plus j 20.':
      [['the sum', 'Σ'], ['40 plus j 20', ['40', 'j 20#2']], ['j 20 ohms', '@done:1'], ['First the', '@done:2'], ['40 plus', '@done:3']],
    'Node 1 touches impedances Z b and Z c, so wye arm Z 1 is impedance Z b times impedance Z c, divided by the sum Sigma.':
      [['wye arm Z 1 is', 'Z1'], ['impedance Z b times impedance Z c', ['Zb', 'Zc']], ['by the sum', 'Σ']],
    'j 20 times 20 is j 400.':
      [['is j 400', 'j 400']],
    'Multiply out. The bottom becomes 40 squared plus 20 squared, 2000. On top, minus j squared is plus 1.':
      [['2000', '2000']],
    'Divide by 2000: wye arm Z 1 is 4 plus j 8 ohms. The same recipe gives arms Z 2 and Z 3.':
      [['4 plus j 8', ['4', 'j 8']]],
    'Check by going back from wye to delta. Impedance Z a comes back as 20 ohms.':
      [['Impedance Z a comes back as 20', ['Za', '20']]],
    'To sum up: series adds, and parallel is product over sum. A source V s behind an impedance Z becomes a current source I s, equal to the source voltage divided by that impedance, in parallel with it. And a wye arm Z 1 is product over sum of the delta.':
      [['a current source I s equal to the source voltage divided by that impedance', 'Is'], ['a wye arm', 'Z1#3'], ['parallel is', '@write:2'], ['sum of the', '@done:2']],
  },
  'ee-thevenin/thevenin-ac': {
    'Exercise 1.2 asks for the Thévenin equivalent of an AC circuit. That is the tool for any question of the form: what happens if I connect a load Z L here?':
      [['Thévenin equivalent', ['VTh', 'ZTh']], ['connect a load', 'ZL'], ['for the', '@done:1'], ['equivalent', '@done:2']],
    'Thévenin says: seen from two terminals, any linear network is just one voltage source V Th behind one impedance Z Th. Norton says the same with a current source I N and an impedance Z N in parallel.':
      [['one voltage source', 'fig:VTh'], ['one impedance', 'fig:ZTh#1'], ['a current source', 'fig:IN'], ['in parallel', 'fig:ZN'], ['Thévenin says', '@draw']],
    'The Thévenin voltage V Th is the open-circuit voltage V o c. The Thévenin impedance Z Th can be found in two ways: the open-circuit voltage V o c divided by the short-circuit current I s c, or by zeroing the sources and looking into the terminals.':
      [['is the', 'VTh'], ['the open-circuit voltage', 'Voc#1'], ['The Thévenin impedance', 'ZTh'], ['open-circuit voltage V o c divided by the short-circuit current I s c', ['Voc#2', 'Isc']], ['V Th is', '@done:1'], ['The Thévenin impedance', '@done:2'], ['or by zeroing', '@write:3'], ['the terminals', '@done:3']],
    'Here is our circuit, the same shape as Exercise 1.2: a source V g, an inductor L 1 and resistor R 1 in series, a capacitor C across, then another inductor L 2 and resistor R 2 to terminal a.':
      [['a source', 'fig:source#1'], ['an inductor', 'fig:j20Ω'], ['resistor R 1 in series', 'fig:20Ω'], ['a capacitor C across', 'fig:−j20Ω'], ['another inductor', 'fig:j10Ω'], ['resistor R 2 to', 'fig:5Ω'], ['terminal a', 'fig:a'], ['Here is our circuit', '@draw']],
    'The recipe uses the source transformations from the last lesson, four steps: transform, combine in parallel, transform back, and add the series impedance Z 2.':
      [['four steps', '@write:2'], ['series impedance', '@done:2']],
    'Step one turns the source V g and impedance Z 1 into a current source I g, with impedance Z 1 in parallel. Then impedance Z 1 and the capacitor, minus j X C, sit side by side and merge into impedance Z 3. Step three turns that back into a voltage source V g 2 behind impedance Z 3.':
      [['the source', 'fig:100∠0°V'], ['impedance Z 1', 'fig:Z1'], ['a current source', 'fig:Ig'], ['the capacitor', 'fig:−jXC'], ['merge into impedance Z 3', 'fig:Z3'], ['a voltage source', 'fig:Vg2'], ['Step one', '@draw']],
    'Step four: with a and b open, no current flows through impedance Z 2, so the Thévenin voltage V Th is equal to the new source voltage V g 2. And the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2.':
      [['through impedance Z 2', 'fig:Z2#3'], ['the Thévenin voltage', 'VTh'], ['the new source voltage', 'Vg2'], ['the Thévenin impedance', 'ZTh'], ['impedance Z 3 plus impedance Z 2', ['Z3', 'Z2']], ['flows through', '@write'], ['impedance Z 3 plus', '@done:1']],
    'In symbols first. After step three, the Thévenin voltage V Th is equal to the source current I g times impedance Z 3. The source current I g is equal to the source voltage V g divided by impedance Z 1.':
      [['voltage V Th is', 'VTh'], ['the source current I g times impedance Z 3', ['Ig#1', 'Z3']], ['the source voltage V g divided by impedance Z 1', ['Vg', 'Z1']], ['the Thévenin', '@done:1'], ['The source current I g is', '@done:2']],
    'Impedance Z 3 is impedance Z 1 in parallel with the capacitor impedance Z C: product over sum.':
      [['Impedance Z 3 is', 'Z3#2'], ['the capacitor', 'ZC']],
    'Impedance Z 1 appears on top and underneath, so it cancels. What is left is the voltage divider. The transformations and the divider are the same calculation.':
      [['Impedance Z 1 appears', ['Z1#1', 'Z1#2']]],
    'And the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2. That is also what you see if you short the source V g and look in from a and b.':
      [['the Thévenin impedance', 'ZTh'], ['impedance Z 3 plus impedance Z 2', ['Z3#1', 'Z2']]],
    'Now the numbers. The angular frequency omega is 1000 radians per second. The inductive reactances X L 1 and X L 2 are 20 and 10 ohms.':
      [['inductive reactances', ['XL1', 'XL2']], ['20 and 10', ['20', '10']], ['omega is', '@done:1'], ['and 10', '@done:2']],
    'The capacitive reactance X C is 1 divided by 1000 times 50 microfarads, which is 20 ohms.':
      [['capacitive reactance', 'XC'], ['which is 20', '20']],
    'The source phasor V g: 141.4 over root 2 is 100 volts at 0 degrees.':
      [['141.4 over root 2', ['141.4', '2']], ['100 volts', '100∠']],
    'Step one: the source current I g is equal to the source voltage V g divided by impedance Z 1.':
      [['the source current I g is equal', 'Ig'], ['the source voltage V g divided by impedance Z 1', ['Vg', 'Z1']]],
    'So the source current I g is 3.536 amps at minus 45 degrees.':
      [['the source current', 'Ig']],
    'Step two: impedance Z 3 is impedance Z 1 in parallel with the capacitor impedance Z C.':
      [['impedance Z 3 is', 'Z3'], ['impedance Z 1 in parallel', 'Z1'], ['the capacitor', 'ZC']],
    'Divide by 20: impedance Z 3 is 20 minus j 20 ohms, or 28.28 at minus 45 degrees.':
      [['impedance Z 3 is', 'Z3']],
    'Step three: the Thévenin voltage V Th is equal to the source current I g times impedance Z 3.':
      [['the Thévenin voltage', 'VTh'], ['the source current I g times impedance Z 3', ['Ig#1', 'Z3#1']]],
    'Multiply the lengths and add the angles: 100 volts at minus 90 degrees.':
      [['100 volts', '100∠']],
    'Step four: the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2.':
      [['the Thévenin impedance Z Th is', 'ZTh'], ['impedance Z 3 plus impedance Z 2', ['Z3#1', 'Z2#1']]],
    'Add the parts: 25 minus j 10 ohms.':
      [['25 minus j 10', ['25', 'j 10']]],
    'Check with the divider formula: 100 times minus j 20, over 20, is minus j 100 volts. Same answer.':
      [['the divider formula', ['Vg', 'ZC', 'Z1']], ['minus j 100', 'j 100']],
    'Well done. Notice the open-circuit voltage V Th came out larger than the source voltage V g.':
      [['the open-circuit voltage', 'VTh'], ['the source', '230'], ['Well done', '@write'], ['larger than', '@done:1']],
    'Right: inductor L 1 and the capacitor C nearly cancel each other, so a large current flows and the capacitor voltage V Th rises above the source voltage V g.':
      [['inductor L 1', 'L1'], ['the capacitor', 'C'], ['the capacitor voltage', 'VTh']],
    'To sum up: transform, combine in parallel, transform back, then add the series impedance Z 2. The Thévenin voltage V Th is the open-circuit voltage V o c.':
      [['the series impedance', 'Z2'], ['The Thévenin voltage', 'VTh'], ['combine in', '@done:1'], ['add the', '@done:2']],
  },
  'ee-thevenin/norton-load': {
    'Once you have a Thévenin equivalent, the hard work is done: any load current I L is one line of algebra. This lesson works through Example 2 from the lecture and then uses the equivalent.':
      [['any load current', 'IL'], ['the hard work', '@write:2'], ['from the lecture', '@done:2']],
    'The circuit: a source V g, inductor L 1 in series, and two branches across a and b: a resistor R with an inductor L 2, and a capacitor C.':
      [['a source', 'fig:source#1'], ['inductor L 1', 'fig:L1:j100Ω'], ['a resistor', 'fig:100Ω'], ['with an inductor', 'fig:j100Ω'], ['a capacitor', 'fig:−j100Ω'], ['The circuit', '@draw']],
    'First the reactances X L 1, X L 2 and X C. At an angular frequency omega of 1000 radians per second, all three are 100 ohms.':
      [['100 ohms', ['XL1', 'XL2', 'XC']], ['At an angular frequency', '@done:1'], ['all three', '@done:2'], ['100 ohms', '@done:3']],
    'The source phasor V g is 247.49 over root 2, which is 175 volts, at 45 degrees.':
      [['247.49 over root 2', ['247.49', '2']]],
    'The two shunt branches, Z a and Z b, are in parallel. Product over sum gives the shunt impedance Z s.':
      [['The two shunt branches', ['Za', 'Zb']], ['Product over sum', 'Zs']],
    'j squared is minus 1, so the shunt part Z s is 100 minus j 100 ohms.':
      [['the shunt part', 'Zs']],
    'With a and b open, inductor L 1 and the shunt part Z s form a voltage divider. The Thévenin voltage V Th is the voltage across the shunt part Z s.':
      [['inductor L 1', 'XL1'], ['the shunt part', 'Zs'], ['The Thévenin voltage', 'VTh'], ['across the shunt part', 'Zs#1']],
    'Multiply: 247.5 volts at 0 degrees.':
      [['247.5 volts', '247.5∠']],
    'Now the Thévenin impedance Z Th by method two. Short the source V g. From a and b you see inductor L 1 in parallel with the shunt part Z s: 100 plus j 100 ohms.':
      [['inductor L 1 in parallel', 'XL1'], ['the shunt part', 'Zs']],
    'Method one: short a and b. The short also bypasses the shunt branches, so the source V g drives only inductor L 1. The short-circuit current I s c is 1.75 amps at minus 45 degrees. That is the Norton current I N.':
      [['only inductor L 1', 'XL1'], ['1.75 amps', '1.75∠'], ['the Norton current', 'Isc']],
    'The open-circuit voltage V Th divided by the short-circuit current I s c gives the Thévenin impedance Z Th: 141.4 at 45 degrees, which is 100 plus j 100 ohms. Both methods agree.':
      [['Open-circuit voltage', 'VTh'], ['short-circuit current', 'Isc'], ['100 plus j 100', 'j 100']],
    'So the Norton equivalent is a Norton current I N of 1.75 amps, in parallel with a Norton impedance Z N of 100 plus j 100 ohms.':
      [['1.75 amps', 'IN'], ['in parallel with', 'ZN'], ['equivalent is', '@write:2'], ['plus j 100', '@done:2']],
    'Connect a load, and it draws a load current I L equal to the Thévenin voltage V Th, divided by the Thévenin impedance Z Th plus the load impedance Z L.':
      [['it draws', 'IL'], ['the Thévenin voltage V Th divided by the Thévenin impedance Z Th', ['VTh', 'ZTh']], ['Connect a load', '@write'], ['Thévenin impedance Z Th plus', '@done:1'], ['plus the load impedance', 'ZL']],
    'Here are the two equivalents with the same load Z L. Let us prove they give the same load current I L.':
      [['the same load', 'fig:ZL'], ['Here are the two', '@draw']],
    'In the Norton circuit the load current I L comes from a current divider. The load gets a share: the Norton impedance Z N, divided by Z N plus the load impedance Z L.':
      [['The load gets', 'IL'], ['the Norton impedance Z N divided by Z N plus the load impedance Z L', ['ZN', 'ZL']], ['current divider', '@done:1'], ['divided by Z N', '@done:2']],
    'Replace the Norton impedance Z N by the Thévenin impedance Z Th.':
      [['Replace the Norton impedance', 'ZN'], ['by the Thévenin impedance', 'ZTh']],
    'Replace the Norton current I N by the Thévenin voltage V Th divided by the Thévenin impedance Z Th.':
      [['Replace the Norton current', 'IN'], ['by the Thévenin voltage V Th divided by the Thévenin impedance Z Th', 'VTh']],
    'The Thévenin impedance Z Th cancels. What is left is K V L in the Thévenin circuit. The two equivalents really are equivalent.':
      [['The Thévenin impedance Z Th cancels', 'ZTh']],
    'With numbers: connect a load impedance Z L of 100 minus j 100 ohms to Example 2.':
      [['to Example', '@done:1']],
    'The reactances cancel: the loop is a plain 200 ohms.':
      [['200 ohms', '200']],
    'So the load current I L is 1.237 amps at 0 degrees.':
      [['the load current', 'IL'], ['1.237 amps', '1.237∠']],
    'The load voltage V L is equal to the load current I L times the load impedance Z L: 175 volts at minus 45 degrees.':
      [['The load voltage', 'VL'], ['the load current I L times the load impedance Z L', ['IL', 'ZL']], ['175 volts', '175∠']],
    'Check with Norton: 1.75 at minus 45 times 141.4 at 45 over 200 gives the same 1.237 amps.':
      [['Check with Norton', ['IN', 'ZN']], ['over 200', '200'], ['1.237 amps', '1.237∠']],
    'Here is the magnitude of the load current I L as the load resistance R L changes, with no load reactance X L yet.':
      [['the load current I L', 'IL'], ['the load resistance', 'R']],
    'Now give the load a reactance X L of minus 100 ohms, a capacitor. It cancels the inductive Thévenin reactance, and the load current I L gets larger for every load resistance R L.':
      [['a reactance', 'XL']],
    'An inductive load reactance X L does the opposite: the reactances add, and the load current I L drops.':
      [['An inductive load', 'XL']],
    'Right: the Norton impedance Z N is equal to the Thévenin impedance Z Th. That is the Thévenin voltage V Th divided by the short-circuit current I s c: 10 ohms at plus 90 degrees, so j 10 ohms.':
      [['the Thévenin voltage V Th divided by the short-circuit current I s c', ['VTh', 'Isc']], ['j 10 ohms', 'j 10']],
    'To sum up: the Norton current I N is the short-circuit current I s c, and the Norton impedance Z N is equal to the Thévenin impedance Z Th. The load current I L is equal to the Thévenin voltage V Th, divided by the Thévenin impedance Z Th plus the load impedance Z L.':
      [['short-circuit current', 'IN'], ['the Norton impedance', 'ZN'], ['the load current', 'IL'], ['is the', '@done:1'], ['The load current I L is', '@done:2']],
  },
};
