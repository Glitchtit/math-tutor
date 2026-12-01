// Pre-scripted lecture highlights for pe-l3 (format: js/content/cues.js).
export default {
  'pe-l3/switches-silicon': {
    'Every converter in this course is built around a switch. This lecture is about the switches themselves: power semiconductors.':
      [['This lecture is about', '@write'], ['power semiconductors', '@done']],
    'A switch can be mechanical, like a push button, electromechanical, like a relay, or fully electrical, like a MOSFET.':
      [['A switch can be', '@draw'], ['push button', 'fig:button'], ['like a relay', 'fig:relay'], ['like a MOSFET', 'fig:MOSFET']],
    'The MOSFET is the one power electronics needs: no moving parts, and a voltage on its gate G turns it on and off thousands of times a second.':
      [['The MOSFET', 'fig:MOSFET'], ['its gate G', 'fig:G'], ['no moving parts', '@write'], ['thousands of times a second', '@done']],
    'All of these need switches that turn on and off fast, with little loss. They are made of semiconductor: a material that conducts between a conductor like copper and an insulator like glass.':
      [['They are made of semiconductor', '@write'], ['an insulator like glass', '@done']],
    'The useful part: you can change its conductivity, by adding impurities, which is called doping, by applying a voltage, or by changing its temperature.':
      [['you can change its conductivity', '@write'], ['changing its temperature', '@done']],
    'Silicon is by far the most used. It is the second most abundant element on Earth, after oxygen. Each silicon atom has 4 valence electrons and shares them with 4 neighbours in covalent bonds: the two dots on every bond.':
      [['Silicon is by far', '@draw'], ['Each silicon atom', 'fig:Si']],
    'That gives a strong, diamond-like crystal with every electron locked in a bond and no spare carriers. Pure silicon conducts poorly.':
      [['That gives a strong', '@write'], ['no spare carriers', '@done']],
    'Doping adds a few atoms of another element. Add a group 3 atom, such as boron, gallium, indium or aluminium. It has only 3 valence electrons, so one bond misses an electron: the ring next to the boron atom B. That gap is a hole, and the silicon is P-type.':
      [['Doping adds', '@draw'], ['the boron atom B', 'fig:B']],
    'Add a group 5 atom instead, such as phosphorus, arsenic or antimony. It has 5 valence electrons, one more than the bonds need, so one is left free: the extra dot next to the phosphorus atom P. That silicon is N-type.':
      [['Add a group 5 atom', '@draw'], ['the phosphorus atom P', 'fig:P']],
    'Holes in P-type and free electrons in N-type are the mobile charge carriers: they are what carries the current.':
      [['Holes in P-type', '@write'], ['what carries the current', '@done']],
    'One more thing before the diode: which way does current flow? Conventional current, from Franklin, flows out of the plus terminal, through the resistor R, into the minus terminal: the amber arrow.':
      [['which way does current flow', '@draw'], ['the plus terminal', 'fig:+'], ['the resistor R', 'fig:R'], ['the minus terminal', 'fig:−'], ['the amber arrow', 'fig:conventional current']],
    'Real electrons, found by Thomson in 1897, flow the other way, from minus to plus: the lower arrow. Circuit diagrams always use conventional current.':
      [['the lower arrow', 'fig:electron flow'], ['Circuit diagrams', '@write'], ['always use conventional current', '@done']],
    'In a semiconductor both carriers exist: holes move with the conventional current, electrons against it.':
      [['In a semiconductor', '@write'], ['electrons against it', '@done']],
    'To sum up: a semiconductor switch is doped silicon. Group 3 gives holes and P-type, group 5 gives free electrons and N-type. Next, a P region meets an N region.':
      [['To sum up', '@write'], ['gives free electrons and N-type', '@done']],
  },
  'pe-l3/pn-junction': {
    'Put P-type silicon against N-type, and you get the simplest power semiconductor: the PN junction diode. Anode A on the P side, cathode K on the N side, and current flows only one way, along the arrow of its symbol.':
      [['Put P-type silicon', '@draw'], ['Anode A', 'fig:A'], ['cathode K', 'fig:K'], ['the arrow of its symbol', 'fig:symbol']],
    'Russell Ohl found it at Bell Labs in 1939, and it went on sale around 1947. To see why it conducts only one way, follow the carriers.':
      [['Russell Ohl', '@write'], ['around 1947', '@done']],
    'This is diffusion: carriers move from where they are crowded to where they are few. But a free electron that meets a hole drops into the empty bond. They recombine, and both are gone.':
      [['This is diffusion', '@write'], ['both are gone', '@done']],
    'Each recombination leaves fixed ions behind: minus signs on the P side, plus signs on the N side. The grey strip, emptied of carriers, is the depletion layer.':
      [['Each recombination', '@draw'], ['minus signs on the P side', 'fig:P'], ['plus signs on the N side', 'fig:N']],
    'The ions set up an electric field E, the green arrow, pointing from the plus ions to the minus ions. It pushes holes back to P and electrons back to N.':
      [['an electric field E', 'fig:E'], ['The ions set up', '@write'], ['electrons back to N', '@done']],
    'That equilibrium field forms a potential barrier: the barrier voltage V barrier, about 0.7 volts in silicon. How wide the layer is depends on how heavily each side is doped.':
      [['V barrier', 'Vbarrier'], ['That equilibrium field', '@write'], ['about 0.7 volts', '@done']],
    'The ions set up the electric field E, from the N side to the P side.':
      [['the electric field E', 'E']],
    'Here it is in the device: above the knee voltage the depletion layer is almost gone, and current flows from A to K.':
      [['Here it is in the device', '@draw'], ['from A to K', 'fig:current flows, A to K']],
    'That answers the first part of Exercise 2 c. With a reverse voltage V R of 10 volts, the voltage across the layer V dep is 0.7 plus 10, about 10.7 volts: the whole reverse voltage sits across the depletion layer.':
      [['the voltage across the layer V dep', 'Vdep'], ['With a reverse voltage', '@write'], ['about 10.7 volts', '@done']],
    'And the second part: what blocks the carriers? The strong counter field E pushes holes back to P and electrons back to N, and inside the layer there are no mobile carriers to carry a current.':
      [['what blocks the carriers', '@draw'], ['counter field E', 'fig:E']],
    'Push the reverse voltage to the breakdown voltage, about 20 to 30 volts for a common diode, and avalanche breakdown lets a large reverse current flow.':
      [['Push the reverse voltage', '@write'], ['a large reverse current', '@done']],
  },
  'pe-l3/schottky-pin': {
    'The Schottky diode: Walter Schottky worked out the theory in 1938, and the devices became commercial in the 1960s. The P-type side is replaced by a metal, such as aluminium, tungsten, molybdenum, platinum or chromium.':
      [['The Schottky diode', '@draw'], ['replaced by a metal', 'fig:metal']],
    'Where the metal meets the N-type silicon, a Schottky barrier forms. With no P-type, only electrons are majority carriers, and the barrier is much smaller than a PN barrier.':
      [['the N-type silicon', 'fig:N'], ['a Schottky barrier forms', '@write'], ['much smaller than a PN barrier', '@done']],
    'Forward bias, plus on the metal: once the voltage passes the small Schottky barrier, the depletion layer disappears and current flows from A to K. Reverse bias blocks, until avalanche breakdown, as in a PN diode.':
      [['from A to K', ['fig:A', 'fig:K']], ['Forward bias', '@write'], ['as in a PN diode', '@done']],
    'The PIN curve, which we meet in a moment, starts later and climbs more slowly.':
      [['The PIN curve', '@write'], ['climbs more slowly', '@done']],
    'Now the PIN diode. Jun-ichi Nishizawa invented it in 1950, and it was commercial around 1952. Three layers: heavily doped p plus, a wide, lightly doped n minus layer called intrinsic, and heavily doped n plus.':
      [['Now the PIN diode', '@draw'], ['heavily doped p plus', 'fig:p+'], ['called intrinsic', 'fig:i (n−)'], ['heavily doped n plus', 'fig:n+']],
    'At zero bias there are two depletion layers, the grey strips at each side of the intrinsic layer.':
      [['two depletion layers', 'fig:depletion'], ['At zero bias', '@write'], ['the intrinsic layer', '@done']],
    'Forward biased, holes and electrons are injected into the intrinsic layer and fill it: the depletion regions shrink and it becomes a low-resistance switch.':
      [['Forward biased', '@write'], ['low-resistance switch', '@done']],
    'Reverse biased, the two depletion regions widen and merge into one large layer across the whole middle: a high-resistance switch. The intrinsic layer works like a resistor controlled by the voltage.':
      [['Reverse biased', '@draw'], ['one large layer', 'fig:one wide merged depletion layer']],
    'The Schottky trades blocking for speed and low loss: low-voltage, high-frequency work. The PIN trades conduction loss for blocking: high voltage.':
      [['The Schottky trades', '@write'], ['high voltage', '@done']],
    'To sum up: majority carriers only make the Schottky fast, and a thick, lightly doped drift layer lets a device block a high voltage.':
      [['To sum up', '@write'], ['block a high voltage', '@done']],
  },
  'pe-l3/bjt-scr': {
    'A diode switches by itself, whenever the voltage across it changes sign. A converter needs a switch you control: on and off when you choose. Four controllable devices matter.':
      [['A converter needs', '@write'], ['Four controllable devices matter', '@done']],
    'A warning about those years: the first lecture gives 1957 for the SCR, 1960 for the MOSFET and 1982 for the IGBT. If an exam offers both, the question probably comes from this device lecture.':
      [['A warning about those years', '@write'], ['this device lecture', '@done']],
    'The bipolar junction transistor, or BJT, was invented by William Shockley at Bell Labs in 1948. Three doped regions, emitter E, base B and collector C. This one is N P N, with electrons as majority carriers; in a P N P, holes are.':
      [['The bipolar junction transistor', '@draw'], ['emitter E', 'fig:E'], ['base B', 'fig:B'], ['collector C', 'fig:C']],
    'Off state: the base-emitter junction is reverse biased, its depletion layer blocks, and no current flows from emitter to collector.':
      [['the base-emitter junction is reverse biased', 'fig:BE reverse'], ['Off state', '@write'], ['from emitter to collector', '@done']],
    'On state: forward bias the base-emitter junction, and keep the collector-base junction reverse biased. The base-emitter depletion layer collapses, and electrons are injected from the emitter into the base.':
      [['On state', '@draw'], ['forward bias the base-emitter junction', 'fig:BE forward'], ['the collector-base junction reverse biased', 'fig:CB reverse']],
    'The base is thin, so most of them shoot straight on, through the collector-base depletion layer, into the collector, along the arrow. A small base current controls a much larger collector current.':
      [['along the arrow', 'fig:electrons'], ['The base is thin', '@write'], ['much larger collector current', '@done']],
    'Remember that the electrons injected into the base are minority carriers there. That stored charge is what makes a BJT slow to turn off, as you will see in the loss lessons.':
      [['Remember that', '@write'], ['slow to turn off', '@done']],
    'Next, the silicon controlled rectifier, the SCR or thyristor, from General Electric in 1956. Four layers, P N P N, so three junctions, J 1, J 2 and J 3. The anode A is on the heavily doped P layer, and the gate G on the P layer next to the cathode K.':
      [['Next, the silicon controlled rectifier', '@draw'], ['J 1, J 2 and J 3', ['fig:J1', 'fig:J2', 'fig:J3']], ['The anode A', 'fig:A (+)'], ['the gate G', 'fig:G'], ['the cathode K', 'fig:(−) K']],
    'Forward blocking: anode positive, no gate current. The outer junctions J 1 and J 3 are forward biased, but the middle one, J 2, is reverse biased: its depletion layer blocks the voltage.':
      [['J 1 and J 3', ['fig:J1', 'fig:J3']], ['J 2, is reverse biased', 'fig:J2'], ['Forward blocking', '@write'], ['blocks the voltage', '@done']],
    'Reverse blocking: anode negative. Now J 1 and J 3 are reverse biased and J 2 is forward biased. It blocks again, and a gate signal does not help.':
      [['Reverse blocking', '@draw'], ['J 1 and J 3 are reverse biased', ['fig:J1', 'fig:J3']], ['J 2 is forward biased', 'fig:J2']],
    'Forward conduction: with the anode positive, send a large enough gate current pulse. It injects holes, the middle depletion layer breaks down, and the device conducts.':
      [['Forward conduction', '@draw'], ['gate current pulse', 'fig:G (pulse)']],
    'Now the key point: the outer, heavily doped layers keep feeding carriers into the middle ones, whatever the gate does. The SCR is latched on.':
      [['The SCR is latched on', 'fig:latched'], ['the outer, heavily doped layers', '@write'], ['latched on', '@done']],
    'To sum up: a BJT is on while base current flows and stores minority charge; an SCR turns on with a gate pulse, latches, and turns off only when its voltage reverses.':
      [['To sum up', '@write'], ['when its voltage reverses', '@done']],
  },
  'pe-l3/mosfet-igbt': {
    'The BJT needs a base current all the time it is on, and it stores charge. The MOSFET fixes both: it is switched by a voltage, through an insulated gate.':
      [['The MOSFET fixes both', '@write'], ['through an insulated gate', '@done']],
    'Here is an N-channel MOSFET in cross-section. Source S and drain D are heavily doped n plus regions in a p-type body, and the gate G sits on a thin layer of silicon dioxide between them.':
      [['Here is an N-channel MOSFET', '@draw'], ['Source S', 'fig:S'], ['drain D', 'fig:D'], ['n plus regions', 'fig:n+'], ['p-type body', 'fig:p body'], ['the gate G', 'fig:G (0 V)'], ['silicon dioxide', 'fig:oxide']],
    'The body is tied to the source, so you see three terminals. Gate, oxide and body form a capacitor.':
      [['The body is tied to the source', 'fig:body tied to source'], ['Gate, oxide and body', '@write'], ['form a capacitor', '@done']],
    'Off: with zero or negative gate-source voltage V G S, depletion layers around the n plus regions block both junctions. No current flows from drain to source.':
      [['V G S, depletion', 'VGS'], ['depletion layers', 'fig:depletion'], ['Off', '@write'], ['No current flows', '@done']],
    'On: make the gate-source voltage V G S positive. Holes under the oxide are pushed down into the body, and electrons are drawn in from the n plus regions: an inversion layer of n type, the channel.':
      [['On: make', '@draw'], ['Holes under the oxide', 'fig:holes pushed away'], ['the channel', 'fig:channel']],
    'Now a drain-source voltage drives electrons along a path that is n type all the way. Only majority carriers, no diffusion current, and nothing stored.':
      [['Now a drain-source voltage', '@write'], ['nothing stored', '@done']],
    'An N-channel MOSFET has n plus drain and source in a p body; a P-channel one is the reverse. Enhancement mode is normally open, off at zero gate voltage; depletion mode is normally closed.':
      [['An N-channel MOSFET', '@write'], ['depletion mode is normally closed', '@done']],
    'The price: a higher on-state resistance, so more conduction loss, a lower current rating, and a higher cost. It suits switch-mode supplies, consumer and automotive electronics.':
      [['The price', '@write'], ['automotive electronics', '@done']],
    'The IGBT, the insulated gate bipolar transistor, was invented by Jayant Baliga at General Electric in 1977. Four layers, N P N P, under a MOS gate. Terminals: gate G, emitter E and collector C.':
      [['The IGBT, the insulated gate bipolar transistor', '@draw'], ['gate G', 'fig:G (MOS gate)'], ['emitter E', 'fig:E'], ['collector C', 'fig:C']],
    'Off: with zero or negative gate-emitter voltage, depletion layers block its junctions, just like the MOSFET.':
      [['Off', '@write'], ['just like the MOSFET', '@done']],
    'On: a positive gate-emitter voltage forms the N channel, the MOSFET mechanism. Electrons flow in through the channel, along the upper arrow.':
      [['along the upper arrow', 'fig:electrons via the channel'], ['On: a positive', '@write'], ['the MOSFET mechanism', '@done']],
    'That electron current makes the outer p plus layer inject holes into the n minus drift layer, along the lower arrow. The inner depletion layer disappears, and holes flow through the device too: the BJT mechanism.':
      [['the outer p plus layer', 'fig:p+'], ['the n minus drift layer', 'fig:n− drift'], ['along the lower arrow', 'fig:holes from p+'], ['That electron current', '@write'], ['the BJT mechanism', '@done']],
    'To sum up: the MOSFET is voltage-driven and fast but resistive; the IGBT adds hole injection for a low conduction loss at high current.':
      [['To sum up', '@write'], ['at high current', '@done']],
  },
  'pe-l3/switching-loss': {
    'Why do converters get hot? An ideal switch never wastes power: when it is off, the current i is zero; when it is on, the voltage v is zero. The power p, equal to v times i, is zero either way.':
      [['i is zero', 'i'], ['v is zero', 'v'], ['p, equal to', 'p'], ['An ideal switch', '@write'], ['zero either way', '@done']],
    'At turn-on, the current i rises first while the voltage v is still full; then the voltage falls. For a moment both are large, and the power p, equal to v times i, peaks: the shaded triangle is the energy lost. Turn-off makes a second triangle.':
      [['For a moment', '@write'], ['Turn-off makes', '@done']],
    'Let us turn the triangle into a formula. The turn-on energy E on is one half, times the base, the turn-on time t on, times the height, the peak power p max. The peak power p max is the full voltage V times the full current I.':
      [['E on is one half', 'Eon'], ['t on, times', 'ton'], ['p max. The', 'pmax'], ['Let us turn the triangle', '@write'], ['The peak power p max is', '@done']],
    'Reorder the factors, so the voltage V and the current I come first.':
      [['the voltage V and', 'V'], ['the current I come', 'I']],
    'One period has one turn-on and one turn-off, so the switching energy E s w is the turn-on energy E on plus the turn-off energy E off. The turn-off triangle has the same height and the base t off.':
      [['E s w is', 'Esw'], ['E on plus', 'Eon'], ['E off. The', 'Eoff'], ['t off.', 'toff']],
    'Call the total transition time the switching time t s w: the turn-on time t on plus the turn-off time t off.':
      [['t s w:', 'tsw']],
    'The switch goes through f s periods every second, where f s is the switching frequency. Energy per second is power, so the switching loss P s w is equal to the switching energy E s w times the switching frequency f s.':
      [['P s w is', 'Psw'], ['f s.', 'fs']],
    'Now numbers: a voltage V of 400 volts, a current I of 10 amps, a turn-on time of 100 nanoseconds and a turn-off time of 200 nanoseconds, at a switching frequency of 20 kilohertz. Put them into the switching energy E s w.':
      [['V of 400', 'V'], ['I of 10', 'I'], ['Now numbers', '@write'], ['Put them into', '@done']],
    'Add the times: 100 plus 200 nanoseconds is 300 nanoseconds, and a nanosecond is 10 to the minus 9 seconds.':
      [['300 nanoseconds, and', '300']],
    'One half times 400 times 10 is 2000.':
      [['is 2000', '2000']],
    '600 thousand times 10 to the minus 9 is 0.6 times 10 to the minus 3: the switching energy E s w is 0.6 millijoules per period.':
      [['E s w is 0.6', 'Esw']],
    'The switching loss P s w is that switching energy E s w times the switching frequency f s.':
      [['P s w is', 'Psw'], ['f s.', 'fs']],
    '0.6 times 20 is 12, and 10 to the minus 3 times 10 to the 3 is 1: the switching loss P s w is 12 watts.':
      [['is 12 watts', '12']],
    'Check: the switching loss P s w divided by the switching frequency f s, 12 over 20 thousand, gives back the 0.6 millijoules of the switching energy E s w.':
      [['P s w divided', 'Psw'], ['f s, 12', 'fs']],
    'A BJT in the same job takes microseconds: say a turn-on time of 1 microsecond and a turn-off time of 2. That is a switching time t s w of 3 microseconds, ten times longer, so ten times the loss: 120 watts.':
      [['t s w of 3', 'tsw'], ['120 watts', '120'], ['A BJT in the same job', '@write'], ['ten times the loss', '@done']],
    'And shorter transitions mean smaller triangles: with the same voltage V, current I and switching frequency f s, the switching loss P s w is proportional to the switching time t s w. That is why the MOSFET has less switching loss.':
      [['P s w is proportional', 'Psw'], ['t s w. That', 'tsw']],
    'To sum up: the switching loss P s w is one half, times the voltage V, times the current I, times the switching time t s w, times the switching frequency f s.':
      [['P s w is one half', 'Psw'], ['t s w, times', 'tsw'], ['f s.', 'fs'], ['To sum up', '@write'], ['the switching loss', '@write:2']],
  },
  'pe-l3/conduction-loss': {
    'The second loss happens while the switch is fully on. It still has a small voltage v across it, and the current I flows through it, so it burns the on-state power P on, equal to v times I. That is conduction loss.':
      [['P on, equal to', 'Pon'], ['It still has', '@write'], ['That is conduction loss', '@done']],
    'First the MOSFET. While it is on, its channel is a resistor, the on-state resistance R D S. By Ohm’s law, the voltage v across it is equal to the on-state resistance R D S times the current I.':
      [['the voltage v across it', 'v'], ['R D S times the current', 'RDS'], ['First the MOSFET', '@write'], ['its channel is a resistor', '@done']],
    'The switch conducts only a fraction D of each period, the duty cycle D. So the conduction loss P cond is equal to the duty cycle D times the on-state power P on.':
      [['the duty cycle D. So', 'D'], ['P cond is', 'Pcond'], ['P on.', 'Pon']],
    'With numbers: an on-state resistance R D S of 0.05 ohms, a current I of 60 amps and a duty cycle D of 0.5.':
      [['0.05 ohms', '0.05'], ['60 amps', '60'], ['With numbers', '@write'], ['a duty cycle D of 0.5', '@done']],
    '60 squared is 3600.':
      [['is 3600', '3600']],
    '0.05 times 3600 is 180: the on-state power P on is 180 watts.':
      [['is 180', '180']],
    'Half of that: the conduction loss P cond is 90 watts.':
      [['90 watts', '90']],
    'Now the IGBT. Its on-state voltage barely changes with current: it is a fixed drop, the on-state voltage V C E. So the voltage v is replaced by the on-state voltage V C E.':
      [['So the voltage v', 'v'], ['replaced by the on-state voltage V C E', 'VCE'], ['Now the IGBT', '@write'], ['it is a fixed drop', '@done']],
    'Average over the period: the conduction loss P cond is equal to the duty cycle D times the on-state power P on.':
      [['P cond is', 'Pcond'], ['the duty cycle D times', 'D'], ['P on.', 'Pon']],
    'With numbers: an on-state voltage V C E of 1.5 volts, the same current I of 60 amps and the same duty cycle D of 0.5.':
      [['1.5 volts', '1.5'], ['60 amps', '60'], ['With numbers', '@write'], ['the same duty cycle D of 0.5', '@done']],
    '1.5 times 60 is 90: the on-state power P on is 90 watts.':
      [['is 90', '90']],
    'Half of 90: the conduction loss P cond of the IGBT is 45 watts, half that of the MOSFET.':
      [['is 45 watts', '45']],
    'Check: 45 watts divided by 0.5 times 60 gives back the 1.5 volts of the on-state voltage V C E.':
      [['the 1.5 volts', '1.5']],
    'Where are the two losses equal? Set the MOSFET loss equal to the IGBT loss, and divide both sides by the duty cycle D.':
      [['the duty cycle D', 'D'], ['Where are the two losses equal', '@write'], ['divide both sides', '@done']],
    'Divide both sides by the on-state resistance R D S.':
      [['R D S.', 'RDS']],
    'This current is the crossover current I x: the on-state voltage V C E divided by the on-state resistance R D S.':
      [['I x: the', 'Ix'], ['V C E divided', 'VCE'], ['R D S.', 'RDS']],
    'With our numbers: 1.5 volts divided by 0.05 ohms.':
      [['1.5 volts', '1.5'], ['0.05 ohms', '0.05'], ['With our numbers', '@write'], ['divided by 0.05 ohms', '@done']],
    'The crossover current I x is 30 amps. Below it the MOSFET wins; above it the IGBT wins.':
      [['I x is 30', 'Ix'], ['30 amps', '30']],
    'Check at 30 amps: both conduction losses come out at 22.5 watts.':
      [['22.5 watts', '22.5']],
    'That is Exercise 2 h in numbers: at high current the MOSFET loss grows with the current squared, the IGBT loss only with the current.':
      [['That is Exercise 2 h', '@write'], ['only with the current', '@done']],
    'To sum up: the MOSFET conduction loss is D times R D S times I squared, the IGBT one D times V C E times I, and they cross at the crossover current I x, V C E divided by R D S.':
      [['R D S times I squared', 'RDS'], ['V C E times I', 'VCE'], ['I x, V C E divided', 'Ix'], ['To sum up', '@write'], ['the MOSFET conduction loss', '@write:2']],
  },
  'pe-l3/wbg-trends': {
    'Switching speed: the BJT is slow, microseconds; the MOSFET fast, nanoseconds; the IGBT in between. Switching loss is high only for the BJT.':
      [['Switching speed', '@write'], ['in between', '@done']],
    'On-state resistance is low for the BJT and the IGBT, medium for the MOSFET: exactly the conduction-loss story of the last lesson.':
      [['On-state resistance is low', '@write'], ['medium for the MOSFET', '@done']],
    'Ratings: the IGBT blocks above 1 kilovolt and carries above 500 amps; the MOSFET stays under about 200 amps. The IGBT costs the most.':
      [['Ratings', '@write'], ['under about 200 amps', '@done']],
    'The newest switches are not silicon at all. The band gap is the energy an electron needs to break out of its bond and conduct: the gap between the valence band and the conduction band in this drawing.':
      [['The newest switches', '@draw'], ['the valence band', 'fig:valence band'], ['the conduction band', 'fig:conduction band']],
    'Silicon has a band gap of about 1.1 electron volts. Silicon carbide and gallium nitride have about 3.3 and 3.4: about three times wider. These are the wide band-gap materials.':
      [['about 1.1 electron volts', 'fig:1.1 eV'], ['3.3 and 3.4', ['fig:3.3 eV', 'fig:3.4 eV']], ['about three times wider', '@write'], ['wide band-gap materials', '@done']],
    'A wide gap means the material survives a higher temperature and a much stronger electric field before breakdown, about ten times stronger. The devices get more efficient and more compact.':
      [['A wide gap means', '@write'], ['more efficient and more compact', '@done']],
    'Silicon carbide first. A silicon carbide MOSFET has the same MOS structure as a silicon one, on a silicon carbide substrate.':
      [['Silicon carbide first', '@draw'], ['A silicon carbide MOSFET', 'fig:SiC MOSFET'], ['as a silicon one', 'fig:Si MOSFET'], ['a silicon carbide substrate', 'fig:SiC substrate']],
    'Because it withstands about ten times the field, its drift layer can be much thinner and more heavily doped for the same voltage, and its on-state resistance drops: the lecture figure quotes a 90 percent reduction.':
      [['its drift layer can be much thinner', 'fig:n− drift#2'], ['Because it withstands', '@write'], ['its on-state resistance drops', '@done']],
    'Gallium nitride is different: it has no doped regions. A thin layer of aluminium gallium nitride sits on gallium nitride: a heterojunction.':
      [['Gallium nitride is different', '@draw'], ['aluminium gallium nitride', 'fig:AlGaN'], ['sits on gallium nitride', 'fig:GaN']],
    'Because the two band gaps differ, electrons from the aluminium gallium nitride gather at the interface, the line here. They form a two-dimensional electron gas, a channel only nanometres thick with a very high electron mobility.':
      [['the line here', 'fig:2DEG'], ['a two-dimensional electron gas', '@write'], ['very high electron mobility', '@done']],
    'For cost and heat, gallium nitride is grown on a silicon or silicon carbide substrate.':
      [['a silicon or silicon carbide substrate', 'fig:Si or SiC substrate'], ['For cost and heat', '@write'], ['substrate', '@done']],
    'Where each one is heading: voltage rating along the bottom, application power up the side. Silicon keeps the low-voltage corner. Gallium nitride takes chargers, adapters and data-centre supplies, up to 650 volts.':
      [['Where each one is heading', '@draw'], ['Silicon keeps the low-voltage corner', 'fig:Si'], ['Gallium nitride takes chargers', 'fig:chargers, adapters'], ['up to 650 volts', 'fig:650 V']],
    'Silicon carbide takes the high-voltage, high-power region: 800 volt EV drives, rail, solar and grid power, up to megawatts.':
      [['Silicon carbide takes', 'fig:SiC'], ['800 volt EV drives, rail', 'fig:EV drive, rail, grid'], ['Silicon carbide takes', '@write'], ['up to megawatts', '@done']],
    'Silicon carbide holds most of it. Even so, MOSFETs and IGBTs are still the most used switches today.':
      [['Silicon carbide holds most of it', '@write'], ['the most used switches today', '@done']],
    'To sum up: a MOSFET for fast, moderate power, an IGBT above a kilovolt and 500 amps, and silicon carbide and gallium nitride are taking over.':
      [['To sum up', '@write'], ['are taking over', '@done']],
  },
};
