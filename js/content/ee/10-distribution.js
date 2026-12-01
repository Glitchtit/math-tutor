// Electrical engineering course (EE.EES.300), Lecture 5 and Exercise 5: distribution networks.
// Every number below was computed with scratchpad script ee-distribution/calc.mjs (checked against the official 5.1–5.4 solutions).

const FIG_FEEDER = String.raw`<svg viewBox="0 0 460 262" role="img" aria-label="Top: single-line diagram of a feeder. Sending bus U1, series resistance R and reactance jX, receiving bus U2 with a load P plus jQ; the current I flows towards the load. Bottom: phasor diagram. U2 lies along the real axis, the in-phase part (RP+XQ)/U2 extends it, the perpendicular part (XP−RQ)/U2 points up, and U1 closes the triangle.">
  <path class="sch" style="stroke-width:5" d="M40 22 V78 M360 22 V78"/>
  <path class="sch" d="M40 50 H100 M160 50 H190 M254 50 H360 M360 50 H400 V80"/>
  <rect class="sch" x="100" y="41" width="60" height="18"/>
  <path class="sch" d="M190 50 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0"/>
  <polygon class="fa" points="394,80 406,80 400,92"/>
  <text class="sch-t" x="30" y="16">U₁</text><text class="sch-t" x="352" y="16">U₂</text>
  <text class="sch-t" x="124" y="35">R</text><text class="sch-t" x="212" y="35">jX</text>
  <text class="sch-t" x="372" y="110">P + jQ</text>
  <path class="sa" style="stroke-width:2.2;fill:none" d="M280 64 H318"/><polygon class="fa" points="318,59 328,64 318,69"/><text class="ca" x="296" y="82" style="font-size:14px">I</text>
  <path class="ax" d="M30 236 H440"/>
  <path class="sch" d="M30 236 H244"/><polygon class="fa" style="fill:var(--ink)" points="242,231 252,236 242,241"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M252 236 H322"/><polygon class="fb" points="322,231 332,236 322,241"/>
  <path class="sc" style="stroke-width:2.5;fill:none" d="M332 236 V180"/><polygon class="fc" points="327,180 332,170 337,180"/>
  <path class="sg" style="stroke-width:2.5;fill:none" d="M30 236 L321 172"/><polygon class="fg" points="320,177 330,170 318,167"/>
  <text class="sch-t" x="120" y="254">U₂</text>
  <text class="cb" x="232" y="254" style="font-size:12px">(RP+XQ)/U₂</text>
  <text class="cc" x="340" y="208" style="font-size:12px">(XP−RQ)/U₂</text>
  <text class="cg" x="150" y="190" style="font-size:14px">U₁</text>
</svg>`;

const FIG_TXLINE = String.raw`<svg viewBox="0 0 460 170" role="img" aria-label="Point A on the 20 kV side, a transformer with rating S_N, z_k, r_k and ratio U_N1 over U_N2, then a line of length l with r and x per km, then bus B with voltage U_B and a load P at power factor cos phi.">
  <circle class="dot" cx="30" cy="60" r="4"/>
  <path class="sch" d="M30 60 H90 M141 60 H190 M240 60 H255 M319 60 H390 M390 60 H425 V92"/>
  <circle class="sch" cx="105" cy="60" r="16"/><circle class="sch" cx="126" cy="60" r="16"/>
  <rect class="sch" x="190" y="51" width="50" height="18"/>
  <path class="sch" d="M255 60 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0"/>
  <path class="sch" style="stroke-width:5" d="M390 36 V84"/>
  <polygon class="fa" points="419,92 431,92 425,104"/>
  <text class="sch-t" x="24" y="46">A</text><text class="sch-t" x="384" y="28">B</text>
  <text class="sch-m" x="6" y="88">20 kV side</text>
  <text class="sch-m" x="70" y="96">S_N, z_k, r_k</text><text class="sch-m" x="76" y="112">U_N1 / U_N2</text>
  <text class="sch-m" x="205" y="40">line: l, r, x per km</text>
  <text class="sch-m" x="330" y="122">U_B ∠ 0°</text>
  <text class="sch-m" x="330" y="140">load: P, cos φ</text>
</svg>`;

const FIG_SWEEP = String.raw`<svg viewBox="0 0 460 222" role="img" aria-label="Radial feeder. A 110/20 kV transformer feeds substation bus 1. Line 1–2 runs up to bus 2 with a lagging load; line 1–3 runs down to bus 3 with a leading load.">
  <circle class="sch" cx="38" cy="110" r="14"/><circle class="sch" cx="56" cy="110" r="14"/>
  <path class="sch" d="M70 110 H100"/>
  <path class="sch" style="stroke-width:5" d="M100 80 V140 M360 20 V62 M360 158 V200"/>
  <path class="sch" d="M100 95 H130 L330 41 H360 M100 125 H130 L330 179 H360"/>
  <path class="sch" d="M360 41 H400 V70 M360 179 H400 V196"/>
  <polygon class="fa" points="394,70 406,70 400,82"/><polygon class="fa" points="394,196 406,196 400,208"/>
  <text class="sch-t" x="94" y="72">1</text><text class="sch-t" x="356" y="14">2</text><text class="sch-t" x="356" y="152">3</text>
  <text class="sch-m" x="20" y="150">110/20 kV</text><text class="sch-m" x="76" y="160">V₁ known</text>
  <text class="sch-m" x="150" y="54">line 1–2: R₁₂ + jX₁₂</text>
  <text class="sch-m" x="150" y="182">line 1–3: R₁₃ + jX₁₃</text>
  <text class="ca" x="250" y="100" style="font-size:12px">load 2: P₂, cos φ₂ lag</text>
  <text class="cb" x="250" y="138" style="font-size:12px">load 3: P₃, cos φ₃ lead</text>
</svg>`;

const FIG_FAULT = String.raw`<svg viewBox="0 0 460 150" role="img" aria-label="Three-phase fault calculation. 110 kV source with impedance R_s plus jX_s, a 110/20 kV transformer with reactance x_pu, substation bus 1, then a line to the fault point l km out.">
  <circle class="sch" cx="28" cy="60" r="16"/><text class="sch-t" x="21" y="65">~</text>
  <path class="sch" d="M44 60 H70 M122 60 H150 M201 60 H232 M232 60 H430"/>
  <rect class="sch" x="70" y="51" width="52" height="18"/>
  <circle class="sch" cx="166" cy="60" r="15"/><circle class="sch" cx="185" cy="60" r="15"/>
  <path class="sch" style="stroke-width:5" d="M232 36 V84"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M360 60 l-7 13 l13 6 l-7 15"/>
  <path class="sch" d="M349 98 H371 M353 103 H367 M357 108 H363"/>
  <path class="ax" d="M232 128 H360 M232 122 V134 M360 122 V134"/>
  <text class="sch-m" x="60" y="40">R_s + jX_s (110 kV)</text>
  <text class="sch-m" x="140" y="100">110/20 kV</text><text class="sch-m" x="140" y="116">S_N, x_pu</text>
  <text class="sch-t" x="228" y="28">1</text>
  <text class="sch-m" x="250" y="50">line: r + jx per km</text>
  <text class="cb" x="374" y="92" style="font-size:12px">fault</text>
  <text class="svgtxt" x="282" y="146">l km</text>
</svg>`;

const FIG_PARALLEL = String.raw`<svg viewBox="0 0 460 232" role="img" aria-label="Two substations on one 110 kV bus with short-circuit current I_k. Transformer 1 feeds bus A, transformer 2 feeds a second 20 kV bus. Line 1 runs from bus A to bus B. Line 2 runs from the second bus to bus B through disconnector B, drawn open. Fault points at A and at B.">
  <path class="sch" style="stroke-width:5" d="M40 24 V206 M160 40 V80 M160 150 V190 M395 92 V146"/>
  <path class="sch" d="M40 60 H70 M120 60 H160 M40 170 H70 M120 170 H160"/>
  <circle class="sch" cx="86" cy="60" r="15"/><circle class="sch" cx="104" cy="60" r="15"/>
  <circle class="sch" cx="86" cy="170" r="15"/><circle class="sch" cx="104" cy="170" r="15"/>
  <path class="sch" d="M160 60 H190 L370 104 H395"/>
  <path class="sch" d="M160 170 H190 L350 138 H362 M362 138 L384 124 M388 136 H395"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M170 38 l8 -9 l-2 9 l8 -9"/>
  <path class="sb" style="stroke-width:2.5;fill:none" d="M405 92 l8 -9 l-2 9 l8 -9"/>
  <text class="sch-t" x="150" y="30">A</text><text class="sch-t" x="404" y="122">B</text>
  <text class="sch-m" x="6" y="18">110 kV, I_k</text>
  <text class="sch-m" x="72" y="36">T1</text><text class="sch-m" x="72" y="146">T2</text>
  <text class="sch-m" x="44" y="226">110/20 kV, S_N, z_k (R ≈ 0)</text>
  <text class="sch-m" x="230" y="72">line 1: l (r + jx)</text>
  <text class="sch-m" x="210" y="176">line 2: l (r + jx)</text>
  <text class="sch-m" x="300" y="196">disconnector B</text>
</svg>`;

