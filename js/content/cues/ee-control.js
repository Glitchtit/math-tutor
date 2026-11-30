// Pre-scripted lecture highlights for ee-control (format: js/content/cues.js).
export default {
 "ee-control/closed-loop": {
  "A converter on its own drifts: the input voltage changes, the load changes, components age. A controller watches the output and corrects it. This lesson shows what closing the loop does, and what a simple P controller cannot do.": [
   [
    "what closing the loop does",
    "@write:2"
   ],
   [
    "cannot do",
    "@done:2"
   ]
  ],
  "Here is the loop. The error is the reference minus the measured output. The controller C turns the error into a command, and the system G turns the command into the output.": [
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
  "This is the step response with a P controller on the system 2 over s plus 1. With K p equal to 1 the output settles at only two thirds of the reference.": [
   [
    "P controller",
    "fig:controller"
   ],
   [
    "the system",
    "fig:system"
   ],
   [
    "K p",
    "Kp"
   ]
  ],
  "Turn K p up to 5. The output gets faster and closer to the reference.": [
   [
    "K p",
    "Kp"
   ]
  ],
  "K p equal to 20: closer still, but look carefully. It never quite reaches 1. That gap is the steady-state error.": [
   [
    "K p",
    "Kp"
   ]
  ],
  "Some names first. The product C G is the loop gain. The closed-loop transfer function is the output over the reference.": [
   [
    "C G",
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
    "output over the reference",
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
  "Let us derive it. The output is the error times C G, and the error is the reference minus the output. Substitute.": [
   [
    "The output",
    "Y#1"
   ],
   [
    "the error times",
    "E#1"
   ],
   [
    "the error is",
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
    "reference minus",
    "@done:2"
   ]
  ],
  "Multiply C G into the bracket.": [
   [
    "C G",
    "CG"
   ]
  ],
  "Add Y times C G to both sides, to collect every Y on the left.": [
   [
    "Y times C G",
    "Y CG"
   ]
  ],
  "Both terms on the left contain Y. Take it out as a common factor.": [
   [
    "contain Y",
    "Y"
   ]
  ],
  "Divide both sides by Y ref, to form the ratio.": [
   [
    "Y ref",
    "Yref"
   ]
  ],
  "Divide both sides by 1 plus C G.": [
   [
    "1 plus C G",
    "1 CG"
   ]
  ],
  "The closed-loop transfer function is C G over 1 plus C G. When C G is large, this is close to 1: the output follows the reference.": [
   [
    "closed-loop transfer function",
    "Gcl"
   ],
   [
    "When C G is large",
    "CG"
   ],
   [
    "When C G",
    "@write"
   ],
   [
    "the output follows",
    "@done:1"
   ]
  ],
  "With numbers: K p is 4 and G is 2 over s plus 1. Substitute both.": [
   [
    "K p is 4",
    "4"
   ],
   [
    "G is 2",
    "2"
   ],
   [
    "K p is 4",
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
  "1 plus 8 is 9, so the closed loop is 8 over s plus 9.": [
   [
    "is 9",
    "9"
   ],
   [
    "the closed loop",
    "Gcl"
   ]
  ],
  "Its D C gain is 8 over 9, about 0.89, and its pole sits at minus 9. Nine times faster than the plant alone, but 11 percent short of the reference.": [
   [
    "D C gain",
    "Gcl"
   ],
   [
    "about 0.89",
    "0.889"
   ]
  ],
  "Check: C times G of 0 is 8, and 8 over 1 plus 8 is 8 over 9. Same answer.": [
   [
    "Same answer",
    "✓"
   ]
  ],
  "Where the output ends up is a job for the final value theorem: y of infinity is the limit, as s goes to zero, of s times Y of s.": [
   [
    "y of infinity",
    "y ∞"
   ],
   [
    "s times Y of s",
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
    "times Y of s",
    "@done:2"
   ]
  ],
  "Apply it. For a unit step reference, Y of s is G c l of s, times 1 over s.": [
   [
    "G c l",
    "Gcl"
   ],
   [
    "For a",
    "@done:1"
   ],
   [
    "l of s",
    "@done:2"
   ]
  ],
  "The s and the 1 over s cancel. What is left is G c l at s equal to zero: the D C gain.": [
   [
    "G c l at s equal to zero",
    "Gcl"
   ]
  ],
  "With a P controller, that D C gain is K p K over 1 plus K p K, where K is the plant gain G of 0.": [
   [
    "K p K over",
    "Kp K"
   ],
   [
    "K is the plant gain",
    "K"
   ]
  ],
  "The error is 1 minus the final output.": [
   [
    "The error",
    "e"
   ],
   [
    "the final output",
    "y ∞#1"
   ]
  ],
  "To subtract, write 1 as 1 plus K p K, over 1 plus K p K.": [
   [
    "write 1",
    "1#1"
   ]
  ],
  "Plus K p K and minus K p K cancel. The error is 1 over 1 plus K p K: never zero for a finite gain.": [
   [
    "The error is",
    "e"
   ]
  ],
  "Now design with it: what K p gives a 5 percent error when the plant gain is 2?": [
   [
    "what K p",
    "Kp"
   ],
   [
    "5 percent error",
    "0.05"
   ],
   [
    "plant gain is 2",
    "2"
   ],
   [
    "what K p",
    "@done:1"
   ],
   [
    "error when",
    "@done:2"
   ],
   [
    "gain is 2",
    "@done"
   ]
  ],
  "Multiply both sides by 1 plus 2 K p, to get K p out of the denominator.": [
   [
    "1 plus 2 K p",
    "1 2 Kp"
   ]
  ],
  "Divide both sides by 0.05. 1 over 0.05 is 20.": [
   [
    "is 20",
    "20"
   ]
  ],
  "Divide both sides by 2. K p is 9.5.": [
   [
    "K p is 9.5",
    "9.5"
   ]
  ],
  "Check: 1 over 1 plus 2 times 9.5 is 1 over 20, exactly 5 percent.": [
   [
    "exactly 5 percent",
    "0.05"
   ]
  ],
  "To sum up: the closed loop is C G over 1 plus C G, and a P controller leaves the error 1 over 1 plus K p K.": [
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
    "K p K",
    "@done:2"
   ]
  ]
 },
 "ee-control/pid": {
  "The P controller left an error that no amount of gain could remove. One extra term fixes that: the integrator. Add a derivative term too, and you have the PID controller, the workhorse of industry.": [
   [
    "left an error",
    "@done:1"
   ],
   [
    "the integrator",
    "@done:2"
   ]
  ],
  "With K p equal to 1, P alone stops at one half. PI climbs all the way to the reference.": [
   [
    "K p",
    "Kp"
   ],
   [
    "PI climbs",
    "@done:1"
   ]
  ],
  "Raise K p to 8. P gets closer, but the gap is still there. PI is faster and still exact.": [
   [
    "K p",
    "Kp"
   ]
  ],
  "The PID controller adds three paths: K p times the error, K i over s times the error, and K d s times the error.": [
   [
    "K p times",
    "Kp"
   ],
   [
    "K i over s",
    "Ki"
   ],
   [
    "K d s",
    "Kd"
   ],
   [
    "controller adds",
    "@done:1"
   ],
   [
    "K i over s",
    "@done:2"
   ]
  ],
  "P acts on the error now. I acts on its accumulated area and removes the steady-state error. D acts on its rate of change: it reacts fast and damps.": [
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
  "Why does the integrator remove the error? Start from the error: reference minus output, and the output is G c l times the reference.": [
   [
    "Start from the error",
    "E"
   ],
   [
    "reference minus output",
    "Yref#1"
   ],
   [
    "minus output",
    "Y#1"
   ],
   [
    "the output is",
    "Y#2"
   ],
   [
    "Start from",
    "@done:1"
   ],
   [
    "times the reference",
    "@done:2"
   ]
  ],
  "Take out the common factor Y ref.": [
   [
    "Y ref",
    "Yref"
   ]
  ],
  "Write 1 as 1 plus C G over 1 plus C G, to get a common denominator.": [
   [
    "Write 1",
    "1#1"
   ]
  ],
  "C G minus C G cancels. The error is the reference times 1 over 1 plus C G. Remember this factor: it is the sensitivity function.": [
   [
    "this factor",
    "1 CG"
   ]
  ],
  "Now insert a PI controller: K p plus K i over s.": [
   [
    "K p plus K i",
    [
     "Kp",
     "Ki"
    ]
   ]
  ],
  "Multiply the top and the bottom by s, to clear the K i over s.": [
   [
    "K i over s",
    "Ki"
   ]
  ],
  "Let s go to zero. The top becomes 0, the bottom becomes K i times G of 0, which is not zero. So the error is 0.": [
   [
    "K i times G",
    "Ki"
   ]
  ],
  "With numbers: K p 2, K i 4, and G equal to 2 over s plus 1.": [
   [
    "K p 2",
    "Kp"
   ],
   [
    "K i 4",
    "Ki"
   ],
   [
    "G equal to",
    "G"
   ],
   [
    "K p 2",
    "@done:1"
   ],
   [
    "and G",
    "@done:2"
   ],
   [
    "plus 1",
    "@done:3"
   ]
  ],
  "Without the integrator, the same K p would leave 1 over 1 plus 4: a 20 percent error.": [
   [
    "20 percent error",
    "0.2"
   ]
  ],
  "So the output settles at exactly 1, the reference.": [
   [
    "the output settles",
    "y ∞"
   ]
  ],
  "How do we choose the three gains? Ziegler and Nichols proposed an experiment. Raise K p alone until the loop oscillates steadily. Note that gain, K u, and the period, T u.": [
   [
    "Raise K p alone",
    "Kp"
   ],
   [
    "K u",
    "Ku"
   ],
   [
    "T u",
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
  "Then K p is 0.6 K u, K i is 1.2 K u over T u, and K d is 0.075 K u T u. Tyreus and Luyben use smaller numbers, for a calmer loop.": [
   [
    "K p is",
    "Kp"
   ],
   [
    "K i is",
    "Ki"
   ],
   [
    "K d is",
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
  "Example: K u is 40 and T u is half a second. K p is 0.6 times 40.": [
   [
    "K p is",
    "Kp"
   ],
   [
    "K p is",
    "@done:1"
   ],
   [
    "times 40",
    "@done:2"
   ]
  ],
  "K i is 1.2 K u over T u.": [
   [
    "K i is",
    "Ki"
   ]
  ],
  "And 0.5 underneath: 48 over 0.5 is 96.": [
   [
    "is 96",
    "96"
   ]
  ],
  "K d is 0.075 K u T u.": [
   [
    "K d is",
    "Kd"
   ]
  ],
  "And 0.5 for T u: K d is 1.5 seconds.": [
   [
    "K d is 1.5",
    "1.5"
   ]
  ],
  "So the controller is 24, plus 96 over s, plus 1.5 s. Over the common denominator s, that is the form on the slide.": [
   [
    "the controller is",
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
  "A quick check: in Ziegler Nichols, K p over K i is always T u over 2, and K d over K p is T u over 8. Both hold.": [
   [
    "Both hold",
    "✓"
   ]
  ],
  "Your turn: tune a loop from a measured K u and T u.": [
   [
    "K u",
    "Ku"
   ],
   [
    "T u",
    "Tu"
   ]
  ],
  "To sum up: the integrator removes the steady-state error, and Ziegler Nichols turns one experiment into three gains.": [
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
  "More gain makes a loop faster and more accurate, until it starts to oscillate. Gain margin and phase margin tell you how far you are from that edge.": [
   [
    "Gain margin",
    "@write:2"
   ],
   [
    "that edge",
    "@done:2"
   ]
  ],
  "It crosses minus 180 degrees at the dashed line: omega equals the square root of 3, about 1.73 radians per second. The phase does not depend on K.": [
   [
    "omega equals",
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
    "The phase",
    "@done:1"
   ]
  ],
  "Now the magnitude in decibels. With K equal to 4, it is well below 0 decibels at the dashed line. That gap is the gain margin, about 6 decibels.": [
   [
    "K equal to 4",
    "K"
   ]
  ],
  "Raise K to 8. The magnitude touches 0 decibels exactly where the phase is minus 180 degrees. The margin is gone: the closed loop oscillates.": [
   [
    "Raise K",
    "K"
   ]
  ],
  "Lower K to 2. Now there are 12 decibels of margin.": [
   [
    "Lower K",
    "K"
   ]
  ],
  "The rule: the closed loop fails where L equals minus 1, magnitude 1 and phase minus 180 degrees together. Gain margin is measured at the phase crossover, phase margin at the gain crossover.": [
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
    "Gain margin is measured",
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
  "The phase crossover: set the phase equal to minus 180 degrees.": [
   [
    "phase crossover",
    "ω180"
   ]
  ],
  "Divide both sides by minus 3. Arc tan omega 180 is 60 degrees.": [
   [
    "Arc tan omega 180",
    "ω180"
   ]
  ],
  "Take the tangent of both sides. Omega 180 is tan 60 degrees, the square root of 3.": [
   [
    "Omega 180 is",
    "ω180"
   ]
  ],
  "The magnitude there: omega 180 squared is 3, so the bottom is 4 to the power 3 over 2, which is 8.": [
   [
    "which is 8",
    "8"
   ]
  ],
  "So the gain margin is 20 log 10 of 8 over K. It reaches zero at K equal to 8: that is the ultimate gain of Ziegler and Nichols, and the oscillation period is 2 pi over root 3, about 3.6 seconds.": [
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
  "With K equal to 4: 20 log 10 of 2 is about 6 decibels.": [
   [
    "about 6 decibels",
    "6.02"
   ],
   [
    "20 log",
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
  "Take the square root: omega c is about 1.23 radians per second.": [
   [
    "omega c",
    "ωc"
   ]
  ],
  "The phase margin is 180 minus 153: about 27 degrees. Small: expect overshoot and ringing.": [
   [
    "phase margin",
    "PM"
   ]
  ],
  "Check: at omega c the magnitude is 4 over 2.52 to the 1.5, which is 1.": [
   [
    "which is 1",
    "✓"
   ]
  ],
  "In practice, a converter loop is shaped step by step: an integrator, two left half plane zeros to lift the phase, and a gain that puts the crossover near a tenth of the switching frequency. The buck converter of the lecture ends up with this PID.": [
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
  "And the sensitivity function, 1 over 1 plus C G, says what feedback does to disturbances. Below 1 it reduces them; above 1 it amplifies them.": [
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
  "Right: 1 over 1 minus 0.5 is 2. Feedback doubles that disturbance.": [
   [
    "minus 0.5",
    "0.5"
   ]
  ],
  "To sum up: read the gain margin at minus 180 degrees, the phase margin at 0 decibels, and keep the sensitivity peak small.": [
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
