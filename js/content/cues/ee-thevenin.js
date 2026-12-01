// Pre-scripted lecture highlights for ee-thevenin (format: js/content/cues.js).
export default {
  'ee-thevenin/network-reduction': {
    'A real network has many branches, but often you only care about one pair of terminals, a and b. Network reduction shrinks the circuit step by step. This lesson gives you the three tools.':
      [['terminals, a and b', ['fig:a', 'fig:b']], ['A real network', '@draw']],
    'The good news: in the frequency domain, all the D C rules still hold. You just use complex impedances instead of resistances.':
      [['complex impedances', 'Z'], ['instead of resistances', 'R#1'], ['You just use', '@write:2'], ['instead of', '@done:2']],
    'Tool one: series and parallel. In series the impedances add. In parallel the admittances add, and for two impedances that gives product over sum.':
      [['In series', 'Zs'], ['In parallel', 'Zp'], ['and parallel', '@done:1'], ['that gives', '@done:2']],
    'Let us derive product over sum. Start with: 1 over the equivalent impedance is equal to 1 over impedance 1, plus 1 over impedance 2. Then bring both fractions to the common denominator, impedance 1 times impedance 2.':
      [['equivalent impedance', 'Zeq'], ['1 over impedance 1', 'Z1'], ['1 over impedance 2', 'Z2'], ['Start with', '@done:1'], ['plus 1 over', '@done:2']],
    'With numbers: 40 plus j 30 ohms in parallel with minus j 50 ohms. Each impedance goes in twice: once on top, once below.':
      [['40 plus j 30', ['40', 'j 30']], ['minus j 50', 'j 50'], ['ohms', '@done:1'], ['Each impedance', '@done:2'], ['once below', '@done:3']],
    'For adding, rectangular form is easiest: 40 plus j 30 minus j 50 is 40 minus j 20.':
      [['40 minus j 20', 'j 20']],
    'Convert the bottom to polar form: 44.72 at minus 26.57 degrees.':
      [['Convert the bottom', ['40', 'j 20']]],
    'Back to rectangular form: 50 minus j 25 ohms.':
      [['50 minus j 25', ['50', 'j 25']]],
    'Check by multiplying back. 50 minus j 25 times 40 minus j 20 gives 1500 minus j 2000, which is exactly impedance 1 times impedance 2.':
      [['1500 minus j 2000', ['1500', 'j 2000']]],
    'Tool two: the source transformation. A voltage source behind an impedance Z behaves exactly like a current source equal to the source voltage divided by that impedance, with the same impedance in parallel.':
      [['A voltage source', 'fig:Vs#1'], ['an impedance Z', 'fig:Z#1'], ['a current source', 'fig:Is'], ['the same impedance', 'fig:Z#2'], ['Tool two', '@draw']],
    'Example: 100 volts behind 30 plus j 40 ohms. The current source is the source voltage divided by the impedance.':
      [['30 plus j 40', ['30', 'j 40']], ['source is', 'Is'], ['the source voltage divided by the impedance', ['Vs', 'Z']], ['40', '@done:1'], ['current', '@done:2'], ['by the impedance', '@done:3']],
    'So the current source is 2 amps at minus 53.13 degrees, with the same 30 plus j 40 in parallel.':
      [['the current source', 'Is'], ['the same 30 plus j 40', 'fig:Z#2']],
    'Check: with the terminals open, all of that current flows through the impedance, and 2 times 50 at zero degrees gives back the 100 volts.':
      [['all of that current', 'Is'], ['through the impedance', 'Z'], ['the 100 volts', 'Vs']],
    'Tool three: delta to wye. Three impedances in a triangle can be replaced by three in a star.':
      [['in a triangle', 'fig:Δ'], ['three in a star', 'fig:Y'], ['Tool three', '@draw']],
    'Each wye arm is the product of the two delta impedances that touch its node, over the sum of all three. Node 1 touches impedances b and c.':
      [['is the product', 'Z1'], ['the two delta impedances', ['Zb#1', 'Zc#1']], ['Node 1', 'fig:1#1'], ['impedances b and c', ['fig:Zb', 'fig:Zc']], ['is the', '@done:1'], ['over the sum', '@done:2']],
    'If all three are equal, the wye impedance is one third of the delta impedance.':
      [['the wye impedance', 'ZY'], ['one third', '3'], ['the delta impedance', 'ZΔ'], ['are equal', '@write'], ['one third', '@done:1']],
    'An example with 20 ohms, j 20 ohms and 20 ohms. First the sum: 40 plus j 20.':
      [['the sum', 'Σ'], ['40 plus j 20', ['40', 'j 20#2']], ['j 20 ohms', '@done:1'], ['First the', '@done:2'], ['40 plus', '@done:3']],
    'Node 1 touches impedances b and c, so wye arm 1 is impedance b times impedance c, divided by the sum.':
      [['wye arm 1 is', 'Z1'], ['impedance b times impedance c', ['Zb', 'Zc']], ['by the sum', 'Σ']],
    'j 20 times 20 is j 400.':
      [['is j 400', 'j 400']],
    'Multiply out. The bottom becomes 40 squared plus 20 squared, 2000. On top, minus j squared is plus 1.':
      [['2000', '2000']],
    'Divide by 2000: wye arm 1 is 4 plus j 8 ohms. The same recipe gives arms 2 and 3.':
      [['4 plus j 8', ['4', 'j 8']]],
    'Check by going back from wye to delta. Impedance a comes back as 20 ohms.':
      [['Impedance a comes back as 20', ['Za', '20']]],
    'To sum up: series adds, parallel is product over sum, a source behind an impedance becomes the source voltage divided by that impedance, in parallel with it, and a wye arm is product over sum of the delta.':
      [['becomes the source voltage divided by that impedance', 'Is'], ['a wye arm', 'Z1#3'], ['parallel is', '@write:2'], ['sum of the', '@done:2']],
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
    'Step one turns the source and impedance 1 into a current source with impedance 1 in parallel. Then impedance 1 and the capacitor sit side by side and merge into impedance 3. Step three turns that back into a voltage source behind impedance 3.':
      [['the source', 'fig:100∠0°V'], ['impedance 1', 'fig:Z1'], ['a current source', 'fig:Ig'], ['the capacitor', 'fig:−jXC'], ['merge into impedance 3', 'fig:Z3'], ['a voltage source', 'fig:Vg2'], ['Step one', '@draw']],
    'Step four: with a and b open, no current flows through impedance 2, so the Thévenin voltage is the new source voltage. And the Thévenin impedance is impedance 3 plus impedance 2.':
      [['through impedance 2', 'fig:Z2#3'], ['the Thévenin voltage', 'VTh'], ['the new source voltage', 'Vg2'], ['the Thévenin impedance', 'ZTh'], ['impedance 3 plus impedance 2', ['Z3', 'Z2']], ['flows through', '@write'], ['impedance 3 plus', '@done:1']],
    'In symbols first. After step three, the Thévenin voltage is equal to the source current times impedance 3. The source current is the source voltage divided by impedance 1.':
      [['voltage is', 'VTh'], ['the source current times impedance 3', ['Ig#1', 'Z3']], ['the source voltage divided by impedance 1', ['Vg', 'Z1']], ['the Thévenin', '@done:1'], ['The source current is', '@done:2']],
    'Impedance 3 is impedance 1 in parallel with the capacitor: product over sum.':
      [['Impedance 3 is', 'Z3#2'], ['the capacitor', 'ZC']],
    'Impedance 1 appears on top and underneath, so it cancels. What is left is the voltage divider. The transformations and the divider are the same calculation.':
      [['Impedance 1 appears', ['Z1#1', 'Z1#2']]],
    'And the Thévenin impedance is impedance 3 plus impedance 2. That is also what you see if you short the source and look in from a and b.':
      [['the Thévenin impedance', 'ZTh'], ['impedance 3 plus impedance 2', ['Z3#1', 'Z2']]],
    'Now the numbers. The angular frequency omega is 1000 radians per second. The inductive reactances are 20 and 10 ohms.':
      [['inductive reactances', ['XL1', 'XL2']], ['20 and 10', ['20', '10']], ['omega is', '@done:1'], ['and 10', '@done:2']],
    'The capacitive reactance is 1 divided by 1000 times 50 microfarads, which is 20 ohms.':
      [['capacitive reactance', 'XC'], ['which is 20', '20']],
    'The source phasor: 141.4 over root 2 is 100 volts at 0 degrees.':
      [['141.4 over root 2', ['141.4', '2']], ['100 volts', '100∠']],
    'Step one: the source current is equal to the source voltage divided by impedance 1.':
      [['the source current is equal', 'Ig'], ['the source voltage divided by impedance 1', ['Vg', 'Z1']]],
    'So the source current is 3.536 amps at minus 45 degrees.':
      [['the source current', 'Ig']],
    'Step two: impedance 3 is impedance 1 in parallel with the capacitor.':
      [['impedance 3 is', 'Z3'], ['impedance 1 in parallel', 'Z1'], ['the capacitor', 'ZC']],
    'Divide by 20: impedance 3 is 20 minus j 20 ohms, or 28.28 at minus 45 degrees.':
      [['impedance 3 is', 'Z3']],
    'Step three: the Thévenin voltage is the source current times impedance 3.':
      [['the Thévenin voltage', 'VTh'], ['the source current times impedance 3', ['Ig#1', 'Z3#1']]],
    'Multiply the lengths and add the angles: 100 volts at minus 90 degrees.':
      [['100 volts', '100∠']],
    'Step four: the Thévenin impedance is impedance 3 plus impedance 2.':
      [['the Thévenin impedance is', 'ZTh'], ['impedance 3 plus impedance 2', ['Z3#1', 'Z2#1']]],
    'Add the parts: 25 minus j 10 ohms.':
      [['25 minus j 10', ['25', 'j 10']]],
    'Check with the divider formula: 100 times minus j 20, over 20, is minus j 100 volts. Same answer.':
      [['the divider formula', ['Vg', 'ZC', 'Z1']], ['minus j 100', 'j 100']],
    'Well done. Notice the open-circuit voltage came out larger than the source.':
      [['the open-circuit voltage', 'VTh'], ['the source', '230'], ['Well done', '@write'], ['larger than', '@done:1']],
    'Right: inductor 1 and the capacitor nearly cancel each other, so a large current flows and the capacitor voltage rises above the source.':
      [['inductor 1', 'L1'], ['the capacitor', 'C'], ['the capacitor voltage', 'VTh']],
    'To sum up: transform, combine in parallel, transform back, then add the series impedance. The Thévenin voltage is the open-circuit voltage.':
      [['the series impedance', 'Z2'], ['The Thévenin voltage', 'VTh'], ['combine in', '@done:1'], ['add the', '@done:2']],
  },
  'ee-thevenin/norton-load': {
    'Once you have a Thévenin equivalent, the hard work is done: any load current is one line of algebra. This lesson works through Example 2 from the lecture and then uses the equivalent.':
      [['any load current', 'IL'], ['the hard work', '@write:2'], ['from the lecture', '@done:2']],
    'The circuit: a source, inductor 1 in series, and two branches across a and b: a resistor with an inductor, and a capacitor.':
      [['a source', 'fig:source#1'], ['inductor 1', 'fig:L1:j100Ω'], ['a resistor', 'fig:100Ω'], ['with an inductor', 'fig:j100Ω'], ['a capacitor', 'fig:−j100Ω'], ['The circuit', '@draw']],
    'First the reactances. At an angular frequency omega of 1000 radians per second, all three are 100 ohms.':
      [['100 ohms', ['XL1', 'XL2', 'XC']], ['At an angular frequency', '@done:1'], ['all three', '@done:2'], ['100 ohms', '@done:3']],
    'The source phasor is 247.49 over root 2, which is 175 volts, at 45 degrees.':
      [['247.49 over root 2', ['247.49', '2']]],
    'The two shunt branches are in parallel. Product over sum.':
      [['The two shunt branches', ['Za', 'Zb']], ['Product over sum', 'Zs']],
    'j squared is minus 1, so the shunt part is 100 minus j 100 ohms.':
      [['the shunt part', 'Zs']],
    'With a and b open, inductor 1 and the shunt part form a voltage divider. The Thévenin voltage is the voltage across the shunt part.':
      [['inductor 1', 'XL1'], ['the shunt part', 'Zs'], ['The Thévenin voltage', 'VTh'], ['across the shunt part', 'Zs#1']],
    'Multiply: 247.5 volts at 0 degrees.':
      [['247.5 volts', '247.5∠']],
    'Now the Thévenin impedance by method two. Short the source. From a and b you see inductor 1 in parallel with the shunt part: 100 plus j 100 ohms.':
      [['inductor 1 in parallel', 'XL1'], ['the shunt part', 'Zs']],
    'Method one: short a and b. The short also bypasses the shunt branches, so the source drives only inductor 1: 1.75 amps at minus 45 degrees. That is the Norton current.':
      [['only inductor 1', 'XL1'], ['1.75 amps', '1.75∠'], ['the Norton current', 'Isc']],
    'Open-circuit voltage over short-circuit current gives 141.4 at 45 degrees, which is 100 plus j 100 ohms. Both methods agree.':
      [['Open-circuit voltage', 'VTh'], ['short-circuit current', 'Isc'], ['100 plus j 100', 'j 100']],
    'So the Norton equivalent is 1.75 amps in parallel with 100 plus j 100 ohms.':
      [['1.75 amps', 'IN'], ['in parallel with', 'ZN'], ['equivalent is', '@write:2'], ['plus j 100', '@done:2']],
    'Connect a load, and it draws a current equal to the Thévenin voltage, divided by the Thévenin impedance plus the load impedance.':
      [['it draws', 'IL'], ['the Thévenin voltage divided by the Thévenin impedance', ['VTh', 'ZTh']], ['Connect a load', '@write'], ['Thévenin impedance plus', '@done:1'], ['plus the load impedance', 'ZL']],
    'Here are the two equivalents with the same load. Let us prove they give the same load current.':
      [['the same load', 'fig:ZL'], ['Here are the two', '@draw']],
    'In the Norton circuit the load current comes from a current divider. The load gets a share: the Norton impedance, divided by the Norton impedance plus the load impedance.':
      [['The load gets', 'IL'], ['the Norton impedance divided by the Norton impedance plus the load impedance', ['ZN', 'ZL']], ['current divider', '@done:1'], ['divided by the Norton', '@done:2']],
    'Replace the Norton impedance by the Thévenin impedance.':
      [['Replace the Norton impedance', 'ZN'], ['by the Thévenin impedance', 'ZTh']],
    'Replace the Norton current by the Thévenin voltage divided by the Thévenin impedance.':
      [['Replace the Norton current', 'IN'], ['by the Thévenin voltage divided by the Thévenin impedance', 'VTh']],
    'The Thévenin impedance cancels. What is left is K V L in the Thévenin circuit. The two equivalents really are equivalent.':
      [['The Thévenin impedance cancels', 'ZTh']],
    'With numbers: connect 100 minus j 100 ohms to Example 2.':
      [['to Example', '@done:1']],
    'The reactances cancel: the loop is a plain 200 ohms.':
      [['200 ohms', '200']],
    'So the load current is 1.237 amps at 0 degrees.':
      [['the load current', 'IL'], ['1.237 amps', '1.237∠']],
    'The load voltage is the load current times the load impedance: 175 volts at minus 45 degrees.':
      [['The load voltage', 'VL'], ['the load current times the load impedance', ['IL', 'ZL']], ['175 volts', '175∠']],
    'Check with Norton: 1.75 at minus 45 times 141.4 at 45 over 200 gives the same 1.237 amps.':
      [['Check with Norton', ['IN', 'ZN']], ['over 200', '200'], ['1.237 amps', '1.237∠']],
    'Here is the load current magnitude as the load resistance changes, with no load reactance yet.':
      [['the load current magnitude', 'IL'], ['the load resistance', 'R']],
    'Now give the load a reactance of minus 100 ohms, a capacitor. It cancels the inductive Thévenin reactance, and the current gets larger for every resistance.':
      [['a reactance', 'XL']],
    'An inductive load does the opposite: the reactances add, and the current drops.':
      [['An inductive load', 'XL']],
    'Right: the Norton impedance is the Thévenin impedance, the Thévenin voltage divided by the short-circuit current: 10 ohms at plus 90 degrees, so j 10 ohms.':
      [['the Thévenin voltage divided by the short-circuit current', ['VTh', 'Isc']], ['j 10 ohms', 'j 10']],
    'To sum up: the Norton current is the short-circuit current, and the Norton impedance is equal to the Thévenin impedance. The load current is the Thévenin voltage, divided by the Thévenin impedance plus the load impedance.':
      [['short-circuit current', 'IN'], ['the Norton impedance', 'ZN'], ['the load current', 'IL'], ['is the', '@done:1'], ['The load current is', '@done:2']],
  },
};