export default {
  id: 'ee-distribution',
  number: 10,
  part: 'ee-faults',
  title: 'Distribution networks: voltage drop, load flow and faults',
  summary: 'Radial distribution feeders (Lecture 5, Exercise 5): exact phasor and quick (RP + XQ)/U voltage drop including capacitive loads and transformers, maximum transferable power and losses, backward/forward sweep load flow, voltage limits and the Ferranti effect, and three-phase fault currents by Thévenin with referred impedances, busbar voltage during the fault, parallel feeding, line–line and earth faults.',
  intro: String.raw`<p>Distribution networks are operated <b>radially</b>: every customer is fed from one substation along one path. That makes the calculations a walk along the feeder. This module follows Lecture 5 and Exercise 5:</p><ul><li>the voltage drop of a feeder, exactly with phasors and with the quick formula $\Delta U \approx (RP + XQ)/U$, also through a transformer and for capacitive loads (Exercise 5.1);</li><li>the backward/forward sweep load flow for constant-power loads (Exercise 5.2);</li><li>three-phase fault currents by Thévenin, the busbar voltage during the fault and the effect of parallel feeding (Exercises 5.3 and 5.4).</li></ul><p>It ends with an exam-style problem that combines all three.</p>`,
  lessons: [
    // ------------------------------------------------------------------ 1
    {
      id: 'voltage-drop',
      title: 'Voltage drop: exact phasors and the quick formula',
      blocks: [
        { type: 'text', html: String.raw`<p>A feeder carries power from the substation to the loads, and the voltage changes along the way. The standards limit that change (a few per cent), so the planner must calculate it. Two tools: the <b>exact</b> phasor equation, and a <b>quick</b> formula that is accurate enough for almost all distribution work.</p>` },
        { type: 'figure', svg: FIG_FEEDER, caption: String.raw`Top: one phase of a three-phase feeder (single-line equivalent). Bottom: $U_1$ is $U_2$ plus an in-phase part (pink) and a perpendicular part (amber). The quick formula keeps only the in-phase part.` },
        { type: 'widget', name: 'plot', config: {
          title: 'Voltage drop on a 20 kV Raven feeder against the load',
          functions: [
            { expr: 'sqrt((20+(0.54*L*x+0.38*L*x.*tan(phi*pi/180))/20).^2+((0.38*L*x-0.54*L*x.*tan(phi*pi/180))/20).^2)-20', label: 'exact $|U_1| - U_2$' },
            { expr: '(0.54*L*x+0.38*L*x.*tan(phi*pi/180))/20', label: String.raw`quick $(RP + XQ)/U_2$`, dash: true },
          ],
          params: {
            L: { min: 5, max: 30, value: 20, step: 1, label: 'line length $l$ (km)' },
            phi: { min: -40, max: 40, value: 25.8, step: 0.2, label: String.raw`load angle $\varphi$ (°): + inductive, − capacitive` },
          },
          xlim: [0, 5], ylim: [-1.5, 4], hlines: [0.8],
          xlabel: 'P (MW)', ylabel: 'ΔU (kV)',
          readout: 'cos φ = {{cos(phi*pi/180)}}, R = {{0.54*L}} Ω, X = {{0.38*L}} Ω. At P = 3 MW: quick {{3*(0.54*L+0.38*L*tan(phi*pi/180))/20}} kV. Dashed line: 4 % of 20 kV.',
          caption: String.raw`Receiving end held at $U_2 = 20$ kV, Raven $r = 0.54$, $x = 0.38\ \Omega$/km, $Q = P\tan\varphi$.`,
        } },
        { type: 'callout', kind: 'def', title: 'Voltage drop of a feeder', html: String.raw`<p><b>Exact</b> (phasors, per phase): $\dfrac{U_1}{\sqrt3} = \dfrac{U_2}{\sqrt3} + Z\,I$ with $I = \dfrac{S^*}{\sqrt3\,U_2^*}$. With $U_2\angle 0^\circ$ as reference, in line-to-line voltages:</p>$$U_1 = U_2 + \frac{RP + XQ}{U_2} + j\,\frac{XP - RQ}{U_2}$$<p><b>Quick</b> (the angle between $U_1$ and $U_2$ is small):</p>$$\Delta U = |U_1| - U_2 \approx \frac{RP + XQ}{U} = \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$$<p><b>Series losses</b> of the three phases: $P_l = 3RI^2$, $Q_l = 3XI^2$.</p>` },
        { type: 'callout', kind: 'key', title: 'Why R matters in distribution', html: String.raw`<p>Transmission lines have $X \approx 10R$, so $\Delta U \approx XQ/U$: reactive power controls the voltage. A 20 kV Raven line has $r = 0.54$ and $x = 0.38\ \Omega$/km: $R > X$, so <b>active power moves the voltage as much as reactive power</b>.</p><p>Distribution networks are built partly meshed but <b>operated radially</b> (one feeding point per customer): cheaper, smaller fault currents, simple protection. That is why the voltage simply falls (or rises) node by node along a feeder.</p>` },
        { type: 'refresher', title: 'Complex numbers: products, conjugates, polar form', html: String.raw`<p>$j^2 = -1$. Multiply out like ordinary brackets: $(a + jb)(c + jd) = ac + jad + jbc + j^2bd = (ac - bd) + j(ad + bc)$.</p><p>Conjugate: $(a + jb)^* = a - jb$. Complex power $S = \sqrt3\,U I^* = P + jQ$, so $I = \dfrac{S^*}{\sqrt3\,U^*}$.</p><p>Polar form: $a + jb = r\angle\theta$ with $r = \sqrt{a^2 + b^2}$ and $\theta = \arctan(b/a)$ (add $180^\circ$ if $a < 0$); back: $a = r\cos\theta$, $b = r\sin\theta$. To multiply, multiply the lengths and add the angles; to divide, divide the lengths and subtract the angles.</p>` },
        { type: 'derive', symbolic: true, title: 'From the phasor equation to the quick formula', colors: { Ua: 1, Ub: 2, Z: 3, R: 3, X: 4, P: 5, a: 5, Q: 6, b: 6, I: 7, k: 7, s: 8, j: 8 }, steps: [
          { kind: 'both', label: String.raw`Both sides $\times\sqrt3$`,
            from: String.raw`\frac{\T{Ua-1}{U_1}}{\sqrt3} = \frac{\T{Ub-1}{U_2}}{\sqrt3} + \T{Z-1}{Z}\,\T{I-1}{I}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \T{s-1}{\sqrt3}\,\T{Z-1}{Z}\,\T{I-1}{I}`,
            why: String.raw`KVL for one phase: sending phase voltage = receiving phase voltage + the drop $ZI$ on the line. Multiplying every term by $\sqrt3$ turns phase voltages into line-to-line voltages ($\frac{U}{\sqrt3}\cdot\sqrt3 = U$); the last term keeps the factor $\sqrt3$.` },
          { kind: 'sub', label: String.raw`Current from the load: $I = \frac{P - jQ}{\sqrt3\,U_2}$`,
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \T{s-1}{\sqrt3}\,\T{Z-1}{Z}\,\T{I-1}{I}\qquad I = \T{I-2}{\frac{P - jQ}{\sqrt3\,U_2}}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \T{s-1}{\sqrt3}\,\T{Z-1}{Z}\,\T{I-2}{\frac{P - jQ}{\sqrt3\,U_2}}`,
            arrows: { 'I-2': 'insert I' },
            why: String.raw`From $S = \sqrt3\,U_2 I^*$: $I^* = \frac{S}{\sqrt3\,U_2}$, so $I = \frac{S^*}{\sqrt3\,U_2^*}$. $U_2$ is the reference ($U_2\angle 0^\circ$, so $U_2^* = U_2$) and $S^* = P - jQ$.` },
          { kind: 'cancel', label: String.raw`$\frac{\sqrt3}{\sqrt3} = 1$`,
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \T{s-1}{\sqrt3}\,\T{Z-1}{Z}\,\frac{P - jQ}{\T{s-2}{\sqrt3}\,\T{Ub-2}{U_2}}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{Z-1}{Z}\,(P - jQ)}{\T{Ub-2}{U_2}}`,
            why: String.raw`The $\sqrt3$ in front and the $\sqrt3$ in the denominator cancel; $Z$ joins the numerator.` },
          { kind: 'sub', label: String.raw`Write $Z = R + jX$`,
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{Z-1}{Z}\,(P - jQ)}{\T{Ub-2}{U_2}}\qquad Z = \T{Z-2}{(R + jX)}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{Z-2}{(R + jX)}\,(P - jQ)}{\T{Ub-2}{U_2}}`,
            arrows: { 'Z-2': 'Z = R + jX' },
            why: String.raw`The series impedance of one phase of the line: resistance plus reactance.` },
          { kind: 'expand', label: 'Multiply out the brackets',
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{(\T{R-1}{R} + j\T{X-1}{X})(\T{P-1}{P} - j\T{Q-1}{Q})}{U_2}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{R-1}{R}\T{P-1}{P} - j\T{R-2}{R}\T{Q-1}{Q} + j\T{X-1}{X}\T{P-2}{P} - j^2\T{X-2}{X}\T{Q-2}{Q}}{U_2}`,
            map: { 'R-1': ['R-1', 'R-2'], 'X-1': ['X-1', 'X-2'], 'P-1': ['P-1', 'P-2'], 'Q-1': ['Q-1', 'Q-2'] },
            arrows: { 'R-1': '× P and × (−jQ)', 'X-1': '× P and × (−jQ)' },
            why: String.raw`Every term of the first bracket multiplies every term of the second: $R\cdot P$, $R\cdot(-jQ)$, $jX\cdot P$ and $jX\cdot(-jQ) = -j^2XQ$.` },
          { kind: 'calc', label: String.raw`$j^2 = -1$`,
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{R-1}{R}\T{P-1}{P} - j\T{R-2}{R}\T{Q-1}{Q} + j\T{X-1}{X}\T{P-2}{P} \T{j-1}{- j^2}\T{X-2}{X}\T{Q-2}{Q}}{U_2}`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{R-1}{R}\T{P-1}{P} - j\T{R-2}{R}\T{Q-1}{Q} + j\T{X-1}{X}\T{P-2}{P} \T{j-1}{+}\T{X-2}{X}\T{Q-2}{Q}}{U_2}`,
            why: String.raw`$j^2 = -1$, so $-j^2XQ = -(-1)XQ = +XQ$.` },
          { kind: 'factor', label: String.raw`Real terms together, $j$-terms together`,
            to: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \frac{\T{R-1}{R}\T{P-1}{P} \T{j-1}{+} \T{X-2}{X}\T{Q-2}{Q}}{U_2} + j\,\frac{\T{X-1}{X}\T{P-2}{P} - \T{R-2}{R}\T{Q-1}{Q}}{U_2}`,
            arrows: { 'X-2': 'joins the real part' },
            why: String.raw`Terms without $j$ form the real part; from the two terms with $j$ we take $j$ out. Both share the denominator $U_2$. This is the exact result.` },
          { kind: 'result', label: String.raw`Length of $U_1$: the $j$-part hardly counts`,
            from: String.raw`\T{Ua-1}{U_1} = \T{Ub-1}{U_2} + \T{a-1}{\frac{RP + XQ}{U_2}} + j\,\T{b-1}{\frac{XP - RQ}{U_2}}`,
            to: String.raw`|\T{Ua-1}{U_1}| \approx \T{Ub-1}{U_2} + \T{a-1}{\frac{RP + XQ}{U_2}}`,
            why: String.raw`The $j$-part is perpendicular to $U_2$ (amber in the phasor diagram). It tilts $U_1$ by a few degrees but hardly changes its length: $\sqrt{(U_2 + a)^2 + b^2} \approx U_2 + a$ when $b \ll U_2$. This is the one approximation.` },
          { kind: 'both', label: String.raw`Both sides $-U_2$`,
            to: String.raw`\Delta U = |\T{Ua-1}{U_1}| - \T{Ub-1}{U_2} \approx \T{a-1}{\frac{RP + XQ}{U_2}}`,
            arrows: { 'Ub-1': '− U₂ on both sides' },
            why: String.raw`The voltage drop is the difference of the two lengths. Subtracting $U_2$ on both sides cancels it on the right and puts $-U_2$ on the left.` },
          { kind: 'sub', label: String.raw`$P = \sqrt3\,U_2I\cos\varphi$, $Q = \sqrt3\,U_2I\sin\varphi$`,
            from: String.raw`\Delta U \approx \frac{R\,\T{P-1}{P} + X\,\T{Q-1}{Q}}{U_2}\qquad P = \T{P-2}{\sqrt3\,U_2 I\cos\varphi},\ Q = \T{Q-2}{\sqrt3\,U_2 I\sin\varphi}`,
            to: String.raw`\Delta U \approx \frac{R\,\T{P-2}{\sqrt3\,U_2 I\cos\varphi} + X\,\T{Q-2}{\sqrt3\,U_2 I\sin\varphi}}{U_2}`,
            arrows: { 'P-2': 'P', 'Q-2': 'Q' },
            why: String.raw`Three-phase power written with the current. The exercises often give the current form.` },
          { kind: 'factor', label: String.raw`Take out the common factor $\sqrt3\,U_2I$`,
            from: String.raw`\Delta U \approx \frac{R\,\T{k-1}{\sqrt3\,U_2 I}\cos\varphi + X\,\T{k-2}{\sqrt3\,U_2 I}\sin\varphi}{U_2}`,
            to: String.raw`\Delta U \approx \frac{\T{k-1}{\sqrt3\,U_2 I}\,(R\cos\varphi + X\sin\varphi)}{U_2}`,
            map: { 'k-2': 'k-1' }, arrows: { 'k-2': 'common factor' },
            why: String.raw`Both terms contain $\sqrt3\,U_2I$ (distributive law backwards).` },
          { kind: 'cancel', label: String.raw`$\frac{U_2}{U_2} = 1$`,
            from: String.raw`\Delta U \approx \frac{\sqrt3\,\T{Ub-1}{U_2}\,I\,(R\cos\varphi + X\sin\varphi)}{\T{Ub-2}{U_2}}`,
            to: String.raw`\Delta U \approx \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)`,
            why: String.raw`$U_2$ on top and below cancel. This is the form in Exercise 5.1 b) and in the sweep.` },
        ] },
        { type: 'derive', title: String.raw`With numbers: $U_2 = 20$ kV, $R = 5.4\ \Omega$, $X = 3.8\ \Omega$, $P = 3$ MW, $Q = 1$ MVAr`,
          given: String.raw`\T{Ub-0}{U_2} = 20\text{ kV},\ \T{R-0}{R} = 5.4\ \Omega,\ \T{X-0}{X} = 3.8\ \Omega,\ \T{P-0}{P} = 3\text{ MW},\ \T{Q-0}{Q} = 1\text{ MVAr}`,
          colors: { Ub: 2, R: 3, X: 4, P: 5, Q: 6 }, steps: [
          { kind: 'sub', label: 'Values into the in-phase part',
            from: String.raw`a = \frac{\T{R-x}{R}\,\T{P-x}{P} + \T{X-x}{X}\,\T{Q-x}{Q}}{\T{Ub-x}{U_2}}\qquad \T{R-1}{5.4},\ \T{P-1}{3},\ \T{X-1}{3.8},\ \T{Q-1}{1},\ \T{Ub-1}{20}`,
            to: String.raw`a = \frac{\T{R-1}{5.4}\cdot\T{P-1}{3} + \T{X-1}{3.8}\cdot\T{Q-1}{1}}{\T{Ub-1}{20}}`,
            arrows: { 'R-1': 'R', 'P-1': 'P', 'X-1': 'X', 'Q-1': 'Q', 'Ub-1': 'U₂' },
            why: String.raw`Each number keeps the colour of its symbol. With $\Omega$, MW and kV the result is in kV: $\frac{\Omega\cdot\text{MW}}{\text{kV}} = \text{kV}$.` },
          { kind: 'calc', label: String.raw`$16.2 + 3.8 = 20$`, to: String.raw`a = \frac{16.2 + 3.8}{20} = 1.0\text{ kV}`, why: String.raw`$5.4\cdot 3 = 16.2$ and $3.8\cdot 1 = 3.8$.` },
          { kind: 'sub', label: 'Values into the perpendicular part', from: String.raw`b = \frac{XP - RQ}{U_2}`, to: String.raw`b = \frac{3.8\cdot 3 - 5.4\cdot 1}{20}`, why: 'Same values, the other combination.' },
          { kind: 'calc', label: String.raw`$11.4 - 5.4 = 6$`, to: String.raw`b = \frac{11.4 - 5.4}{20} = 0.3\text{ kV}`, why: String.raw`$6 \div 20 = 0.3$.` },
          { kind: 'calc', label: String.raw`Exact: $U_1 = U_2 + a + jb$`, from: String.raw`U_1 = U_2 + a + jb`, to: String.raw`U_1 = 20 + 1.0 + j\,0.3 = 21.0 + j\,0.3\text{ kV}`, why: 'The exact sending-end phasor (line-to-line).' },
          { kind: 'calc', label: 'Its length', to: String.raw`|U_1| = \sqrt{21.0^2 + 0.3^2} = 21.002\text{ kV}`, why: 'Pythagoras on the real and imaginary parts.' },
          { kind: 'result', label: 'Exact against quick', from: String.raw`\Delta U = |U_1| - U_2`, to: String.raw`\Delta U = 21.002 - 20 = 1.002\text{ kV}\quad\text{vs}\quad \Delta U \approx a = 1.000\text{ kV}`,
            why: String.raw`The quick formula is 2 V off (0.2 %). The 0.3 kV perpendicular part only tilts $U_1$ by $0.8^\circ$.` },
          { kind: 'check', label: String.raw`Same drop from $\sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$`,
            from: String.raw`I = \frac{\sqrt{3^2 + 1^2}}{\sqrt3\cdot 20}\text{ kA} = 91.3\text{ A},\quad \cos\varphi = \frac{3}{3.162} = 0.949,\quad \sin\varphi = 0.316`,
            to: String.raw`\sqrt3\cdot 91.3\cdot(5.4\cdot 0.949 + 3.8\cdot 0.316) = 1000\text{ V} = 1.0\text{ kV}\ \checkmark`,
            why: String.raw`The current form gives the same 1.0 kV, as it must: it is the same formula written with $I$.` },
        ] },
        { type: 'callout', kind: 'warn', title: 'Capacitive loads: watch the sign', html: String.raw`<p>A capacitive (leading) load <b>produces</b> reactive power: $Q < 0$ and $\sin\varphi < 0$. Then $S = P - j|Q|$, $S^* = P + j|Q|$, and the current leads the voltage.</p><p>In the quick formula the $X$ term subtracts: $\Delta U \approx \sqrt3\,I\,(R\cos\varphi - X|\sin\varphi|)$. If $X|Q| > RP$ the drop is <b>negative</b>: the voltage rises towards the load.</p>` },
        { type: 'guided', title: 'Your turn: a capacitive load', problem: String.raw`Receiving end $U_2 = 20$ kV, line $R = 6\ \Omega$, $X = 4\ \Omega$, load $P = 2.5$ MW at $\cos\varphi = 0.8$ <b>capacitive</b>. Find the sending-end voltage exactly, then with the quick formula.`, steps: [
          { prompt: String.raw`Reactive power with its sign. Capacitive means the load produces $Q$, so $Q = -P\tan\varphi$. $Q$ in MVAr:`, ask: { kind: 'numeric', answer: '-1.875', tol: 0.01, label: 'Q =' },
            hint: String.raw`$\cos\varphi = 0.8$ gives $\sin\varphi = 0.6$ and $\tan\varphi = 0.75$. Then $Q = -2.5\cdot 0.75$.`, reveal: String.raw`$Q = -2.5\cdot 0.75 = -1.875$ MVAr.` },
          { prompt: String.raw`In-phase part $a = \frac{RP + XQ}{U_2}$ in kV:`, ask: { kind: 'numeric', answer: '0.375', tol: 0.01, label: 'a =' },
            hint: String.raw`$RP = 6\cdot 2.5 = 15$ and $XQ = 4\cdot(-1.875) = -7.5$.`, reveal: String.raw`$a = \frac{15 - 7.5}{20} = 0.375$ kV.` },
          { prompt: String.raw`Perpendicular part $b = \frac{XP - RQ}{U_2}$ in kV:`, ask: { kind: 'numeric', answer: '1.0625', tol: 0.01, label: 'b =' },
            hint: String.raw`$XP = 10$ and $RQ = 6\cdot(-1.875) = -11.25$. Minus a negative number adds.`, reveal: String.raw`$b = \frac{10 + 11.25}{20} = 1.0625$ kV.` },
          { prompt: String.raw`Exact: $|U_1| = \sqrt{(U_2 + a)^2 + b^2}$ in kV (three decimals):`, ask: { kind: 'numeric', answer: '20.403', tol: 2e-4, label: '|U1| =' },
            hint: String.raw`$(20 + 0.375)^2 = 415.14$ and $1.0625^2 = 1.13$.`, reveal: String.raw`$|U_1| = \sqrt{416.27} = 20.403$ kV.` },
          { prompt: 'Quick formula:', show: String.raw`$\Delta U \approx a = 0.375$ kV, so $U_1 \approx 20.375$ kV, 28 V below the exact value.`,
            why: String.raw`With a capacitive load $b$ is large, so dropping it costs more accuracy than with a lagging load, but still only 0.14 %.` },
        ], finale: String.raw`Capacitive load: $Q < 0$, the $XQ$ term subtracts and the drop shrinks. A little more capacitive and the drop turns negative: the far end sits higher than the sending end.` },
        { type: 'quiz', question: String.raw`A 20 kV overhead feeder has $r = 0.54\ \Omega$/km and $x = 0.38\ \Omega$/km. Why can't you estimate its voltage drop from $XQ/U$ alone, as is usual for transmission lines?`,
          choices: ['Distribution lines carry no reactive power', String.raw`$R$ is as large as $X$, so the term $RP/U$ is comparable to (or bigger than) $XQ/U$`, 'The frequency is lower in distribution networks', String.raw`$P$ only causes losses, never a voltage drop`], answer: 1,
          explain: String.raw`In transmission $X \gg R$ and $\Delta U \approx XQ/U$. In distribution $R/X \approx 1$ or more, so active power moves the voltage as much as reactive power.` },
        { type: 'quiz', question: String.raw`For a strongly capacitive load the quick formula gives $\Delta U = -0.4$ kV. What does that mean?`,
          choices: ['The calculation is wrong: a drop cannot be negative', 'The voltage at the load end is 0.4 kV higher than at the sending end', 'The load current is zero', 'The line losses are negative'], answer: 1,
          explain: String.raw`$\Delta U = U_1 - U_2 < 0$ means $U_2 > U_1$: the leading current through $X$ raises the voltage towards the load.` },
      ],
      lecture: [
        { say: 'A distribution feeder starts at the substation and ends at the customers. The voltage sags along the way, and the standards say how far it may sag. This lesson gives you the formula for that sag: the exact one, and a quick one.',
          show: { type: 'board', title: 'Today: the sag', tex: String.raw`\Delta U \approx \frac{RP + XQ}{U}`, html: 'substation → customers: exact and quick' } },
        { say: 'Here is the single-line picture: the sending bus with voltage U 1, the line with resistance R and reactance X, and the receiving bus with voltage U 2, feeding a load that draws active power P and reactive power Q.', clear: true, show: 1 },
        { say: 'Underneath is the phasor diagram. The sending-end voltage U 1 is the receiving-end voltage U 2, plus a part in phase with it, plus a part at right angles to it. Remember those two parts: the whole lesson is about them.', write: String.raw`U_1 = U_2 + \text{in-phase part} + j\cdot\text{perpendicular part}` },
        { say: 'Let us watch the voltage drop delta U grow with the load. The curves show the voltage drop delta U on a 20 kilometre Raven feeder against the load power P: exact, and quick.', clear: true, show: 2 },
        { say: 'Make the line longer, a line length l of 30 kilometres, and the voltage drop delta U grows in proportion. The flat line is a 4 percent limit.', set: { L: 30 } },
        { say: 'Now make the load capacitive: a negative load angle phi. The voltage drop delta U shrinks, and can even turn negative. The voltage rises towards the load.', set: { phi: -30 } },
        { say: 'Back to a lagging load. Notice how close the two curves stay: the quick formula is good enough for almost all distribution work.', set: { phi: 25.8 } },
        { say: 'Here are both formulas. Exact: add the drop, the impedance Z times the current I, as phasors. The sending-end voltage U 1 is equal to the receiving-end voltage U 2, plus a fraction: the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the receiving-end voltage U 2. Then plus j times the other part: the reactance X times the active power P, minus the resistance R times the reactive power Q, divided by the receiving-end voltage U 2.', clear: true,
          show: { type: 'board', title: 'Voltage drop', tex: String.raw`U_1 = U_2 + \frac{RP + XQ}{U_2} + j\,\frac{XP - RQ}{U_2}` } },
        { say: 'Quick: keep only the in-phase part. The voltage drop delta U is the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the voltage U.', write: String.raw`\Delta U \approx \frac{RP + XQ}{U}` },
        { say: 'And the series losses of the three phases: the active loss P l is 3 times the resistance R times the current I squared, and the reactive loss Q l is 3 times the reactance X times the current I squared.', write: String.raw`P_l = 3RI^2, \qquad Q_l = 3XI^2` },
        { say: 'Why does the line resistance R matter so much here? On transmission lines the reactance X is about ten times the resistance R, so the reactive power Q alone sets the voltage. On a 20 kilovolt line the resistance R is as big as the reactance X, so the active power P counts just as much.',
          show: { type: 'board', title: 'Why R matters', tex: String.raw`\text{transmission: } X \approx 10R \qquad \text{20 kV Raven: } R > X`, html: String.raw`$r = 0.54$, $x = 0.38\ \Omega$/km` } },
        { say: 'The derivation needs two complex rules: j squared is minus 1, and the conjugate flips the sign of the imaginary part.', show: { type: 'board', title: 'Complex rules', tex: String.raw`j^2 = -1,\qquad (a + jb)^* = a - jb,\qquad I = \frac{S^*}{\sqrt3\,U^*}` } },
        { say: 'Start with Kirchhoff for one phase: the sending-end voltage U 1 divided by root 3 is equal to the receiving-end voltage U 2 divided by root 3, plus the impedance Z times the current I. Multiply both sides by root 3 to get line-to-line voltages.', clear: true, show: 6, step: 0 },
        { say: 'The current I comes from the load power: it is the conjugate of the complex power S, divided by root 3 times the receiving-end voltage U 2. And the conjugate of the complex power S is the active power P minus j times the reactive power Q.', step: 1, moves: { 'I-2': 'The active power P minus j times the reactive power Q, over root 3 times the receiving-end voltage U 2, slides in where the current I was.' } },
        { say: 'Root 3 over root 3 is 1, so both cancel, and the impedance Z moves up into the numerator.', step: 2 },
        { say: 'Write the impedance Z as the resistance R plus j times the reactance X.', step: 3, moves: { 'Z-2': 'The resistance R plus j times the reactance X takes the place of the impedance Z.' } },
        { say: 'Multiply out the two brackets: every term in the first times every term in the second.', step: 4, moves: { 'R-1': 'The resistance R splits in two: the resistance R times the active power P, and minus j times the resistance R times the reactive power Q.', 'X-1': 'The reactance X splits too: j times the reactance X times the active power P, and minus j squared times the reactance X times the reactive power Q.' } },
        { say: 'j squared is minus 1, so minus j squared times the reactance X times the reactive power Q becomes plus the reactance X times the reactive power Q.', step: 5 },
        { say: 'Group the terms. Those without j form the real part; take j out of the other two. This is the exact result.', step: 6, moves: { 'X-2': 'The reactance X times the reactive power Q slides over and joins the resistance R times the active power P in the real part.' } },
        { say: 'Now the one approximation. The imaginary part is at right angles to the receiving-end voltage U 2: it tilts the sending-end voltage U 1 but hardly changes its length. So the length of the sending-end voltage U 1 is about the receiving-end voltage U 2 plus the real part.', step: 7 },
        { say: 'Subtract the receiving-end voltage U 2 from both sides. What is left is the voltage drop delta U: the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the receiving-end voltage U 2.', step: 8, moves: { 'Ub-1': 'The receiving-end voltage U 2 leaves the right side and arrives on the left with a minus sign.' } },
        { say: 'The exercises often use the current I instead. The active power P is equal to root 3 times the receiving-end voltage U 2 times the current I times cos phi. The reactive power Q is equal to root 3 times the receiving-end voltage U 2 times the current I times sin phi.', step: 9, moves: { 'P-2': 'Root 3 times the receiving-end voltage U 2 times the current I times cos phi takes the place of the active power P.', 'Q-2': 'Root 3 times the receiving-end voltage U 2 times the current I times sin phi takes the place of the reactive power Q.' } },
        { say: 'Both terms contain root 3 times the receiving-end voltage U 2 times the current I. Take it out as a common factor.', step: 10, moves: { 'k-2': 'The second copy of that factor merges with the first, in front of the bracket.' } },
        { say: 'The receiving-end voltage U 2 divided by itself is 1. The voltage drop delta U is root 3 times the current I, times the bracket: the resistance R times cos phi, plus the reactance X times sin phi.', step: 11 },
        { say: 'Now with numbers: a receiving-end voltage U 2 of 20 kilovolts at the load, a line resistance R of 5.4 ohms and a line reactance X of 3.8 ohms, an active power P of 3 megawatts and a reactive power Q of 1 megavar. Put them into the in-phase part a.', clear: true, show: 7, step: 0,
          moves: { 'R-1': '5.4 ohms goes in for the resistance R.', 'P-1': '3 megawatts for the active power P.', 'X-1': '3.8 ohms for the reactance X.', 'Q-1': '1 megavar for the reactive power Q.', 'Ub-1': 'And 20 kilovolts underneath, for the receiving-end voltage U 2.' } },
        { say: '5.4 times 3 is 16.2, plus 3.8 is 20, and 20 over 20 is exactly 1 kilovolt.', step: 1 },
        { say: 'The same values go into the perpendicular part b: the reactance X times the active power P, minus the resistance R times the reactive power Q, divided by the receiving-end voltage U 2.', step: 2 },
        { say: '11.4 minus 5.4 is 6, and 6 over 20 is 0.3 kilovolts.', step: 3 },
        { say: 'So the exact sending-end voltage U 1 is 20 plus 1, plus j 0.3 kilovolts.', step: 4 },
        { say: 'The length of the sending-end voltage U 1 is the square root of 21 squared plus 0.3 squared: 21.002 kilovolts.', step: 5 },
        { say: 'The exact voltage drop delta U is 1.002 kilovolts, the quick one 1.000. Two volts apart.', step: 6 },
        { say: 'Check with the current form. The current I is 91.3 amps, and root 3 times 91.3 times the bracket gives 1000 volts again.', step: 7 },
        { say: 'One warning before you try it: a capacitive load has a negative reactive power Q, so sin phi is negative and the reactance X term subtracts.', clear: true,
          show: { type: 'board', title: 'Capacitive load', tex: String.raw`Q < 0:\quad \Delta U \approx \sqrt3\,I\,(R\cos\varphi - X|\sin\varphi|)` } },
        { say: 'Your turn: a capacitive load. Find the reactive power Q with its sign first, then the two parts a and b, then the exact length of the sending-end voltage U 1.', show: 9 },
        { say: 'Well done. The negative reactive power Q made the reactance X term subtract, so the voltage drop delta U was small, and the perpendicular part b was larger than usual.' },
        { say: 'A quick check on the resistance R and the reactance X.', show: 10 },
        { say: 'Right: in distribution the resistance R is as big as the reactance X, so the active power P moves the voltage too.' },
        { say: 'And one on the sign.', show: 11 },
        { say: 'Yes: a negative voltage drop delta U means the far end sits higher than the sending end.' },
        { say: 'To sum up: exactly, add the impedance Z times the current I as phasors. Quickly, the voltage drop delta U is the resistance R times the active power P, plus the reactance X times the reactive power Q, divided by the voltage U.', show: { type: 'board', title: 'Voltage drop', tex: String.raw`\Delta U \approx \frac{RP + XQ}{U} = \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)` } },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'transformer-feeder',
      title: 'Through a transformer: voltage, transfer limit and losses',
      blocks: [
        { type: 'text', html: String.raw`<p>Exercise 5.1 type: a load sits at point B of a 110 kV line, and the line is fed through a transformer from point A on the 20 kV side. We want the voltage at A. The trick: put the transformer and the line on <b>one</b> voltage level, solve there, and convert back with the turns ratio.</p>` },
        { type: 'figure', svg: FIG_TXLINE, caption: String.raw`Power flows from A to B. The transformer data ($S_N$, $z_k$, $r_k$) and the line data are converted to ohms on the 110 kV side, where the line and $U_B$ are.` },
        { type: 'refresher', title: 'Transformer impedance and referring impedances', html: String.raw`<p>Rating plate to ohms, on the side whose voltage you use: $Z_m = z_k\dfrac{U_N^2}{S_N}$, $R_m = r_k\dfrac{U_N^2}{S_N}$, $X_m = \sqrt{Z_m^2 - R_m^2}$ (percentages as fractions: 10 % = 0.10).</p><p>An impedance moved from voltage level $U_1$ to level $U_2$: $Z' = \left(\dfrac{U_2}{U_1}\right)^2 Z$. A voltage moves with the ratio itself: $U_A = U'_A\,\dfrac{U_{N1}}{U_{N2}}$.</p>` },
        { type: 'callout', kind: 'def', title: 'Recipe: voltage at A (Exercise 5.1)', html: String.raw`<ol><li>Transformer $R_m$, $X_m$ and line $R_j$, $X_j$ on the line's voltage level; $Z = R + jX$ in series.</li><li>Current $I = \dfrac{S^*}{\sqrt3\,U_B^*}$ (capacitive: $S^* = P + j|Q|$, the current leads).</li><li>Exact: $\dfrac{U'_A}{\sqrt3} = \dfrac{U_B}{\sqrt3} + ZI$. Quick: $U'_A \approx U_B + \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$.</li><li>Back to the 20 kV side: $U_A = U'_A\,U_{N1}/U_{N2}$.</li></ol>` },
        { type: 'derive', title: String.raw`Worked example: 20 MVA, 20/110 kV, $z_k = 9\,\%$, $r_k = 1\,\%$; 25 km line ($r = 0.15$, $x = 0.40\ \Omega$/km); $U_B = 108\angle 0^\circ$ kV; $P = 18$ MW, $\cos\varphi = 0.9$ capacitive`, colors: { I: 7, S: 5, U: 2, UB: 2, ZI: 3 }, steps: [
          { kind: 'calc', label: String.raw`Transformer $R_m$ and $Z_m$ on the 110 kV side`, from: String.raw`R_m = r_k\,\frac{U_{N2}^2}{S_N},\quad Z_m = z_k\,\frac{U_{N2}^2}{S_N}`, to: String.raw`R_m = 0.01\cdot\frac{110^2}{20} = 6.05\ \Omega,\quad Z_m = 0.09\cdot\frac{110^2}{20} = 54.45\ \Omega`,
            why: String.raw`The line is on the 110 kV side, so use $U_{N2} = 110$ kV: $\frac{110^2}{20} = 605\ \Omega$, then 1 % and 9 % of it.` },
          { kind: 'calc', label: 'Reactance by Pythagoras', from: String.raw`X_m = \sqrt{Z_m^2 - R_m^2}`, to: String.raw`X_m = \sqrt{54.45^2 - 6.05^2} = 54.11\ \Omega`, why: String.raw`$Z_m$ is the hypotenuse of the triangle with legs $R_m$ and $X_m$.` },
          { kind: 'calc', label: 'Line', from: String.raw`R_j = l\,r,\quad X_j = l\,x`, to: String.raw`R_j = 25\cdot 0.15 = 3.75\ \Omega,\quad X_j = 25\cdot 0.40 = 10.0\ \Omega`, why: 'Per-km values times the length.' },
          { kind: 'calc', label: 'Series impedance A to B', from: String.raw`Z = (R_m + R_j) + j\,(X_m + X_j)`, to: String.raw`Z = 9.80 + j\,64.11 = 64.86\angle 81.31^\circ\ \Omega`,
            why: String.raw`Series impedances add. Polar: $\sqrt{9.80^2 + 64.11^2} = 64.86$ and $\arctan\frac{64.11}{9.80} = 81.31^\circ$.` },
          { kind: 'calc', label: 'Reactive power (capacitive: negative)', from: String.raw`Q = -P\tan\varphi`, to: String.raw`Q = -18\cdot\tan(\arccos 0.9) = -18\cdot 0.4843 = -8.718\text{ MVAr}`, why: String.raw`The load produces reactive power. $|S| = 18/0.9 = 20$ MVA.` },
          { kind: 'sub', label: String.raw`Current $I = \frac{S^*}{\sqrt3\,U_B^*}$`,
            from: String.raw`\T{I-1}{I} = \frac{\T{S-1}{S^*}}{\sqrt3\,\T{U-1}{U_B^*}}\qquad S^* = \T{S-2}{18 + j\,8.718}\text{ MVA},\ U_B^* = \T{U-2}{108}\text{ kV}`,
            to: String.raw`\T{I-1}{I} = \frac{\T{S-2}{18 + j\,8.718}}{\sqrt3\cdot\T{U-2}{108}}\text{ kA}`,
            arrows: { 'S-2': 'S* (sign flipped)', 'U-2': 'U_B real' },
            why: String.raw`$S = 18 - j\,8.718$ MVA, so $S^* = 18 + j\,8.718$. $U_B$ is the reference (angle 0), so $U_B^* = 108$ kV. MVA over kV gives kA.` },
          { kind: 'calc', label: 'Polar form, then divide', from: String.raw`I = \frac{18 + j\,8.718}{187.06}\text{ kA}`, to: String.raw`I = \frac{20.0\angle 25.84^\circ}{187.06}\text{ kA} = 106.9\angle 25.84^\circ\text{ A}`,
            why: String.raw`$\sqrt3\cdot 108 = 187.06$. The positive angle means the current <b>leads</b>, as a capacitive load should.` },
          { kind: 'calc', label: String.raw`Drop per phase $ZI$: multiply lengths, add angles`, from: String.raw`Z\,I = 64.86\angle 81.31^\circ\cdot 0.1069\angle 25.84^\circ\text{ kV}`, to: String.raw`Z\,I = 6.934\angle 107.15^\circ\text{ kV} = -2.045 + j\,6.626\text{ kV}`,
            why: String.raw`$64.86\cdot 0.1069 = 6.934$ and $81.31^\circ + 25.84^\circ = 107.15^\circ$. Back to rectangular: $6.934\cos 107.15^\circ = -2.045$, $6.934\sin 107.15^\circ = 6.626$.` },
          { kind: 'sub', label: String.raw`Exact: $\frac{U'_A}{\sqrt3} = \frac{U_B}{\sqrt3} + ZI$`,
            from: String.raw`\frac{U'_A}{\sqrt3} = \T{UB-1}{\frac{U_B}{\sqrt3}} + \T{ZI-1}{Z\,I}\qquad \frac{U_B}{\sqrt3} = \T{UB-2}{62.354},\ Z\,I = \T{ZI-2}{(-2.045 + j\,6.626)}`,
            to: String.raw`\frac{U'_A}{\sqrt3} = \T{UB-2}{62.354} + \T{ZI-2}{(-2.045 + j\,6.626)}\text{ kV}`,
            arrows: { 'UB-2': '108/√3', 'ZI-2': 'Z I' },
            why: String.raw`Power flows from A to B, so A is "higher" by the drop $ZI$: a <b>plus</b> sign. ($U'_A$ is the voltage at A referred to the 110 kV side.)` },
          { kind: 'calc', label: 'Add real parts and imaginary parts', to: String.raw`\frac{U'_A}{\sqrt3} = 60.309 + j\,6.626 = 60.672\angle 6.27^\circ\text{ kV}`, why: String.raw`$62.354 - 2.045 = 60.309$; length $\sqrt{60.309^2 + 6.626^2} = 60.672$.` },
          { kind: 'calc', label: 'Line-to-line', from: String.raw`U'_A = \sqrt3\cdot 60.672\text{ kV}`, to: String.raw`U'_A = 105.09\text{ kV}`, why: String.raw`Lower than $U_B = 108$ kV: the leading current lifts the voltage from A towards B.` },
          { kind: 'calc', label: 'Back to the 20 kV side', from: String.raw`U_A = U'_A\cdot\frac{U_{N1}}{U_{N2}}`, to: String.raw`U_A = 105.09\cdot\frac{20}{110} = 19.11\text{ kV}`, why: 'A voltage scales with the turns ratio itself (not squared).' },
          { kind: 'calc', label: String.raw`Quick: $\Delta U = \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$, $\sin\varphi < 0$`, from: String.raw`\Delta U = \sqrt3\cdot 106.9\cdot(9.80\cdot 0.9 + 64.11\cdot(-0.4359))\text{ V}`, to: String.raw`\Delta U = \sqrt3\cdot 106.9\cdot(8.82 - 27.95) = -3542\text{ V}`,
            why: String.raw`Capacitive: $\sin\varphi = -0.4359$, so the $X$ term subtracts and the drop is negative (a rise from A to B).` },
          { kind: 'calc', label: String.raw`Quick $U_A$`, from: String.raw`U'_A \approx U_B + \Delta U`, to: String.raw`U'_A \approx 108 - 3.54 = 104.46\text{ kV},\quad U_A \approx 104.46\cdot\frac{20}{110} = 18.99\text{ kV}`, why: 'Same conversion back with the turns ratio.' },
          { kind: 'check', label: String.raw`Exact value again, with lesson 1's formula`, from: String.raw`U'_A = \left|U_B + \frac{RP + XQ}{U_B} + j\,\frac{XP - RQ}{U_B}\right|`,
            to: String.raw`\left|108 + \frac{176.4 - 558.9}{108} + j\,\frac{1154.0 + 85.4}{108}\right| = |104.46 + j\,11.48| = 105.09\text{ kV}\ \checkmark`,
            why: String.raw`Same answer by the other route. The quick 18.99 kV is 0.6 % below the exact 19.11 kV: with $X/R \approx 6.5$ and a large leading current the perpendicular part (11.5 kV) is not small.` },
        ] },
        { type: 'guided', title: 'Your turn: the voltage at A with new data', problem: String.raw`Same layout: 16 MVA, 20/66 kV, $z_k = 8\,\%$, $r_k = 1.2\,\%$; a 10 km line on the 66 kV side with $r = 0.20$, $x = 0.40\ \Omega$/km; $U_B = 66\angle 0^\circ$ kV; load $P = 12$ MW at $\cos\varphi = 0.95$ capacitive. Find $U_A$ exactly and with the quick formula.`, steps: [
          { prompt: String.raw`Transformer impedance on the 66 kV side, $Z_m = z_k\,U_{N2}^2/S_N$, in Ω:`, ask: { kind: 'numeric', answer: '21.78', tol: 0.01, label: 'Zm =' },
            hint: String.raw`$66^2/16 = 272.25\ \Omega$; take 8 % of it.`, reveal: String.raw`$Z_m = 0.08\cdot 272.25 = 21.78\ \Omega$, and $R_m = 0.012\cdot 272.25 = 3.267\ \Omega$.` },
          { prompt: String.raw`$X_m = \sqrt{Z_m^2 - R_m^2}$ in Ω:`, ask: { kind: 'numeric', answer: '21.53', tol: 0.01, label: 'Xm =' },
            hint: String.raw`$21.78^2 - 3.267^2 = 474.4 - 10.7$.`, reveal: String.raw`$X_m = \sqrt{463.7} = 21.53\ \Omega$.` },
          { prompt: 'Add the line in series:', show: String.raw`$R_j = 2.0\ \Omega$, $X_j = 4.0\ \Omega$, so $Z = 5.267 + j\,25.53 = 26.07\angle 78.34^\circ\ \Omega$.`, why: 'Series impedances add.' },
          { prompt: String.raw`Current magnitude $|I| = \frac{|S|}{\sqrt3\,U_B}$ in A, with $|S| = P/\cos\varphi$:`, ask: { kind: 'numeric', answer: '110.5', tol: 0.01, label: '|I| =' },
            hint: String.raw`$|S| = 12/0.95 = 12.63$ MVA and $\sqrt3\cdot 66 = 114.3$ kV.`, reveal: String.raw`$|I| = \frac{12.63}{114.3}$ kA $= 110.5$ A, at $+18.19^\circ$ (leading; $\arccos 0.95 = 18.19^\circ$).` },
          { prompt: 'Drop per phase:', show: String.raw`$ZI = 26.07\angle 78.34^\circ\cdot 0.1105\angle 18.19^\circ = 2.881\angle 96.54^\circ = -0.328 + j\,2.862$ kV.`, why: 'Multiply the lengths, add the angles.' },
          { prompt: String.raw`$\frac{U'_A}{\sqrt3} = \frac{66}{\sqrt3} + ZI = 38.105 - 0.328 + j\,2.862$ kV. Find the line-to-line $U'_A$ in kV:`, ask: { kind: 'numeric', answer: '65.62', tol: 0.002, label: "U'A =" },
            hint: String.raw`Real part $37.777$, imaginary part $2.862$: length $\sqrt{37.777^2 + 2.862^2} = 37.885$, then times $\sqrt3$.`, reveal: String.raw`$U'_A = \sqrt3\cdot 37.885 = 65.62$ kV.` },
          { prompt: String.raw`Back to the 20 kV side: $U_A$ in kV:`, ask: { kind: 'numeric', answer: '19.885', tol: 0.002, label: 'UA =' },
            hint: String.raw`Multiply by $20/66$.`, reveal: String.raw`$U_A = 65.62\cdot\frac{20}{66} = 19.88$ kV.` },
          { prompt: String.raw`Quick: $\Delta U = \sqrt3\,|I|\,(R\cos\varphi + X\sin\varphi)$ with $\sin\varphi = -0.312$, in kV:`, ask: { kind: 'numeric', answer: '-0.568', tol: 0.01, label: 'ΔU =' },
            hint: String.raw`$R\cos\varphi = 5.267\cdot 0.95 = 5.004$ and $X\sin\varphi = 25.53\cdot(-0.312) = -7.973$.`, reveal: String.raw`$\Delta U = \sqrt3\cdot 110.5\cdot(-2.969) = -568$ V, so $U_A \approx (66 - 0.568)\cdot\frac{20}{66} = 19.83$ kV.` },
        ], finale: String.raw`Exact 19.88 kV, quick 19.83 kV: 0.3 % apart. Same recipe as the worked example: ohms on the line side, the leading current, plus $ZI$, and the turns ratio back.` },
        { type: 'derive', symbolic: true, title: 'Maximum transferable power for a voltage-drop limit', colors: { dU: 1, U: 2, R: 3, X: 4, P: 5, Q: 6, B: 7 }, steps: [
          { kind: 'sub', label: String.raw`Put in $Q = P\tan\varphi$`,
            from: String.raw`\T{dU-1}{\Delta U} = \frac{\T{R-1}{R}\,\T{P-1}{P} + \T{X-1}{X}\,\T{Q-1}{Q}}{\T{U-1}{U}}\qquad Q = \T{Q-2}{P\tan\varphi}`,
            to: String.raw`\T{dU-1}{\Delta U} = \frac{\T{R-1}{R}\,\T{P-1}{P} + \T{X-1}{X}\,\T{Q-2}{P\tan\varphi}}{\T{U-1}{U}}`,
            arrows: { 'Q-2': 'Q = P tan φ' },
            why: String.raw`The power factor fixes the ratio $Q/P = \tan\varphi$, so the only unknown left is $P$.` },
          { kind: 'factor', label: String.raw`Take out the common factor $P$`,
            from: String.raw`\T{dU-1}{\Delta U} = \frac{R\,\T{P-1}{P} + X\,\T{P-2}{P}\tan\varphi}{\T{U-1}{U}}`,
            to: String.raw`\T{dU-1}{\Delta U} = \frac{\T{P-1}{P}\,\T{B-1}{(R + X\tan\varphi)}}{\T{U-1}{U}}`,
            map: { 'P-2': 'P-1' }, arrows: { 'P-2': 'common factor' },
            why: String.raw`Both terms on top contain $P$ (distributive law backwards).` },
          { kind: 'both', label: String.raw`Both sides $\times U$`, to: String.raw`\T{dU-1}{\Delta U}\,\T{U-1}{U} = \T{P-1}{P}\,\T{B-1}{(R + X\tan\varphi)}`,
            arrows: { 'U-1': '× U on both sides' },
            why: String.raw`Multiplying both sides by $U$ cancels the denominator on the right ($\frac{U}{U} = 1$) and puts $U$ next to $\Delta U$ on the left.` },
          { kind: 'both', label: String.raw`Both sides $\div (R + X\tan\varphi)$`, to: String.raw`\frac{\T{dU-1}{\Delta U}\,\T{U-1}{U}}{\T{B-1}{R + X\tan\varphi}} = \T{P-1}{P}`,
            arrows: { 'B-1': '÷ (R + X tan φ)' },
            why: String.raw`Dividing both sides by the bracket leaves $P$ alone on the right.` },
          { kind: 'result', label: 'Read it from right to left', to: String.raw`\T{P-1}{P_{\max}} = \frac{\T{dU-1}{\Delta U_{\max}}\,\T{U-1}{U}}{\T{B-1}{R + X\tan\varphi}}`,
            arrows: { 'P-1': 'swap sides' },
            why: String.raw`With the allowed drop $\Delta U_{\max}$ this is the largest power the feeder can carry. A longer line (bigger $R$, $X$) or a poorer power factor (bigger $\tan\varphi$) lowers it.` },
        ] },
        { type: 'derive', title: String.raw`With numbers: 20.5 kV, 4 % limit, 15 km Pigeon ($r = 0.34$, $x = 0.36\ \Omega$/km), $\cos\varphi = 0.9$`,
          given: String.raw`\T{dU-0}{\Delta U_{\max}} = 0.04\cdot 20.5 = 0.820\text{ kV},\ \T{U-0}{U} = 20.5\text{ kV},\ \T{R-0}{R} = 5.10\ \Omega,\ \T{X-0}{X} = 5.40\ \Omega,\ \T{t-0}{\tan\varphi} = 0.4843`,
          colors: { dU: 1, U: 2, R: 3, X: 4, P: 5, t: 6 }, steps: [
          { kind: 'sub', label: 'Values into the formula',
            from: String.raw`P_{\max} = \frac{\T{dU-x}{\Delta U_{\max}}\,\T{U-x}{U}}{\T{R-x}{R} + \T{X-x}{X}\,\T{t-x}{\tan\varphi}}\qquad \T{dU-1}{0.820},\ \T{U-1}{20.5},\ \T{R-1}{5.10},\ \T{X-1}{5.40},\ \T{t-1}{0.4843}`,
            to: String.raw`P_{\max} = \frac{\T{dU-1}{0.820}\cdot\T{U-1}{20.5}}{\T{R-1}{5.10} + \T{X-1}{5.40}\cdot\T{t-1}{0.4843}}`,
            arrows: { 'dU-1': 'ΔU max', 'U-1': 'U', 'R-1': 'R', 'X-1': 'X', 't-1': 'tan φ' },
            why: String.raw`$R = 15\cdot 0.34$, $X = 15\cdot 0.36$, $\tan(\arccos 0.9) = 0.4843$. Like the lecture's Example 1, the limit is taken of the sending voltage.` },
          { kind: 'calc', label: 'Top and bottom', to: String.raw`P_{\max} = \frac{16.81}{5.10 + 2.615} = \frac{16.81}{7.715}`, why: String.raw`$0.820\cdot 20.5 = 16.81$ and $5.40\cdot 0.4843 = 2.615$.` },
          { kind: 'calc', label: String.raw`$16.81 \div 7.715$`, to: String.raw`P_{\max} = 2.18\text{ MW}`, why: String.raw`kV $\cdot$ kV $/\ \Omega$ = MW.` },
          { kind: 'calc', label: 'Current at that power', from: String.raw`I = \frac{P}{\sqrt3\,U\cos\varphi}`, to: String.raw`I = \frac{2.179}{\sqrt3\cdot 20.5\cdot 0.9}\text{ kA} = 68.2\text{ A}`, why: String.raw`Three-phase power $P = \sqrt3\,UI\cos\varphi$, divided through.` },
          { kind: 'calc', label: 'Line losses', from: String.raw`P_l = 3RI^2,\quad Q_l = 3XI^2`, to: String.raw`P_l = 3\cdot 5.10\cdot 68.2^2 = 71.1\text{ kW},\quad Q_l = 3\cdot 5.40\cdot 68.2^2 = 75.3\text{ kVAr}`, why: String.raw`Three phases, each with $RI^2$ and $XI^2$. The line loses 3.3 % of the power it carries.` },
          { kind: 'check', label: 'Put the power back into the drop formula', from: String.raw`\Delta U = \frac{RP + XP\tan\varphi}{U}`, to: String.raw`\frac{5.10\cdot 2.179 + 5.40\cdot 2.179\cdot 0.4843}{20.5} = \frac{11.11 + 5.70}{20.5} = 0.820\text{ kV}\ \checkmark`,
            why: 'Exactly the allowed 4 %, so 2.18 MW is the limit.' },
        ] },
        { type: 'guided', title: 'Your turn: transfer limit and losses', problem: String.raw`A 20 kV feeder starts at 21.0 kV. It is 18 km of Raven ($r = 0.54$, $x = 0.38\ \Omega$/km), and the load has $\cos\varphi = 0.9$ inductive. The drop may be at most 5 % of 21.0 kV. Find the largest load and the line losses at that load.`, steps: [
          { prompt: 'Line data first:', show: String.raw`$R = 18\cdot 0.54 = 9.72\ \Omega$, $X = 18\cdot 0.38 = 6.84\ \Omega$, $\tan\varphi = \tan(\arccos 0.9) = 0.4843$.`, why: 'Per-km values times the length.' },
          { prompt: String.raw`Allowed drop $\Delta U_{\max}$ in kV:`, ask: { kind: 'numeric', answer: '1.05', tol: 0.01, label: 'ΔUmax =' }, hint: '5 % of 21.0 kV.', reveal: String.raw`$\Delta U_{\max} = 0.05\cdot 21.0 = 1.05$ kV.` },
          { prompt: String.raw`Denominator $R + X\tan\varphi$ in Ω:`, ask: { kind: 'numeric', answer: '13.03', tol: 0.01, label: 'R + X tanφ =' }, hint: String.raw`$6.84\cdot 0.4843 = 3.313$.`, reveal: String.raw`$9.72 + 3.313 = 13.03\ \Omega$.` },
          { prompt: String.raw`$P_{\max}$ in MW:`, ask: { kind: 'numeric', answer: '1.692', tol: 0.01, label: 'Pmax =' }, hint: String.raw`$P_{\max} = \frac{\Delta U_{\max}\,U}{R + X\tan\varphi} = \frac{1.05\cdot 21.0}{13.03}$.`, reveal: String.raw`$P_{\max} = \frac{22.05}{13.03} = 1.69$ MW.` },
          { prompt: String.raw`Current $I = \frac{P}{\sqrt3\,U\cos\varphi}$, then the line losses $P_l = 3RI^2$ in kW:`, ask: { kind: 'numeric', answer: '77.9', tol: 0.01, label: 'Pl =' },
            hint: String.raw`$I = \frac{1.692}{\sqrt3\cdot 21.0\cdot 0.9}$ kA $= 51.7$ A.`, reveal: String.raw`$P_l = 3\cdot 9.72\cdot 51.68^2 = 77.9$ kW, 4.6 % of the load.` },
        ], finale: String.raw`Three moves: the limit in kV, the denominator $R + X\tan\varphi$, divide. The longer line carries less (1.69 MW against 2.18 MW) and loses a larger share.` },
      ],
      lecture: [
        { say: 'In lesson 1 there was just one line. Real networks put a transformer in between, so the voltages live on two levels. This is the type of problem in exercise 5.1.',
          show: { type: 'board', title: 'Exercise 5.1', tex: String.raw`U_B = 108\text{ kV},\ 18\text{ MW} \;\longrightarrow\; U_A = 19.11\text{ kV}` } },
        { say: 'Point A sits on the 20 kilovolt side. Then comes the transformer, then a 110 kilovolt line to point B, where the load is.', clear: true, show: 1 },
        { say: 'The trick is to put everything on one voltage level. A transformer impedance in ohms, Z m, is the per-unit short-circuit impedance z k, times the rated voltage U N squared, divided by the rated power S N. And an impedance Z moved to another level, Z dash, scales with the voltage ratio squared: the new level voltage U 2 over the old one U 1.', show: { type: 'board', title: 'One voltage level', tex: String.raw`Z_m = z_k\,\frac{U_N^2}{S_N},\qquad Z' = \left(\frac{U_2}{U_1}\right)^2 Z` } },
        { say: 'Here is the recipe: the impedances Z, the current I, the exact voltage U A dash, and back to 20 kilovolts, the voltage U A, with the turns ratio U N 1 over U N 2.',
          show: { type: 'board', title: 'Recipe', tex: String.raw`\frac{U'_A}{\sqrt3} = \frac{U_B}{\sqrt3} + Z\,I, \qquad U_A = U'_A\,\frac{U_{N1}}{U_{N2}}`, html: 'impedances · current · exact voltage · back to 20 kV' } },
        { say: 'The worked example. First the transformer, on the 110 kilovolt side because the line is there: a resistance R m of 6.05 ohms and an impedance Z m of 54.45 ohms.', clear: true, show: 4, step: 0 },
        { say: 'Here is the impedance triangle: the resistance R m and the reactance X m are the legs, and the impedance Z m is the hypotenuse.', show: { type: 'figure', svg: String.raw`<svg viewBox="0 0 300 205" role="img" aria-label="Impedance triangle of the transformer, to scale: horizontal leg R m = 6.05 ohms, vertical leg X m = 54.11 ohms, hypotenuse Z m = 54.45 ohms.">
  <path class="sb" style="stroke-width:3;fill:none" d="M110 180 H128"/>
  <path class="sc" style="stroke-width:3;fill:none" d="M128 180 V20"/>
  <path class="sa" style="stroke-width:3;fill:none" d="M110 180 L128 20"/>
  <path class="sch" style="stroke-width:1.2" d="M120 180 V172 H128"/>
  <text class="cb" x="119" y="198" text-anchor="middle" style="font-size:13px">Rm = 6.05 Ω</text>
  <text class="cc" x="138" y="104" style="font-size:13px">Xm = 54.11 Ω</text>
  <text class="ca" x="108" y="100" text-anchor="end" style="font-size:13px">Zm = 54.45 Ω</text>
</svg>`, caption: String.raw`The transformer's impedance triangle on the 110 kV side, to scale: $X_m = \sqrt{54.45^2 - 6.05^2} = 54.11\ \Omega$.` } },
        { say: 'So by Pythagoras, the transformer reactance X m is 54.11 ohms.', step: 1 },
        { say: 'The line: 25 kilometres times the per-kilometre values gives a line resistance R j of 3.75 ohms and a line reactance X j of 10 ohms.', step: 2 },
        { say: 'Everything is in series, so add: the series impedance Z is 9.8 plus j 64.11 ohms, which is 64.86 ohms at 81.3 degrees.', step: 3 },
        { say: 'The load is capacitive, so its reactive power Q is negative: minus the active power P, 18 megawatts, times tan phi, which is minus 8.72 megavars.', step: 4 },
        { say: 'The current I is the conjugate of the complex power S, divided by root 3 times the conjugate of the voltage at B, U B.', step: 5, moves: { 'S-2': 'The conjugate of the complex power S, 18 plus j 8.72, goes on top. The sign of the imaginary part has flipped.', 'U-2': 'And the voltage at B, U B, 108 kilovolts, goes underneath; it is its own conjugate, because its angle is zero.' } },
        { say: 'In polar form the top is 20 megavolt-amperes at 25.8 degrees. Divide by 187: the current I is 106.9 amps, leading by 25.8 degrees.', step: 6 },
        { say: 'The drop per phase is the impedance Z times the current I. Multiply the lengths and add the angles: 6.93 kilovolts at 107 degrees, or minus 2.05 plus j 6.63.', step: 7 },
        { say: 'Now Kirchhoff: the phase voltage at A, U A dash over root 3, is the phase voltage at B, U B over root 3, plus the drop, the impedance Z times the current I.', step: 8, moves: { 'UB-2': '108 over root 3, which is 62.35 kilovolts, takes its place.', 'ZI-2': 'And the drop, the impedance Z times the current I, slides in as minus 2.05 plus j 6.63.' } },
        { say: 'Add the real parts and the imaginary parts: the phase voltage U A dash over root 3 is 60.31 plus j 6.63, which is 60.67 kilovolts at 6.3 degrees.', step: 9 },
        { say: 'Times root 3 gives the line-to-line voltage U A dash: 105.09 kilovolts. That is lower than the voltage U B at B: the leading current I lifts the voltage towards B.', step: 10 },
        { say: 'Back to the 20 kilovolt side with the ratio 20 over 110: the voltage at A, U A, is 19.11 kilovolts.', step: 11 },
        { say: 'Now the quick formula. Sin phi is negative for a capacitive load, so the reactance X term subtracts: the voltage drop delta U is minus 3542 volts.', step: 12 },
        { say: 'So the voltage at A referred to the 110 kilovolt side, U A dash, is about 108 minus 3.54, which is 104.46 kilovolts. Back on the 20 kilovolt side the voltage U A is about 18.99 kilovolts.', step: 13 },
        { say: 'Check the exact voltage U A dash with the formula from lesson 1: 105.09 again. The quick value is 0.6 percent low, because the big leading current I makes a large perpendicular part.', step: 14 },
        { say: 'Your turn: the same recipe on a 66 kilovolt line. One step at a time.', clear: true, show: 5 },
        { say: 'Good. The same moves: ohms on the line side, the leading current I, plus the impedance Z times the current I, and the ratio back to 20 kilovolts.' },
        { say: 'Now a planning question: how much power can a feeder carry before the voltage drop delta U hits its limit? Take the quick formula and solve it for the active power P. First, the reactive power Q is the active power P times tan phi.', clear: true, show: 6, step: 0, moves: { 'Q-2': 'The active power P times tan phi takes the place of the reactive power Q.' } },
        { say: 'Both terms on top contain the active power P. Take it out as a common factor.', step: 1, moves: { 'P-2': 'The second active power P merges with the first, in front of the bracket: the resistance R plus the reactance X times tan phi.' } },
        { say: 'Multiply both sides by the voltage U.', step: 2, moves: { 'U-1': 'The voltage U leaves the bottom on the right and lands next to the voltage drop delta U on the left.' } },
        { say: 'Divide both sides by the bracket: the resistance R plus the reactance X times tan phi.', step: 3, moves: { 'B-1': 'The bracket leaves the right side and drops underneath on the left.' } },
        { say: 'Read it from right to left: the maximum power P max is equal to the allowed drop delta U max times the voltage U, divided by the resistance R plus the reactance X times tan phi.', step: 4, moves: { 'P-1': 'The active power P crosses to the left side.' } },
        { say: 'With numbers: a voltage U of 20.5 kilovolts, a 4 percent limit, which is an allowed drop delta U max of 0.82 kilovolts, and 15 kilometres of Pigeon.', clear: true, show: 7, step: 0,
          moves: { 'dU-1': '0.82 kilovolts for the allowed drop delta U max.', 'U-1': '20.5 kilovolts for the voltage U.', 'R-1': '5.1 ohms for the resistance R.', 'X-1': '5.4 ohms for the reactance X.', 't-1': 'And 0.484 for tan phi.' } },
        { say: '0.82 times 20.5 is 16.81. Underneath, 5.4 times 0.484 is 2.62, plus 5.1 is 7.72.', step: 1 },
        { say: 'Divide: the maximum power P max is 2.18 megawatts. Kilovolts squared over ohms gives megawatts.', step: 2 },
        { say: 'At that power the current I is 68.2 amps.', step: 3 },
        { say: 'And the losses: the active loss P l, 3 times the resistance R times the current I squared, is 71 kilowatts, and the reactive loss Q l, 3 times the reactance X times the current I squared, is 75 kilovars.', step: 4 },
        { say: 'Check: put 2.18 megawatts back into the drop formula, and the voltage drop delta U comes out at exactly 0.82 kilovolts.', step: 5 },
        { say: 'Your turn: a longer Raven feeder and a 5 percent limit.', clear: true, show: 8 },
        { say: 'Right: the limit in kilovolts, the bracket of the resistance R plus the reactance X times tan phi, divide. And the active loss P l from 3 times the resistance R times the current I squared.' },
        { say: 'To sum up: one voltage level for the whole path, the leading current I for capacitive loads, and the maximum power P max from the quick formula.', show: { type: 'board', title: 'Transformer path and transfer limit', tex: String.raw`U_A = U'_A\,\frac{U_{N1}}{U_{N2}},\qquad P_{\max} = \frac{\Delta U_{\max}\,U}{R + X\tan\varphi}` } },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'sweep',
      title: 'Radial load flow: the backward/forward sweep',
      blocks: [
        { type: 'text', html: String.raw`<p>In a radial network you usually know the <b>substation voltage</b> (measured, or set by the AVC relay) and the <b>load powers</b> (from AMR meters and hourly load curves). With constant-power loads the current depends on the voltage and the voltage on the current, so the solution is iterative. Meshed networks need Newton–Raphson (Lecture 3); a radial tree only needs the <b>backward/forward sweep</b>.</p>` },
        { type: 'figure', svg: FIG_SWEEP, caption: 'Exercise 5.2 layout: two branches leave substation bus 1. Each line carries only its own load, so no downstream sums are needed.' },
        { type: 'callout', kind: 'def', title: 'Backward/forward sweep (constant-power loads)', html: String.raw`<p><b>Backward</b> (from the ends towards the substation). Round 1: rated voltage at every node; later rounds: the last voltages. For each branch $i$:</p>$$|S_i| = \sqrt{P^2 + Q^2},\quad I_i = \frac{S_i}{\sqrt3\,V_i},\quad V_{di} = \sqrt3\,I_i\,(R_i\cos\varphi_i + X_i\sin\varphi_i)$$<p>with $V_i$ the line-to-line voltage at the receiving end; losses $P_{li} = 3R_iI_i^2$, $Q_{li} = 3X_iI_i^2$. A branch carries the sum of all loads <b>and losses</b> downstream.</p><p><b>Forward</b> (from the substation outwards): $V_{\text{node}} = V_{\text{upstream}} - V_{di}$. Compare with the previous round; repeat until the change is small.</p>` },
        { type: 'derive', title: String.raw`Worked example: $V_1 = 20.5$ kV; line 1–2: 8 km Raven, load 800 kW at $\cos\varphi = 0.9$ lagging; line 1–3: 12 km Pigeon ($r = 0.34$, $x = 0.36\ \Omega$/km), load 600 kW at $\cos\varphi = 0.95$ leading`, steps: [
          { kind: 'calc', label: 'Line impedances', from: String.raw`Z = l\,(r + jx)`, to: String.raw`Z_{12} = 8\cdot(0.54 + j\,0.38) = 4.32 + j\,3.04\ \Omega,\quad Z_{13} = 12\cdot(0.34 + j\,0.36) = 4.08 + j\,4.32\ \Omega`, why: 'Raven has r = 0.54, x = 0.38 Ω/km.' },
          { kind: 'calc', label: String.raw`Load 2 (lagging: $\sin\varphi > 0$)`, from: String.raw`S_2 = \frac{P_2}{\cos\varphi_2}`, to: String.raw`S_2 = \frac{800}{0.9} = 888.9\text{ kVA},\quad \sin\varphi_2 = +0.436`, why: String.raw`$\sin\varphi = \sqrt{1 - 0.9^2} = 0.436$; lagging loads consume $Q$.` },
          { kind: 'calc', label: String.raw`Load 3 (leading: $\sin\varphi < 0$)`, from: String.raw`S_3 = \frac{P_3}{\cos\varphi_3}`, to: String.raw`S_3 = \frac{600}{0.95} = 631.6\text{ kVA},\quad \sin\varphi_3 = -0.312`, why: String.raw`$\sqrt{1 - 0.95^2} = 0.312$; leading loads produce $Q$, so the sign is minus.` },
          { kind: 'calc', label: 'Backward, round 1: currents with 20 kV', from: String.raw`I = \frac{S}{\sqrt3\,V}`, to: String.raw`I_{12} = \frac{888.9}{\sqrt3\cdot 20} = 25.66\text{ A},\quad I_{13} = \frac{631.6}{\sqrt3\cdot 20} = 18.23\text{ A}`, why: 'Rated voltage at the load nodes in the first round. kVA over kV gives A.' },
          { kind: 'calc', label: 'Drop on line 1–2', from: String.raw`V_{d12} = \sqrt3\,I_{12}\,(R_{12}\cos\varphi_2 + X_{12}\sin\varphi_2)`, to: String.raw`V_{d12} = \sqrt3\cdot 25.66\cdot(4.32\cdot 0.9 + 3.04\cdot 0.436) = \sqrt3\cdot 25.66\cdot 5.213 = 231.7\text{ V}`, why: 'The quick formula from lesson 1, per branch.' },
          { kind: 'calc', label: String.raw`Drop on line 1–3 (leading: the $X$ term subtracts)`, from: String.raw`V_{d13} = \sqrt3\,I_{13}\,(R_{13}\cos\varphi_3 + X_{13}\sin\varphi_3)`, to: String.raw`V_{d13} = \sqrt3\cdot 18.23\cdot(4.08\cdot 0.95 - 4.32\cdot 0.312) = \sqrt3\cdot 18.23\cdot 2.527 = 79.8\text{ V}`, why: String.raw`$\sin\varphi_3 < 0$ makes the bracket small: the leading load needs less voltage drop.` },
          { kind: 'calc', label: 'Forward, round 1', from: String.raw`V_2 = V_1 - V_{d12},\quad V_3 = V_1 - V_{d13}`, to: String.raw`V_2 = 20.5 - 0.2317 = 20.268\text{ kV},\quad V_3 = 20.5 - 0.0798 = 20.420\text{ kV}`, why: 'Start from the known substation voltage and subtract each drop.' },
          { kind: 'calc', label: 'Backward, round 2: currents with the new voltages', from: String.raw`I = \frac{S}{\sqrt3\,V}`, to: String.raw`I_{12} = \frac{888.9}{\sqrt3\cdot 20.268} = 25.32\text{ A},\quad I_{13} = \frac{631.6}{\sqrt3\cdot 20.420} = 17.86\text{ A}`, why: 'A higher voltage needs slightly less current for the same power (constant-power loads).' },
          { kind: 'calc', label: 'Drops, round 2', from: String.raw`V_d = \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)`, to: String.raw`V_{d12} = \sqrt3\cdot 25.32\cdot 5.213 = 228.6\text{ V},\quad V_{d13} = \sqrt3\cdot 17.86\cdot 2.527 = 78.2\text{ V}`, why: 'The brackets (5.213 Ω and 2.527 Ω) are the same as in round 1; only the currents changed.' },
          { kind: 'calc', label: 'Forward, round 2', from: String.raw`V_2 = V_1 - V_{d12},\quad V_3 = V_1 - V_{d13}`, to: String.raw`V_2 = 20.5 - 0.2286 = 20.271\text{ kV},\quad V_3 = 20.5 - 0.0782 = 20.422\text{ kV}`, why: 'New node voltages.' },
          { kind: 'check', label: 'Converged?', from: String.raw`|V^{(2)} - V^{(1)}|`, to: String.raw`|20.271 - 20.268| = 0.003\text{ kV},\quad |20.422 - 20.420| = 0.002\text{ kV}\ \checkmark`, why: 'A few volts: stop. A third round gives the same digits (20.271 and 20.422 kV).' },
        ] },
        { type: 'guided', title: 'Your turn: two rounds of the sweep', problem: String.raw`Same layout, new data: $V_1 = 20.4$ kV; line 1–2: 12 km Raven ($r = 0.54$, $x = 0.38\ \Omega$/km), load 600 kW at $\cos\varphi = 0.85$ lagging; line 1–3: 6 km Raven, load 900 kW at $\cos\varphi = 0.95$ leading. Do two rounds.`, steps: [
          { prompt: 'Impedances and loads:', show: String.raw`$Z_{12} = 6.48 + j\,4.56\ \Omega$, $Z_{13} = 3.24 + j\,2.28\ \Omega$; $S_2 = 600/0.85 = 705.9$ kVA, $\sin\varphi_2 = +0.527$; $S_3 = 900/0.95 = 947.4$ kVA, $\sin\varphi_3 = -0.312$.`, why: 'Exactly as in the worked example.' },
          { prompt: String.raw`Round 1: $I_{12}$ in A (with 20 kV):`, ask: { kind: 'numeric', answer: '20.38', tol: 0.005, label: 'I12 =' }, hint: String.raw`$I_{12} = \frac{705.9}{\sqrt3\cdot 20}$.`, reveal: String.raw`$I_{12} = 20.38$ A (and $I_{13} = \frac{947.4}{\sqrt3\cdot 20} = 27.35$ A).` },
          { prompt: String.raw`Round 1: $V_{d12}$ in V:`, ask: { kind: 'numeric', answer: '279.2', tol: 0.005, label: 'Vd12 =' }, hint: String.raw`Bracket: $6.48\cdot 0.85 + 4.56\cdot 0.527 = 5.508 + 2.402 = 7.910\ \Omega$.`, reveal: String.raw`$V_{d12} = \sqrt3\cdot 20.38\cdot 7.910 = 279.2$ V.` },
          { prompt: String.raw`Round 1: $V_{d13}$ in V:`, ask: { kind: 'numeric', answer: '112.1', tol: 0.005, label: 'Vd13 =' }, hint: String.raw`Leading, so subtract: $3.24\cdot 0.95 - 2.28\cdot 0.312 = 3.078 - 0.712 = 2.366\ \Omega$.`, reveal: String.raw`$V_{d13} = \sqrt3\cdot 27.35\cdot 2.366 = 112.1$ V.` },
          { prompt: String.raw`Forward, round 1: $V_2$ in kV (three decimals):`, ask: { kind: 'numeric', answer: '20.121', tol: 1e-4, label: 'V2 =' }, hint: String.raw`$V_2 = 20.4 - 0.2792$.`, reveal: String.raw`$V_2 = 20.121$ kV and $V_3 = 20.4 - 0.1121 = 20.288$ kV.` },
          { prompt: String.raw`Round 2: $I_{12}$ in A with $V_2 = 20.121$ kV:`, ask: { kind: 'numeric', answer: '20.25', tol: 0.003, label: 'I12 =' }, hint: String.raw`$I_{12} = \frac{705.9}{\sqrt3\cdot 20.121}$.`, reveal: String.raw`$I_{12} = 20.25$ A; $I_{13} = \frac{947.4}{\sqrt3\cdot 20.288} = 26.96$ A.` },
          { prompt: 'Round 2, drops and voltages:', show: String.raw`$V_{d12} = \sqrt3\cdot 20.25\cdot 7.910 = 277.5$ V, $V_{d13} = \sqrt3\cdot 26.96\cdot 2.366 = 110.5$ V, so $V_2 = 20.122$ kV and $V_3 = 20.290$ kV.`, why: 'The voltages changed by about 2 V from round 1: converged.' },
        ], finale: String.raw`Same rhythm as the worked example: currents, drops, voltages, and again with the new voltages. The leading load again had the small drop.` },
        { type: 'callout', kind: 'note', title: 'Longer feeders: add up everything downstream', html: String.raw`<p>When a branch feeds further branches, the power through it is the sum of everything downstream: all loads <b>and</b> all line losses. In the lecture example (300 kW at node 3, 400 kW at node 4 behind it, 600 kW at node 2) branch 3–4 carries 400 kW, branch 1–3 carries $300 + 400 + 2.67 = 702.7$ kW (2.67 kW lost on 3–4), and the first branch from the substation carries 1316.9 kW in round 1.</p>` },
        { type: 'quiz', question: String.raw`A chain feeder 1–2–3: load 500 kW at node 2 and 300 kW at node 3. The backward sweep gives 4 kW of losses on line 2–3. What active power flows through line 1–2 into node 2?`,
          choices: ['300 kW', '500 kW', '800 kW', '804 kW'], answer: 3,
          explain: String.raw`Line 1–2 carries everything beyond node 2: its own load 500 kW, load 3 (300 kW) and the 4 kW lost on line 2–3. Its own losses come on top only further up.` },
        { type: 'callout', kind: 'key', title: 'Voltage limits and voltage control', html: String.raw`<p><b>EN 50160.</b> LV ($U_n = 230$ V): 95 % of the 10-minute mean values within $U_n \pm 10\,\%$, all within $+10\,\%/-15\,\%$. MV: 99 % within $U_c \pm 10\,\%$ ($U_c$ = declared voltage), all within $+10\,\%/-15\,\%$.</p><p><b>Control.</b> The 110/20 kV main transformer has an <b>on-load tap changer</b> (OLTC) driven by an <b>AVC relay</b>: when the busbar voltage stays outside a dead band around the reference for longer than a delay, it steps the tap. MV/LV transformers have off-circuit taps. Plan so that at maximum load the furthest customer is just above the lower limit, and at minimum load the nearest just below the upper limit.</p>` },
        { type: 'callout', kind: 'note', title: 'Ferranti effect: lightly loaded cables', html: String.raw`<p>On a lightly loaded line or cable the only current is the charging current of its capacitance, $I_S \approx jV_S\,\omega C l$ (leading by $90^\circ$). Flowing through the inductance $j\omega L l$ it <b>raises</b> the voltage:</p>$$V_R = V_S - I_S\,j\omega L l = V_S + \omega^2 L C l^2\,V_S = V_S\,(1 + \omega^2 L C l^2)$$<p>($L$ and $C$ per km, $l$ in km.) A 20 km cable with $L = 0.35$ mH/km and $C = 0.3\ \mu$F/km gives $\omega^2LCl^2 = 0.0041$, a 0.4 % rise; a 200 km overhead line ($L = 1.0$ mH/km, $C = 11$ nF/km) rises 4.3 %. Cables produce more reactive power than the loads use, so cable networks need <b>shunt reactors</b>.</p>` },
        { type: 'quiz', question: 'At night a long 20 kV cable feeder is almost unloaded. Compared with the substation, the voltage at its far end is',
          choices: ['lower, because of the resistive drop', 'higher, because the capacitive charging current flows through the line inductance (Ferranti effect)', 'exactly equal, because no load current flows', 'zero'], answer: 1,
          explain: String.raw`$V_R = V_S(1 + \omega^2LCl^2) > V_S$: the leading charging current through the inductance raises the voltage, just like a capacitive load.` },
      ],
      lecture: [
        { say: 'You now know the drop on one line. A real feeder is a tree: here two branches leave the substation, each with its own load. The loads draw constant power, not constant current, so we need a method that solves the whole tree.', show: 1 },
        { say: 'What do we know? The substation voltage V 1, set by the tap changer, and the load powers P and Q, from the smart meters. Everything else must be calculated.', show: { type: 'board', title: 'Known and unknown', html: 'known: substation voltage V₁, load powers P and Q<br>unknown: node voltages and branch currents' } },
        { say: 'Our feeder: bus 1 at the substation, a lagging load at node 2, and a leading load at node 3.', write: String.raw`\text{node 2: lagging, } Q > 0 \qquad \text{node 3: leading, } Q < 0` },
        { say: 'The method has two sweeps. Backward, from the ends towards the substation: the currents I and the voltage drops V d. Forward, from the substation outwards: the new node voltages V.', show: { type: 'board', title: 'Two sweeps', html: 'backward: I = S / (√3 V), then V_d<br>forward: V = V_upstream − V_d<br>repeat until the change is small' } },
        { say: 'Here are the formulas. The current I i uses the voltage at the receiving end, V i, and in the first round you simply take the rated 20 kilovolts.',
          show: { type: 'board', title: 'Backward sweep', tex: String.raw`I_i = \frac{S_i}{\sqrt3\,V_i},\qquad V_{di} = \sqrt3\,I_i\,(R_i\cos\varphi_i + X_i\sin\varphi_i)`, html: 'round 1: $V_i = 20$ kV' } },
        { say: 'The worked example. First the line impedances Z 1 2 and Z 1 3: 8 kilometres of Raven and 12 kilometres of Pigeon.', clear: true, show: 3, step: 0 },
        { say: 'Load 2 is lagging: an apparent power S 2 of 888.9 kilovolt-amperes, and sin phi 2 is plus 0.436.', step: 1 },
        { say: 'Load 3 is leading: an apparent power S 3 of 631.6 kilovolt-amperes, and sin phi 3 is minus 0.312.', step: 2 },
        { say: 'Backward sweep, round 1: the currents I 1 2 and I 1 3, using 20 kilovolts at both nodes. 25.66 amps and 18.23 amps.', step: 3 },
        { say: 'The voltage drop V d 1 2 on line 1 to 2 is root 3 times the current I 1 2, times the bracket: the resistance R 1 2 times cos phi 2, plus the reactance X 1 2 times sin phi 2. It comes to 231.7 volts.', step: 4 },
        { say: 'On line 1 to 3 the load leads, so the reactance X 1 3 term subtracts: the voltage drop V d 1 3 is only 79.8 volts.', step: 5 },
        { say: 'Forward sweep: subtract each voltage drop from the substation voltage V 1, 20.5 kilovolts. Node 2 gets a voltage V 2 of 20.268, node 3 gets a voltage V 3 of 20.420 kilovolts.', step: 6 },
        { say: 'Round 2. The voltages V 2 and V 3 are above 20 kilovolts, so the same apparent power S needs a little less current I: 25.32 and 17.86 amps.', step: 7 },
        { say: 'The new voltage drops V d 1 2 and V d 1 3: 228.6 volts and 78.2 volts.', step: 8 },
        { say: 'Forward again: the voltages V 2 and V 3 are 20.271 and 20.422 kilovolts.', step: 9 },
        { say: 'Compare with round 1: changes of 3 volts and 2 volts. That is converged, so we stop.', step: 10 },
        { say: 'Your turn: the same feeder shape with new data. Two rounds.', clear: true, show: 4 },
        { say: 'Good. The leading load had the small voltage drop V d 1 3 again, and round 2 moved the node voltages V 2 and V 3 by only a couple of volts.' },
        { say: 'In longer feeders a branch carries everything downstream of it: the branch power P branch is the sum of the loads P loads, plus the losses P losses.',
          show: { type: 'board', title: 'Longer feeders', tex: String.raw`P_{\text{branch}} = \sum P_{\text{loads}} + \sum P_{\text{losses}}`, html: 'everything downstream of the branch' } },
        { say: 'Try it on a chain.', show: 6 },
        { say: 'Right: the power P 1 2 is 500 plus 300 plus the 4 kilowatts lost on line 2 to 3.', write: String.raw`P_{12} = 500 + 300 + 4 = 804\text{ kW}` },
        { say: 'Why do a few hundred volts matter? Because of the voltage limits in E N 50160, which keep the voltage U within plus or minus 10 percent of the nominal voltage U n, and the tap changer that holds the busbar voltage.', clear: true,
          show: { type: 'board', title: 'EN 50160', tex: String.raw`U = U_n \pm 10\,\%`, html: 'the tap changer (OLTC) holds the busbar voltage' } },
        { say: 'The planner’s rule: at maximum load the voltage of the furthest customer, U far, just above the lower limit U min; at minimum load the voltage of the nearest customer, U near, just below the upper limit U max.', write: String.raw`\text{max load: } U_{\text{far}} \gtrsim U_{\min}, \qquad \text{min load: } U_{\text{near}} \lesssim U_{\max}` },
        { say: 'One surprise at light load: a long cable raises the voltage. Its charging current I S flows through the line inductance L. This is the Ferranti effect. The voltage at the far end V R is equal to the sending-end voltage V S, times 1 plus the angular frequency omega squared times the inductance per kilometre L, times the capacitance per kilometre C, times the length l squared.',
          show: { type: 'board', title: 'Ferranti effect', tex: String.raw`V_R = V_S\,(1 + \omega^2 L C\,l^2)` } },
        { say: 'A 20 kilometre cable rises only 0.4 percent. A 200 kilometre overhead line rises 4.3 percent.', write: String.raw`20\text{ km cable: } +0.4\,\%, \qquad 200\text{ km line: } +4.3\,\%` },
        { say: 'A quick check.', show: 9 },
        { say: 'Yes: with almost no load, the far end of a cable sits higher than the substation.' },
        { say: 'To sum up: backward for the currents I i and the drops V d i, forward for the voltages V i, and repeat until nothing changes.', show: { type: 'board', title: 'Backward/forward sweep', tex: String.raw`I_i = \frac{S_i}{\sqrt3\,V_i},\quad V_{di} = \sqrt3\,I_i\,(R_i\cos\varphi_i + X_i\sin\varphi_i),\quad V = V_{\text{up}} - V_{di}` } },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'fault-current',
      title: 'Three-phase faults: Thévenin, referred impedances, parallel feeding',
      blocks: [
        { type: 'text', html: String.raw`<p>When a short circuit happens, breakers must interrupt the current, equipment must withstand it and the protection must detect it. So the planner needs the <b>fault current</b>. A three-phase fault keeps the network balanced, and Thévenin's theorem gives the current in one line.</p>` },
        { type: 'figure', svg: FIG_FAULT, caption: 'Exercise 5.3 layout: 110 kV source impedance, main transformer, substation bus 1 and a line to the fault point.' },
        { type: 'callout', kind: 'def', title: 'Three-phase fault by Thévenin', html: String.raw`<p>Seen from the fault point, the network is the pre-fault phase voltage behind the Thévenin impedance $Z_{th}$:</p>$$I_f = \frac{U/\sqrt3}{Z_{th} + Z_f}$$<p>(load currents neglected). Put every impedance on <b>one</b> voltage level, here 20 kV:</p><ul><li>110 kV impedance: $Z' = \left(\dfrac{20}{110}\right)^2 Z$.</li><li>Source given by its short-circuit current: $X = \dfrac{U/\sqrt3}{I_k}$ on its own level.</li><li>Transformer: $X_T = x_{pu}\,\dfrac{U^2}{S_N}$.</li><li>Line: $R = l\,r$, $X = l\,x$.</li></ul>` },
        { type: 'derive', title: String.raw`Worked example: source $R = 8\ \Omega$, $X = 30\ \Omega$ at 110 kV; 110/20 kV, 16 MVA, $x = 0.10$ pu; fault 6 km out on a line with $r = 0.27$, $x = 0.33\ \Omega$/km; 20.5 kV before the fault`, steps: [
          { kind: 'calc', label: 'Line to the fault', from: String.raw`R_l = l\,r,\quad X_l = l\,x`, to: String.raw`R_l = 6\cdot 0.27 = 1.62\ \Omega,\quad X_l = 6\cdot 0.33 = 1.98\ \Omega`, why: 'Only the 6 km between the substation and the fault count.' },
          { kind: 'calc', label: 'Transformer on the 20 kV side', from: String.raw`X_T = x_{pu}\,\frac{U^2}{S_N}`, to: String.raw`X_T = 0.10\cdot\frac{20^2}{16} = 2.50\ \Omega`, why: String.raw`Per unit times the base impedance $U^2/S_N$ of the 20 kV side.` },
          { kind: 'calc', label: 'Refer the 110 kV source to 20 kV', from: String.raw`Z' = \left(\frac{20}{110}\right)^2 Z = 0.03306\,Z`, to: String.raw`R'_s = 0.03306\cdot 8 = 0.264\ \Omega,\quad X'_s = 0.03306\cdot 30 = 0.992\ \Omega`, why: String.raw`An ohm on the 110 kV side is worth only $(20/110)^2 = 0.033\ \Omega$ seen from 20 kV.` },
          { kind: 'calc', label: 'Add in series', from: String.raw`Z_{th} = (R'_s + R_l) + j\,(X'_s + X_T + X_l)`, to: String.raw`Z_{th} = 1.884 + j\,5.472 = 5.787\angle 71.0^\circ\ \Omega`, why: String.raw`$0.264 + 1.62 = 1.884$; $0.992 + 2.50 + 1.98 = 5.472$; length $\sqrt{1.884^2 + 5.472^2} = 5.787$.` },
          { kind: 'calc', label: 'Phase voltage before the fault', from: String.raw`\frac{U}{\sqrt3}`, to: String.raw`\frac{20.5}{\sqrt3} = 11.836\text{ kV}`, why: 'The Thévenin source is the pre-fault phase voltage at the fault point.' },
          { kind: 'result', label: 'Fault current', from: String.raw`I_f = \frac{U/\sqrt3}{Z_{th}}`, to: String.raw`I_f = \frac{11.836\angle 0^\circ}{5.787\angle 71.0^\circ} = 2.045\angle -71.0^\circ\text{ kA}`, why: String.raw`$Z_f = 0$ (a bolted fault). Divide the lengths and subtract the angles: about 2 kA, lagging by $71^\circ$.` },
        ] },
        { type: 'derive', symbolic: true, title: 'Busbar voltage during the fault', colors: { Us: 1, U: 2, Zl: 3, Zt: 4, I: 7, s: 8 }, steps: [
          { kind: 'both', label: String.raw`Both sides $\times\sqrt3$`,
            from: String.raw`\frac{\T{Us-1}{U_{ss}}}{\sqrt3} = \T{Zl-1}{Z_l}\,\T{I-1}{I_f}`,
            to: String.raw`\T{Us-1}{U_{ss}} = \T{s-1}{\sqrt3}\,\T{Zl-1}{Z_l}\,\T{I-1}{I_f}`,
            why: String.raw`The fault point is at 0 V, so the busbar phase voltage is exactly the drop on the line between them, $Z_lI_f$. Times $\sqrt3$ gives the line-to-line voltage.` },
          { kind: 'sub', label: String.raw`Insert $I_f = \frac{U}{\sqrt3\,Z_{th}}$`,
            from: String.raw`\T{Us-1}{U_{ss}} = \T{s-1}{\sqrt3}\,\T{Zl-1}{Z_l}\,\T{I-1}{I_f}\qquad I_f = \T{I-2}{\frac{U}{\sqrt3\,Z_{th}}}`,
            to: String.raw`\T{Us-1}{U_{ss}} = \T{s-1}{\sqrt3}\,\T{Zl-1}{Z_l}\,\T{I-2}{\frac{U}{\sqrt3\,Z_{th}}}`,
            arrows: { 'I-2': 'insert I_f' },
            why: String.raw`The fault current from Thévenin ($\frac{U/\sqrt3}{Z_{th}}$ written as one fraction).` },
          { kind: 'cancel', label: String.raw`$\frac{\sqrt3}{\sqrt3} = 1$`,
            from: String.raw`\T{Us-1}{U_{ss}} = \T{s-1}{\sqrt3}\,\T{Zl-1}{Z_l}\,\frac{\T{U-1}{U}}{\T{s-2}{\sqrt3}\,\T{Zt-1}{Z_{th}}}`,
            to: String.raw`\T{Us-1}{U_{ss}} = \frac{\T{Zl-1}{Z_l}}{\T{Zt-1}{Z_{th}}}\,\T{U-1}{U}`,
            why: String.raw`The $\sqrt3$'s cancel and a voltage divider is left: the busbar keeps the fraction $|Z_l|/|Z_{th}|$ of the pre-fault voltage (use magnitudes).` },
        ] },
        { type: 'derive', title: 'With numbers (same network)',
          given: String.raw`\T{Zl-0}{|Z_l|} = |1.62 + j\,1.98| = 2.558\ \Omega,\quad \T{Zt-0}{|Z_{th}|} = 5.787\ \Omega,\quad \T{U-0}{U} = 20.5\text{ kV}`,
          colors: { Us: 1, U: 2, Zl: 3, Zt: 4 }, steps: [
          { kind: 'sub', label: 'Values into the divider',
            from: String.raw`U_{ss} = \frac{\T{Zl-x}{|Z_l|}}{\T{Zt-x}{|Z_{th}|}}\,\T{U-x}{U}\qquad \T{Zl-1}{2.558},\ \T{Zt-1}{5.787},\ \T{U-1}{20.5}`,
            to: String.raw`U_{ss} = \frac{\T{Zl-1}{2.558}}{\T{Zt-1}{5.787}}\cdot\T{U-1}{20.5}`,
            arrows: { 'Zl-1': '|Z_l|', 'Zt-1': '|Z_th|', 'U-1': 'U' },
            why: String.raw`$|Z_l| = \sqrt{1.62^2 + 1.98^2} = 2.558\ \Omega$.` },
          { kind: 'calc', label: String.raw`$2.558 \div 5.787 = 0.4421$`, to: String.raw`U_{ss} = 0.4421\cdot 20.5 = 9.06\text{ kV}`, why: 'The busbar collapses to 44 % of normal: every other feeder on this bus sees a deep dip until the fault is cleared.' },
          { kind: 'check', label: String.raw`Same value from $\sqrt3\,|Z_l|\,|I_f|$`, from: String.raw`U_{ss} = \sqrt3\,|Z_l|\,|I_f|`, to: String.raw`\sqrt3\cdot 2.558\cdot 2.045 = 9.06\text{ kV}\ \checkmark`, why: 'The direct route (the drop on the line) agrees with the divider.' },
        ] },
        { type: 'guided', title: 'Your turn: fault current and busbar voltage', problem: String.raw`Same layout, new data: source $R = 12\ \Omega$, $X = 40\ \Omega$ at 110 kV; 110/20 kV, 20 MVA, $x = 0.11$ pu; three-phase fault 4 km out on a Pigeon line ($r = 0.34$, $x = 0.36\ \Omega$/km); 20.4 kV at the fault point before the fault.`, steps: [
          { prompt: String.raw`Transformer reactance on the 20 kV side, in Ω:`, ask: { kind: 'numeric', answer: '2.2', tol: 0.01, label: 'XT =' }, hint: String.raw`$X_T = 0.11\cdot\frac{20^2}{20}$.`, reveal: String.raw`$X_T = 0.11\cdot 20 = 2.20\ \Omega$.` },
          { prompt: String.raw`Source reactance referred to 20 kV, $X'_s$, in Ω:`, ask: { kind: 'numeric', answer: '1.322', tol: 0.01, label: "X's =" }, hint: String.raw`$(20/110)^2 = 0.03306$; multiply by 40 Ω.`, reveal: String.raw`$X'_s = 1.322\ \Omega$ (and $R'_s = 0.03306\cdot 12 = 0.397\ \Omega$).` },
          { prompt: 'The line:', show: String.raw`$R_l = 4\cdot 0.34 = 1.36\ \Omega$, $X_l = 4\cdot 0.36 = 1.44\ \Omega$.`, why: 'Only the 4 km up to the fault.' },
          { prompt: String.raw`$|Z_{th}|$ in Ω:`, ask: { kind: 'numeric', answer: '5.264', tol: 0.01, label: '|Zth| =' }, hint: String.raw`$R = 0.397 + 1.36 = 1.757$; $X = 1.322 + 2.20 + 1.44 = 4.962$.`, reveal: String.raw`$|Z_{th}| = \sqrt{1.757^2 + 4.962^2} = 5.264\ \Omega$.` },
          { prompt: String.raw`Fault current $I_f$ in kA:`, ask: { kind: 'numeric', answer: '2.237', tol: 0.01, label: 'If =' }, hint: String.raw`$\frac{20.4/\sqrt3}{5.264} = \frac{11.778}{5.264}$.`, reveal: String.raw`$I_f = 2.237$ kA.` },
          { prompt: String.raw`Busbar voltage during the fault, $U_{ss}$ in kV:`, ask: { kind: 'numeric', answer: '7.676', tol: 0.01, label: 'Uss =' }, hint: String.raw`$|Z_l| = \sqrt{1.36^2 + 1.44^2} = 1.981\ \Omega$; $U_{ss} = \frac{|Z_l|}{|Z_{th}|}\,U$.`, reveal: String.raw`$U_{ss} = \frac{1.981}{5.264}\cdot 20.4 = 7.68$ kV.` },
        ], finale: String.raw`Refer, add, divide; then the divider for the busbar. The shorter line keeps less of the voltage at the busbar (38 % here).` },
        { type: 'figure', svg: FIG_PARALLEL, caption: 'Exercise 5.4 layout: two substations on the same 110 kV bus. Line 1 joins bus A to bus B; line 2 reaches bus B from the second substation through disconnector B.' },
        { type: 'callout', kind: 'key', title: 'Parallel feeding raises the fault level', html: String.raw`<p>Two transformers, or a back-feed through a closed disconnector, give the fault current <b>parallel paths</b>. Parallel impedances combine to less than either one, $Z_p = \dfrac{Z_1Z_2}{Z_1 + Z_2}$, so the fault current rises. Before feeding a network from two substations, check that breakers and cables can take the higher fault level. The 110 kV source reactance is shared by both paths, so it stays in series.</p>` },
        { type: 'derive', title: String.raw`Worked example: 110 kV with $I_k = 12$ kA; two 110/20 kV, 16 MVA transformers, $z_k = 8\,\%$ ($R \approx 0$); lines 8 km with $r = 0.20$, $x = 0.10\ \Omega$/km; 20 kV. Fault at bus A, disconnector B open, then closed`, steps: [
          { kind: 'calc', label: '110 kV source from its short-circuit current', from: String.raw`X_{110} = \frac{U/\sqrt3}{I_k}`, to: String.raw`X_{110} = \frac{110/\sqrt3}{12} = 5.292\ \Omega`, why: 'Purely reactive, on the 110 kV level: kV over kA gives Ω.' },
          { kind: 'calc', label: 'Refer it to 20 kV', from: String.raw`X_f = \left(\frac{20}{110}\right)^2 X_{110}`, to: String.raw`X_f = 0.03306\cdot 5.292 = 0.175\ \Omega`, why: 'Everything else is on the 20 kV level.' },
          { kind: 'calc', label: 'Each transformer', from: String.raw`X_T = z_k\,\frac{U^2}{S_N}`, to: String.raw`X_T = 0.08\cdot\frac{20^2}{16} = 2.00\ \Omega`, why: String.raw`$R_k \approx 0$, so $z_k$ is all reactance.` },
          { kind: 'calc', label: 'Each line', from: String.raw`Z_l = l\,(r + jx)`, to: String.raw`Z_l = 8\cdot(0.20 + j\,0.10) = 1.60 + j\,0.80\ \Omega`, why: 'Cable data: more resistance than reactance.' },
          { kind: 'calc', label: 'A, disconnector open: one path', from: String.raw`Z_{th} = jX_f + jX_T`, to: String.raw`Z_{th} = j\,0.175 + j\,2.00 = j\,2.175\ \Omega`, why: 'Only transformer 1 feeds bus A.' },
          { kind: 'calc', label: 'Fault current', from: String.raw`I_f = \frac{U/\sqrt3}{|Z_{th}|}`, to: String.raw`I_f = \frac{11.547}{2.175} = 5.31\text{ kA}`, why: String.raw`$20/\sqrt3 = 11.547$ kV.` },
          { kind: 'calc', label: 'A, disconnector closed: a second path T2 + line 2 + line 1', from: String.raw`Z_2 = jX_T + 2Z_l`, to: String.raw`Z_2 = j\,2.00 + 3.20 + j\,1.60 = 3.20 + j\,3.60 = 4.817\angle 48.37^\circ\ \Omega`, why: 'From bus A back to the 110 kV bus through line 1, the closed disconnector, line 2 and transformer 2.' },
          { kind: 'calc', label: 'In parallel with T1: product over sum', from: String.raw`Z_p = \frac{Z_1\,Z_2}{Z_1 + Z_2}`, to: String.raw`Z_p = \frac{2.00\angle 90^\circ\cdot 4.817\angle 48.37^\circ}{3.20 + j\,5.60} = \frac{9.634\angle 138.37^\circ}{6.450\angle 60.26^\circ}`,
            why: String.raw`$Z_1 = j\,2.00 = 2.00\angle 90^\circ$ (transformer 1). Top: multiply lengths, add angles. Bottom: $j\,2.00 + 3.20 + j\,3.60 = 3.20 + j\,5.60$.` },
          { kind: 'calc', label: 'Divide lengths, subtract angles', to: String.raw`Z_p = 1.494\angle 78.11^\circ = 0.308 + j\,1.462\ \Omega`, why: String.raw`$9.634 \div 6.450 = 1.494$ and $138.37^\circ - 60.26^\circ = 78.11^\circ$.` },
          { kind: 'calc', label: 'Add the common source', from: String.raw`Z_{th} = jX_f + Z_p`, to: String.raw`Z_{th} = 0.308 + j\,1.637 = 1.665\ \Omega`, why: 'The 110 kV reactance is shared by both paths: it stays in series.' },
          { kind: 'result', label: 'Fault current', from: String.raw`I_f = \frac{U/\sqrt3}{|Z_{th}|}`, to: String.raw`I_f = \frac{11.547}{1.665} = 6.93\text{ kA}`, why: 'Closing the disconnector raises the fault level at A from 5.31 to 6.93 kA (+31 %).' },
        ] },
        { type: 'guided', title: 'Your turn: the fault at bus B', problem: String.raw`Same two-substation network, new data: 110 kV $I_k = 10$ kA; transformers 20 MVA, $z_k = 10\,\%$; lines 6 km with $r = 0.25$, $x = 0.10\ \Omega$/km; 20 kV. The fault is at <b>bus B</b>: disconnector open, then closed.`, steps: [
          { prompt: String.raw`Source reactance referred to 20 kV, $X_f$, in Ω:`, ask: { kind: 'numeric', answer: '0.2099', tol: 0.01, label: 'Xf =' }, hint: String.raw`$X_{110} = \frac{110/\sqrt3}{10} = 6.351\ \Omega$, then times $(20/110)^2$.`, reveal: String.raw`$X_f = 0.03306\cdot 6.351 = 0.210\ \Omega$.` },
          { prompt: 'Transformer and line:', show: String.raw`$X_T = 0.10\cdot 20^2/20 = 2.00\ \Omega$; $Z_l = 6\cdot(0.25 + j\,0.10) = 1.50 + j\,0.60\ \Omega$.`, why: 'Same formulas as the worked example.' },
          { prompt: String.raw`Disconnector open: $|Z_{th}|$ in Ω:`, ask: { kind: 'numeric', answer: '3.185', tol: 0.01, label: '|Zth| =' }, hint: String.raw`One path to B: $jX_f + jX_T + Z_l = 1.50 + j\,(0.210 + 2.00 + 0.60)$.`, reveal: String.raw`$Z_{th} = 1.50 + j\,2.810$, $|Z_{th}| = 3.185\ \Omega$.` },
          { prompt: String.raw`Disconnector open: $I_f$ in kA:`, ask: { kind: 'numeric', answer: '3.625', tol: 0.01, label: 'If =' }, hint: String.raw`$11.547 / 3.185$.`, reveal: String.raw`$I_f = 3.63$ kA.` },
          { prompt: String.raw`Disconnector closed: $|Z_{th}|$ in Ω:`, ask: { kind: 'numeric', answer: '1.686', tol: 0.01, label: '|Zth| =' }, hint: String.raw`Two equal paths $jX_T + Z_l = 1.50 + j\,2.60$ in parallel: $\frac{Z\cdot Z}{Z + Z} = \frac Z2 = 0.75 + j\,1.30$. Then add $jX_f$.`, reveal: String.raw`$Z_{th} = 0.75 + j\,1.510$, $|Z_{th}| = 1.686\ \Omega$.` },
          { prompt: String.raw`Disconnector closed: $I_f$ in kA:`, ask: { kind: 'numeric', answer: '6.849', tol: 0.01, label: 'If =' }, hint: String.raw`$11.547 / 1.686$.`, reveal: String.raw`$I_f = 6.85$ kA, almost twice the open case.` },
        ], finale: String.raw`Two equal parallel paths halve the impedance; the shared source reactance stays in series. That is why closing the disconnector nearly doubles the fault current at B.` },
        { type: 'callout', kind: 'def', title: 'Line–line and earth faults', html: String.raw`<p><b>Line–line fault:</b> positive and negative sequence networks in series, $|I_f| = \dfrac{\sqrt3\,V_p}{|Z_1 + Z_2 + Z_f|}$. With $Z_2 = Z_1$ and $Z_f = 0$: $I_{LL} = \dfrac{\sqrt3}{2}\,I_{3ph} \approx 0.87\,I_{3ph}$.</p><p><b>Earth faults in isolated (unearthed) MV networks:</b> there is no metallic return, so the current closes through the phase-to-earth capacitances of the whole galvanically connected network. For a solid fault ($R_f = 0$): $I_f \approx 3\omega C_0\,U_{\text{phase}}$, a few tens of amperes, almost independent of the fault location. Example: $C_0 = 4\ \mu$F per phase at 20 kV gives $3\cdot 314\cdot 4\cdot 10^{-6}\cdot 11\,547 = 43.5$ A. <b>Compensated</b> networks put an arc-suppression coil in the neutral, tuned to cancel most of that capacitive current, so arcs extinguish themselves.</p>` },
        { type: 'quiz', question: String.raw`The three-phase fault current at a point is 2.045 kA. Assuming $Z_2 = Z_1$, what is the line–line fault current there?`,
          choices: ['1.02 kA', '1.77 kA', '2.05 kA', '3.54 kA'], answer: 1,
          explain: String.raw`$I_{LL} = \frac{\sqrt3}{2}\cdot 2.045 = 1.77$ kA.` },
      ],
      lecture: [
        { say: 'A short circuit is the worst moment in a network’s life. Breakers must interrupt the current, cables must survive it, and the protection must see it. So we need the fault current I f, and Thevenin gives it.',
          show: { type: 'board', title: 'Today', tex: String.raw`I_f = \frac{20.5\text{ kV}/\sqrt3}{5.787\ \Omega} = 2.045\text{ kA}` } },
        { say: 'Our network: the 110 kilovolt grid with its impedance R s plus j X s, the main transformer, the busbar, and a line with a three-phase fault some kilometres out.', clear: true, show: 1 },
        { say: 'Seen from the fault, the whole network is the pre-fault phase voltage, U over root 3, behind one impedance, the Thevenin impedance Z t h. The fault current I f is the pre-fault phase voltage U over root 3, divided by the Thevenin impedance Z t h.', show: { type: 'board', title: 'Thevenin', tex: String.raw`I_f = \frac{U/\sqrt3}{Z_{th} + Z_f}` } },
        { say: 'All impedances must be on one voltage level. 110 kilovolt ohms scale by 20 over 110 squared: an impedance Z becomes Z dash. A source reactance X can be given by its short-circuit current I k, and a transformer reactance X T by its per-unit reactance x p u.',
          show: { type: 'board', title: 'One voltage level: 20 kV', tex: String.raw`Z' = \left(\frac{20}{110}\right)^2 Z,\qquad X = \frac{U/\sqrt3}{I_k},\qquad X_T = x_{pu}\,\frac{U^2}{S_N}` } },
        { say: 'The worked example. First the line to the fault, the line resistance R l plus j times the line reactance X l: 1.62 plus j 1.98 ohms.', clear: true, show: 3, step: 0 },
        { say: 'The transformer reactance X T on the 20 kilovolt side: 0.1 times 20 squared over 16, which is 2.5 ohms.', step: 1 },
        { say: 'The 110 kilovolt source referred to 20 kilovolts: multiply by 20 over 110 squared, about 0.033. The source resistance R s, 8 ohms, becomes 0.264, and the source reactance X s, 30 ohms, becomes 0.992.', step: 2 },
        { say: 'All in series: the Thevenin impedance Z t h is 1.884 plus j 5.472, which is 5.787 ohms at 71 degrees.', step: 3 },
        { say: 'The phase voltage before the fault, U over root 3: 20.5 over root 3, which is 11.84 kilovolts.', step: 4 },
        { say: 'Divide: the fault current I f is 2.045 kiloamps, lagging by 71 degrees.', step: 5 },
        { say: 'What happens at the busbar during the fault? The fault point is at zero volts, so the busbar voltage U s s is just the drop on the line, the line impedance Z l times the fault current I f. Times root 3 for line-to-line.', clear: true, show: 4, step: 0 },
        { say: 'Put in the fault current I f from Thevenin.', step: 1, moves: { 'I-2': 'The voltage U over root 3 times the Thevenin impedance Z t h slides in where the fault current I f was.' } },
        { say: 'The root 3 factors cancel. What is left is a voltage divider: the line impedance Z l divided by the Thevenin impedance Z t h, times the voltage U.', step: 2 },
        { say: 'With numbers: a line impedance Z l of 2.558 ohms, a Thevenin impedance Z t h of 5.787 ohms, and a voltage U of 20.5 kilovolts.', show: 5, step: 0, moves: { 'Zl-1': '2.558 ohms, the line impedance Z l, goes on top.', 'Zt-1': '5.787 ohms, the Thevenin impedance Z t h, underneath.', 'U-1': 'And 20.5 kilovolts for the voltage U.' } },
        { say: 'The busbar voltage U s s drops to 44 percent: 9.06 kilovolts. Every other feeder on this bus sees that dip.', step: 1 },
        { say: 'Check with root 3 times the line impedance Z l times the fault current I f: 9.06 again.', step: 2 },
        { say: 'Your turn: a stronger transformer and a shorter line.', clear: true, show: 6 },
        { say: 'Good: refer, add, divide, and the divider for the busbar voltage U s s.' },
        { say: 'Now two substations. The 20 kilovolt network can be fed from both when the disconnector at B is closed.', clear: true, show: 7 },
        { say: 'Parallel paths combine as product over sum: the parallel impedance Z p is the impedance Z 1 times the impedance Z 2, divided by the impedance Z 1 plus the impedance Z 2, which is smaller than either. So the fault current I f grows. The 110 kilovolt source stays in series with both.',
          show: { type: 'board', title: 'Parallel paths', tex: String.raw`Z_p = \frac{Z_1 Z_2}{Z_1 + Z_2}` } },
        { say: 'The worked example. The 110 kilovolt source reactance X 110 from its 12 kiloamp short-circuit current I k: 110 over root 3, over 12, is 5.29 ohms.', clear: true, show: 9, step: 0 },
        { say: 'Referred to 20 kilovolts, the source reactance X f is 0.175 ohms.', step: 1 },
        { say: 'Each transformer reactance X T: 0.08 times 20 squared over 16, which is 2 ohms.', step: 2 },
        { say: 'Each line impedance Z l: 1.6 plus j 0.8 ohms.', step: 3 },
        { say: 'Fault at A with the disconnector open: only transformer 1 feeds it. The Thevenin impedance Z t h is j 2.175 ohms.', step: 4 },
        { say: 'The fault current I f is 11.55 kilovolts over 2.175 ohms: 5.31 kiloamps.', step: 5 },
        { say: 'Close the disconnector. Now a second path reaches A: transformer 2, line 2 and line 1. The impedance of that path, Z 2, is 3.2 plus j 3.6 ohms.', step: 6 },
        { say: 'Transformer 1, with impedance Z 1, and this path, with impedance Z 2, are in parallel: product over sum. On top, multiply the lengths and add the angles.', step: 7 },
        { say: 'Divide the lengths and subtract the angles: the parallel impedance Z p is 1.494 ohms at 78 degrees, or 0.308 plus j 1.462.', step: 8 },
        { say: 'Add the shared source reactance X f: the Thevenin impedance Z t h is 1.665 ohms.', step: 9 },
        { say: 'The fault current I f rises to 6.93 kiloamps, 31 percent more.', step: 10 },
        { say: 'Your turn: the fault at bus B, with the disconnector open and closed.', clear: true, show: 10 },
        { say: 'Right: two equal paths in parallel halve the path impedance, so the fault current I f almost doubled.' },
        { say: 'Faults are not always three-phase. A line-to-line fault gives a current I L L of root 3 over 2 times the three-phase current I 3 p h.', clear: true,
          show: { type: 'board', title: 'Line-to-line fault', tex: String.raw`I_{LL} = \frac{\sqrt3}{2}\,I_{3ph} \approx 0.87\,I_{3ph}` } },
        { say: 'An earth fault in an isolated network is tiny by comparison: it closes through the line capacitances. The fault current I f is 3 times the angular frequency omega, times the earth capacitance C 0 of one phase, times the phase voltage U phase: with 4 microfarads per phase at 20 kilovolts, about 43.5 amps.',
          write: String.raw`I_f \approx 3\omega C_0\,U_{\text{phase}} = 3\cdot 314\cdot 4\,\mu\text{F}\cdot 11.55\text{ kV} \approx 43.5\text{ A}` },
        { say: 'A quick check.', show: 12 },
        { say: 'Yes: the line-to-line fault current I L L is root 3 over 2 times 2.045, which is 1.77 kiloamps.', write: String.raw`I_{LL} = \tfrac{\sqrt3}{2}\cdot 2.045 \approx 1.77\text{ kA}` },
        { say: 'To sum up: one voltage level, add the impedances, and divide the phase voltage U over root 3 by the Thevenin impedance Z t h.', show: { type: 'board', title: 'Fault currents', tex: String.raw`I_f = \frac{U/\sqrt3}{Z_{th}},\quad I_{LL} = \frac{\sqrt3}{2}\,I_f,\quad U_{ss} = \frac{|Z_l|}{|Z_{th}|}\,U` } },
      ],
    },
  ],
  matlab: [],
  assignIntro: String.raw`<p>Problems 1–4 follow Exercises 5.1–5.4 with new data, so you can then solve the real exercises. Problem 5 is an exam-style problem that combines the voltage drop, the transfer limit and the fault calculation. Round intermediate results to at least four significant figures.</p>`,
  assignments: [
    {
      id: 'a1',
      title: 'Problem 1 — Voltage at A through a transformer (Exercise 5.1 type)',
      difficulty: 'core',
      examples: ['transformer-feeder', 'voltage-drop'],
      statement: String.raw`<p>Point A is on the 20 kV side of a transformer: $S_N = 31.5$ MVA, $U_{N1}/U_{N2} = 20/110$ kV, $z_k = 10\,\%$, $r_k = 0.8\,\%$. From its 110 kV side a 30 km line ($r = 0.12\ \Omega$/km, $x = 0.40\ \Omega$/km) runs to point B, where $U_B = 110\angle 0^\circ$ kV and a load takes $P = 25$ MW at $\cos\varphi = 0.9$ <b>capacitive</b>. Calculate the voltage at A exactly with phasors and with the quick formula $\Delta U \approx \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$, and compare.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Total series impedance $|Z|$ from A to B, referred to the 110 kV side, in Ω`, kind: 'numeric', answer: '50.73', tol: 0.01,
          hints: ['Transformer and line are in series; put both on the 110 kV side, where the line is.', String.raw`$Z_m = z_k\,U_{N2}^2/S_N$, $R_m = r_k\,U_{N2}^2/S_N$, $X_m = \sqrt{Z_m^2 - R_m^2}$; line $R_j = l\,r$, $X_j = l\,x$.`, String.raw`$U_{N2}^2/S_N = 110^2/31.5 = 384.1\ \Omega$, so $Z_m = 38.41\ \Omega$ and $R_m = 3.073\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$\frac{U_{N2}^2}{S_N} = \frac{110^2}{31.5} = 384.13\ \Omega$; $Z_m = 0.10\cdot 384.13 = 38.41\ \Omega$, $R_m = 0.008\cdot 384.13 = 3.073\ \Omega$`, why: 'Rating-plate percentages times the base impedance of the 110 kV side.' },
            { do: String.raw`$X_m = \sqrt{38.41^2 - 3.073^2} = 38.29\ \Omega$`, why: String.raw`$Z_m$ is the hypotenuse of $R_m$ and $X_m$.` },
            { do: String.raw`$R_j = 30\cdot 0.12 = 3.60\ \Omega$, $X_j = 30\cdot 0.40 = 12.0\ \Omega$`, why: 'Per-km values times the length.' },
            { do: String.raw`$Z = (3.073 + 3.60) + j\,(38.29 + 12.0) = 6.673 + j\,50.29 = 50.73\angle 82.44^\circ\ \Omega$`, why: 'Series impedances add; the length by Pythagoras.' },
          ] },
        { label: '(b)', prompt: String.raw`Magnitude of the load current $|I|$ in A`, kind: 'numeric', answer: '145.8', tol: 0.01,
          hints: [String.raw`$|I| = \frac{|S|}{\sqrt3\,U_B}$.`, String.raw`$|S| = P/\cos\varphi$.`, String.raw`$|S| = 25/0.9 = 27.78$ MVA and $\sqrt3\cdot 110 = 190.5$ kV.`],
          walkthrough: [
            { do: String.raw`$|S| = \frac{25}{0.9} = 27.78$ MVA, $Q = -25\tan(\arccos 0.9) = -12.11$ MVAr`, why: 'Capacitive load: Q is negative.' },
            { do: String.raw`$|I| = \frac{27.78}{\sqrt3\cdot 110}$ kA $= 0.1458$ kA $= 145.8$ A`, why: 'MVA over kV gives kA.' },
            { do: String.raw`$I = \frac{S^*}{\sqrt3\,U_B^*} = \frac{25 + j\,12.11}{190.53} = 145.8\angle 25.84^\circ$ A`, why: 'The current leads by $\arccos 0.9 = 25.84^\circ$; needed in (c).' },
          ] },
        { label: '(c)', prompt: String.raw`Exact voltage at A on the 20 kV side, line-to-line, $U_A$ in kV`, kind: 'numeric', answer: '19.396', tol: 0.002,
          hints: [String.raw`Same recipe as the worked example: $\frac{U'_A}{\sqrt3} = \frac{U_B}{\sqrt3} + ZI$ on the 110 kV side, then the turns ratio.`, String.raw`$ZI$ in polar form: multiply the lengths, add the angles; then go back to rectangular to add it to $U_B/\sqrt3 = 63.509$ kV.`, String.raw`$ZI = 50.73\angle 82.44^\circ\cdot 0.1458\angle 25.84^\circ = 7.396\angle 108.28^\circ$ kV.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We work per phase on the 110 kV side with the leading current from (b), add the drop $ZI$ to $U_B/\sqrt3$, and convert back with the turns ratio.</p>` },
            { type: 'derive', steps: [
              { kind: 'calc', label: String.raw`Drop per phase: multiply lengths, add angles`, from: String.raw`Z\,I = 50.73\angle 82.44^\circ\cdot 0.1458\angle 25.84^\circ\text{ kV}`, to: String.raw`Z\,I = 7.396\angle 108.28^\circ\text{ kV} = -2.320 + j\,7.023\text{ kV}`, why: String.raw`$50.73\cdot 0.1458 = 7.396$, $82.44^\circ + 25.84^\circ = 108.28^\circ$; $7.396\cos 108.28^\circ = -2.320$, $7.396\sin 108.28^\circ = 7.023$.` },
              { kind: 'calc', label: String.raw`Exact: $\frac{U'_A}{\sqrt3} = \frac{U_B}{\sqrt3} + ZI$`, from: String.raw`\frac{U'_A}{\sqrt3} = \frac{110}{\sqrt3} + (-2.320 + j\,7.023)`, to: String.raw`\frac{U'_A}{\sqrt3} = 61.188 + j\,7.023 = 61.590\angle 6.55^\circ\text{ kV}`, why: String.raw`$63.509 - 2.320 = 61.188$; length $\sqrt{61.188^2 + 7.023^2} = 61.590$.` },
              { kind: 'calc', label: 'Line-to-line', from: String.raw`U'_A = \sqrt3\cdot 61.590`, to: String.raw`U'_A = 106.68\text{ kV}`, why: 'Below 110 kV: the leading current lifts the voltage towards B.' },
              { kind: 'result', label: 'Back to the 20 kV side', from: String.raw`U_A = U'_A\cdot\frac{20}{110}`, to: String.raw`U_A = 106.68\cdot\frac{20}{110} = 19.40\text{ kV}`, why: 'Voltages scale with the turns ratio.' },
            ] },
          ] },
        { label: '(d)', prompt: String.raw`Quick formula: $\Delta U = \sqrt3\,|I|\,(R\cos\varphi + X\sin\varphi)$ on the 110 kV side, in kV (negative means a rise from A to B)`, kind: 'numeric', answer: '-4.019', tol: 0.01,
          hints: [String.raw`Capacitive: $\sin\varphi$ is negative.`, String.raw`$\sin\varphi = -\sqrt{1 - 0.9^2} = -0.4359$; use $R = 6.673\ \Omega$, $X = 50.29\ \Omega$ from (a).`, String.raw`$R\cos\varphi + X\sin\varphi = 6.006 - 21.92 = -15.92\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$\cos\varphi = 0.9$, $\sin\varphi = -0.4359$`, why: 'A leading load has a negative sine in the quick formula.' },
            { do: String.raw`$R\cos\varphi + X\sin\varphi = 6.673\cdot 0.9 + 50.29\cdot(-0.4359) = 6.006 - 21.92 = -15.92\ \Omega$`, why: 'The large reactance term wins and turns the bracket negative.' },
            { do: String.raw`$\Delta U = \sqrt3\cdot 145.8\cdot(-15.92) = -4019$ V $= -4.02$ kV`, why: 'Line-to-line drop on the 110 kV side; negative = the voltage rises towards B.' },
          ] },
        { label: '(e)', prompt: String.raw`Quick $U_A$ on the 20 kV side, in kV`, kind: 'numeric', answer: '19.269', tol: 0.002,
          hints: [String.raw`$U'_A \approx U_B + \Delta U$.`, 'Then convert with 20/110.', String.raw`$U'_A \approx 110 - 4.019 = 105.98$ kV.`],
          walkthrough: [
            { do: String.raw`$U'_A \approx 110 + (-4.019) = 105.98$ kV`, why: 'A is upstream: add the drop.' },
            { do: String.raw`$U_A \approx 105.98\cdot\frac{20}{110} = 19.27$ kV`, why: 'Turns ratio back to the 20 kV side.' },
            { do: String.raw`Exact 19.40 kV against quick 19.27 kV: 0.65 % apart`, why: String.raw`With $X/R \approx 7.5$ and a large leading current the perpendicular part of the drop is not negligible.` },
          ] },
        { label: '(f)', prompt: String.raw`Why is $U_A$ below 20 kV although $U_B$ is exactly the nominal 110 kV?`, kind: 'choice',
          choices: ['Because of the resistive losses in the transformer', 'Because the leading (capacitive) current through the large reactance raises the voltage from A towards B, so A is lower than B (referred)', 'Because the quick formula is inaccurate', 'Because the turns ratio is not exactly 20/110'], answer: 1,
          hints: [String.raw`Look at the sign of $\Delta U$ in (d).`, String.raw`$\Delta U < 0$ means $U'_A < U_B$.`],
          solution: String.raw`The current leads, so $X\sin\varphi < 0$ dominates the drop: the voltage rises from A to B. Referred to 110 kV, A sits at 106.7 kV, which is 19.40 kV on the 20 kV side.` },
      ],
    },
    {
      id: 'a2',
      title: 'Problem 2 — Two-branch feeder, backward/forward sweep (Exercise 5.2 type)',
      difficulty: 'core',
      examples: ['sweep'],
      statement: String.raw`<p>Substation bus 1 is held at $V_1 = 20.8$ kV. Line 1–2 is 15 km of Raven ($r = 0.54$, $x = 0.38\ \Omega$/km) to a load of 1.2 MW at $\cos\varphi = 0.9$ lagging. Line 1–3 is 10 km of Pigeon ($r = 0.34$, $x = 0.36\ \Omega$/km) to a load of 1.0 MW at $\cos\varphi = 0.97$ leading. The loads are constant-power loads. Do two rounds of the backward/forward sweep, starting from 20 kV at the load nodes.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Round 1: current $I_{12}$ in A`, kind: 'numeric', answer: '38.49', tol: 0.003,
          hints: [String.raw`$I = \frac{S}{\sqrt3\,V}$ with the rated 20 kV in round 1.`, String.raw`$S_2 = P_2/\cos\varphi_2$.`, String.raw`$S_2 = 1200/0.9 = 1333.3$ kVA.`],
          walkthrough: [
            { do: String.raw`$S_2 = \frac{1200}{0.9} = 1333.3$ kVA`, why: 'Apparent power of load 2.' },
            { do: String.raw`$I_{12} = \frac{1333.3}{\sqrt3\cdot 20}$`, why: 'Round 1 uses the rated voltage at node 2.' },
            { do: String.raw`$I_{12} = 38.49$ A`, why: 'kVA over kV gives A.' },
          ] },
        { label: '(b)', prompt: String.raw`Round 1: voltage drop $V_{d12}$ in V`, kind: 'numeric', answer: '651.6', tol: 0.003,
          hints: [String.raw`$V_d = \sqrt3\,I\,(R\cos\varphi + X\sin\varphi)$.`, String.raw`$R_{12} = 8.10\ \Omega$, $X_{12} = 5.70\ \Omega$, $\sin\varphi_2 = +0.4359$.`, String.raw`Bracket: $8.10\cdot 0.9 + 5.70\cdot 0.4359 = 9.775\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$R_{12} = 15\cdot 0.54 = 8.10\ \Omega$, $X_{12} = 15\cdot 0.38 = 5.70\ \Omega$`, why: 'Line data.' },
            { do: String.raw`$R_{12}\cos\varphi_2 + X_{12}\sin\varphi_2 = 7.290 + 2.485 = 9.775\ \Omega$`, why: String.raw`Lagging: $\sin\varphi_2 = +0.4359$.` },
            { do: String.raw`$V_{d12} = \sqrt3\cdot 38.49\cdot 9.775 = 651.6$ V`, why: 'Quick drop formula.' },
          ] },
        { label: '(c)', prompt: String.raw`Round 1: voltage drop $V_{d13}$ in V`, kind: 'numeric', answer: '124.9', tol: 0.005,
          hints: ['Leading load: the X term subtracts.', String.raw`$S_3 = 1000/0.97 = 1030.9$ kVA, $I_{13} = 29.76$ A, $\sin\varphi_3 = -0.2431$.`, String.raw`Bracket: $3.40\cdot 0.97 - 3.60\cdot 0.2431 = 2.423\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$S_3 = \frac{1000}{0.97} = 1030.9$ kVA, $I_{13} = \frac{1030.9}{\sqrt3\cdot 20} = 29.76$ A`, why: 'Same as (a) for the other branch.' },
            { do: String.raw`$R_{13} = 3.40\ \Omega$, $X_{13} = 3.60\ \Omega$; $3.40\cdot 0.97 + 3.60\cdot(-0.2431) = 3.298 - 0.875 = 2.423\ \Omega$`, why: String.raw`Leading: $\sin\varphi_3 = -\sqrt{1 - 0.97^2} = -0.2431$.` },
            { do: String.raw`$V_{d13} = \sqrt3\cdot 29.76\cdot 2.423 = 124.9$ V`, why: 'The leading load gives a small drop.' },
          ] },
        { label: '(d)', prompt: String.raw`Round 2: current $I_{12}$ in A`, kind: 'numeric', answer: '38.21', tol: 0.003,
          hints: ['First the forward sweep of round 1 gives the new voltage at node 2.', String.raw`$V_2 = 20.8 - 0.6516 = 20.148$ kV.`, String.raw`$I_{12} = \frac{1333.3}{\sqrt3\cdot 20.148}$.`],
          walkthrough: [
            { do: String.raw`$V_2 = 20.8 - 0.6516 = 20.148$ kV (and $V_3 = 20.8 - 0.1249 = 20.675$ kV)`, why: 'Forward sweep of round 1.' },
            { do: String.raw`$I_{12} = \frac{1333.3}{\sqrt3\cdot 20.148}$`, why: 'Backward sweep of round 2 with the new voltage.' },
            { do: String.raw`$I_{12} = 38.21$ A`, why: 'Higher voltage, slightly smaller current for the same power.' },
          ] },
        { label: '(e)', prompt: String.raw`Round 2: node voltage $V_2$ in kV (three decimals)`, kind: 'numeric', answer: '20.1532', tol: 1e-4,
          hints: [String.raw`New drop with the round-2 current, same bracket $9.775\ \Omega$.`, String.raw`$V_{d12} = \sqrt3\cdot 38.21\cdot 9.775$.`, String.raw`$V_{d12} = 646.8$ V, then subtract it from 20.8 kV.`],
          walkthrough: [
            { do: String.raw`$V_{d12} = \sqrt3\cdot 38.21\cdot 9.775 = 646.8$ V`, why: 'Drop with the new current.' },
            { do: String.raw`$V_2 = 20.8 - 0.6468 = 20.153$ kV`, why: 'Forward sweep from the substation.' },
            { do: String.raw`Change from round 1: $20.153 - 20.148 = 0.005$ kV`, why: 'About 5 V: converged for practical purposes.' },
          ] },
        { label: '(f)', prompt: String.raw`Round 2: node voltage $V_3$ in kV (three decimals)`, kind: 'numeric', answer: '20.6792', tol: 1e-4,
          hints: [String.raw`Round-2 current with $V_3 = 20.675$ kV.`, String.raw`$I_{13} = \frac{1030.9}{\sqrt3\cdot 20.675} = 28.79$ A.`, String.raw`$V_{d13} = \sqrt3\cdot 28.79\cdot 2.423 = 120.8$ V.`],
          walkthrough: [
            { do: String.raw`$I_{13} = \frac{1030.9}{\sqrt3\cdot 20.675} = 28.79$ A`, why: 'Backward sweep, round 2.' },
            { do: String.raw`$V_{d13} = \sqrt3\cdot 28.79\cdot 2.423 = 120.8$ V`, why: 'Same bracket as round 1.' },
            { do: String.raw`$V_3 = 20.8 - 0.1208 = 20.679$ kV`, why: 'Forward sweep.' },
          ] },
      ],
    },
    {
      id: 'a3',
      title: 'Problem 3 — Three-phase fault on a feeder (Exercise 5.3 type)',
      difficulty: 'core',
      examples: ['fault-current'],
      statement: String.raw`<p>A 110 kV source with $R = 6\ \Omega$ and $X = 25\ \Omega$ (on the 110 kV level) feeds a 110/20 kV, 25 MVA transformer with $X = 0.12$ pu. A three-phase fault occurs 7 km from substation bus 1 on a Raven line ($r = 0.54$, $x = 0.38\ \Omega$/km). The voltage at the fault point before the fault is 20.6 kV; the fault impedance is zero. Work on the 20 kV level.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Transformer reactance on the 20 kV side, in Ω`, kind: 'numeric', answer: '1.92', tol: 0.01,
          hints: [String.raw`Per unit times the base impedance $U^2/S_N$.`, String.raw`$X_T = x_{pu}\,\frac{U^2}{S_N}$ with $U = 20$ kV.`, String.raw`$X_T = 0.12\cdot\frac{400}{25}$.`],
          walkthrough: [
            { do: String.raw`$\frac{U^2}{S_N} = \frac{20^2}{25} = 16\ \Omega$`, why: 'Base impedance of the 20 kV side.' },
            { do: String.raw`$X_T = 0.12\cdot 16$`, why: 'Per unit times base.' },
            { do: String.raw`$X_T = 1.92\ \Omega$`, why: 'Transformer reactance seen from 20 kV.' },
          ] },
        { label: '(b)', prompt: String.raw`Source reactance referred to 20 kV, $X'_s$, in Ω`, kind: 'numeric', answer: '0.8264', tol: 0.01,
          hints: ['An impedance moves between levels with the voltage ratio squared.', String.raw`$Z' = (20/110)^2\,Z$.`, String.raw`$(20/110)^2 = 0.03306$.`],
          walkthrough: [
            { do: String.raw`$\left(\frac{20}{110}\right)^2 = 0.03306$`, why: 'The referral factor.' },
            { do: String.raw`$X'_s = 0.03306\cdot 25 = 0.8264\ \Omega$`, why: 'Reactance on the 20 kV level.' },
            { do: String.raw`$R'_s = 0.03306\cdot 6 = 0.1983\ \Omega$`, why: 'Needed in (c).' },
          ] },
        { label: '(c)', prompt: String.raw`Thévenin impedance $|Z_{th}|$ seen from the fault, in Ω`, kind: 'numeric', answer: '6.712', tol: 0.01,
          hints: ['Source, transformer and 7 km of line are in series.', String.raw`$R_l = 7\cdot 0.54 = 3.78\ \Omega$, $X_l = 7\cdot 0.38 = 2.66\ \Omega$.`, String.raw`$R = 0.198 + 3.78 = 3.978\ \Omega$, $X = 0.826 + 1.92 + 2.66 = 5.406\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$R_l = 3.78\ \Omega$, $X_l = 2.66\ \Omega$`, why: 'Only the line up to the fault.' },
            { do: String.raw`$Z_{th} = (0.198 + 3.78) + j\,(0.826 + 1.92 + 2.66) = 3.978 + j\,5.406\ \Omega$`, why: 'Series impedances add.' },
            { do: String.raw`$|Z_{th}| = \sqrt{3.978^2 + 5.406^2} = 6.712\ \Omega$ (angle $53.65^\circ$)`, why: 'Pythagoras.' },
          ] },
        { label: '(d)', prompt: String.raw`Fault current $I_f$ in kA`, kind: 'numeric', answer: '1.772', tol: 0.01,
          hints: [String.raw`$I_f = \frac{U/\sqrt3}{|Z_{th}|}$.`, String.raw`$20.6/\sqrt3 = 11.893$ kV.`, String.raw`$I_f = 11.893/6.712$.`],
          walkthrough: [
            { do: String.raw`$\frac{U}{\sqrt3} = \frac{20.6}{\sqrt3} = 11.893$ kV`, why: 'Pre-fault phase voltage at the fault point.' },
            { do: String.raw`$I_f = \frac{11.893}{6.712}$`, why: String.raw`Thévenin with $Z_f = 0$.` },
            { do: String.raw`$I_f = 1.772$ kA (lagging by $53.65^\circ$)`, why: 'kV over Ω gives kA.' },
          ] },
        { label: '(e)', prompt: String.raw`Line-to-line voltage at substation bus 1 during the fault, $U_{ss}$ in kV`, kind: 'numeric', answer: '14.18', tol: 0.01,
          hints: ['The fault point is at 0 V, so the busbar voltage is the drop on the line.', String.raw`$U_{ss} = \frac{|Z_l|}{|Z_{th}|}\,U$ (or $\sqrt3\,|Z_l|\,|I_f|$).`, String.raw`$|Z_l| = \sqrt{3.78^2 + 2.66^2} = 4.622\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$|Z_l| = \sqrt{3.78^2 + 2.66^2} = 4.622\ \Omega$`, why: 'Impedance between the busbar and the fault.' },
            { do: String.raw`$U_{ss} = \frac{4.622}{6.712}\cdot 20.6 = 0.6886\cdot 20.6 = 14.18$ kV`, why: 'Voltage divider from the lesson.' },
            { do: String.raw`Check: $\sqrt3\cdot 4.622\cdot 1.772 = 14.18$ kV`, why: 'The drop on the line, line-to-line.' },
          ] },
      ],
    },
    {
      id: 'a4',
      title: 'Problem 4 — Fault level with two substations (Exercise 5.4 type)',
      difficulty: 'challenge',
      examples: ['fault-current'],
      statement: String.raw`<p>A 20 kV network is fed from two substations as in the lesson figure. The 110 kV network has a three-phase short-circuit current of 18 kA and is purely reactive; the 110 kV impedance between the substations is negligible. Each substation has a 110/20 kV, 31.5 MVA transformer with $z_k = 12\,\%$, $R_k \approx 0$. Line 1 (bus A to bus B) and line 2 (second substation to disconnector B) are both 12 km with $r = 0.16$, $x = 0.09\ \Omega$/km. The busbar voltages are 20 kV, the loading is small and the fault impedance is zero. Find the three-phase fault current:</p>`,
      parts: [
        { label: '(i)', prompt: 'at bus A, disconnector B open, in kA', kind: 'numeric', answer: '7.039', tol: 0.01,
          hints: [String.raw`Source reactance from $I_k$, referred to 20 kV, plus transformer 1.`, String.raw`$X_{110} = \frac{110/\sqrt3}{18} = 3.528\ \Omega$; $X_f = 0.03306\cdot 3.528 = 0.1166\ \Omega$; $X_T = 0.12\cdot 20^2/31.5$.`, String.raw`$X_T = 1.524\ \Omega$, so $Z_{th} = j\,1.640\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$X_{110} = \frac{110/\sqrt3}{18} = 3.528\ \Omega$, $X_f = \left(\frac{20}{110}\right)^2\cdot 3.528 = 0.1166\ \Omega$`, why: 'Source from its short-circuit current, then referred to 20 kV.' },
            { do: String.raw`$X_T = 0.12\cdot\frac{20^2}{31.5} = 1.524\ \Omega$`, why: 'Each transformer.' },
            { do: String.raw`$Z_{th} = j\,(0.1166 + 1.524) = j\,1.640\ \Omega$`, why: 'Only transformer 1 feeds A.' },
            { do: String.raw`$I_f = \frac{20/\sqrt3}{1.640} = \frac{11.547}{1.640} = 7.04$ kA`, why: 'Thévenin.' },
          ] },
        { label: '(ii)', prompt: 'at bus A, disconnector B closed, in kA', kind: 'numeric', answer: '8.439', tol: 0.01,
          hints: [String.raw`The second path from A: line 1, the disconnector, line 2, transformer 2. It is in parallel with transformer 1; $X_f$ stays in series.`, String.raw`$Z_l = 12\cdot(0.16 + j\,0.09) = 1.92 + j\,1.08\ \Omega$; $Z_2 = jX_T + 2Z_l = 3.84 + j\,3.684\ \Omega$.`, String.raw`$Z_p = \frac{j\,1.524\cdot(3.84 + j\,3.684)}{3.84 + j\,5.208}$; use polar form.`],
          walkthrough: [
            { do: String.raw`$Z_l = 1.92 + j\,1.08\ \Omega$; $Z_2 = j\,1.524 + 2(1.92 + j\,1.08) = 3.84 + j\,3.684 = 5.321\angle 43.81^\circ\ \Omega$`, why: 'Second path: T2 + line 2 + line 1.' },
            { do: String.raw`$Z_1 + Z_2 = 3.84 + j\,5.208 = 6.470\angle 53.60^\circ\ \Omega$`, why: String.raw`$Z_1 = j\,1.524$ (transformer 1).` },
            { do: String.raw`$Z_p = \frac{1.524\angle 90^\circ\cdot 5.321\angle 43.81^\circ}{6.470\angle 53.60^\circ} = 1.253\angle 80.22^\circ = 0.213 + j\,1.235\ \Omega$`, why: 'Product over sum: multiply/divide lengths, add/subtract angles.' },
            { do: String.raw`$Z_{th} = 0.213 + j\,(1.235 + 0.117) = 0.213 + j\,1.352$, $|Z_{th}| = 1.368\ \Omega$`, why: 'Add the shared source reactance.' },
            { do: String.raw`$I_f = \frac{11.547}{1.368} = 8.44$ kA`, why: 'Thévenin: 20 % more than with the disconnector open.' },
          ] },
        { label: '(iii)', prompt: 'at bus B, disconnector B open, in kA', kind: 'numeric', answer: '3.468', tol: 0.01,
          hints: ['Only one path: source, transformer 1, line 1.', String.raw`$Z_{th} = jX_f + jX_T + Z_l$.`, String.raw`$Z_{th} = 1.92 + j\,(0.117 + 1.524 + 1.08) = 1.92 + j\,2.720\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$Z_{th} = 1.92 + j\,(0.1166 + 1.524 + 1.08) = 1.92 + j\,2.720\ \Omega$`, why: 'Everything in series on the one path to B.' },
            { do: String.raw`$|Z_{th}| = \sqrt{1.92^2 + 2.720^2} = 3.330\ \Omega$`, why: 'Pythagoras.' },
            { do: String.raw`$I_f = \frac{11.547}{3.330} = 3.47$ kA`, why: 'The line impedance halves the fault level compared with bus A.' },
          ] },
        { label: '(iv)', prompt: 'at bus B, disconnector B closed, in kA', kind: 'numeric', answer: '6.741', tol: 0.01,
          hints: ['Two equal paths T + line meet at B.', String.raw`Equal impedances in parallel: $\frac{Z}{2}$.`, String.raw`$\frac{1.92 + j\,2.604}{2} = 0.96 + j\,1.302\ \Omega$, then add $j\,0.117$.`],
          walkthrough: [
            { do: String.raw`$jX_T + Z_l = 1.92 + j\,2.604\ \Omega$ for each path`, why: 'Transformer plus line, twice.' },
            { do: String.raw`$Z_p = \frac{1.92 + j\,2.604}{2} = 0.96 + j\,1.302\ \Omega$`, why: String.raw`$\frac{Z\cdot Z}{Z + Z} = \frac Z2$.` },
            { do: String.raw`$Z_{th} = 0.96 + j\,1.419$, $|Z_{th}| = 1.713\ \Omega$; $I_f = \frac{11.547}{1.713} = 6.74$ kA`, why: 'Add the shared source, then Thévenin: almost twice case (iii).' },
          ] },
      ],
    },
    {
      id: 'a5',
      title: 'Problem 5 — Capstone: one feeder, from planning to faults',
      difficulty: 'exam',
      examples: ['voltage-drop', 'transformer-feeder', 'fault-current'],
      statement: String.raw`<p>A 110/20 kV substation has one 20 MVA transformer with $x = 0.10$ pu ($R \approx 0$). The 110 kV network has a three-phase short-circuit current of 14 kA and is purely reactive. The 20 kV busbar is held at 20.6 kV. One feeder is 12 km of Raven ($r = 0.54$, $x = 0.38\ \Omega$/km) with its load at the far end.</p>`,
      parts: [
        { label: '(a)', prompt: String.raw`Largest load $P_{\max}$ in MW at $\cos\varphi = 0.95$ inductive, if the voltage drop may be at most 5 % of 20.6 kV (quick formula with $U = 20.6$ kV)`, kind: 'numeric', answer: '2.659', tol: 0.01,
          hints: [String.raw`Solve the quick formula $\Delta U = \frac{RP + XQ}{U}$ for $P$, with $Q = P\tan\varphi$.`, String.raw`$P_{\max} = \frac{\Delta U_{\max}\,U}{R + X\tan\varphi}$ with $R = 6.48\ \Omega$, $X = 4.56\ \Omega$.`, String.raw`$\Delta U_{\max} = 1.03$ kV, $\tan(\arccos 0.95) = 0.3287$.`],
          walkthrough: [
            { type: 'text', html: String.raw`<p>We put $Q = P\tan\varphi$ into the quick formula, set the drop to its limit and solve for $P$ one operation at a time. $R = 12\cdot 0.54 = 6.48\ \Omega$, $X = 12\cdot 0.38 = 4.56\ \Omega$, $\Delta U_{\max} = 0.05\cdot 20.6 = 1.03$ kV, $\tan(\arccos 0.95) = 0.3287$.</p>` },
            { type: 'derive', colors: { P: 5, n: 8 }, steps: [
              { kind: 'sub', label: 'Values into the quick formula', from: String.raw`\Delta U_{\max} = \frac{R\,P + X\,P\tan\varphi}{U}`, to: String.raw`1.03 = \frac{6.48\,\T{P-1}{P} + 4.56\cdot 0.3287\,\T{P-2}{P}}{20.6}`, why: String.raw`$Q = P\tan\varphi$; all known values in.` },
              { kind: 'factor', label: String.raw`Take out $P$`, to: String.raw`1.03 = \frac{\T{P-1}{P}\,\T{n-1}{(6.48 + 1.499)}}{\T{n-2}{20.6}}`, map: { 'P-2': 'P-1' }, arrows: { 'P-2': 'common factor' }, why: String.raw`$4.56\cdot 0.3287 = 1.499$.` },
              { kind: 'both', label: String.raw`Both sides $\times 20.6$`, to: String.raw`1.03\cdot\T{n-2}{20.6} = \T{P-1}{P}\,\T{n-1}{(6.48 + 1.499)}`, arrows: { 'n-2': '× 20.6 on both sides' }, why: 'Clears the denominator on the right.' },
              { kind: 'both', label: String.raw`Both sides $\div 7.979$`, to: String.raw`\frac{21.22}{\T{n-1}{7.979}} = \T{P-1}{P}`, arrows: { 'n-1': '÷ 7.979' }, why: String.raw`$1.03\cdot 20.6 = 21.22$ and $6.48 + 1.499 = 7.979$.` },
              { kind: 'result', label: String.raw`$21.22 \div 7.979$`, to: String.raw`P_{\max} = 2.659\text{ MW}`, why: 'kV · kV / Ω = MW.' },
            ] },
          ] },
        { label: '(b)', prompt: String.raw`Line active power losses at that load, in kW (current with $U = 20.6$ kV)`, kind: 'numeric', answer: '119.7', tol: 0.01,
          hints: [String.raw`$P_l = 3RI^2$.`, String.raw`$I = \frac{P}{\sqrt3\,U\cos\varphi}$.`, String.raw`$I = \frac{2.659}{\sqrt3\cdot 20.6\cdot 0.95}$ kA $= 78.45$ A.`],
          walkthrough: [
            { do: String.raw`$I = \frac{2.659}{\sqrt3\cdot 20.6\cdot 0.95}$ kA $= 78.45$ A`, why: String.raw`$P = \sqrt3\,UI\cos\varphi$ solved for $I$.` },
            { do: String.raw`$P_l = 3\cdot 6.48\cdot 78.45^2$ W`, why: 'Three phases, each with $RI^2$.' },
            { do: String.raw`$P_l = 119.7$ kW (4.5 % of the load)`, why: 'A long Raven feeder at its voltage limit loses a noticeable share.' },
          ] },
        { label: '(c)', prompt: String.raw`Thévenin impedance $|Z_{th}|$ seen from a three-phase fault at the feeder end (20 kV level), in Ω`, kind: 'numeric', answer: '9.328', tol: 0.01,
          hints: ['Source (from 14 kA, referred to 20 kV), transformer and the whole 12 km line in series.', String.raw`$X_{110} = \frac{110/\sqrt3}{14} = 4.536\ \Omega$, $X_f = 0.150\ \Omega$; $X_T = 0.10\cdot 20^2/20 = 2.00\ \Omega$.`, String.raw`$Z_{th} = 6.48 + j\,(0.150 + 2.00 + 4.56)$.`],
          walkthrough: [
            { do: String.raw`$X_{110} = \frac{110/\sqrt3}{14} = 4.536\ \Omega$, $X_f = 0.03306\cdot 4.536 = 0.150\ \Omega$`, why: 'Source from its short-circuit current, referred to 20 kV.' },
            { do: String.raw`$X_T = 0.10\cdot\frac{20^2}{20} = 2.00\ \Omega$`, why: 'Transformer on the 20 kV side.' },
            { do: String.raw`$Z_{th} = 6.48 + j\,6.710\ \Omega$, $|Z_{th}| = 9.328\ \Omega$`, why: 'Series sum; Pythagoras.' },
          ] },
        { label: '(d)', prompt: String.raw`Three-phase fault current at the feeder end, in kA, if the pre-fault voltage there is 20.4 kV`, kind: 'numeric', answer: '1.263', tol: 0.01,
          hints: [String.raw`$I_f = \frac{U/\sqrt3}{|Z_{th}|}$.`, String.raw`$20.4/\sqrt3 = 11.778$ kV.`, String.raw`$11.778 / 9.328$.`],
          walkthrough: [
            { do: String.raw`$\frac{20.4}{\sqrt3} = 11.778$ kV`, why: 'Pre-fault phase voltage at the fault point.' },
            { do: String.raw`$I_f = \frac{11.778}{9.328}$`, why: 'Thévenin, $Z_f = 0$.' },
            { do: String.raw`$I_f = 1.263$ kA`, why: 'kV over Ω gives kA.' },
          ] },
        { label: '(e)', prompt: String.raw`Line–line fault current at the same point ($Z_2 = Z_1$), in kA`, kind: 'numeric', answer: '1.093', tol: 0.01,
          hints: ['Compare with the three-phase fault.', String.raw`$I_{LL} = \frac{\sqrt3}{2}\,I_{3ph}$.`, String.raw`$0.866\cdot 1.263$.`],
          walkthrough: [
            { do: String.raw`$I_{LL} = \frac{\sqrt3\,V_p}{|Z_1 + Z_2|} = \frac{\sqrt3\,V_p}{2|Z_1|}$`, why: 'Positive and negative sequence networks in series, $Z_2 = Z_1$.' },
            { do: String.raw`$I_{LL} = \frac{\sqrt3}{2}\,I_{3ph}$`, why: String.raw`$I_{3ph} = V_p/|Z_1|$.` },
            { do: String.raw`$I_{LL} = 0.866\cdot 1.263 = 1.093$ kA`, why: 'Line–line faults give the smallest short-circuit current: important for protection settings.' },
          ] },
        { label: '(f)', prompt: String.raw`Busbar voltage (line-to-line) during the three-phase fault, in kV`, kind: 'numeric', answer: '17.33', tol: 0.01,
          hints: ['The busbar voltage is the drop on the line to the fault.', String.raw`$U_{ss} = \frac{|Z_l|}{|Z_{th}|}\,U$.`, String.raw`$|Z_l| = \sqrt{6.48^2 + 4.56^2} = 7.924\ \Omega$.`],
          walkthrough: [
            { do: String.raw`$|Z_l| = \sqrt{6.48^2 + 4.56^2} = 7.924\ \Omega$`, why: 'The whole feeder lies between the busbar and the fault.' },
            { do: String.raw`$U_{ss} = \frac{7.924}{9.328}\cdot 20.4 = 0.8495\cdot 20.4$`, why: 'Voltage divider.' },
            { do: String.raw`$U_{ss} = 17.33$ kV`, why: 'A fault at the end of a long feeder barely dips the busbar; the other feeders hardly notice.' },
          ] },
        { label: '(g)', prompt: 'Write a Live Script solution of (a)–(f): one sentence before each calculation saying what you do, then the maths. A MATLAB block may do the arithmetic.', kind: 'writeup' },
      ],
      writeup: true,
      solution: [
        { type: 'heading', content: 'Problem 5' },
        { type: 'text', content: 'We first find the largest load from the quick voltage-drop formula. With $Q = P\\tan\\varphi$ it reads $\\Delta U = P(R + X\\tan\\varphi)/U$, so' },
        { type: 'equation', content: String.raw`P_{\max} = \frac{\Delta U_{\max}\,U}{R + X\tan\varphi} = \frac{1.03\cdot 20.6}{6.48 + 4.56\cdot 0.3287} = 2.659\text{ MW}` },
        { type: 'text', content: 'We compute the current at that load and the series losses $P_l = 3RI^2$:' },
        { type: 'equation', content: String.raw`I = \frac{P}{\sqrt3\,U\cos\varphi} = 78.45\text{ A},\qquad P_l = 3\cdot 6.48\cdot 78.45^2 = 119.7\text{ kW}` },
        { type: 'text', content: 'For the fault we refer the source to 20 kV, add the transformer and the line, and apply Thévenin. The line–line current is $\\sqrt3/2$ of the three-phase current, and the busbar voltage follows from the voltage divider $|Z_l|/|Z_{th}|$.' },
        { type: 'code', content: "% (a) maximum load for a 5 % drop\nU = 20.6; R = 12*0.54; X = 12*0.38;\ntanphi = tan(acos(0.95));\ndUmax = 0.05*U;\nPmax = dUmax*U/(R + X*tanphi)\n% (b) line losses in kW\nI = Pmax/(sqrt(3)*U*0.95);\nPl = 3*R*I^2*1000\n% (c)-(f) three-phase fault at the feeder end\nXf = (20/110)^2*(110/sqrt(3)/14);\nXT = 0.10*20^2/20;\nZth = R + 1j*(Xf + XT + X);\nZthmag = abs(Zth)\nIf = 20.4/sqrt(3)/abs(Zth)\nILL = sqrt(3)/2*If\nUss = abs(R + 1j*X)/abs(Zth)*20.4" },
        { type: 'text', content: 'Results: $P_{\\max} = 2.66$ MW, $P_l = 120$ kW, $|Z_{th}| = 9.33\\ \\Omega$, $I_f = 1.26$ kA, $I_{LL} = 1.09$ kA and $U_{ss} = 17.3$ kV. The busbar barely dips because most of the fault impedance is the feeder itself.' },
      ],
    },
  ],
};
