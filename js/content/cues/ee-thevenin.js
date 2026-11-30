// Pre-scripted lecture highlights for ee-thevenin (format: js/content/cues.js).
export default {
  'ee-thevenin/network-reduction': {
    'A real network has many branches, but often you only care about one pair of terminals, a and b. Network reduction shrinks the circuit step by step. This lesson gives you the three tools.':
      [['terminals, a and b', ['fig:a', 'fig:b']], ['A real network', '@draw']],
    'The good news: in the frequency domain, all the D C rules still hold. You just use complex impedances instead of resistances.':
      [['complex impedances', 'Z'], ['instead of resistances', 'R#1'], ['You just use', '@write:2'], ['instead of', '@done:2']],
    'Tool one: series and parallel. In series the impedances add. In parallel the admittances add, and for two impedances that gives product over sum.':
      [['In series', 'Zs'], ['In parallel', 'Zp'], ['and parallel', '@done:1'], ['that gives', '@done:2']],
    'Let us derive product over sum. Start with 1 over Z equals 1 over Z 1 plus 1 over Z 2, and bring both fractions to the common denominator Z 1 Z 2.':
      [['Z equals', 'Zeq'], ['1 over Z 1', 'Z1'], ['1 over Z 2', 'Z2'], ['Start with', '@done:1'], ['plus 1 over', '@done:2']],
    'With numbers: 40 plus j 30 ohms in parallel with minus j 50 ohms. Each impedance goes in twice: once on top, once below.':
      [['40 plus j 30', ['40', 'j 30']], ['minus j 50', 'j 50'], ['ohms', '@done:1'], ['Each impedance', '@done:2'], ['once below', '@done:3']],
    'For adding, rectangular form is easiest: 40 plus j 30 minus j 50 is 40 minus j 20.':
      [['40 minus j 20', 'j 20']],
    'Convert the bottom to polar form: 44.72 at minus 26.57 degrees.':
      [['Convert the bottom', ['40', 'j 20']]],
    'Back to rectangular form: 50 minus j 25 ohms.':
      [['50 minus j 25', ['50', 'j 25']]],
    'Check by multiplying back. 50 minus j 25 times 40 minus j 20 gives 1500 minus j 2000, which is exactly Z 1 times Z 2.':
      [['1500 minus j 2000', ['1500', 'j 2000']]],
    'Tool two: the source transformation. A voltage source behind an impedance Z behaves exactly like a current source V over Z, with the same Z in parallel.':
      [['A voltage source', 'fig:Vs#1'], ['an impedance Z', 'fig:Z#1'], ['a current source', 'fig:Is'], ['the same Z', 'fig:Z#2'], ['Tool two', '@draw']],
    'Example: 100 volts behind 30 plus j 40 ohms. The current source is V s over Z.':
      [['30 plus j 40', ['30', 'j 40']], ['source is', 'Is'], ['V s over Z', ['Vs', 'Z']], ['40', '@done:1'], ['current', '@done:2'], ['over Z', '@done:3']],
    'So the current source is 2 amps at minus 53.13 degrees, with the same 30 plus j 40 in parallel.':
      [['the current source', 'Is'], ['the same 30 plus j 40', 'fig:Z#2']],
    'Check: with the terminals open, all of that current flows through Z, and 2 times 50 at zero degrees gives back the 100 volts.':
      [['all of that current', 'Is'], ['through Z', 'Z'], ['the 100 volts', 'Vs']],
    'Tool three: delta to wye. Three impedances in a triangle can be replaced by three in a star.':
      [['in a triangle', 'fig:Δ'], ['three in a star', 'fig:Y'], ['Tool three', '@draw']],
    'Each wye arm is the product of the two delta impedances that touch its node, over the sum of all three. Node 1 touches Z b and Z c.':
      [['is the product', 'Z1'], ['the two delta impedances', ['Zb#1', 'Zc#1']], ['Node 1', 'fig:1#1'], ['Z b and Z c', ['fig:Zb', 'fig:Zc']], ['is the', '@done:1'], ['over the sum', '@done:2']],
    'If all three are equal, the wye impedance is one third of the delta impedance.':
      [['the wye impedance', 'ZY'], ['one third', '3'], ['the delta impedance', 'ZΔ'], ['are equal', '@write'], ['one third', '@done:1']],
    'An example with 20 ohms, j 20 ohms and 20 ohms. First the sum: 40 plus j 20.':
      [['the sum', 'Σ'], ['40 plus j 20', ['40', 'j 20#2']], ['j 20 ohms', '@done:1'], ['First the', '@done:2'], ['40 plus', '@done:3']],
    'Node 1 touches Z b and Z c, so Z 1 is Z b times Z c over the sum.':
      [['Z 1 is', 'Z1'], ['Z b times Z c', ['Zb', 'Zc']], ['over the sum', 'Σ']],
    'j 20 times 20 is j 400.':
      [['is j 400', 'j 400']],
    'Multiply out. The bottom becomes 40 squared plus 20 squared, 2000. On top, minus j squared is plus 1.':
      [['2000', '2000']],
    'Divide by 2000: Z 1 is 4 plus j 8 ohms. The same recipe gives Z 2 and Z 3.':
      [['4 plus j 8', ['4', 'j 8']]],
    'Check by going back from wye to delta. We recover Z a equals 20 ohms.':
      [['Z a equals 20', ['Za', '20']]],
    'To sum up: series adds, parallel is product over sum, a source behind Z becomes V over Z in parallel with Z, and a wye arm is product over sum of the delta.':
      [['becomes V over Z', 'Is'], ['a wye arm', 'Z1#3'], ['parallel is', '@write:2'], ['sum of the', '@done:2']],
  },
  'ee-thevenin/thevenin-ac': {
    'Exercise 1.2 asks for the Thévenin equivalent of an AC circuit. That is the tool for any question of the form: what happens if I connect a load here?':
      [['Thévenin equivalent', ['VTh', 'ZTh']], ['connect a load', 'ZL'], ['for the', '@done:1'], ['equivalent', '@done:2']],
    'Thévenin says: seen from two terminals, any linear network is just one voltage source behind one impedance. Norton says the same with a current source in parallel.':
      [['one voltage source', 'fig:VTh'], ['one impedance', 'fig:ZTh#1'], ['a current source', 'fig:IN'], ['in parallel', 'fig:ZN'], ['Thévenin says', '@draw']],
    'The Thévenin voltage is the open-circuit voltage. The impedance can be found in two ways: open-circuit voltage over short-circuit current, or by zeroing the sources and looking into the terminals.':
      [['is the', 'VTh'], ['the open-circuit voltage', 'Voc#1'], ['The impedance', 'ZTh'], ['open-circuit voltage over short-circuit current', ['Voc#2', 'Isc']], ['voltage is', '@done:1'], ['The impedance', '@done:2'], ['or by zeroing', '@write:3'], ['the terminals', '@done:3']],
    'Here is our circuit, the same shape as Exercise 1.2: a source, an inductor and resistor in series, a capacitor across, then another inductor and resistor to terminal a.':
      [['a source', 'fig:source#1'], ['an inductor', 'fig:j20Ω'], ['resistor in series', 'fig:20Ω'], ['a capacitor across', 'fig:−j20Ω'], ['another inductor', 'fig:j10Ω'], ['resistor to', 'fig:5Ω'], ['terminal a', 'fig:a'], ['Here is our circuit', '@draw']],
    'The recipe uses the source transformations from the last lesson, four steps: transform, combine in parallel, transform back, and add the series impedance.':
      [['four steps', '@write:2'], ['series impedance', '@done:2']],
    'Step one turns the source and Z 1 into a current source with Z 1 in parallel. Then Z 1 and the capacitor sit side by side and merge into Z 3. Step three turns that back into a voltage source behind Z 3.':
      [['the source', 'fig:100∠0°V'], ['Z 1', 'fig:Z1'], ['a current source', 'fig:Ig'], ['the capacitor', 'fig:−jXC'], ['merge into Z 3', 'fig:Z3'], ['a voltage source', 'fig:Vg2'], ['Step one', '@draw']],
    'Step four: with a and b open, no current flows through Z 2, so the Thévenin voltage is V g 2. And the Thévenin impedance is Z 3 plus Z 2.':
      [['through Z 2', 'fig:Z2#3'], ['the Thévenin voltage', 'VTh'], ['V g 2', 'Vg2'], ['the Thévenin impedance', 'ZTh'], ['Z 3 plus Z 2', ['Z3', 'Z2']], ['flows through', '@write'], ['Z 3 plus', '@done:1']],
    'In symbols first. After step three the Thévenin voltage is I g times Z 3, with I g equal to V g over Z 1.':
      [['voltage is', 'VTh'], ['I g times Z 3', ['Ig#1', 'Z3']], ['V g over Z 1', ['Vg', 'Z1']], ['the Thévenin', '@done:1'], ['with I g', '@done:2']],
    'Z 3 is Z 1 in parallel with the capacitor: product over sum.':
      [['Z 3 is', 'Z3#2'], ['the capacitor', 'ZC']],
    'Z 1 appears on top and underneath, so it cancels. What is left is the voltage divider. The transformations and the divider are the same calculation.':
      [['Z 1 appears', ['Z1#1', 'Z1#2']]],
    'And the Thévenin impedance is Z 3 plus Z 2. That is also what you see if you short the source and look in from a and b.':
      [['the Thévenin impedance', 'ZTh'], ['Z 3 plus Z 2', ['Z3#1', 'Z2']]],
    'Now the numbers. Omega is 1000. The inductive reactances are 20 and 10 ohms.':
      [['inductive reactances', ['XL1', 'XL2']], ['20 and 10', ['20', '10']], ['Omega is', '@done:1'], ['and 10', '@done:2']],
    'The capacitive reactance is 1 over 1000 times 50 micro, which is 20 ohms.':
      [['capacitive reactance', 'XC'], ['which is 20', '20']],
    'The source phasor: 141.4 over root 2 is 100 volts at 0 degrees.':
      [['141.4 over root 2', ['141.4', '2']], ['100 volts', '100∠']],
    'Step one: I g equals V g over Z 1.':
      [['I g equals', 'Ig'], ['V g over Z 1', ['Vg', 'Z1']]],
    'So I g is 3.536 amps at minus 45 degrees.':
      [['I g', 'Ig']],
    'Step two: Z 3 is Z 1 in parallel with the capacitor.':
      [['Z 3 is', 'Z3'], ['Z 1 in parallel', 'Z1'], ['the capacitor', 'ZC']],
    'Divide by 20: Z 3 is 20 minus j 20 ohms, or 28.28 at minus 45 degrees.':
      [['Z 3 is', 'Z3']],
    'Step three: the Thévenin voltage is I g times Z 3.':
      [['the Thévenin voltage', 'VTh'], ['I g times Z 3', ['Ig#1', 'Z3#1']]],
    'Multiply the lengths and add the angles: 100 volts at minus 90 degrees.':
      [['100 volts', '100∠']],
    'Step four: Z Th is Z 3 plus Z 2.':
      [['Z Th is', 'ZTh'], ['Z 3 plus Z 2', ['Z3#1', 'Z2#1']]],
    'Add the parts: 25 minus j 10 ohms.':
      [['25 minus j 10', ['25', 'j 10']]],
    'Check with the divider formula: 100 times minus j 20, over 20, is minus j 100 volts. Same answer.':
      [['the divider formula', ['Vg', 'ZC', 'Z1']], ['minus j 100', 'j 100']],
    'Well done. Notice the open-circuit voltage came out larger than the source.':
      [['the open-circuit voltage', 'VTh'], ['the source', '230'], ['Well done', '@write'], ['larger than', '@done:1']],
    'Right: L 1 and the capacitor nearly cancel each other, so a large current flows and the capacitor voltage rises above the source.':
      [['L 1', 'L1'], ['the capacitor', 'C'], ['the capacitor voltage', 'VTh']],
    'To sum up: transform, combine in parallel, transform back, then add the series impedance. The Thévenin voltage is the open-circuit voltage.':
      [['the series impedance', 'Z2'], ['The Thévenin voltage', 'VTh'], ['combine in', '@done:1'], ['add the', '@done:2']],
  },
  'ee-thevenin/norton-load': {
    'Once you have a Thévenin equivalent, the hard work is done: any load current is one line of algebra. This lesson works through Example 2 from the lecture and then uses the equivalent.':
      [['any load current', 'IL'], ['the hard work', '@write:2'], ['from the lecture', '@done:2']],
    'The circuit: a source, an inductor L 1 in series, and two branches across a and b: a resistor with an inductor, and a capacitor.':
      [['a source', 'fig:source#1'], ['an inductor L 1', 'fig:L1:j100Ω'], ['a resistor', 'fig:100Ω'], ['with an inductor', 'fig:j100Ω'], ['a capacitor', 'fig:−j100Ω'], ['The circuit', '@draw']],
    'First the reactances. At omega equals 1000, all three are 100 ohms.':
      [['100 ohms', ['XL1', 'XL2', 'XC']], ['At omega', '@done:1'], ['all three', '@done:2'], ['100 ohms', '@done:3']],
    'The source phasor is 247.49 over root 2, which is 175 volts, at 45 degrees.':
      [['247.49 over root 2', ['247.49', '2']]],
    'The two shunt branches are in parallel. Product over sum.':
      [['The two shunt branches', ['Za', 'Zb']], ['Product over sum', 'Zs']],
    'j squared is minus 1, so the shunt part is 100 minus j 100 ohms.':
      [['the shunt part', 'Zs']],
    'With a and b open, L 1 and the shunt part form a voltage divider. The Thévenin voltage is the voltage across the shunt part.':
      [['L 1', 'XL1'], ['the shunt part', 'Zs'], ['The Thévenin voltage', 'VTh'], ['across the shunt part', 'Zs#1']],
    'Multiply: 247.5 volts at 0 degrees.':
      [['247.5 volts', '247.5∠']],
    'Now Z Th by method two. Short the source. From a and b you see L 1 in parallel with the shunt part: 100 plus j 100 ohms.':
      [['L 1 in parallel', 'XL1'], ['the shunt part', 'Zs']],
    'Method one: short a and b. The short also bypasses the shunt branches, so the source drives only L 1: 1.75 amps at minus 45 degrees. That is the Norton current.':
      [['only L 1', 'XL1'], ['1.75 amps', '1.75∠'], ['the Norton current', 'Isc']],
    'Open-circuit voltage over short-circuit current gives 141.4 at 45 degrees, which is 100 plus j 100 ohms. Both methods agree.':
      [['Open-circuit voltage', 'VTh'], ['short-circuit current', 'Isc'], ['100 plus j 100', 'j 100']],
    'So the Norton equivalent is 1.75 amps in parallel with 100 plus j 100 ohms.':
      [['1.75 amps', 'IN'], ['in parallel with', 'ZN'], ['equivalent is', '@write:2'], ['plus j 100', '@done:2']],
    'Connect a load, and it draws V Th over Z Th plus Z L.':
      [['it draws', 'IL'], ['V Th over Z Th', ['VTh', 'ZTh']], ['Connect a load', '@write'], ['Z Th plus', '@done:1'], ['plus Z L', 'ZL']],
    'Here are the two equivalents with the same load. Let us prove they give the same load current.':
      [['the same load', 'fig:ZL'], ['Here are the two', '@draw']],
    'In the Norton circuit the load current comes from a current divider: the load gets the share Z N over Z N plus Z L.':
      [['the load gets', 'IL'], ['Z N over Z N plus Z L', ['ZN', 'ZL']], ['current divider', '@done:1'], ['over Z N', '@done:2']],
    'Replace Z N by Z Th.':
      [['Replace Z N', 'ZN'], ['by Z Th', 'ZTh']],
    'Replace I N by V Th over Z Th.':
      [['Replace I N', 'IN'], ['by V Th over Z Th', 'VTh']],
    'Z Th cancels. What is left is K V L in the Thévenin circuit. The two equivalents really are equivalent.':
      [['Z Th cancels', 'ZTh']],
    'With numbers: connect 100 minus j 100 ohms to Example 2.':
      [['to Example', '@done:1']],
    'The reactances cancel: the loop is a plain 200 ohms.':
      [['200 ohms', '200']],
    'So the load current is 1.237 amps at 0 degrees.':
      [['the load current', 'IL'], ['1.237 amps', '1.237∠']],
    'The load voltage is I L times Z L: 175 volts at minus 45 degrees.':
      [['The load voltage', 'VL'], ['I L times Z L', ['IL', 'ZL']], ['175 volts', '175∠']],
    'Check with Norton: 1.75 at minus 45 times 141.4 at 45 over 200 gives the same 1.237 amps.':
      [['Check with Norton', ['IN', 'ZN']], ['over 200', '200'], ['1.237 amps', '1.237∠']],
    'Here is the load current magnitude as the load resistance changes, with no load reactance yet.':
      [['the load current magnitude', 'IL'], ['the load resistance', 'R']],
    'Now give the load a reactance of minus 100 ohms, a capacitor. It cancels the inductive Thévenin reactance, and the current gets larger for every resistance.':
      [['a reactance', 'XL']],
    'An inductive load does the opposite: the reactances add, and the current drops.':
      [['An inductive load', 'XL']],
    'Right: the Norton impedance is the Thévenin impedance, V Th over I s c: 10 ohms at plus 90 degrees, so j 10 ohms.':
      [['V Th over I s c', ['VTh', 'Isc']], ['j 10 ohms', 'j 10']],
    'To sum up: Norton current is the short-circuit current, the Norton impedance equals Z Th, and the load current is V Th over Z Th plus Z L.':
      [['short-circuit current', 'IN'], ['the Norton impedance', 'ZN'], ['the load current', 'IL'], ['is the', '@done:1'], ['and the load', '@done:2']],
  },
};
