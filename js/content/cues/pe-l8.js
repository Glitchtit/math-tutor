// Pre-scripted lecture highlights for pe-l8 (format: js/content/cues.js).
export default {
  'pe-l8/pwm-power': {
    'A fan that changes speed, an L E D that dims, an assembly line that stops on the millimetre: all of them control power by switching. This lecture is about how the switching commands are made, and how a controller keeps the output where you want it.':
      [['A fan', '@write'], ['This lecture is about', '@write:2'], ['where you want it', '@done:2']],
    'Power electronics uses only one of them, pulse-width modulation. Here is why. On the left, a variable resistor R v in series with the load R L sets the power, but it burns the difference as heat.':
      [['Here is why', '@draw'], ['a variable resistor R v', 'fig:R_v'], ['the load R L', 'fig:R_L#1']],
    'On the right, a switch S applies the full voltage in pulses. An ideal switch has either no voltage across it or no current through it, so the switch power, the voltage times the current, is zero.':
      [['a switch S', 'fig:S'], ['so the switch power', '@write'], ['is zero', '@done'], ['so the switch power', 'PS'], ['the voltage times the current', ['vS', 'iS']]],
    'Here is one period of the signal, labelled: the pulse height V max, the on-time t on, the period T, and the average V 0.':
      [['Here is one period', '@draw'], ['the pulse height V max', 'fig:Vmax'], ['the on-time t on', 'fig:ton'], ['the period T', 'fig:T'], ['the average V 0', 'fig:V0']],
    'Two numbers describe it. The duty cycle D is the on-time t on divided by the period T. The switching frequency f s is 1 divided by the period T.':
      [['Two numbers', '@write'], ['The duty cycle D is', '@write:2'], ['1 divided by the period T', '@done:2'], ['The duty cycle D', 'D'], ['the on-time t on divided', 'ton'], ['by the period T', 'T#1'], ['The switching frequency f s', 'fs']],
    'Now the key result, the average voltage V 0. The average is the area under one period, divided by the period T. Split the period at the on-time t on.':
      [['Now the key result', '@write'], ['The average is', '@write:2'], ['Split the period', '@done:2'], ['the average voltage V 0', 'V0'], ['divided by the period T', 'T'], ['at the on-time t on', 'ton']],
    'Integrate each piece. The constant V max over the on-time t on gives the area V max times t on, and the integral of zero is zero.':
      [['The constant V max', 'Vmax'], ['over the on-time t on', 'ton']],
    'The on-time t on over the period T is the duty cycle D. So the average voltage V 0 is equal to the pulse height V max times the duty cycle D.':
      [['is the duty cycle D', 'D'], ['the pulse height V max', 'Vmax']],
    'With numbers: a pulse height V max of 24 volts, a switching frequency f s of 20 kilohertz, and an on-time t on of 20 microseconds. First, the period T is 1 over the switching frequency f s.':
      [['With numbers', '@write'], ['1 over the switching frequency', '@done'], ['a pulse height V max of 24 volts', 'Vmax'], ['the period T is', 'T'], ['over the switching frequency f s', 'fs']],
    '20 microseconds over 50 microseconds is 0.4. The microseconds cancel, and 0.4 is the duty cycle D.':
      [['0.4 is the duty cycle D', 'D']],
    'Check with the formula: the duty cycle D is 0.4, and 0.4 times the pulse height V max of 24 volts is 9.6 volts.':
      [['the duty cycle D is 0.4', 'D'], ['the pulse height V max', 'Vmax']],
    'Every P W M signal in power electronics is made the same way: a slow reference is compared with a fast carrier. D C to D C converters usually use a sawtooth carrier, inverters a triangle carrier.':
      [['Every P W M signal', '@write'], ['a slow reference', '@write:2'], ['a triangle carrier', '@done:2']],
    'To sum up: the average voltage V 0 is the duty cycle D times the pulse height V max. The duty cycle D is the on-time t on over the period T, and the switching frequency f s is 1 over the period T.':
      [['To sum up', '@write'], ['the average voltage V 0', '@write:2'], ['1 over the period T', '@done:2'], ['the average voltage V 0', 'V0'], ['the duty cycle D times', 'D'], ['the pulse height V max', 'Vmax'], ['the on-time t on', 'ton'], ['the switching frequency f s', 'fs']],
  },
  'pe-l8/pwm-dcdc': {
    'In the buck converter lab you set the duty cycle on a function generator. In a real converter a modulator makes the P W M signal itself, from a single number, the duty cycle D. Here is the circuit.':
      [['In the buck converter lab', '@draw'], ['a single number, the duty cycle D', 'fig:D']],
    'Two signals go into a comparator: the duty cycle D and a sawtooth carrier c of t. While the duty cycle D is greater than or equal to the carrier c of t, its output is high and the buck switch is on.':
      [['a comparator', 'fig:comparator'], ['the duty cycle D and', 'fig:D'], ['a sawtooth carrier c of t', 'fig:c(t)'], ['While the duty cycle', '@write'], ['the buck switch is on', '@done'], ['greater than or equal to the carrier', 'D'], ['the buck switch', 'fig:buck']],
    'The rule: the switching signal S is 1 while the duty cycle D is greater than or equal to the carrier c of t, and 0 while it is smaller.':
      [['The rule', '@write'], ['the switching signal S is 1', '@write:2'], ['while it is smaller', '@done:2'], ['the switching signal S', 'S'], ['the duty cycle D is greater', 'D'], ['the carrier c of t', 'c']],
    'In a real chip the carrier rises to a carrier peak V c, and the reference is a control voltage v ref. The switch turns off at the instant t 1, where the rising carrier, V c times t 1 over the period T, reaches the reference v ref.':
      [['In a real chip', '@write'], ['The switch turns off', '@write:2'], ['reaches the reference v ref', '@done:2'], ['a carrier peak V c', 'Vc'], ['a control voltage v ref', 'vref'], ['the instant t 1', 't1'], ['over the period T', 'T']],
    'Multiply both sides by the period T, to clear the fraction.':
      [['by the period T', 'T']],
    'Divide both sides by the carrier peak V c.':
      [['by the carrier peak V c', 'Vc']],
    'The turn-off instant t 1 over the period T is the duty cycle D. So the duty cycle D is equal to the reference v ref divided by the carrier peak V c.':
      [['is the duty cycle D', 'D'], ['the reference v ref divided by the carrier peak V c', 'vref'], ['V c', 'Vc']],
    'With numbers: the carrier peak V c is 5 volts, the reference v ref is 2 volts, and the switching frequency f s is 50 kilohertz. Put both voltages into the formula.':
      [['With numbers', '@write'], ['Put both voltages', '@write:3'], ['into the formula', '@done'], ['the carrier peak V c is 5 volts', 'Vc'], ['the reference v ref is 2', 'vref']],
    'Now the period T is 1 over the switching frequency f s, 1 over 50 000 hertz.':
      [['the period T is 1 over the switching frequency f s', 'T'], ['f s', 'fs']],
    'The turn-off instant t 1 is the duty cycle D times the period T.':
      [['The turn-off instant t 1 is', 't1']],
    'Check: at 8 microseconds the carrier c is 5 volts times 8 over 20, which is 2 volts, exactly the reference v ref.':
      [['exactly the reference v ref', 'vref']],
    'Hysteresis control responds very fast, limits the ripple by itself, and is simple and stable. But its switching frequency varies, and it is sensitive to noise on the measurement. Inverters use the same idea on their output current.':
      [['Hysteresis control responds', '@write'], ['But its switching frequency varies', '@write:2'], ['on the measurement', '@done:2'], ['its switching frequency varies', 'fs']],
    'To sum up: with a carrier rising to the carrier peak V c, the duty cycle D is the reference v ref divided by V c, and the switch turns off at t 1, equal to the duty cycle D times the period T.':
      [['To sum up', '@write'], ['the duty cycle D is', '@write:2'], ['times the period T', '@done:2'], ['the reference v ref', 'vref'], ['divided by V c', 'Vc'], ['turns off at t 1', 't1']],
  },
  'pe-l8/spwm-half-bridge': {
    'The rule is the same as for D C to D C: the switching signal S w is 1 while the reference v star is greater than or equal to the carrier v c, and 0 otherwise. A three-phase inverter uses three references, 120 degrees apart.':
      [['The rule is the same', '@write'], ['the switching signal S w is 1', '@write:2'], ['and 0 otherwise', '@done:2'], ['the switching signal S w', 'Sw'], ['the reference v star is greater', 'v'], ['the carrier v c', 'vc']],
    'Now the half-bridge inverter. Two capacitors split the D C voltage V D C into two halves. The output v o is taken between the midpoint a of switches S 1 and S 2, and the capacitor midpoint n.':
      [['Now the half-bridge', '@draw'], ['Two capacitors', ['fig:VDC/2#1', 'fig:VDC/2#2']], ['The output v o', 'fig:vo'], ['the midpoint a', 'fig:a'], ['switches S 1 and S 2', ['fig:S1', 'fig:S2']], ['the capacitor midpoint n', 'fig:n']],
    'Two states. S 1 on and S 2 off puts plus V D C over 2 on the output. S 2 on and S 1 off puts minus V D C over 2. The two switches of one leg are never on together: that would short the D C source.':
      [['S 1 on', 'fig:S1'], ['S 2 on', 'fig:S2']],
    'Two indices describe sinusoidal P W M. The amplitude modulation index m a is the reference peak V ref divided by the carrier peak V c. The frequency modulation ratio m f is the carrier frequency f c divided by the reference frequency f.':
      [['Two indices', '@write'], ['The amplitude modulation index m a is', '@write:2'], ['divided by the reference frequency f', '@done:2'], ['The amplitude modulation index m a', 'ma'], ['the reference peak V ref', 'Vref'], ['the carrier peak V c', 'Vc'], ['The frequency modulation ratio m f', 'mf'], ['the carrier frequency f c', 'fc'], ['the reference frequency f', 'f']],
    'For the half-bridge, the fundamental amplitude V 1 is equal to the amplitude modulation index m a times half the D C voltage V D C, as long as m a stays between 0 and 1.':
      [['For the half-bridge', '@write'], ['between 0 and 1', '@done'], ['the fundamental amplitude V 1', 'V1'], ['the amplitude modulation index m a', 'ma'], ['the D C voltage V D C', 'VDC']],
    'Usually you know the voltage you want, so solve for the amplitude modulation index m a. Start from: the fundamental amplitude V 1 is equal to m a times the D C voltage V D C over 2.':
      [['Usually you know', '@write'], ['Start from', '@write:2'], ['over 2.', '@done:2'], ['the fundamental amplitude V 1 is equal', 'V1'], ['m a times', 'ma'], ['the D C voltage V D C over', 'VDC']],
    'Divide both sides by the D C voltage V D C.':
      [['by the D C voltage', 'VDC']],
    'Swap the two sides: the amplitude modulation index m a is equal to 2 times the fundamental amplitude V 1, divided by the D C voltage V D C.':
      [['the amplitude modulation index m a is', 'ma'], ['the fundamental amplitude V 1', 'V1'], ['the D C voltage V D C', 'VDC']],
    'With numbers: a D C voltage V D C of 400 volts and a wanted fundamental amplitude V 1 of 150 volts. Substitute.':
      [['With numbers', '@write'], ['Substitute', '@done'], ['a D C voltage V D C of 400', 'VDC'], ['a wanted fundamental amplitude V 1', 'V1']],
    '300 over 400 is 0.75: the amplitude modulation index m a is 0.75, below 1, so the modulation is linear.':
      [['the amplitude modulation index m a is 0.75', 'ma']],
    'The carrier runs at a carrier frequency f c of 2.5 kilohertz, the reference at a frequency f of 50 hertz. Substitute them into the frequency modulation ratio m f.':
      [['a carrier frequency f c', 'fc'], ['a frequency f of 50', 'f'], ['the frequency modulation ratio m f', 'mf']],
    'Check: 0.75 times 400 over 2 is 0.75 times 200, which is 150 volts, the fundamental amplitude V 1 we wanted.':
      [['the fundamental amplitude V 1 we wanted', 'V1']],
    'To sum up: the amplitude modulation index m a is the reference peak over the carrier peak, the frequency modulation ratio m f is the carrier frequency over the reference frequency, and the half-bridge gives a fundamental amplitude V 1 of m a times half the D C voltage V D C.':
      [['To sum up', '@write'], ['the amplitude modulation index m a is', '@write:2'], ['the D C voltage V D C', '@done:2'], ['the amplitude modulation index m a is', 'ma'], ['the frequency modulation ratio m f', 'mf'], ['a fundamental amplitude V 1', 'V1']],
  },
  'pe-l8/bipolar-full-bridge': {
    'Exercise 6, problem 1: a full-bridge inverter with bipolar switching, a D C voltage V D C of 400 volts, and a target fundamental amplitude of 230 root 2 volts. Here is the circuit.':
      [['Exercise 6, problem 1', '@draw'], ['a D C voltage V D C of 400', 'fig:VDC']],
    'Four switches. S 1 and S 3 form leg A, S 2 and S 4 form leg B. The load sits between the two leg midpoints, so the output v A B is the leg voltage v A minus the leg voltage v B.':
      [['S 1 and S 3 form leg A', ['fig:S1', 'fig:S3']], ['S 2 and S 4 form leg B', ['fig:S2', 'fig:S4']], ['the two leg midpoints', ['fig:A', 'fig:B']], ['so the output', '@write'], ['minus the leg voltage v B', '@done'], ['the output v A B is', 'vAB'], ['the leg voltage v A minus', 'vA'], ['the leg voltage v B', 'vB']],
    'Bipolar switching works the switches in diagonal pairs. S 1 with S 4 puts plus V D C on the load; S 2 with S 3 puts minus V D C. Only two levels.':
      [['S 1 with S 4', ['fig:S1', 'fig:S4']], ['S 2 with S 3', ['fig:S2', 'fig:S3']]],
    'So for the bipolar full bridge, the fundamental amplitude V 1 is equal to the amplitude modulation index m a times the D C voltage V D C. Let us see why, one carrier period at a time.':
      [['So for the bipolar full bridge', '@write'], ['the fundamental amplitude V 1 is', '@write:2'], ['times the D C voltage V D C.', '@done:2'], ['the fundamental amplitude V 1', 'V1'], ['the amplitude modulation index m a', 'ma'], ['times the D C voltage', 'VDC']],
    'Within one short carrier period the reference v star is almost constant. The triangle sweeps evenly from minus 1 to plus 1, so it is below the reference for the fraction d: v star minus minus 1, over 1 minus minus 1. Minus minus 1 is plus 1.':
      [['Within one short carrier period', '@write'], ['The triangle sweeps', '@write:2'], ['over 1 minus minus 1.', '@done:2'], ['the fraction d', 'd']],
    '1 plus 1 is 2. So the on-fraction d of the pair S 1 and S 4 is the reference v star plus 1, over 2.':
      [['the on-fraction d', 'd']],
    'The average v av over that period: plus V D C for the fraction d, and minus V D C for the rest, 1 minus d. Multiply out the second product.':
      [['The average v av', 'vav']],
    'Take the D C voltage V D C out as a common factor: 2 d minus 1, times V D C.':
      [['Take the D C voltage V D C out', 'VDC']],
    'Plus 1 minus 1 is zero. The local average v av is the reference v star times the D C voltage V D C: the output follows the sine.':
      [['The local average v av is', 'vav']],
    'At the peak of the sine, the reference v star equals the amplitude modulation index m a, and the average there is the fundamental amplitude V 1.':
      [['the amplitude modulation index m a', 'ma'], ['the fundamental amplitude V 1', 'V1']],
    'Read it right to left: the amplitude modulation index m a is equal to the fundamental amplitude V 1 divided by the D C voltage V D C.':
      [['the amplitude modulation index m a is equal', 'ma'], ['the fundamental amplitude V 1 divided', 'V1']],
    'Now Exercise 6, problem 1 a. Substitute the fundamental amplitude V 1, 230 root 2 volts, and the D C voltage V D C, 400 volts.':
      [['Now Exercise 6', '@write'], ['Substitute the fundamental', '@write:3'], ['400 volts.', '@done'], ['the fundamental amplitude V 1', 'V1'], ['the D C voltage V D C', 'VDC']],
    'Divided by 400: the amplitude modulation index m a is 0.8132. That is part a.':
      [['the amplitude modulation index m a is 0.8132', 'ma']],
    'The frequency modulation ratio m f is the carrier frequency f c, 10 kilohertz, divided by the reference frequency f, 50 hertz.':
      [['The frequency modulation ratio m f', 'mf'], ['the carrier frequency f c', 'fc'], ['the reference frequency f', 'f']],
    'For the switching sequence in part b: how long is the pair S 1 and S 4 on at the peak? Substitute the reference v star, equal to m a, 0.8132, into the on-fraction d.':
      [['into the on-fraction d', 'd']],
    'Halved: the on-fraction d is 0.9066.':
      [['the on-fraction d is 0.9066', 'd']],
    'The carrier period T c is 1 over the carrier frequency f c, 1 over 10 000 hertz, which is 100 microseconds.':
      [['The carrier period T c', 'Tc']],
    'The on-time t on is the on-fraction d times the carrier period T c.':
      [['The on-time t on', 'ton']],
    'To sum up: the bipolar full bridge gives a fundamental amplitude V 1 of m a times V D C. At the reference peak, the pair S 1 and S 4 is on for the fraction d, 1 plus m a over 2, of each carrier period T c.':
      [['To sum up', '@write'], ['gives a fundamental amplitude', '@write:2'], ['each carrier period T c', '@done:2'], ['a fundamental amplitude V 1', 'V1'], ['of m a times V D C', 'ma'], ['for the fraction d', 'd']],
  },
  'pe-l8/unipolar-multilevel': {
    'In short, the output v A B is v A minus v B, and it takes three values.':
      [['In short', '@write'], ['takes three values', '@done'], ['the output v A B is', 'vAB'], ['v A minus v B', 'vA'], ['v B', 'vB']],
    'With numbers: a carrier frequency f c of 4 kilohertz and a reference frequency f of 50 hertz. First the frequency modulation ratio m f.':
      [['With numbers', '@write'], ['First the frequency', '@write:3'], ['modulation ratio m f.', '@done'], ['a carrier frequency f c', 'fc'], ['a reference frequency f', 'f'], ['the frequency modulation ratio m f', 'mf']],
    'With bipolar switching, the first harmonic cluster sits at the frequency f h equal to m f times the reference frequency f.':
      [['the frequency f h', 'fh'], ['m f times', 'mf']],
    'With unipolar switching, it sits at 2 times m f, times the reference frequency f.':
      [['2 times m f', 'mf'], ['the reference frequency f', 'f']],
    'Phase-shifted P W M instead gives all N minus 1 carriers the full height and shifts each one by 360 degrees divided by N minus 1. It shares the power equally between the cells, which suits cascaded H-bridges and modular multilevel converters.':
      [['Phase-shifted P W M', '@write'], ['shifts each one', '@write:2'], ['divided by N minus 1', '@done:2'], ['divided by N minus 1', 'N']],
    'Five levels: how many carriers, and which shift? The number of carriers n c is the number of levels N minus 1.':
      [['Five levels', '@write'], ['The number of carriers', '@write:3'], ['N minus 1.', '@done'], ['The number of carriers n c', 'nc'], ['the number of levels N', 'N']],
    'Phase-shifted: 360 degrees divided by the number of carriers n c.':
      [['the number of carriers n c', 'nc']],
    'Level-shifted: the height 2, from minus 1 to plus 1, divided by the number of carriers n c.':
      [['the number of carriers n c', 'nc']],
    'To sum up: unipolar switching gives three levels and pushes the first harmonics to 2 m f times the reference frequency f. An N-level inverter needs N minus 1 carriers, stacked in level-shifted P W M, or shifted by 360 degrees over N minus 1 in phase-shifted P W M.':
      [['To sum up', '@write'], ['pushes the first harmonics', '@write:2'], ['in phase-shifted P W M', '@done:2'], ['to 2 m f', 'mf'], ['the reference frequency f', 'f'], ['needs N minus 1 carriers', 'N']],
  },
  'pe-l8/space-vector': {
    'Three-phase inverters in drives, grid converters, STATCOMs and U P S systems often use space-vector P W M. It gets about 15 percent more voltage out of the same D C link. Here is the inverter.':
      [['Here is the inverter', '@draw']],
    'Each leg has an upper and a lower switch, and the upper switches S 1, S 2 and S 3 decide everything: a 1 means that phase sits on the positive rail, a 0 means it sits on the negative rail.':
      [['the upper switches S 1, S 2 and S 3', ['fig:S1', 'fig:S2', 'fig:S3']], ['decide everything', '@write'], ['the negative rail', '@done']],
    'Take state 100 with a D C voltage V D C of 600 volts: phase a is at 600 volts, phases b and c are at 0. The line voltage v a b is v a minus v b.':
      [['Take state 100', '@write'], ['The line voltage v a b', '@write:3'], ['minus v b.', '@done'], ['The line voltage v a b', 'vab'], ['is v a minus', 'va'], ['minus v b', 'vb']],
    'The line voltage v b c is v b minus v c, 0 minus 0.':
      [['The line voltage v b c', 'vbc']],
    'The line voltage v c a is v c minus v a, 0 minus 600.':
      [['The line voltage v c a', 'vca']],
    'Draw each active state as a vector. They point 60 degrees apart and form a hexagon: V 1, 100, along phase a, V 2, 110, at 60 degrees, and so on round to V 6, 101. The two zero vectors sit at the centre.':
      [['Draw each active state', '@draw'], ['V 1, 100, along phase a', 'fig:V1(100)'], ['V 2, 110, at 60', 'fig:V2(110)'], ['V 6, 101', 'fig:V6(101)'], ['The two zero vectors', 'fig:000,111']],
    'The six vectors cut the plane into six sectors of 60 degrees each, numbered I to VI.':
      [['six sectors of 60 degrees', '@write'], ['numbered I to VI', '@done']],
    'Inside each switching period T s, vector V 1 is applied for the time T 1 and V 2 for the time T 2. The zero vectors fill the rest: the time T 0 is equal to T s minus the sum of T 1 and T 2.':
      [['Inside each switching period', '@write'], ['the time T 0 is equal', '@write:2'], ['T 1 and T 2.', '@done:2'], ['the time T 0 is equal', 'T0'], ['T s minus', 'Ts'], ['the sum of T 1', 'T1'], ['and T 2', 'T2']],
    'The switching sequence in sector I is symmetrical: 000, 100, 110, 111, and back again. Each step changes only one switch, which keeps the switching losses low.':
      [['The switching sequence', '@write'], ['and back again', '@done']],
    'With numbers: a switching period T s of 100 microseconds, a time T 1 of 30 microseconds and a time T 2 of 45 microseconds. Substitute.':
      [['With numbers', '@write'], ['Substitute', '@done'], ['a switching period T s', 'Ts'], ['a time T 1', 'T1'], ['a time T 2', 'T2']],
    'Now the 15 percent. Sinusoidal P W M reaches a phase amplitude of V D C over 2; space-vector P W M reaches the circle inside the hexagon, V D C over root 3. Write each as the D C voltage V D C times a fraction.':
      [['Now the 15 percent', '@write'], ['Write each as', '@write:2'], ['times a fraction', '@done:2'], ['the D C voltage V D C times', 'VDC']],
    'The D C voltage V D C cancels, top and bottom.':
      [['The D C voltage V D C cancels', 'VDC']],
    'With a D C voltage V D C of 600 volts. Sinusoidal P W M first: V D C over 2.':
      [['With a D C voltage', '@write'], ['V D C over 2.', '@done'], ['With a D C voltage V D C', 'VDC']],
    'To sum up: eight states, a hexagon of six active vectors, and in each sector two active vectors plus zero vectors, with the zero time T 0 equal to T s minus T 1 plus T 2. The reward is 2 over root 3, about 15 percent, more voltage.':
      [['To sum up', '@write'], ['eight states', '@write:2'], ['more voltage', '@done:2'], ['the zero time T 0', 'T0'], ['equal to T s', 'Ts'], ['minus T 1', 'T1'], ['plus T 2', 'T2']],
  },
  'pe-l8/control-loops': {
    'Modulation turns a duty cycle into switching. But who chooses the duty cycle? If the load or the input voltage changes, a fixed duty cycle gives the wrong output. That is the job of the control system.':
      [['Modulation turns', '@draw']],
    'In a nutshell: a controller takes a reference setpoint, sends a command signal to the plant, here the converter, and the plant produces the output.':
      [['In a nutshell', '@write'], ['a controller takes', 'fig:controller'], ['a reference setpoint', 'fig:reference'], ['a command signal', 'fig:command'], ['the plant', 'fig:plant'], ['produces the output', 'fig:output'], ['produces the output', '@done']],
    'Open loop is the simplest: a fixed duty cycle D goes to the P W M modulator, which switches the buck converter. Information flows one way only.':
      [['Open loop is', '@draw'], ['a fixed duty cycle D', 'fig:D'], ['the P W M modulator', 'fig:PWM'], ['the buck converter', 'fig:buck']],
    'It is simple, cheap and fast, but nothing notices when the input voltage V s drops: the output voltage v o, equal to the duty cycle D times V s, drops with it.':
      [['nothing notices', '@write'], ['drops with it', '@done'], ['the input voltage V s', 'Vs'], ['the output voltage v o', 'vo'], ['the duty cycle D times V s', 'D']],
    'Closed loop measures the output y and feeds it back. At the summing junction, the error e is the reference r minus the measured output y. The controller turns the error into the duty cycle D.':
      [['Closed loop measures', '@draw'], ['the output y', 'fig:y'], ['the error e', 'fig:e'], ['the reference r', 'fig:r'], ['The controller turns', 'fig:controller'], ['the duty cycle D', 'fig:D']],
    'Write it down: the error e of t is equal to the reference r of t minus the actual output y of t.':
      [['Write it down', '@write'], ['the actual output y of t', '@done'], ['the error e of t', 'e'], ['the reference r of t', 'r'], ['output y of t', 'y']],
    'In formulas: the controller output u is the proportional gain K p times the error e, plus the integral gain K i times the integral of the error, plus the derivative gain K d times the derivative of the error with respect to time t. Drop the last term for P I, and the last two for P.':
      [['In formulas', '@write'], ['the controller output u', '@write:2'], ['with respect to time t', '@done:2'], ['the controller output u', 'u'], ['the proportional gain K p', 'Kp'], ['the integral gain K i', 'Ki'], ['the derivative gain K d', 'Kd']],
    'Tuning is a trade-off. A larger proportional gain K p reacts faster but overshoots more; a larger integral gain K i removes the error faster but oscillates more; a larger derivative gain K d damps the overshoot but amplifies noise. In power electronics, P I is the usual choice.':
      [['Tuning is a trade-off', '@write'], ['amplifies noise', '@done'], ['A larger proportional gain K p', 'Kp'], ['a larger integral gain K i', 'Ki'], ['a larger derivative gain K d', 'Kd']],
    'Why does the integral remove the error? Suppose the error stays at a constant value E. Substitute it into the P I law, with tau as the variable of integration.':
      [['Why does the integral', '@write'], ['Substitute it', '@write:2'], ['the variable of integration', '@done:2'], ['a constant value E', 'E']],
    'The constant error E comes out of the integral.':
      [['The constant error E', 'E']],
    't minus 0 is t. So the integral part, the integral gain K i times the error E times the time t, grows for as long as any error remains. It only stops growing when the error is zero.':
      [['the integral gain K i times the error E times the time t', 'Ki'], ['the error E times', 'E'], ['the time t', 't']],
    'With numbers: a buck converter should give 12 volts but gives 11.5, so the error E is 0.5 volts. The proportional gain K p is 0.05 per volt, the integral gain K i is 20 per volt-second, and we look after a time t of 10 milliseconds.':
      [['With numbers', '@write'], ['and we look after', '@write:3'], ['10 milliseconds.', '@done'], ['the error E is 0.5 volts', 'E'], ['The proportional gain K p', 'Kp'], ['the integral gain K i', 'Ki'], ['a time t of 10', 't']],
    'Check: subtract the P part from the controller output u, and 0.1 is left, exactly the integral gain K i times the error E times the time t.':
      [['the controller output u', 'u'], ['the integral gain K i times the error E times the time t', 'Ki']],
    'To sum up: closed loop feeds back the output y, and the error e is the reference r minus y. A P I controller adds the integral gain K i times the integral of the error, which keeps growing until the error is zero.':
      [['To sum up', '@write'], ['the error e is', '@write:2'], ['until the error is zero', '@done:2'], ['the error e is the reference r', 'e'], ['the reference r', 'r'], ['minus y', 'y'], ['the integral gain K i', 'Ki']],
  },
  'pe-l8/cascaded-modes': {
    'One loop is often not enough. A converter must keep its output voltage right, and at the same time keep its current safe. The answer is cascaded control: loops inside loops.':
      [['One loop is often', '@draw']],
    'The outer loop compares the reference voltage v ref with the measured voltage and outputs a reference current i ref. The inner loop compares that reference current i ref with the measured current and drives the P W M.':
      [['the reference voltage v ref', 'fig:vref'], ['outputs a reference current i ref', 'fig:iref'], ['The inner loop compares', '@write'], ['drives the P W M', '@done'], ['that reference current i ref', 'iref'], ['drives the P W M', 'fig:PWM']],
    'The inner current loop is fast, microseconds. The outer voltage or power loop is slower, milliseconds. Drives add a speed or torque loop outside that, and robots a position loop outside that.':
      [['The inner current loop is fast', '@write'], ['The outer voltage', '@write:2'], ['outside that,', '@done']],
    'The rule of thumb: tune the inner loop 5 to 10 times faster than the outer loop, so the outer loop sees a current that simply follows its reference.':
      [['The rule of thumb', '@write'], ['faster than the outer loop', '@done']],
    'With numbers: the outer loop settles in a time t o of 10 milliseconds. The slowest allowed inner loop responds in t o over 5.':
      [['With numbers', '@write'], ['The slowest allowed', '@write:3'], ['t o over 5.', '@done'], ['a time t o of 10', 'to']],
    'The fastest you need is t o over 10.':
      [['t o over 10', 'to']],
    'Now Exercise 6, problem 2 d: a hospital with solar panels, a battery and a connection to the grid. During a grid outage the switch to the grid is open, and nobody else sets the voltage of the building.':
      [['Now Exercise 6', '@draw'], ['solar panels', 'fig:PV'], ['a battery', 'fig:battery'], ['a connection to the grid', 'fig:grid'], ['the switch to the grid is open', 'fig:open']],
    'So the battery inverter must form the mains itself, 230 volts at 50 hertz. Its controlled variable is its output voltage v. The solar converter controls the voltage v at the panels.':
      [['So the battery inverter', 'fig:DC/AC'], ['must form the mains', '@write'], ['at the panels', '@done'], ['its output voltage v', 'fig:v#2'], ['the voltage v at the panels', 'fig:v#1']],
    'With the grid connected, the utility already fixes the voltage through the transformer. Two voltage sources in parallel would fight, so the battery inverter switches to controlling its current i.':
      [['With the grid connected', '@draw'], ['through the transformer', 'fig:grid'], ['controlling its current i', 'fig:i']],
    'In grid-connected mode the controlled variable is the current i, and with the voltage fixed, the current sets the power P the battery delivers.':
      [['In grid-connected mode', '@write'], ['the battery delivers', '@done']],
    'To sum up: cascaded loops, with the inner current loop 5 to 10 times faster than the outer voltage loop. In island mode the inverter controls the voltage v; connected to the grid it controls the current i. From here, Power Electronics 2 and the courses on drives, design and control go deeper.':
      [['To sum up', '@write'], ['cascaded loops', '@write:2'], ['controls the current i.', '@done:2'], ['the inner current loop', 'ti'], ['the outer voltage loop', 'to'], ['controls the voltage v', 'v'], ['controls the current i', 'i']],
  },
};
