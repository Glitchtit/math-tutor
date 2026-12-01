// Power Electronics chapter 0 — lesson slopes-areas: derivative as slope, integral as area, averages, volt-seconds.
// Numbers computed in the scratchpad (pe-foundations-a.py).
const S = String.raw;

const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;

const HOOK_SVG = `<svg viewBox="0 0 420 232" role="img" aria-label="Buck converter waveforms: the inductor voltage v_L steps between a positive and a negative value; the inductor current i_L is a zigzag of straight ramps around its average.">
  <path class="ax" d="M40 60H405M40 15V110M40 210H405M40 120V215"/>
  <path class="sch" d="M40 60V25H96V95H180V25H236V95H320V25H376V95H400"/>
  <path class="sch" d="M40 185L96 135L180 185L236 135L320 185L376 135L400 149"/>
  <path class="dim" d="M40 160H400"/>
  ${txt(6, 32, 'v_L')}${txt(6, 142, 'i_L')}${txt(404, 76, 't', 'svgtxt')}${txt(404, 226, 't', 'svgtxt')}${txt(250, 176, 'average', 'svgtxt')}
</svg>`;

const SLOPE_SVG = `<svg viewBox="0 0 320 190" role="img" aria-label="A straight rising current ramp with a right triangle under it: the run delta t along the time axis and the rise delta i; the slope is delta i over delta t.">
  <path class="ax" d="M40 165H300M40 165V15"/>
  <path class="sch" d="M50 140L290 40"/>
  <path class="sa" style="stroke-width:2;fill:none" d="M110 115H230"/>
  <path class="sb" style="stroke-width:2;fill:none" d="M230 115V65"/>
  ${txt(160, 136, 'Δt', 'ca')}${txt(238, 96, 'Δi', 'cb')}${txt(296, 182, 't', 'svgtxt')}${txt(24, 22, 'i', 'svgtxt')}${txt(56, 40, 'slope = Δi / Δt', 'svgtxt-i')}
</svg>`;

const AREA_SVG = `<svg viewBox="0 0 440 180" role="img" aria-label="Two areas. Left: a flat step of 12 V lasting 5 microseconds forms a rectangle. Right: a ramp from 0 to 2 A over 10 microseconds forms a triangle.">
  <path class="ax" d="M30 150H200M30 150V20M250 150H425M250 150V20"/>
  <rect x="30" y="50" width="110" height="100" class="fa" fill-opacity="0.18"/>
  <path class="sch" d="M30 50H140V150"/>
  <polygon points="250,150 390,50 390,150" class="fg" fill-opacity="0.18"/>
  <path class="sch" d="M250 150L390 50V150"/>
  ${txt(146, 56, '12 V')}${txt(66, 170, '5 µs')}${txt(396, 56, '2 A')}${txt(296, 170, '10 µs')}
</svg>`;

const VS_SVG = `<svg viewBox="0 0 420 200" role="img" aria-label="Inductor voltage of a buck converter from 12 V to 5 V: plus 7 V for 5 microseconds (area A+ above the axis), then minus 5 V for 7 microseconds (area A− below the axis).">
  <path class="ax" d="M40 100H405M40 20V185"/>
  <rect x="40" y="30" width="100" height="70" class="fa" fill-opacity="0.2"/>
  <rect x="140" y="100" width="140" height="50" class="fb" fill-opacity="0.2"/>
  <path class="sch" d="M40 100V30H140V150H280V30H320"/>
  ${txt(46, 24, '+7 V')}${txt(286, 164, '−5 V')}${txt(76, 72, 'A+', 'ca')}${txt(196, 132, 'A−', 'cb')}${txt(66, 120, '5 µs')}${txt(190, 92, '7 µs')}${txt(26, 22, 'v_L')}
</svg>`;

const RAMP = { vL: 1, L: 2, di: 3, dt: 4, r: 5, c: 8 };
const AVG = { Vs: 1, D: 2, Ts: 3, v: 4, z: 5, A: 6, B: 7, c: 8 };

