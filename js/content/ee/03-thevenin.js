// Electrical engineering course (EE.EES.300) — Lecture 1 part 2: network reduction, source transformations, Thévenin and Norton.
// Numbers computed in the scratchpad (ee-thevenin*.py).

const S = String.raw;

// Small schematic helpers (path data / elements for the .pefig classes). Horizontal parts are 60 px long, vertical parts 60 px tall.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const resV = (x, y) => `M${x} ${y}v10l-8 4l16 8l-16 8l16 8l-16 8l8 4v10`;
const indH = (x, y) => `M${x} ${y}h10a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0h10`;
const indV = (x, y) => `M${x} ${y}v10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10v10`;
const capV = (x, y) => `M${x} ${y}v25M${x - 12} ${y + 25}h24M${x - 12} ${y + 35}h24M${x} ${y + 35}v25`;
const boxH = (x, y) => `<path class="sch" d="M${x} ${y}h10M${x + 50} ${y}h10"/><rect class="sch" x="${x + 10}" y="${y - 8}" width="40" height="16"/>`;
const boxV = (x, y) => `<path class="sch" d="M${x} ${y}v10M${x} ${y + 50}v10"/><rect class="sch" x="${x - 8}" y="${y + 10}" width="16" height="40"/>`;
const vsrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><text class="sch-t" x="${cx - 4}" y="${cy - 4}">+</text><text class="sch-t" x="${cx - 4}" y="${cy + 12}">−</text>`;
const isrc = (cx, cy) => `<circle class="sch" cx="${cx}" cy="${cy}" r="18"/><path class="sch" d="M${cx} ${cy + 11}V${cy - 9}M${cx - 5} ${cy - 3}L${cx} ${cy - 10}L${cx + 5} ${cy - 3}"/>`;
const term = (x, y, name) => `<circle class="sch" cx="${x}" cy="${y}" r="4"/><text class="sch-t" x="${x + 8}" y="${y + 5}">${name}</text>`;
const txt = (x, y, s, cls = 'sch-t') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
// A wire from (x1,y1) to (x2,y2) with an impedance box in the middle, rotated along the wire.
function zLine(x1, y1, x2, y2) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(uy, ux) * 180 / Math.PI;
  const p = (d) => `${(mx + ux * d).toFixed(1)} ${(my + uy * d).toFixed(1)}`;
  return `<path class="sch" d="M${x1} ${y1}L${p(-20)}M${p(20)}L${x2} ${y2}"/><rect class="sch" x="-20" y="-8" width="40" height="16" transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${a.toFixed(1)})"/>`;
}

const SRC_SVG = `<svg viewBox="0 0 460 180" role="img" aria-label="Source transformation: a voltage source V_s in series with Z between terminals a and b is equivalent to a current source I_s equal to V_s over Z in parallel with the same Z.">
  <path class="sch" d="M50 40V77M50 113V150H190M50 40H90M150 40H190"/>${boxH(90, 40)}${vsrc(50, 95)}${term(190, 40, 'a')}${term(190, 150, 'b')}
  ${txt(104, 26, 'Z')}${txt(4, 100, 'V_s')}
  ${txt(212, 102, '⇔')}
  <path class="sch" d="M290 40V77M290 113V150H410M290 40H410M360 40V65M360 125V150"/>${boxV(360, 65)}${isrc(290, 95)}${term(410, 40, 'a')}${term(410, 150, 'b')}
  ${txt(374, 100, 'Z')}${txt(236, 140, 'I_s = V_s / Z', 'sch-m')}
</svg>`;

const DY_SVG = `<svg viewBox="0 0 440 190" role="img" aria-label="Delta and wye: delta impedances Zb between nodes 1 and 3, Zc between nodes 1 and 2, Za between nodes 3 and 2; wye arms Z1, Z2, Z3 from a centre point to nodes 1, 2, 3.">
  ${zLine(110, 30, 40, 150)}${zLine(110, 30, 180, 150)}${zLine(40, 150, 180, 150)}
  ${txt(106, 20, '1')}${txt(24, 166, '3')}${txt(186, 166, '2')}${txt(44, 86, 'Zb')}${txt(160, 86, 'Zc')}${txt(102, 176, 'Za')}
  ${txt(100, 116, 'Δ', 'sch-m')}
  ${zLine(330, 105, 330, 30)}${zLine(330, 105, 400, 150)}${zLine(330, 105, 260, 150)}
  ${txt(326, 20, '1')}${txt(406, 166, '2')}${txt(246, 166, '3')}${txt(342, 72, 'Z1')}${txt(372, 116, 'Z2')}${txt(268, 116, 'Z3')}
  ${txt(320, 186, 'Y', 'sch-m')}
</svg>`;

const EQUIV_SVG = `<svg viewBox="0 0 460 180" role="img" aria-label="Thevenin equivalent: source V_Th in series with Z_Th to terminal a, terminal b at the bottom. Norton equivalent: current source I_N in parallel with Z_N between a and b.">
  <path class="sch" d="M50 40V77M50 113V150H190M50 40H90M150 40H190"/>${boxH(90, 40)}${vsrc(50, 95)}${term(190, 40, 'a')}${term(190, 150, 'b')}
  ${txt(98, 26, 'Z_Th')}${txt(0, 100, 'V_Th')}${txt(64, 176, 'Thévenin', 'sch-m')}
  <path class="sch" d="M290 40V77M290 113V150H410M290 40H410M360 40V65M360 125V150"/>${boxV(360, 65)}${isrc(290, 95)}${term(410, 40, 'a')}${term(410, 150, 'b')}
  ${txt(374, 100, 'Z_N = Z_Th')}${txt(240, 100, 'I_N')}${txt(316, 176, 'Norton', 'sch-m')}
</svg>`;

// Exercise 1.2 topology: Vg – L1 – R1 – (shunt C) – L2 – R2 – a, b at the bottom. lab = labels for L1, R1, C, L2, R2, source.
function ladderSvg(lab, aria) {
  return `<svg viewBox="0 0 440 200" role="img" aria-label="${aria}">
  <path class="sch" d="M40 40V82M40 118V160H400M40 40H70M190 40H250M370 40H400M220 40V60M220 120V160"/>
  <path class="sch" d="${indH(70, 40)} ${resH(130, 40)} ${capV(220, 60)} ${indH(250, 40)} ${resH(310, 40)}"/>
  ${vsrc(40, 100)}<circle class="dot" cx="220" cy="40" r="3.5"/><circle class="dot" cx="220" cy="160" r="3.5"/>${term(400, 40, 'a')}${term(400, 160, 'b')}
  ${txt(72, 24, lab[0])}${txt(134, 24, lab[1])}${txt(236, 96, lab[2])}${txt(252, 24, lab[3])}${txt(316, 24, lab[4])}${txt(62, 104, lab[5])}
  <path class="dim" d="M72 60H188M252 60H368"/>${txt(116, 76, 'Z1', 'sch-m')}${txt(296, 76, 'Z2', 'sch-m')}
</svg>`;
}
const WORKED_SVG = ladderSvg(['j20 Ω', '20 Ω', '−j20 Ω', 'j10 Ω', '5 Ω', '100∠0° V'], 'Frequency-domain circuit: source 100 angle 0 volts, then j20 ohm and 20 ohm in series (Z1), a shunt capacitor minus j20 ohm, then j10 ohm and 5 ohm in series (Z2) to terminal a; terminal b at the bottom.');
const ASSIGN_SVG = ladderSvg(['L1', 'R1', 'C', 'L2', 'R2', 'v_g'], 'Circuit for Problem 3: source v_g, then L1 and R1 in series, a shunt capacitor C, then L2 and R2 in series to terminal a; terminal b at the bottom.');

const STAGES_SVG = `<svg viewBox="0 0 560 170" role="img" aria-label="Two stages of the reduction. Left: current source I_g in parallel with Z1 and minus j X_C, then Z2 to terminal a. Right: source V_g2 equal to I_g times Z3 in series with Z3 and Z2 to terminal a.">
  <path class="sch" d="M30 30V67M30 103V140H250M30 30H170M90 30V50M90 110V140M140 30V50M140 110V140M230 30H250"/>${isrc(30, 85)}${boxV(90, 50)}<path class="sch" d="${capV(140, 50)}"/>${boxH(170, 30)}${term(250, 30, 'a')}${term(250, 140, 'b')}
  ${txt(100, 84, 'Z1')}${txt(154, 84, '−jX_C')}${txt(186, 18, 'Z2')}${txt(0, 128, 'I_g')}${txt(70, 162, '① I_g = V_g / Z1', 'sch-m')}
  ${txt(268, 90, '⇒')}
  <path class="sch" d="M330 30V67M330 103V140H530M330 30H370M430 30H450M510 30H530"/>${vsrc(330, 85)}${boxH(370, 30)}${boxH(450, 30)}${term(530, 30, 'a')}${term(530, 140, 'b')}
  ${txt(386, 18, 'Z3')}${txt(466, 18, 'Z2')}${txt(290, 128, 'V_g2')}${txt(350, 162, '② Z3 = Z1 ∥ (−jX_C), V_g2 = I_g Z3', 'sch-m')}
</svg>`;

const EX2_SVG = `<svg viewBox="0 0 380 220" role="img" aria-label="Lecture 1 Example 2: source V_g, series inductor j100 ohm from the source to node a; between a and b two shunt branches: 100 ohm in series with j100 ohm, and a capacitor minus j100 ohm.">
  <path class="sch" d="M50 40V102M50 138V200H330M50 40H90M150 40H330M200 40V50M200 110V120M200 180V200M270 40V90M270 150V200"/>
  <path class="sch" d="${indH(90, 40)} ${resV(200, 50)} ${indV(200, 120)} ${capV(270, 90)}"/>
  ${vsrc(50, 120)}<circle class="dot" cx="270" cy="40" r="3.5"/><circle class="dot" cx="270" cy="200" r="3.5"/>${term(330, 40, 'a')}${term(330, 200, 'b')}
  ${txt(90, 24, 'L1: j100 Ω')}${txt(214, 84, '100 Ω')}${txt(214, 154, 'j100 Ω')}${txt(286, 124, '−j100 Ω')}${txt(62, 124, 'V_g')}
  ${txt(62, 216, 'v_g = 247.49 cos(1000t + 45°) V', 'sch-m')}
</svg>`;

const LOAD_SVG = `<svg viewBox="0 0 460 180" role="img" aria-label="Thevenin equivalent with a load Z_L connected across a and b; load current I_L. Norton equivalent with the same load.">
  <path class="sch" d="M40 40V77M40 113V150H170M40 40H70M130 40H170M170 40V65M170 125V150"/>${boxH(70, 40)}${vsrc(40, 95)}${boxV(170, 65)}
  ${txt(78, 26, 'Z_Th')}${txt(0, 128, 'V_Th')}${txt(184, 100, 'Z_L')}
  <path class="sa" style="stroke-width:2;fill:none" d="M140 56H156"/><polygon class="fa" points="156,51 165,56 156,61"/>${txt(138, 74, 'I_L', 'ca')}
  ${txt(222, 102, '⇔')}
  <path class="sch" d="M290 40V77M290 113V150H430M290 40H430M350 40V65M350 125V150M430 40V65M430 125V150"/>${isrc(290, 95)}${boxV(350, 65)}${boxV(430, 65)}
  ${txt(242, 128, 'I_N')}${txt(362, 100, 'Z_N')}${txt(400, 26, 'Z_L')}
  <path class="sa" style="stroke-width:2;fill:none" d="M392 56H408"/><polygon class="fa" points="408,51 417,56 408,61"/>
</svg>`;

const PAR = { Za: 1, Zb: 2, Zq: 3, Vs: 4, Z: 5, n: 8 };
const THV = { Ig: 1, Zt: 2, Za: 3, Vg: 4, ZC: 5, Zb: 6, VT: 7, ZT: 8 };
const NOR = { IN: 1, ZN: 2, ZT: 3, VT: 4, ZL: 5 };

