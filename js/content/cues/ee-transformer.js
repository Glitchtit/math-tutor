// Pre-scripted lecture highlights for ee-transformer (format: js/content/cues.js).
export default {
 "ee-transformer/ideal-transformer": {
  "Here is the ideal transformer: two coils wound on one iron core. N 1 turns on the primary side, N 2 turns on the secondary side, and a load Z.": [
   [
    "N 1 turns",
    "fig:N1:N2"
   ],
   [
    "a load Z",
    "fig:Z"
   ]
  ],
  "An alternating flux in the core induces a voltage in each coil. By Faraday, that voltage is proportional to the number of turns.": [
   [
    "alternating flux",
    "Φm"
   ],
   [
    "induces a voltage",
    "E"
   ],
   [
    "number of turns",
    "N"
   ]
  ],
  "Both coils see the same flux. So the voltage ratio is simply the turns ratio.": [
   [
    "voltage ratio",
    [
     "U2",
     "U1"
    ]
   ],
   [
    "turns ratio",
    [
     "N2",
     "N1"
    ]
   ]
  ],
  "The currents go the other way. The ampere turns balance: N 1 I 1 equals N 2 I 2. Divide both sides by N 2 I 1, and N 1 over N 2 equals I 2 over I 1: the side with more turns carries the smaller current.": [
   [
    "The currents",
    [
     "fig:I1",
     "fig:I2"
    ]
   ]
  ],
  "And note: this only works with alternating current. With direct current f is zero, so Faraday gives E equals zero: a constant flux induces nothing.": [
   [
    "f is zero",
    "f"
   ],
   [
    "E equals zero",
    "E"
   ]
  ],
  "Now the trick you will use all the time. A load sits on the secondary. What impedance does the primary source see?": [
   [
    "What impedance does the primary source see",
    "Z′"
   ]
  ],
  "Start from what the source sees, U 1 over I 1. Use the voltage ratio to write U 1 with secondary quantities.": [
   [
    "U 1 over I 1",
    [
     "U1",
     "I1"
    ]
   ]
  ],
  "N 1 over N 2 times U 2 slides into the numerator, where U 1 was.": [
   [
    "times U 2",
    "U2"
   ],
   [
    "where U 1 was",
    "U1"
   ]
  ],
  "Now the current ratio. I 1 equals N 2 over N 1 times I 2.": [
   [
    "I 1 equals",
    "I1"
   ]
  ],
  "N 2 over N 1 times I 2 drops into the denominator, in place of I 1.": [
   [
    "times I 2",
    "I2"
   ],
   [
    "place of I 1",
    "I1"
   ]
  ],
  "Finally, U 2 over I 2 is the load impedance itself, by Ohm's law on the secondary.": [
   [
    "U 2 over I 2",
    [
     "U2",
     "I2"
    ]
   ],
   [
    "the load impedance",
    "Z"
   ]
  ],
  "So an impedance reflected to the primary is multiplied by the turns ratio squared. Its angle does not change.": [
   [
    "reflected to the primary",
    "Z′"
   ],
   [
    "turns ratio squared",
    [
     "N1",
     "N2"
    ]
   ]
  ],
  "Numbers: a 20 thousand to 400 volt transformer, and a load of 1.6 ohms at angle 30 degrees. First the turns ratio, from the rated voltages.": [
   [
    "the rated voltages",
    [
     "U1n",
     "U2n"
    ]
   ]
  ],
  "400 volts goes underneath. The ratio is 50.": [
   [
    "400 volts",
    "400"
   ],
   [
    "ratio is 50",
    "50"
   ]
  ],
  "The ratio 50 goes into the squared factor.": [
   [
    "ratio 50",
    "50"
   ]
  ],
  "The load, 1.6 ohms at 30 degrees, takes the place of Z.": [
   [
    "place of Z",
    "Z"
   ]
  ],
  "50 squared is 2500.": [
   [
    "is 2500",
    "2500"
   ]
  ],
  "Check with Ohm's law on each side. The secondary current is 230.9 volts over 1.6 ohms, 144.3 amps. The primary current is 50 times smaller, and 11547 volts over 2.887 amps is again 4000 ohms.": [
   [
    "secondary current",
    "I2"
   ],
   [
    "144.3 amps",
    "144.3"
   ],
   [
    "2.887 amps",
    "2.887"
   ],
   [
    "4000 ohms",
    "4000"
   ]
  ],
  "Voltages and currents reflect too: voltage times the ratio, current divided by it, impedance times the ratio squared. After reflecting, the whole circuit is at one voltage level.": [
   [
    "voltage times the ratio",
    "U2′"
   ],
   [
    "current divided by it",
    "I2′"
   ],
   [
    "impedance times the ratio squared",
    "Z2′"
   ]
  ],
  "To sum up: the voltage ratio is the turns ratio, the current ratio is its inverse, and impedances scale with the ratio squared.": [
   [
    "the voltage ratio",
    [
     "U2",
     "U1"
    ]
   ],
   [
    "the current ratio",
    [
     "I1",
     "I2"
    ]
   ],
   [
    "impedances scale",
    [
     "Z′",
     "Z"
    ]
   ]
  ]
 },
 "ee-transformer/rating-plate": {
  "A real transformer is not ideal. Its windings have resistance, some flux leaks, and the core heats up. The good news: for network calculations all of that collapses into one series impedance, and the rating plate tells you its value. For example, 22.4 plus j 76.8 ohms for this 250 kilovolt ampere transformer.": [
   [
    "22.4 plus j 76.8",
    [
     "22.4",
     "j 76.8"
    ]
   ],
   [
    "250 kilovolt ampere",
    "250"
   ]
  ],
  "Here is the full equivalent circuit, reflected to the primary. In series: the winding resistances and the leakage reactances. Across the middle: the core, with R F e for the iron losses and X m for the magnetising current.": [
   [
    "winding resistances",
    [
     "fig:R1",
     "fig:R2'"
    ]
   ],
   [
    "leakage reactances",
    [
     "fig:jX1",
     "fig:jX2'"
    ]
   ],
   [
    "the core",
    "fig:core"
   ],
   [
    "R F e",
    "fig:RFe"
   ],
   [
    "X m",
    "fig:jXm"
   ]
  ],
  "Two tests measure it. The open circuit test measures the core: the no load losses, P 0. The short circuit test measures the windings: the short circuit impedance z k and the load losses P k.": [
   [
    "measures the core",
    "fig:core"
   ],
   [
    "P 0",
    "P0"
   ],
   [
    "measures the windings",
    "fig:windings(short-circuittest)"
   ],
   [
    "z k",
    "zk"
   ],
   [
    "P k",
    "Pk"
   ]
  ],
  "The magnetising current is only a few per cent of the load current. So in load flow and hand calculations we drop the core branch, and only R k plus j X k remains.": [
   [
    "magnetising current",
    "fig:jXm"
   ],
   [
    "the core branch",
    "fig:core"
   ],
   [
    "R k plus j X k",
    [
     "fig:Rk",
     "fig:jXk"
    ]
   ]
  ],
  "These are the values on the rating plate: the rated power S N, the rated voltages, the short circuit impedance z k in per cent, the load losses P k, and the no load losses P 0.": [
   [
    "rated power S N",
    "SN"
   ],
   [
    "rated voltages",
    [
     "U1n",
     "U2n"
    ]
   ],
   [
    "impedance z k",
    "zk"
   ],
   [
    "load losses P k",
    "Pk"
   ],
   [
    "no load losses P 0",
    "P0"
   ]
  ],
  "And these formulas turn the plate into ohms: r k is P k over S N, x k is the root of z k squared minus r k squared, and R k is r k times U N squared over S N. Let us derive the one for R k, so you see where it comes from.": [
   [
    "r k is",
    "rk"
   ],
   [
    "x k is",
    "xk"
   ],
   [
    "R k is",
    "Rk"
   ]
  ],
  "The load losses are the copper losses at rated current. Each phase loses R k times I N squared, and there are three phases.": [
   [
    "load losses",
    "Pk"
   ],
   [
    "R k times I N",
    [
     "Rk",
     "IN"
    ]
   ],
   [
    "three phases",
    "3"
   ]
  ],
  "The rated current comes from the rated power: S N over root 3 times U N. Substitute it.": [
   [
    "rated current",
    "IN"
   ]
  ],
  "S N over root 3 U N slides in where I N was, inside a square.": [
   [
    "S N over root 3 U N",
    [
     "SN",
     "UN"
    ]
   ],
   [
    "where I N was",
    "IN"
   ]
  ],
  "Square the fraction: square the top and the bottom. Root 3 squared is 3.": [
   [
    "Root 3 squared",
    "3"
   ]
  ],
  "The 3 phases in front and the 3 underneath cancel.": [
   [
    "The 3 phases",
    "3"
   ]
  ],
  "U N squared leaves the right side and lands on the left, on top.": [
   [
    "U N squared",
    "UN"
   ]
  ],
  "S N squared leaves the right side and lands on the left, underneath.": [
   [
    "S N squared",
    "SN"
   ]
  ],
  "Read it from right to left: R k equals P k times U N squared, over S N squared.": [
   [
    "R k equals",
    "Rk"
   ]
  ],
  "R k crosses over to the left.": [
   [
    "R k crosses",
    "Rk"
   ]
  ],
  "Now in per unit. A per unit value is the ohm value over the base impedance. Put in the R k we just found.": [
   [
    "A per unit value",
    "rk"
   ],
   [
    "the base impedance",
    "Zb"
   ],
   [
    "the R k",
    "Rk"
   ]
  ],
  "The base impedance is the base voltage squared over the base power, U N squared over S N.": [
   [
    "The base impedance",
    "Zb"
   ]
  ],
  "U N squared over S N takes the place of Z b.": [
   [
    "place of Z b",
    "Zb"
   ]
  ],
  "U N squared cancels completely, and S N over S N squared leaves 1 over S N. So r k is just P k over S N.": [
   [
    "U N squared cancels",
    "UN"
   ],
   [
    "So r k",
    "rk"
   ]
  ],
  "S N squared shrinks to S N.": [
   [
    "S N squared shrinks",
    "SN"
   ]
  ],
  "Now a real plate: 250 kilovolt amperes, 20 thousand to 400 volts, z k 5 per cent, P k 3500 watts. First r k.": [
   [
    "First r k",
    "rk"
   ]
  ],
  "3500 watts goes on top.": [
   [
    "3500 watts",
    "3500"
   ]
  ],
  "250 thousand volt amperes goes underneath. r k is 0.014.": [
   [
    "r k is 0.014",
    [
     "rk",
     "0.014"
    ]
   ]
  ],
  "Then x k, by Pythagoras: the root of z k squared minus r k squared.": [
   [
    "Then x k",
    "xk"
   ]
  ],
  "z k, 0.05, goes in first.": [
   [
    "z k 0.05",
    [
     "zk",
     "0.05"
    ]
   ]
  ],
  "r k, 0.014, is subtracted.": [
   [
    "r k 0.014",
    [
     "rk",
     "0.014"
    ]
   ]
  ],
  "0.0025 minus 0.000196 is 0.002304, and its root is 0.048. Almost all of the 5 per cent is reactance.": [
   [
    "is 0.002304",
    "0.002304"
   ],
   [
    "is 0.048",
    "0.048"
   ]
  ],
  "For ohms at the primary we need the base impedance with the primary voltage: 20 thousand squared over 250 thousand, which is 1600 ohms.": [
   [
    "base impedance",
    "Zb"
   ],
   [
    "1600 ohms",
    "1600"
   ]
  ],
  "R k is 0.014 times 1600, which is 22.4 ohms.": [
   [
    "R k is",
    "Rk"
   ],
   [
    "22.4 ohms",
    "22.4"
   ]
  ],
  "X k is 0.048 times 1600, which is 76.8 ohms.": [
   [
    "X k is",
    "Xk"
   ],
   [
    "76.8 ohms",
    "76.8"
   ]
  ],
  "Check with the direct formula: 3500 times 20 thousand squared, over 250 thousand squared, is 22.4 ohms again.": [
   [
    "22.4 ohms",
    "22.4"
   ]
  ],
  "On the 400 volt side the per unit values are the same, but the base impedance is only 400 squared over 250 thousand, 0.64 ohms. So X k is 0.048 times 0.64, which is 0.0307 ohms. In ohms the side matters, in per unit it does not.": [
   [
    "the base impedance",
    "Zb"
   ],
   [
    "0.64 ohms",
    "0.64"
   ],
   [
    "So X k",
    "Xk"
   ],
   [
    "0.0307 ohms",
    "0.0307"
   ]
  ],
  "Your turn: a 160 kilovolt ampere transformer. Same five steps.": [
   [
    "160 kilovolt ampere",
    "160"
   ]
  ],
  "r k from P k over S N, x k by Pythagoras, then both times the base impedance of the side you want.": [
   [
    "r k",
    "rk"
   ]
  ],
  "For large transformers x k is practically z k. That is why hand calculations often drop R k.": [
   [
    "x k",
    "xk"
   ],
   [
    "z k",
    "zk"
   ]
  ],
  "The recipe: r k is P k over S N, x k is the root of z k squared minus r k squared, and ohms are per unit times U N squared over S N.": [
   [
    "r k is",
    "rk"
   ],
   [
    "x k is",
    "xk"
   ],
   [
    "ohms are per unit",
    [
     "Rk",
     "Xk"
    ]
   ]
  ]
 },
 "ee-transformer/per-unit-transformer": {
  "In ohms, a transformer impedance depends on which side you look from. That is a nuisance in a network with five voltage levels. Per unit values remove it completely: this transformer is 30.25 ohms from its 110 kilovolt side, 1 ohm from its 20 kilovolt side, and 0.25 per unit from both.": [
   [
    "30.25 ohms",
    "30.25"
   ],
   [
    "1 ohm",
    "1"
   ],
   [
    "0.25 per unit",
    "0.25"
   ]
  ],
  "Here is the result first: a 110 to 20 kilovolt transformer becomes a single reactance, j 0.25 per unit, between two buses. No ratio left.": [
   [
    "a single reactance",
    "fig:j0.25pu"
   ],
   [
    "two buses",
    [
     "fig:110kVbus",
     "fig:20kVbus"
    ]
   ],
   [
    "No ratio left",
    "fig:ratio110:20hasbecome1:1"
   ]
  ],
  "The trick is how the base voltages are chosen: one base power for the whole network, and on each side a base voltage in the turns ratio.": [
   [
    "a base voltage",
    [
     "Ub1",
     "Ub2"
    ]
   ],
   [
    "the turns ratio",
    [
     "U1n",
     "U2n"
    ]
   ]
  ],
  "Each base impedance is its base voltage squared over the same S b. So the two differ by the ratio squared, exactly the factor reflection adds. Divide by them, and the ratio cancels.": [
   [
    "Each base impedance",
    [
     "Zb1",
     "Zb2"
    ]
   ],
   [
    "same S b",
    "Sb"
   ],
   [
    "the ratio squared",
    [
     "N1",
     "N2"
    ]
   ]
  ],
  "But plate values are per unit on the transformer's own rating. On the network base, x new is x k times U N over U b, squared, times S b over S N. Let us derive it.": [
   [
    "x new is",
    "xnew"
   ],
   [
    "x k times",
    "xk"
   ],
   [
    "U N over U b",
    [
     "UN",
     "Ub"
    ]
   ],
   [
    "S b over S N",
    [
     "Sb",
     "SN"
    ]
   ]
  ],
  "Per unit on the new base is ohms over the new base impedance. The ohms come from the plate.": [
   [
    "new base impedance",
    "Zb"
   ],
   [
    "The ohms",
    "Xk"
   ]
  ],
  "x k times U N squared over S N goes into the numerator.": [
   [
    "x k",
    "xk"
   ],
   [
    "U N",
    "UN"
   ],
   [
    "S N",
    "SN"
   ]
  ],
  "The new base impedance is U b squared over S b.": [
   [
    "new base impedance",
    "Zb"
   ]
  ],
  "U b squared over S b takes the place of Z b.": [
   [
    "U b",
    "Ub"
   ],
   [
    "S b",
    "Sb"
   ],
   [
    "place of Z b",
    "Zb"
   ]
  ],
  "It climbs up and turns over: S b over U b squared.": [
   [
    "S b",
    "Sb"
   ],
   [
    "U b",
    "Ub"
   ]
  ],
  "U b squared swaps places with S N.": [
   [
    "U b",
    "Ub"
   ],
   [
    "S N",
    "SN"
   ]
  ],
  "S N goes under S b.": [
   [
    "S N",
    "SN"
   ],
   [
    "S b",
    "Sb"
   ]
  ],
  "110 kilovolts rated, on top.": [
   [
    "110 kilovolts rated",
    "110#1"
   ]
  ],
  "110 kilovolts base, underneath.": [
   [
    "110 kilovolts base",
    "110#2"
   ]
  ],
  "100 megavolt amperes base, on top.": [
   [
    "100 megavolt amperes",
    "100"
   ]
  ],
  "40 megavolt amperes rated, underneath.": [
   [
    "40 megavolt amperes",
    "40"
   ]
  ],
  "The voltage ratio is 1, so only the power ratio is left.": [
   [
    "the power ratio",
    [
     "100",
     "40"
    ]
   ]
  ],
  "0.10 times 2.5 is 0.25 per unit.": [
   [
    "0.25 per unit",
    "0.25"
   ]
  ],
  "Check from the 20 kilovolt side in ohms: X k is 1 ohm, the base impedance there is 4 ohms, and 1 over 4 is 0.25 again.": [
   [
    "X k is 1 ohm",
    "Xk"
   ],
   [
    "the base impedance there",
    "Zb2"
   ],
   [
    "0.25 again",
    "0.25"
   ]
  ],
  "In per unit the magnitudes are equal, a 1 to 1 ratio; the group only adds the phase shift. So load current calculations ignore it. It matters for paralleling transformers and for unbalanced faults.": [
   [
    "the magnitudes are equal",
    [
     "ULV",
     "UHV"
    ]
   ]
  ],
  "To sum up: change the base with this formula, and in per unit a transformer is just a series reactance with a 1 to 1 ratio.": [
   [
    "change the base with this formula",
    "xnew"
   ]
  ]
 },
 "ee-transformer/loaded-transformer": {
  "Now we put everything together, exactly as in Exercise 2.3: a transformer feeding a load, and the question is the load current.": [
   [
    "the load current",
    "Iload"
   ]
  ],
  "The picture: the source at the primary, the transformer as R k plus j X k, and the load reflected to the primary side.": [
   [
    "the source at the primary",
    "fig:primarybus"
   ],
   [
    "R k plus j X k",
    [
     "fig:Rk",
     "fig:jXk"
    ]
   ],
   [
    "the load reflected",
    "fig:Z'load"
   ]
  ],
  "Six steps: transformer impedance from the plate, load impedance from its rating, reflect it, add in series, divide, and convert back.": [
   [
    "transformer impedance",
    "Zk"
   ],
   [
    "load impedance",
    "ZL"
   ],
   [
    "reflect it",
    [
     "N2",
     "N1"
    ]
   ],
   [
    "add in series",
    "Ztot"
   ],
   [
    "divide",
    "I"
   ],
   [
    "convert back",
    "I2"
   ]
  ],
  "The new piece is the load impedance. A load of rated power S N at line voltage U N has an impedance of U N squared over S N, at the angle phi, the arc cosine of the power factor.": [
   [
    "the load impedance",
    "Zload"
   ],
   [
    "rated power S N",
    "SN"
   ],
   [
    "line voltage U N",
    "UN"
   ],
   [
    "the angle phi",
    "φ"
   ],
   [
    "the power factor",
    "pf"
   ]
  ],
  "Where does U squared over S come from? Per phase, the impedance is phase voltage over current. Substitute the current, S over root 3 U.": [
   [
    "the impedance is",
    "Z"
   ],
   [
    "over current",
    "I"
   ],
   [
    "S over root 3 U",
    [
     "S",
     "U"
    ]
   ]
  ],
  "S over root 3 U drops into the denominator, in place of I.": [
   [
    "S over root 3 U",
    [
     "S",
     "U"
    ]
   ],
   [
    "place of I",
    "I"
   ]
  ],
  "The fraction climbs up and turns over: root 3 U over S.": [
   [
    "root 3 U over S",
    [
     "U",
     "S"
    ]
   ]
  ],
  "Root 3 below and root 3 above cancel.": [
   [
    "Root 3 below",
    "3"
   ]
  ],
  "U times U is U squared. So the impedance magnitude is U squared over S.": [
   [
    "U times U",
    "U"
   ],
   [
    "impedance magnitude",
    "Z"
   ]
  ],
  "400 volts, squared, goes on top.": [
   [
    "400 volts",
    "400"
   ]
  ],
  "160 thousand over 100 thousand is 1.6 ohms.": [
   [
    "1.6 ohms",
    "1.6"
   ]
  ],
  "Now the chain with the 250 kilovolt ampere transformer from lesson 2. First reflect the load to the 20 kilovolt side.": [
   [
    "reflect the load",
    "ZL′"
   ]
  ],
  "The load, 1.6 ohms at 36.87 degrees, goes into the formula.": [
   [
    "The load",
    "ZL"
   ]
  ],
  "We are about to add, so convert to rectangular form: 3200 plus j 2400 ohms.": [
   [
    "3200 plus j 2400",
    [
     "3200",
     "j 2400"
    ]
   ]
  ],
  "Transformer and load carry the same current: they are in series, so their impedances add.": [
   [
    "their impedances add",
    "Ztot"
   ]
  ],
  "22.4 plus j 76.8 ohms takes the place of R k plus j X k.": [
   [
    "22.4 plus j 76.8",
    [
     "22.4",
     "76.8"
    ]
   ],
   [
    "R k plus j X k",
    [
     "Rk",
     "Xk"
    ]
   ]
  ],
  "Real parts together, imaginary parts together: 3222.4 plus j 2476.8 ohms.": [
   [
    "3222.4 plus j 2476.8",
    [
     "3222.4",
     "j 2476.8"
    ]
   ]
  ],
  "The current is the phase voltage over the impedance: 20 thousand over root 3, over the total impedance.": [
   [
    "The current",
    "I"
   ],
   [
    "the total impedance",
    "Ztot"
   ]
  ],
  "On the secondary the current is 50 times larger: 142.05 amps.": [
   [
    "On the secondary the current",
    "I2"
   ]
  ],
  "Check: the load voltage is root 3 times 1.6 times 142.05, which is 393.7 volts. A small drop across the transformer, which is what we expect.": [
   [
    "the load voltage",
    "UL"
   ],
   [
    "393.7 volts",
    "393.7"
   ]
  ],
  "The base impedance on the 400 volt side is 0.64 ohms.": [
   [
    "The base impedance",
    "Zb2"
   ],
   [
    "0.64 ohms",
    "0.64"
   ]
  ],
  "The load in per unit is 1.6 over 0.64: 2.5 at 36.87 degrees. No reflection needed.": [
   [
    "The load in per unit",
    "zL"
   ]
  ],
  "The load impedance goes on top.": [
   [
    "The load impedance",
    "ZL"
   ]
  ],
  "The base impedance, 0.64 ohms, goes underneath.": [
   [
    "The base impedance",
    "Zb2"
   ]
  ],
  "Add the transformer: 2.014 plus j 1.548, which is 2.540 at 37.55 degrees. Same angle as before.": [
   [
    "Add the transformer",
    "zk"
   ],
   [
    "2.014 plus j 1.548",
    [
     "2.014",
     "j 1.548"
    ]
   ]
  ],
  "Rated voltage is 1 per unit, so the current is 1 over 2.540: 0.3937 per unit.": [
   [
    "Rated voltage",
    "u"
   ],
   [
    "the current",
    "i"
   ]
  ],
  "Times the base current, 360.8 amps, gives 142.05 amps. Exactly the ohm answer.": [
   [
    "the base current",
    "Ib2"
   ],
   [
    "360.8 amps",
    "360.8"
   ],
   [
    "142.05 amps",
    [
     "I2",
     "142.05"
    ]
   ]
  ],
  "The recipe in one line: load impedance U squared over S, reflect, add, and divide the phase voltage by the total.": [
   [
    "load impedance",
    "ZL"
   ],
   [
    "reflect",
    [
     "N1",
     "N2"
    ]
   ],
   [
    "add",
    [
     "Rk",
     "Xk"
    ]
   ],
   [
    "phase voltage",
    "U1"
   ]
  ]
 }
};