export const lesson = {
  id: 'slopes-areas',
  title: 'Slopes, areas and averages',
  blocks: [
    // 0
    { type: 'text', html: S`<p>Converter waveforms are made of straight ramps and flat steps. Two calculus ideas read them completely. The <b>derivative</b> is the slope: a current ramping at a constant rate means a constant inductor voltage, $v_L = L\,\frac{di}{dt}$. The <b>integral</b> is the area under the graph: rectangles and triangles. Divide the area of one period by the period and you get the <b>average</b> value, the DC part a converter delivers.</p>` },
    // 1
    { type: 'figure', svg: HOOK_SVG, caption: S`A buck converter: the inductor voltage $v_L$ steps between two values, and the inductor current $i_L$ ramps up and down in straight lines around its average.` },
    // 2
    { type: 'figure', svg: SLOPE_SVG, caption: S`For a straight line, the derivative is exactly rise over run: $\frac{di}{dt} = \frac{\Delta i}{\Delta t}$.` },
    // 3
    { type: 'derive', symbolic: true, title: S`Current ripple: a constant inductor voltage makes a straight ramp`, colors: RAMP, steps: [
      { kind: 'sub', label: S`Straight line: $\frac{di}{dt} = \frac{\Delta i}{\Delta t}$`,
        from: S`\T{vL-1}{v_L} = \T{L-1}{L}\,\T{r-1}{\frac{di}{dt}}\qquad \frac{di}{dt} = \T{r-2}{\frac{\Delta i}{\Delta t}}`,
        to: S`\T{vL-1}{v_L} = \T{L-1}{L}\,\T{r-2}{\frac{\Delta i}{\Delta t}}`, arrows: { 'r-2': 'straight line' },
        why: S`On a straight ramp the slope is the same everywhere, so the derivative is the rise $\Delta i$ over the run $\Delta t$.` },
      { kind: 'both', label: S`Both sides $\times\Delta t$`,
        from: S`\T{vL-1}{v_L} = \T{L-1}{L}\,\frac{\T{di-1}{\Delta i}}{\T{dt-1}{\Delta t}}`,
        to: S`\T{vL-1}{v_L}\cdot\T{dt-2}{\Delta t} = \T{L-1}{L}\,\frac{\T{di-1}{\Delta i}}{\T{dt-1}{\Delta t}}\cdot\T{dt-3}{\Delta t}`,
        why: S`We want the current change $\Delta i$. It is divided by $\Delta t$; multiplying both sides by $\Delta t$ undoes that.` },
      { kind: 'cancel', label: S`$\frac{\Delta t}{\Delta t} = 1$`,
        to: S`\T{vL-1}{v_L}\cdot\T{dt-2}{\Delta t} = \T{L-1}{L}\,\T{di-1}{\Delta i}`,
        why: S`On the right, divided by $\Delta t$ and multiplied by $\Delta t$ is $1$. The left side, volts times seconds, is the volt-second area of the inductor voltage.` },
      { kind: 'both', label: S`Both sides $\div L$`,
        to: S`\frac{\T{vL-1}{v_L}\,\T{dt-2}{\Delta t}}{\T{L-2}{L}} = \frac{\T{L-1}{L}\,\T{di-1}{\Delta i}}{\T{L-3}{L}}`,
        why: S`$\Delta i$ is multiplied by $L$; dividing both sides by $L$ undoes that.` },
      { kind: 'cancel', label: S`$\frac{L}{L} = 1$`,
        to: S`\frac{\T{vL-1}{v_L}\,\T{dt-2}{\Delta t}}{\T{L-2}{L}} = \T{di-1}{\Delta i}`,
        why: S`On the right, $L$ on top and underneath divide to $1$.` },
      { kind: 'result', label: 'Read it from right to left',
        to: S`\T{di-1}{\Delta i} = \frac{\T{vL-1}{v_L}\,\T{dt-2}{\Delta t}}{\T{L-2}{L}}`, arrows: { 'di-1': 'swap sides' },
        why: S`The current change is the volt-seconds divided by the inductance: the ripple formula of every converter.` },
    ] },
    // 4
    { type: 'derive', title: S`With numbers: $v_L = 20$ V for $\Delta t = 10\ \mu$s across $L = 100\ \mu$H`, given: S`\T{vL-0}{v_L} = 20\text{ V},\quad \T{dt-0}{\Delta t} = 10\ \mu\text{s},\quad \T{L-0}{L} = 100\ \mu\text{H}`, colors: RAMP, steps: [
      { kind: 'sub', label: 'Put the values into the result',
        from: S`\Delta i = \frac{\T{vL-x}{v_L}\,\T{dt-x}{\Delta t}}{\T{L-x}{L}}\qquad v_L = \T{vL-1}{20},\ \Delta t = \T{dt-1}{10\cdot 10^{-6}},\ L = \T{L-1}{100\cdot 10^{-6}}`,
        to: S`\Delta i = \frac{\T{vL-1}{20}\cdot\T{dt-1}{10\cdot 10^{-6}}}{\T{L-1}{100\cdot 10^{-6}}}`, arrows: { 'vL-1': 'vL', 'dt-1': 'Δt', 'L-1': 'L' },
        why: S`micro means $10^{-6}$. Each number keeps the colour of the symbol it replaces.` },
      { kind: 'cancel', label: S`$\frac{10^{-6}}{10^{-6}} = 1$`,
        from: S`\Delta i = \frac{20\cdot 10\cdot\T{c-1}{10^{-6}}}{100\cdot\T{c-2}{10^{-6}}}`,
        to: S`\Delta i = \frac{20\cdot 10}{100}`,
        why: S`The same factor $10^{-6}$ on top and underneath divides to $1$.` },
      { kind: 'calc', label: S`$20\cdot 10$`, to: S`\Delta i = \frac{200}{100}`, why: S`$20\cdot 10 = 200$.` },
      { kind: 'calc', label: S`$200 \div 100$`, to: S`\Delta i = 2\text{ A}`, why: S`Volt-seconds per henry is ampere: the current rises by $2$ A.` },
      { kind: 'check', label: S`Back into $v_L = L\,\frac{\Delta i}{\Delta t}$`,
        from: S`L\,\frac{\T{di-x}{\Delta i}}{\Delta t}\qquad \Delta i = \T{di-1}{2}`,
        to: S`100\ \mu\text{H}\cdot\frac{\T{di-1}{2\text{ A}}}{10\ \mu\text{s}} = 20\text{ V} = v_L\ \checkmark`, arrows: { 'di-1': '' },
        why: S`$\frac{100}{10} = 10$ (the micros cancel), and $10\cdot 2 = 20$ V.` },
    ] },
    // 5
    { type: 'callout', kind: 'key', title: 'The capacitor: the mirror image', html: S`<p>A capacitor's current is its capacitance times the slope of its voltage, $i = C\,\frac{dv}{dt}$. A voltage ramping $5$ V in $50\ \mu$s has the slope $\frac{5}{0.000\,05} = 100\,000$ V/s, so $C = 10\ \mu$F carries $i = 0.000\,01\cdot 100\,000 = 1$ A. A flat (constant) voltage has slope $0$: no current. Likewise a constant inductor current means $v_L = 0$.</p>` },
    // 6
    { type: 'figure', svg: AREA_SVG, caption: S`Area under a graph: a flat step is a rectangle (height × width), a ramp from zero a triangle ($\frac12$ × base × height). The integral $\int v\,dt$ is exactly this area.` },
    // 7
    { type: 'widget', name: 'plot', config: {
      title: 'The average: pour the area out flat',
      functions: [{ expr: '(1-p)*48*(mod(x,1) < 0.25) + p*12', label: '$v(t)$ (V)' }],
      params: { p: { min: 0, max: 1, value: 0, step: 0.01, label: 'poured out' } },
      shade: { expr: '(1-p)*48*(mod(x,1) < 0.25) + p*12', from: 0, to: 3 },
      hlines: [12], xlim: [0, 3], ylim: [0, 52], xlabel: 't (periods)', ylabel: 'v (V)',
      animate: { param: 'p', from: 0, to: 1, duration: 4000 },
      caption: S`A pulse of $48$ V for a quarter of each period ($D = 0.25$). Poured out flat over the whole period, the same area fills up to $12$ V: the average.`,
    } },
    // 8
    { type: 'callout', kind: 'def', title: 'Average value of a periodic waveform', html: S`$$V_{avg} = \frac{1}{T_s}\int_0^{T_s} v\,dt = \frac{\text{area of one period}}{T_s}$$<p>Area above the axis counts plus, area below counts minus.</p>` },
    // 9
    { type: 'derive', symbolic: true, title: S`The average of a switched waveform: $V_s$ for $D\,T_s$, then $0$`, colors: AVG, steps: [
      { kind: 'expand', label: S`Cut the period at $D\,T_s$`,
        from: S`V_{avg} = \frac{1}{T_s}\int_0^{T_s} \T{v-1}{v}\,dt`,
        to: S`V_{avg} = \frac{1}{T_s}\Big(\int_0^{D T_s} \T{v-1}{v}\,dt + \int_{D T_s}^{T_s} \T{v-2}{v}\,dt\Big)`, map: { 'v-1': ['v-1', 'v-2'] }, arrows: { 'v-1': 'two pieces' },
        why: S`The waveform changes at $t = D\,T_s$, when the switch opens. The area of the whole period is the area of the on-piece plus the area of the off-piece.` },
      { kind: 'sub', label: S`On: $v = V_s$; off: $v = 0$`,
        to: S`V_{avg} = \frac{1}{T_s}\Big(\int_0^{D T_s} \T{Vs-1}{V_s}\,dt + \int_{D T_s}^{T_s} \T{z-1}{0}\,dt\Big)`,
        why: S`While the switch is on the waveform is the source voltage $V_s$; while it is off it is $0$.` },
      { kind: 'calculus', label: 'Rectangle: width × height',
        from: S`V_{avg} = \frac{1}{T_s}\Big(\T{A-1}{\int_0^{D T_s} V_s\,dt} + \int_{D T_s}^{T_s} 0\,dt\Big)`,
        to: S`V_{avg} = \frac{1}{T_s}\Big(\T{A-1}{D\,T_s\,V_s} + \int_{D T_s}^{T_s} 0\,dt\Big)`,
        why: S`A constant $V_s$ from $0$ to $D\,T_s$ is a rectangle: width $D\,T_s - 0 = D\,T_s$, height $V_s$.` },
      { kind: 'calculus', label: S`$\int 0\,dt = 0$`,
        from: S`V_{avg} = \frac{1}{T_s}\Big(D\,T_s\,V_s + \T{B-1}{\int_{D T_s}^{T_s} 0\,dt}\Big)`,
        to: S`V_{avg} = \frac{1}{T_s}\Big(D\,T_s\,V_s + \T{B-1}{0}\Big)`,
        why: S`A graph at height $0$ encloses no area.` },
      { kind: 'calc', label: S`$+\,0$ changes nothing`,
        from: S`V_{avg} = \frac{1}{T_s}\Big(D\,T_s\,V_s \T{B-1}{+ 0}\Big)`,
        to: S`V_{avg} = \frac{1}{T_s}\Big(D\,T_s\,V_s\Big)`,
        why: S`Adding $0$ leaves the area as it is.` },
      { kind: 'calc', label: S`$\frac{1}{T_s}\cdot X = \frac{X}{T_s}$`,
        to: S`V_{avg} = \frac{D\,T_s\,V_s}{T_s}`,
        why: S`Multiplying by $\frac{1}{T_s}$ is dividing by $T_s$: the area divided by the period.` },
      { kind: 'cancel', label: S`$\frac{T_s}{T_s} = 1$`,
        from: S`V_{avg} = \frac{D\,\T{c-1}{T_s}\,V_s}{\T{c-2}{T_s}}`,
        to: S`V_{avg} = D\,V_s`,
        why: S`$T_s$ on top and underneath divide to $1$. The average does not depend on the period, only on the duty cycle: this is the buck converter's $V_o = D\,V_s$.` },
    ] },
    // 10
    { type: 'derive', title: S`With numbers: $V_s = 48$ V, $D = 0.25$, $T_s = 20\ \mu$s`, given: S`\T{Vs-0}{V_s} = 48\text{ V},\quad \T{D-0}{D} = 0.25,\quad \T{Ts-0}{T_s} = 20\ \mu\text{s}`, colors: AVG, steps: [
      { kind: 'sub', label: 'Put the values into the area ÷ period',
        from: S`V_{avg} = \frac{\T{D-x}{D}\,\T{Ts-x}{T_s}\,\T{Vs-x}{V_s}}{\T{Tq-x}{T_s}}\qquad D = \T{D-1}{0.25},\ T_s = \T{Ts-1}{20\ \mu\text{s}},\ V_s = \T{Vs-1}{48\text{ V}}`,
        to: S`V_{avg} = \frac{\T{D-1}{0.25}\cdot\T{Ts-1}{20\ \mu\text{s}}\cdot\T{Vs-1}{48\text{ V}}}{\T{Ts-2}{20\ \mu\text{s}}}`, map: { 'Ts-1': ['Ts-1', 'Ts-2'] }, arrows: { 'D-1': 'D', 'Ts-1': 'Ts', 'Vs-1': 'Vs' },
        why: S`The period appears twice: in the width of the rectangle and underneath.` },
      { kind: 'calc', label: S`$0.25\cdot 20\ \mu$s`, to: S`V_{avg} = \frac{5\ \mu\text{s}\cdot 48\text{ V}}{20\ \mu\text{s}}`, why: S`The on-time is $0.25\cdot 20 = 5\ \mu$s.` },
      { kind: 'calc', label: S`$5\cdot 48$`, to: S`V_{avg} = \frac{240\ \mu\text{V}\cdot\text{s}}{20\ \mu\text{s}}`, why: S`The area of the pulse is $240$ microvolt-seconds.` },
      { kind: 'calc', label: S`$240 \div 20$`, to: S`V_{avg} = 12\text{ V}`, why: S`The micros cancel, and volt-seconds per second is volts.` },
      { kind: 'check', label: S`With $D\,V_s$`, from: S`D\,V_s\qquad D = \T{D-1}{0.25},\ V_s = \T{Vs-1}{48}`, to: S`\T{D-1}{0.25}\cdot\T{Vs-1}{48} = 12\text{ V} = V_{avg}\ \checkmark`,
        why: S`The short formula gives the same $12$ V.` },
    ] },
    // 11
    { type: 'guided', title: 'Your turn: the average of a triangle ripple', problem: S`The inductor current of a converter is a symmetric triangle: it ramps from $I_{min} = 3$ A up to $I_{max} = 5$ A and back down once every $T_s = 10\ \mu$s. Find its average $I_{avg} = \frac{\text{area of one period}}{T_s}$.`, steps: [
      { prompt: 'Split the area under one period into simple shapes:', show: S`a rectangle of height $I_{min}$ under the whole period, plus a triangle on top with base $T_s$ and height $I_{max} - I_{min}$.` },
      { prompt: S`The rectangle: $3$ A times $10\ \mu$s, in µA·s:`, ask: { kind: 'numeric', answer: '30', label: 'rectangle (µA·s) =' }, hint: S`Height times width: $3\cdot 10$.`, reveal: S`$3\text{ A}\cdot 10\ \mu\text{s} = 30\ \mu$A·s.` },
      { prompt: S`The triangle height $I_{max} - I_{min}$, in A:`, ask: { kind: 'numeric', answer: '2', label: 'height (A) =' }, hint: S`$5 - 3$.`, reveal: S`$5 - 3 = 2$ A: the ripple $\Delta i$.` },
      { prompt: S`The triangle area $\frac12\cdot 10\ \mu\text{s}\cdot 2$ A, in µA·s:`, ask: { kind: 'numeric', answer: '10', label: 'triangle (µA·s) =' }, hint: S`$\frac12\cdot 10\cdot 2$.`, reveal: S`$\frac12\cdot 10\cdot 2 = 10\ \mu$A·s.` },
      { prompt: S`The total area divided by $T_s$: the average current, in A:`, ask: { kind: 'numeric', answer: '4', label: 'Iavg (A) =' }, hint: S`$\frac{30 + 10}{10}$.`, reveal: S`$I_{avg} = \frac{40\ \mu\text{A}\cdot\text{s}}{10\ \mu\text{s}} = 4$ A.` },
    ], finale: S`$4$ A is exactly the midpoint $\frac{3 + 5}{2}$: the average of a symmetric triangle is halfway between its lowest and highest value.` },
    // 12
    { type: 'figure', svg: VS_SVG, caption: S`Volt-seconds: the area under $v_L$. A buck converter from $12$ V to $5$ V: $A_+ = 7\text{ V}\cdot 5\ \mu\text{s} = 35\ \mu$V·s, $A_- = -5\text{ V}\cdot 7\ \mu\text{s} = -35\ \mu$V·s. They cancel: in steady state the inductor current ends each period where it began.` },
    // 13
    { type: 'quiz', question: 'The current through an inductor rises along a straight line. What does the inductor voltage do meanwhile?',
      choices: ['It is zero', 'It is constant', 'It rises along a straight line too', S`It decays like $e^{-t/\tau}$`], answer: 1,
      explain: S`$v_L = L\,\frac{di}{dt}$, and a straight line has the same slope everywhere, so $v_L$ is constant. Zero voltage would mean a flat current.` },
  ],
  lecture: [
    { say: 'Every converter waveform is built from straight ramps and flat steps. Here is the inductor voltage v L of a buck converter, stepping between a positive and a negative value, and the inductor current i L it drives: a zigzag of straight ramps. Two ideas read these graphs: the slope and the area.', show: 1 },
    { say: 'The slope of a straight line is rise over run: the change in current, delta i, divided by the change in time, delta t. For a straight line, the derivative d i by d t is exactly this ratio.', clear: true, show: 2 },
    { say: 'The inductor law: the inductor voltage v L is equal to the inductance L times the derivative of the current with respect to time. On a straight ramp, put the current change delta i over the time interval delta t in place of the derivative.', show: 3, step: 0,
      moves: { 'r-2': 'The current change delta i over the time interval delta t slides in, in place of the derivative d i by d t.' } },
    { say: 'We want the current change delta i, the ripple. It is divided by the time interval delta t, so multiply both sides by the time interval delta t.', step: 1 },
    { say: 'On the right, delta t over delta t is 1. What is left says: the inductor voltage v L times the time interval delta t is equal to the inductance L times the current change delta i. Volts times seconds: remember these volt-seconds.', step: 2 },
    { say: 'Now the current change delta i is multiplied by the inductance L, so divide both sides by the inductance L.', step: 3 },
    { say: 'The inductance L over L is 1, and the current change delta i stands alone.', step: 4 },
    { say: 'Read it from right to left.', step: 5,
      moves: { 'di-1': 'The current change delta i crosses to the left: it is equal to the inductor voltage v L times the time interval delta t, divided by the inductance L.' } },
    { say: 'With numbers: an inductor voltage v L of 20 volts for a time interval delta t of 10 microseconds, across an inductance L of 100 microhenries.', clear: true, show: 4, step: 0,
      moves: { 'vL-1': '20 takes the place of the inductor voltage v L.', 'dt-1': '10 times 10 to the minus 6 takes the place of the time interval delta t.', 'L-1': 'And 100 times 10 to the minus 6 goes underneath, in place of the inductance L.' } },
    { say: 'The 10 to the minus 6 on top and the 10 to the minus 6 underneath divide to 1.', step: 1 },
    { say: '20 times 10 is 200.', step: 2 },
    { say: '200 divided by 100 is 2: the current rises by 2 amps. Volt-seconds per henry is amperes.', step: 3 },
    { say: 'Check: put the current change delta i back into the inductor law.', step: 4,
      moves: { 'di-1': 'The current change delta i of 2 amps slides in. 100 microhenries times 2 amps, divided by 10 microseconds, is 20 volts, the inductor voltage v L.' } },
    { say: 'The capacitor is the mirror image: the capacitor current i is equal to the capacitance C times the derivative of the capacitor voltage v with respect to time t.', clear: true,
      show: { type: 'board', title: 'The capacitor', tex: S`i = C\,\frac{dv}{dt}` } },
    { say: 'A voltage v ramping up 5 volts in 50 microseconds has the slope 5 divided by 0.00005 seconds, which is 100000 volts per second.',
      write: S`\frac{dv}{dt} = \frac{5\ \text{V}}{50\ \mu\text{s}} = \frac{5}{0.000\,05}\ \frac{\text{V}}{\text{s}} = 100\,000\ \text{V/s}` },
    { say: 'Times a capacitance C of 10 microfarads, 0.00001 farads, that is a current i of 1 amp. A flat voltage has slope 0, so a constant voltage v draws no current i.',
      write: S`i = 0.000\,01\ \text{F}\cdot 100\,000\ \text{V/s} = 1\ \text{A}` },
    { say: 'The other idea is area. A flat step makes a rectangle, and its area is height times width. A straight ramp from zero makes a triangle, and its area is one half, times the base, times the height.', clear: true, show: 6 },
    { say: 'The rectangle: 12 volts times 5 microseconds is 60 microvolt-seconds.',
      write: S`12\ \text{V}\cdot 5\ \mu\text{s} = 60\ \mu\text{V}\cdot\text{s}` },
    { say: 'The triangle: one half, times 10 microseconds, times 2 amps, is 10 microamp-seconds. The integral of a waveform is exactly this area.',
      write: S`\tfrac12\cdot 10\ \mu\text{s}\cdot 2\ \text{A} = 10\ \mu\text{A}\cdot\text{s}` },
    { say: 'The average of a periodic waveform: pour the area of one period out flat over the whole period. This pulse of 48 volts, on for a quarter of each period, flattens out to a level of 12 volts.', clear: true, show: 7 },
    { say: 'As a formula: the average voltage V avg is 1 over the switching period T s, times the integral of the voltage v over one period. In words: the area of one period, divided by the switching period T s.', clear: true,
      show: { type: 'board', title: 'Average value', tex: S`V_{avg} = \frac{1}{T_s}\int_0^{T_s} v\,dt = \frac{\text{area of one period}}{T_s}` } },
    { say: 'Let us average a switched waveform: the source voltage V s during the on-time, the duty cycle D times the switching period T s, then 0 for the rest of the period. First cut the integral at the switching instant.', clear: true, show: 9, step: 0,
      moves: { 'v-1': 'The voltage v goes into two integrals: one over the on-time, one over the off-time.' } },
    { say: 'Put in the waveform: on the first piece the voltage v is the source voltage V s, and on the second piece it is 0.', step: 1 },
    { say: 'The first integral is a rectangle: width, the duty cycle D times the switching period T s, and height, the source voltage V s.', step: 2 },
    { say: 'The integral of 0 is 0: no area.', step: 3 },
    { say: 'Adding 0 changes nothing.', step: 4 },
    { say: '1 over the switching period T s, times the area, is the area divided by the switching period T s.', step: 5 },
    { say: 'The switching period T s on top and below cancels. The average voltage V avg is the duty cycle D times the source voltage V s: the buck converter formula, straight from an area.', step: 6 },
    { say: 'With numbers: a source voltage V s of 48 volts, a duty cycle D of 0.25 and a switching period T s of 20 microseconds.', clear: true, show: 10, step: 0,
      moves: { 'D-1': '0.25 takes the place of the duty cycle D.', 'Ts-1': '20 microseconds takes the place of the switching period T s, on top and underneath.', 'Vs-1': 'And 48 volts takes the place of the source voltage V s.' } },
    { say: '0.25 times 20 microseconds is 5 microseconds: the on-time.', step: 1 },
    { say: '5 microseconds times 48 volts is 240 microvolt-seconds: the area of the pulse.', step: 2 },
    { say: '240 divided by 20 is 12 volts. The micros cancel, and volt-seconds per second is volts.', step: 3 },
    { say: 'Check with the short formula: the duty cycle D, 0.25, times the source voltage V s, 48 volts, is 12 volts. The same.', step: 4 },
    { say: 'Your turn: the average of a triangle ripple, the inductor current of a converter. Split its area into a rectangle and a triangle.', clear: true, show: 11 },
    { say: 'Right: the average of a symmetric triangle is its midpoint. Last idea: the area under the inductor voltage v L is volt-seconds. A buck converter from 12 volts to 5 volts puts plus 7 volts on its inductor for 5 microseconds, then minus 5 volts for 7 microseconds.', clear: true, show: 12 },
    { say: 'The positive area A plus: 7 volts times 5 microseconds is 35 microvolt-seconds. It pushes the inductor current up.',
      write: S`A_+ = 7\ \text{V}\cdot 5\ \mu\text{s} = 35\ \mu\text{V}\cdot\text{s}` },
    { say: 'The negative area A minus: minus 5 volts times 7 microseconds is minus 35 microvolt-seconds. The two add up to 0, so the current ends the period where it began: steady state.',
      write: S`A_- = -5\ \text{V}\cdot 7\ \mu\text{s} = -35\ \mu\text{V}\cdot\text{s},\qquad A_+ + A_- = 0` },
    { say: 'A quick check on slopes.', clear: true, show: 13 },
    { say: 'Right: a straight ramp of current has a constant slope, so the inductor voltage v L is constant. To sum up: the slope is rise over run, the area is height times width, and the average is the area divided by the period.', clear: true,
      show: { type: 'board', title: 'Slopes and areas', tex: S`\Delta i = \frac{v_L\,\Delta t}{L},\qquad i = C\,\frac{dv}{dt},\qquad V_{avg} = \frac{\text{area}}{T_s} = D\,V_s`, html: 'slope = rise ÷ run · area = height × width · average = area ÷ period' } },
  ],
};

