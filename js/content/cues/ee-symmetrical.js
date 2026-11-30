// Pre-scripted lecture highlights for ee-symmetrical (format: js/content/cues.js).
export default {
 "ee-symmetrical/symmetrical-components": {
  "Most faults in a power grid hit one phase only. About 70 percent are a single line touching ground. Then the three phases are no longer a tidy balanced set, and per-phase analysis breaks down.": [
   [
    "hit one phase only",
    "Ia"
   ]
  ],
  "This lesson gives you the rescue: symmetrical components. Any three phasors, however lopsided, are the sum of three balanced sets.": [
   [
    "Any three phasors",
    "unbalanced"
   ],
   [
    "three balanced sets",
    [
     "zero",
     "positive",
     "negative"
    ]
   ]
  ],
  "Here are the three sets. Positive sequence: equal lengths, 120 degrees apart, a then b then c, like a healthy generator.": [
   [
    "Positive sequence",
    "fig:positive(1)"
   ],
   [
    "a then b then c",
    "fig:a→b→c"
   ]
  ],
  "Negative sequence is also balanced, but the order is reversed: a, then c, then b. Zero sequence is three equal phasors, all pointing the same way.": [
   [
    "Negative sequence",
    "fig:negative(2)"
   ],
   [
    "a, then c, then b",
    "fig:a→c→b"
   ],
   [
    "Zero sequence",
    "fig:zero(0)"
   ],
   [
    "three equal phasors",
    "fig:allinphase"
   ]
  ],
  "To write these sets compactly we use the operator a: a phasor of length 1 at 120 degrees. Multiplying by a turns anything by 120 degrees and keeps its length.": [
   [
    "the operator a",
    "a"
   ],
   [
    "length 1 at 120 degrees",
    "1∠12"
   ]
  ],
  "Phase a is the reference. Phase b gets the same zero part, the positive part turned by a squared, and the negative part turned by a. Phase c gets the turns the other way round.": [
   [
    "Phase a is the reference",
    "Va"
   ],
   [
    "Phase b gets",
    "Vb"
   ],
   [
    "Phase c gets",
    "Vc"
   ]
  ],
  "In matrix form, V a b c equals T s times V zero one two. Each row of T s is one of those three lines.": [
   [
    "V a b c",
    "Vabc"
   ],
   [
    "T s times",
    "Ts"
   ],
   [
    "V zero one two",
    "V012"
   ]
  ],
  "Where does the one third in the way back come from? Start by adding the three phase equations.": [
   [
    "adding the three phase equations",
    [
     "Va",
     "Vb",
     "Vc"
    ]
   ]
  ],
  "Zero times anything is zero, so only 3 V a 0 survives.": [
   [
    "3 V a 0",
    "Va0"
   ]
  ],
  "Polar phasors are added in rectangular form. 1 at 20 degrees is 0.940 plus j 0.342; 1 at 120 degrees is minus 0.5 plus j 0.866.": [
   [
    "1 at 20 degrees is",
    "1∠2"
   ],
   [
    "0.940",
    "0.940"
   ],
   [
    "1 at 120 degrees is",
    "1∠12"
   ],
   [
    "minus 0.5",
    "0.5"
   ]
  ],
  "Add the real parts and the imaginary parts separately: 1.440 plus j 1.208.": [
   [
    "1.440",
    "1.440"
   ],
   [
    "j 1.208",
    "1.208"
   ]
  ],
  "Back to polar: length 1.879, angle 40 degrees.": [
   [
    "length 1.879",
    "1.879∠4"
   ]
  ],
  "Divide by 3: I a 0 is 0.626 amperes at 40 degrees.": [
   [
    "I a 0 is",
    "Ia0"
   ],
   [
    "0.626",
    "0.626∠4"
   ]
  ],
  "Multiplying by a adds 120 degrees, so 20 becomes 140. Multiplying by a squared adds 240, so 120 becomes 360, which is the same as 0.": [
   [
    "20 becomes 140",
    "1∠14"
   ],
   [
    "120 becomes 360",
    "1∠36"
   ]
  ],
  "In rectangular form: 1, plus minus 0.766 plus j 0.643, plus 1.": [
   [
    "minus 0.766",
    "0.766"
   ]
  ],
  "The sum is 1.234 plus j 0.643, which is 1.391 at 27.5 degrees.": [
   [
    "1.234",
    "1.234"
   ],
   [
    "1.391",
    "1.391∠27."
   ]
  ],
  "Divide by 3: I a 1 is 0.464 amperes at 27.5 degrees.": [
   [
    "I a 1 is",
    "Ia1"
   ],
   [
    "0.464",
    "0.464∠27."
   ]
  ],
  "20 plus 240 is 260 degrees, and 120 plus 120 is 240 degrees.": [
   [
    "260 degrees",
    "1∠26"
   ],
   [
    "240 degrees",
    "1∠24"
   ]
  ],
  "1 at 260 degrees is minus 0.174 minus j 0.985. 1 at 240 degrees is minus 0.5 minus j 0.866.": [
   [
    "1 at 260 degrees",
    "1∠26"
   ],
   [
    "1 at 240 degrees",
    "1∠24"
   ]
  ],
  "The sum is 0.326 minus j 1.851, which is 1.879 at minus 80 degrees.": [
   [
    "0.326",
    "0.326"
   ],
   [
    "1.879",
    "1.879∠"
   ]
  ],
  "Divide by 3: I a 2 is 0.626 amperes at minus 80 degrees.": [
   [
    "I a 2 is",
    "Ia2"
   ],
   [
    "0.626",
    "0.626∠"
   ]
  ],
  "Check: add the three parts of phase a. The real parts give 1 and the imaginary parts cancel. We are back at I a, 1 at 0 degrees.": [
   [
    "the three parts of phase a",
    [
     "Ia0",
     "Ia1",
     "Ia2"
    ]
   ],
   [
    "back at I a",
    "Ia"
   ]
  ],
  "Here is that check as a picture: the three parts of phase a, tip to tail. Their sum is I a. Press Rotate and they spin together.": [
   [
    "the three parts of phase a",
    [
     "0.626∠4",
     "0.464∠27.",
     "0.626∠"
    ]
   ],
   [
    "Their sum is I a",
    "1∠"
   ]
  ],
  "MATLAB does the whole split in one matrix product. Run it: the magnitudes and angles match our hand calculation, and T s times the result gives the phase currents back.": [
   [
    "T s times the result",
    "Ts"
   ]
  ],
  "One more property: power. The three phase power is three times the sum of the sequence powers, V times I conjugate for each sequence.": [
   [
    "The three phase power",
    "Sabc"
   ],
   [
    "the sequence powers",
    [
     "Va0",
     "Ia0",
     "Va1",
     "Ia1",
     "Va2",
     "Ia2"
    ]
   ]
  ],
  "With the power invariant transform, one over root 3 times T s, the factor 3 disappears.": [
   [
    "T s",
    "Ts"
   ]
  ],
  "Right: only the positive sequence carries power here. 3 times 2300 times cos 30 degrees is about 5976 watts.": [
   [
    "the positive sequence carries power",
    [
     "Va1",
     "Ia1"
    ]
   ],
   [
    "5976 watts",
    "5976"
   ]
  ],
  "To sum up: the zero part is the average, and the positive and negative parts are averages after turning phases b and c by a and a squared.": [
   [
    "the zero part",
    "Va0"
   ],
   [
    "the positive and negative parts",
    [
     "Va1",
     "Va2"
    ]
   ]
  ],
  "The three V a 0 terms gather into 3 V a 0.": [
   [
    "The three V a 0 terms",
    "Va0"
   ]
  ],
  "The three positive parts gather, leaving 1 plus a squared plus a in a bracket.": [
   [
    "positive parts",
    "Va1"
   ]
  ],
  "The negative parts gather the same way.": [
   [
    "negative parts",
    "Va2"
   ]
  ],
  "The 3 leaves V a 0 and goes underneath the sum on the left.": [
   [
    "The 3 leaves",
    "3"
   ]
  ],
  "Read it from right to left: the zero sequence part is the average of the three phases. The same trick, after turning V b by a and V c by a squared, gives V a 1.": [
   [
    "the zero sequence part",
    "Va0"
   ],
   [
    "the average of the three phases",
    [
     "Va",
     "Vb",
     "Vc"
    ]
   ]
  ],
  "Now the lecture example with numbers: I a is 1 at 0 degrees, I b is 1 at 20 degrees, I c is 1 at 120 degrees, in amperes. Zero sequence first.": [
   [
    "I a is 1",
    "Ia"
   ],
   [
    "I b is",
    "Ib"
   ],
   [
    "I c is",
    "Ic"
   ],
   [
    "Zero sequence first",
    "Ia0"
   ]
  ],
  "1 at 0 degrees drops in for I a.": [
   [
    "1 at 0 degrees",
    "1∠ 0"
   ]
  ],
  "1 at 20 degrees for I b.": [
   [
    "1 at 20 degrees",
    "1∠2"
   ]
  ],
  "And 1 at 120 degrees for I c.": [
   [
    "1 at 120 degrees",
    "1∠12"
   ]
  ],
  "Positive sequence: I b gets multiplied by a, and I c by a squared.": [
   [
    "I b gets multiplied by a",
    "Ib"
   ],
   [
    "I c by a squared",
    "Ic"
   ]
  ],
  "I a goes in unchanged.": [
   [
    "I a",
    "Ia"
   ]
  ],
  "I b goes in next to its a.": [
   [
    "I b",
    "Ib"
   ]
  ],
  "I c goes in next to a squared.": [
   [
    "I c",
    "Ic"
   ]
  ],
  "Negative sequence: now the a terms swap. I b gets a squared and I c gets a.": [
   [
    "I b gets a squared",
    "Ib"
   ],
   [
    "I c gets a",
    "Ic"
   ]
  ],
  "I b goes in next to a squared.": [
   [
    "I b",
    "Ib"
   ]
  ],
  "I c goes in next to a.": [
   [
    "I c",
    "Ic"
   ]
  ]
 },
 "ee-symmetrical/sequence-impedances": {
  "Now we know how to split currents into sequences. Next question: what impedance does each sequence see? A line, a machine and a transformer each answer differently.": [
   [
    "what impedance does each sequence see",
    [
     "Z1",
     "Z2",
     "Z0"
    ]
   ]
  ],
  "Three facts first. The neutral current is the sum of the line currents, which is 3 times the zero sequence current. With no neutral, there is no zero sequence current. And line to line voltages never have a zero sequence part.": [
   [
    "The neutral current",
    "In"
   ],
   [
    "the sum of the line currents",
    [
     "Ia",
     "Ib",
     "Ic"
    ]
   ],
   [
    "the zero sequence current",
    "Ia0"
   ]
  ],
  "Here is a transposed line. Each conductor has its own impedance Z, and every pair of conductors is coupled by the same mutual impedance M.": [
   [
    "its own impedance Z",
    "fig:Z"
   ],
   [
    "mutual impedance M",
    "fig:M"
   ]
  ],
  "K V L along phase a: its own current times Z, plus the currents of b and c times M.": [
   [
    "its own current times Z",
    [
     "Ia",
     "Z"
    ]
   ],
   [
    "the currents of b and c times M",
    [
     "Ib",
     "Ic",
     "M"
    ]
   ]
  ],
  "Plus M times minus 1 is minus M.": [
   [
    "minus M",
    "M"
   ]
  ],
  "Divide both sides by I a: the impedance that positive sequence current sees is Z minus M. Negative sequence gives the same, so Z 2 equals Z 1.": [
   [
    "Z minus M",
    [
     "Z",
     "M"
    ]
   ],
   [
    "Z 1",
    "Z1"
   ]
  ],
  "M plus M is 2 M.": [
   [
    "2 M",
    "2"
   ]
  ],
  "Divide by I 0: Z 0 is Z plus 2 M. The neighbours no longer cancel, they push the same way. That is why Z 0 is so much bigger.": [
   [
    "Z 0 is",
    "Z0"
   ],
   [
    "Z plus 2 M",
    [
     "Z",
     "2",
     "M"
    ]
   ]
  ],
  "j 1.2 minus j 0.4 is j 0.8 ohms, for both positive and negative sequence.": [
   [
    "j 0.8 ohms",
    "0.8"
   ]
  ],
  "j 1.2 plus j 0.8 is j 2 ohms.": [
   [
    "j 2 ohms",
    "2.0"
   ]
  ],
  "Z 0 is 2.5 times Z 1, right in the typical range of 2 to 3.5.": [
   [
    "Z 0",
    "Z0"
   ],
   [
    "2.5",
    "2.5"
   ],
   [
    "Z 1",
    "Z1"
   ]
  ],
  "Check: Z 0 plus 2 Z 1, over 3, must give back Z. It gives j 1.2 ohms.": [
   [
    "Z 0 plus 2 Z 1",
    [
     "Z0",
     "Z1"
    ]
   ],
   [
    "j 1.2 ohms",
    "1.2"
   ]
  ],
  "Now the synchronous machine. Only the positive network has a source. Negative has just Z 2. Zero has the winding Z 0 g, plus 3 Z n for the neutral.": [
   [
    "the positive network",
    "fig:positive"
   ],
   [
    "a source",
    "fig:Ea"
   ],
   [
    "just Z 2",
    "fig:Z₂"
   ],
   [
    "the winding Z 0 g",
    "fig:Z₀g"
   ],
   [
    "3 Z n",
    "fig:3Zₙ"
   ]
  ],
  "Why 3 Z n? K V L from the terminal through the winding and the neutral impedance to ground.": [
   [
    "the winding",
    "Z0g"
   ],
   [
    "the neutral impedance",
    "Zn"
   ]
  ],
  "The bracket is the zero sequence impedance: Z 0 g plus 3 Z n.": [
   [
    "the zero sequence impedance",
    "Z0"
   ],
   [
    "Z 0 g plus 3 Z n",
    [
     "Z0g",
     "Zn"
    ]
   ]
  ],
  "3 times j 0.04 is j 0.12, so Z 0 is j 0.17 per unit.": [
   [
    "j 0.12",
    "0.12"
   ],
   [
    "Z 0",
    "Z0"
   ]
  ],
  "Check with I a 0 equal to 1: the two drops add up to j 0.17.": [
   [
    "I a 0 equal to 1",
    "Ia0"
   ],
   [
    "j 0.17",
    "0.17"
   ]
  ],
  "Transformers are simpler: the same leakage impedance in all three sequences. Only the zero sequence path depends on the winding connection. That is the next lesson.": [
   [
    "the same leakage impedance",
    "Zleakage"
   ]
  ],
  "Right: the neutral carries 3 I a 0, so the single phase zero network needs 3 Z n to give the same drop.": [
   [
    "3 I a 0",
    "Ia0"
   ],
   [
    "3 Z n",
    "Zn"
   ]
  ],
  "Right: one third of the sum, 0.3 amperes at 30 degrees.": [
   [
    "0.3 amperes",
    "0.3∠3"
   ]
  ],
  "For positive sequence, I b is a squared I a, and I c is a I a. Substitute them.": [
   [
    "I b is a squared I a",
    "Ib"
   ],
   [
    "I c is a I a",
    "Ic"
   ]
  ],
  "Every term ends in I a. Take it out as a common factor.": [
   [
    "ends in I a",
    "Ia"
   ]
  ],
  "Both mutual terms contain M. Take M out too.": [
   [
    "Take M out",
    "M"
   ]
  ],
  "a squared plus a is minus 1.": [
   [
    "minus 1",
    "1"
   ]
  ],
  "Zero sequence: all three currents are equal, I 0.": [
   [
    "I 0",
    "I0"
   ]
  ],
  "Take out I 0.": [
   [
    "I 0",
    "I0"
   ]
  ],
  "With numbers: Z is j 1.2 ohms and M is j 0.4 ohms.": [
   [
    "Z is j 1.2",
    "1.2"
   ],
   [
    "M is j 0.4",
    "0.4"
   ]
  ],
  "j 1.2 takes the place of Z.": [
   [
    "j 1.2",
    "1.2"
   ]
  ],
  "j 0.4 takes the place of M.": [
   [
    "j 0.4",
    "0.4"
   ]
  ],
  "j 1.2 for Z.": [
   [
    "j 1.2",
    "1.2"
   ]
  ],
  "j 0.4 for M, twice.": [
   [
    "j 0.4",
    "0.4"
   ]
  ],
  "The neutral carries all three zero sequence currents: I n is 3 I a 0.": [
   [
    "I n is 3 I a 0",
    "In"
   ]
  ],
  "Take out minus I a 0.": [
   [
    "minus I a 0",
    "Ia0"
   ]
  ],
  "With Z 0 g equal to j 0.05 and Z n equal to j 0.04 per unit.": [
   [
    "Z 0 g",
    "Z0g"
   ],
   [
    "Z n",
    "Zn"
   ]
  ],
  "j 0.05 for Z 0 g.": [
   [
    "j 0.05",
    "0.05"
   ]
  ],
  "j 0.04 for Z n.": [
   [
    "j 0.04",
    "0.04"
   ]
  ]
 },
 "ee-symmetrical/sequence-networks": {
  "To calculate a fault we need the three sequence networks of the whole system. The positive and negative networks copy the system element by element. The zero network does not, and transformers are the reason.": [
   [
    "The positive and negative networks",
    [
     "fig:positivesequence",
     "fig:negativesequence"
    ]
   ],
   [
    "The zero network",
    "fig:zerosequence"
   ],
   [
    "transformers",
    [
     "fig:T1",
     "fig:T2"
    ]
   ]
  ],
  "That gives these zero sequence equivalents. Yg to Yg: Z 0 in series from H to L, the only connection that passes zero sequence through.": [
   [
    "Yg to Yg",
    "fig:Yg–Yg"
   ]
  ],
  "Yg to delta: the grounded side sees Z 0 down to the reference, and the delta side is open. Delta to delta, or any ungrounded star: open.": [
   [
    "Yg to delta",
    "fig:Yg–Δ"
   ],
   [
    "Delta to delta",
    "fig:Δ–Δ"
   ],
   [
    "any ungrounded star",
    "fig:Y–Yg"
   ]
  ],
  "The recipe has three steps. Positive network with sources. Negative network: same shape, no sources. Zero network: machine branches with 3 Z n, and the transformers by the table.": [
   [
    "3 Z n",
    "Zn"
   ]
  ],
  "Here is our example: a generator grounded through X n, a delta to grounded star step up transformer, a line, a grounded star to delta step down transformer, and an ungrounded motor.": [
   [
    "a generator",
    "fig:G"
   ],
   [
    "through X n",
    "fig:Xn"
   ],
   [
    "step up transformer",
    "fig:T1"
   ],
   [
    "a line",
    "fig:line"
   ],
   [
    "step down transformer",
    "fig:T2"
   ],
   [
    "an ungrounded motor",
    "fig:M"
   ]
  ],
  "All values must be on one base, 50 M V A. Remember: base impedance is base voltage squared over base power.": [
   [
    "base impedance",
    "Zb"
   ],
   [
    "base voltage squared",
    "Ub"
   ],
   [
    "base power",
    "Sb"
   ]
  ],
  "How do we move a per unit value to a new base? Start from the fact that the ohms do not change.": [
   [
    "the ohms do not change",
    "ZΩ"
   ]
  ],
  "Dividing by a fraction means multiplying by its flip. So X new is X old, times S new over S old, times U old over U new, squared.": [
   [
    "X new is",
    "Xnew"
   ],
   [
    "X old",
    "Xold"
   ],
   [
    "S new over S old",
    [
     "Snew",
     "Sold"
    ]
   ],
   [
    "U old over U new",
    [
     "Uold",
     "Unew"
    ]
   ]
  ],
  "0.2 times 2 times 1 is 0.40 per unit.": [
   [
    "0.40 per unit",
    "0.40"
   ]
  ],
  "Check: both give 0.968 ohms. The reactance itself did not change, only its yardstick.": [
   [
    "0.968 ohms",
    "0.968"
   ]
  ],
  "Now the rest of the system. The generator values all double.": [
   [
    "The generator values all double",
    [
     "0.32",
     "0.10",
     "0.08"
    ]
   ]
  ],
  "The zero sequence branch of the generator is X 0 plus 3 X n: 0.10 plus 0.24, which is 0.34.": [
   [
    "X 0 plus 3 X n",
    [
     "X0",
     "Xn"
    ]
   ],
   [
    "0.34",
    "0.34"
   ]
  ],
  "T 1 is already rated 50 M V A, so it stays 0.10.": [
   [
    "T 1",
    "XT1"
   ],
   [
    "0.10",
    "0.10"
   ]
  ],
  "T 2 is rated 25 M V A, so 0.08 doubles to 0.16.": [
   [
    "T 2",
    "XT2"
   ],
   [
    "0.16",
    "0.16"
   ]
  ],
  "On the 110 kilovolt line the base impedance is 110 squared over 50, which is 242 ohms.": [
   [
    "the base impedance",
    "Zb"
   ],
   [
    "242 ohms",
    "242"
   ]
  ],
  "24.2 ohms over 242 is 0.10 per unit, and the zero sequence value is 2.5 times that, 0.25.": [
   [
    "24.2 ohms",
    "24.2"
   ],
   [
    "0.10 per unit",
    "0.10"
   ],
   [
    "the zero sequence value",
    "XL0"
   ]
  ],
  "The motor goes from 20 to 50 M V A: 0.2 times 2.5 is 0.50, and X 0 becomes 0.20.": [
   [
    "The motor",
    "XM1"
   ],
   [
    "0.50",
    "0.50"
   ],
   [
    "X 0 becomes 0.20",
    "XM0"
   ]
  ],
  "And here are the three networks. Positive: both sources, all reactances in a chain. Negative: the same chain with no sources, and the generator at 0.32.": [
   [
    "Positive",
    "fig:positivesequence"
   ],
   [
    "both sources",
    [
     "fig:EG",
     "fig:EM"
    ]
   ],
   [
    "Negative",
    "fig:negativesequence"
   ],
   [
    "the generator at 0.32",
    "fig:j0.32"
   ]
  ],
  "Zero: the generator is cut off by the delta of T 1. T 1 and T 2 connect their grounded star buses to the reference. Bus 4 floats, because T 2 has its delta there and the motor is ungrounded.": [
   [
    "Zero",
    "fig:zerosequence"
   ],
   [
    "the delta of T 1",
    "fig:T1"
   ],
   [
    "T 1 and T 2",
    [
     "fig:T1",
     "fig:T2"
    ]
   ],
   [
    "Bus 4 floats",
    "fig:Mfloats"
   ]
  ],
  "Right: the grounded side sees Z 0 to the reference, and the delta side is open.": [
   [
    "Z 0",
    "Z0"
   ]
  ],
  "To sum up: one base for everything, 3 Z n in the zero network, and the transformer connections decide where zero sequence current can flow.": [
   [
    "3 Z n",
    "Zn"
   ]
  ],
  "Divide both sides by the new base impedance.": [
   [
    "the new base impedance",
    "Zbnew"
   ]
  ],
  "Z b new leaves the right side and goes underneath the left.": [
   [
    "Z b new",
    "Zbnew"
   ]
  ],
  "X new crosses to the left side.": [
   [
    "X new",
    "Xnew"
   ]
  ],
  "U old squared over S old replaces Z b old.": [
   [
    "U old squared over S old",
    [
     "Uold",
     "Sold"
    ]
   ],
   [
    "Z b old",
    "Zbold"
   ]
  ],
  "U new squared over S new replaces Z b new.": [
   [
    "U new squared over S new",
    [
     "Unew",
     "Snew"
    ]
   ],
   [
    "Z b new",
    "Zbnew"
   ]
  ],
  "The generator: X double dash is 0.2 on its own 25 M V A. Move it to 50 M V A.": [
   [
    "0.2",
    "0.2"
   ],
   [
    "25 M V A",
    "25"
   ],
   [
    "50 M V A",
    "50"
   ]
  ],
  "0.2 for X old.": [
   [
    "0.2",
    "0.2"
   ]
  ],
  "50 for S new.": [
   [
    "50",
    "50"
   ]
  ],
  "25 for S old.": [
   [
    "25",
    "25"
   ]
  ],
  "And 11 kilovolts, the same on both bases.": [
   [
    "11 kilovolts",
    "11"
   ]
  ]
 },
 "ee-symmetrical/lg-fault": {
  "Seventy percent of faults are a single line touching ground. This lesson turns everything so far into one formula for that fault current.": [
   [
    "one formula for that fault current",
    "Ia"
   ]
  ],
  "Seen from the fault point F, each sequence network is a Thevenin equivalent. Only the positive network has a source, the pre fault voltage E.": [
   [
    "the pre fault voltage E",
    "E"
   ]
  ],
  "The fault conditions: phases b and c carry no current, and phase a sits on the fault impedance.": [
   [
    "phases b and c carry no current",
    [
     "Ib",
     "Ic"
    ]
   ],
   [
    "the fault impedance",
    "Zf"
   ]
  ],
  "Zero times a is zero, so I a 1 is one third of I a.": [
   [
    "I a 1",
    "Ia1"
   ],
   [
    "of I a",
    "Ia"
   ]
  ],
  "I a 2 and I a 0 give exactly the same. All three sequence currents are equal, so the three networks must be in series.": [
   [
    "I a 2 and I a 0",
    [
     "Ia2",
     "Ia0"
    ]
   ]
  ],
  "Now the voltage. Phase a voltage is the sum of its three sequence voltages, and it equals Z f times I a.": [
   [
    "Phase a voltage",
    "Va"
   ],
   [
    "three sequence voltages",
    [
     "Va1",
     "Va2",
     "Va0"
    ]
   ],
   [
    "Z f times I a",
    [
     "Zf",
     "Ia"
    ]
   ]
  ],
  "And the fault current is three times that.": [
   [
    "the fault current",
    "Ia"
   ]
  ],
  "Here is the picture: the three networks in series with 3 Z f, one current through all of them.": [
   [
    "with 3 Z f",
    "fig:3Zf"
   ],
   [
    "one current",
    "fig:Ia1"
   ]
  ],
  "Add the real parts and the imaginary parts: 0.9215 plus j 3.4123.": [
   [
    "0.9215",
    "0.9215"
   ],
   [
    "j 3.4123",
    "3.4123"
   ]
  ],
  "In polar form that is 3.5345 at 74.89 degrees.": [
   [
    "3.5345",
    "3.5345∠74.8"
   ]
  ],
  "1 divided by it: 0.2829 at minus 74.89 degrees per unit.": [
   [
    "0.2829",
    "0.2829∠"
   ]
  ],
  "Times 3: the fault current is 0.849 per unit at minus 74.89 degrees, the lecture result.": [
   [
    "the fault current",
    "Ia"
   ],
   [
    "0.849",
    "0.8488∠"
   ]
  ],
  "Check: the total impedance times I a 1 gives back 1 at 0 degrees.": [
   [
    "the total impedance",
    "3.5345∠74.8"
   ],
   [
    "I a 1",
    "Ia1"
   ]
  ],
  "Now a full example from a one line diagram, the type of Exercise 4.2. A generator, a line, a Yg to Yg transformer, another line, and the fault at node 4.": [
   [
    "A generator",
    "fig:G"
   ],
   [
    "a line",
    "fig:line#1"
   ],
   [
    "a Yg to Yg transformer",
    "fig:Yg–Yg"
   ],
   [
    "another line",
    "fig:line#2"
   ],
   [
    "the fault at node 4",
    "fig:LG"
   ]
  ],
  "Positive network: with the source shorted, everything is one series chain. 0.15 plus 0.20 plus 0.10 plus 0.10 is j 0.55.": [
   [
    "Positive network",
    "Z1"
   ],
   [
    "j 0.55",
    "0.55"
   ]
  ],
  "Negative: only the generator changes, so j 0.50.": [
   [
    "Negative",
    "Z2"
   ],
   [
    "the generator changes",
    "XG2"
   ],
   [
    "j 0.50",
    "0.50"
   ]
  ],
  "Zero: the generator is solidly grounded and Yg to Yg passes, so all four zero sequence values add: j 0.95.": [
   [
    "Zero",
    "Z0"
   ],
   [
    "all four zero sequence values",
    [
     "XG0",
     "XL120",
     "XT",
     "XL340"
    ]
   ],
   [
    "j 0.95",
    "0.95"
   ]
  ],
  "The sum is j 2. One over j 2 is minus j 0.5 per unit.": [
   [
    "minus j 0.5",
    "0.5"
   ]
  ],
  "Times 3: the fault current is 1.5 per unit.": [
   [
    "the fault current",
    "Ia"
   ],
   [
    "1.5 per unit",
    "1.5"
   ]
  ],
  "The base current at 110 kilovolts and 100 M V A is 525 amperes.": [
   [
    "The base current",
    "Ibase"
   ],
   [
    "525 amperes",
    "525"
   ]
  ],
  "So the fault current is about 787 amperes.": [
   [
    "787 amperes",
    "787"
   ]
  ],
  "Check: the three sequence voltages add up to zero. A bolted fault holds phase a at zero volts.": [
   [
    "holds phase a",
    "Va"
   ]
  ],
  "Right: the loop carries I a 1, but the fault impedance carries three times that.": [
   [
    "the loop carries I a 1",
    "Ia1"
   ],
   [
    "the fault impedance",
    "Zf"
   ]
  ],
  "To sum up: three Thevenin impedances in series with 3 Z f, and the fault current is three times the sequence current.": [
   [
    "three Thevenin impedances",
    [
     "Z1",
     "Z2",
     "Z0"
    ]
   ],
   [
    "3 Z f",
    "Zf"
   ],
   [
    "the fault current",
    "Ia"
   ],
   [
    "the sequence current",
    [
     "Ia1",
     "Ia2",
     "Ia0"
    ]
   ]
  ],
  "Put I b equals zero and I c equals zero into the formula for I a 1.": [
   [
    "I b equals zero",
    "Ib"
   ],
   [
    "I c equals zero",
    "Ic"
   ],
   [
    "I a 1",
    "Ia1"
   ]
  ],
  "I a is 3 I a 1. Substitute it. This is where the 3 Z f comes from.": [
   [
    "I a is",
    "Ia"
   ],
   [
    "3 I a 1",
    "Ia1"
   ],
   [
    "the 3 Z f",
    "Zf"
   ]
  ],
  "Replace each sequence voltage by its Thevenin equivalent.": [
   [
    "each sequence voltage",
    [
     "Va1",
     "Va2",
     "Va0"
    ]
   ]
  ],
  "E minus Z 1 I a 1 replaces V a 1.": [
   [
    "V a 1",
    "Va1"
   ]
  ],
  "Minus Z 2 I a 1 replaces V a 2.": [
   [
    "V a 2",
    "Va2"
   ]
  ],
  "Minus Z 0 I a 1 replaces V a 0.": [
   [
    "V a 0",
    "Va0"
   ]
  ],
  "Every term on the right ends in I a 1. Take it out.": [
   [
    "ends in I a 1",
    "Ia1"
   ]
  ],
  "The bracket leaves the right side and goes underneath E.": [
   [
    "underneath E",
    "E"
   ]
  ],
  "Read it from right to left: I a 1 is E over Z 1 plus Z 2 plus Z 0 plus 3 Z f.": [
   [
    "I a 1 is",
    "Ia1"
   ],
   [
    "E over",
    "E"
   ],
   [
    "Z 1 plus Z 2 plus Z 0",
    [
     "Z1",
     "Z2",
     "Z0"
    ]
   ],
   [
    "3 Z f",
    "Zf"
   ]
  ],
  "The lecture example, at node 4. Put in the three Thevenin impedances, with Z f equal to zero.": [
   [
    "Z f equal to zero",
    "Zf"
   ]
  ],
  "Z 1 goes in first.": [
   [
    "Z 1",
    "Z1"
   ]
  ],
  "Then Z 2.": [
   [
    "Z 2",
    "Z2"
   ]
  ],
  "Then Z 0.": [
   [
    "Z 0",
    "Z0"
   ]
  ],
  "And zero for the fault impedance.": [
   [
    "the fault impedance",
    "Zf"
   ]
  ],
  "j 0.55 for Z 1.": [
   [
    "Z 1",
    "Z1"
   ]
  ],
  "j 0.50 for Z 2.": [
   [
    "Z 2",
    "Z2"
   ]
  ],
  "j 0.95 for Z 0.": [
   [
    "Z 0",
    "Z0"
   ]
  ]
 }
};
