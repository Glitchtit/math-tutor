// Pre-scripted lecture highlights for pe-foundations, lessons units-algebra, exponentials, slopes-areas (format: js/content/cues.js).
export default {
  'pe-foundations/units-algebra': {
    "Can you get 5 volts from a 24 volt source with only two resistors? Yes: this voltage divider, with resistor R 1 of 4.7 ohms and resistor R 2 of 1.2 ohms, gives an output voltage V out of almost 5 volts.":
      [["Can you get", "@draw"], ["24 volt", "fig:24V"], ["resistor R 1", "fig:R1"], ["4.7 ohms", "fig:4.7Ω"], ["resistor R 2", "fig:R2"], ["1.2 ohms", "fig:1.2Ω"], ["V out", "fig:V_out"]],
    "The output voltage V out is equal to resistor R 2, divided by resistor R 1 plus resistor R 2, times the input voltage V in. 4.7 plus 1.2 is 5.9, and 1.2 over 5.9, times 24, is about 4.9 volts. It works, but you will see how much power it wastes.":
      [["The output voltage", "@write"], ["about 4.9 volts", "@done"], ["V out", "Vout"], ["R 2", "R2"], ["R 1", "R1"], ["V in", "Vin"], ["is 5.9", "5.9"], ["4.9 volts", "4.9"]],
    "A converter switch turns on and off, again and again. One on plus one off is the switching period T s. The switch is on for the fraction D of it, the duty cycle D, so the on-time is the duty cycle D times the switching period T s.":
      [["A converter switch", "@draw"], ["period T s", "fig:T_s"], ["so the on-time", "fig:D·T_s"]],
    "The switching frequency f s counts the periods in one second. So the switching period T s is equal to 1 divided by the switching frequency f s.":
      [["The switching frequency", "@write"], ["So the switching period", "@write:2"], ["the switching frequency f s", "@done:2"], ["T s is equal", "Ts"], ["the switching frequency f s", "fs"]],
    "At a switching frequency f s of 50 kilohertz, that is 1 divided by 50000 hertz: 0.00002 seconds, or 20 microseconds. And 1 over hertz is seconds, so the unit checks out.":
      [["At a switching frequency", "@write"], ["or 20 microseconds", "@done"], ["50 kilohertz", "50"], ["0.00002 seconds", "0.00002"], ["20 microseconds", "20"]],
    "Now the most important skill: rearranging a formula. The one rule: whatever you do to one side, do to the other side, and do one operation per line.":
      [["Now the most", "@write"], ["one operation per line", "@done"]],
    "The buck converter gives an output voltage V o equal to the duty cycle D times the source voltage V s. To get the duty cycle D alone, divide both sides by the source voltage V s, because the duty cycle D is multiplied by it.":
      [["The buck converter", "@write"], ["output voltage V o", "Vo"], ["duty cycle D", "D"], ["source voltage V s", "Vs"]],
    "On the right, the source voltage V s divided by the source voltage V s is 1, so only the duty cycle D is left.":
      [["source voltage V s", "Vs"], ["the duty cycle D", "D"]],
    "With numbers: a source voltage V s of 24 volts, and we want an output voltage V o of 18 volts.":
      [["With numbers", "@write"], ["and we want", "@done:2"], ["V s of 24", "Vs"], ["V o of 18", "Vo"]],
    "18 divided by 24 is 0.75. Volts over volts cancel, so the duty cycle D has no unit: the switch is on 75 percent of the time.":
      [["is 0.75", "0.75"]],
    "Your turn: the question of exercise 3. A switching frequency f s of 40 kilohertz, 48 volts in and 12 volts out. Find the switching period T s, the duty cycle D and the on-time, one step at a time.":
      [["switching frequency f s", "fs"], ["switching period T s", "Ts"], ["the duty cycle D", "D"]],
    "Right: 6.25 microseconds of on-time. Now the boost converter: the output voltage V o divided by the source voltage V s is equal to 1 divided by 1 minus the duty cycle D. The duty cycle D sits under a fraction bar, so first take 1 over both sides.":
      [["Now the boost converter", "@write"], ["V o divided", "Vo"], ["V s is equal", "Vs"], ["minus the duty cycle D", "D"]],
    "Dividing by 1 changes nothing, so the right side is just 1 minus the duty cycle D.":
      [["minus the duty cycle D", "D"]],
    "The duty cycle D carries a minus sign. Add the duty cycle D to both sides.":
      [["Add the duty cycle D", "D"]],
    "Now subtract the source voltage V s over the output voltage V o from both sides.":
      [["source voltage V s", "Vs"], ["output voltage V o", "Vo"]],
    "On the left, the two copies of V s over V o cancel. So the duty cycle D is equal to 1 minus the source voltage V s divided by the output voltage V o.":
      [["So the duty cycle D", "D"], ["source voltage V s", "Vs"], ["output voltage V o", "Vo"]],
    "With numbers: a source voltage V s of 12 volts, boosted to an output voltage V o of 30 volts.":
      [["With numbers", "@write"], ["V s of 12", "Vs"], ["V o of 30", "Vo"]],
    "12 divided by 30 is 0.4.":
      [["is 0.4", "0.4"]],
    "1 minus 0.4 is 0.6: the duty cycle D is 0.6.":
      [["is 0.6", "0.6"]],
    "A load resistor R takes the power P equal to the voltage V squared, divided by the resistance R. To find the voltage V, multiply both sides by the resistance R, because the resistance R divides.":
      [["A load resistor", "@write"], ["power P", "P"], ["voltage V squared", "V"], ["resistance R", "R"]],
    "On the right, divided by the resistance R and then times the resistance R is 1, so the voltage V squared is left.":
      [["voltage V squared", "V"]],
    "The voltage V is squared. A square is undone by a square root, so take the square root of both sides.":
      [["The voltage V is squared", "V"]],
    "The square root of the voltage V squared is the voltage V, and we keep the positive root. So the voltage V is equal to the square root of the power P times the resistance R.":
      [["the voltage V is equal", "V"], ["power P times", "P"]],
    "With numbers: a load resistance R of 8 ohms must take a power P of 50 watts.":
      [["With numbers", "@write"], ["R of 8", "R"], ["P of 50", "P"]],
    "50 times 8 is 400. Watts times ohms is volts squared.":
      [["is 400", "400"]],
    "The square root of 400 is 20, so the voltage V is 20 volts.":
      [["is 20", "20"]],
    "Last tool: percentages. A converter's output power P o is equal to its efficiency eta times its input power P in. A percentage is hundredths, so 95 percent is 0.95.":
      [["Last tool", "@write"], ["output power P o", "@write:2"], ["is 0.95", "@done:2"], ["efficiency eta", "η"], ["input power P in", "Pin"], ["is 0.95", "0.95"]],
    "Back to the divider: the same current I flows through both resistors, so its efficiency eta is the output voltage V out over the input voltage V in. 4.9 over 24 is about 0.20: only 20 percent reaches the load.":
      [["Back to the divider", "@write"], ["only 20 percent", "@done"], ["current I", "I"], ["efficiency eta is", "η"], ["output voltage V out", "Vout"], ["input voltage V in", "Vin"], ["about 0.20", "0.20"]],
    "Margins work the same way. A 20 percent margin is 100 percent plus 20 percent, a factor 1.2. A switch on a 400 volt link must be rated for 1.2 times 400 volts, which is 480 volts.":
      [["A switch on", "@write"], ["which is 480 volts", "@done"], ["480 volts", "480"]],
    "Your turn: the input power P in, the losses and the switch rating of a buck converter.":
      [["input power P in", "Pin"]],
    "Right: 1.25 times 600 is 750 volts. To sum up: prefixes become powers of ten, the period is 1 over the frequency, one operation on both sides per line, and percentages become decimals.":
      [["To sum up", "@write"], ["percentages become decimals", "@done"]],
    "The duty cycle D crosses to the left side. The duty cycle D is equal to the output voltage V o divided by the source voltage V s.":
      [["The duty cycle D", "D"], ["output voltage V o", "Vo"], ["source voltage V s", "Vs"]],
    "18 volts goes on top, in place of the output voltage V o.":
      [["18 volts", "18"]],
    "And 24 volts goes underneath, in place of the source voltage V s.":
      [["24 volts", "24"]],
    "The duty cycle D of 0.75 slides in. 0.75 times 24 volts is 18 volts, the output voltage V o we wanted.":
      [["0.75 slides", "0.75"], ["18 volts", "18"]],
    "The output voltage V o drops from the top to the bottom.":
      [["output voltage V o", "Vo"]],
    "The source voltage V s rises from the bottom to the top.":
      [["source voltage V s", "Vs"]],
    "And 1 minus the duty cycle D rises from under the fraction bar to the top.":
      [["the duty cycle D", "D"]],
    "12 volts goes on top, in place of the source voltage V s.":
      [["12 volts", "12"]],
    "And 30 volts goes underneath, in place of the output voltage V o.":
      [["30 volts", "30"]],
    "The duty cycle D of 0.6 slides in. 1 divided by 0.4 is 2.5, and 30 volts over 12 volts is 2.5 as well.":
      [["0.6 slides", "0.6"], ["is 2.5", "2.5"]],
    "The voltage V squared crosses to the left side: it is equal to the power P times the resistance R.":
      [["voltage V squared", "V"], ["power P", "P"], ["resistance R", "R"]],
    "50 takes the place of the power P.":
      [["50 takes", "50"]],
    "And 8 takes the place of the resistance R.":
      [["8 takes", "8"]],
    "The voltage V of 20 slides in. 20 squared is 400, and 400 divided by 8 ohms is 50 watts, the power P.":
      [["20 slides", "20"], ["is 50 watts", "50"]],
  },
  'pe-foundations/exponentials': {
    "Close the switch S, and the capacitor C charges through the resistor R. Its voltage does not jump: it climbs fast at first, then ever more slowly. Every switching circuit does this, and one function describes it: the exponential.":
      [["Close the switch", "@draw"], ["switch S", "fig:S"], ["capacitor C", "fig:C"], ["resistor R", "fig:R"]],
    "After five time constants, e to the minus 5 is less than 1 percent: engineers call the transient settled.":
      [["After five", "@write"], ["less than 1 percent", "@done"]],
    "Which time constant tau? For a resistor R and a capacitor C, it is the resistance R times the capacitance C. For an inductor L and a resistor R, it is the inductance L divided by the resistance R.":
      [["Which time constant", "@write"], ["For a resistor", "@write:2"], ["divided by the resistance R", "@done:2"], ["resistance R times", "R"], ["capacitance C", "C"], ["inductance L", "L"]],
    "Example: a resistance R of 2 kilo-ohms and a capacitance C of 50 microfarads. In base units, 2000 ohms times 0.00005 farads is 0.1 seconds. Ohms times farads is seconds.":
      [["Example", "@write"], ["is 0.1 seconds", "@done"], ["resistance R of 2", "R"], ["capacitance C of 50", "C"], ["is 0.1 seconds", "0.1"]],
    "One formula covers every case. The quantity x of t is equal to its final value x f, plus the initial value x 0 minus the final value x f, times e to the minus t over tau.":
      [["One formula", "@write"], ["The quantity x", "@write:2"], ["minus t over tau", "@done:2"], ["final value x f", "xf"], ["initial value x 0", "x0"], ["minus t over tau", "τ"]],
    "At time t equal to 0, e to the 0 is 1. The final value x f, plus the initial value x 0 minus the final value x f, leaves the initial value x 0. So the formula starts where it should.":
      [["At time t", "@write"], ["leaves the initial value", "@done"], ["final value x f", "xf"], ["initial value x 0", "x0"]],
    "Now the charging capacitor. It starts empty, so the initial value x 0 is 0, and it ends at the source voltage V s, so the final value x f is the source voltage V s. Substitute both.":
      [["Now the charging", "@write"], ["initial value x 0", "x0"], ["source voltage V s", "Vs"], ["final value x f", "xf"]],
    "0 minus the source voltage V s is minus the source voltage V s.":
      [["source voltage V s", "Vs"]],
    "Adding minus the source voltage V s, times e to the minus t over tau, is the same as subtracting it.":
      [["minus the source voltage V s", "Vs"]],
    "Write the first source voltage V s as V s times 1. That changes nothing, but now both terms visibly contain the source voltage V s.":
      [["first source voltage V s", "Vs"]],
    "With numbers: a source voltage V s of 12 volts, and the time constant tau of 0.1 seconds from before.":
      [["With numbers", "@write"], ["V s of 12", "Vs"], ["time constant tau", "τ"]],
    "e to the minus 1 is about 0.368.":
      [["about 0.368", "0.368"]],
    "1 minus 0.368 is 0.632.":
      [["is 0.632", "0.632"]],
    "12 times 0.632 is about 7.58 volts: 63 percent of the way to 12 volts.":
      [["about 7.58 volts", "7.58"]],
    "Your turn: an inductor L switched on through a resistor R. Same recipe: the time constant tau, the final current, then the current at a given time.":
      [["inductor L", "L"], ["resistor R", "R"]],
    "Right: about 3.46 amps after two time constants. Now a capacitor discharging from the initial voltage V 0 towards a final value of 0. Put that into the general form: 0, plus the initial voltage V 0 minus 0, times e to the minus t over tau, which is the initial voltage V 0 times e to the minus t over tau.":
      [["Right", "@write"], ["initial voltage V 0", "V0"]],
    "How long until the voltage v has fallen to a given value? Get the time t out of the exponent. First divide both sides by the initial voltage V 0.":
      [["How long", "@write"], ["initial voltage V 0", "V0"]],
    "On the right, the initial voltage V 0 over V 0 is 1, and the exponential is left alone.":
      [["initial voltage V 0", "V0"]],
    "l n of e to a power gives the power back. So l n of the voltage v over the initial voltage V 0 is equal to minus the time t over the time constant tau.":
      [["minus the time t", "t"], ["time constant tau", "τ"]],
    "The time t is divided by the time constant tau and carries a minus sign. Multiply both sides by minus tau.":
      [["minus tau", "τ"]],
    "The time constant tau over tau is 1, and the time t stands alone.":
      [["time t stands alone", "t"]],
    "With numbers: a 1 millifarad D C link capacitor at 400 volts, with a 50 kilo-ohm bleeder resistor, so the time constant tau is 50 seconds. When is it down to a safe 50 volts?":
      [["With numbers", "@write"], ["400 volts", "400"], ["time constant tau", "τ"]],
    "50 divided by 400 is 0.125.":
      [["is 0.125", "0.125"]],
    "l n of 0.125 is about minus 2.079: the logarithm of a number below 1 is negative.":
      [["minus 2.079", "2.079"]],
    "Minus 50 times minus 2.079 is about 104 seconds: almost two minutes before it is safe to touch.":
      [["about 104 seconds", "104"]],
    "Right: five time constants, 10 milliseconds. To sum up: the time constant tau is R C or L over R, one tau covers 63 percent, five tau is settled, and l n gets the time t out of the exponent.":
      [["To sum up", "@write"], ["out of the exponent", "@done"]],
    "0 takes the place of the initial value x 0.":
      [["initial value x 0", "x0"]],
    "And the source voltage V s takes the place of the final value x f, in both places.":
      [["source voltage V s", "Vs"], ["final value x f", "xf"]],
    "The second source voltage V s slides to the front and joins the first, leaving 1 minus e to the minus t over tau in the bracket.":
      [["second source voltage V s", "Vs"]],
    "12 takes the place of the source voltage V s.":
      [["12 takes", "12"]],
    "And 0.1 takes the place of the time constant tau.":
      [["0.1 takes", "0.1"]],
    "0.1 takes the place of the time t in the exponent.":
      [["0.1 takes", "0.1"]],
    "The time t crosses to the left: the time t is equal to minus the time constant tau, times l n of the voltage v over the initial voltage V 0.":
      [["The time t crosses", "t"], ["time constant tau", "τ"]],
    "50 takes the place of the time constant tau.":
      [["50 takes", "50"]],
    "50 volts goes on top, in place of the voltage v.":
      [["50 volts", "50"]],
    "And 400 volts goes underneath, in place of the initial voltage V 0.":
      [["400 volts", "400"]],
    "The time t of 104 seconds slides into the exponent. 400 times e to the minus 2.08 is about 50 volts.":
      [["104 seconds", "104"], ["about 50 volts", "50"]],
  },
  'pe-foundations/slopes-areas': {
    "Every converter waveform is built from straight ramps and flat steps. Here is the inductor voltage v L of a buck converter, stepping between a positive and a negative value, and the inductor current i L it drives: a zigzag of straight ramps. Two ideas read these graphs: the slope and the area.":
      [["Every converter", "@draw"], ["inductor voltage v L", "fig:v_L"], ["inductor current i L", "fig:i_L"]],
    "The slope of a straight line is rise over run: the change in current, delta i, divided by the change in time, delta t. For a straight line, the derivative d i by d t is exactly this ratio.":
      [["The slope", "@draw"], ["delta i", "fig:Δi"], ["delta t", "fig:Δt"]],
    "The inductor law: the inductor voltage v L is equal to the inductance L times the derivative of the current with respect to time. On a straight ramp, put the current change delta i over the time interval delta t in place of the derivative.":
      [["The inductor law", "@write"], ["inductor voltage v L", "vL"], ["inductance L", "L"]],
    "We want the current change delta i, the ripple. It is divided by the time interval delta t, so multiply both sides by the time interval delta t.":
      [["current change delta i", "Δi"], ["both sides by the time interval delta t", "Δt"]],
    "On the right, delta t over delta t is 1. What is left says: the inductor voltage v L times the time interval delta t is equal to the inductance L times the current change delta i. Volts times seconds: remember these volt-seconds.":
      [["inductor voltage v L", "vL"], ["inductance L times", "L"]],
    "Now the current change delta i is multiplied by the inductance L, so divide both sides by the inductance L.":
      [["inductance L", "L"]],
    "The inductance L over L is 1, and the current change delta i stands alone.":
      [["delta i stands alone", "Δi"]],
    "With numbers: an inductor voltage v L of 20 volts for a time interval delta t of 10 microseconds, across an inductance L of 100 microhenries.":
      [["With numbers", "@write"], ["v L of 20", "vL"], ["inductance L of 100", "L"]],
    "20 times 10 is 200.":
      [["is 200", "200"]],
    "200 divided by 100 is 2: the current rises by 2 amps. Volt-seconds per henry is amperes.":
      [["is 2", "2"]],
    "The capacitor is the mirror image: the capacitor current i is equal to the capacitance C times the derivative of the capacitor voltage v with respect to time t.":
      [["The capacitor is", "@write"], ["the capacitor current i", "@write:2"], ["with respect to time t", "@done:2"], ["capacitance C", "C"]],
    "A voltage v ramping up 5 volts in 50 microseconds has the slope 5 divided by 0.00005 seconds, which is 100000 volts per second.":
      [["A voltage v", "@write"], ["100000 volts per second", "@done"], ["50 microseconds", "50"], ["100000 volts", "100000"]],
    "Times a capacitance C of 10 microfarads, 0.00001 farads, that is a current i of 1 amp. A flat voltage has slope 0, so a constant voltage v draws no current i.":
      [["Times a capacitance", "@write"], ["1 amp", "@done"], ["capacitance C", "C"]],
    "The other idea is area. A flat step makes a rectangle, and its area is height times width. A straight ramp from zero makes a triangle, and its area is one half, times the base, times the height.":
      [["The other idea", "@draw"], ["makes a rectangle", "fig:12V"], ["makes a triangle", "fig:2A"]],
    "The rectangle: 12 volts times 5 microseconds is 60 microvolt-seconds.":
      [["The rectangle", "@write"], ["is 60", "@done"], ["12 volts", "fig:12V"], ["5 microseconds", "fig:5µs"], ["is 60", "60"]],
    "The triangle: one half, times 10 microseconds, times 2 amps, is 10 microamp-seconds. The integral of a waveform is exactly this area.":
      [["The triangle", "@write"], ["is 10", "@done"], ["10 microseconds", "fig:10µs"], ["2 amps", "fig:2A"]],
    "As a formula: the average voltage V avg is 1 over the switching period T s, times the integral of the voltage v over one period. In words: the area of one period, divided by the switching period T s.":
      [["As a formula", "@write"], ["average voltage V avg", "@write:2"], ["divided by the switching period T s", "@done:2"], ["average voltage V avg", "Vavg"], ["switching period T s", "Ts"]],
    "Let us average a switched waveform: the source voltage V s during the on-time, the duty cycle D times the switching period T s, then 0 for the rest of the period. First cut the integral at the switching instant.":
      [["Let us average", "@write"], ["source voltage V s", "Vs"], ["duty cycle D", "D"]],
    "Put in the waveform: on the first piece the voltage v is the source voltage V s, and on the second piece it is 0.":
      [["source voltage V s", "Vs"]],
    "The first integral is a rectangle: width, the duty cycle D times the switching period T s, and height, the source voltage V s.":
      [["duty cycle D", "D"], ["switching period T s", "Ts"], ["source voltage V s", "Vs"]],
    "1 over the switching period T s, times the area, is the area divided by the switching period T s.":
      [["switching period T s", "Ts"]],
    "The switching period T s on top and below cancels. The average voltage V avg is the duty cycle D times the source voltage V s: the buck converter formula, straight from an area.":
      [["switching period T s on top", "Ts"], ["average voltage V avg", "Vavg"], ["duty cycle D", "D"], ["source voltage V s", "Vs"]],
    "With numbers: a source voltage V s of 48 volts, a duty cycle D of 0.25 and a switching period T s of 20 microseconds.":
      [["With numbers", "@write"], ["V s of 48", "Vs"], ["D of 0.25", "D"], ["T s of 20", "Ts"]],
    "0.25 times 20 microseconds is 5 microseconds: the on-time.":
      [["is 5 microseconds", "5"]],
    "5 microseconds times 48 volts is 240 microvolt-seconds: the area of the pulse.":
      [["240 microvolt-seconds", "240"]],
    "240 divided by 20 is 12 volts. The micros cancel, and volt-seconds per second is volts.":
      [["is 12 volts", "12"]],
    "Check with the short formula: the duty cycle D, 0.25, times the source voltage V s, 48 volts, is 12 volts. The same.":
      [["duty cycle D", "D"], ["source voltage V s", "Vs"], ["is 12 volts", "12"]],
    "Right: the average of a symmetric triangle is its midpoint. Last idea: the area under the inductor voltage v L is volt-seconds. A buck converter from 12 volts to 5 volts puts plus 7 volts on its inductor for 5 microseconds, then minus 5 volts for 7 microseconds.":
      [["Last idea", "@draw"], ["inductor voltage v L", "fig:v_L"], ["plus 7 volts", "fig:+7V"], ["5 microseconds", "fig:5µs"], ["minus 5 volts", "fig:−5V"], ["7 microseconds", "fig:7µs"]],
    "The positive area A plus: 7 volts times 5 microseconds is 35 microvolt-seconds. It pushes the inductor current up.":
      [["The positive area", "@write"], ["35 microvolt-seconds", "@done"], ["area A plus", "fig:A+"], ["is 35", "35"]],
    "The negative area A minus: minus 5 volts times 7 microseconds is minus 35 microvolt-seconds. The two add up to 0, so the current ends the period where it began: steady state.":
      [["The negative area", "@write"], ["add up to 0", "@done"], ["area A minus", "fig:A−"], ["minus 35", "35"]],
    "Right: a straight ramp of current has a constant slope, so the inductor voltage v L is constant. To sum up: the slope is rise over run, the area is height times width, and the average is the area divided by the period.":
      [["To sum up", "@write"], ["divided by the period", "@done"]],
    "The current change delta i over the time interval delta t slides in, in place of the derivative d i by d t.":
      [["current change delta i", "Δi"]],
    "The current change delta i crosses to the left: it is equal to the inductor voltage v L times the time interval delta t, divided by the inductance L.":
      [["current change delta i crosses", "Δi"], ["inductor voltage v L", "vL"], ["inductance L", "L"]],
    "20 takes the place of the inductor voltage v L.":
      [["20 takes", "20"]],
    "10 times 10 to the minus 6 takes the place of the time interval delta t.":
      [["10 times", "10"]],
    "And 100 times 10 to the minus 6 goes underneath, in place of the inductance L.":
      [["100 times", "100"]],
    "The current change delta i of 2 amps slides in. 100 microhenries times 2 amps, divided by 10 microseconds, is 20 volts, the inductor voltage v L.":
      [["2 amps slides", "2"], ["is 20 volts", "20"]],
    "The voltage v goes into two integrals: one over the on-time, one over the off-time.":
      [["The voltage v", "v"]],
    "0.25 takes the place of the duty cycle D.":
      [["0.25 takes", "0.25"]],
    "20 microseconds takes the place of the switching period T s, on top and underneath.":
      [["20 microseconds", "20"]],
    "And 48 volts takes the place of the source voltage V s.":
      [["48 volts", "48"]],
  },
};