const walk = (intro, steps, colors) => [{ type: 'text', html: intro }, { type: 'derive', colors, steps }];

export const assignments = [
  {
    id: 'pf-slopes',
    title: 'Problem 5 — Slopes: current ripple, inductor voltage and capacitor current',
    difficulty: 'core',
    examples: ['slopes-areas'],
    statement: S`<p>Three components of a converter, each seen over one straight stretch of its waveform.</p>`,
    parts: [
      { label: '(a)', prompt: S`An inductor $L = 40\ \mu$H has $v_L = 15$ V across it for $\Delta t = 8\ \mu$s. By how much does its current rise, in A?`, kind: 'numeric', answer: '3', tol: 0.001,
        hints: [S`A constant voltage makes a straight ramp: use the ripple formula.`, S`$\Delta i = \frac{v_L\,\Delta t}{L}$.`, S`$\Delta i = \frac{15\cdot 8\cdot 10^{-6}}{40\cdot 10^{-6}}$.`],
        walkthrough: walk(S`<p>The worked example rearranged $v_L = L\,\frac{\Delta i}{\Delta t}$ to $\Delta i = \frac{v_L\,\Delta t}{L}$. We put in the values.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`\Delta i = \frac{\T{vL-x}{v_L}\,\T{dt-x}{\Delta t}}{\T{L-x}{L}}\qquad v_L = \T{vL-1}{15},\ \Delta t = \T{dt-1}{8\cdot 10^{-6}},\ L = \T{L-1}{40\cdot 10^{-6}}`, to: S`\Delta i = \frac{\T{vL-1}{15}\cdot\T{dt-1}{8\cdot 10^{-6}}}{\T{L-1}{40\cdot 10^{-6}}}`, arrows: { 'vL-1': '', 'dt-1': '', 'L-1': '' }, why: S`micro is $10^{-6}$.` },
          { kind: 'cancel', label: S`$\frac{10^{-6}}{10^{-6}} = 1$`, to: S`\Delta i = \frac{15\cdot 8}{40}`, why: 'The micros cancel.' },
          { kind: 'calc', label: S`$15\cdot 8$`, to: S`\Delta i = \frac{120}{40}`, why: S`$15\cdot 8 = 120$.` },
          { kind: 'calc', label: S`$120 \div 40$`, to: S`\Delta i = 3\text{ A}`, why: S`Check: $40\ \mu\text{H}\cdot\frac{3}{8\ \mu\text{s}} = 15$ V.` },
        ], RAMP) },
      { label: '(b)', prompt: S`The current through an inductor $L = 50\ \mu$H rises steadily by $3$ A in $6\ \mu$s. The inductor voltage, in V.`, kind: 'numeric', answer: '25', tol: 0.001,
        hints: [S`The voltage is $L$ times the slope of the current.`, S`$v_L = L\,\frac{\Delta i}{\Delta t}$ for a straight ramp.`, S`$v_L = 50\cdot 10^{-6}\cdot\frac{3}{6\cdot 10^{-6}}$.`],
        walkthrough: walk(S`<p>For a straight ramp, $v_L = L\,\frac{\Delta i}{\Delta t}$ (the check line of the worked example).</p>`, [
          { kind: 'sub', label: 'Values in', from: S`v_L = \T{L-x}{L}\,\frac{\T{di-x}{\Delta i}}{\T{dt-x}{\Delta t}}\qquad L = \T{L-1}{50\cdot 10^{-6}},\ \Delta i = \T{di-1}{3},\ \Delta t = \T{dt-1}{6\cdot 10^{-6}}`, to: S`v_L = \T{L-1}{50\cdot 10^{-6}}\cdot\frac{\T{di-1}{3}}{\T{dt-1}{6\cdot 10^{-6}}}`, arrows: { 'L-1': '', 'di-1': '', 'dt-1': '' }, why: 'Base units.' },
          { kind: 'cancel', label: S`$\frac{10^{-6}}{10^{-6}} = 1$`, to: S`v_L = \frac{50\cdot 3}{6}`, why: 'The micros cancel.' },
          { kind: 'calc', label: S`$150 \div 6$`, to: S`v_L = 25\text{ V}`, why: S`$50\cdot 3 = 150$, and $150 \div 6 = 25$.` },
        ], RAMP) },
      { label: '(c)', prompt: S`The voltage of a capacitor $C = 20\ \mu$F rises steadily by $3$ V in $15\ \mu$s. Its current, in A.`, kind: 'numeric', answer: '4', tol: 0.001,
        hints: [S`The capacitor current is $C$ times the slope of its voltage.`, S`$\frac{dv}{dt} = \frac{3}{15\cdot 10^{-6}} = 200\,000$ V/s.`, S`$i = 20\cdot 10^{-6}\cdot 200\,000$.`],
        walkthrough: walk(S`<p>First the slope of the voltage, then times $C$.</p>`, [
          { kind: 'calc', label: 'Rise over run', from: S`\frac{dv}{dt} = \frac{3\text{ V}}{15\ \mu\text{s}} = \frac{3}{0.000\,015}\ \frac{\text{V}}{\text{s}}`, to: S`\frac{dv}{dt} = 200\,000\text{ V/s}`, why: S`$3 \div 0.000\,015 = 200\,000$.` },
          { kind: 'calc', label: S`$\times C$`, to: S`i = 0.000\,02\text{ F}\cdot 200\,000\text{ V/s} = 4\text{ A}`, why: S`$0.000\,02\cdot 200\,000 = 4$; farad times volt per second is ampere.` },
        ]) },
    ],
  },
  {
    id: 'pf-averages',
    title: 'Problem 6 — Areas and averages of converter waveforms',
    difficulty: 'core',
    examples: ['slopes-areas'],
    statement: S`<p>A switched voltage is $V_s = 60$ V for the on-time $D\,T_s$ and $0$ for the rest of each period, with $D = 0.35$ and $T_s = 40\ \mu$s. Separately, an inductor current is a symmetric triangle between $I_{min} = 6$ A and $I_{max} = 10$ A with period $T_s = 25\ \mu$s.</p>`,
    parts: [
      { label: '(a)', prompt: S`The area of one period of the switched voltage, in µV·s.`, kind: 'numeric', answer: '840', tol: 0.001,
        hints: [S`One rectangle per period: width $D\,T_s$, height $V_s$.`, S`Width $0.35\cdot 40 = 14\ \mu$s.`, S`$14\cdot 60$.`],
        walkthrough: walk(S`<p>The area is one rectangle: width $D\,T_s$, height $V_s$; the off-time adds nothing.</p>`, [
          { kind: 'sub', label: 'Values in', from: S`A = \T{D-x}{D}\,\T{Ts-x}{T_s}\,\T{Vs-x}{V_s}\qquad D = \T{D-1}{0.35},\ T_s = \T{Ts-1}{40\ \mu\text{s}},\ V_s = \T{Vs-1}{60\text{ V}}`, to: S`A = \T{D-1}{0.35}\cdot\T{Ts-1}{40\ \mu\text{s}}\cdot\T{Vs-1}{60\text{ V}}`, arrows: { 'D-1': '', 'Ts-1': '', 'Vs-1': '' }, why: 'Width times height.' },
          { kind: 'calc', label: S`$0.35\cdot 40$`, to: S`A = 14\ \mu\text{s}\cdot 60\text{ V}`, why: S`The on-time is $14\ \mu$s.` },
          { kind: 'calc', label: S`$14\cdot 60$`, to: S`A = 840\ \mu\text{V}\cdot\text{s}`, why: 'Microseconds times volts.' },
        ], AVG) },
      { label: '(b)', prompt: S`The average of the switched voltage, in V.`, kind: 'numeric', answer: '21', tol: 0.001,
        hints: [S`Average = area of one period ÷ period.`, S`$V_{avg} = \frac{840\ \mu\text{V}\cdot\text{s}}{40\ \mu\text{s}}$.`, S`Or directly $D\,V_s = 0.35\cdot 60$.`],
        walkthrough: walk(S`<p>We divide the area of one period by the period.</p>`, [
          { kind: 'calc', label: S`$840 \div 40$`, from: S`V_{avg} = \frac{840\ \mu\text{V}\cdot\text{s}}{40\ \mu\text{s}}`, to: S`V_{avg} = 21\text{ V}`, why: S`The micros cancel. Check: $D\,V_s = 0.35\cdot 60 = 21$ V.` },
        ]) },
      { label: '(c)', prompt: S`The average of the triangle current, in A.`, kind: 'numeric', answer: '8', tol: 0.001,
        hints: [S`Split the area: a rectangle of height $I_{min}$ plus a triangle of height $I_{max} - I_{min}$, both of width $T_s$.`, S`Rectangle $6\cdot 25 = 150\ \mu$A·s; triangle $\frac12\cdot 25\cdot 4 = 50\ \mu$A·s.`, S`$\frac{150 + 50}{25}$.`],
        walkthrough: walk(S`<p>We split the area of one period into a rectangle and a triangle, add, and divide by the period.</p>`, [
          { kind: 'calc', label: 'Rectangle', from: S`A_1 = I_{min}\,T_s = 6\text{ A}\cdot 25\ \mu\text{s}`, to: S`A_1 = 150\ \mu\text{A}\cdot\text{s}`, why: 'Height times width.' },
          { kind: 'calc', label: 'Triangle', from: S`A_2 = \tfrac12\,T_s\,(I_{max} - I_{min}) = \tfrac12\cdot 25\ \mu\text{s}\cdot 4\text{ A}`, to: S`A_2 = 50\ \mu\text{A}\cdot\text{s}`, why: S`$10 - 6 = 4$ A, and $\frac12\cdot 25\cdot 4 = 50$.` },
          { kind: 'calc', label: S`Area $\div T_s$`, from: S`I_{avg} = \frac{A_1 + A_2}{T_s} = \frac{150 + 50}{25}`, to: S`I_{avg} = \frac{200}{25} = 8\text{ A}`, why: S`The midpoint $\frac{6 + 10}{2} = 8$ A, as for every symmetric triangle.` },
        ]) },
    ],
  },
];
