// Pre-scripted lecture highlights for pe-l1 (format: js/content/cues.js). Generated from beat indices by scratchpad pe-l1/pe-l1-cues-gen.mjs.
export default {
  'pe-l1/sources-loads': {
    "Four ways to move a load: a horse and cart, a sailing ship, a diesel truck and an electric car. Each one converts energy from one form into motion.":
      [["Four ways", "@draw"], ["a horse and cart", "fig:horse"], ["a sailing ship", "fig:sail"], ["a diesel truck", "fig:engine"], ["an electric car", "fig:converter"]],
    "The horse turns food into work, the sail turns wind into push, and the truck burns diesel in an engine. The electric car is different: a battery feeds a converter, and the converter drives a motor.":
      [["The electric car is different", "@write"], ["a battery feeds a converter", "fig:battery"], ["the converter drives", "fig:converter"], ["a motor", "@done"]],
    "That converter is what this course is about. Electrical energy wins because it is convenient, reversible, versatile and effective.":
      [["Electrical energy wins", "@write"], ["and effective", "@done"]],
    "The power system is changing too. On the left, the traditional system: generation, transmission, distribution, and customers at the end. Power flows one way.":
      [["The power system", "@draw"], ["generation", "fig:generation"], ["transmission", "fig:transmission"], ["distribution", "fig:distribution"], ["customers", "fig:customers"], ["Power flows one way", "fig:one way"]],
    "On the right, the modern system: wind and solar feed in, storage takes power and gives it back, and electric cars charge. Power flows both ways, and every one of those connections needs a converter.":
      [["wind and solar",["fig:wind", "fig:solar"]], ["storage", "fig:storage"], ["electric cars charge", "fig:EV"], ["Power flows both ways", "@write"], ["needs a converter", "@done"]],
    "The wave is an AC source: the current reverses direction periodically, and the voltage alternates in polarity. Synchronous generators make it at a constant frequency f of 50 hertz in Europe.":
      [["Synchronous generators", "@write"], ["frequency f", "f"], ["in Europe", "@done"]],
    "In the US the frequency f is 60 hertz. Watch the wave squeeze together as the frequency f rises.":
      [["the frequency f is 60", "f"]],
    "Electric motors, in a fan or a fridge, are AC loads: 220 to 240 volts at 50 hertz in Europe, or 110 to 120 volts at 60 hertz in the US.":
      [["are AC loads", "@write"], ["in Europe", "@done"]],
    "And one detail matters a lot: to change its speed, a motor needs AC of variable frequency, not just the fixed 50 hertz of the socket.":
      [["a motor needs", "@write"], ["variable frequency", "@done"]],
    "Now the problem. How do you run a DC load, such as a laptop, from the AC grid? And how do you spin an AC motor from a DC battery?":
      [["Now the problem", "@draw"], ["a laptop", "fig:DC laptop"], ["from the AC grid", "fig:AC grid"], ["an AC motor", "fig:AC motor"], ["a DC battery", "fig:DC battery"]],
    "The answer is the box with the question mark: a power electronic converter, which turns AC into DC, or DC into AC.":
      [["the box with the question mark", "fig:?"], ["a power electronic converter", "@write"], ["or DC into AC", "@done"]],
    "Exercise 1 asks why the conversion between AC and DC is necessary. Here is the reasoning, one step at a time. First, the grid is AC.":
      [["First, the grid is AC", "@write"]],
    "To sum up: batteries, solar panels and fuel cells give DC; synchronous generators give AC at 50 or 60 hertz. Electronics want DC, motors want AC of variable frequency, so converters sit in between.":
      [["To sum up", "@write"], ["batteries, solar panels", "@done:2"], ["so converters sit in between", "@done"]],
  },
  'pe-l1/converter-efficiency': {
    "Power electronics is the application of electronic circuits to convert, control and manage the flow of electrical power, from one form or level to another.":
      [["Power electronics is", "@write"], ["convert, control and manage", "@done"]],
    "Every converter sits between a source and a load. The input power P in flows from the source into the converter, and the output power P out flows on to the load.":
      [["Every converter", "@draw"], ["a source", "fig:Source"], ["a load", "fig:Load"], ["The input power P in", "fig:P_in"], ["into the converter", "fig:Converter"], ["the output power P out", "fig:P_out"]],
    "But some power always leaves as heat, the power loss P loss. Heat losses are unavoidable, but good design reduces them.":
      [["the power loss P loss",["fig:P_loss", "fig:Heat"]], ["Heat losses are unavoidable", "@write"], ["reduces them", "@done"]],
    "Now let us put numbers on the heat. The input power P in is equal to the output power P out plus the power loss P loss.":
      [["The input power P in",["Pin", "@write:2"]], ["the output power P out", "Pout"], ["the power loss P loss",["Ploss", "@done"]]],
    "The efficiency eta is equal to the output power P out divided by the input power P in. A perfect converter would have an efficiency eta of 1.":
      [["The efficiency eta",["η", "@write"]], ["the output power P out", "Pout"], ["the input power P in",["Pin", "@done"]]],
    "Let us find the power loss P loss from the output power P out and the efficiency eta. Start from the definition, and multiply both sides by the input power P in.":
      [["the power loss P loss", "Ploss"], ["the output power P out", "Pout"], ["the efficiency eta", "η"], ["Start from the definition", "@write"], ["the input power P in", "Pin"]],
    "Divide both sides by the efficiency eta, so the input power P in stands alone.":
      [["the efficiency eta", "η"], ["the input power P in", "Pin"]],
    "Now the energy balance: the input power P in is equal to the output power P out plus the power loss P loss. Subtract the output power P out from both sides.":
      [["the input power P in", "Pin"], ["the output power P out", "Pout"], ["the power loss P loss", "Ploss"]],
    "Read the line from right to left: the power loss P loss is equal to the input power P in minus the output power P out.":
      [["the power loss P loss", "Ploss"], ["the input power P in", "Pin"], ["minus the output power P out", "Pout"]],
    "Substitute the input power P in by the output power P out divided by the efficiency eta, from the second step.":
      [["the input power P in", "Pin"], ["the output power P out", "Pout"], ["the efficiency eta", "η"]],
    "Write the output power P out divided by the efficiency eta as the output power P out times 1 over eta. It is the same number.":
      [["the output power P out", "Pout"], ["the efficiency eta", "η"], ["1 over eta", "η"]],
    "Write the second output power P out as the output power P out times 1. Multiplying by 1 changes nothing, and it gives us the 1 we need.":
      [["the output power P out times 1", "Pout"]],
    "Both terms now have the factor P out. Factor it out: the power loss P loss is equal to the output power P out, times 1 over eta minus 1.":
      [["the power loss P loss", "Ploss"], ["the output power P out", "Pout"]],
    "With numbers: a laptop charger delivers an output power P out of 60 watts at an efficiency eta of 0.8. Put both values into the formula.":
      [["an output power P out of 60",["Pout", "60"]], ["an efficiency eta of 0.8",["η", "0.8"]], ["With numbers", "@write"], ["into the formula", "@done"]],
    "1 divided by 0.8 is 1.25.":
      [["1.25", "1.25"]],
    "1.25 minus 1 is 0.25.":
      [["0.25", "0.25"]],
    "60 times 0.25 is 15. The power loss P loss is 15 watts, and all of it becomes heat in the charger.":
      [["The power loss P loss is 15",["Ploss", "15"]]],
    "Check: the input power P in is 60 plus 15, which is 75 watts, and 60 divided by 75 gives back the efficiency eta of 0.8.":
      [["the input power P in", "Pin"], ["75 watts", "75"], ["the efficiency eta of 0.8", "η"]],
    "To sum up: the efficiency eta is equal to the output power P out divided by the input power P in. The power loss P loss is equal to the output power P out, times 1 over eta minus 1.":
      [["the efficiency eta",["η", "@write:2"]], ["The power loss P loss", "Ploss"], ["times 1 over eta minus 1", "@done"]],
  },
  'pe-l1/conversion-schemes': {
    "Two kinds of power in, AC or DC, and two kinds out. That gives exactly four conversions, and each one has its own converter.":
      [["Two kinds of power in", "@draw"], ["AC or DC",["fig:AC#1", "fig:DC#1"]], ["four conversions",["fig:Rectifier", "fig:Inverter", "fig:Cycloconverter", "fig:Buck-Boost"]]],
    "A laptop charger, a phone charger and a battery charger are all rectifiers: they take AC from the socket and give DC.":
      [["A laptop charger", "@write"], ["are all rectifiers", "@done"]],
    "A solar inverter feeds panel power into the AC grid, and an electric car uses an inverter to drive its AC motor from the DC battery.":
      [["A solar inverter", "@write"], ["an inverter", "@done"]],
    "A computer power supply makes the low voltages its chips need from a higher DC rail.":
      [["A computer power supply", "@write"], ["higher DC rail", "@done"]],
    "An industrial motor drive takes the fixed 50 hertz of the grid and gives the motor whatever frequency sets its speed.":
      [["An industrial motor drive", "@write"], ["sets its speed", "@done"]],
    "So for any device, ask two questions: what does the source give, and what does the load want? The pair names the converter.":
      [["So for any device", "@write"], ["what does the source give", "@write:2"], ["names the converter", "@done"]],
    "A worked example: a phone charger. First question: the source is the wall socket, AC at 230 volts and 50 hertz.":
      [["A worked example", "@write"], ["the wall socket", "@done"]],
    "To sum up: AC to DC is a rectifier, DC to AC an inverter, DC to DC a buck, boost or buck-boost, and AC to AC a cycloconverter.":
      [["To sum up", "@write"], ["AC to AC a cycloconverter", "@done"]],
  },
  'pe-l1/history': {
    "Keep that phrase: the semiconductor revolution is the one force called critical.":
      [["Keep that phrase", "@write"], ["called critical", "@done"]],
    "Before any of that, in the late 1800s, came the war of currents. On top, Thomas Edison and his DC system: a generator, a long line, and lamps at the end.":
      [["the war of currents", "@draw"], ["Thomas Edison", "fig:Edison: DC"], ["a generator", "fig:G#1"], ["lamps at the end", "fig:high loss"]],
    "DC could not change its voltage, so the long line ran at the low voltage the lamps use, and it lost a lot of power on the way.":
      [["DC could not change", "@write"], ["on the way", "@done"]],
    "Below, Nikola Tesla and George Westinghouse: polyphase AC with transformers. A transformer steps the voltage up for the long line, and down again at the load.":
      [["Nikola Tesla and George Westinghouse",["fig:Tesla, Westinghouse: AC", "@write"]], ["steps the voltage up", "fig:step up"], ["down again at the load",["fig:step down", "@done"]]],
    "Why does a higher voltage help? Let us derive the line loss. The transmitted power P is equal to the line voltage V times the line current I. Divide both sides by the line voltage V.":
      [["The transmitted power P", "P"], ["the line voltage V times the line current I", "V"], ["line current I", "I"], ["Divide both sides", "@write"], ["by the line voltage V", "@done"]],
    "The line loss P loss is the voltage drop V R along the line, times the line current I. By Ohm's law the voltage drop V R is equal to the line resistance R times the line current I. Substitute it.":
      [["The line loss P loss", "Ploss"], ["the voltage drop V R along the line", "VR"], ["times the line current I", "I"], ["the line resistance R times", "R"]],
    "The line current I times the line current I is the line current I squared.":
      [["the line current I squared", "I"]],
    "Now substitute the line current I by the transmitted power P divided by the line voltage V, from the first step.":
      [["the line current I by", "I"], ["the transmitted power P divided by the line voltage V", "P"], ["V", "V"]],
    "Bring the line resistance R up into the numerator. The line loss P loss is equal to the line resistance R times the transmitted power P squared, divided by the line voltage V squared.":
      [["the line resistance R up", "R"], ["The line loss P loss", "Ploss"], ["the transmitted power P squared", "P"], ["the line voltage V squared", "V"]],
    "The line voltage V is squared in the denominator. Ten times the voltage gives one hundredth of the loss.":
      [["The line voltage V",["V", "@write"]], ["one hundredth of the loss",["Ploss", "@done"]]],
    "With numbers: a transmitted power P of 100 kilowatts, a line resistance R of 0.5 ohms and a line voltage V of 1 kilovolt. Put the values in.":
      [["a transmitted power P of 100 kilowatts", "P"], ["a line resistance R of 0.5 ohms",["R", "0.5"]], ["a line voltage V of 1 kilovolt", "V"], ["With numbers", "@write"], ["Put the values in", "@done"]],
    "0.5 times 10 to the 4 is 5000. The line loss P loss is 5000 watts, 5 kilowatts, which is 5 percent of the power.":
      [["The line loss P loss is 5000",["Ploss", "5000"]]],
    "Check the long way: the line current I is 100 kilowatts divided by 1 kilovolt, 100 amps, and 0.5 times 100 squared is 5000 watts.":
      [["the line current I", "I"], ["100 amps", "100A"]],
    "Now let a transformer step the line voltage V up to 10 kilovolts. The denominator becomes 10 to the 8, and the line loss P loss drops to 50 watts.":
      [["the line voltage V up to 10 kilovolts",["V", "@write"]], ["the line loss P loss drops to 50 watts",["50", "@done"]]],
    "Exercise 1 asks why modern power systems operate in AC. Three drivers: transformers make high-voltage, low-loss transmission possible; generators and most industrial motors are AC machines; and the grid grew from Tesla's design, standardised at 50 or 60 hertz and three phases.":
      [["Three drivers", "@write"], ["transformers make", "@write:2"], ["and three phases", "@done"]],
    "Now the devices. In 1902 came the mercury arc rectifier, by Peter Cooper Hewitt: the first high-power AC to DC converter, for electrolysis, traction and manufacturing.":
      [["Now the devices", "@draw"], ["1902", "fig:1902"], ["the mercury arc rectifier", "fig:mercury arc"]],
    "1926: the thyratron vacuum tube, by Irving Langmuir at General Electric, used in traction, lighting control, radio and the first computers.":
      [["1926",["fig:1926", "@write"]], ["the first computers", "@done"]],
    "1947: the point-contact transistor at Bell Labs, by Bardeen, Brattain and Shockley. It was germanium: slow, expensive and thermally unstable.":
      [["1947",["fig:1947", "@write"]], ["thermally unstable", "@done"]],
    "1957: the silicon controlled rectifier, the SCR, by Gordon Hall at General Electric. Modern power electronics begins, and AC motors replace DC motors in traction.":
      [["1957",["fig:1957", "@write"]], ["in traction", "@done"]],
    "1960: the MOSFET, by Atalla and Kahng at Bell Labs, then in 1982 the IGBT, by Jayant Baliga. Switched-mode power supplies and microcontrollers follow.":
      [["1960",["fig:MOSFET", "@write"]], ["in 1982 the IGBT", "fig:IGBT"], ["follow", "@done"]],
    "From 2010: wide bandgap devices, gallium nitride and silicon carbide. Faster, more efficient, more stable when hot, and much smaller converters.":
      [["From 2010",["fig:GaN, SiC", "@write"]], ["much smaller converters", "@done"]],
    "A warning: Lecture 3 gives different years for three devices: the SCR in 1956, the MOSFET in 1959 and the IGBT in 1977. If both years are offered, take the Lecture 3 year.":
      [["A warning", "@write"], ["the SCR in 1956", "1956"], ["the MOSFET in 1959", "1959"], ["the IGBT in 1977",["1977", "@done"]]],
    "To sum up: AC won because transformers raise the voltage, and the line loss P loss falls with the line voltage V squared. Then came mercury arc, thyratron, transistor, SCR, MOSFET, IGBT, and now gallium nitride and silicon carbide.":
      [["To sum up", "@write"], ["the line loss P loss", "Ploss"], ["the line voltage V squared",["V", "@done:2"]], ["silicon carbide", "@done"]],
  },
  'pe-l1/components-applications': {
    "What is inside a converter? Only a few parts. On the left, the active component: the transistor, a switch the controller turns on and off.":
      [["What is inside", "@draw"], ["the transistor", "fig:transistor"]],
    "Active means commanded: the control circuit decides when the transistor switches.":
      [["Active means commanded", "@write"], ["when the transistor switches", "@done"]],
    "Everything else is passive: the diode, the resistor, the inductor, the capacitor and the transformer.":
      [["the diode",["fig:diode", "@write"]], ["the resistor", "fig:resistor"], ["the inductor", "fig:inductor"], ["the capacitor", "fig:capacitor"], ["the transformer",["fig:transformer", "@done"]]],
    "The transistor and the diode together are the semiconductor devices.":
      [["The transistor and the diode", "@write"], ["the semiconductor devices",["fig:semiconductor devices", "@done"]]],
    "The trap: the diode is a semiconductor, but it is passive. It conducts or blocks as the circuit dictates; nobody commands it.":
      [["the diode is a semiconductor",["fig:diode", "@write"]], ["nobody commands it", "@done"]],
    "Converters span an enormous range of power. Energy harvesting for sensors runs on micro watts, implants on milli watts, and phone chargers on about 10 watts.":
      [["Converters span", "@draw"], ["sensors", "fig:sensors, IoT"], ["implants", "fig:implants"], ["phone chargers", "fig:chargers"]],
    "Electric cars use tens of kilowatts, wind and solar inverters megawatts, industrial drives tens of megawatts, and an HVDC link a couple of gigawatts.":
      [["Electric cars",["fig:EVs", "@write"]], ["wind and solar inverters", "fig:wind, solar"], ["industrial drives", "fig:drives"], ["an HVDC link",["fig:HVDC", "@done"]]],
    "Electric drives: an industrial motor drive is AC to AC, and an electric car drivetrain is DC to AC for the motor, plus DC to DC.":
      [["Electric drives", "@write"], ["plus DC to DC", "@done"]],
    "Electric car chargers and charging stations take AC or DC in, and put DC into the battery.":
      [["Electric car chargers", "@write"], ["into the battery", "@done"]],
    "Renewables: a wind power system converts AC to AC or DC, and a solar PV system converts DC to AC or DC.":
      [["Renewables", "@write"], ["DC to AC or DC", "@done"]],
    "And in transmission, FACTS devices, such as the static var compensator, the STATCOM and the active power filter, are DC to AC converters. They compensate reactive power on the fly and filter harmonics.":
      [["FACTS devices", "@write"], ["are DC to AC converters", "@done"]],
    "A worked example: trace the power through an electric car. Grid, charger, battery, inverter, motor, and a DC-DC branch for the 12 volt systems.":
      [["A worked example", "@draw"], ["Grid", "fig:grid"], ["charger", "fig:charger"], ["battery", "fig:battery"], ["inverter", "fig:inverter"], ["motor", "fig:motor"], ["a DC-DC branch", "fig:DC-DC"], ["12 volt systems", "fig:12 V systems"]],
    "To sum up: one active part, the transistor; the rest, diode included, are passive. Converters run from micro watts to gigawatts, in chargers, drives, cars, renewables and the grid.":
      [["To sum up", "@write"], ["are passive", "@done:2"], ["and the grid", "@done"]],
  },
};
