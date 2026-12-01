// Pre-scripted lecture highlights for ee-control (format: js/content/cues.js).
export default {
 "ee-control/closed-loop": {
  "A converter on its own drifts: the input voltage changes, the load changes, components age. A controller C watches the output Y and corrects it. This lesson shows what closing the loop does, and what a simple P controller cannot do.": [
   [
    "what closing the loop does",
    "@write:2"
   ],
   [
    "cannot do",
    "@done:2"
   ]
  ],
  "Here is the loop. The error e is the reference y ref minus the measured output y. The controller C turns the error e into a command u, and the system G turns that command into the output y.": [
   [
    "The error",
    "fig:e"
   ],
   [
    "the reference",
    "fig:yref"
   ],
   [
    "measured output",
    "fig:y"
   ],
   [
    "controller C",
    "fig:C(s)"
   ],
   [
    "into a command",
    "fig:u"
   ],
   [
    "system G",
    "fig:G(s)"
   ],
   [
    "Here is the loop",
    "@draw"
   ]
  ],
  "This is the step response with a P controller on the system G, 2 over s plus 1. With the proportional gain K p equal to 1, the output y settles at only two thirds of the reference y ref.": [
   [
    "P controller",
    "fig:controller"
   ],
   [
    "the system",
    "fig:system"
   ],
   [
    "the proportional gain",
    "Kp"
   ]
  ],
  "Turn the proportional gain K p up to 5. The output y gets faster and closer to the reference y ref.": [
   [
    "the proportional gain",
    "Kp"
   ]
  ],
  "A proportional gain K p of 20: closer still, but look carefully. The output y never quite reaches 1. That gap is the steady-state error, e of infinity.": [
   [
    "A proportional gain K p of 20",
    "Kp"
   ]
  ],
  "Some names first. The product of the controller C and the plant G is the loop gain L. The closed-loop transfer function G c l is the output Y divided by the reference Y ref.": [
   [
    "the controller C and the plant G",
    "CG"
   ],
   [
    "loop gain",
    "L"
   ],
   [
    "closed-loop transfer function",
    "Gcl"
   ],
   [
    "output Y divided by the reference Y ref",
    [
     "Y",
     "Yref"
    ]
   ],
   [
    "The product",
    "@write:2"
   ],
   [
    "is the output",
    "@done:2"
   ]
  ],
  "Let us derive it. The output Y is the error E times the loop gain C G, and the error E is the reference Y ref minus the output Y. Substitute.": [
   [
    "The output",
    "Y#1"
   ],
   [
    "the error E times",
    "E#1"
   ],
   [
    "the error E is",
    "E#2"
   ],
   [
    "the reference",
    "Yref"
   ],
   [
    "minus the output",
    "Y#2"
   ],
   [
    "derive it",
    "@done:1"
   ],
   [
    "The output",
    "@write:2"
   ],
   [
    "Y ref minus",
    "@done:2"
   ]
  ],
  "Multiply the loop gain C G into the bracket.": [
   [
    "the loop gain",
    "CG"
   ]
  ],
  "Add the output Y times the loop gain C G to both sides, to collect every output term on the left.": [
   [
    "the output Y times the loop gain C G",
    "Y CG"
   ]
  ],
  "Both terms on the left contain the output Y. Take the output Y out as a common factor.": [
   [
    "contain the output",
    "Y"
   ]
  ],
  "Divide both sides by the reference Y ref, to form the ratio.": [
   [
    "the reference",
    "Yref"
   ]
  ],
  "Divide both sides by 1 plus the loop gain C G.": [
   [
    "1 plus the loop gain",
    "1 CG"
   ]
  ],
  "The closed-loop transfer function G c l is the loop gain C G, divided by 1 plus that loop gain. When the loop gain C G is large, this is close to 1: the output Y follows the reference Y ref.": [
   [
    "closed-loop transfer function",
    "Gcl"
   ],
   [
    "When the loop gain C G is large",
    "CG"
   ],
   [
    "When the loop gain",
    "@write"
   ],
   [
    "the output Y follows",
    "@done:1"
   ]
  ],
  "With numbers: the proportional gain K p is 4, and the plant G is 2 over s plus 1. Substitute both.": [
   [
    "proportional gain K p is 4",
    "4"
   ],
   [
    "plant G is 2",
    "2"
   ],
   [
    "proportional gain K p is 4",
    "@done:1"
   ],
   [
    "Substitute both",
    "@done"
   ]
  ],
  "4 times 2 is 8.": [
   [
    "is 8",
    "8"
   ]
  ],
  "1 plus 8 is 9, so the closed loop G c l is 8 over s plus 9.": [
   [
    "is 9",
    "9"
   ],
   [
    "the closed loop",
    "Gcl"
   ]
  ],
  "Its D C gain, G c l of 0, is 8 over 9, about 0.89, and its pole sits at minus 9. Nine times faster than the plant G alone, but 11 percent short of the reference Y ref.": [
   [
    "D C gain",
    "Gcl"
   ],
   [
    "about 0.89",
    "0.889"
   ]
  ],
  "Check: the controller C times the D C gain of the plant, G of 0, is 8, and 8 over 1 plus 8 is 8 over 9. Same answer.": [
   [
    "Same answer",
    "✓"
   ]
  ],
  "Where the output y ends up is a job for the final value theorem: the final value of the output, y of infinity, is the limit, as s goes to zero, of s times the Laplace transform of the output, Y of s.": [
   [
    "the final value of the output",
    "y ∞"
   ],
   [
    "s times the Laplace transform of the output",
    "s Y"
   ],
   [
    "final value theorem",
    "@write"
   ],
   [
    "theorem",
    "@done:1"
   ],
   [
    "the Laplace transform of the output",
    "@done:2"
   ]
  ],
  "Apply it. For a unit step reference Y ref, the output Y is the closed-loop transfer function G c l, times 1 over s.": [
   [
    "the closed-loop transfer function",
    "Gcl"
   ],
   [
    "For a",
    "@done:1"
   ],
   [
    "transfer function",
    "@done:2"
   ]
  ],
  "The s and the 1 over s cancel. What is left is the closed-loop transfer function at s equal to zero, G c l of 0: the D C gain.": [
   [
    "the closed-loop transfer function at s equal to zero",
    "Gcl"
   ]
  ],
  "With a P controller, that D C gain G c l of 0 is the D C loop gain K p K, divided by 1 plus that loop gain. The D C loop gain K p K is the proportional gain K p times the plant gain K, which is the plant G at s equal to 0.": [
   [
    "the D C loop gain K p K, divided",
    "Kp K"
   ],
   [
    "the plant gain K",
    "K"
   ]
  ],
  "The error e of infinity is 1 minus the final output y of infinity.": [
   [
    "The error",
    "e"
   ],
   [
    "the final output",
    "y ∞#1"
   ]
  ],
  "To subtract, write 1 as 1 plus the D C loop gain K p K, divided by 1 plus that loop gain.": [
   [
    "write 1",
    "1#1"
   ]
  ],
  "Plus the D C loop gain K p K and minus that loop gain cancel. The error e of infinity is 1 divided by 1 plus the D C loop gain K p K. It is never zero for a finite proportional gain K p.": [
   [
    "The error e of infinity is",
    "e"
   ]
  ],
  "Now design with it: what proportional gain K p gives a 5 percent error e of infinity when the plant gain K is 2?": [
   [
    "what proportional gain",
    "Kp"
   ],
   [
    "5 percent error",
    "0.05"
   ],
   [
    "plant gain K is 2",
    "2"
   ],
   [
    "what proportional gain",
    "@done:1"
   ],
   [
    "e of infinity when",
    "@done:2"
   ],
   [
    "gain K is 2",
    "@done"
   ]
  ],
  "Multiply both sides by 1 plus 2 times the proportional gain K p, to get that gain out of the denominator.": [
   [
    "1 plus 2 times the proportional gain",
    "1 2 Kp"
   ]
  ],
  "Divide both sides by 0.05. 1 over 0.05 is 20.": [
   [
    "is 20",
    "20"
   ]
  ],
  "Divide both sides by 2. The proportional gain K p is 9.5.": [
   [
    "proportional gain K p is 9.5",
    "9.5"
   ]
  ],
  "Check: 1 over 1 plus 2 times 9.5 is 1 over 20, exactly 5 percent.": [
   [
    "exactly 5 percent",
    "0.05"
   ]
  ],
  "To sum up: the closed loop G c l is the loop gain C G, divided by 1 plus that loop gain. A P controller leaves the error e of infinity, 1 divided by 1 plus the D C loop gain K p K.": [
   [
    "the closed loop",
    "Gcl"
   ],
   [
    "the error",
    "e"
   ],
   [
    "the closed loop",
    "@done:1"
   ],
   [
    "the D C loop gain",
    "@done:2"
   ]
  ]
 },
 "ee-control/pid": {
  "The P controller left an error e of infinity that no amount of proportional gain K p could remove. One extra term fixes that: the integrator. Add a derivative term too, and you have the PID controller, the workhorse of industry.": [
   [
    "left an error",
    "@done:1"
   ],
   [
    "the integrator",
    "@done:2"
   ]
  ],
  "With the proportional gain K p equal to 1, P alone stops at one half. PI climbs all the way to the reference Y ref.": [
   [
    "the proportional gain",
    "Kp"
   ],
   [
    "PI climbs",
    "@done:1"
   ]
  ],
  "Raise the proportional gain K p to 8. P gets closer, but the gap is still there. PI is faster and still exact.": [
   [
    "the proportional gain",
    "Kp"
   ]
  ],
  "The PID controller C adds three paths: the proportional gain K p times the error E, the integral gain K i over s times the error, and the derivative gain K d times s times the error.": [
   [
    "the proportional gain K p times",
    "Kp"
   ],
   [
    "the integral gain K i over s",
    "Ki"
   ],
   [
    "the derivative gain",
    "Kd"
   ],
   [
    "controller C adds",
    "@done:1"
   ],
   [
    "the integral gain K i over s",
    "@done:2"
   ]
  ],
  "P acts on the error E now. I acts on the accumulated area of the error E, and removes the steady-state error e of infinity. D acts on the rate of change of the error E: it reacts fast and damps.": [
   [
    "P acts",
    "Kp"
   ],
   [
    "I acts",
    "Ki"
   ],
   [
    "D acts",
    "Kd"
   ]
  ],
  "Why does the integrator remove the steady-state error e of infinity? Start from the error E: the reference Y ref minus the output Y, and the output Y is the closed-loop transfer function G c l times the reference Y ref.": [
   [
    "Start from the error",
    "E"
   ],
   [
    "reference Y ref minus",
    "Yref#1"
   ],
   [
    "minus the output Y",
    "Y#1"
   ],
   [
    "the output Y is",
    "Y#2"
   ],
   [
    "Start from",
    "@done:1"
   ],
   [
    "times the reference Y ref",
    "@done:2"
   ]
  ],
  "Take out the common factor, the reference Y ref.": [
   [
    "the reference",
    "Yref"
   ]
  ],
  "Write 1 as 1 plus the loop gain C G, over 1 plus that loop gain, to get a common denominator.": [
   [
    "Write 1",
    "1#1"
   ]
  ],
  "The loop gain C G minus that loop gain cancels. The error E is the reference Y ref, times 1 divided by 1 plus the loop gain C G. Remember this factor: it is the sensitivity function S.": [
   [
    "this factor",
    "1 CG"
   ]
  ],
  "Now insert a PI controller C: the proportional gain K p plus the integral gain K i over s.": [
   [
    "the proportional gain K p plus the integral gain K i",
    [
     "Kp",
     "Ki"
    ]
   ]
  ],
  "Multiply the top and the bottom by s, to clear the integral gain K i over s.": [
   [
    "the integral gain K i over s",
    "Ki"
   ]
  ],
  "Let s go to zero. The top becomes 0, the bottom becomes the integral gain K i times the D C gain of the plant, G of 0, which is not zero. So the steady-state error e of infinity is 0.": [
   [
    "the integral gain K i times",
    "Ki"
   ]
  ],
  "With numbers: the proportional gain K p is 2, the integral gain K i is 4 per second, and the plant G is 2 over s plus 1.": [
   [
    "proportional gain K p is 2",
    "Kp"
   ],
   [
    "integral gain K i is 4",
    "Ki"
   ],
   [
    "the plant G is",
    "G"
   ],
   [
    "proportional gain K p is 2",
    "@done:1"
   ],
   [
    "and the plant",
    "@done:2"
   ],
   [
    "plus 1",
    "@done:3"
   ]
  ],
  "Without the integrator, the same proportional gain K p would leave 1 over 1 plus 4: a 20 percent error, e P of infinity.": [
   [
    "20 percent error",
    "0.2"
   ]
  ],
  "So the output y of infinity settles at exactly 1, the reference Y ref.": [
   [
    "the output y of infinity settles",
    "y ∞"
   ]
  ],
  "How do we choose the three gains? Ziegler and Nichols proposed an experiment. Raise the proportional gain K p alone until the loop oscillates steadily. Note that gain, the ultimate gain K u, and the oscillation period T u.": [
   [
    "Raise the proportional gain K p alone",
    "Kp"
   ],
   [
    "the ultimate gain",
    "Ku"
   ],
   [
    "oscillation period",
    "Tu"
   ],
   [
    "Ziegler and Nichols",
    "@write:1"
   ],
   [
    "Nichols proposed",
    "@done:1"
   ],
   [
    "Note that gain",
    "@done:2"
   ]
  ],
  "Then the proportional gain K p is 0.6 times the ultimate gain K u. The integral gain K i is 1.2 times the ultimate gain K u, divided by the period T u. The derivative gain K d is 0.075 times the ultimate gain K u times the period T u. Tyreus and Luyben use smaller numbers, for a calmer loop.": [
   [
    "proportional gain K p is",
    "Kp"
   ],
   [
    "integral gain K i is",
    "Ki"
   ],
   [
    "derivative gain K d is",
    "Kd"
   ],
   [
    "0.075",
    "@done:1"
   ],
   [
    "Tyreus and Luyben",
    "@write:2"
   ],
   [
    "calmer loop",
    "@done:2"
   ]
  ],
  "Example: the ultimate gain K u is 40, and the period T u is half a second. The proportional gain K p is 0.6 times 40.": [
   [
    "proportional gain K p is",
    "Kp"
   ],
   [
    "proportional gain K p is",
    "@done:1"
   ],
   [
    "times 40",
    "@done:2"
   ]
  ],
  "The integral gain K i is 1.2 times the ultimate gain K u, divided by the period T u.": [
   [
    "integral gain K i is",
    "Ki"
   ]
  ],
  "And 0.5 underneath: 48 over 0.5 is 96.": [
   [
    "is 96",
    "96"
   ]
  ],
  "The derivative gain K d is 0.075 times the ultimate gain K u times the period T u.": [
   [
    "derivative gain K d is",
    "Kd"
   ]
  ],
  "And 0.5 for the period T u: the derivative gain K d is 1.5 seconds.": [
   [
    "derivative gain K d is 1.5",
    "1.5"
   ]
  ],
  "So the controller C is 24, plus 96 over s, plus 1.5 s. Over the common denominator s, that is the form on the slide.": [
   [
    "the controller C is",
    "C"
   ]
  ],
  "Tyreus Luyben gives 18, 16 and 1.4. Much less integral action.": [
   [
    "18",
    "18"
   ],
   [
    "16",
    "16"
   ],
   [
    "1.4",
    "1.4"
   ]
  ],
  "A quick check: in Ziegler Nichols, the proportional gain K p divided by the integral gain K i is always the period T u over 2. The derivative gain K d divided by the proportional gain K p is the period T u over 8. Both hold.": [
   [
    "Both hold",
    "✓"
   ]
  ],
  "Your turn: tune a loop from a measured ultimate gain K u and oscillation period T u.": [
   [
    "ultimate gain",
    "Ku"
   ],
   [
    "oscillation period",
    "Tu"
   ]
  ],
  "To sum up: the integrator removes the steady-state error e of infinity, and Ziegler Nichols turns one experiment into three gains: K p, K i and K d.": [
   [
    "integrator removes",
    "Ki"
   ],
   [
    "three gains",
    [
     "Kp",
     "Ki",
     "Kd"
    ]
   ],
   [
    "up",
    "@done:1"
   ],
   [
    "three gains",
    "@done:2"
   ]
  ]
 },
 "ee-control/margins": {
  "More loop gain L makes a loop faster and more accurate, until it starts to oscillate. Gain margin G M and phase margin P M tell you how far you are from that edge.": [
   [
    "Gain margin",
    "@write:2"
   ],
   [
    "that edge",
    "@done:2"
   ]
  ],
  "The phase of L crosses minus 180 degrees at the dashed line: the phase crossover frequency omega 180 is the square root of 3, about 1.73 radians per second. The phase of L does not depend on the gain K.": [
   [
    "the phase crossover frequency",
    "ω180"
   ],
   [
    "about 1.73",
    "1.73"
   ],
   [
    "crosses minus 180",
    "@write"
   ],
   [
    "The phase of L does not",
    "@done:1"
   ]
  ],
  "Now the magnitude of L in decibels. With the gain K equal to 4, it is well below 0 decibels at the dashed line. That gap is the gain margin G M, about 6 decibels.": [
   [
    "the gain K equal to 4",
    "K"
   ]
  ],
  "Raise the gain K to 8. The magnitude of L touches 0 decibels exactly where its phase is minus 180 degrees. The gain margin G M is gone: the closed loop oscillates.": [
   [
    "Raise the gain",
    "K"
   ]
  ],
  "Lower the gain K to 2. Now the gain margin G M is 12 decibels.": [
   [
    "Lower the gain",
    "K"
   ]
  ],
  "The rule: the closed loop fails where the loop gain L equals minus 1, magnitude 1 and phase minus 180 degrees together. Gain margin G M is measured at the phase crossover omega 180, phase margin P M at the gain crossover omega c.": [
   [
    "L equals minus 1",
    "L"
   ],
   [
    "L equals minus 1",
    "@write:2"
   ],
   [
    "together",
    "@done:2"
   ],
   [
    "Gain margin G M is measured",
    "@write:3"
   ],
   [
    "gain crossover",
    "@done:3"
   ]
  ],
  "One prerequisite: the size of 1 plus j omega is the square root of 1 plus omega squared, and its angle is arc tan omega. Raise it to the power 3, and the size is cubed while the angle triples.": [
   [
    "1 plus j omega",
    "@write:2"
   ],
   [
    "Raise it",
    "@done:2"
   ],
   [
    "angle triples",
    "@done:3"
   ]
  ],
  "Let us derive the margins. First put s equal to j omega.": [
   [
    "put s",
    "s"
   ],
   [
    "First put",
    "@done:1"
   ],
   [
    "j omega",
    "@done:2"
   ]
  ],
  "The phase crossover omega 180: set the phase of L equal to minus 180 degrees.": [
   [
    "phase crossover",
    "ω180"
   ]
  ],
  "Divide both sides by minus 3. The arc tan of the phase crossover frequency omega 180 is 60 degrees.": [
   [
    "the phase crossover frequency",
    "ω180"
   ]
  ],
  "Take the tangent of both sides. The phase crossover frequency omega 180 is tan 60 degrees, the square root of 3 radians per second.": [
   [
    "The phase crossover frequency omega 180 is",
    "ω180"
   ]
  ],
  "The magnitude of L there: the phase crossover frequency omega 180 squared is 3, so the bottom is 4 to the power 3 over 2, which is 8.": [
   [
    "which is 8",
    "8"
   ]
  ],
  "So the gain margin G M is 20 times the base 10 logarithm of 8 over the gain K. The margin G M reaches zero at a gain K of 8: that is the ultimate gain K u of Ziegler and Nichols. The oscillation period T u is 2 pi over the square root of 3, about 3.6 seconds.": [
   [
    "gain margin",
    "GM"
   ],
   [
    "ultimate gain",
    "Ku"
   ],
   [
    "oscillation period",
    "Tu"
   ]
  ],
  "With a gain K of 4, the gain margin G M: 20 times the base 10 logarithm of 2 is about 6 decibels.": [
   [
    "about 6 decibels",
    "6.02"
   ],
   [
    "20 times the base 10",
    "@done:2"
   ],
   [
    "is about",
    "@done:3"
   ]
  ],
  "4 to the power 2 over 3 is about 2.52.": [
   [
    "about 2.52",
    "2.520"
   ]
  ],
  "Take the square root: the gain crossover frequency omega c is about 1.23 radians per second.": [
   [
    "the gain crossover frequency",
    "ωc"
   ]
  ],
  "The phase margin P M is 180 minus 153: about 27 degrees. Small: expect overshoot and ringing.": [
   [
    "phase margin",
    "PM"
   ]
  ],
  "Check: at the gain crossover frequency omega c, the magnitude of L is 4 over 2.52 to the power 1.5, which is 1.": [
   [
    "which is 1",
    "✓"
   ]
  ],
  "In practice, a converter loop is shaped step by step: an integrator, two left half plane zeros to lift the phase, and a gain that puts the crossover frequency f c near a tenth of the switching frequency f s w. The buck converter of the lecture ends up with this PID controller C.": [
   [
    "switching frequency",
    "fsw"
   ],
   [
    "an integrator",
    "@write:3"
   ],
   [
    "switching frequency",
    "@done:3"
   ]
  ],
  "And the sensitivity function S, 1 divided by 1 plus the loop gain C G, says what feedback does to disturbances. Where the size of S is below 1, it reduces them; above 1, it amplifies them.": [
   [
    "sensitivity function",
    "S"
   ],
   [
    "reduces them",
    "reduces"
   ],
   [
    "amplifies them",
    "amplifies"
   ],
   [
    "amplifies them",
    "@done:1"
   ]
  ],
  "Right: the sensitivity S is 1 over 1 minus 0.5, which is 2. Feedback doubles that disturbance.": [
   [
    "minus 0.5",
    "0.5"
   ]
  ],
  "To sum up: read the gain margin G M at minus 180 degrees, the phase margin P M at 0 decibels, and keep the peak of the sensitivity S small.": [
   [
    "gain margin",
    "GM"
   ],
   [
    "phase margin",
    "PM"
   ],
   [
    "sensitivity",
    "S"
   ],
   [
    "read the",
    "@done:1"
   ],
   [
    "the sensitivity",
    "@done:2"
   ]
  ]
 }
};