export default {
  id: 'ee-thevenin',
  number: 3,
  part: 'ee-circuits',
  title: 'Network reduction, Thévenin and Norton',
  summary: 'Lecture 1, second half: impedances in series and parallel, delta–wye conversion, source transformations, and Thévenin/Norton equivalents of AC circuits (open-circuit voltage, Z_Th by zeroing sources or as V_oc/I_sc, Norton current), used to find a load current quickly.',
  intro: S`<p>Real networks are reduced step by step until only what matters at one pair of terminals is left. In the frequency domain the DC rules carry over unchanged, only with complex impedances: series and parallel combinations, delta–wye conversion and source transformations.</p>
<p>The goal is the <b>Thévenin equivalent</b>: any linear network seen from two terminals behaves like one source $\mathbf V_{Th}$ behind one impedance $Z_{Th}$ (or a <b>Norton</b> current source in parallel with $Z_N = Z_{Th}$). This module follows Lecture 1, Example 2 and Exercise 1.2.</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'network-reduction',
      title: 'Series, parallel, delta–wye and source transformations',
      blocks: [
        { type: 'text', html: S`<p>Ohm's law, KVL and KCL hold for phasors, so the network-reduction rules from DC circuits hold too, with complex impedances. Three tools cover most circuits: <b>series/parallel</b> combination, <b>delta–wye</b> conversion and <b>source transformation</b>.</p>` },
        { type: 'figure', svg: SRC_SVG, caption: S`Source transformation: both circuits give the same voltage and current to anything connected at a–b. The current source arrow points towards the terminal at which the voltage source has its $+$.` },
        { type: 'callout', kind: 'def', title: 'Series, parallel and source transformation', html: S`<p><b>Series</b> (same current): $Z_{eq} = Z_1 + Z_2 + \dots$</p><p><b>Parallel</b> (same voltage): $\dfrac{1}{Z_{eq}} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots$; for two impedances $Z_{eq} = \dfrac{Z_1 Z_2}{Z_1 + Z_2}$ ("product over sum").</p><p><b>Source transformation:</b> $\mathbf V_s$ in series with $Z$ $\Leftrightarrow$ $\mathbf I_s = \mathbf V_s/Z$ in parallel with the same $Z$ (and back: $\mathbf V_s = \mathbf I_s Z$).</p>` },
        { type: 'refresher', title: 'Refresher: complex products and quotients', html: S`<p><b>Rectangular product:</b> multiply out and use $j^2 = -1$: $(40 + j30)(-j50) = -j2000 - j^2\,1500 = 1500 - j2000$.</p><p><b>Polar:</b> multiply lengths and add angles; divide lengths and subtract angles.</p><p><b>Rectangular quotient:</b> multiply top and bottom by the conjugate of the bottom: $\dfrac{1}{3 + j4} = \dfrac{3 - j4}{(3 + j4)(3 - j4)} = \dfrac{3 - j4}{25}$.</p>` },
        { type: 'derive', symbolic: true, title: 'Two impedances in parallel: product over sum', colors: PAR, steps: [
          { kind: 'expand', label: S`Common denominator $Z_1 Z_2$`, from: S`\frac{1}{Z_{eq}} = \frac{1}{\T{Za-1}{Z_1}} + \frac{1}{\T{Zb-1}{Z_2}}`, to: S`\frac{1}{Z_{eq}} = \frac{\T{Zb-2}{Z_2} + \T{Za-2}{Z_1}}{\T{Za-1}{Z_1}\,\T{Zb-1}{Z_2}}`, map: { 'Za-1': ['Za-1', 'Za-2'], 'Zb-1': ['Zb-1', 'Zb-2'] }, arrows: { 'Za-1': '× Z₂ / Z₂', 'Zb-1': '× Z₁ / Z₁' },
            why: S`Parallel admittances add. To add the fractions, multiply the first by $\frac{Z_2}{Z_2}$ and the second by $\frac{Z_1}{Z_1}$ (both equal 1), so both have the denominator $Z_1 Z_2$.` },
          { kind: 'both', label: 'Take the reciprocal of both sides', to: S`Z_{eq} = \frac{\T{Za-1}{Z_1}\,\T{Zb-1}{Z_2}}{\T{Za-2}{Z_1} + \T{Zb-2}{Z_2}}`, arrows: { 'Za-1': 'flips up', 'Zb-2': 'flips down' },
            why: S`If two numbers are equal, so are their reciprocals: $\frac1a = \frac bc \Rightarrow a = \frac cb$. The sum is written $Z_1 + Z_2$ (order does not matter).` },
        ] },
        { type: 'derive', title: S`With numbers: $(40 + j30)\ \Omega$ in parallel with $-j50\ \Omega$`, given: S`\T{Za-0}{Z_1} = 40 + j30\ \Omega,\quad \T{Zb-0}{Z_2} = -j50\ \Omega`, colors: PAR, steps: [
          { kind: 'sub', label: 'Put the impedances into product over sum', from: S`Z_{eq} = \frac{\T{Za-x}{Z_1}\,\T{Zb-x}{Z_2}}{\T{Za-y}{Z_1} + \T{Zb-y}{Z_2}}\qquad Z_1 = \T{Za-1}{(40 + j30)},\ Z_2 = \T{Zb-1}{(-j50)}`,
            to: S`Z_{eq} = \frac{\T{Za-1}{(40 + j30)}\,\T{Zb-1}{(-j50)}}{\T{Za-2}{(40 + j30)} + \T{Zb-2}{(-j50)}}`, map: { 'Za-1': ['Za-1', 'Za-2'], 'Zb-1': ['Zb-1', 'Zb-2'] }, arrows: { 'Za-1': 'Z₁ twice', 'Zb-1': 'Z₂ twice' },
            why: 'Each impedance appears once on top and once underneath.' },
          { kind: 'calc', label: 'Top factors to polar form', to: S`Z_{eq} = \frac{\T{Za-1}{50\angle 36.87^\circ}\cdot\T{Zb-1}{50\angle -90^\circ}}{(40 + j30) + (-j50)}`,
            why: S`$\sqrt{40^2 + 30^2} = 50$, $\tan^{-1}(30/40) = 36.87^\circ$. A pure $-j50$ points straight down: $50\angle -90^\circ$.` },
          { kind: 'calc', label: 'Multiply: lengths times, angles plus', to: S`Z_{eq} = \frac{2500\angle -53.13^\circ}{(40 + j30) + (-j50)}`, why: S`$50\cdot 50 = 2500$ and $36.87^\circ - 90^\circ = -53.13^\circ$.` },
          { kind: 'calc', label: 'Add the bottom in rectangular form', to: S`Z_{eq} = \frac{2500\angle -53.13^\circ}{40 - j20}`, why: S`Real parts: $40$. Imaginary parts: $30 - 50 = -20$. Adding is easy in rectangular form.` },
          { kind: 'calc', label: 'Bottom to polar form', to: S`Z_{eq} = \frac{2500\angle -53.13^\circ}{44.72\angle -26.57^\circ}`, why: S`$\sqrt{40^2 + 20^2} = 44.72$, $\tan^{-1}(-20/40) = -26.57^\circ$.` },
          { kind: 'calc', label: 'Divide: lengths divided, angles minus', to: S`Z_{eq} = 55.90\angle -26.57^\circ\ \Omega`, why: S`$2500/44.72 = 55.90$ and $-53.13^\circ - (-26.57^\circ) = -26.57^\circ$.` },
          { kind: 'result', label: 'Back to rectangular form', to: S`Z_{eq} = 55.90\cos(-26.57^\circ) + j\,55.90\sin(-26.57^\circ) = 50 - j25\ \Omega`, why: S`$55.90\cdot 0.894 = 50$ and $55.90\cdot(-0.447) = -25$.` },
          { kind: 'check', label: S`Multiply back: $Z_{eq}(Z_1 + Z_2) = Z_1 Z_2$?`, from: S`(50 - j25)(40 - j20)`, to: S`2000 - j1000 - j1000 + j^2\,500 = 1500 - j2000 = (40 + j30)(-j50)\ \checkmark`, why: S`$j^2 = -1$ turns $+j^2\,500$ into $-500$. Both sides agree.` },
        ] },
        { type: 'derive', title: S`Source transformation: $100\angle 0^\circ$ V behind $30 + j40\ \Omega$`, given: S`\T{Vs-0}{\mathbf V_s} = 100\angle 0^\circ\text{ V},\quad \T{Z-0}{Z} = 30 + j40\ \Omega`, colors: PAR, steps: [
          { kind: 'sub', label: S`$\mathbf I_s = \mathbf V_s / Z$`, from: S`\mathbf I_s = \frac{\T{Vs-x}{\mathbf V_s}}{\T{Z-x}{Z}}\qquad \mathbf V_s = \T{Vs-1}{100\angle 0^\circ},\ Z = \T{Z-1}{30 + j40}`, to: S`\mathbf I_s = \frac{\T{Vs-1}{100\angle 0^\circ}}{\T{Z-1}{30 + j40}}`, arrows: { 'Vs-1': 'V_s', 'Z-1': 'Z' },
            why: S`The current source equals the current the voltage source would drive into a short circuit across a–b.` },
          { kind: 'calc', label: 'Z to polar form', to: S`\mathbf I_s = \frac{100\angle 0^\circ}{\T{Z-1}{50\angle 53.13^\circ}}`, why: S`$\sqrt{30^2 + 40^2} = 50$, $\tan^{-1}(40/30) = 53.13^\circ$.` },
          { kind: 'calc', label: 'Divide', to: S`\mathbf I_s = 2\angle -53.13^\circ\text{ A} = 1.2 - j1.6\text{ A}`, why: S`$100/50 = 2$, $0^\circ - 53.13^\circ$. The same $Z = 30 + j40\ \Omega$ now sits in parallel with the current source.` },
          { kind: 'check', label: 'Open-circuit voltage of the new circuit', from: S`\mathbf V_{ab} = \mathbf I_s\,Z`, to: S`\mathbf V_{ab} = 2\angle -53.13^\circ\cdot 50\angle 53.13^\circ = 100\angle 0^\circ\text{ V} = \mathbf V_s\ \checkmark`,
            why: S`With a–b open, all of $\mathbf I_s$ flows through $Z$, giving back the original source voltage.` },
        ] },
        { type: 'figure', svg: DY_SVG, caption: S`Delta (Δ) and wye (Y, star). In the Y, arm $Z_1$ meets node 1; in the Δ, node 1 touches $Z_b$ and $Z_c$.` },
        { type: 'callout', kind: 'def', title: 'Delta–wye conversion', html: S`<p>Δ → Y: each wye arm is the product of the two delta impedances touching its node over the sum of all three:</p>$$Z_1 = \frac{Z_b Z_c}{Z_a + Z_b + Z_c},\quad Z_2 = \frac{Z_c Z_a}{Z_a + Z_b + Z_c},\quad Z_3 = \frac{Z_a Z_b}{Z_a + Z_b + Z_c}.$$<p>Equal impedances: $Z_Y = Z_\Delta / 3$. Y → Δ: $Z_a = \dfrac{Z_1Z_2 + Z_2Z_3 + Z_3Z_1}{Z_1}$, and similarly for $Z_b$, $Z_c$.</p>` },
        { type: 'derive', title: S`Δ → Y with numbers: $Z_a = 20\ \Omega$, $Z_b = j20\ \Omega$, $Z_c = 20\ \Omega$`, given: S`\T{Za-0}{Z_a} = 20\ \Omega,\quad \T{Zb-0}{Z_b} = j20\ \Omega,\quad \T{Zq-0}{Z_c} = 20\ \Omega`, colors: PAR, steps: [
          { kind: 'calc', label: 'Sum of the three delta impedances', from: S`\Sigma = Z_a + Z_b + Z_c`, to: S`\Sigma = 20 + j20 + 20 = 40 + j20\ \Omega`, why: 'The common denominator of all three formulas.' },
          { kind: 'sub', label: S`$Z_1 = Z_b Z_c / \Sigma$`, from: S`Z_1 = \frac{\T{Zb-x}{Z_b}\,\T{Zq-x}{Z_c}}{\Sigma}\qquad Z_b = \T{Zb-1}{j20},\ Z_c = \T{Zq-1}{20}`, to: S`Z_1 = \frac{\T{Zb-1}{j20}\cdot\T{Zq-1}{20}}{40 + j20}`, arrows: { 'Zb-1': 'Z_b', 'Zq-1': 'Z_c' }, why: S`Node 1 touches $Z_b$ and $Z_c$.` },
          { kind: 'calc', label: S`$j20\cdot 20 = j400$`, to: S`Z_1 = \frac{j400}{40 + j20}`, why: 'Multiply the numbers; the j stays.' },
          { kind: 'expand', label: S`Top and bottom $\times\,(40 - j20)$`, to: S`Z_1 = \frac{j400\,(40 - j20)}{(40 + j20)(40 - j20)}`, why: S`Multiplying by the conjugate over itself (which is 1) makes the bottom real.` },
          { kind: 'calc', label: 'Multiply out', to: S`Z_1 = \frac{j16000 - j^2\,8000}{1600 + 400} = \frac{8000 + j16000}{2000}`, why: S`$(a + jb)(a - jb) = a^2 + b^2$, and $-j^2 = +1$.` },
          { kind: 'result', label: 'Divide each part by 2000', to: S`Z_1 = 4 + j8\ \Omega`, why: S`By the same recipe: $Z_2 = \frac{20\cdot 20}{40 + j20} = 8 - j4\ \Omega$ and $Z_3 = \frac{20\cdot j20}{40 + j20} = 4 + j8\ \Omega$.` },
          { kind: 'check', label: 'Back with Y → Δ', from: S`Z_a = \frac{Z_1Z_2 + Z_2Z_3 + Z_3Z_1}{Z_1}`, to: S`Z_a = \frac{(64 + j48) + (64 + j48) + (-48 + j64)}{4 + j8} = \frac{80 + j160}{4 + j8} = 20\ \Omega\ \checkmark`,
            why: S`$(4 + j8)(8 - j4) = 64 + j48$ and $(4 + j8)^2 = -48 + j64$. The original $Z_a$ comes back.` },
        ] },
        { type: 'guided', title: 'Your turn: source transformation, parallel, and back', problem: S`A source $\mathbf V_s = 50\angle 0^\circ$ V in series with $Z = 6 + j8\ \Omega$ feeds terminals a–b, across which an impedance $Z_p = 6 - j8\ \Omega$ is connected. Transform the source, combine the two parallel impedances, and transform back to find the open-circuit voltage at a–b.`, steps: [
          { prompt: S`<b>Transform:</b> $|\mathbf I_s| = |\mathbf V_s|/|Z|$, in A.`, ask: { kind: 'numeric', answer: '5', tol: 0.01, label: '|I_s| =' }, hint: S`$|Z| = \sqrt{6^2 + 8^2} = 10\ \Omega$.`, reveal: S`$|\mathbf I_s| = 50/10 = 5$ A.` },
          { prompt: S`Angle of $\mathbf I_s$ in degrees.`, ask: { kind: 'numeric', answer: '-atan(8/6)*180/pi', tol: 0.01, label: '∠I_s =' }, hint: S`$0^\circ$ minus the angle of $Z$, $\tan^{-1}(8/6)$.`, reveal: S`$\mathbf I_s = 5\angle -53.13^\circ$ A, in parallel with $Z = 6 + j8\ \Omega$.` },
          { prompt: S`<b>Combine</b> $Z \parallel Z_p$ with product over sum: give the result in Ω (it comes out real).`, ask: { kind: 'numeric', answer: '100/12', tol: 0.01, label: 'Z_eq =' }, hint: S`$(6 + j8)(6 - j8) = 36 + 64 = 100$ and $(6 + j8) + (6 - j8) = 12$.`, reveal: S`$Z_{eq} = 100/12 = 8.333\ \Omega$.` },
          { prompt: S`<b>Transform back:</b> $|\mathbf V_{ab}| = |\mathbf I_s|\,Z_{eq}$, in V.`, ask: { kind: 'numeric', answer: '5*100/12', tol: 0.01, label: '|V_ab| =' }, hint: S`$5\cdot 8.333$. The angle stays that of $\mathbf I_s$, because $Z_{eq}$ is real.`, reveal: S`$\mathbf V_{ab} = 41.67\angle -53.13^\circ$ V.` },
          { prompt: 'Check with a voltage divider:', show: S`$\mathbf V_{ab} = 50\cdot\dfrac{6 - j8}{12} = 25 - j33.33 = 41.67\angle -53.13^\circ$ V ✓`, why: 'Both methods describe the same circuit, so they must agree.' },
        ], finale: S`Transform → combine in parallel → transform back: the same chain you will use for the Thévenin equivalent in the next lesson.` },
        { type: 'quiz', question: S`Three equal impedances $Z_\Delta = 30 + j60\ \Omega$ form a delta. What is each impedance of the equivalent wye?`, choices: [S`$10 + j20\ \Omega$`, S`$90 + j180\ \Omega$`, S`$30 + j60\ \Omega$`, S`$15 + j30\ \Omega$`], answer: 0,
          explain: S`$Z_1 = \dfrac{Z_\Delta Z_\Delta}{3Z_\Delta} = \dfrac{Z_\Delta}{3} = 10 + j20\ \Omega$.` },
      ],
      lecture: [
        { say: 'A real network has many branches, but often you only care about one pair of terminals, a and b. Network reduction shrinks the circuit step by step. This lesson gives you the three tools.',
          show: { type: 'figure', svg: WORKED_SVG, caption: 'Many branches, but only the terminals a–b matter.' } },
        { say: 'The good news: in the frequency domain, all the D C rules still hold. You just use complex impedances Z instead of resistances R.', clear: true,
          show: { type: 'board', title: 'DC rules, complex numbers', tex: S`R \;\longrightarrow\; Z = R + jX` } },
        { say: 'Tool one: series and parallel. In series the impedances add, giving the series impedance Z s. In parallel the admittances add, and for two impedances Z 1 and Z 2 that gives product over sum, the parallel impedance Z p.', show: { type: 'board', title: 'Series and parallel', tex: S`Z_s = Z_1 + Z_2, \qquad Z_p = \frac{Z_1 Z_2}{Z_1 + Z_2}` } },
        { say: 'Let us derive product over sum. Start with: 1 over the equivalent impedance Z eq is equal to 1 over impedance Z 1, plus 1 over impedance Z 2. Then bring both fractions to the common denominator, impedance Z 1 times impedance Z 2.', clear: true, show: 4, step: 0,
          moves: { 'Za-1': 'Impedance Z 1 stays in the denominator, and a copy goes up into the numerator of the second fraction.', 'Zb-1': 'Impedance Z 2 does the same: it stays below and a copy goes up.' } },
        { say: 'Take the reciprocal of both sides.', step: 1,
          moves: { 'Za-1': 'The product of impedance Z 1 and impedance Z 2 flips up into the numerator.', 'Zb-2': 'And the sum flips down into the denominator.' } },
        { say: 'With numbers: 40 plus j 30 ohms in parallel with minus j 50 ohms. Each impedance goes in twice: once on top, once below.', clear: true, show: 5, step: 0,
          moves: { 'Za-1': '40 plus j 30 goes on top and into the sum.', 'Zb-1': 'Minus j 50 goes on top and into the sum.' } },
        { say: 'For multiplying, polar form is easiest. 40 plus j 30 is 50 at 36.87 degrees, and minus j 50 is 50 at minus 90 degrees.', step: 1 },
        { say: 'Multiply the lengths and add the angles: 2500 at minus 53.13 degrees.', step: 2 },
        { say: 'For adding, rectangular form is easiest: 40 plus j 30 minus j 50 is 40 minus j 20.', step: 3 },
        { say: 'Convert the bottom to polar form: 44.72 at minus 26.57 degrees.', step: 4 },
        { say: 'Divide the lengths and subtract the angles: 55.90 at minus 26.57 degrees.', step: 5 },
        { say: 'Back to rectangular form: 50 minus j 25 ohms.', step: 6 },
        { say: 'Check by multiplying back. 50 minus j 25 times 40 minus j 20 gives 1500 minus j 2000, which is exactly impedance Z 1 times impedance Z 2.', step: 7 },
        { say: 'Tool two: the source transformation. A voltage source V s behind an impedance Z behaves exactly like a current source I s, equal to that source voltage divided by that impedance, with the same impedance in parallel.', clear: true, show: 1 },
        { say: 'Example: a source voltage V s of 100 volts behind an impedance Z of 30 plus j 40 ohms. The current source I s is the source voltage V s divided by the impedance Z.', show: 6, step: 0,
          moves: { 'Vs-1': '100 at 0 degrees goes on top.', 'Z-1': '30 plus j 40 goes underneath.' } },
        { say: 'In polar form, the impedance Z is 50 at 53.13 degrees.', step: 1 },
        { say: 'So the current source I s is 2 amps at minus 53.13 degrees, with the same 30 plus j 40 in parallel.', step: 2 },
        { say: 'Check: with the terminals open, all of that current I s flows through the impedance Z, and 2 times 50 at zero degrees gives back the 100 volts of the source voltage V s.', step: 3 },
        { say: 'Tool three: delta to wye. Three impedances in a triangle can be replaced by three in a star.', clear: true, show: 7 },
        { say: 'Each wye arm, such as Z 1, is the product of the two delta impedances that touch its node, over the sum of all three. Node 1 touches impedances Z b and Z c.',
          show: { type: 'board', title: 'Delta to wye', tex: S`Z_1 = \frac{Z_b Z_c}{Z_a + Z_b + Z_c}` } },
        { say: 'If all three are equal, the wye impedance Z Y is one third of the delta impedance Z delta.', write: S`Z_Y = \frac{Z_\Delta}{3}` },
        { say: 'An example with impedance Z a of 20 ohms, Z b of j 20 ohms and Z c of 20 ohms. First the sum Sigma: 40 plus j 20.', clear: true, show: 9, step: 0 },
        { say: 'Node 1 touches impedances Z b and Z c, so wye arm Z 1 is impedance Z b times impedance Z c, divided by the sum Sigma.', step: 1,
          moves: { 'Zb-1': 'j 20 goes on top.', 'Zq-1': 'And 20 joins it.' } },
        { say: 'j 20 times 20 is j 400.', step: 2 },
        { say: 'To divide in rectangular form, multiply top and bottom by the conjugate, 40 minus j 20.', step: 3 },
        { say: 'Multiply out. The bottom becomes 40 squared plus 20 squared, 2000. On top, minus j squared is plus 1.', step: 4 },
        { say: 'Divide by 2000: wye arm Z 1 is 4 plus j 8 ohms. The same recipe gives arms Z 2 and Z 3.', step: 5 },
        { say: 'Check by going back from wye to delta. Impedance Z a comes back as 20 ohms.', step: 6 },
        { say: 'Your turn: transform a source, combine two impedances in parallel, and transform back.', clear: true, show: 10 },
        { say: 'Well done. 6 plus j 8 and 6 minus j 8 in parallel gave a purely real 8.33 ohms: their reactances cancel.' },
        { say: 'A quick one on delta and wye.', show: 11 },
        { say: 'Right: equal impedances, so each wye impedance Z 1 is one third of the delta impedance Z delta.' },
        { say: 'To sum up: series adds, and parallel is product over sum. A source V s behind an impedance Z becomes a current source I s, equal to the source voltage divided by that impedance, in parallel with it. And a wye arm Z 1 is product over sum of the delta.', clear: true, show: { type: 'board', title: 'Reduction tools', tex: S`\frac{Z_1Z_2}{Z_1 + Z_2},\qquad \mathbf I_s = \frac{\mathbf V_s}{Z},\qquad Z_1 = \frac{Z_bZ_c}{Z_a + Z_b + Z_c}` } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'thevenin-ac',
      title: 'Thévenin equivalent of an AC circuit',
      blocks: [
        { type: 'text', html: S`<p>Seen from two terminals a–b, any linear network behaves like one voltage source $\mathbf V_{Th}$ in series with one impedance $Z_{Th}$. Connect the same load to the original network or to the equivalent: it gets the same voltage and current.</p>` },
        { type: 'figure', svg: EQUIV_SVG, caption: S`Thévenin and Norton equivalents. Both have the same open-circuit voltage and the same short-circuit current as the original network.` },
        { type: 'callout', kind: 'def', title: 'Thévenin and Norton', html: S`<p>$\mathbf V_{Th}$ = the <b>open-circuit voltage</b> at a–b.</p><p>$Z_{Th}$, by either of two methods: (1) $Z_{Th} = \mathbf V_{Th}/\mathbf I_{sc}$ with $\mathbf I_{sc}$ the short-circuit current at a–b; (2) the impedance seen from a–b when independent voltage sources are short-circuited and independent current sources open-circuited.</p><p>Norton: $\mathbf I_N = \mathbf I_{sc} = \mathbf V_{Th}/Z_{Th}$, and $Z_N = Z_{Th}$.</p>` },
        { type: 'figure', svg: WORKED_SVG, caption: S`Worked example (the Exercise 1.2 circuit type): $v_g = 141.4\cos(1000t)$ V, $L_1 = 20$ mH, $R_1 = 20\ \Omega$, $C = 50\ \mu$F, $L_2 = 10$ mH, $R_2 = 5\ \Omega$, drawn in the frequency domain.` },
        { type: 'callout', kind: 'key', title: 'Recipe: Thévenin by source transformations', html: S`<p>① $\mathbf V_g$ behind $Z_1$ → current source $\mathbf I_g = \mathbf V_g / Z_1$ in parallel with $Z_1$.<br>② $Z_1$ and $-jX_C$ are now in parallel: $Z_3 = Z_1 \parallel (-jX_C)$.<br>③ $\mathbf I_g$ in parallel with $Z_3$ → voltage source $\mathbf V_{g2} = \mathbf I_g Z_3$ behind $Z_3$.<br>④ $Z_{Th} = Z_3 + Z_2$, and $\mathbf V_{Th} = \mathbf V_{g2}$ (with a–b open no current flows through $Z_2$).</p>` },
        { type: 'figure', svg: STAGES_SVG, caption: 'The circuit after step ① (left) and after step ③ (right).' },
        { type: 'derive', symbolic: true, title: 'What the transformations compute, in symbols', colors: THV, steps: [
          { kind: 'sub', label: S`$\mathbf V_{Th} = \mathbf I_g Z_3$ with $\mathbf I_g = \mathbf V_g / Z_1$`, from: S`\mathbf V_{Th} = \T{Ig-1}{\mathbf I_g}\,\T{Zt-1}{Z_3}\qquad \mathbf I_g = \T{Ig-2}{\frac{\mathbf V_g}{Z_1}}`, to: S`\mathbf V_{Th} = \T{Ig-2}{\frac{\mathbf V_g}{Z_1}}\,\T{Zt-1}{Z_3}`, arrows: { 'Ig-2': 'I_g = V_g / Z₁' },
            why: S`With a–b open there is no current in $Z_2$, so no voltage across it: the open-circuit voltage is the source voltage $\mathbf V_{g2} = \mathbf I_g Z_3$ of step ③.` },
          { kind: 'sub', label: S`$Z_3 = Z_1 \parallel Z_C$`, from: S`\mathbf V_{Th} = \frac{\mathbf V_g}{Z_1}\,\T{Zt-1}{Z_3}\qquad Z_3 = \T{Zt-2}{\frac{Z_1 Z_C}{Z_1 + Z_C}}`, to: S`\mathbf V_{Th} = \frac{\mathbf V_g}{Z_1}\cdot\T{Zt-2}{\frac{Z_1 Z_C}{Z_1 + Z_C}}`, arrows: { 'Zt-2': 'product over sum' },
            why: S`$Z_C = -jX_C$. After step ①, $Z_1$ and the capacitor are in parallel.` },
          { kind: 'cancel', label: S`$Z_1$ cancels`, from: S`\mathbf V_{Th} = \frac{\mathbf V_g}{\T{Za-1}{Z_1}}\cdot\frac{\T{Za-2}{Z_1}\,Z_C}{Z_1 + Z_C}`, to: S`\mathbf V_{Th} = \frac{\mathbf V_g\,Z_C}{Z_1 + Z_C}`,
            why: S`$Z_1$ on top and $Z_1$ underneath divide to 1. What is left is the <b>voltage divider</b> of $Z_1$ and $Z_C$: the transformations and the divider are the same calculation.` },
          { kind: 'sub', label: S`$Z_{Th} = Z_3 + Z_2$`, from: S`Z_{Th} = \T{Zt-1}{Z_3} + Z_2\qquad Z_3 = \T{Zt-2}{\frac{Z_1 Z_C}{Z_1 + Z_C}}`, to: S`Z_{Th} = \T{Zt-2}{\frac{Z_1 Z_C}{Z_1 + Z_C}} + Z_2`, arrows: { 'Zt-2': 'insert Z₃' },
            why: S`This is also method (2): short $\mathbf V_g$, and from a–b you see $Z_2$ in series with $Z_1 \parallel Z_C$.` },
        ] },
        { type: 'derive', title: 'With numbers: the worked circuit', given: S`\T{Vg-0}{v_g} = 141.4\cos(1000t)\text{ V},\quad R_1 = 20\ \Omega,\ L_1 = 20\text{ mH},\ C = 50\ \mu\text{F},\ R_2 = 5\ \Omega,\ L_2 = 10\text{ mH}`, colors: THV, steps: [
          { kind: 'calc', label: 'Inductive reactances', from: S`X_L = \omega L`, to: S`X_{L1} = 1000\cdot 0.02 = 20\ \Omega,\qquad X_{L2} = 1000\cdot 0.01 = 10\ \Omega`, why: S`$\omega = 1000$ rad/s. So $Z_1 = 20 + j20\ \Omega$ and $Z_2 = 5 + j10\ \Omega$.` },
          { kind: 'calc', label: 'Capacitive reactance', from: S`X_C = \frac{1}{\omega C}`, to: S`X_C = \frac{1}{1000\cdot 50\cdot 10^{-6}} = 20\ \Omega`, why: S`So $Z_C = -j20\ \Omega$.` },
          { kind: 'calc', label: 'Source phasor', from: S`\mathbf V_g = \frac{V_m}{\sqrt 2}\angle\theta`, to: S`\T{Vg-1}{\mathbf V_g} = \frac{141.4}{\sqrt 2}\angle 0^\circ = 100\angle 0^\circ\text{ V}`, why: 'rms phasor.' },
          { kind: 'sub', label: S`① $\mathbf I_g = \mathbf V_g / Z_1$`, from: S`\mathbf I_g = \frac{\T{Vg-x}{\mathbf V_g}}{\T{Za-x}{Z_1}}\qquad \mathbf V_g = \T{Vg-1}{100\angle 0^\circ},\ Z_1 = \T{Za-1}{20 + j20}`, to: S`\mathbf I_g = \frac{\T{Vg-1}{100\angle 0^\circ}}{\T{Za-1}{20 + j20}}`, arrows: { 'Vg-1': 'V_g', 'Za-1': 'Z₁' },
            why: 'Source transformation of the generator and its series impedance.' },
          { kind: 'calc', label: S`$Z_1$ to polar form`, to: S`\mathbf I_g = \frac{100\angle 0^\circ}{\T{Za-1}{28.28\angle 45^\circ}}`, why: S`$\sqrt{20^2 + 20^2} = 28.28$, $\tan^{-1}(20/20) = 45^\circ$.` },
          { kind: 'result', label: 'Divide', to: S`\T{Ig-1}{\mathbf I_g} = 3.536\angle -45^\circ\text{ A}`, why: S`$100/28.28 = 3.536$, $0^\circ - 45^\circ$.` },
          { kind: 'sub', label: S`② $Z_3 = Z_1 \parallel Z_C$`, from: S`Z_3 = \frac{\T{Za-x}{Z_1}\,\T{ZC-x}{Z_C}}{\T{Za-y}{Z_1} + \T{ZC-y}{Z_C}}\qquad Z_1 = \T{Za-1}{(20 + j20)},\ Z_C = \T{ZC-1}{(-j20)}`,
            to: S`Z_3 = \frac{\T{Za-1}{(20 + j20)}\,\T{ZC-1}{(-j20)}}{\T{Za-2}{(20 + j20)} + \T{ZC-2}{(-j20)}}`, map: { 'Za-1': ['Za-1', 'Za-2'], 'ZC-1': ['ZC-1', 'ZC-2'] }, arrows: { 'Za-1': 'Z₁ twice', 'ZC-1': 'Z_C twice' },
            why: 'Product over sum.' },
          { kind: 'calc', label: S`Bottom: $j20 - j20 = 0$`, to: S`Z_3 = \frac{(20 + j20)(-j20)}{20}`, why: S`The reactances of $L_1$ and $C$ cancel in the sum: only the 20 Ω is left.` },
          { kind: 'expand', label: 'Multiply out the top', to: S`Z_3 = \frac{-j400 - j^2\,400}{20}`, why: S`$20\cdot(-j20) = -j400$ and $j20\cdot(-j20) = -j^2\,400$.` },
          { kind: 'calc', label: S`$j^2 = -1$`, to: S`Z_3 = \frac{400 - j400}{20}`, why: S`$-j^2\,400 = +400$.` },
          { kind: 'result', label: 'Divide by 20', to: S`\T{Zt-1}{Z_3} = 20 - j20\ \Omega = 28.28\angle -45^\circ\ \Omega`, why: 'Polar form for the multiplication that follows.' },
          { kind: 'sub', label: S`③ $\mathbf V_{g2} = \mathbf I_g Z_3$`, from: S`\mathbf V_{Th} = \T{Ig-x}{\mathbf I_g}\,\T{Zt-x}{Z_3}\qquad \mathbf I_g = \T{Ig-1}{3.536\angle -45^\circ},\ Z_3 = \T{Zt-1}{28.28\angle -45^\circ}`, to: S`\mathbf V_{Th} = \T{Ig-1}{3.536\angle -45^\circ}\cdot\T{Zt-1}{28.28\angle -45^\circ}`, arrows: { 'Ig-1': 'I_g', 'Zt-1': 'Z₃' },
            why: S`Transform the current source back into a voltage source; with a–b open this is $\mathbf V_{Th}$.` },
          { kind: 'result', label: 'Multiply: lengths times, angles plus', to: S`\T{VT-1}{\mathbf V_{Th}} = 100\angle -90^\circ\text{ V} = -j100\text{ V}`, why: S`$3.536\cdot 28.28 = 100$ and $-45^\circ - 45^\circ = -90^\circ$.` },
          { kind: 'sub', label: S`④ $Z_{Th} = Z_3 + Z_2$`, from: S`Z_{Th} = \T{Zt-x}{Z_3} + \T{Zb-x}{Z_2}\qquad Z_3 = \T{Zt-1}{(20 - j20)},\ Z_2 = \T{Zb-1}{(5 + j10)}`, to: S`Z_{Th} = \T{Zt-1}{(20 - j20)} + \T{Zb-1}{(5 + j10)}`, arrows: { 'Zt-1': 'Z₃', 'Zb-1': 'Z₂' },
            why: S`$Z_3$ and $Z_2$ are in series.` },
          { kind: 'result', label: 'Add real and imaginary parts', to: S`\T{ZT-1}{Z_{Th}} = 25 - j10\ \Omega = 26.93\angle -21.80^\circ\ \Omega`, why: S`$20 + 5 = 25$, $-20 + 10 = -10$.` },
          { kind: 'check', label: 'Check with the voltage divider', from: S`\mathbf V_{Th} = \frac{\mathbf V_g\,Z_C}{Z_1 + Z_C}`, to: S`\mathbf V_{Th} = \frac{100\cdot(-j20)}{20} = -j100\text{ V}\ \checkmark`, why: 'The formula from the symbolic derivation gives the same open-circuit voltage.' },
        ] },
        { type: 'guided', title: 'Your turn: the Exercise 1.2 circuit type with new values', problem: S`Same circuit shape. $\mathbf V_g = 230\angle 0^\circ$ V (rms), 50 Hz, $R_1 = 30\ \Omega$, $L_1 = 127.3$ mH, $C = 63.66\ \mu$F, $R_2 = 10\ \Omega$, $L_2 = 63.66$ mH. Find the Thévenin equivalent at a–b by source transformations.`, steps: [
          { prompt: S`$X_{L1} = 2\pi f L_1$, in Ω.`, ask: { kind: 'numeric', answer: '2*pi*50*0.1273', tol: 0.01, label: 'X_L1 =' }, hint: S`$2\pi\cdot 50 = 314.16$ rad/s; $L_1 = 0.1273$ H.`, reveal: S`$X_{L1} = 314.16\cdot 0.1273 = 40.0\ \Omega$, so $Z_1 = 30 + j40\ \Omega$.` },
          { prompt: S`$X_C = 1/(2\pi f C)$, in Ω.`, ask: { kind: 'numeric', answer: '1/(2*pi*50*63.66e-6)', tol: 0.01, label: 'X_C =' }, hint: S`$314.16\cdot 63.66\cdot 10^{-6} = 0.02$.`, reveal: S`$X_C = 50.0\ \Omega$. Likewise $X_{L2} = 314.16\cdot 0.06366 = 20.0\ \Omega$, so $Z_2 = 10 + j20\ \Omega$.` },
          { prompt: S`① $|\mathbf I_g| = 230/|Z_1|$, in A.`, ask: { kind: 'numeric', answer: '4.6', tol: 0.01, label: '|I_g| =' }, hint: S`$|Z_1| = \sqrt{30^2 + 40^2} = 50\ \Omega$.`, reveal: S`$\mathbf I_g = \dfrac{230\angle 0^\circ}{50\angle 53.13^\circ} = 4.6\angle -53.13^\circ$ A.` },
          { prompt: S`② $Z_3 = Z_1 \parallel (-j50)$:`, show: S`$Z_3 = \dfrac{(30 + j40)(-j50)}{30 - j10} = \dfrac{2000 - j1500}{30 - j10} = 75 - j25\ \Omega = 79.06\angle -18.43^\circ\ \Omega$`, why: S`Top: $-j1500 - j^2\,2000 = 2000 - j1500$. Divide with the conjugate $30 + j10$: $\frac{75000 - j25000}{1000}$.` },
          { prompt: S`③ $|\mathbf V_{Th}| = |\mathbf I_g|\,|Z_3|$, in V.`, ask: { kind: 'numeric', answer: '4.6*sqrt(75^2+25^2)', tol: 0.01, label: '|V_Th| =' }, hint: S`$4.6\cdot 79.06$.`, reveal: S`$|\mathbf V_{Th}| = 363.7$ V.` },
          { prompt: S`Angle of $\mathbf V_{Th}$ in degrees.`, ask: { kind: 'numeric', answer: '-atan(4/3)*180/pi-atan(25/75)*180/pi', tol: 0.01, label: '∠V_Th =' }, hint: S`Multiplying adds angles: $-53.13^\circ + (-18.43^\circ)$.`, reveal: S`$\mathbf V_{Th} = 363.7\angle -71.57^\circ$ V.` },
          { prompt: S`④ $Z_{Th} = Z_3 + Z_2$: real part in Ω.`, ask: { kind: 'numeric', answer: '85', tol: 0.01, label: 'Re Z_Th =' }, hint: S`$Z_3 = 75 - j25$, $Z_2 = 10 + j20$.`, reveal: S`$75 + 10 = 85\ \Omega$.` },
          { prompt: S`Imaginary part of $Z_{Th}$ in Ω.`, ask: { kind: 'numeric', answer: '-5', tol: 0.01, label: 'Im Z_Th =' }, hint: S`$-25 + 20$.`, reveal: S`$Z_{Th} = 85 - j5\ \Omega$.` },
        ], finale: S`Check with the divider: $230\cdot\dfrac{-j50}{30 - j10} = \dfrac{230\cdot 50\angle -90^\circ}{31.62\angle -18.43^\circ} = 363.7\angle -71.57^\circ$ V ✓.` },
        { type: 'quiz', question: S`To find $Z_{Th}$ with method (2), what do you do with an ideal independent voltage source?`, choices: ['Replace it by a short circuit', 'Replace it by an open circuit', 'Leave it in place', S`Replace it by a 1 Ω resistor`], answer: 0,
          explain: S`Setting a voltage source to zero means 0 V across it for any current: a short circuit. A current source set to zero carries no current: an open circuit.` },
        { type: 'quiz', question: S`In the guided exercise $|\mathbf V_{Th}| = 363.7$ V although the source is only 230 V. What explains this?`, choices: [S`$L_1$ and $C$ are close to series resonance, so the capacitor voltage exceeds the source voltage`, 'A calculation error: an open-circuit voltage can never exceed the source', S`$Z_{Th}$ has a negative real part`, 'The rms values were mixed with peak values'], answer: 0,
          explain: S`$Z_1 + Z_C = 30 + j40 - j50 = 30 - j10$ is small, so the current through $L_1$ and $C$ is large and the voltage across $C$ (= $\mathbf V_{Th}$) is larger than the source. Phasor voltages do not have to stay below the source.` },
      ],
      lecture: [
        { say: 'Exercise 1.2 asks for the Thévenin equivalent of an AC circuit. That is the tool for any question of the form: what happens if I connect a load Z L here?',
          show: { type: 'board', title: 'Any load, one line', tex: S`\mathbf I_L = \frac{\mathbf V_{Th}}{Z_{Th} + Z_L}` } },
        { say: 'Thévenin says: seen from two terminals, any linear network is just one voltage source V Th behind one impedance Z Th. Norton says the same with a current source I N and an impedance Z N in parallel.', clear: true, show: 1 },
        { say: 'The Thévenin voltage V Th is the open-circuit voltage V o c. The Thévenin impedance Z Th can be found in two ways: the open-circuit voltage V o c divided by the short-circuit current I s c, or by zeroing the sources and looking into the terminals.',
          show: { type: 'board', title: 'Thévenin', tex: S`\mathbf V_{Th} = \mathbf V_{oc},\qquad Z_{Th} = \frac{\mathbf V_{oc}}{\mathbf I_{sc}}`, html: 'or: zero the sources, look in from a–b' } },
        { say: 'Here is our circuit, the same shape as Exercise 1.2: a source V g, an inductor L 1 and resistor R 1 in series, a capacitor C across, then another inductor L 2 and resistor R 2 to terminal a.', clear: true, show: 3 },
        { say: 'The recipe uses the source transformations from the last lesson, four steps: transform, combine in parallel, transform back, and add the series impedance Z 2.',
          show: { type: 'board', title: 'Recipe', html: 'transform → parallel → transform back → add Z₂' } },
        { say: 'Step one turns the source V g and impedance Z 1 into a current source I g, with impedance Z 1 in parallel. Then impedance Z 1 and the capacitor, minus j X C, sit side by side and merge into impedance Z 3. Step three turns that back into a voltage source V g 2 behind impedance Z 3.', show: 5 },
        { say: 'Step four: with a and b open, no current flows through impedance Z 2, so the Thévenin voltage V Th is equal to the new source voltage V g 2. And the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2.', write: S`\mathbf V_{Th} = \mathbf V_{g2},\qquad Z_{Th} = Z_3 + Z_2` },
        { say: 'In symbols first. After step three, the Thévenin voltage V Th is equal to the source current I g times impedance Z 3. The source current I g is equal to the source voltage V g divided by impedance Z 1.', clear: true, show: 6, step: 0,
          moves: { 'Ig-2': 'The source voltage V g divided by impedance Z 1 slides in where the source current I g was.' } },
        { say: 'Impedance Z 3 is impedance Z 1 in parallel with the capacitor impedance Z C: product over sum.', step: 1,
          moves: { 'Zt-2': 'Impedance Z 1 times the capacitor impedance Z C, divided by their sum, takes the place of impedance Z 3.' } },
        { say: 'Impedance Z 1 appears on top and underneath, so it cancels. What is left is the voltage divider. The transformations and the divider are the same calculation.', step: 2 },
        { say: 'And the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2. That is also what you see if you short the source V g and look in from a and b.', step: 3,
          moves: { 'Zt-2': 'The product over sum takes the place of impedance Z 3.' } },
        { say: 'Now the numbers. The angular frequency omega is 1000 radians per second. The inductive reactances X L 1 and X L 2 are 20 and 10 ohms.', clear: true, show: 7, step: 0 },
        { say: 'The capacitive reactance X C is 1 divided by 1000 times 50 microfarads, which is 20 ohms.', step: 1 },
        { say: 'The source phasor V g: 141.4 over root 2 is 100 volts at 0 degrees.', step: 2 },
        { say: 'Step one: the source current I g is equal to the source voltage V g divided by impedance Z 1.', step: 3,
          moves: { 'Vg-1': '100 volts goes on top.', 'Za-1': '20 plus j 20 goes underneath.' } },
        { say: 'Impedance Z 1 in polar form is 28.28 at 45 degrees.', step: 4 },
        { say: 'So the source current I g is 3.536 amps at minus 45 degrees.', step: 5 },
        { say: 'Step two: impedance Z 3 is impedance Z 1 in parallel with the capacitor impedance Z C.', step: 6,
          moves: { 'Za-1': '20 plus j 20 goes on top and into the sum.', 'ZC-1': 'Minus j 20 goes on top and into the sum.' } },
        { say: 'In the sum, j 20 and minus j 20 cancel. Only 20 is left underneath.', step: 7 },
        { say: 'Multiply out the top.', step: 8 },
        { say: 'j squared is minus 1, so minus j squared times 400 is plus 400.', step: 9 },
        { say: 'Divide by 20: impedance Z 3 is 20 minus j 20 ohms, or 28.28 at minus 45 degrees.', step: 10 },
        { say: 'Step three: the Thévenin voltage V Th is equal to the source current I g times impedance Z 3.', step: 11,
          moves: { 'Ig-1': '3.536 at minus 45 degrees comes in for the source current I g.', 'Zt-1': 'And 28.28 at minus 45 degrees for impedance Z 3.' } },
        { say: 'Multiply the lengths and add the angles: 100 volts at minus 90 degrees.', step: 12 },
        { say: 'Step four: the Thévenin impedance Z Th is equal to impedance Z 3 plus impedance Z 2.', step: 13,
          moves: { 'Zt-1': '20 minus j 20 comes in for impedance Z 3.', 'Zb-1': 'And 5 plus j 10 for impedance Z 2.' } },
        { say: 'Add the parts: 25 minus j 10 ohms.', step: 14 },
        { say: 'Check with the divider formula: 100 times minus j 20, over 20, is minus j 100 volts. Same answer.', step: 15 },
        { say: 'Your turn: the same circuit at 50 hertz with new values. Reactances first, then the four steps.', clear: true, show: 8 },
        { say: 'Well done. Notice the open-circuit voltage V Th came out larger than the source voltage V g.', write: S`|\mathbf V_{Th}| = 363.7\text{ V} > 230\text{ V}` },
        { say: 'A question about method two.', show: 9 },
        { say: 'Right: a zeroed voltage source is a short circuit, and a zeroed current source is an open circuit.' },
        { say: 'And about that surprisingly large voltage.', show: 10 },
        { say: 'Right: inductor L 1 and the capacitor C nearly cancel each other, so a large current flows and the capacitor voltage V Th rises above the source voltage V g.' },
        { say: 'To sum up: transform, combine in parallel, transform back, then add the series impedance Z 2. The Thévenin voltage V Th is the open-circuit voltage V o c.', clear: true, show: { type: 'board', title: 'Thévenin by transformations', tex: S`\mathbf V_{Th} = \frac{\mathbf V_g}{Z_1}\,(Z_1 \parallel Z_C), \qquad Z_{Th} = (Z_1 \parallel Z_C) + Z_2` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'norton-load',
      title: 'Short-circuit current, Norton, and the load current',
      blocks: [
        { type: 'text', html: S`<p>Lecture 1, Example 2 finds the Thévenin equivalent of the circuit below with a voltage divider and checks $Z_{Th}$ with both methods. Once the equivalent is known, any load current follows from one line: $\mathbf I_L = \mathbf V_{Th}/(Z_{Th} + Z_L)$.</p>` },
        { type: 'figure', svg: EX2_SVG, caption: S`Lecture 1, Example 2: $L_1 = L_2 = 100$ mH, $R = 100\ \Omega$, $C = 10\ \mu$F, $\omega = 1000$ rad/s.` },
        { type: 'derive', title: 'Lecture 1, Example 2: Thévenin and Norton', given: S`\T{Vg-0}{v_g} = 247.49\cos(1000t + 45^\circ)\text{ V},\quad L_1 = L_2 = 100\text{ mH},\ R = 100\ \Omega,\ C = 10\ \mu\text{F}`, colors: { Vg: 4, Zs: 2, ZT: 3, I: 1, VT: 5 }, steps: [
          { kind: 'calc', label: 'Reactances', from: S`X_L = \omega L,\qquad X_C = \frac{1}{\omega C}`, to: S`X_{L1} = X_{L2} = 1000\cdot 0.1 = 100\ \Omega,\qquad X_C = \frac{1}{1000\cdot 10^{-5}} = 100\ \Omega`, why: S`All three reactances are 100 Ω at $\omega = 1000$ rad/s.` },
          { kind: 'calc', label: 'Source phasor', from: S`\mathbf V_g = \frac{V_m}{\sqrt 2}\angle\theta`, to: S`\T{Vg-1}{\mathbf V_g} = \frac{247.49}{\sqrt 2}\angle 45^\circ = 175\angle 45^\circ\text{ V}`, why: 'rms phasor.' },
          { kind: 'sub', label: 'The two shunt branches in parallel', from: S`Z_s = \frac{Z_a\,Z_b}{Z_a + Z_b}\qquad Z_a = 100 + j100,\ Z_b = -j100`, to: S`Z_s = \frac{(100 + j100)(-j100)}{(100 + j100) + (-j100)}`, why: S`$R$ in series with $L_2$ forms one branch; $C$ is the other. Both sit between a and b.` },
          { kind: 'expand', label: S`Multiply out; the bottom is $100$`, to: S`Z_s = \frac{-j10000 - j^2\,10000}{100}`, why: S`$+j100 - j100 = 0$ underneath.` },
          { kind: 'result', label: S`$j^2 = -1$, divide by 100`, to: S`\T{Zs-1}{Z_s} = \frac{10000 - j10000}{100} = 100 - j100\ \Omega`, why: S`The shunt part is $100 - j100\ \Omega$.` },
          { kind: 'sub', label: S`$\mathbf V_{Th}$: voltage divider of $jX_{L1}$ and $Z_s$`, from: S`\mathbf V_{Th} = \frac{\T{Zs-x}{Z_s}}{jX_{L1} + \T{Zs-y}{Z_s}}\,\T{Vg-x}{\mathbf V_g}\qquad Z_s = \T{Zs-1}{(100 - j100)},\ \mathbf V_g = \T{Vg-1}{175\angle 45^\circ}`,
            to: S`\mathbf V_{Th} = \frac{\T{Zs-1}{(100 - j100)}}{j100 + \T{Zs-2}{(100 - j100)}}\cdot\T{Vg-1}{175\angle 45^\circ}`, map: { 'Zs-1': ['Zs-1', 'Zs-2'] }, arrows: { 'Zs-1': 'Z_s twice', 'Vg-1': 'V_g' },
            why: S`With a–b open, $L_1$ and $Z_s$ are in series and $\mathbf V_{Th}$ is the voltage across $Z_s$.` },
          { kind: 'calc', label: 'The ratio', to: S`\mathbf V_{Th} = \frac{100 - j100}{100}\cdot 175\angle 45^\circ = 1.414\angle -45^\circ\cdot 175\angle 45^\circ`, why: S`The bottom is $100$ again; $1 - j = \sqrt 2\angle -45^\circ$.` },
          { kind: 'result', label: 'Multiply', to: S`\T{VT-1}{\mathbf V_{Th}} = 247.5\angle 0^\circ\text{ V}`, why: S`$1.414\cdot 175 = 247.5$ and $-45^\circ + 45^\circ = 0^\circ$.` },
          { kind: 'calc', label: S`$Z_{Th}$, method (2): short $\mathbf V_g$, look in from a–b`, from: S`Z_{Th} = jX_{L1} \parallel Z_s`, to: S`Z_{Th} = \frac{j100\,(100 - j100)}{j100 + 100 - j100} = \frac{10000 + j10000}{100} = 100 + j100\ \Omega`, why: S`With the source shorted, $L_1$ is in parallel with $Z_s$. On top: $j10000 - j^2\,10000$.` },
          { kind: 'calc', label: S`Method (1): short-circuit current`, from: S`\mathbf I_{sc} = \frac{\mathbf V_g}{jX_{L1}}`, to: S`\T{I-1}{\mathbf I_{sc}} = \frac{175\angle 45^\circ}{100\angle 90^\circ} = 1.75\angle -45^\circ\text{ A}`, why: S`A short across a–b also shorts $Z_s$, so the source drives only $L_1$. This is the Norton current $\mathbf I_N$.` },
          { kind: 'check', label: S`$Z_{Th} = \mathbf V_{Th} / \mathbf I_{sc}$ agrees with method (2)`, from: S`Z_{Th} = \frac{\T{VT-1}{\mathbf V_{Th}}}{\T{I-1}{\mathbf I_{sc}}}`, to: S`Z_{Th} = \frac{\T{VT-1}{247.5\angle 0^\circ}}{\T{I-1}{1.75\angle -45^\circ}} = 141.4\angle 45^\circ = 100 + j100\ \Omega\ \checkmark`,
            why: 'Both methods give the same Thévenin impedance.' },
        ] },
        { type: 'callout', kind: 'key', title: 'Using the equivalent', html: S`<p>Norton: $\mathbf I_N = \mathbf I_{sc} = \mathbf V_{Th}/Z_{Th}$, $Z_N = Z_{Th}$. Example 2: $\mathbf I_N = 1.75\angle -45^\circ$ A, $Z_N = 100 + j100\ \Omega$.</p><p>A load $Z_L$ at a–b draws $\mathbf I_L = \dfrac{\mathbf V_{Th}}{Z_{Th} + Z_L}$ and has the voltage $\mathbf V_L = \mathbf I_L Z_L$.</p>` },
        { type: 'figure', svg: LOAD_SVG, caption: S`The same load on the Thévenin and on the Norton equivalent draws the same current $\mathbf I_L$.` },
        { type: 'derive', symbolic: true, title: 'Norton and Thévenin give the same load current', colors: NOR, steps: [
          { kind: 'start', label: 'Current divider in the Norton circuit', from: S`\mathbf I_L = \frac{1/Z_L}{1/Z_N + 1/Z_L}\,\mathbf I_N`, to: S`\mathbf I_L = \T{IN-1}{\mathbf I_N}\,\frac{\T{ZN-1}{Z_N}}{\T{ZN-2}{Z_N} + Z_L}`,
            why: S`Two parallel branches share $\mathbf I_N$ in proportion to their admittances. Multiplying top and bottom by $Z_N Z_L$ gives the impedance form: the load gets the share $Z_N/(Z_N + Z_L)$.` },
          { kind: 'sub', label: S`$Z_N = Z_{Th}$`, from: S`\mathbf I_L = \mathbf I_N\,\frac{\T{ZN-1}{Z_N}}{\T{ZN-2}{Z_N} + Z_L}\qquad Z_N = \T{ZT-1}{Z_{Th}}`, to: S`\mathbf I_L = \mathbf I_N\,\frac{\T{ZT-1}{Z_{Th}}}{\T{ZT-2}{Z_{Th}} + Z_L}`, map: { 'ZT-1': ['ZT-1', 'ZT-2'] }, arrows: { 'ZT-1': 'Z_N = Z_Th' },
            why: 'The Norton impedance is the Thévenin impedance.' },
          { kind: 'sub', label: S`$\mathbf I_N = \mathbf V_{Th}/Z_{Th}$`, from: S`\mathbf I_L = \T{IN-1}{\mathbf I_N}\,\frac{Z_{Th}}{Z_{Th} + Z_L}\qquad \mathbf I_N = \T{IN-2}{\frac{\mathbf V_{Th}}{Z_{Th}}}`, to: S`\mathbf I_L = \T{IN-2}{\frac{\mathbf V_{Th}}{Z_{Th}}}\cdot\frac{Z_{Th}}{Z_{Th} + Z_L}`, arrows: { 'IN-2': 'I_N = V_Th / Z_Th' },
            why: 'The Norton current is the short-circuit current.' },
          { kind: 'cancel', label: S`$Z_{Th}$ cancels`, from: S`\mathbf I_L = \frac{\mathbf V_{Th}}{\T{ZT-1}{Z_{Th}}}\cdot\frac{\T{ZT-2}{Z_{Th}}}{Z_{Th} + Z_L}`, to: S`\mathbf I_L = \frac{\mathbf V_{Th}}{Z_{Th} + Z_L}`,
            why: S`What is left is KVL in the Thévenin circuit: $\mathbf V_{Th}$ drives $Z_{Th}$ and $Z_L$ in series. Both equivalents give the same load current.` },
        ] },
        { type: 'derive', title: S`With numbers: Example 2 with a load $Z_L = 100 - j100\ \Omega$`, given: S`\T{VT-0}{\mathbf V_{Th}} = 247.5\angle 0^\circ\text{ V},\quad \T{ZT-0}{Z_{Th}} = 100 + j100\ \Omega,\quad \T{ZL-0}{Z_L} = 100 - j100\ \Omega`, colors: NOR, steps: [
          { kind: 'sub', label: 'Put the values into the load-current formula', from: S`\mathbf I_L = \frac{\T{VT-x}{\mathbf V_{Th}}}{\T{ZT-x}{Z_{Th}} + \T{ZL-x}{Z_L}}\qquad \mathbf V_{Th} = \T{VT-1}{247.5\angle 0^\circ},\ Z_{Th} = \T{ZT-1}{(100 + j100)},\ Z_L = \T{ZL-1}{(100 - j100)}`,
            to: S`\mathbf I_L = \frac{\T{VT-1}{247.5\angle 0^\circ}}{\T{ZT-1}{(100 + j100)} + \T{ZL-1}{(100 - j100)}}`, arrows: { 'VT-1': 'V_Th', 'ZT-1': 'Z_Th', 'ZL-1': 'Z_L' },
            why: 'Each number keeps the colour of its symbol.' },
          { kind: 'calc', label: S`$j100 - j100 = 0$`, to: S`\mathbf I_L = \frac{247.5\angle 0^\circ}{200}`, why: 'The load reactance cancels the Thévenin reactance: the loop is purely resistive.' },
          { kind: 'result', label: S`$247.5 \div 200$`, to: S`\mathbf I_L = 1.237\angle 0^\circ\text{ A}`, why: 'In phase with the Thévenin voltage.' },
          { kind: 'calc', label: S`Load voltage $\mathbf V_L = \mathbf I_L Z_L$`, from: S`\mathbf V_L = \mathbf I_L\,Z_L`, to: S`\mathbf V_L = 1.237\angle 0^\circ\cdot 141.4\angle -45^\circ = 175\angle -45^\circ\text{ V}`, why: S`$|Z_L| = \sqrt{100^2 + 100^2} = 141.4\ \Omega$ at $-45^\circ$.` },
          { kind: 'check', label: 'Same current from the Norton circuit', from: S`\mathbf I_L = \mathbf I_N\,\frac{Z_N}{Z_N + Z_L}`, to: S`\mathbf I_L = 1.75\angle -45^\circ\cdot\frac{141.4\angle 45^\circ}{200} = 1.237\angle 0^\circ\text{ A}\ \checkmark`, why: 'The current divider with the Norton current gives the same load current.' },
        ] },
        { type: 'widget', name: 'plot', config: {
          title: 'Example 2: load current versus load resistance',
          functions: [{ expr: '247.49./sqrt((100+x).^2 + (100+XL).^2)', label: S`$|\mathbf I_L|$ (A)` }],
          params: { XL: { min: -250, max: 150, value: 0, step: 10, label: S`load reactance $X_L$ (Ω)` } },
          xlim: [0, 400], ylim: [0, 2.6], xlabel: 'load resistance R_L (Ω)',
          readout: S`$|\mathbf I_L| = |\mathbf V_{Th}| / |Z_{Th} + Z_L|$ with $Z_L = R_L + j({{XL}})$ Ω; at $R_L = 0$: {{247.49/sqrt(100^2 + (100+XL)^2)}} A.`,
        } },
        { type: 'guided', title: 'Your turn: Norton current and load current', problem: S`A network has the Thévenin equivalent $\mathbf V_{Th} = 120\angle 30^\circ$ V, $Z_{Th} = 8 + j6\ \Omega$. Find the Norton current, then the current and voltage of a load $Z_L = 12 - j6\ \Omega$.`, steps: [
          { prompt: S`$|\mathbf I_N| = |\mathbf V_{Th}|/|Z_{Th}|$, in A.`, ask: { kind: 'numeric', answer: '12', tol: 0.01, label: '|I_N| =' }, hint: S`$|Z_{Th}| = \sqrt{8^2 + 6^2} = 10\ \Omega$.`, reveal: S`$|\mathbf I_N| = 120/10 = 12$ A.` },
          { prompt: S`Angle of $\mathbf I_N$ in degrees.`, ask: { kind: 'numeric', answer: '30-atan(6/8)*180/pi', tol: 0.01, label: '∠I_N =' }, hint: S`$30^\circ - \tan^{-1}(6/8)$.`, reveal: S`$\mathbf I_N = 12\angle -6.87^\circ$ A.` },
          { prompt: 'Total impedance of the loop:', show: S`$Z_{Th} + Z_L = (8 + j6) + (12 - j6) = 20\ \Omega$`, why: 'The reactances cancel.' },
          { prompt: S`$|\mathbf I_L|$ in A.`, ask: { kind: 'numeric', answer: '6', tol: 0.01, label: '|I_L| =' }, hint: S`$120/20$.`, reveal: S`$|\mathbf I_L| = 6$ A.` },
          { prompt: S`Angle of $\mathbf I_L$ in degrees.`, ask: { kind: 'numeric', answer: '30', tol: 0.01, label: '∠I_L =' }, hint: S`Dividing by a real 20 Ω does not change the angle.`, reveal: S`$\mathbf I_L = 6\angle 30^\circ$ A.` },
          { prompt: S`$|\mathbf V_L| = |\mathbf I_L|\,|Z_L|$, in V.`, ask: { kind: 'numeric', answer: '6*sqrt(12^2+6^2)', tol: 0.01, label: '|V_L| =' }, hint: S`$|Z_L| = \sqrt{12^2 + 6^2} = 13.42\ \Omega$.`, reveal: S`$|\mathbf V_L| = 6\cdot 13.42 = 80.5$ V (at $30^\circ - 26.57^\circ = 3.43^\circ$).` },
        ], finale: S`Check with Norton: $12\angle -6.87^\circ\cdot\dfrac{10\angle 36.87^\circ}{20} = 6\angle 30^\circ$ A ✓.` },
        { type: 'quiz', question: S`A network has $\mathbf V_{Th} = 50\angle 0^\circ$ V and $\mathbf I_{sc} = 5\angle -90^\circ$ A at a–b. What is the Norton impedance?`, choices: [S`$j10\ \Omega$`, S`$-j10\ \Omega$`, S`$10\ \Omega$`, S`$250\angle -90^\circ\ \Omega$`], answer: 0,
          explain: S`$Z_N = Z_{Th} = \mathbf V_{Th}/\mathbf I_{sc} = \dfrac{50\angle 0^\circ}{5\angle -90^\circ} = 10\angle 90^\circ = j10\ \Omega$: inductive.` },
      ],
      lecture: [
        { say: 'Once you have a Thévenin equivalent, the hard work is done: any load current I L is one line of algebra. This lesson works through Example 2 from the lecture and then uses the equivalent.',
          show: { type: 'board', title: 'One line of algebra', tex: S`\mathbf I_L = \frac{247.5\angle 0^\circ}{(100 + j100) + (100 - j100)} = 1.237\angle 0^\circ\text{ A}` } },
        { say: 'The circuit: a source V g, inductor L 1 in series, and two branches across a and b: a resistor R with an inductor L 2, and a capacitor C.', clear: true, show: 1 },
        { say: 'First the reactances X L 1, X L 2 and X C. At an angular frequency omega of 1000 radians per second, all three are 100 ohms.', clear: true, show: 2, step: 0 },
        { say: 'The source phasor V g is 247.49 over root 2, which is 175 volts, at 45 degrees.', step: 1 },
        { say: 'The two shunt branches, Z a and Z b, are in parallel. Product over sum gives the shunt impedance Z s.', step: 2 },
        { say: 'Multiply out the top. Underneath, j 100 and minus j 100 cancel, leaving 100.', step: 3 },
        { say: 'j squared is minus 1, so the shunt part Z s is 100 minus j 100 ohms.', step: 4 },
        { say: 'With a and b open, inductor L 1 and the shunt part Z s form a voltage divider. The Thévenin voltage V Th is the voltage across the shunt part Z s.', step: 5,
          moves: { 'Zs-1': 'The shunt impedance Z s goes on top and into the sum below.', 'Vg-1': 'And 175 volts at 45 degrees multiplies the ratio.' } },
        { say: 'The bottom is 100 again, so the ratio is 1 minus j, which is root 2 at minus 45 degrees.', step: 6 },
        { say: 'Multiply: 247.5 volts at 0 degrees.', step: 7 },
        { say: 'Now the Thévenin impedance Z Th by method two. Short the source V g. From a and b you see inductor L 1 in parallel with the shunt part Z s: 100 plus j 100 ohms.', step: 8 },
        { say: 'Method one: short a and b. The short also bypasses the shunt branches, so the source V g drives only inductor L 1. The short-circuit current I s c is 1.75 amps at minus 45 degrees. That is the Norton current I N.', step: 9 },
        { say: 'The open-circuit voltage V Th divided by the short-circuit current I s c gives the Thévenin impedance Z Th: 141.4 at 45 degrees, which is 100 plus j 100 ohms. Both methods agree.', step: 10,
          moves: { 'VT-1': '247.5 volts goes on top.', 'I-1': 'And 1.75 amps at minus 45 degrees underneath.' } },
        { say: 'So the Norton equivalent is a Norton current I N of 1.75 amps, in parallel with a Norton impedance Z N of 100 plus j 100 ohms.', clear: true,
          show: { type: 'board', title: 'Norton', tex: S`\mathbf I_N = 1.75\angle -45^\circ\text{ A},\qquad Z_N = 100 + j100\ \Omega` } },
        { say: 'Connect a load, and it draws a load current I L equal to the Thévenin voltage V Th, divided by the Thévenin impedance Z Th plus the load impedance Z L.', write: S`\mathbf I_L = \frac{\mathbf V_{Th}}{Z_{Th} + Z_L}` },
        { say: 'Here are the two equivalents with the same load Z L. Let us prove they give the same load current I L.', show: 4 },
        { say: 'In the Norton circuit the load current I L comes from a current divider. The load gets a share: the Norton impedance Z N, divided by Z N plus the load impedance Z L.', clear: true, show: 5, step: 0 },
        { say: 'Replace the Norton impedance Z N by the Thévenin impedance Z Th.', step: 1,
          moves: { 'ZT-1': 'The Thévenin impedance Z Th takes both places of the Norton impedance Z N, on top and underneath.' } },
        { say: 'Replace the Norton current I N by the Thévenin voltage V Th divided by the Thévenin impedance Z Th.', step: 2,
          moves: { 'IN-2': 'The Thévenin voltage V Th divided by the Thévenin impedance Z Th slides in where the Norton current I N was.' } },
        { say: 'The Thévenin impedance Z Th cancels. What is left is K V L in the Thévenin circuit. The two equivalents really are equivalent.', step: 3 },
        { say: 'With numbers: connect a load impedance Z L of 100 minus j 100 ohms to Example 2.', clear: true, show: 6, step: 0,
          moves: { 'VT-1': '247.5 volts goes on top.', 'ZT-1': '100 plus j 100 goes underneath.', 'ZL-1': 'And 100 minus j 100 joins it.' } },
        { say: 'The reactances cancel: the loop is a plain 200 ohms.', step: 1 },
        { say: 'So the load current I L is 1.237 amps at 0 degrees.', step: 2 },
        { say: 'The load voltage V L is equal to the load current I L times the load impedance Z L: 175 volts at minus 45 degrees.', step: 3 },
        { say: 'Check with Norton: 1.75 at minus 45 times 141.4 at 45 over 200 gives the same 1.237 amps.', step: 4 },
        { say: 'Here is the magnitude of the load current I L as the load resistance R L changes, with no load reactance X L yet.', clear: true, show: 7 },
        { say: 'Now give the load a reactance X L of minus 100 ohms, a capacitor. It cancels the inductive Thévenin reactance, and the load current I L gets larger for every load resistance R L.', set: { XL: -100 } },
        { say: 'An inductive load reactance X L does the opposite: the reactances add, and the load current I L drops.', set: { XL: 100 } },
        { say: 'Your turn: from a Thévenin equivalent to the Norton current I N and a load current I L.', clear: true, show: 8 },
        { say: 'Well done. Again the load reactance X L cancelled the Thévenin reactance, so the loop was purely resistive.' },
        { say: 'One last check on Norton.', show: 9 },
        { say: 'Right: the Norton impedance Z N is equal to the Thévenin impedance Z Th. That is the Thévenin voltage V Th divided by the short-circuit current I s c: 10 ohms at plus 90 degrees, so j 10 ohms.' },
        { say: 'To sum up: the Norton current I N is the short-circuit current I s c, and the Norton impedance Z N is equal to the Thévenin impedance Z Th. The load current I L is equal to the Thévenin voltage V Th, divided by the Thévenin impedance Z Th plus the load impedance Z L.', clear: true, show: { type: 'board', title: 'Using the equivalent', tex: S`\mathbf I_N = \frac{\mathbf V_{Th}}{Z_{Th}},\qquad Z_N = Z_{Th},\qquad \mathbf I_L = \frac{\mathbf V_{Th}}{Z_{Th} + Z_L}` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-reduction',
      title: 'Problem 1 — Series, parallel and delta–wye',
      difficulty: 'core',
      examples: ['network-reduction'],
      statement: S`<p>An impedance $Z_a = 10 + j20\ \Omega$ is connected in series with the parallel combination of $Z_b = 30 - j40\ \Omega$ and $Z_c = 50\ \Omega$.</p>`,
      parts: [
        { label: '(a)', prompt: S`Real part of $Z_b \parallel Z_c$, in Ω.`, kind: 'numeric', answer: '25', tol: 0.01,
          hints: [S`Product over sum: $\dfrac{Z_b Z_c}{Z_b + Z_c}$.`, S`Top: $(30 - j40)\cdot 50 = 1500 - j2000$. Bottom: $80 - j40$.`, S`Multiply top and bottom by $80 + j40$; the bottom becomes $80^2 + 40^2 = 8000$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We use product over sum and divide with the conjugate.</p>` },
            { type: 'derive', colors: PAR, steps: [
              { kind: 'sub', label: 'Product over sum', from: S`Z_p = \frac{\T{Za-x}{Z_b}\,\T{Zb-x}{Z_c}}{\T{Za-y}{Z_b} + \T{Zb-y}{Z_c}}\qquad Z_b = \T{Za-1}{(30 - j40)},\ Z_c = \T{Zb-1}{50}`, to: S`Z_p = \frac{\T{Za-1}{(30 - j40)}\cdot\T{Zb-1}{50}}{\T{Za-2}{(30 - j40)} + \T{Zb-2}{50}}`, map: { 'Za-1': ['Za-1', 'Za-2'], 'Zb-1': ['Zb-1', 'Zb-2'] }, arrows: { 'Za-1': '', 'Zb-1': '' }, why: 'Each impedance on top and in the sum.' },
              { kind: 'calc', label: 'Multiply the top, add the bottom', to: S`Z_p = \frac{1500 - j2000}{80 - j40}`, why: S`$30\cdot 50 = 1500$, $-j40\cdot 50 = -j2000$; $30 + 50 = 80$.` },
              { kind: 'expand', label: S`Top and bottom $\times\,(80 + j40)$`, to: S`Z_p = \frac{(1500 - j2000)(80 + j40)}{80^2 + 40^2}`, why: 'Conjugate of the bottom.' },
              { kind: 'calc', label: 'Multiply out the top', to: S`Z_p = \frac{120000 + j60000 - j160000 + 80000}{8000}`, why: S`$-j2000\cdot j40 = -j^2\,80000 = +80000$.` },
              { kind: 'result', label: 'Collect and divide', to: S`Z_p = \frac{200000 - j100000}{8000} = 25 - j12.5\ \Omega`, why: S`Real part 25 Ω.` },
            ] },
          ] },
        { label: '(b)', prompt: S`Imaginary part of $Z_b \parallel Z_c$, in Ω.`, kind: 'numeric', answer: '-12.5', tol: 0.01,
          hints: [S`It comes out of the same division as (a).`, S`$\dfrac{-j100000}{8000}$.`],
          walkthrough: [{ do: S`$Z_p = \dfrac{200000 - j100000}{8000}$`, why: 'From (a).' }, { do: S`$\mathrm{Im}\,Z_p = -100000/8000$`, why: 'Divide the imaginary part.' }, { do: S`$= -12.5\ \Omega$`, why: 'Capacitive: Z_b has the negative reactance.' }] },
        { label: '(c)', prompt: S`Real part of the total $Z = Z_a + Z_b \parallel Z_c$, in Ω.`, kind: 'numeric', answer: '35', tol: 0.01,
          hints: [S`Series impedances add part by part.`, S`$(10 + j20) + (25 - j12.5)$.`],
          walkthrough: [{ do: S`$Z = Z_a + Z_p$`, why: 'Series.' }, { do: S`$Z = (10 + j20) + (25 - j12.5)$`, why: 'Values from the statement and (a), (b).' }, { do: S`$Z = 35 + j7.5\ \Omega$`, why: 'Add real parts and imaginary parts.' }] },
        { label: '(d)', prompt: S`Imaginary part of the total $Z$, in Ω.`, kind: 'numeric', answer: '7.5', tol: 0.01,
          hints: [S`$20 + (-12.5)$.`, 'Add the imaginary parts.'],
          walkthrough: [{ do: S`$\mathrm{Im}\,Z = 20 - 12.5$`, why: 'Add the reactances.' }, { do: S`$= 7.5\ \Omega$`, why: 'Slightly inductive overall.' }, { do: S`$Z = 35 + j7.5 = 35.79\angle 12.09^\circ\ \Omega$`, why: 'Polar form, for reference.' }] },
        { label: '(e)', prompt: S`Three equal impedances $Z_\Delta = 45 + j30\ \Omega$ form a delta. Real part of each equivalent wye impedance, in Ω.`, kind: 'numeric', answer: '15', tol: 0.01,
          hints: [S`For equal impedances the general formula simplifies.`, S`$Z_Y = Z_\Delta/3$.`],
          walkthrough: [{ do: S`$Z_1 = \dfrac{Z_\Delta Z_\Delta}{3Z_\Delta}$`, why: 'Δ → Y formula with three equal impedances.' }, { do: S`$Z_Y = \dfrac{Z_\Delta}{3} = \dfrac{45 + j30}{3}$`, why: S`Cancel one $Z_\Delta$.` }, { do: S`$Z_Y = 15 + j10\ \Omega$`, why: 'Divide both parts by 3.' }] },
        { label: '(f)', prompt: S`Imaginary part of each wye impedance, in Ω.`, kind: 'numeric', answer: '10', tol: 0.01,
          hints: [S`From (e): $Z_Y = Z_\Delta/3$.`, S`$30/3$.`],
          walkthrough: [{ do: S`$Z_Y = (45 + j30)/3$`, why: 'From (e).' }, { do: S`$\mathrm{Im}\,Z_Y = 30/3$`, why: 'Divide the imaginary part by 3.' }, { do: S`$= 10\ \Omega$`, why: S`$Z_Y = 15 + j10\ \Omega$.` }] },
      ],
    },
    {
      id: 'a2-source-transform',
      title: 'Problem 2 — Source transformations',
      difficulty: 'core',
      examples: ['network-reduction'],
      statement: S`<p>(i) A voltage source $\mathbf V_s = 120\angle 30^\circ$ V is in series with $Z = 4 + j3\ \Omega$. Replace it by a current source in parallel with $Z$. (ii) A current source $\mathbf I_s = 5\angle -90^\circ$ A is in parallel with $Z = 10\angle 30^\circ\ \Omega$. Replace it by a voltage source in series with $Z$.</p>`,
      parts: [
        { label: '(a)', prompt: S`(i) $|\mathbf I_s|$ in A.`, kind: 'numeric', answer: '24', tol: 0.01,
          hints: [S`$\mathbf I_s = \mathbf V_s/Z$.`, S`$|Z| = \sqrt{4^2 + 3^2} = 5\ \Omega$.`, S`$120/5$.`],
          walkthrough: [{ do: S`$\mathbf I_s = \dfrac{\mathbf V_s}{Z} = \dfrac{120\angle 30^\circ}{4 + j3}$`, why: 'Source transformation.' }, { do: S`$4 + j3 = 5\angle 36.87^\circ$`, why: 'Polar form of Z.' }, { do: S`$|\mathbf I_s| = 120/5 = 24$ A`, why: 'Divide the lengths.' }] },
        { label: '(b)', prompt: S`(i) Angle of $\mathbf I_s$ in degrees.`, kind: 'numeric', answer: '30-atan(3/4)*180/pi', tol: 0.01,
          hints: [S`Division subtracts angles.`, S`$30^\circ - 36.87^\circ$.`],
          walkthrough: [{ do: S`$\angle\mathbf I_s = 30^\circ - 36.87^\circ$`, why: 'Subtract the angle of Z.' }, { do: S`$= -6.87^\circ$`, why: 'Arithmetic.' }, { do: S`$\mathbf I_s = 24\angle -6.87^\circ$ A in parallel with $4 + j3\ \Omega$`, why: 'The impedance stays the same.' }] },
        { label: '(c)', prompt: S`(ii) $|\mathbf V_s|$ in V.`, kind: 'numeric', answer: '50', tol: 0.01,
          hints: [S`$\mathbf V_s = \mathbf I_s Z$.`, S`Multiply the lengths: $5\cdot 10$.`],
          walkthrough: [{ do: S`$\mathbf V_s = \mathbf I_s Z = 5\angle -90^\circ\cdot 10\angle 30^\circ$`, why: 'Source transformation back.' }, { do: S`$|\mathbf V_s| = 5\cdot 10$`, why: 'Multiply the lengths.' }, { do: S`$= 50$ V`, why: 'Arithmetic.' }] },
        { label: '(d)', prompt: S`(ii) Angle of $\mathbf V_s$ in degrees.`, kind: 'numeric', answer: '-60', tol: 0.01,
          hints: [S`A product adds angles.`, S`$-90^\circ + 30^\circ$.`],
          walkthrough: [{ do: S`$\angle\mathbf V_s = -90^\circ + 30^\circ$`, why: 'Add the angles.' }, { do: S`$= -60^\circ$`, why: 'Arithmetic.' }, { do: S`$\mathbf V_s = 50\angle -60^\circ$ V in series with $10\angle 30^\circ\ \Omega$`, why: 'The impedance stays the same.' }] },
      ],
    },
    {
      id: 'a3-thevenin',
      title: 'Problem 3 — Thévenin equivalent by source transformations',
      difficulty: 'challenge',
      examples: ['thevenin-ac', 'network-reduction'],
      statement: S`<p>Find the Thévenin equivalent at a–b of the circuit below. The rms voltage of the sinusoidal source is 230 V, frequency 50 Hz, phase angle 0. $R_1 = 20\ \Omega$, $R_2 = 8\ \Omega$, $L_1 = 150$ mH, $L_2 = 40$ mH, $C = 100\ \mu$F. Give angles between $-180^\circ$ and $180^\circ$.</p>`,
      blocks: [{ type: 'figure', svg: ASSIGN_SVG, caption: 'Circuit for Problem 3.' }],
      parts: [
        { label: '(a)', prompt: S`① $|\mathbf I_g| = |\mathbf V_g / Z_1|$, in A.`, kind: 'numeric', answer: '4.4929', tol: 0.01,
          hints: [S`First the reactances: $X_L = 2\pi f L$, $X_C = 1/(2\pi f C)$. Then $Z_1 = R_1 + jX_{L1}$.`, S`$X_{L1} = 47.12\ \Omega$, so $Z_1 = 20 + j47.12 = 51.19\angle 67.0^\circ\ \Omega$.`, S`$|\mathbf I_g| = 230/51.19$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We compute the reactances, then transform the source and $Z_1$ into a current source.</p>` },
            { type: 'derive', colors: THV, steps: [
              { kind: 'calc', label: 'Reactances at 50 Hz', from: S`X_L = 2\pi f L,\qquad X_C = \frac{1}{2\pi f C}`, to: S`X_{L1} = 47.12\ \Omega,\quad X_C = 31.83\ \Omega,\quad X_{L2} = 12.57\ \Omega`, why: S`$314.16\cdot 0.15$, $1/(314.16\cdot 10^{-4})$, $314.16\cdot 0.04$.` },
              { kind: 'sub', label: S`① $\mathbf I_g = \mathbf V_g / Z_1$`, from: S`\mathbf I_g = \frac{\T{Vg-x}{\mathbf V_g}}{\T{Za-x}{Z_1}}\qquad \mathbf V_g = \T{Vg-1}{230\angle 0^\circ},\ Z_1 = \T{Za-1}{20 + j47.12}`, to: S`\mathbf I_g = \frac{\T{Vg-1}{230\angle 0^\circ}}{\T{Za-1}{20 + j47.12}}`, arrows: { 'Vg-1': '', 'Za-1': '' }, why: 'Source transformation.' },
              { kind: 'calc', label: S`$Z_1$ to polar form`, to: S`\mathbf I_g = \frac{230\angle 0^\circ}{\T{Za-1}{51.19\angle 67.00^\circ}}`, why: S`$\sqrt{20^2 + 47.12^2} = 51.19$, $\tan^{-1}(47.12/20) = 67.00^\circ$.` },
              { kind: 'result', label: 'Divide', to: S`\T{Ig-1}{\mathbf I_g} = 4.493\angle -67.00^\circ\text{ A}`, why: S`$230/51.19 = 4.493$.` },
            ] },
          ] },
        { label: '(b)', prompt: S`Angle of $\mathbf I_g$ in degrees.`, kind: 'numeric', answer: '-67.00', tol: 0.01,
          hints: [S`$0^\circ$ minus the angle of $Z_1$.`, S`$\tan^{-1}(47.12/20)$.`],
          walkthrough: [{ do: S`$\angle Z_1 = \tan^{-1}(47.12/20) = 67.00^\circ$`, why: 'Angle of Z₁.' }, { do: S`$\angle\mathbf I_g = 0^\circ - 67.00^\circ$`, why: 'Division subtracts angles.' }, { do: S`$= -67.00^\circ$`, why: S`$\mathbf I_g = 4.493\angle -67.00^\circ$ A.` }] },
        { label: '(c)', prompt: S`$|\mathbf V_{Th}|$ in V.`, kind: 'numeric', answer: '290.79', tol: 0.01,
          hints: [S`② $Z_3 = Z_1 \parallel (-jX_C)$, ③ $\mathbf V_{Th} = \mathbf I_g Z_3$.`, S`$Z_3 = \dfrac{51.19\angle 67.00^\circ\cdot 31.83\angle -90^\circ}{20 + j15.29}$.`, S`$Z_3 = \dfrac{1629.5\angle -23.00^\circ}{25.18\angle 37.40^\circ} = 64.72\angle -60.40^\circ\ \Omega$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We combine $Z_1$ with the capacitor and transform back.</p>` },
            { type: 'derive', colors: THV, steps: [
              { kind: 'sub', label: S`② $Z_3 = Z_1 Z_C / (Z_1 + Z_C)$`, from: S`Z_3 = \frac{\T{Za-x}{Z_1}\,\T{ZC-x}{Z_C}}{Z_1 + Z_C}\qquad Z_1 = \T{Za-1}{51.19\angle 67.00^\circ},\ Z_C = \T{ZC-1}{31.83\angle -90^\circ}`, to: S`Z_3 = \frac{\T{Za-1}{51.19\angle 67.00^\circ}\cdot\T{ZC-1}{31.83\angle -90^\circ}}{(20 + j47.12) + (-j31.83)}`, arrows: { 'Za-1': '', 'ZC-1': '' }, why: 'Polar form on top for multiplying, rectangular below for adding.' },
              { kind: 'calc', label: 'Multiply on top, add below', to: S`Z_3 = \frac{1629.5\angle -23.00^\circ}{20 + j15.29}`, why: S`$51.19\cdot 31.83 = 1629.5$; $67.00 - 90 = -23.00$; $47.12 - 31.83 = 15.29$.` },
              { kind: 'calc', label: 'Bottom to polar, divide', to: S`Z_3 = \frac{1629.5\angle -23.00^\circ}{25.18\angle 37.40^\circ} = 64.72\angle -60.40^\circ\ \Omega`, why: S`$\sqrt{20^2 + 15.29^2} = 25.18$, $\tan^{-1}(15.29/20) = 37.40^\circ$.` },
              { kind: 'sub', label: S`③ $\mathbf V_{Th} = \mathbf I_g Z_3$`, from: S`\mathbf V_{Th} = \T{Ig-x}{\mathbf I_g}\,\T{Zt-x}{Z_3}\qquad \mathbf I_g = \T{Ig-1}{4.493\angle -67.00^\circ},\ Z_3 = \T{Zt-1}{64.72\angle -60.40^\circ}`, to: S`\mathbf V_{Th} = \T{Ig-1}{4.493\angle -67.00^\circ}\cdot\T{Zt-1}{64.72\angle -60.40^\circ}`, arrows: { 'Ig-1': '', 'Zt-1': '' }, why: 'With a–b open, no current in Z₂.' },
              { kind: 'result', label: 'Multiply', to: S`\T{VT-1}{\mathbf V_{Th}} = 290.8\angle -127.40^\circ\text{ V}`, why: S`$4.493\cdot 64.72 = 290.8$; $-67.00 - 60.40 = -127.40$.` },
              { kind: 'check', label: 'Voltage divider', from: S`\mathbf V_{Th} = \frac{\mathbf V_g Z_C}{Z_1 + Z_C}`, to: S`\frac{230\cdot 31.83\angle -90^\circ}{25.18\angle 37.40^\circ} = 290.8\angle -127.40^\circ\text{ V}\ \checkmark`, why: 'The divider gives the same voltage.' },
            ] },
          ] },
        { label: '(d)', prompt: S`Angle of $\mathbf V_{Th}$ in degrees.`, kind: 'numeric', answer: '-127.40', tol: 0.01,
          hints: [S`A product adds angles: $\angle\mathbf I_g + \angle Z_3$.`, S`$-67.00^\circ + (-60.40^\circ)$.`],
          walkthrough: [{ do: S`$\angle Z_3 = -23.00^\circ - 37.40^\circ = -60.40^\circ$`, why: 'From the division in (c).' }, { do: S`$\angle\mathbf V_{Th} = -67.00^\circ + (-60.40^\circ)$`, why: 'Multiplication adds angles.' }, { do: S`$= -127.40^\circ$`, why: 'Already between −180° and 180°.' }] },
        { label: '(e)', prompt: S`Real part of $Z_{Th}$ in Ω.`, kind: 'numeric', answer: '39.97', tol: 0.01,
          hints: [S`④ $Z_{Th} = Z_3 + Z_2$, with $Z_2 = R_2 + jX_{L2}$.`, S`$Z_3 = 64.72\angle -60.40^\circ = 31.97 - j56.28\ \Omega$.`, S`$31.97 + 8$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We put $Z_3$ in rectangular form and add $Z_2$.</p>` },
            { type: 'derive', colors: THV, steps: [
              { kind: 'calc', label: S`$Z_3$ to rectangular form`, from: S`Z_3 = 64.72\angle -60.40^\circ`, to: S`\T{Zt-1}{Z_3} = 64.72\cos(-60.40^\circ) + j\,64.72\sin(-60.40^\circ) = 31.97 - j56.28\ \Omega`, why: 'Adding is done in rectangular form.' },
              { kind: 'sub', label: S`④ $Z_{Th} = Z_3 + Z_2$`, from: S`Z_{Th} = \T{Zt-x}{Z_3} + \T{Zb-x}{Z_2}\qquad Z_3 = \T{Zt-1}{(31.97 - j56.28)},\ Z_2 = \T{Zb-1}{(8 + j12.57)}`, to: S`Z_{Th} = \T{Zt-1}{(31.97 - j56.28)} + \T{Zb-1}{(8 + j12.57)}`, arrows: { 'Zt-1': '', 'Zb-1': '' }, why: 'Series.' },
              { kind: 'result', label: 'Add the parts', to: S`\T{ZT-1}{Z_{Th}} = 39.97 - j43.71\ \Omega`, why: S`$31.97 + 8 = 39.97$; $-56.28 + 12.57 = -43.71$.` },
            ] },
          ] },
        { label: '(f)', prompt: S`Imaginary part of $Z_{Th}$ in Ω.`, kind: 'numeric', answer: '-43.71', tol: 0.01,
          hints: [S`Add the imaginary parts of $Z_3$ and $Z_2$.`, S`$-56.28 + 12.57$.`],
          walkthrough: [{ do: S`$\mathrm{Im}\,Z_3 = 64.72\sin(-60.40^\circ) = -56.28\ \Omega$`, why: 'From (e).' }, { do: S`$\mathrm{Im}\,Z_{Th} = -56.28 + 12.57$`, why: S`$X_{L2} = 12.57\ \Omega$.` }, { do: S`$= -43.71\ \Omega$`, why: S`$Z_{Th} = 39.97 - j43.71 = 59.23\angle -47.56^\circ\ \Omega$: capacitive.` }] },
        { label: '(g)', kind: 'writeup', prompt: S`Write the solution as a Live Script: the frequency-domain circuit values, each source transformation in a sentence plus the mathematics, and a MATLAB check with complex numbers.` },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 3: Thévenin equivalent' },
        { type: 'text', content: 'First we convert the circuit to the frequency domain at $\\omega = 2\\pi\\cdot 50 = 314.16$ rad/s.' },
        { type: 'equation', content: S`X_{L1} = \omega L_1 = 47.12\ \Omega,\quad X_C = \frac{1}{\omega C} = 31.83\ \Omega,\quad X_{L2} = \omega L_2 = 12.57\ \Omega,\quad \mathbf V_g = 230\angle 0^\circ\text{ V}` },
        { type: 'text', content: 'Then we transform the source and $Z_1 = 20 + j47.12\\ \\Omega$ into a current source in parallel with $Z_1$.' },
        { type: 'equation', content: S`\mathbf I_g = \frac{230\angle 0^\circ}{51.19\angle 67.00^\circ} = 4.493\angle -67.00^\circ\text{ A}` },
        { type: 'text', content: 'Now $Z_1$ is in parallel with the capacitor, so we combine them with product over sum.' },
        { type: 'equation', content: S`Z_3 = \frac{Z_1(-jX_C)}{Z_1 - jX_C} = \frac{1629.5\angle -23.00^\circ}{25.18\angle 37.40^\circ} = 64.72\angle -60.40^\circ = 31.97 - j56.28\ \Omega` },
        { type: 'text', content: 'Transforming back gives a voltage source behind $Z_3$. With a–b open, no current flows in $Z_2$, so this source voltage is the Thévenin voltage, and $Z_2$ adds in series.' },
        { type: 'equation', content: S`\mathbf V_{Th} = \mathbf I_g Z_3 = 290.8\angle -127.40^\circ\text{ V},\qquad Z_{Th} = Z_3 + Z_2 = 39.97 - j43.71\ \Omega` },
        { type: 'code', content: "w = 2*pi*50;\nZ1 = 20 + 1j*w*0.150;  ZC = -1j/(w*100e-6);  Z2 = 8 + 1j*w*0.040;\nVg = 230;\nIg = Vg/Z1;\nZ3 = Z1*ZC/(Z1 + ZC);\nVth = Ig*Z3;\nZth = Z3 + Z2;\nVth_mag = abs(Vth)\nVth_deg = angle(Vth)*180/pi\nZth" },
      ],
    },
    {
      id: 'a4-norton-load',
      title: 'Problem 4 — Norton equivalent and load current',
      difficulty: 'core',
      examples: ['norton-load'],
      statement: S`<p>A network has the Thévenin equivalent $\mathbf V_{Th} = 200\angle -20^\circ$ V, $Z_{Th} = 30 + j40\ \Omega$ at terminals a–b. A load $Z_L = 50 - j100\ \Omega$ is connected to a–b.</p>`,
      parts: [
        { label: '(a)', prompt: S`Norton current $|\mathbf I_N|$ in A.`, kind: 'numeric', answer: '4', tol: 0.01,
          hints: [S`$\mathbf I_N = \mathbf V_{Th}/Z_{Th}$.`, S`$|Z_{Th}| = \sqrt{30^2 + 40^2} = 50\ \Omega$.`, S`$200/50$.`],
          walkthrough: [{ do: S`$\mathbf I_N = \dfrac{\mathbf V_{Th}}{Z_{Th}} = \dfrac{200\angle -20^\circ}{30 + j40}$`, why: 'Norton current = short-circuit current.' }, { do: S`$30 + j40 = 50\angle 53.13^\circ$`, why: 'Polar form.' }, { do: S`$|\mathbf I_N| = 200/50 = 4$ A`, why: 'Divide the lengths.' }] },
        { label: '(b)', prompt: S`Angle of $\mathbf I_N$ in degrees.`, kind: 'numeric', answer: '-20-atan(4/3)*180/pi', tol: 0.01,
          hints: [S`Division subtracts angles.`, S`$-20^\circ - 53.13^\circ$.`],
          walkthrough: [{ do: S`$\angle\mathbf I_N = -20^\circ - 53.13^\circ$`, why: 'Subtract the angle of Z_Th.' }, { do: S`$= -73.13^\circ$`, why: 'Arithmetic.' }, { do: S`$\mathbf I_N = 4\angle -73.13^\circ$ A, $Z_N = 30 + j40\ \Omega$`, why: S`$Z_N = Z_{Th}$.` }] },
        { label: '(c)', prompt: S`Load current $|\mathbf I_L|$ in A.`, kind: 'numeric', answer: '2', tol: 0.01,
          hints: [S`$\mathbf I_L = \mathbf V_{Th}/(Z_{Th} + Z_L)$.`, S`$Z_{Th} + Z_L = 80 - j60 = 100\angle -36.87^\circ\ \Omega$.`, S`$200/100$.`],
          walkthrough: [
            { type: 'text', html: S`<p>We add the impedances of the loop and divide.</p>` },
            { type: 'derive', colors: NOR, steps: [
              { kind: 'sub', label: 'Load-current formula', from: S`\mathbf I_L = \frac{\T{VT-x}{\mathbf V_{Th}}}{\T{ZT-x}{Z_{Th}} + \T{ZL-x}{Z_L}}\qquad \mathbf V_{Th} = \T{VT-1}{200\angle -20^\circ},\ Z_{Th} = \T{ZT-1}{(30 + j40)},\ Z_L = \T{ZL-1}{(50 - j100)}`, to: S`\mathbf I_L = \frac{\T{VT-1}{200\angle -20^\circ}}{\T{ZT-1}{(30 + j40)} + \T{ZL-1}{(50 - j100)}}`, arrows: { 'VT-1': '', 'ZT-1': '', 'ZL-1': '' }, why: 'KVL in the Thévenin circuit.' },
              { kind: 'calc', label: 'Add the bottom, to polar form', to: S`\mathbf I_L = \frac{200\angle -20^\circ}{80 - j60} = \frac{200\angle -20^\circ}{100\angle -36.87^\circ}`, why: S`$\sqrt{80^2 + 60^2} = 100$, $\tan^{-1}(-60/80) = -36.87^\circ$.` },
              { kind: 'result', label: 'Divide', to: S`\mathbf I_L = 2\angle 16.87^\circ\text{ A}`, why: S`$200/100 = 2$; $-20^\circ + 36.87^\circ = 16.87^\circ$.` },
            ] },
          ] },
        { label: '(d)', prompt: S`Angle of $\mathbf I_L$ in degrees.`, kind: 'numeric', answer: '-20+atan(3/4)*180/pi', tol: 0.01,
          hints: [S`$\angle\mathbf V_{Th} - \angle(Z_{Th} + Z_L)$.`, S`$-20^\circ - (-36.87^\circ)$.`],
          walkthrough: [{ do: S`$\angle(Z_{Th} + Z_L) = \tan^{-1}(-60/80) = -36.87^\circ$`, why: 'From (c).' }, { do: S`$\angle\mathbf I_L = -20^\circ - (-36.87^\circ)$`, why: 'Division subtracts angles.' }, { do: S`$= 16.87^\circ$`, why: 'The loop is capacitive, so the current leads V_Th.' }] },
        { label: '(e)', prompt: S`Load voltage $|\mathbf V_L|$ in V.`, kind: 'numeric', answer: '2*sqrt(50^2+100^2)', tol: 0.01,
          hints: [S`$\mathbf V_L = \mathbf I_L Z_L$.`, S`$|Z_L| = \sqrt{50^2 + 100^2} = 111.8\ \Omega$.`, S`$2\cdot 111.8$.`],
          walkthrough: [{ do: S`$\mathbf V_L = \mathbf I_L Z_L$`, why: 'Ohm for the load.' }, { do: S`$|Z_L| = \sqrt{50^2 + 100^2} = 111.8\ \Omega$, $\angle Z_L = -63.43^\circ$`, why: 'Polar form of Z_L.' }, { do: S`$\mathbf V_L = 2\cdot 111.8\angle(16.87^\circ - 63.43^\circ) = 223.6\angle -46.57^\circ$ V`, why: 'Multiply lengths, add angles. The load voltage exceeds |V_Th|: the capacitive load partly cancels the inductive Z_Th.' }] },
      ],
    },
  ],
};
