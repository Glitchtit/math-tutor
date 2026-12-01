// Pre-scripted lecture highlights for pe-system (format: js/content/cues.js).
export default {
  'pe-system/system-diagram': {
    'A hospital cannot lose its power, not even for a minute. In this lesson you design its backup system: solar panels, a battery, power converters, and a switch that cuts the building loose from a failed grid.':
      [['In this lesson', '@draw'], ['solar panels', 'fig:PV'], ['a battery', 'fig:battery'], ['power converters', ['fig:boost', 'fig:inverter']], ['a switch', 'fig:switch'], ['a failed grid', 'fig:grid']],
    'Exercise 6, question 2 asks for three things: draw this system, size its battery, and size its solar array. This lesson is the drawing; the next two do the sizing.':
      [['asks for three things', '@write:2'], ['size its solar array', '@done:2']],
    'Every converter is drawn as the same box: a square cut by a diagonal. The upper-left corner shows what goes in, the lower-right corner what comes out.':
      [['Every converter', '@draw']],
    'A straight line means D C, a wave means A C. So a box with a wave in and a line out is a rectifier: A C to D C, from Lecture 5.':
      [['a rectifier', 'fig:rectifier'], ['So a box', '@write']],
    'Line in and line out is a D C D C converter, a buck or a boost, from Lecture 4.':
      [['a D C D C converter', 'fig:DC-DC'], ['Line in', '@write']],
    'And line in, wave out, is an inverter: D C to A C, from Lecture 6.':
      [['an inverter', 'fig:inverter'], ['And line in', '@write']],
    'Now build the hospital system, one piece at a time. Start with the solar panels, P V. They give D C, but their voltage is low, and it changes with the sunlight.':
      [['Start with the solar panels', '@draw'], ['P V', 'fig:PV']],
    'So a boost converter lifts it onto one fixed D C voltage, the D C link. From Lecture 4: the output voltage V o is equal to the source voltage V s divided by 1 minus the duty cycle D, always higher than the input.':
      [['a boost converter', 'fig:boost'], ['the D C link', 'fig:DC link'], ['From Lecture 4', '@write'], ['the output voltage V o', 'Vo'], ['the source voltage V s', 'Vs'], ['the duty cycle D', 'D'], ['always higher', '@done']],
    'Next the battery. It stores D C, so it can sit right on the D C link, charging when there is spare power and discharging when there is not.':
      [['Next the battery', '@draw'], ['It stores', 'fig:battery'], ['on the D C link', 'fig:DC link']],
    'If the battery voltage is different from the D C link voltage, a bidirectional D C D C converter goes in between. It boosts while the battery discharges, and bucks while it charges.':
      [['If the battery voltage', '@draw'], ['a bidirectional', 'fig:bidirectional'], ['It boosts', 'fig:boost'], ['bucks', 'fig:buck']],
    'Then the building itself. Its loads want 230 volts A C at 50 hertz, so an inverter turns the D C link into the A C bus that feeds them.':
      [['Then the building', '@draw'], ['Its loads', 'fig:loads'], ['230 volts', 'fig:230 V, 50 Hz'], ['an inverter', 'fig:inverter']],
    'Last, the grid, through a transformer and a switch. When the grid fails, the switch opens, and the building runs as an island on its battery and the sun.':
      [['Last', '@draw'], ['the grid', 'fig:grid'], ['a transformer', 'fig:transformer'], ['a switch', 'fig:switch'], ['the switch opens', 'fig:switch']],
    'Put the four pieces together, and you have the answer to part a: the diagram of the course solution.':
      [['Put the four pieces', '@draw']],
    'Here is the recipe behind it, link by link. First, list every source and every load, and mark each one A C or D C.':
      [['every source', ['fig:PV', 'fig:battery', 'fig:grid']], ['every load', 'fig:loads']],
    'The P V gives a low, changing D C voltage, so a boost converter lifts it onto the D C link.':
      [['The P V', 'fig:PV'], ['a boost converter', 'fig:boost'], ['the D C link', 'fig:DC link']],
    'The battery is D C as well: straight onto the D C link, or through a bidirectional converter if the voltages differ.':
      [['The battery', 'fig:battery'], ['the D C link', 'fig:DC link']],
    'The loads need A C, so an inverter feeds the A C bus at 230 volts and 50 hertz.':
      [['The loads', 'fig:loads'], ['an inverter', 'fig:inverter'], ['the A C bus', 'fig:230 V, 50 Hz']],
    'Finally, the grid connects to the A C bus through a transformer and a switch that opens during an outage.':
      [['the grid', 'fig:grid'], ['a transformer', 'fig:transformer'], ['a switch', 'fig:switch']],
    'Well done. The wind generator gives A C of changing frequency, so a rectifier puts it on the D C link, and the battery needs its bidirectional converter. Everything after the D C link stays the same.':
      [['Well done', '@draw'], ['The wind generator', 'fig:wind'], ['a rectifier', 'fig:rectifier'], ['the D C link', 'fig:DC link'], ['the battery', 'fig:battery']],
    'Every converter also loses a little power as heat. Its efficiency eta is the output power P out divided by the input power P in.':
      [['as heat', '@write:2'], ['Its efficiency eta', 'η'], ['the output power P out', 'Pout'], ['the input power P in', 'Pin'], ['the input power', '@done:2']],
    'Follow the power from the sun to the loads. The P V power P p v enters the boost converter, with efficiency eta b. The D C link power P d c enters the inverter, with efficiency eta inv. The A C power P a c reaches the loads.':
      [['Follow the power', '@draw'], ['P p v', 'fig:P_pv'], ['eta b', 'fig:η_b'], ['P d c', 'fig:P_dc'], ['eta inv', 'fig:η_inv'], ['P a c', 'fig:P_ac'], ['reaches the loads', 'fig:loads']],
    'Each converter gives out its efficiency times its input. The A C power P a c is equal to eta inv times the D C link power P d c, and P d c is equal to eta b times the P V power P p v. Put the second into the first.':
      [['Each converter', '@write'], ['The A C power P a c', 'Pac'], ['eta inv', 'ηinv'], ['the D C link power P d c', 'Pdc'], ['eta b', 'ηb'], ['the P V power P p v', 'Ppv'], ['Put the second', '@done']],
    'Divide both sides by the P V power P p v.':
      [['the P V power P p v', 'Ppv']],
    'On the right, the P V power P p v over itself is 1, so it cancels.':
      [['the P V power P p v', 'Ppv']],
    'The A C power P a c divided by the P V power P p v is the overall efficiency eta. So the overall efficiency eta is equal to eta inv times eta b: efficiencies along a chain multiply.':
      [['The A C power P a c', 'Pac'], ['the P V power P p v', 'Ppv'], ['So the overall efficiency eta', 'η'], ['eta inv', 'ηinv'], ['times eta b', 'ηb']],
    'With numbers: a boost efficiency eta b of 0.96, an inverter efficiency eta inv of 0.95, and a P V power P p v of 500 kilowatts.':
      [['With numbers', '@write'], ['a boost efficiency eta b', 'ηb'], ['an inverter efficiency eta inv', 'ηinv'], ['a P V power P p v', 'Ppv'], ['500 kilowatts', '@done']],
    '0.95 times 0.96 is 0.912: that is the overall efficiency eta.':
      [['is 0.912', '0.912']],
    '0.912 times 500 gives an A C power P a c of 456 kilowatts. The other 44 kilowatts become heat.':
      [['an A C power P a c', 'Pac'], ['456', '456']],
    'Check: 456 divided by 500 is 0.912, the same overall efficiency eta.':
      [['the same overall efficiency eta', 'η']],
    'Part d of the exercise asks what each converter controls. During an outage the inverter alone must hold the bus voltage v at 230 volts and 50 hertz. With the grid connected, the grid holds the voltage, and the inverter only sets its current i. Control is taught in the Lecture 8 lessons.':
      [['During an outage', '@write:2'], ['the bus voltage v', 'v'], ['its current i', 'i'], ['Control is taught', '@done:2']],
    'To sum up: P V, boost converter, D C link with the battery, inverter, A C bus, and a switch to the grid. Along the chain, the overall efficiency eta is the product of the converter efficiencies.':
      [['To sum up', '@write'], ['the overall efficiency eta', 'η'], ['the product of', '@done']],
  },
  'pe-system/battery-sizing': {
    'The power P is 500 kilowatts all day, except from 16:00 to 21:00, when it rises to 750 kilowatts.':
      [['The power P', '@write'], ['750 kilowatts', '@done']],
    'A battery stores energy, not power. The energy E is the power P times the time it flows, delta t. 500 kilowatts for one hour is 500 kilowatt hours.':
      [['A battery stores energy', '@write'], ['The energy E', 'E'], ['the power P', 'P'], ['delta t', 'Δt'], ['for one hour', '@done']],
    'The first block: 500 kilowatts for 16 hours, from midnight to 16:00. That is 8000 kilowatt hours.':
      [['The first block', '@write'], ['8000', '8000']],
    'The evening peak: 750 kilowatts for 5 hours adds 3750 kilowatt hours.':
      [['The evening peak', '@write'], ['3750', '3750']],
    'And the last 3 hours, back at 500 kilowatts, add 1500 kilowatt hours.':
      [['And the last', '@write'], ['1500', '1500']],
    'Add the three areas: the daily energy E day is 13250 kilowatt hours.':
      [['Add the three areas', '@write'], ['the daily energy E day', 'Eday'], ['13250', '13250']],
    'Why a sum of rectangles? The energy is the integral of the power P of t over time, from 0 to 24 hours. Split that integral where the power jumps, at 16 and at 21 hours.':
      [['The energy is the integral', '@write'], ['the power P of t', 'P'], ['from 0 to 24 hours', '@done']],
    'On each piece the power is a constant: P 1, then P 2, then P 3.':
      [['P 1', 'P1'], ['P 2', 'P2'], ['P 3', 'P3']],
    'Call each width delta t. The daily energy E day is the power P 1 times delta t 1, plus P 2 times delta t 2, plus P 3 times delta t 3: height times width, block by block.':
      [['The daily energy E day', 'Eday'], ['the power P 1', 'P1'], ['delta t 1', 'Δt1'], ['P 2', 'P2'], ['delta t 2', 'Δt2'], ['P 3', 'P3'], ['delta t 3', 'Δt3']],
    'Now the hospital numbers. First the heights: the powers P 1 and P 3 are 500 kilowatts, and P 2 is 750 kilowatts.':
      [['Now the hospital numbers', '@write'], ['the powers P 1', 'P1'], ['P 3', 'P3'], ['P 2 is', 'P2'], ['First the heights', '@done']],
    'Then the widths: delta t 1 is 16 hours, delta t 2 is 5 hours, and delta t 3 is 3 hours.':
      [['delta t 1', 'Δt1'], ['delta t 2', 'Δt2'], ['delta t 3', 'Δt3']],
    'Multiply each block. Kilowatts times hours gives kilowatt hours: 8000, 3750 and 1500.':
      [['8000', '8000'], ['3750', '3750'], ['1500', '1500']],
    'Add them: the daily energy E day is 13250 kilowatt hours.':
      [['the daily energy E day', 'Eday'], ['13250', '13250']],
    'Check it the way the course solution groups it: 19 hours at 500 kilowatts and 5 hours at 750 kilowatts give the same 13250.':
      [['19 hours', '19'], ['the same 13250', '13250']],
    'Now the margin. A battery should never be emptied completely, and it loses capacity as it ages. So the capacity E max is the daily energy E day, plus the margin m times E day.':
      [['Now the margin', '@write'], ['So the capacity E max', 'Emax'], ['the daily energy E day', 'Eday'], ['the margin m', 'm'], ['times E day', '@done']],
    'Write the daily energy E day as E day times 1. Multiplying by 1 changes nothing, but now both terms have the same shape.':
      [['Write the daily energy', '@write'], ['the daily energy E day', 'Eday'], ['Multiplying by 1', '@done']],
    'Factor out the daily energy E day: what is left in the bracket is 1 plus the margin m.':
      [['the daily energy E day', 'Eday'], ['the margin m', 'm']],
    'Write the bracket first: the capacity E max is equal to 1 plus the margin m, times the daily energy E day.':
      [['the capacity E max', 'Emax'], ['the margin m', 'm'], ['the daily energy E day', 'Eday']],
    'With numbers: a margin m of 20 percent, which is 0.2, and a daily energy E day of 13250 kilowatt hours.':
      [['With numbers', '@write'], ['a margin m', 'm'], ['a daily energy E day', 'Eday'], ['kilowatt hours', '@done']],
    '1.2 times 13250 is 15900 kilowatt hours.':
      [['15900', '15900']],
    'A megawatt hour is 1000 kilowatt hours, so the capacity E max is 15.9 megawatt hours: exactly the course answer.':
      [['the capacity E max', 'Emax'], ['15.9', '15.9']],
    'Check: the capacity E max minus the daily energy E day is 2650, and that is 0.2 times 13250.':
      [['the capacity E max', 'Emax'], ['the daily energy E day', 'Eday'], ['2650', '2650']],
    'The battery must also deliver the highest power the building ever draws: the peak power P peak of 750 kilowatts, plus a power margin m P of 10 percent. Same recipe: put both in.':
      [['The battery must', '@write'], ['the peak power P peak', 'Ppeak'], ['a power margin m P', 'mP'], ['put both in', '@done']],
    '1.1 times 750: the maximum discharge power P max is 825 kilowatts.':
      [['the maximum discharge power P max', 'Pmax'], ['825', '825']],
    'Check: 825 minus 750 is 75, which is 0.1 times 750.':
      [['75', '75']],
    'Your turn. A library draws 150 kilowatts at night, 350 kilowatts from 6:00 to 18:00, and 250 kilowatts in the evening.':
      [['Your turn', '@draw'], ['150 kilowatts', 'fig:150'], ['350 kilowatts', 'fig:350'], ['250 kilowatts', 'fig:250']],
    'To sum up: the daily energy E day is the area under the power curve, power times duration, block by block. The capacity E max is 1 plus the margin m, times E day. The maximum power P max is 1 plus the power margin m P, times the peak power P peak.':
      [['To sum up', '@write'], ['The capacity E max', 'Emax'], ['the margin m', 'm'], ['The maximum power P max', 'Pmax'], ['the power margin m P', 'mP'], ['the peak power P peak', 'Ppeak'], ['the margin m', '@done']],
  },
  'pe-system/pv-sizing': {
    'Write that as an energy balance over the sunny hours T sun. The P V power without margin, P 0, times T sun, is equal to the capacity E max, plus the load power P load times T sun.':
      [['Write that as', '@write'], ['P 0', 'P0'], ['T sun', 'Tsun'], ['the capacity E max', 'Emax'], ['the load power P load', 'Pload'], ['is equal to', '@done:1']],
    'Divide every term by the sunny time T sun.':
      [['the sunny time T sun', 'Tsun']],
    'T sun over T sun is 1, so it cancels on the left and in the last term.':
      [['T sun', 'Tsun']],
    'The capacity E max divided by the sunny time T sun is the charging power P charge: the power that fills the battery in exactly T sun hours.':
      [['The capacity E max', 'Emax'], ['the sunny time T sun', 'Tsun'], ['the charging power P charge', 'Pcharge']],
    'Add the 10 percent margin: the P V power P gen is equal to 1 plus the margin m, times the sum of P charge and the load power P load.':
      [['the P V power P gen', 'Pgen'], ['the margin m', 'm'], ['P charge', 'Pcharge'], ['the load power P load', 'Pload']],
    'Now the hospital numbers. The charging power P charge is the capacity E max, 15900 kilowatt hours, divided by the sunny time T sun, 8 hours.':
      [['Now the hospital numbers', '@write'], ['The charging power P charge', 'Pcharge'], ['the capacity E max', 'Emax'], ['the sunny time T sun', 'Tsun'], ['divided by', '@done']],
    'Kilowatt hours divided by hours gives kilowatts: the charging power P charge is 1987.5 kilowatts.':
      [['the charging power P charge', 'Pcharge'], ['1987.5', '1987.5']],
    'Now the P V power P gen: put in the margin m of 0.1, the charging power P charge, and the load power P load of 500 kilowatts.':
      [['the P V power P gen', 'Pgen'], ['the margin m', 'm'], ['the charging power P charge', 'Pcharge'], ['the load power P load', 'Pload']],
    'Inside the bracket, 1987.5 plus 500 is 2487.5.':
      [['2487.5', '2487.5']],
    '1.1 times 2487.5: the P V power P gen is 2736 kilowatts, about 2.74 megawatts. The course rounds the charging power P charge to 2 megawatts first, and gets 2.75.':
      [['the P V power P gen', 'Pgen'], ['the charging power P charge', 'Pcharge']],
    'Check: without the margin, 2487.5 kilowatts minus the load power P load leaves 1987.5 for the battery, and 8 hours of that is the full 15900 kilowatt hours.':
      [['the load power P load', 'Pload'], ['15900', '15900']],
    'The night energy E night, block by block: 750 kilowatts from 16:00 to 21:00, then 500 until midnight, and 500 from midnight to 8:00. First the widths.':
      [['The night energy E night', '@write'], ['First the widths', '@done']],
    'Multiply each block: 3750, 1500 and 4000.':
      [['3750', '3750'], ['1500', '1500'], ['4000', '4000']],
    'Add them: the night energy E night is 9250 kilowatt hours, the course value.':
      [['the night energy E night', 'Enight'], ['9250', '9250']],
    'The same P V formula, with the night energy E night in place of the capacity. Put in all the values.':
      [['the night energy E night', 'Enight']],
    'Add the load power P load: 1156.25 plus 500 is 1656.25.':
      [['the load power P load', 'Pload'], ['1656.25', '1656.25']],
    '1.1 times 1656.25: the P V power P gen is about 1822 kilowatts, the 1.82 megawatts of the course.':
      [['the P V power P gen', 'Pgen']],
    'Check: 1656.25 minus 500, times 8 hours, gives back the 9250 kilowatt hours of the night.':
      [['9250', '9250']],
    'Your turn: the library again. Its battery capacity E max is 7920 kilowatt hours, and its panels produce from 9:00 to 15:00.':
      [['Your turn', '@draw'], ['from 9:00 to 15:00', ['fig:9:00', 'fig:15:00']]],
    'To sum up: the charging power P charge is the energy to store divided by the sunny time T sun. The P V power P gen is 1 plus the margin m, times P charge plus the load power P load.':
      [['To sum up', '@write'], ['the charging power P charge', 'Pcharge'], ['the sunny time T sun', 'Tsun'], ['The P V power P gen', 'Pgen'], ['the margin m', 'm'], ['the load power P load', 'Pload'], ['the margin m', '@done']],
  },
};
