// Electrical engineering course (EE.EES.300) — Lecture 4 / Exercise 4: symmetrical components and sequence networks.

const R = String.raw;

// One phasor arrow for the figures: centre (cx, cy), length r, angle in degrees, colour letter a/b/c/g.
const PH = (cx, cy, r, deg, c, label) => {
  const t = deg * Math.PI / 180, ux = Math.cos(t), uy = -Math.sin(t);
  const x = cx + r * ux, y = cy + r * uy, bx = x - 10 * ux, by = y - 10 * uy, px = -uy * 4.5, py = ux * 4.5;
  const f = (v) => v.toFixed(1);
  const lab = label ? `<text class="c${c}" x="${f(cx + (r + 13) * ux)}" y="${f(cy + (r + 13) * uy + 4)}" text-anchor="middle" style="font-size:13px">${label}</text>` : '';
  return `<path class="s${c}" style="stroke-width:2.4;fill:none" d="M${f(cx)} ${f(cy)} L${f(bx)} ${f(by)}"/><polygon class="f${c}" points="${f(x)},${f(y)} ${f(bx + px)},${f(by + py)} ${f(bx - px)},${f(by - py)}"/>${lab}`;
};

const FIG_SETS = `<svg viewBox="0 0 480 185" role="img" aria-label="Three balanced sets. Positive sequence: a at 0 degrees, b at minus 120, c at plus 120. Negative sequence: a at 0, b at plus 120, c at minus 120. Zero sequence: a, b and c equal and in phase.">
  <circle class="dot" cx="80" cy="85" r="3"/><circle class="dot" cx="240" cy="85" r="3"/>
  ${PH(80, 85, 50, 0, 'a', 'a')}${PH(80, 85, 50, -120, 'b', 'b')}${PH(80, 85, 50, 120, 'c', 'c')}
  ${PH(240, 85, 50, 0, 'a', 'a')}${PH(240, 85, 50, 120, 'b', 'b')}${PH(240, 85, 50, -120, 'c', 'c')}
  ${PH(382, 120, 60, 60, 'a', '')}${PH(398, 120, 60, 60, 'b', '')}${PH(414, 120, 60, 60, 'c', '')}
  <text class="sch-t" x="405" y="146" text-anchor="middle">a = b = c</text>
  <text class="sch-t" x="80" y="165" text-anchor="middle">positive (1)</text><text class="svgtxt" x="80" y="180" text-anchor="middle">a → b → c</text>
  <text class="sch-t" x="240" y="165" text-anchor="middle">negative (2)</text><text class="svgtxt" x="240" y="180" text-anchor="middle">a → c → b</text>
  <text class="sch-t" x="400" y="165" text-anchor="middle">zero (0)</text><text class="svgtxt" x="400" y="180" text-anchor="middle">all in phase</text>
</svg>`;

const FIG_LINE = R`<svg viewBox="0 0 460 200" role="img" aria-label="Transposed three-phase line: conductors a, b and c each with self-impedance Z; every pair of conductors coupled by a mutual impedance M; currents Ia, Ib, Ic flow left to right; the return path is far away.">
  <path class="sch" d="M40 40 H180 M240 40 H420 M40 85 H180 M240 85 H420 M40 130 H180 M240 130 H420"/>
  <rect class="sch" x="180" y="31" width="60" height="18"/><rect class="sch" x="180" y="76" width="60" height="18"/><rect class="sch" x="180" y="121" width="60" height="18"/>
  <text class="sch-t" x="203" y="27">Z</text><text class="sch-t" x="203" y="72">Z</text><text class="sch-t" x="203" y="117">Z</text>
  <circle class="dot" cx="40" cy="40" r="3.5"/><circle class="dot" cx="40" cy="85" r="3.5"/><circle class="dot" cx="40" cy="130" r="3.5"/>
  <circle class="dot" cx="420" cy="40" r="3.5"/><circle class="dot" cx="420" cy="85" r="3.5"/><circle class="dot" cx="420" cy="130" r="3.5"/>
  <text class="sch-t" x="30" y="44" text-anchor="end">a</text><text class="sch-t" x="30" y="89" text-anchor="end">b</text><text class="sch-t" x="30" y="134" text-anchor="end">c</text>
  <text class="sch-t" x="430" y="44">a′</text><text class="sch-t" x="430" y="89">b′</text><text class="sch-t" x="430" y="134">c′</text>
  <path class="sa" style="stroke-width:2;fill:none" d="M90 32 H125"/><polygon class="fa" points="125,27 135,32 125,37"/><text class="ca" x="100" y="25" style="font-size:13px">Ia</text>
  <path class="sb" style="stroke-width:2;fill:none" d="M90 77 H125"/><polygon class="fb" points="125,72 135,77 125,82"/><text class="cb" x="100" y="70" style="font-size:13px">Ib</text>
  <path class="sc" style="stroke-width:2;fill:none" d="M90 122 H125"/><polygon class="fc" points="125,117 135,122 125,127"/><text class="cc" x="100" y="115" style="font-size:13px">Ic</text>
  <path class="ax" style="stroke-dasharray:4 3" d="M300 44 Q322 62 300 81 M300 89 Q322 107 300 126 M350 44 Q405 85 350 126"/>
  <text class="sch-t" x="318" y="66">M</text><text class="sch-t" x="318" y="111">M</text><text class="sch-t" x="384" y="74">M</text>
  <path class="dim" style="stroke-dasharray:6 4" d="M40 175 H420"/><text class="svgtxt" x="230" y="192" text-anchor="middle">return path (far away)</text>
</svg>`;

// a small vertical impedance box with its label to the right
const VBOX = (x, y, h, label) => `<rect class="sch" x="${x - 8}" y="${y}" width="16" height="${h}"/><text class="sch-t" x="${x + 13}" y="${y + h / 2 + 5}">${label}</text>`;

const FIG_MACHINE = `<svg viewBox="0 0 480 215" role="img" aria-label="Synchronous machine sequence circuits between the reference bus and terminal a. Positive: source Ea in series with Z1. Negative: Z2 only. Zero: Z0g in series with 3Zn.">
  <path class="sch" d="M20 30 H140 M180 30 H300 M340 30 H460"/>
  <text class="svgtxt" x="80" y="22" text-anchor="middle">reference bus</text><text class="svgtxt" x="240" y="22" text-anchor="middle">reference bus</text><text class="svgtxt" x="400" y="22" text-anchor="middle">reference bus</text>
  <path class="sch" d="M50 30 V56 M50 84 V105 M50 135 V170 H120"/>
  <circle class="sch" cx="50" cy="70" r="14"/><text class="sch-t" x="45" y="66" style="font-size:11px">+</text><text class="sch-t" x="70" y="74">Ea</text>
  ${VBOX(50, 105, 30, 'Z₁')}
  <path class="sch" d="M210 30 V90 M210 130 V170 H280"/>${VBOX(210, 90, 40, 'Z₂')}
  <path class="sch" d="M370 30 V55 M370 85 V100 M370 130 V170 H440"/>${VBOX(370, 55, 30, '3Zₙ')}${VBOX(370, 100, 30, 'Z₀g')}
  <circle class="dot" cx="120" cy="170" r="3.5"/><circle class="dot" cx="280" cy="170" r="3.5"/><circle class="dot" cx="440" cy="170" r="3.5"/>
  <text class="sch-t" x="126" y="174">a</text><text class="sch-t" x="286" y="174">a</text><text class="sch-t" x="446" y="174">a</text>
  <path class="sa" style="stroke-width:2;fill:none" d="M70 160 H95"/><polygon class="fa" points="95,155 105,160 95,165"/><text class="ca" x="72" y="152" style="font-size:12px">Ia1</text>
  <path class="sb" style="stroke-width:2;fill:none" d="M230 160 H255"/><polygon class="fb" points="255,155 265,160 255,165"/><text class="cb" x="232" y="152" style="font-size:12px">Ia2</text>
  <path class="sc" style="stroke-width:2;fill:none" d="M390 160 H415"/><polygon class="fc" points="415,155 425,160 415,165"/><text class="cc" x="392" y="152" style="font-size:12px">Ia0</text>
  <text class="sch-t" x="80" y="205" text-anchor="middle">positive</text><text class="sch-t" x="240" y="205" text-anchor="middle">negative</text><text class="sch-t" x="400" y="205" text-anchor="middle">zero</text>
</svg>`;

// zero-sequence equivalent of a transformer: one row per connection
const TROW = (i, name, wires) => {
  const y = 12 + 64 * i, m = y + 42;
  return `<text class="sch-t" x="10" y="${m + 5}">${name}</text><path class="sch" d="M130 ${y + 8} H460"/><text class="svgtxt" x="462" y="${y + 4}" text-anchor="end">reference</text>
  <rect class="sch" x="265" y="${m - 8}" width="50" height="16"/><text class="sch-t" x="282" y="${m - 13}">Z₀</text>
  <circle class="dot" cx="140" cy="${m}" r="3.5"/><circle class="dot" cx="450" cy="${m}" r="3.5"/><text class="sch-t" x="130" y="${m + 5}" text-anchor="end">H</text><text class="sch-t" x="458" y="${m + 5}">L</text>
  <path class="sch" d="${wires(y + 8, m)}"/>`;
};
const FIG_TRAFO = `<svg viewBox="0 0 480 270" role="img" aria-label="Zero-sequence equivalent circuits. Yg-Yg: H connects through Z0 to L. Yg-Delta: H connects through Z0 to the reference bus, L is open. Delta-Delta: Z0 connects to the reference on both ends, H and L open. Y-Yg with one neutral ungrounded: the path is broken, both open.">
  ${TROW(0, 'Yg–Yg', (r, m) => `M140 ${m} H265 M315 ${m} H450`)}
  ${TROW(1, 'Yg–Δ', (r, m) => `M140 ${m} H265 M315 ${m} H360 V${r} M420 ${m} H450`)}
  ${TROW(2, 'Δ–Δ', (r, m) => `M140 ${m} H170 M230 ${r} V${m} H265 M315 ${m} H350 V${r} M420 ${m} H450`)}
  ${TROW(3, 'Y–Yg', (r, m) => `M140 ${m} H265 M315 ${m} H365 M415 ${m} H450`)}
  <text class="sch-m" x="390" y="${12 + 64 * 3 + 38}" text-anchor="middle">open</text>
</svg>`;

const BUS = (x, label) => `<path class="sch" style="stroke-width:4" d="M${x} 38 V82"/><text class="sch-t" x="${x}" y="30" text-anchor="middle">${label}</text>`;
const TX = (x, name, conn) => `<circle class="sch" cx="${x - 7}" cy="60" r="10"/><circle class="sch" cx="${x + 7}" cy="60" r="10"/><text class="sch-t" x="${x}" y="100" text-anchor="middle">${name}</text><text class="svgtxt" x="${x}" y="116" text-anchor="middle">${conn}</text>`;
const GND = (x, y) => `<path class="sch" d="M${x - 10} ${y} H${x + 10} M${x - 6} ${y + 4} H${x + 6} M${x - 2} ${y + 8} H${x + 2}"/>`;

const FIG_SYS = `<svg viewBox="0 0 480 150" role="img" aria-label="One-line diagram: generator G grounded through Xn, bus 1, transformer T1 delta-star grounded, bus 2, line, bus 3, transformer T2 star grounded-delta, bus 4, motor M with ungrounded star.">
  <circle class="sch" cx="34" cy="60" r="16"/><text class="sch-t" x="34" y="65" text-anchor="middle">G</text>
  <path class="sch" d="M34 76 V86 M34 104 V112"/><rect class="sch" x="28" y="86" width="12" height="18"/><text class="sch-t" x="46" y="100">Xn</text>${GND(34, 112)}
  <path class="sch" d="M50 60 H80 M80 60 H108 M132 60 H160 M160 60 H310 M310 60 H338 M362 60 H390 M390 60 H418"/>
  ${BUS(80, '1')}${TX(120, 'T1', 'Δ | Yg')}${BUS(160, '2')}${BUS(310, '3')}${TX(350, 'T2', 'Yg | Δ')}${BUS(390, '4')}
  <rect class="sch" x="205" y="52" width="60" height="16"/><text class="sch-t" x="235" y="45" text-anchor="middle">line</text><text class="svgtxt" x="235" y="88" text-anchor="middle">j24.2 Ω</text>
  <circle class="sch" cx="434" cy="60" r="16"/><text class="sch-t" x="434" y="65" text-anchor="middle">M</text><text class="svgtxt" x="434" y="94" text-anchor="middle">Y</text><text class="svgtxt" x="434" y="108" text-anchor="middle">ungrounded</text>
  <text class="svgtxt" x="34" y="140" text-anchor="middle">11 kV</text><text class="svgtxt" x="235" y="140" text-anchor="middle">110 kV</text><text class="svgtxt" x="434" y="140" text-anchor="middle">11 kV</text>
</svg>`;

// horizontal impedance box with value above
const HBOX = (x, y, label) => `<rect class="sch" x="${x}" y="${y - 8}" width="44" height="16"/><text class="sch-t" x="${x + 22}" y="${y - 13}" text-anchor="middle">${label}</text>`;
const NODE = (x, y, label) => `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/><text class="sch-t" x="${x}" y="${y + 19}" text-anchor="middle">${label}</text>`;
const SRC = (x, y, label) => `<circle class="sch" cx="${x}" cy="${y}" r="12"/><text class="sch-t" x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:11px">~</text><text class="sch-t" x="${x + (x < 240 ? 18 : -18)}" y="${y + 4}" text-anchor="${x < 240 ? 'start' : 'end'}">${label}</text>`;
const chainNet = (y0, vals, sources) => {
  const r = y0 + 14, m = y0 + 88;
  const left = sources ? `M30 ${r} V${y0 + 38} M30 ${y0 + 62} V${m}` : `M30 ${r} V${m}`;
  const right = sources ? `M450 ${r} V${y0 + 38} M450 ${y0 + 62} V${m}` : `M450 ${r} V${m}`;
  return `<path class="sch" d="M20 ${r} H460 ${left} ${right} M30 ${m} H52 M96 ${m} H140 M184 ${m} H218 M262 ${m} H296 M340 ${m} H374 M418 ${m} H450"/>
  ${HBOX(52, m, vals[0])}${HBOX(140, m, vals[1])}${HBOX(218, m, vals[2])}${HBOX(296, m, vals[3])}${HBOX(374, m, vals[4])}
  ${NODE(118, m, '1')}${NODE(201, m, '2')}${NODE(279, m, '3')}${NODE(357, m, '4')}
  ${sources ? SRC(30, y0 + 50, 'EG') + SRC(450, y0 + 50, 'EM') : ''}`;
};
const FIG_NETS = `<svg viewBox="0 0 480 400" role="img" aria-label="Sequence networks of the example. Positive: EG, j0.40, bus 1, j0.10, bus 2, j0.10, bus 3, j0.16, bus 4, j0.50, EM. Negative: the same chain without sources, j0.32 for the generator. Zero: bus 1 to reference through j0.34 only; bus 2 to reference through j0.10 (T1); j0.25 from bus 2 to bus 3; bus 3 to reference through j0.16 (T2); bus 4 floating.">
  <text class="sch-t" x="240" y="10" text-anchor="middle">positive sequence</text>
  ${chainNet(4, ['j0.40', 'j0.10', 'j0.10', 'j0.16', 'j0.50'], true)}
  <text class="sch-t" x="240" y="137" text-anchor="middle">negative sequence</text>
  ${chainNet(131, ['j0.32', 'j0.10', 'j0.10', 'j0.16', 'j0.50'], false)}
  <text class="sch-t" x="240" y="268" text-anchor="middle">zero sequence</text>
  <path class="sch" d="M20 276 H460 M45 276 V306 M45 336 V350 M115 276 V350 H130 M174 350 H201 H218 M262 350 H296 M340 350 H370 V276 M400 276 V290 M400 332 V350"/>
  ${VBOX(45, 306, 30, 'j0.34')}${HBOX(130, 350, 'j0.10')}${HBOX(218, 350, 'j0.25')}${HBOX(296, 350, 'j0.16')}
  <rect class="sch" x="392" y="310" width="16" height="22"/><text class="sch-t" x="414" y="326">j0.20</text>
  ${NODE(45, 350, '1')}${NODE(201, 350, '2')}${NODE(279, 350, '3')}${NODE(400, 350, '4')}
  <text class="sch-m" x="408" y="296">open</text>
  <text class="svgtxt" x="45" y="390" text-anchor="middle">G</text><text class="svgtxt" x="152" y="390" text-anchor="middle">T1</text><text class="svgtxt" x="318" y="390" text-anchor="middle">T2</text><text class="svgtxt" x="420" y="390" text-anchor="middle">M floats</text>
</svg>`;

const FIG_LG = R`<svg viewBox="0 0 360 230" role="img" aria-label="Single line-to-ground fault: the positive network (source E behind Z1), the negative network Z2, the zero network Z0 and the impedance 3Zf all in series, carrying the same current Ia1 = Ia2 = Ia0.">
  <path class="sch" d="M40 40 V100 M40 130 V190 H140 M200 190 H320 V145 M320 95 V40 H220 M180 40 H140 M90 40 H40"/>
  <circle class="sch" cx="40" cy="115" r="15"/><text class="sch-t" x="35" y="110" style="font-size:11px">+</text><text class="sch-t" x="62" y="120">E</text>
  <rect class="sch" x="90" y="32" width="50" height="16"/><text class="sch-t" x="115" y="26" text-anchor="middle">Z₁</text>
  <rect class="sch" x="180" y="32" width="40" height="16"/><text class="sch-t" x="200" y="26" text-anchor="middle">Z₂</text>
  <rect class="sch" x="312" y="95" width="16" height="50"/><text class="sch-t" x="335" y="125">Z₀</text>
  <rect class="sch" x="140" y="182" width="60" height="16"/><text class="sch-t" x="170" y="215" text-anchor="middle">3Zf</text>
  <text class="svgtxt" x="90" y="70">positive</text><text class="svgtxt" x="180" y="70">negative</text><text class="svgtxt" x="250" y="125">zero</text>
  <path class="sa" style="stroke-width:2;fill:none" d="M240 55 H275"/><polygon class="fa" points="275,50 285,55 275,60"/><text class="ca" x="190" y="100" style="font-size:13px">Ia1 = Ia2 = Ia0</text>
</svg>`;

const FIG_CHAIN = `<svg viewBox="0 0 480 175" role="img" aria-label="Worked example: generator (solidly grounded) at bus 1; line 1 to 2; Yg-Yg transformer 2 to 3 with both neutrals grounded; line 3 to 4; single line-to-ground fault at bus 4.">
  <circle class="sch" cx="34" cy="60" r="16"/><text class="sch-t" x="34" y="65" text-anchor="middle">G</text><path class="sch" d="M34 76 V90"/>${GND(34, 90)}
  <path class="sch" d="M50 60 H80 M80 60 H115 M159 60 H200 M200 60 H228 M252 60 H280 M280 60 H315 M359 60 H400"/>
  ${BUS(80, '1')}${HBOX(115, 60, 'line')}${BUS(200, '2')}<circle class="sch" cx="233" cy="60" r="10"/><circle class="sch" cx="247" cy="60" r="10"/><text class="svgtxt" x="240" y="100" text-anchor="middle">Yg–Yg</text>${BUS(280, '3')}${HBOX(315, 60, 'line')}${BUS(400, '4')}
  <path class="sb" style="stroke-width:2.4;fill:none" d="M400 70 L425 80 L412 90 L437 102"/>${GND(437, 104)}<text class="cb" x="446" y="88" style="font-size:12px">LG</text>
  <text class="svgtxt" x="34" y="128" text-anchor="middle">X₁ 0.15</text><text class="svgtxt" x="34" y="143" text-anchor="middle">X₂ 0.10</text><text class="svgtxt" x="34" y="158" text-anchor="middle">X₀ 0.10</text>
  <text class="svgtxt" x="137" y="128" text-anchor="middle">X₁ = X₂ 0.20</text><text class="svgtxt" x="137" y="143" text-anchor="middle">X₀ 0.50</text>
  <text class="svgtxt" x="240" y="128" text-anchor="middle">X 0.10</text><text class="svgtxt" x="240" y="143" text-anchor="middle">(all three)</text>
  <text class="svgtxt" x="337" y="128" text-anchor="middle">X₁ = X₂ 0.10</text><text class="svgtxt" x="337" y="143" text-anchor="middle">X₀ 0.25</text>
  <text class="svgtxt" x="470" y="170" text-anchor="end">all in pu, E = 1 pu</text>
</svg>`;

// walkthrough in block form
const WT = (html, title, steps, colors) => [{ type: 'text', html }, { type: 'derive', title, colors, steps }];

export default {
  id: 'ee-symmetrical',
  number: 9,
  part: 'ee-faults',
  title: 'Symmetrical components and sequence networks',
  summary: 'The operator a and the split of any three unbalanced phasors into zero, positive and negative sequence sets (V012 = Ts⁻¹ Vabc); sequence impedances of lines (Z1 = Z2 = Z − M, Z0 = Z + 2M), machines (Z0 + 3Zn) and transformers (zero-sequence paths by connection); building sequence networks and the single line-to-ground fault Ia = 3E/(Z1 + Z2 + Z0 + 3Zf).',
  intro: R`<p>Lecture 4 and Exercise 4. When one phase faults to ground, the three phases stop being a balanced set and the per-phase shortcut fails. <b>Symmetrical components</b> fix that: any three phasors are the sum of three balanced sets, and each set sees its own, decoupled network.</p>
<p><b>Lessons:</b> the operator $a$ and the decomposition $V_{012} = T_s^{-1}V_{abc}$ · sequence impedances of lines, machines and transformers · building the sequence networks (per-unit, change of base) · the single line-to-ground fault.</p>`,
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'symmetrical-components',
      title: 'The operator a: splitting three phasors into sequences',
      blocks: [
        /* 0 */ { type: 'text', html: R`<p>Faults in a power system, by frequency: single line-to-ground (LG) about 70 %, line-to-line 15 %, double line-to-ground 10 %, three-phase 5 %. Only the rare three-phase fault keeps the phases balanced. For everything else, Fortescue's theorem helps: <b>any three phasors $V_a, V_b, V_c$ are the sum of three balanced sets</b>, called the zero, positive and negative sequence.</p>` },
        /* 1 */ { type: 'figure', svg: FIG_SETS, caption: R`The three balanced sets. Positive: $b$ lags $a$ by $120^\circ$, $c$ lags $b$ by $120^\circ$. Negative: the order is reversed. Zero: three equal phasors.` },
        /* 2 */ { type: 'callout', kind: 'def', title: R`The operator $a$`, html: R`<p>$$a = 1\angle 120^\circ = e^{j120^\circ} = -\tfrac12 + j\tfrac{\sqrt3}{2}$$ Multiplying a phasor by $a$ turns it $120^\circ$ counter-clockwise without changing its length. Two facts carry the whole topic:</p>$$a^2 = 1\angle 240^\circ = 1\angle -120^\circ = a^*, \qquad 1 + a + a^2 = 0.$$<p>Also $a^3 = 1$ and $a^4 = a$.</p>` },
        /* 3 */ { type: 'refresher', title: 'polar and rectangular form, and multiplying by a', html: R`<ul><li>Polar to rectangular: $r\angle\theta = r\cos\theta + j\,r\sin\theta$. Example: $1\angle 20^\circ = 0.940 + j0.342$.</li><li>Rectangular to polar: $x + jy = \sqrt{x^2+y^2}\,\angle\,\operatorname{atan2}(y, x)$.</li><li>Add phasors in rectangular form (real parts and imaginary parts separately).</li><li>Multiply in polar form: lengths multiply, angles add. So $a\cdot 1\angle 20^\circ = 1\angle 140^\circ$ and $a^2\cdot 1\angle 120^\circ = 1\angle 360^\circ = 1\angle 0^\circ$.</li></ul>` },
        /* 4 */ { type: 'callout', kind: 'key', title: 'Decomposition (lecture order 0, 1, 2)', html: R`<p>Phase $a$ is the reference. Each phase is its three sequence parts:</p>$$\begin{aligned} V_a &= V_{a0} + V_{a1} + V_{a2}\\ V_b &= V_{a0} + a^2V_{a1} + aV_{a2}\\ V_c &= V_{a0} + aV_{a1} + a^2V_{a2}\end{aligned}\qquad V_{abc} = T_sV_{012},\quad T_s = \begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}$$<p>and back: $V_{012} = T_s^{-1}V_{abc}$ with $T_s^{-1} = \tfrac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}$. The same holds for currents.</p>` },
        /* 5 */ { type: 'derive', symbolic: true, title: R`Where $V_{a0} = \frac13(V_a+V_b+V_c)$ comes from`, colors: { Vz: 1, Vp: 2, Vn: 3, s: 4, k: 8 }, steps: [
          { kind: 'start', label: 'Add the three phase equations', from: R`V_a+V_b+V_c`,
            to: R`V_a+V_b+V_c=(\T{Vz-1}{V_{a0}}+\T{Vp-1}{V_{a1}}+\T{Vn-1}{V_{a2}})+(\T{Vz-2}{V_{a0}}+\T{Vp-2}{a^2V_{a1}}+\T{Vn-2}{aV_{a2}})+(\T{Vz-3}{V_{a0}}+\T{Vp-3}{aV_{a1}}+\T{Vn-3}{a^2V_{a2}})`,
            why: R`Each phase voltage is replaced by its three sequence parts (the key box above). Adding left sides and right sides keeps the equation true.` },
          { kind: 'factor', label: 'Collect each sequence', to: R`V_a+V_b+V_c=3\T{Vz-1}{V_{a0}}+(1+a^2+a)\T{Vp-1}{V_{a1}}+(1+a+a^2)\T{Vn-1}{V_{a2}}`,
            map: { 'Vz-2': 'Vz-1', 'Vz-3': 'Vz-1', 'Vp-2': 'Vp-1', 'Vp-3': 'Vp-1', 'Vn-2': 'Vn-1', 'Vn-3': 'Vn-1' }, arrows: { 'Vz-3': '3 × Va0', 'Vp-3': 'collect Va1', 'Vn-3': 'collect Va2' },
            why: R`Three copies of $V_{a0}$ make $3V_{a0}$. The positive parts carry $1$, $a^2$ and $a$: taking $V_{a1}$ out leaves $(1+a^2+a)$. Same for the negative parts.` },
          { kind: 'sub', label: R`Use $1+a+a^2=0$`, from: R`V_a+V_b+V_c=3V_{a0}+\T{s-1}{(1+a^2+a)}V_{a1}+\T{s-2}{(1+a+a^2)}V_{a2}\qquad 1+a+a^2=\T{s-3}{0}`,
            to: R`V_a+V_b+V_c=3V_{a0}+\T{s-3}{0}\cdot V_{a1}+\T{s-4}{0}\cdot V_{a2}`, map: { 's-3': ['s-3', 's-4'] }, arrows: { 's-3': '= 0' },
            why: R`Both brackets hold $1$, $a$ and $a^2$ (the order does not matter in a sum). Three unit phasors $120^\circ$ apart cancel, so each bracket is $0$.` },
          { kind: 'calc', label: R`$0\cdot V = 0$`, to: R`V_a+V_b+V_c=3\T{Vz-1}{V_{a0}}`, why: R`Zero times anything is zero; only the zero-sequence term survives.` },
          { kind: 'both', label: R`Both sides $\div 3$`, from: R`V_a+V_b+V_c=\T{k-1}{3}\,\T{Vz-1}{V_{a0}}`, to: R`\frac{V_a+V_b+V_c}{\T{k-1}{3}}=\T{Vz-1}{V_{a0}}`, arrows: { 'k-1': '÷ 3 on both sides' },
            why: R`Dividing both sides by $3$ leaves $V_{a0}$ alone on the right.` },
          { kind: 'result', label: 'Read it from right to left', to: R`\T{Vz-1}{V_{a0}}=\frac{1}{3}(V_a+V_b+V_c)`, arrows: { 'Vz-1': 'swap sides' },
            why: R`The zero-sequence part is the average of the three phasors. The same trick with $V_b$ multiplied by $a$ and $V_c$ by $a^2$ (using $a^3 = 1$, $a^4 = a$) gives $V_{a1} = \frac13(V_a + aV_b + a^2V_c)$; swapping the $a$'s gives $V_{a2}$.` },
        ] },
        /* 6 */ { type: 'derive', title: R`With numbers: the lecture example $I_a = 1\angle 0^\circ$, $I_b = 1\angle 20^\circ$, $I_c = 1\angle 120^\circ$ A`, given: R`\T{A-0}{I_a}=1\angle 0^\circ\text{ A},\quad \T{B-0}{I_b}=1\angle 20^\circ\text{ A},\quad \T{C-0}{I_c}=1\angle 120^\circ\text{ A}`, colors: { A: 1, B: 6, C: 3 }, steps: [
          { kind: 'sub', label: 'Zero sequence: put the phasors in', from: R`I_{a0}=\frac{1}{3}(\T{A-x}{I_a}+\T{B-x}{I_b}+\T{C-x}{I_c})\qquad I_a=\T{A-1}{1\angle 0^\circ},\ I_b=\T{B-1}{1\angle 20^\circ},\ I_c=\T{C-1}{1\angle 120^\circ}`,
            to: R`I_{a0}=\frac{1}{3}(\T{A-1}{1\angle 0^\circ}+\T{B-1}{1\angle 20^\circ}+\T{C-1}{1\angle 120^\circ})`, arrows: { 'A-1': 'Ia', 'B-1': 'Ib', 'C-1': 'Ic' },
            why: R`Each phasor keeps the colour of its phase.` },
          { kind: 'calc', label: 'Polar → rectangular', to: R`I_{a0}=\frac{1}{3}(1+(0.940+j0.342)+(-0.5+j0.866))`, why: R`$\cos 20^\circ = 0.940$, $\sin 20^\circ = 0.342$; $\cos 120^\circ = -0.5$, $\sin 120^\circ = 0.866$. Phasors are added in rectangular form.` },
          { kind: 'calc', label: 'Real parts together, imaginary parts together', to: R`I_{a0}=\frac{1}{3}(1.440+j1.208)`, why: R`$1 + 0.940 - 0.5 = 1.440$ and $0.342 + 0.866 = 1.208$.` },
          { kind: 'calc', label: 'Back to polar', to: R`I_{a0}=\frac{1}{3}\cdot 1.879\angle 40^\circ`, why: R`$\sqrt{1.440^2 + 1.208^2} = 1.879$ and $\operatorname{atan2}(1.208, 1.440) = 40^\circ$.` },
          { kind: 'calc', label: R`$\div 3$`, to: R`I_{a0}=0.626\angle 40^\circ\text{ A}`, why: R`Dividing by $3$ shrinks the length and keeps the angle.` },
          { kind: 'sub', label: R`Positive sequence: $I_b$ times $a$, $I_c$ times $a^2$`, from: R`I_{a1}=\frac{1}{3}(\T{A-x}{I_a}+a\,\T{B-x}{I_b}+a^2\,\T{C-x}{I_c})\qquad I_a=\T{A-1}{1\angle 0^\circ},\ I_b=\T{B-1}{1\angle 20^\circ},\ I_c=\T{C-1}{1\angle 120^\circ}`,
            to: R`I_{a1}=\frac{1}{3}(\T{A-1}{1\angle 0^\circ}+a\cdot\T{B-1}{1\angle 20^\circ}+a^2\cdot\T{C-1}{1\angle 120^\circ})`, arrows: { 'A-1': 'Ia', 'B-1': 'Ib', 'C-1': 'Ic' },
            why: R`Second row of $T_s^{-1}$: $1,\ a,\ a^2$.` },
          { kind: 'calc', label: R`$a$ adds $120^\circ$, $a^2$ adds $240^\circ$`, to: R`I_{a1}=\frac{1}{3}(1\angle 0^\circ+1\angle 140^\circ+1\angle 360^\circ)`, why: R`$20^\circ + 120^\circ = 140^\circ$ and $120^\circ + 240^\circ = 360^\circ$, which points the same way as $0^\circ$.` },
          { kind: 'calc', label: 'Polar → rectangular', to: R`I_{a1}=\frac{1}{3}(1+(-0.766+j0.643)+1)`, why: R`$\cos 140^\circ = -0.766$, $\sin 140^\circ = 0.643$.` },
          { kind: 'calc', label: 'Add, then back to polar', to: R`I_{a1}=\frac{1}{3}(1.234+j0.643)=\frac{1}{3}\cdot 1.391\angle 27.5^\circ`, why: R`$\sqrt{1.234^2+0.643^2} = 1.391$, $\operatorname{atan2}(0.643, 1.234) = 27.5^\circ$.` },
          { kind: 'calc', label: R`$\div 3$`, to: R`I_{a1}=0.464\angle 27.5^\circ\text{ A}`, why: R`$1.391 / 3 = 0.464$.` },
          { kind: 'sub', label: R`Negative sequence: $I_b$ times $a^2$, $I_c$ times $a$`, from: R`I_{a2}=\frac{1}{3}(\T{A-x}{I_a}+a^2\,\T{B-x}{I_b}+a\,\T{C-x}{I_c})\qquad I_a=\T{A-1}{1\angle 0^\circ},\ I_b=\T{B-1}{1\angle 20^\circ},\ I_c=\T{C-1}{1\angle 120^\circ}`,
            to: R`I_{a2}=\frac{1}{3}(\T{A-1}{1\angle 0^\circ}+a^2\cdot\T{B-1}{1\angle 20^\circ}+a\cdot\T{C-1}{1\angle 120^\circ})`, arrows: { 'A-1': 'Ia', 'B-1': 'Ib', 'C-1': 'Ic' },
            why: R`Third row of $T_s^{-1}$: $1,\ a^2,\ a$ — the $a$'s swap places.` },
          { kind: 'calc', label: 'Rotate', to: R`I_{a2}=\frac{1}{3}(1\angle 0^\circ+1\angle 260^\circ+1\angle 240^\circ)`, why: R`$20^\circ + 240^\circ = 260^\circ$ and $120^\circ + 120^\circ = 240^\circ$.` },
          { kind: 'calc', label: 'Polar → rectangular', to: R`I_{a2}=\frac{1}{3}(1+(-0.174-j0.985)+(-0.5-j0.866))`, why: R`$\cos 260^\circ = -0.174$, $\sin 260^\circ = -0.985$; $\cos 240^\circ = -0.5$, $\sin 240^\circ = -0.866$.` },
          { kind: 'calc', label: 'Add, then back to polar', to: R`I_{a2}=\frac{1}{3}(0.326-j1.851)=\frac{1}{3}\cdot 1.879\angle -80^\circ`, why: R`$\sqrt{0.326^2+1.851^2} = 1.879$, angle $\operatorname{atan2}(-1.851, 0.326) = -80^\circ$.` },
          { kind: 'calc', label: R`$\div 3$`, to: R`I_{a2}=0.626\angle -80^\circ\text{ A}`, why: R`Same length as $I_{a0}$ here — a coincidence of this example.` },
          { kind: 'check', label: 'The three parts must add back to Ia', from: R`I_{a0}+I_{a1}+I_{a2}=I_a`, to: R`(0.480+j0.403)+(0.411+j0.214)+(0.109-j0.617)=1.000+j0.000=1\angle 0^\circ\ \checkmark`,
            why: R`Real parts $0.480+0.411+0.109 = 1.000$, imaginary parts $0.403+0.214-0.617 = 0$. We are back at $I_a$.` },
        ] },
        /* 7 */ { type: 'widget', name: 'phasor', config: { title: 'Phase a: its three sequence parts, tip to tail', phasors: [{ amp: 0.626, phase: 40, label: 'I_{a0}' }, { amp: 0.464, phase: 27.5, label: 'I_{a1}' }, { amp: 0.626, phase: -80, label: 'I_{a2}' }], showSum: true } },
        /* 8 */ { type: 'widget', name: 'phasor', config: { title: 'Phase b: the same parts, rotated', phasors: [{ amp: 0.626, phase: 40, label: 'I_{b0}=I_{a0}' }, { amp: 0.464, phase: -92.5, label: 'I_{b1}=a^2I_{a1}' }, { amp: 0.626, phase: 40, label: 'I_{b2}=aI_{a2}' }], showSum: true } },
        /* 9 */ { type: 'code', caption: R`The whole decomposition as one complex matrix product ($T_s^{-1}$ written out), and the way back with $T_s$:`, code: `a = exp(1j*120*pi/180);
Ts = [1 1 1; 1 a^2 a; 1 a a^2];
Iabc = [1; exp(1j*20*pi/180); exp(1j*120*pi/180)];
I012 = (1/3)*[1 1 1; 1 a a^2; 1 a^2 a]*Iabc;
mag = abs(I012)
ang_deg = angle(I012)*180/pi
back = Ts*I012      % gives Iabc again` },
        /* 10 */ { type: 'callout', kind: 'key', title: 'The three formulas', html: R`$$V_{a0}=\tfrac13(V_a+V_b+V_c),\quad V_{a1}=\tfrac13(V_a+aV_b+a^2V_c),\quad V_{a2}=\tfrac13(V_a+a^2V_b+aV_c)$$<p>A balanced $abc$ set is <b>pure positive sequence</b>: $V_{a1} = V_a$, $V_{a0} = V_{a2} = 0$.</p>` },
        /* 11 */ { type: 'guided', title: 'Your turn: three voltages', problem: R`Find the symmetrical components of $V_a = 1\angle 0^\circ$, $V_b = 1\angle -90^\circ$, $V_c = 1\angle 90^\circ$ pu. In rectangular form $V_b = -j$ and $V_c = +j$.`, steps: [
          { prompt: R`<b>Zero sequence</b>: $V_{a0}=\frac13(V_a+V_b+V_c)$. It comes out real. What is $V_{a0}$ in pu?`, ask: { kind: 'numeric', answer: '1/3', tol: 0.01, label: 'Va0 =' }, hint: R`$-j$ and $+j$ cancel.`, reveal: R`$V_{a0}=\frac13(1-j+j)=\frac13=0.333\angle 0^\circ$ pu.` },
          { prompt: R`<b>Positive sequence</b>: first rotate $V_b$ by $a$ and $V_c$ by $a^2$.`, show: R`$aV_b=1\angle(-90^\circ+120^\circ)=1\angle 30^\circ,\qquad a^2V_c=1\angle(90^\circ+240^\circ)=1\angle 330^\circ=1\angle -30^\circ$`, why: R`Multiplying by $a$ adds $120^\circ$, by $a^2$ adds $240^\circ$.` },
          { prompt: R`$V_{a1}=\frac13(1\angle 0^\circ+1\angle 30^\circ+1\angle -30^\circ)$. The imaginary parts cancel. What is $V_{a1}$ in pu?`, ask: { kind: 'numeric', answer: '(1+sqrt(3))/3', tol: 0.01, label: 'Va1 =' }, hint: R`$1\angle\pm 30^\circ = 0.866 \pm j0.5$.`, reveal: R`$V_{a1}=\frac13(1+0.866+0.866)=\frac{2.732}{3}=0.911\angle 0^\circ$ pu.` },
          { prompt: R`<b>Negative sequence</b>: $a^2V_b=1\angle 150^\circ$ and $aV_c=1\angle 210^\circ$. Find $V_{a2}$ (a real number, it may be negative).`, ask: { kind: 'numeric', answer: '(1-sqrt(3))/3', tol: 0.01, label: 'Va2 =' }, hint: R`$\cos 150^\circ = \cos 210^\circ = -0.866$; the $\pm j0.5$ parts cancel.`, reveal: R`$V_{a2}=\frac13(1-0.866-0.866)=\frac{-0.732}{3}=-0.244=0.244\angle 180^\circ$ pu.` },
          { prompt: '<b>Check</b>: the three parts must add up to $V_a$.', show: R`$V_{a0}+V_{a1}+V_{a2}=0.333+0.911-0.244=1.000=V_a\ \checkmark$`, why: 'Phase a is the sum of its three sequence parts.' },
        ], finale: R`Same recipe as the worked example: average for $V_{a0}$, rotate then average for $V_{a1}$ and $V_{a2}$, and check by adding.` },
        /* 12 */ { type: 'quiz', question: R`$V_a = 1\angle 10^\circ$, $V_b = 1\angle -110^\circ$, $V_c = 1\angle 130^\circ$ pu. Its symmetrical components are`, choices: [R`$V_{a0}=V_{a1}=V_{a2}=\tfrac13\angle 10^\circ$`, R`$V_{a1}=1\angle 10^\circ$, $V_{a0}=V_{a2}=0$`, R`$V_{a2}=1\angle 10^\circ$, $V_{a0}=V_{a1}=0$`, R`$V_{a0}=1\angle 10^\circ$, $V_{a1}=V_{a2}=0$`], answer: 1,
          explain: R`$b$ lags $a$ by $120^\circ$ and $c$ lags $b$ by $120^\circ$: a balanced $abc$ set. $aV_b = 1\angle 10^\circ$ and $a^2V_c = 1\angle 370^\circ = 1\angle 10^\circ$, so $V_{a1} = 1\angle 10^\circ$; in $V_{a0}$ and $V_{a2}$ the three arrows are $120^\circ$ apart and cancel.` },
        /* 13 */ { type: 'callout', kind: 'note', title: 'Power in sequence quantities', html: R`<p>$S_{abc} = V_aI_a^* + V_bI_b^* + V_cI_c^* = V_{abc}^{\,t}I_{abc}^*$. With $V_{abc} = T_sV_{012}$ and $T_s^tT_s^* = 3U$:</p>$$S_{abc} = 3\left(V_{a0}I_{a0}^* + V_{a1}I_{a1}^* + V_{a2}I_{a2}^*\right) = 3S_{012}.$$<p>The <b>power-invariant</b> transform uses $\tfrac{1}{\sqrt3}T_s$ instead; then $S_{abc} = S_{012}$ with no factor 3.</p>` },
        /* 14 */ { type: 'quiz', question: R`Phase-$a$ sequence quantities: $V_{a1} = 230\angle 0^\circ$ V, $I_{a1} = 10\angle -30^\circ$ A, all zero- and negative-sequence parts zero. The three-phase active power is`, choices: ['1992 W', '5976 W', '6900 W', '17 928 W'], answer: 1,
          explain: R`$S = 3V_{a1}I_{a1}^* = 3\cdot 230\cdot 10\angle 30^\circ = 6900\angle 30^\circ$ VA, so $P = 6900\cos 30^\circ = 5976$ W. 1992 W forgets the factor 3; 6900 is $|S|$.` },
      ],
      lecture: [
        { say: 'Most faults in a power grid hit one phase only. About 70 percent are a single line touching ground. Then the three phases are no longer a tidy balanced set, and per-phase analysis breaks down.',
          show: { type: 'board', title: 'Single line to ground', tex: R`I_a \neq 0,\qquad I_b = I_c = 0`, html: 'about 70 % of all faults' } },
        { say: 'This lesson gives you the rescue: symmetrical components. Any three phasors, however lopsided, are the sum of three balanced sets.', show: { type: 'board', tex: R`\text{unbalanced} = \text{zero} + \text{positive} + \text{negative}` } },
        { say: 'Here are the three sets. Positive sequence: equal lengths, 120 degrees apart, a then b then c, like a healthy generator.', clear: true, show: 1 },
        { say: 'Negative sequence is also balanced, but the order is reversed: a, then c, then b. Zero sequence is three equal phasors, all pointing the same way.', write: R`\text{negative: } a,\ c,\ b \qquad \text{zero: all three equal}` },
        { say: 'To write these sets compactly we use the operator a: a phasor of length 1 at 120 degrees. Multiplying by a turns anything by 120 degrees and keeps its length.',
          show: { type: 'board', title: 'The operator a', tex: R`a = 1\angle 120^\circ = -\tfrac12 + j\tfrac{\sqrt3}{2}` } },
        { say: 'Two facts carry the whole lesson. a squared is 1 at 240 degrees, which is also the conjugate of a. And 1 plus a plus a squared is zero: three unit arrows 120 degrees apart cancel.', show: { type: 'board', tex: R`a^2 = a^*,\qquad 1 + a + a^2 = 0` } },
        { say: 'Phase a is the reference: its voltage V a is the zero sequence voltage V a 0, plus the positive sequence voltage V a 1, plus the negative sequence voltage V a 2. Phase b gets the same zero sequence voltage V a 0, the positive sequence voltage V a 1 turned by a squared, and the negative sequence voltage V a 2 turned by a. Phase c gets the turns the other way round.', clear: true,
          show: { type: 'board', title: 'Decomposition', tex: R`\begin{aligned} V_a &= V_{a0} + V_{a1} + V_{a2}\\ V_b &= V_{a0} + a^2V_{a1} + aV_{a2}\\ V_c &= V_{a0} + aV_{a1} + a^2V_{a2}\end{aligned}` } },
        { say: 'In matrix form, the vector of phase voltages V a b c is equal to the transformation matrix T s, times the vector of sequence voltages V 0 1 2. Each row of the matrix is one of those three lines.', write: R`V_{abc} = T_s\,V_{012},\qquad T_s = \begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}` },
        { say: 'Where does the one third in the way back come from? Start by adding the three phase equations.', clear: true, show: 5, step: 0 },
        { say: 'Collect the zero parts, the positive parts and the negative parts.', step: 1, moves: { 'Vz-3': 'The three zero sequence voltages V a 0 gather into 3 times V a 0.', 'Vp-3': 'The three positive sequence voltages V a 1 gather, leaving 1 plus a squared plus a in a bracket.', 'Vn-3': 'The negative sequence voltages V a 2 gather the same way.' } },
        { say: 'Both brackets are 1 plus a plus a squared, and that is zero.', step: 2, moves: { 's-3': 'The zero slides into both brackets.' } },
        { say: 'Zero times anything is zero, so only 3 times the zero sequence voltage V a 0 survives.', step: 3 },
        { say: 'Divide both sides by 3.', step: 4, moves: { 'k-1': 'The 3 leaves the zero sequence voltage V a 0 and goes underneath the sum on the left.' } },
        { say: 'Read it from right to left: the zero sequence voltage V a 0 is the average of the three phase voltages V a, V b and V c. The same trick, after turning the voltage of phase b, V b, by a and the voltage of phase c, V c, by a squared, gives the positive sequence voltage V a 1.', step: 5, moves: { 'Vz-1': 'The zero sequence voltage V a 0 crosses to the left side.' } },
        { say: 'Now the lecture example with numbers: the current in phase a, I a, is 1 at 0 degrees, the current in phase b, I b, is 1 at 20 degrees, and the current in phase c, I c, is 1 at 120 degrees, in amperes. The zero sequence current I a 0 comes first.', clear: true, show: 6, step: 0, moves: { 'A-1': '1 at 0 degrees drops in for the current in phase a, I a.', 'B-1': '1 at 20 degrees for the current in phase b, I b.', 'C-1': 'And 1 at 120 degrees for the current in phase c, I c.' } },
        { say: 'Polar phasors are added in rectangular form. 1 at 20 degrees is 0.940 plus j 0.342; 1 at 120 degrees is minus 0.5 plus j 0.866.', step: 1 },
        { say: 'Add the real parts and the imaginary parts separately: 1.440 plus j 1.208.', step: 2 },
        { say: 'Back to polar: length 1.879, angle 40 degrees.', step: 3 },
        { say: 'Divide by 3: the zero sequence current I a 0 is 0.626 amperes at 40 degrees.', step: 4 },
        { say: 'For the positive sequence current I a 1, the current in phase b, I b, gets multiplied by a, and the current in phase c, I c, by a squared.', step: 5, moves: { 'A-1': 'The current in phase a, I a, goes in unchanged.', 'B-1': 'The current in phase b, I b, goes in next to its a.', 'C-1': 'The current in phase c, I c, goes in next to a squared.' } },
        { say: 'Multiplying by a adds 120 degrees, so 20 becomes 140. Multiplying by a squared adds 240, so 120 becomes 360, which is the same as 0.', step: 6 },
        { say: 'In rectangular form: 1, plus minus 0.766 plus j 0.643, plus 1.', step: 7 },
        { say: 'The sum is 1.234 plus j 0.643, which is 1.391 at 27.5 degrees.', step: 8 },
        { say: 'Divide by 3: the positive sequence current I a 1 is 0.464 amperes at 27.5 degrees.', step: 9 },
        { say: 'For the negative sequence current I a 2, the a terms swap. The current in phase b, I b, gets a squared, and the current in phase c, I c, gets a.', step: 10, moves: { 'A-1': 'The current in phase a, I a, goes in unchanged.', 'B-1': 'The current in phase b, I b, goes in next to a squared.', 'C-1': 'The current in phase c, I c, goes in next to a.' } },
        { say: '20 plus 240 is 260 degrees, and 120 plus 120 is 240 degrees.', step: 11 },
        { say: '1 at 260 degrees is minus 0.174 minus j 0.985. 1 at 240 degrees is minus 0.5 minus j 0.866.', step: 12 },
        { say: 'The sum is 0.326 minus j 1.851, which is 1.879 at minus 80 degrees.', step: 13 },
        { say: 'Divide by 3: the negative sequence current I a 2 is 0.626 amperes at minus 80 degrees.', step: 14 },
        { say: 'Check: add the three sequence currents of phase a, I a 0, I a 1 and I a 2. The real parts give 1 and the imaginary parts cancel. We are back at the current in phase a, I a, 1 at 0 degrees.', step: 15 },
        { say: 'Here is that check as a picture: the three sequence currents of phase a, I a 0, I a 1 and I a 2, tip to tail. Their sum is the current in phase a, I a. Press Rotate and they spin together.', clear: true, show: 7 },
        { say: 'MATLAB does the whole split in one matrix product. Run it: the magnitudes and angles match our hand calculation, and the transformation matrix T s times the result gives the phase currents I a, I b and I c back.', show: 9 },
        { say: 'Your turn: three voltages with new numbers. Same recipe, one sequence at a time.', clear: true, show: 11 },
        { say: 'Well done. Multiplying by a and a squared turned minus j and plus j into neat 30 degree angles, and all three sequence voltages, V a 0, V a 1 and V a 2, came out real.' },
        { say: 'Quick check: what happens to a perfectly balanced set?', show: 12 },
        { say: 'Right: a balanced a b c set is pure positive sequence. That is exactly what Exercise 4.1 part i shows.' },
        { say: 'One more property: power. The three phase power S a b c is three times the sum of the sequence powers. Each one is a sequence voltage times the conjugate of the same sequence current: V a 0 times I a 0 conjugate, V a 1 times I a 1 conjugate, and V a 2 times I a 2 conjugate.', clear: true,
          show: { type: 'board', title: 'Power', tex: R`S_{abc} = 3\left(V_{a0}I_{a0}^* + V_{a1}I_{a1}^* + V_{a2}I_{a2}^*\right)` } },
        { say: 'With the power invariant transform, one over the square root of 3 times the transformation matrix T s, the factor 3 disappears.', write: R`\tfrac{1}{\sqrt3}\,T_s:\quad S_{abc} = S_{012}` },
        { say: 'Try it with numbers.', show: 14 },
        { say: 'Right: only the positive sequence carries power here, the positive sequence voltage V a 1 times the conjugate of the positive sequence current I a 1. The active power P is 3 times 2300 times cos 30 degrees, which is about 5976 watts.', write: R`P = 3\cdot 2300\cdot\cos 30^\circ \approx 5976\text{ W}` },
        { say: 'To sum up: the zero sequence voltage V a 0 is the average, and the positive and negative sequence voltages V a 1 and V a 2 are averages after turning phases b and c by a and a squared.', clear: true, show: { type: 'board', title: 'Symmetrical components', tex: R`\begin{bmatrix}V_{a0}\\V_{a1}\\V_{a2}\end{bmatrix}=\frac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}` } },
      ],
    },
    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'sequence-impedances',
      title: 'Sequence impedances of lines, machines and transformers',
      blocks: [
        /* 0 */ { type: 'text', html: R`<p>A network element answers each sequence with its own impedance: $Z_{012} = T_s^{-1}Z_{abc}T_s$. When this matrix is diagonal, the zero, positive and negative networks are <b>decoupled</b>: positive-sequence current causes only positive-sequence voltage drop, and so on. That is what makes symmetrical components useful.</p>` },
        /* 1 */ { type: 'callout', kind: 'key', title: 'Three properties of three-phase systems', html: R`<ul><li>The neutral current is the sum of the line currents, which is three times the zero-sequence current: $I_n = I_a + I_b + I_c = 3I_{a0}$.</li><li>No neutral wire (or no ground path): $I_{a0} = 0$.</li><li>The line-to-line voltages always add to zero, $V_{ab} + V_{bc} + V_{ca} = 0$, so their zero-sequence part is always $0$.</li></ul>` },
        /* 2 */ { type: 'figure', svg: FIG_LINE, caption: R`A fully transposed line: every conductor has self-impedance $Z$, every pair the same mutual impedance $M$. KVL along phase $a$: $\Delta V_a = ZI_a + MI_b + MI_c$.` },
        /* 3 */ { type: 'refresher', title: R`$a + a^2 = -1$`, html: R`<p>From $1 + a + a^2 = 0$, subtract $1$ from both sides: $a + a^2 = -1$. Check: $a + a^2 = (-0.5 + j0.866) + (-0.5 - j0.866) = -1$.</p>` },
        /* 4 */ { type: 'derive', symbolic: true, title: 'Positive- and zero-sequence impedance of a transposed line', colors: { Z: 1, M: 2, Ia: 3, Ib: 6, Ic: 7, s: 4, Iz: 5 }, steps: [
          { kind: 'start', label: 'KVL along phase a', from: R`\Delta V_a=ZI_a+MI_b+MI_c`, to: R`\Delta V_a=\T{Z-1}{Z}\,\T{Ia-1}{I_a}+\T{M-1}{M}\,\T{Ib-1}{I_b}+\T{M-2}{M}\,\T{Ic-1}{I_c}`,
            why: R`Its own current through $Z$, plus the voltages induced by the currents in $b$ and $c$ through the mutual impedance $M$.` },
          { kind: 'sub', label: R`Positive sequence: $I_b = a^2I_a$, $I_c = aI_a$`, from: R`\Delta V_a=\T{Z-1}{Z}\,\T{Ia-1}{I_a}+\T{M-1}{M}\,\T{Ib-1}{I_b}+\T{M-2}{M}\,\T{Ic-1}{I_c}\qquad I_b=\T{Ib-2}{a^2I_a},\ I_c=\T{Ic-2}{aI_a}`,
            to: R`\Delta V_a=\T{Z-1}{Z}\,\T{Ia-1}{I_a}+\T{M-1}{M}\,\T{Ib-2}{a^2I_a}+\T{M-2}{M}\,\T{Ic-2}{aI_a}`, arrows: { 'Ib-2': 'Ib = a²Ia', 'Ic-2': 'Ic = aIa' },
            why: R`In a positive-sequence set, $b$ lags $a$ by $120^\circ$ (factor $a^2$) and $c$ lags $b$ by another $120^\circ$ (factor $a$).` },
          { kind: 'factor', label: R`Take out the common factor $I_a$`, from: R`\Delta V_a=\T{Z-1}{Z}\,\T{Ia-1}{I_a}+\T{M-1}{M}\,\T{s-1}{a^2}\,\T{Ia-2}{I_a}+\T{M-2}{M}\,\T{s-2}{a}\,\T{Ia-3}{I_a}`,
            to: R`\Delta V_a=(\T{Z-1}{Z}+\T{M-1}{M}\,\T{s-1}{a^2}+\T{M-2}{M}\,\T{s-2}{a})\,\T{Ia-1}{I_a}`, map: { 'Ia-2': 'Ia-1', 'Ia-3': 'Ia-1' }, arrows: { 'Ia-3': 'common factor' },
            why: R`All three terms end in $I_a$ (distributive law backwards).` },
          { kind: 'factor', label: R`Take out the common factor $M$`, to: R`\Delta V_a=(\T{Z-1}{Z}+\T{M-1}{M}\,(\T{s-1}{a^2}+\T{s-2}{a}))\,\T{Ia-1}{I_a}`, map: { 'M-2': 'M-1' }, arrows: { 'M-2': 'common factor' },
            why: R`Both mutual terms contain $M$.` },
          { kind: 'sub', label: R`$a^2 + a = -1$`, from: R`\Delta V_a=(Z+M\,\T{s-3}{(a^2+a)})\,I_a\qquad a^2+a=\T{s-4}{-1}`, to: R`\Delta V_a=(Z+M\cdot(\T{s-4}{-1}))\,I_a`, arrows: { 's-4': 'from 1 + a + a² = 0' },
            why: R`The refresher above: $1 + a + a^2 = 0$ minus $1$ on both sides.` },
          { kind: 'calc', label: R`$+M\cdot(-1) = -M$`, to: R`\Delta V_a=(\T{Z-1}{Z}-\T{M-1}{M})\,I_a`, why: 'Plus times minus is minus.' },
          { kind: 'result', label: R`Both sides $\div I_a$: the impedance positive-sequence current sees`, to: R`Z_1=\frac{\Delta V_a}{I_a}=\T{Z-1}{Z}-\T{M-1}{M}`, why: R`Negative sequence ($I_b = aI_a$, $I_c = a^2I_a$) gives $a + a^2 = -1$ again, so $Z_2 = Z - M = Z_1$.` },
          { kind: 'sub', label: R`Zero sequence: $I_a = I_b = I_c = I_0$`, from: R`\Delta V_a=Z\,\T{Ia-1}{I_a}+M\,\T{Ib-1}{I_b}+M\,\T{Ic-1}{I_c}\qquad I_a=I_b=I_c=\T{Iz-1}{I_0}`,
            to: R`\Delta V_a=Z\,\T{Iz-1}{I_0}+M\,\T{Iz-2}{I_0}+M\,\T{Iz-3}{I_0}`, map: { 'Iz-1': ['Iz-1', 'Iz-2', 'Iz-3'] }, arrows: { 'Iz-1': 'all three = I0' },
            why: R`Zero-sequence currents are equal and in phase in all three conductors.` },
          { kind: 'factor', label: R`Take out the common factor $I_0$`, to: R`\Delta V_a=(Z+M+M)\,\T{Iz-1}{I_0}`, map: { 'Iz-2': 'Iz-1', 'Iz-3': 'Iz-1' }, arrows: { 'Iz-3': 'common factor' },
            why: R`Each term ends in $I_0$.` },
          { kind: 'calc', label: R`$M + M = 2M$`, to: R`\Delta V_a=(\T{Z-1}{Z}+\T{M-1}{2M})\,I_0`, why: 'Now the mutual terms add instead of cancelling.' },
          { kind: 'result', label: R`Both sides $\div I_0$`, to: R`Z_0=\frac{\Delta V_a}{I_0}=\T{Z-1}{Z}+\T{M-1}{2M}`, why: R`For positive sequence the neighbours' currents partly cancel ($-M$); for zero sequence they all push the same way ($+2M$). That is why $Z_0$ is much larger than $Z_1$.` },
        ] },
        /* 5 */ { type: 'derive', title: R`With numbers: $Z = j1.2\ \Omega$, $M = j0.4\ \Omega$`, given: R`\T{Z-0}{Z}=j1.2\ \Omega,\quad \T{M-0}{M}=j0.4\ \Omega`, colors: { Z: 1, M: 2 }, steps: [
          { kind: 'sub', label: 'Put the values into Z1', from: R`Z_1=\T{Z-x}{Z}-\T{M-x}{M}\qquad Z=\T{Z-1}{j1.2},\ M=\T{M-1}{j0.4}`, to: R`Z_1=\T{Z-1}{j1.2}-\T{M-1}{j0.4}`, arrows: { 'Z-1': 'Z = j1.2 Ω', 'M-1': 'M = j0.4 Ω' },
            why: 'Each number keeps the colour of its symbol.' },
          { kind: 'calc', label: R`$j1.2 - j0.4$`, to: R`Z_1=Z_2=j0.8\ \Omega`, why: R`Imaginary parts subtract like ordinary numbers.` },
          { kind: 'sub', label: 'Put the values into Z0', from: R`Z_0=\T{Z-x}{Z}+2\,\T{M-x}{M}\qquad Z=\T{Z-1}{j1.2},\ M=\T{M-1}{j0.4}`, to: R`Z_0=\T{Z-1}{j1.2}+2\cdot\T{M-1}{j0.4}`, arrows: { 'Z-1': 'Z', 'M-1': 'M' },
            why: 'Same values, the zero-sequence formula.' },
          { kind: 'calc', label: R`$j1.2 + j0.8$`, to: R`Z_0=j2.0\ \Omega`, why: R`$2\cdot j0.4 = j0.8$.` },
          { kind: 'calc', label: 'Compare', to: R`\frac{Z_0}{Z_1}=\frac{j2.0}{j0.8}=2.5`, why: R`The lecture's rule of thumb: $Z_0$ is about 2–3.5 times $Z_1$.` },
          { kind: 'check', label: 'Recover Z from the sequence values', from: R`Z=\frac{Z_0+2Z_1}{3}`, to: R`Z=\frac{j2.0+2\cdot j0.8}{3}=\frac{j3.6}{3}=j1.2\ \Omega\ \checkmark`,
            why: R`$Z_0 + 2Z_1 = (Z+2M) + 2(Z-M) = 3Z$, so this must give back $Z$.` },
        ] },
        /* 6 */ { type: 'callout', kind: 'key', title: 'Transposed line', html: R`$$Z_1 = Z_2 = Z - M, \qquad Z_0 = Z + 2M \approx 2\ldots3.5\times Z_1$$<p>The exact $Z_0$ also depends on the ground and ground wires. Untransposed lines do not diagonalize, and the sequences couple.</p>` },
        /* 7 */ { type: 'figure', svg: FIG_MACHINE, caption: R`Sequence circuits of a synchronous machine grounded through $Z_n$. Only the positive network has a source; the neutral impedance appears as $3Z_n$ in the zero network.` },
        /* 8 */ { type: 'derive', symbolic: true, title: R`Why the neutral impedance counts three times`, colors: { Zg: 1, Zn: 2, Iz: 3, In: 4, Zz: 5 }, steps: [
          { kind: 'start', label: 'KVL from terminal a through the winding and Zn to ground', from: R`V_{a0}=-Z_{0g}I_{a0}-Z_nI_n`, to: R`V_{a0}=-\T{Zg-1}{Z_{0g}}\,\T{Iz-1}{I_{a0}}-\T{Zn-1}{Z_n}\,\T{In-1}{I_n}`,
            why: R`The machine has no zero-sequence EMF. The winding carries $I_{a0}$; the neutral impedance carries the whole neutral current $I_n$. Both drops lower the terminal voltage.` },
          { kind: 'sub', label: R`$I_n = I_a + I_b + I_c = 3I_{a0}$`, from: R`V_{a0}=-\T{Zg-1}{Z_{0g}}\,\T{Iz-1}{I_{a0}}-\T{Zn-1}{Z_n}\,\T{In-1}{I_n}\qquad I_n=\T{In-2}{3I_{a0}}`, to: R`V_{a0}=-\T{Zg-1}{Z_{0g}}\,\T{Iz-1}{I_{a0}}-\T{Zn-1}{Z_n}\cdot\T{In-2}{3I_{a0}}`, arrows: { 'In-2': 'In = 3Ia0' },
            why: R`Positive and negative parts add to zero in the neutral; the three zero-sequence parts add up.` },
          { kind: 'factor', label: R`Take out the common factor $-I_{a0}$`, from: R`V_{a0}=-\T{Zg-1}{Z_{0g}}\,\T{Iz-1}{I_{a0}}-\T{Zn-1}{3Z_n}\,\T{Iz-2}{I_{a0}}`, to: R`V_{a0}=-(\T{Zg-1}{Z_{0g}}+\T{Zn-1}{3Z_n})\,\T{Iz-1}{I_{a0}}`, map: { 'Iz-2': 'Iz-1' }, arrows: { 'Iz-2': 'common factor' },
            why: R`Both terms are minus something times $I_{a0}$.` },
          { kind: 'result', label: 'Name the bracket Z0', to: R`V_{a0}=-\T{Zz-1}{Z_0}\,I_{a0},\qquad Z_0=\T{Zg-1}{Z_{0g}}+\T{Zn-1}{3Z_n}`,
            why: R`The zero-sequence network is a single-phase circuit carrying $I_{a0}$; to give the right drop it needs $3Z_n$. A solidly grounded neutral has $Z_n = 0$; an ungrounded one has $Z_n = \infty$ (open).` },
        ] },
        /* 9 */ { type: 'derive', title: R`With numbers: $Z_{0g} = j0.05$ pu, $Z_n = j0.04$ pu`, given: R`\T{Zg-0}{Z_{0g}}=j0.05\text{ pu},\quad \T{Zn-0}{Z_n}=j0.04\text{ pu}`, colors: { Zg: 1, Zn: 2 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: R`Z_0=\T{Zg-x}{Z_{0g}}+3\,\T{Zn-x}{Z_n}\qquad Z_{0g}=\T{Zg-1}{j0.05},\ Z_n=\T{Zn-1}{j0.04}`, to: R`Z_0=\T{Zg-1}{j0.05}+3\cdot\T{Zn-1}{j0.04}`, arrows: { 'Zg-1': 'Z0g', 'Zn-1': 'Zn' },
            why: 'Each number keeps the colour of its symbol.' },
          { kind: 'calc', label: R`$3\cdot j0.04 = j0.12$`, to: R`Z_0=j0.05+j0.12=j0.17\text{ pu}`, why: 'The neutral impedance dominates: it is tripled.' },
          { kind: 'check', label: R`Drops for $I_{a0} = 1$ pu`, from: R`-Z_{0g}I_{a0}-Z_n\cdot 3I_{a0}`, to: R`-j0.05\cdot 1-j0.04\cdot 3=-j0.17=-Z_0\cdot 1\ \checkmark`,
            why: R`The winding drop plus the neutral drop (with $3I_{a0}$ in it) equals $Z_0$ times $I_{a0}$.` },
        ] },
        /* 10 */ { type: 'callout', kind: 'def', title: 'Machine and transformer sequence impedances', html: R`<ul><li><b>Synchronous machine:</b> positive network $E$ behind $Z_1$ (subtransient $X''_d$ for faults); negative $Z_2$, no source; zero $Z_0 = Z_{0g} + 3Z_n$, open if the star point is not grounded.</li><li><b>Transformer:</b> $Z_1 = Z_2 = Z_0 =$ the leakage impedance from the equivalent circuit. Whether zero-sequence current can pass depends on the winding connection (next lesson).</li></ul>` },
        /* 11 */ { type: 'guided', title: 'Your turn: a line and a machine', problem: R`A transposed line has self-impedance $Z = j0.9\ \Omega$ and mutual impedance $M = j0.3\ \Omega$ per phase. A generator has $Z_{0g} = j0.06$ pu and is grounded through $Z_n = j0.05$ pu. Find the sequence impedances (give the imaginary parts).`, steps: [
          { prompt: R`Line, positive sequence: $Z_1 = Z - M$. Imaginary part of $Z_1$ in $\Omega$?`, ask: { kind: 'numeric', answer: '0.6', tol: 0.01, label: 'Im Z1 =' }, hint: R`$j0.9 - j0.3$.`, reveal: R`$Z_1 = j0.9 - j0.3 = j0.6\ \Omega$, and $Z_2 = Z_1 = j0.6\ \Omega$.` },
          { prompt: R`Line, zero sequence: $Z_0 = Z + 2M$. Imaginary part in $\Omega$?`, ask: { kind: 'numeric', answer: '1.5', tol: 0.01, label: 'Im Z0 =' }, hint: R`$2\cdot j0.3 = j0.6$.`, reveal: R`$Z_0 = j0.9 + j0.6 = j1.5\ \Omega$.` },
          { prompt: 'Compare the two.', show: R`$Z_0/Z_1 = 1.5/0.6 = 2.5$`, why: 'Within the typical 2–3.5 range.' },
          { prompt: R`Generator zero-sequence impedance $Z_0 = Z_{0g} + 3Z_n$. Imaginary part in pu?`, ask: { kind: 'numeric', answer: '0.21', tol: 0.01, label: 'Im Z0 =' }, hint: R`$3\cdot j0.05 = j0.15$.`, reveal: R`$Z_0 = j0.06 + j0.15 = j0.21$ pu.` },
        ], finale: R`$Z - M$ and $Z + 2M$ for the line, $Z_{0g} + 3Z_n$ for the machine.` },
        /* 12 */ { type: 'quiz', question: R`Why does a neutral impedance $Z_n$ appear as $3Z_n$ in the zero-sequence network?`, choices: ['Because there are three phases, so every impedance is tripled', R`Because the neutral carries $I_n = 3I_{a0}$, while the zero-sequence network carries only $I_{a0}$`, 'Because zero-sequence voltages are three times larger', R`Because $Z_n$ is measured line to line`], answer: 1,
          explain: R`The drop across $Z_n$ is $Z_n\cdot 3I_{a0}$. In a single-phase network carrying $I_{a0}$, the same drop needs an impedance $3Z_n$. Phase impedances are not tripled.` },
        /* 13 */ { type: 'quiz', question: R`The line currents add to $I_a + I_b + I_c = 0.9\angle 30^\circ$ A. The zero-sequence current $I_{a0}$ is`, choices: ['0', R`$0.3\angle 30^\circ$ A`, R`$0.9\angle 30^\circ$ A`, R`$2.7\angle 30^\circ$ A`], answer: 1,
          explain: R`$I_{a0} = \frac13(I_a + I_b + I_c) = 0.3\angle 30^\circ$ A. The neutral current is $0.9\angle 30^\circ$ A $= 3I_{a0}$.` },
      ],
      lecture: [
        { say: 'Now we know how to split currents into sequences. Next question: what impedance does each sequence see? Those are the sequence impedances Z 1, Z 2 and Z 0. A line, a machine and a transformer each answer differently.',
          show: { type: 'board', title: 'Today: the line', tex: R`Z_1 = Z_2 = Z - M, \qquad Z_0 = Z + 2M` } },
        { say: 'Three facts first. The neutral current I n is the sum of the line currents I a, I b and I c, which is 3 times the zero sequence current I a 0. With no neutral, there is no zero sequence current I a 0. And the line to line voltages V a b, V b c and V c a never have a zero sequence part.', clear: true,
          show: { type: 'board', title: 'Three facts', tex: R`I_n = I_a + I_b + I_c = 3I_{a0}`, html: R`no neutral: $I_{a0} = 0$ · line-to-line voltages: no zero sequence` } },
        { say: 'Here is a transposed line. Each conductor has its own impedance Z, and every pair of conductors is coupled by the same mutual impedance M.', clear: true, show: 2 },
        { say: 'One fact we will need: since 1 plus a plus a squared is zero, a plus a squared is minus 1.', show: { type: 'board', tex: R`a + a^2 = -1` } },
        { say: 'K V L along phase a: the voltage drop delta V a is its own current I a times the self impedance Z, plus the currents of b and c, I b and I c, times the mutual impedance M.', clear: true, show: 4, step: 0 },
        { say: 'For positive sequence, the current in phase b, I b, is a squared times the current in phase a, I a. The current in phase c, I c, is a times the current in phase a, I a. Substitute them.', step: 1, moves: { 'Ib-2': 'a squared times the current in phase a, I a, takes the place of the current in phase b, I b.', 'Ic-2': 'a times the current in phase a, I a, takes the place of the current in phase c, I c.' } },
        { say: 'Every term ends in the current in phase a, I a. Take the current I a out as a common factor.', step: 2, moves: { 'Ia-3': 'The phase a currents I a leave their places and collect outside a bracket.' } },
        { say: 'Both mutual terms contain the mutual impedance M. Take the mutual impedance M out too.', step: 3, moves: { 'M-2': 'The second mutual impedance M merges with the first, leaving a squared plus a in a small bracket.' } },
        { say: 'a squared plus a is minus 1.', step: 4, moves: { 's-4': 'Minus 1 replaces the bracket.' } },
        { say: 'Plus the mutual impedance M, times minus 1, is minus the mutual impedance M.', step: 5 },
        { say: 'Divide both sides by the current in phase a, I a. The impedance that positive sequence current sees, the positive sequence impedance Z 1, is the self impedance Z minus the mutual impedance M. Negative sequence gives the same, so the negative sequence impedance Z 2 equals the positive sequence impedance Z 1.', step: 6 },
        { say: 'Zero sequence: all three currents are equal, the same zero sequence current I 0.', step: 7, moves: { 'Iz-1': 'The zero sequence current I 0 drops into all three places.' } },
        { say: 'Take out the zero sequence current I 0.', step: 8, moves: { 'Iz-3': 'The zero sequence currents I 0 collect outside the bracket.' } },
        { say: 'One mutual impedance M plus another is 2 times the mutual impedance, 2 M.', step: 9 },
        { say: 'Divide by the zero sequence current I 0: the zero sequence impedance Z 0 is the self impedance Z plus 2 times the mutual impedance M. The neighbours no longer cancel, they push the same way. That is why the zero sequence impedance Z 0 is so much bigger.', step: 10 },
        { say: 'With numbers: the self impedance Z is j 1.2 ohms and the mutual impedance M is j 0.4 ohms.', clear: true, show: 5, step: 0, moves: { 'Z-1': 'j 1.2 takes the place of the self impedance Z.', 'M-1': 'j 0.4 takes the place of the mutual impedance M.' } },
        { say: 'j 1.2 minus j 0.4 is j 0.8 ohms, for both the positive sequence impedance Z 1 and the negative sequence impedance Z 2.', step: 1 },
        { say: 'Now the formula for the zero sequence impedance Z 0, same values.', step: 2, moves: { 'Z-1': 'j 1.2 for the self impedance Z.', 'M-1': 'j 0.4 for the mutual impedance M, twice.' } },
        { say: 'j 1.2 plus j 0.8 is j 2 ohms: that is the zero sequence impedance Z 0.', step: 3 },
        { say: 'The zero sequence impedance Z 0 is 2.5 times the positive sequence impedance Z 1, right in the typical range of 2 to 3.5.', step: 4 },
        { say: 'Check: the zero sequence impedance Z 0 plus 2 times the positive sequence impedance Z 1, divided by 3, must give back the self impedance Z. It gives j 1.2 ohms.', step: 5 },
        { say: 'Now the synchronous machine. Only the positive network has a source, the internal voltage E a. Negative has just the negative sequence impedance Z 2. Zero has the zero sequence impedance of the winding, Z 0 g, plus 3 times the neutral impedance Z n.', clear: true, show: 7 },
        { say: 'Why 3 times the neutral impedance Z n? K V L from the terminal through the winding impedance Z 0 g and the neutral impedance Z n to ground.', show: 8, step: 0 },
        { say: 'The neutral carries all three zero sequence currents I a 0: the neutral current I n is 3 times the zero sequence current I a 0.', step: 1, moves: { 'In-2': '3 times the zero sequence current I a 0 takes the place of the neutral current I n.' } },
        { say: 'Take out minus the zero sequence current I a 0.', step: 2, moves: { 'Iz-2': 'The second zero sequence current I a 0 joins the first outside the bracket.' } },
        { say: 'The bracket is the zero sequence impedance Z 0: the winding impedance Z 0 g plus 3 times the neutral impedance Z n.', step: 3 },
        { say: 'With the winding impedance Z 0 g equal to j 0.05 and the neutral impedance Z n equal to j 0.04 per unit.', clear: true, show: 9, step: 0, moves: { 'Zg-1': 'j 0.05 for the winding impedance Z 0 g.', 'Zn-1': 'j 0.04 for the neutral impedance Z n.' } },
        { say: '3 times j 0.04 is j 0.12, so the zero sequence impedance Z 0 is j 0.17 per unit.', step: 1 },
        { say: 'Check with the zero sequence current I a 0 equal to 1: the two drops add up to j 0.17.', step: 2 },
        { say: 'Transformers are simpler: the same leakage impedance Z leakage in all three sequences, so the sequence impedances Z 1, Z 2 and Z 0 are all equal. Only the zero sequence path depends on the winding connection. That is the next lesson.',
          show: { type: 'board', title: 'Transformer', tex: R`Z_1 = Z_2 = Z_0 = Z_{\text{leakage}}`, html: 'the zero path depends on the winding connection' } },
        { say: 'Your turn: a line and a machine with new numbers.', clear: true, show: 11 },
        { say: 'Good. For the line, the self impedance Z minus the mutual impedance M gave the positive sequence impedance Z 1, and Z plus 2 M gave the zero sequence impedance Z 0. For the neutral: 3 times the neutral impedance Z n.' },
        { say: 'A question about that factor 3.', show: 12 },
        { say: 'Right: the neutral carries 3 times the zero sequence current I a 0, so the single phase zero network needs 3 times the neutral impedance Z n to give the same drop.' },
        { say: 'And one about the neutral current I n.', show: 13 },
        { say: 'Right: the zero sequence current I a 0 is one third of the sum, 0.3 amperes at 30 degrees.', write: R`I_{a0} = \tfrac13\cdot 0.9\angle 30^\circ = 0.3\angle 30^\circ\text{ A}` },
        { say: 'To sum up the sequence impedances Z 1, Z 2 and Z 0.', clear: true, show: { type: 'board', title: 'Sequence impedances', tex: R`\text{line: } Z_1 = Z_2 = Z - M,\ Z_0 = Z + 2M \qquad \text{machine: } Z_0 = Z_{0g} + 3Z_n` } },
      ],
    },
    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'sequence-networks',
      title: 'Building the sequence networks from a one-line diagram',
      blocks: [
        /* 0 */ { type: 'text', html: R`<p>Fault calculations need the three sequence networks of the whole system. The positive and negative networks have the same shape as the one-line diagram. The zero network is different, because zero-sequence current needs a path to ground, and transformer windings decide where that path exists.</p>` },
        /* 1 */ { type: 'callout', kind: 'def', title: 'Zero-sequence current and windings', html: R`<ul><li>A <b>star</b> (Y) winding passes zero-sequence current only if its star point is grounded (the return path for $3I_{a0}$).</li><li>A <b>delta</b> (Δ) lets zero-sequence current circulate inside the delta, but none flows in the lines connected to it.</li><li>Neglecting magnetizing current, one side of a transformer carries current only if the other side does.</li></ul>` },
        /* 2 */ { type: 'figure', svg: FIG_TRAFO, caption: R`Zero-sequence equivalents. Only Yg–Yg (both neutrals grounded) connects H to L. Yg–Δ connects the grounded-star side to the reference bus; the Δ side is open. Δ–Δ and any ungrounded star: open.` },
        /* 3 */ { type: 'table', head: ['Connection', 'Zero-sequence network'], rows: [
          ['Yg–Yg', R`$Z_0$ in series from H to L`],
          ['Yg–Δ', R`H to reference through $Z_0$ ($3Z_n$ in series if grounded through $Z_n$); L open`],
          ['Y–Δ (star ungrounded)', 'open on both sides'],
          ['Δ–Δ', 'open on both sides (current only circulates in the deltas)'],
          ['Y–Yg (one star ungrounded)', 'open: no path through'],
        ] },
        /* 4 */ { type: 'callout', kind: 'key', title: 'Recipe: three networks from a one-line diagram', html: R`<ol><li><b>Positive:</b> every element by its $Z_1$; machines as EMF behind $Z_1$.</li><li><b>Negative:</b> same shape, $Z_2$ values, no sources. Neutral impedances do not appear in either.</li><li><b>Zero:</b> machine branches $Z_0 + 3Z_n$ (open if ungrounded), lines $Z_0$, transformers by the table. Any impedance in a neutral appears as $3Z_n$.</li></ol><p>All values in per unit on one common base.</p>` },
        /* 5 */ { type: 'figure', svg: FIG_SYS, caption: R`Worked example. Base 50 MVA, 11 kV at the generator (so 110 kV on the line). G: 25 MVA, 11 kV, $X'' = 0.2$, $X_2 = 0.16$, $X_0 = 0.05$, $X_n = 0.04$ pu. T1: 50 MVA, 11/110 kV, $X = 10\,\%$, Δ–Yg. Line: $X_1 = 24.2\ \Omega$, $X_0 = 2.5X_1$. T2: 25 MVA, 110/11 kV, $X = 8\,\%$, Yg–Δ. M: 20 MVA, 11 kV, $X'' = X_2 = 0.2$, $X_0 = 0.08$ pu, ungrounded.` },
        /* 6 */ { type: 'refresher', title: 'per-unit values', html: R`<p>$Z_{\text{pu}} = Z_{\Omega}/Z_b$ with $Z_b = U_b^2/S_b$ (line-to-line base voltage, three-phase base power). The base voltage changes across a transformer by its turns ratio; the base power is the same everywhere. A machine's per-unit values are given on its own rating.</p>` },
        /* 7 */ { type: 'derive', symbolic: true, title: 'Change of base for a per-unit impedance', colors: { po: 1, pn: 2, bo: 3, bn: 4, S: 5, U: 6 }, steps: [
          { kind: 'start', label: 'The ohms do not depend on the base', from: R`Z_{\Omega}=X\cdot Z_b`, to: R`\T{po-1}{X_{\mathrm{old}}}\,\T{bo-1}{Z_{b,\mathrm{old}}}=\T{pn-1}{X_{\mathrm{new}}}\,\T{bn-1}{Z_{b,\mathrm{new}}}`,
            why: R`Per-unit value times base impedance gives ohms, on the old base and on the new base alike.` },
          { kind: 'both', label: R`Both sides $\div Z_{b,\mathrm{new}}$`, to: R`\frac{\T{po-1}{X_{\mathrm{old}}}\,\T{bo-1}{Z_{b,\mathrm{old}}}}{\T{bn-1}{Z_{b,\mathrm{new}}}}=\T{pn-1}{X_{\mathrm{new}}}`, arrows: { 'bn-1': '÷ Zb,new on both sides' },
            why: R`Dividing both sides by the new base impedance leaves $X_{\mathrm{new}}$ alone.` },
          { kind: 'result', label: 'Read it from right to left', to: R`\T{pn-1}{X_{\mathrm{new}}}=\T{po-1}{X_{\mathrm{old}}}\,\frac{\T{bo-1}{Z_{b,\mathrm{old}}}}{\T{bn-1}{Z_{b,\mathrm{new}}}}`, arrows: { 'pn-1': 'swap sides' },
            why: R`$a = b$ is the same as $b = a$.` },
          { kind: 'sub', label: R`$Z_b = U^2/S$ on each base`, from: R`X_{\mathrm{new}}=X_{\mathrm{old}}\,\frac{\T{bo-1}{Z_{b,\mathrm{old}}}}{\T{bn-1}{Z_{b,\mathrm{new}}}}\qquad Z_{b,\mathrm{old}}=\T{bo-2}{\frac{U_{\mathrm{old}}^2}{S_{\mathrm{old}}}},\ Z_{b,\mathrm{new}}=\T{bn-2}{\frac{U_{\mathrm{new}}^2}{S_{\mathrm{new}}}}`,
            to: R`X_{\mathrm{new}}=X_{\mathrm{old}}\,\frac{\T{bo-2}{U_{\mathrm{old}}^2/S_{\mathrm{old}}}}{\T{bn-2}{U_{\mathrm{new}}^2/S_{\mathrm{new}}}}`, arrows: { 'bo-2': 'old base', 'bn-2': 'new base' },
            why: R`The base impedance from base voltage and base power.` },
          { kind: 'result', label: 'Dividing by a fraction = multiplying by its flip', to: R`X_{\mathrm{new}}=X_{\mathrm{old}}\cdot\T{S-1}{\frac{S_{\mathrm{new}}}{S_{\mathrm{old}}}}\cdot\T{U-1}{\left(\frac{U_{\mathrm{old}}}{U_{\mathrm{new}}}\right)^2}`,
            why: R`$\frac{U_o^2/S_o}{U_n^2/S_n} = \frac{U_o^2}{S_o}\cdot\frac{S_n}{U_n^2}$. When the rated voltage equals the base voltage (the usual case), the voltage factor is $1$ and only $S_{\mathrm{new}}/S_{\mathrm{old}}$ remains.` },
        ] },
        /* 8 */ { type: 'derive', title: R`With numbers: the generator's $X'' = 0.2$ pu (25 MVA, 11 kV) on the 50 MVA, 11 kV base`, given: R`\T{po-0}{X_{\mathrm{old}}}=0.2,\quad \T{S-0}{S_{\mathrm{new}}}=50,\quad \T{So-0}{S_{\mathrm{old}}}=25\text{ MVA},\quad \T{U-0}{U}=11\text{ kV}`, colors: { po: 1, S: 5, So: 7, U: 6 }, steps: [
          { kind: 'sub', label: 'Put the values in', from: R`X_{\mathrm{new}}=\T{po-x}{X_{\mathrm{old}}}\cdot\frac{\T{S-x}{S_{\mathrm{new}}}}{\T{So-x}{S_{\mathrm{old}}}}\cdot\left(\frac{\T{U-x}{U_{\mathrm{old}}}}{\T{U-y}{U_{\mathrm{new}}}}\right)^2\qquad \T{po-1}{0.2},\ \T{S-1}{50},\ \T{So-1}{25},\ \T{U-1}{11}`,
            to: R`X_{\mathrm{new}}=\T{po-1}{0.2}\cdot\frac{\T{S-1}{50}}{\T{So-1}{25}}\cdot\left(\frac{\T{U-1}{11}}{11}\right)^2`, arrows: { 'po-1': 'X old', 'S-1': 'S new', 'So-1': 'S old', 'U-1': 'U' },
            why: 'Machine rated at the base voltage, so the voltage ratio is 1.' },
          { kind: 'calc', label: R`$0.2\cdot 2\cdot 1$`, to: R`X_{\mathrm{new}}=0.2\cdot 2\cdot 1=0.40\text{ pu}`, why: 'Twice the base power, twice the per-unit value.' },
          { kind: 'check', label: 'Same ohms on both bases', from: R`X_{\mathrm{old}}\,Z_{b,\mathrm{old}}=X_{\mathrm{new}}\,Z_{b,\mathrm{new}}`, to: R`0.2\cdot\frac{11^2}{25}=0.968\ \Omega=0.40\cdot\frac{11^2}{50}\ \checkmark`, why: R`Both give $0.968\ \Omega$: the reactance itself did not change.` },
        ] },
        /* 9 */ { type: 'derive', title: 'The rest of the system on the 50 MVA base', steps: [
          { kind: 'calc', label: 'Generator X2, X0, Xn: the same factor 50/25 = 2', from: R`X_2=0.16,\ X_0=0.05,\ X_n=0.04`, to: R`X_2=0.32,\ X_0=0.10,\ X_n=0.08`, why: 'All on the machine rating, all doubled.' },
          { kind: 'calc', label: 'Zero-sequence generator branch: X0 + 3Xn', from: R`X_{G0}=X_0+3X_n`, to: R`X_{G0}=0.10+3\cdot 0.08=0.34`, why: 'The neutral reactance is tripled in the zero network.' },
          { kind: 'calc', label: 'T1 is rated 50 MVA: no change', from: R`X_{T1}=0.10`, to: R`X_{T1}=0.10`, why: 'Already on the base.' },
          { kind: 'calc', label: 'T2: 25 → 50 MVA', from: R`X_{T2}=0.08\cdot\frac{50}{25}`, to: R`X_{T2}=0.16`, why: 'Same rule as the generator.' },
          { kind: 'calc', label: 'Base impedance on the 110 kV line', from: R`Z_b=\frac{U_b^2}{S_b}`, to: R`Z_b=\frac{110^2}{50}=242\ \Omega`, why: R`kV squared over MVA gives ohms.` },
          { kind: 'calc', label: 'Line in per unit', from: R`X_{L1}=\frac{24.2}{242}`, to: R`X_{L1}=0.10,\quad X_{L0}=2.5\cdot 0.10=0.25`, why: R`Ohms divided by base ohms; zero sequence 250 % of positive.` },
          { kind: 'calc', label: 'Motor: 20 → 50 MVA', from: R`X_{M1}=X_{M2}=0.2\cdot\frac{50}{20}`, to: R`X_{M1}=X_{M2}=0.50,\quad X_{M0}=0.08\cdot 2.5=0.20`, why: R`Factor $50/20 = 2.5$. The motor star is ungrounded, so $X_{M0}$ will hang open.` },
        ] },
        /* 10 */ { type: 'figure', svg: FIG_NETS, caption: R`The three networks of the example. Zero: the generator is cut off by T1's Δ, T1 and T2 connect their grounded-star buses to the reference, bus 4 floats (T2's Δ and the ungrounded motor).` },
        /* 11 */ { type: 'guided', title: 'Your turn: per-unit sequence reactances', problem: R`Base 100 MVA, 11 kV at the generator, 110 kV on the line. Generator: 40 MVA, 11 kV, $X'' = 0.2$, $X_2 = 0.15$, $X_0 = 0.06$ pu, neutral grounded through $X_n = 0.05$ pu (own base). Step-up transformer: 60 MVA, 11/110 kV, $X = 12\,\%$, Δ on the generator side, Yg on the line side. Line: $X_1 = 18.15\ \Omega$, $X_0 = 250\,\%$ of $X_1$.`, steps: [
          { prompt: R`Factor $S_{\mathrm{new}}/S_{\mathrm{old}}$ for the generator?`, ask: { kind: 'numeric', answer: '2.5', tol: 0.01, label: 'factor =' }, hint: R`$100/40$.`, reveal: R`$100/40 = 2.5$ (voltage ratio $11/11 = 1$).` },
          { prompt: R`Generator $X_1 = X''$ on the new base, in pu?`, ask: { kind: 'numeric', answer: '0.5', tol: 0.01, label: 'X1 =' }, hint: R`$0.2\cdot 2.5$.`, reveal: R`$X_1 = 0.2\cdot 2.5 = 0.50$ pu.` },
          { prompt: 'The other generator values with the same factor:', show: R`$X_2 = 0.15\cdot 2.5 = 0.375,\quad X_0 = 0.06\cdot 2.5 = 0.15,\quad X_n = 0.05\cdot 2.5 = 0.125$ pu`, why: 'Everything given on the machine rating changes by the same factor.' },
          { prompt: R`The generator's branch in the zero-sequence network, $X_0 + 3X_n$, in pu?`, ask: { kind: 'numeric', answer: '0.525', tol: 0.01, label: 'X0 + 3Xn =' }, hint: R`$3\cdot 0.125 = 0.375$.`, reveal: R`$0.15 + 0.375 = 0.525$ pu.` },
          { prompt: R`Base impedance on the 110 kV line, in $\Omega$?`, ask: { kind: 'numeric', answer: '121', tol: 0.01, label: 'Zb =' }, hint: R`$U_b^2/S_b$ with kV and MVA.`, reveal: R`$Z_b = 110^2/100 = 121\ \Omega$.` },
          { prompt: R`Line $X_1$ in pu? ($X_0$ is then $2.5$ times that.)`, ask: { kind: 'numeric', answer: '0.15', tol: 0.01, label: 'X1 =' }, hint: R`$18.15/121$.`, reveal: R`$X_1 = 18.15/121 = 0.15$ pu, $X_0 = 0.375$ pu.` },
          { prompt: 'Transformer reactance on the 100 MVA base, in pu?', ask: { kind: 'numeric', answer: '0.2', tol: 0.01, label: 'XT =' }, hint: R`$0.12\cdot 100/60$.`, reveal: R`$X_T = 0.12\cdot\frac{100}{60} = 0.20$ pu in all three sequences.` },
          { prompt: 'In the zero-sequence network, the generator branch is', ask: { kind: 'choice', choices: ['connected through the transformer to the line', 'connected to the reference only, cut off from the line by the Δ winding', 'shorted to the reference', 'missing because the neutral is grounded'], answer: 1 }, hint: 'Which winding faces the generator?', reveal: R`The Δ faces the generator: no zero-sequence current passes. The generator's $j0.525$ hangs between its bus and the reference; the transformer's $j0.20$ connects the line side to the reference.` },
        ], finale: R`Change of base with $S_{\mathrm{new}}/S_{\mathrm{old}}$, ohms over $U_b^2/S_b$, $3X_n$ in the zero network, and the transformer connection decides the zero-sequence path.` },
        /* 12 */ { type: 'quiz', question: R`A Yg–Δ transformer, star grounded on side H. In the zero-sequence network,`, choices: [R`H connects through $Z_0$ to L`, R`H connects through $Z_0$ to the reference bus; L is open`, 'both sides are open', R`L connects through $Z_0$ to the reference bus; H is open`], answer: 1,
          explain: R`The grounded star gives zero-sequence current a path; the delta balances it internally, so H sees $Z_0$ to ground. No zero-sequence current can flow in the lines on the delta side.` },
        /* 13 */ { type: 'quiz', question: 'Which transformer connection lets zero-sequence current pass from one side to the other?', choices: ['Yg–Δ', 'Δ–Δ', 'Yg–Yg (both neutrals grounded)', 'Y–Yg (one neutral ungrounded)'], answer: 2,
          explain: 'Both sides need a return path through a grounded star point; only Yg–Yg has one on each side.' },
      ],
      lecture: [
        { say: 'To calculate a fault we need the three sequence networks of the whole system. The positive and negative networks copy the system element by element. The zero network does not, and transformers are the reason.', show: 10 },
        { say: 'A star winding passes zero sequence current I a 0 only if its star point is grounded. A delta lets it circulate inside, but none reaches the lines.', clear: true,
          show: { type: 'board', title: 'Zero sequence and windings', html: R`grounded star: passes $3I_{a0}$ · ungrounded star: blocks it · delta: circulates inside, none in the lines` } },
        { say: 'That gives these zero sequence equivalents. Yg to Yg: the zero sequence impedance Z 0 in series from the high side to the low side, the only connection that passes zero sequence through.', clear: true, show: 2 },
        { say: 'Yg to delta: the grounded side sees the zero sequence impedance Z 0 down to the reference, and the delta side is open. Delta to delta, or any ungrounded star: open.', write: { html: R`Yg–Δ: $Z_0$ to the reference on the Yg side · Δ–Δ, Y: open` } },
        { say: 'The recipe has three steps. Positive network with the sources E and the positive sequence impedances Z 1. Negative network: same shape with the negative sequence impedances Z 2, no sources. Zero network: machine branches with the zero sequence impedance Z 0 plus 3 times the neutral impedance Z n, and the transformers by the table.',
          show: { type: 'board', title: 'Three networks', tex: R`\text{positive: } E,\ Z_1 \qquad \text{negative: } Z_2 \qquad \text{zero: } Z_0 + 3Z_n` } },
        { say: 'Here is our example: a generator grounded through a neutral reactance X n, a delta to grounded star step up transformer, a line, a grounded star to delta step down transformer, and an ungrounded motor.', clear: true, show: 5 },
        { say: 'All values must be on one base, 50 megavolt amperes. Remember: the base impedance Z b is the base voltage U b squared, divided by the base power S b.', show: { type: 'board', tex: R`Z_b = \frac{U_b^2}{S_b}` } },
        { say: 'How do we move a per unit reactance X to a new base? Start from the fact that the impedance in ohms, Z ohms, does not change.', clear: true, show: 7, step: 0 },
        { say: 'Divide both sides by the new base impedance Z b new.', step: 1, moves: { 'bn-1': 'The new base impedance Z b new leaves the right side and goes underneath the left.' } },
        { say: 'Read it from right to left.', step: 2, moves: { 'pn-1': 'The new per unit reactance X new crosses to the left side.' } },
        { say: 'Write each base impedance Z b as the base voltage U squared, over the base power S.', step: 3, moves: { 'bo-2': 'The old base voltage U old squared, divided by the old base power S old, replaces the old base impedance Z b old.', 'bn-2': 'The new base voltage U new squared, divided by the new base power S new, replaces the new base impedance Z b new.' } },
        { say: 'Dividing by a fraction means multiplying by its flip. So the new per unit reactance X new is the old per unit reactance X old, times the new base power S new divided by the old base power S old. Then times the ratio of the old base voltage U old to the new base voltage U new, squared.', step: 4 },
        { say: 'The generator: its subtransient reactance X double dash is 0.2 on its own 25 megavolt amperes. Move it to 50 megavolt amperes.', clear: true, show: 8, step: 0, moves: { 'po-1': '0.2 for the old per unit reactance X old.', 'S-1': '50 for the new base power S new.', 'So-1': '25 for the old base power S old.', 'U-1': 'And 11 kilovolts for the base voltage U, the same on both bases.' } },
        { say: '0.2 times 2 times 1 is 0.40 per unit.', step: 1 },
        { say: 'Check: both give 0.968 ohms. The reactance X double dash itself did not change, only its yardstick.', step: 2 },
        { say: 'Now the rest of the system. The generator reactances X 2, X 0 and X n all double.', clear: true, show: 9, step: 0 },
        { say: 'The zero sequence branch of the generator, X G 0, is its zero sequence reactance X 0 plus 3 times the neutral reactance X n: 0.10 plus 0.24, which is 0.34.', step: 1 },
        { say: 'Transformer 1 is already rated 50 megavolt amperes, so its reactance X T 1 stays 0.10.', step: 2 },
        { say: 'Transformer 2 is rated 25 megavolt amperes, so its reactance X T 2 doubles from 0.08 to 0.16.', step: 3 },
        { say: 'On the 110 kilovolt line the base impedance Z b is 110 squared over 50, which is 242 ohms.', step: 4 },
        { say: 'The line reactance X L 1 is 24.2 ohms over 242, which is 0.10 per unit, and the zero sequence reactance X L 0 is 2.5 times that, 0.25.', step: 5 },
        { say: 'The motor goes from 20 to 50 megavolt amperes: its positive sequence reactance X M 1 is 0.2 times 2.5, which is 0.50, and its zero sequence reactance X M 0 becomes 0.20.', step: 6 },
        { say: 'And here are the three networks. Positive: both sources, E G and E M, all reactances in a chain. Negative: the same chain with no sources, and the generator at 0.32.', clear: true, show: 10 },
        { say: 'Zero: the generator is cut off by the delta of transformer 1. Transformers 1 and 2 connect their grounded star buses to the reference. Bus 4 floats, because transformer 2 has its delta there and the motor is ungrounded.', write: { html: 'zero: generator cut off by the Δ of T1 · bus 4 floats' } },
        { say: 'Your turn: per unit sequence reactances for a generator, a transformer and a line.', clear: true, show: 11 },
        { say: 'Well done. Change of base, 3 times the neutral reactance X n, and the delta that hides the generator from the zero network.' },
        { say: 'A question on transformer connections.', show: 12 },
        { say: 'Right: the grounded side sees the zero sequence impedance Z 0 to the reference, and the delta side is open.' },
        { say: 'And one more.', show: 13 },
        { say: 'Right: only Yg to Yg has a return path on both sides.' },
        { say: 'To sum up: one base for everything, 3 times the neutral impedance Z n in the zero network, and the transformer connections decide where zero sequence current I a 0 can flow.', clear: true, show: { type: 'board', title: 'Sequence networks', tex: R`X_{\mathrm{new}} = X_{\mathrm{old}}\,\frac{S_{\mathrm{new}}}{S_{\mathrm{old}}}\left(\frac{U_{\mathrm{old}}}{U_{\mathrm{new}}}\right)^2,\qquad Z_n \to 3Z_n` } },
      ],
    },
    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'lg-fault',
      title: 'The single line-to-ground fault',
      blocks: [
        /* 0 */ { type: 'text', html: R`<p>The most common fault: phase $a$ touches ground at point F through a fault impedance $Z_f$; phases $b$ and $c$ stay healthy. Seen from F, each sequence network reduces to a Thévenin equivalent, and the fault conditions tell us how to connect the three.</p>` },
        /* 1 */ { type: 'callout', kind: 'def', title: 'Thévenin equivalents at the fault point F', html: R`$$V_{a1} = E - Z_1I_{a1}, \qquad V_{a2} = -Z_2I_{a2}, \qquad V_{a0} = -Z_0I_{a0}$$<p>$E$ is the pre-fault voltage at F (often $1$ pu, a flat profile); $Z_1, Z_2, Z_0$ are the Thévenin impedances of the three networks seen from F, with sources set to zero.</p>` },
        /* 2 */ { type: 'refresher', title: 'dividing complex numbers', html: R`<p>Divide in polar form: lengths divide, angles subtract. $\dfrac{1}{3.535\angle 74.9^\circ} = 0.283\angle -74.9^\circ$. If the denominator is in rectangular form, convert it first: $x + jy = \sqrt{x^2+y^2}\,\angle\,\operatorname{atan2}(y, x)$. For pure reactances, $\frac{1}{jX} = -\frac{j}{X}$.</p>` },
        /* 3 */ { type: 'derive', symbolic: true, title: 'From the fault conditions to the fault current', colors: { Ip: 1, Iq: 2, Iz: 3, Ia: 4, z: 5, f: 7, b: 6, c: 8 }, steps: [
          { kind: 'start', label: 'Fault conditions at F', from: R`\text{phase }a\text{ to ground through }Z_f`, to: R`I_b=0,\quad I_c=0,\quad V_a=Z_f\,I_a`, why: 'The healthy phases carry no fault current; the faulted phase voltage is the drop across the fault impedance.' },
          { kind: 'sub', label: R`$I_b = I_c = 0$ into the positive-sequence formula`, from: R`I_{a1}=\frac{1}{3}(I_a+a\,\T{b-1}{I_b}+a^2\,\T{c-1}{I_c})\qquad I_b=\T{b-2}{0},\ I_c=\T{c-2}{0}`, to: R`I_{a1}=\frac{1}{3}(I_a+a\cdot\T{b-2}{0}+a^2\cdot\T{c-2}{0})`, arrows: { 'b-2': 'Ib = 0', 'c-2': 'Ic = 0' },
            why: 'The second row of the inverse transform.' },
          { kind: 'calc', label: 'Zero times a is zero', to: R`\T{Ip-1}{I_{a1}}=\frac{1}{3}I_a`, why: 'Only the phase-a term is left.' },
          { kind: 'result', label: 'Same for the other two sequences', to: R`\T{Ip-1}{I_{a1}}=\T{Iq-1}{I_{a2}}=\T{Iz-1}{I_{a0}}=\frac{1}{3}I_a`, why: R`$I_{a2} = \frac13(I_a + a^2\cdot 0 + a\cdot 0)$ and $I_{a0} = \frac13(I_a + 0 + 0)$: the three sequence currents are equal, so the networks are <b>in series</b>.` },
          { kind: 'start', label: 'Phase-a voltage = sum of its sequence voltages', from: R`V_a=Z_fI_a`, to: R`V_{a1}+V_{a2}+V_{a0}=Z_f\,\T{Ia-1}{I_a}`, why: R`$V_a = V_{a0} + V_{a1} + V_{a2}$ (first row of $T_s$).` },
          { kind: 'sub', label: R`$I_a = 3I_{a1}$`, from: R`V_{a1}+V_{a2}+V_{a0}=Z_f\,\T{Ia-1}{I_a}\qquad I_a=\T{Ia-2}{3I_{a1}}`, to: R`V_{a1}+V_{a2}+V_{a0}=Z_f\cdot\T{Ia-2}{3I_{a1}}`, arrows: { 'Ia-2': 'Ia = 3Ia1' },
            why: R`From the result above, read backwards. This is where $3Z_f$ comes from.` },
          { kind: 'sub', label: 'Thévenin equivalent of each network', from: R`\T{z-1}{V_{a1}}+\T{z-2}{V_{a2}}+\T{z-3}{V_{a0}}=3Z_fI_{a1}\qquad \T{z-4}{E-Z_1I_{a1}},\ \T{z-5}{-Z_2I_{a1}},\ \T{z-6}{-Z_0I_{a1}}`,
            to: R`\T{z-4}{E-Z_1I_{a1}}\T{z-5}{-Z_2I_{a1}}\T{z-6}{-Z_0I_{a1}}=3Z_fI_{a1}`, arrows: { 'z-4': 'Va1', 'z-5': 'Va2', 'z-6': 'Va0' },
            why: R`The definition box, with $I_{a2} = I_{a0} = I_{a1}$.` },
          { kind: 'both', label: R`Both sides $+(Z_1+Z_2+Z_0)I_{a1}$`, from: R`E\T{z-7}{-Z_1I_{a1}-Z_2I_{a1}-Z_0I_{a1}}=3Z_fI_{a1}`, to: R`E=3Z_fI_{a1}\T{z-7}{+Z_1I_{a1}+Z_2I_{a1}+Z_0I_{a1}}`, arrows: { 'z-7': '+ on both sides' },
            why: R`Adding the three terms to both sides cancels them on the left and makes them appear on the right with $+$ signs.` },
          { kind: 'factor', label: R`Take out the common factor $I_{a1}$`, from: R`E=\T{f-1}{3Z_f}\,\T{Ip-1}{I_{a1}}+Z_1\,\T{Ip-2}{I_{a1}}+Z_2\,\T{Ip-3}{I_{a1}}+Z_0\,\T{Ip-4}{I_{a1}}`, to: R`E=(Z_1+Z_2+Z_0+\T{f-1}{3Z_f})\,\T{Ip-1}{I_{a1}}`, map: { 'Ip-2': 'Ip-1', 'Ip-3': 'Ip-1', 'Ip-4': 'Ip-1' }, arrows: { 'Ip-4': 'common factor' },
            why: R`Every term on the right ends in $I_{a1}$.` },
          { kind: 'both', label: R`Both sides $\div(Z_1+Z_2+Z_0+3Z_f)$`, from: R`E=\T{z-8}{(Z_1+Z_2+Z_0+3Z_f)}\,\T{Ip-1}{I_{a1}}`, to: R`\frac{E}{\T{z-8}{Z_1+Z_2+Z_0+3Z_f}}=\T{Ip-1}{I_{a1}}`, arrows: { 'z-8': '÷ on both sides' },
            why: R`Dividing both sides by the total series impedance leaves $I_{a1}$ alone.` },
          { kind: 'result', label: 'Read it from right to left', to: R`\T{Ip-1}{I_{a1}}=\frac{E}{Z_1+Z_2+Z_0+3Z_f}`, arrows: { 'Ip-1': 'swap sides' },
            why: R`One source $E$ driving $Z_1$, $Z_2$, $Z_0$ and $3Z_f$ in series.` },
          { kind: 'result', label: R`The fault current $I_a = 3I_{a1}$`, to: R`I_a=3I_{a1}=\frac{3E}{Z_1+Z_2+Z_0+3Z_f}`, why: R`$I_a = I_{a0} + I_{a1} + I_{a2} = 3I_{a1}$, and $I_b = I_c = 0$ as required.` },
        ] },
        /* 4 */ { type: 'derive', title: 'With numbers: the lecture example (fault at node 4, pu)', given: R`E=1\angle 0^\circ,\quad \T{p-0}{Z_1}=0.2684+j0.8183,\quad \T{n-0}{Z_2}=0.2684+j0.78495,\quad \T{z-0}{Z_0}=0.3847+j1.809,\quad \T{f-0}{Z_f}=0`, colors: { p: 1, n: 2, z: 3, f: 7 }, steps: [
          { kind: 'sub', label: 'Put the Thévenin impedances in', from: R`I_{a1}=\frac{E}{\T{p-x}{Z_1}+\T{n-x}{Z_2}+\T{z-x}{Z_0}+3\T{f-x}{Z_f}}\qquad \T{p-1}{(0.2684+j0.8183)},\ \T{n-1}{(0.2684+j0.78495)},\ \T{z-1}{(0.3847+j1.809)},\ \T{f-1}{0}`,
            to: R`I_{a1}=\frac{1}{\T{p-1}{(0.2684+j0.8183)}+\T{n-1}{(0.2684+j0.78495)}+\T{z-1}{(0.3847+j1.809)}+3\cdot\T{f-1}{0}}`, arrows: { 'p-1': 'Z1', 'n-1': 'Z2', 'z-1': 'Z0', 'f-1': 'Zf = 0' },
            why: R`The arc impedance is neglected, $Z_f = 0$; pre-fault voltage $1$ pu.` },
          { kind: 'calc', label: 'Real parts together, imaginary parts together', to: R`I_{a1}=\frac{1}{0.9215+j3.4123}`, why: R`$0.2684+0.2684+0.3847 = 0.9215$; $0.8183+0.78495+1.809 = 3.4123$.` },
          { kind: 'calc', label: 'Denominator to polar', to: R`I_{a1}=\frac{1}{3.5345\angle 74.89^\circ}`, why: R`$\sqrt{0.9215^2+3.4123^2} = 3.5345$, $\operatorname{atan2}(3.4123, 0.9215) = 74.89^\circ$.` },
          { kind: 'calc', label: 'Divide: lengths divide, angles subtract', to: R`I_{a1}=0.2829\angle -74.89^\circ\text{ pu}`, why: R`$1/3.5345 = 0.2829$; $0^\circ - 74.89^\circ$.` },
          { kind: 'calc', label: R`$I_a = 3I_{a1}$`, to: R`I_a=3\cdot 0.2829\angle -74.89^\circ=0.8488\angle -74.89^\circ\text{ pu}`, why: R`Same angle, three times the length. The lecture's result: $0.84878\angle -74.887^\circ$ pu.` },
          { kind: 'check', label: R`Total impedance × $I_{a1}$ must give $E$`, from: R`(Z_1+Z_2+Z_0)\,I_{a1}=E`, to: R`3.5345\angle 74.89^\circ\cdot 0.2829\angle -74.89^\circ=1.000\angle 0^\circ\ \checkmark`, why: 'Lengths multiply to 1, angles add to 0.' },
        ] },
        /* 5 */ { type: 'figure', svg: FIG_LG, caption: R`Connection of the sequence networks for an LG fault: all three in series with $3Z_f$, one common current $I_{a1} = I_{a2} = I_{a0}$.` },
        /* 6 */ { type: 'callout', kind: 'key', title: 'Recipe: LG fault at node F', html: R`<ol><li>Draw the three sequence networks.</li><li>Thévenin impedance of each, seen from F ($Z_1$, $Z_2$, $Z_0$).</li><li>$I_{a1} = I_{a2} = I_{a0} = \dfrac{E}{Z_1+Z_2+Z_0+3Z_f}$</li><li>$I_a = 3I_{a1}$; amperes: multiply by $I_{\mathrm{base}} = \dfrac{S_b}{\sqrt3\,U_b}$ at the fault location.</li></ol>` },
        /* 7 */ { type: 'figure', svg: FIG_CHAIN, caption: R`Worked example: E = 1 pu, $Z_f = 0$, base 100 MVA and 110 kV at node 4. The transformer is Yg–Yg with both neutrals grounded, so zero-sequence current passes.` },
        /* 8 */ { type: 'derive', title: 'Fault at node 4: Thévenin impedances and fault current', colors: { p: 1, n: 2, z: 3 }, steps: [
          { kind: 'calc', label: 'Positive network: all in series from the source to node 4', from: R`\T{p-1}{Z_1}=j(X_{G1}+X_{L12,1}+X_T+X_{L34,1})`, to: R`\T{p-1}{Z_1}=j(0.15+0.20+0.10+0.10)=j0.55`, why: R`With the source shorted, everything between node 4 and the reference is one series chain.` },
          { kind: 'calc', label: 'Negative network: same chain, X2 values', from: R`\T{n-1}{Z_2}=j(X_{G2}+X_{L12,2}+X_T+X_{L34,2})`, to: R`\T{n-1}{Z_2}=j(0.10+0.20+0.10+0.10)=j0.50`, why: 'Only the generator differs.' },
          { kind: 'calc', label: 'Zero network: Yg–Yg passes, generator solidly grounded', from: R`\T{z-1}{Z_0}=j(X_{G0}+X_{L12,0}+X_T+X_{L34,0})`, to: R`\T{z-1}{Z_0}=j(0.10+0.50+0.10+0.25)=j0.95`, why: R`Solid grounding means $3X_n = 0$; both transformer neutrals grounded means the path goes through.` },
          { kind: 'sub', label: 'Into the fault formula', from: R`I_{a1}=\frac{E}{\T{p-x}{Z_1}+\T{n-x}{Z_2}+\T{z-x}{Z_0}+3Z_f}\qquad \T{p-1}{j0.55},\ \T{n-1}{j0.50},\ \T{z-1}{j0.95}`, to: R`I_{a1}=\frac{1}{\T{p-1}{j0.55}+\T{n-1}{j0.50}+\T{z-1}{j0.95}+0}`, arrows: { 'p-1': 'Z1', 'n-1': 'Z2', 'z-1': 'Z0' },
            why: R`$E = 1$ pu, $Z_f = 0$.` },
          { kind: 'calc', label: R`$\frac{1}{j2.0} = -j0.5$`, to: R`I_{a1}=\frac{1}{j2.0}=-j0.5\text{ pu}`, why: R`$\frac{1}{j} = -j$, so $\frac{1}{j2} = -j0.5$: $0.5$ pu lagging by $90^\circ$.` },
          { kind: 'calc', label: R`$I_a = 3I_{a1}$`, to: R`I_a=3\cdot(-j0.5)=-j1.5\text{ pu}`, why: R`$|I_a| = 1.5$ pu.` },
          { kind: 'calc', label: 'Base current at 110 kV', from: R`I_{\mathrm{base}}=\frac{S_b}{\sqrt3\,U_b}`, to: R`I_{\mathrm{base}}=\frac{100\cdot 10^6}{\sqrt3\cdot 110\cdot 10^3}=525\text{ A}`, why: 'Three-phase base power, line-to-line base voltage.' },
          { kind: 'calc', label: 'Fault current in amperes', from: R`|I_a|=1.5\cdot I_{\mathrm{base}}`, to: R`|I_a|=1.5\cdot 525=787\text{ A}`, why: 'Per unit times base.' },
          { kind: 'check', label: R`$V_a = V_{a1}+V_{a2}+V_{a0}$ must be $Z_fI_a = 0$`, from: R`V_a=(E-Z_1I_{a1})-Z_2I_{a1}-Z_0I_{a1}`, to: R`V_a=(1-0.275)-0.25-0.475=0\ \checkmark`, why: R`$Z_1I_{a1} = j0.55\cdot(-j0.5) = 0.275$, $Z_2I_{a1} = 0.25$, $Z_0I_{a1} = 0.475$. A bolted fault leaves phase $a$ at zero volts.` },
        ] },
        /* 9 */ { type: 'guided', title: 'Your turn: LG fault with a fault impedance', problem: R`Same layout as the worked example, new data (pu): generator $X_1 = 0.15$, $X_2 = 0.10$, $X_0 = 0.05$, solidly grounded; line 1–2 $X_1 = X_2 = 0.10$, $X_0 = 0.25$; Yg–Yg transformer $X = 0.10$; line 3–4 $X_1 = X_2 = 0.10$, $X_0 = 0.20$. LG fault at node 4 through $Z_f = j0.05$ pu, $E = 1$ pu.`, steps: [
          { prompt: R`Positive-sequence Thévenin reactance at node 4 (pu)?`, ask: { kind: 'numeric', answer: '0.45', tol: 0.01, label: 'X1 =' }, hint: 'Everything is in series: add the four positive-sequence reactances.', reveal: R`$Z_1 = j(0.15+0.10+0.10+0.10) = j0.45$ pu.` },
          { prompt: 'Negative-sequence Thévenin reactance (pu)?', ask: { kind: 'numeric', answer: '0.40', tol: 0.01, label: 'X2 =' }, hint: 'Only the generator value changes.', reveal: R`$Z_2 = j(0.10+0.10+0.10+0.10) = j0.40$ pu.` },
          { prompt: 'Zero-sequence Thévenin reactance (pu)?', ask: { kind: 'numeric', answer: '0.60', tol: 0.01, label: 'X0 =' }, hint: 'Yg–Yg passes zero sequence; the generator is solidly grounded.', reveal: R`$Z_0 = j(0.05+0.25+0.10+0.20) = j0.60$ pu.` },
          { prompt: 'The fault impedance enters three times:', show: R`$3Z_f = j0.15,\qquad Z_1+Z_2+Z_0+3Z_f = j(0.45+0.40+0.60+0.15) = j1.60$ pu`, why: R`$V_a = Z_fI_a = 3Z_fI_{a1}$.` },
          { prompt: R`$|I_{a1}|$ in pu?`, ask: { kind: 'numeric', answer: '1/1.6', tol: 0.01, label: '|Ia1| =' }, hint: R`$I_{a1} = \frac{1}{j1.60}$.`, reveal: R`$I_{a1} = \frac{1}{j1.60} = -j0.625$ pu, so $|I_{a1}| = 0.625$ pu.` },
          { prompt: R`Fault current $|I_a|$ in pu?`, ask: { kind: 'numeric', answer: '3/1.6', tol: 0.01, label: '|Ia| =' }, hint: R`$I_a = 3I_{a1}$.`, reveal: R`$|I_a| = 3\cdot 0.625 = 1.875$ pu.` },
        ], finale: R`Three series sums, $3Z_f$ on top, one division, times three.` },
        /* 10 */ { type: 'quiz', question: R`An LG fault occurs on the Yg (grounded) side of a Δ–Yg step-up transformer whose Δ faces the generator. Which zero-sequence impedance does the fault see?`, choices: [R`$Z_{0,T}$ of the transformer only: the Δ hides the generator`, R`$Z_{0,T} + Z_{0g} + 3Z_n$`, R`none: $Z_0$ is infinite, so no fault current flows`, R`$Z_{0g}$ of the generator only`], answer: 0,
          explain: R`The Yg side connects to the reference through the transformer's $Z_0$; the Δ blocks zero-sequence current from the generator. So the generator's grounding does not matter here.` },
        /* 11 */ { type: 'quiz', question: R`In the series connection for an LG fault, why does the fault impedance appear as $3Z_f$?`, choices: [R`Because $V_a = Z_fI_a$ and $I_a = 3I_{a1}$, so the drop is $3Z_fI_{a1}$`, 'Because there are three phases', R`Because $Z_f$ belongs to the zero network only`, R`Because $S_{abc} = 3S_{012}$`], answer: 0,
          explain: R`The loop carries $I_{a1}$, but the fault impedance carries the full $I_a = 3I_{a1}$.` },
      ],
      lecture: [
        { say: 'Seventy percent of faults are a single line touching ground. This lesson turns everything so far into one formula for that fault current I a.',
          show: { type: 'board', title: 'Today', tex: R`I_a = \frac{3E}{Z_1 + Z_2 + Z_0 + 3Z_f}` } },
        { say: 'Seen from the fault point F, each sequence network is a Thevenin equivalent. Only the positive network has a source, the pre fault voltage E.', clear: true,
          show: { type: 'board', title: 'Thévenin at F', tex: R`V_{a1} = E - Z_1I_{a1}, \qquad V_{a2} = -Z_2I_{a2}, \qquad V_{a0} = -Z_0I_{a0}` } },
        { say: 'The fault conditions: the currents in phases b and c, I b and I c, are zero, and phase a sits on the fault impedance Z f.', clear: true, show: 3, step: 0 },
        { say: 'Put the current in phase b, I b, equal to zero, and the current in phase c, I c, equal to zero, into the formula for the positive sequence current I a 1.', step: 1, moves: { 'b-2': 'Zero replaces the current in phase b, I b.', 'c-2': 'Zero replaces the current in phase c, I c.' } },
        { say: 'Zero times a is zero, so the positive sequence current I a 1 is one third of the current in phase a, I a.', step: 2 },
        { say: 'The negative and zero sequence currents, I a 2 and I a 0, give exactly the same. All three sequence currents, I a 1, I a 2 and I a 0, are equal, so the three networks must be in series.', step: 3 },
        { say: 'Now the voltage. Phase a voltage V a is the sum of its three sequence voltages, V a 1, V a 2 and V a 0, and it equals the fault impedance Z f times the current in phase a, I a.', step: 4 },
        { say: 'The current in phase a, I a, is 3 times the positive sequence current I a 1. Substitute it. This is where 3 times the fault impedance Z f comes from.', step: 5, moves: { 'Ia-2': '3 times the positive sequence current I a 1 takes the place of the current in phase a, I a.' } },
        { say: 'Replace each sequence voltage, V a 1, V a 2 and V a 0, by its Thevenin equivalent.', step: 6, moves: { 'z-4': 'The pre fault voltage E minus the positive sequence impedance Z 1, times the positive sequence current I a 1, replaces the positive sequence voltage V a 1.', 'z-5': 'Minus the negative sequence impedance Z 2, times the positive sequence current I a 1, replaces the negative sequence voltage V a 2.', 'z-6': 'Minus the zero sequence impedance Z 0, times the positive sequence current I a 1, replaces the zero sequence voltage V a 0.' } },
        { say: 'Add the three impedance terms to both sides. That clears them from the left.', step: 7, moves: { 'z-7': 'The three terms leave the left side and arrive on the right with plus signs.' } },
        { say: 'Every term on the right ends in the positive sequence current I a 1, so take it out.', step: 8, moves: { 'Ip-4': 'The positive sequence currents I a 1 collect outside one bracket.' } },
        { say: 'Divide both sides by the bracket.', step: 9, moves: { 'z-8': 'The bracket leaves the right side and goes underneath the pre fault voltage E.' } },
        { say: 'Read it from right to left: the positive sequence current I a 1 is equal to the pre fault voltage E, divided by a sum. The sum is the positive, negative and zero sequence impedances Z 1, Z 2 and Z 0, plus 3 times the fault impedance Z f.', step: 10, moves: { 'Ip-1': 'The positive sequence current I a 1 crosses to the left side.' } },
        { say: 'And the fault current I a is three times that.', step: 11 },
        { say: 'Here is the picture: the three networks in series with 3 times the fault impedance Z f, and one current, the positive sequence current I a 1, through all of them.', show: 5 },
        { say: 'Dividing complex numbers is easiest in polar form: divide the lengths and subtract the angles.', clear: true, show: { type: 'board', tex: R`\frac{1}{r\angle\theta} = \frac{1}{r}\angle -\theta` } },
        { say: 'The lecture example, at node 4. Put in the three Thevenin impedances Z 1, Z 2 and Z 0, with the fault impedance Z f equal to zero.', show: 4, step: 0, moves: { 'p-1': 'The positive sequence impedance Z 1 goes in first.', 'n-1': 'Then the negative sequence impedance Z 2.', 'z-1': 'Then the zero sequence impedance Z 0.', 'f-1': 'And zero for the fault impedance Z f.' } },
        { say: 'Add the real parts and the imaginary parts: 0.9215 plus j 3.4123.', step: 1 },
        { say: 'In polar form that is 3.5345 at 74.89 degrees.', step: 2 },
        { say: '1 divided by it: 0.2829 at minus 74.89 degrees per unit.', step: 3 },
        { say: 'Times 3: the fault current I a is 0.849 per unit at minus 74.89 degrees, the lecture result.', step: 4 },
        { say: 'Check: the total impedance times the positive sequence current I a 1 gives back the pre fault voltage E, 1 at 0 degrees.', step: 5 },
        { say: 'Now a full example from a one line diagram, the type of Exercise 4.2. A generator, a line, a Yg to Yg transformer, another line, and the fault at node 4.', clear: true, show: 7 },
        { say: 'Positive network: with the source shorted, everything is one series chain. The positive sequence impedance Z 1 is 0.15 plus 0.20 plus 0.10 plus 0.10, which is j 0.55.', show: 8, step: 0 },
        { say: 'Negative: only the generator changes, so the negative sequence impedance Z 2 is j 0.50.', step: 1 },
        { say: 'Zero: the generator is solidly grounded and Yg to Yg passes, so all four zero sequence values add, and the zero sequence impedance Z 0 is j 0.95.', step: 2 },
        { say: 'Into the formula.', step: 3, moves: { 'p-1': 'j 0.55 for the positive sequence impedance Z 1.', 'n-1': 'j 0.50 for the negative sequence impedance Z 2.', 'z-1': 'j 0.95 for the zero sequence impedance Z 0.' } },
        { say: 'The sum is j 2. One over j 2 is minus j 0.5 per unit.', step: 4 },
        { say: 'Times 3: the fault current I a is 1.5 per unit.', step: 5 },
        { say: 'The base current I base at 110 kilovolts and 100 megavolt amperes is 525 amperes.', step: 6 },
        { say: 'So the fault current I a is about 787 amperes.', step: 7 },
        { say: 'Check: the three sequence voltages V a 1, V a 2 and V a 0 add up to zero. A bolted fault holds the phase a voltage V a at zero volts.', step: 8 },
        { say: 'Your turn: same layout, new numbers, and this time a fault impedance Z f.', clear: true, show: 9 },
        { say: 'Well done. Remember the fault impedance Z f counts three times.' },
        { say: 'A question that joins this lesson with the transformer rules.', show: 10 },
        { say: 'Right: the delta hides the generator, so only the transformer is in the zero network.' },
        { say: 'And why 3 times the fault impedance Z f?', show: 11 },
        { say: 'Right: the loop carries the positive sequence current I a 1, but the fault impedance Z f carries three times that, the full current I a.' },
        { say: 'To sum up: three Thevenin impedances Z 1, Z 2 and Z 0 in series with 3 times the fault impedance Z f, and the fault current I a is three times the sequence current I a 1.', clear: true, show: { type: 'board', title: 'LG fault', tex: R`I_{a1}=I_{a2}=I_{a0}=\frac{E}{Z_1+Z_2+Z_0+3Z_f},\qquad I_a = 3I_{a1}` } },
      ],
    },
  ],
  matlab: [],
  assignments: [
    {
      id: 'a1-components', title: 'Problem 1 — Symmetrical components of three voltages', difficulty: 'core',
      examples: ['symmetrical-components'],
      statement: R`<p>Find the symmetrical components of $V_a = 1.0\angle 60^\circ$, $V_b = 0.8\angle -90^\circ$, $V_c = 1.2\angle 180^\circ$ pu (order 0, 1, 2 as in the lecture). Give magnitudes in pu and angles in degrees between $-180^\circ$ and $180^\circ$. In rectangular form: $V_a = 0.5 + j0.866$, $V_b = -j0.8$, $V_c = -1.2$.</p>`,
      parts: (() => {
        const w0 = WT(R`<p>We average the three phasors in rectangular form, then convert to polar.</p>`, R`$V_{a0}$`, [
          { kind: 'sub', label: 'Rectangular forms in', from: R`V_{a0}=\frac{1}{3}(V_a+V_b+V_c)`, to: R`V_{a0}=\frac{1}{3}((0.5+j0.866)+(-j0.8)+(-1.2))`, why: 'Phasors are added in rectangular form.' },
          { kind: 'calc', label: 'Real parts, imaginary parts', to: R`V_{a0}=\frac{1}{3}(-0.700+j0.066)`, why: R`$0.5 - 1.2 = -0.700$; $0.866 - 0.8 = 0.066$.` },
          { kind: 'calc', label: R`$\div 3$`, to: R`V_{a0}=-0.2333+j0.0220`, why: 'Divide both parts by 3.' },
          { kind: 'result', label: 'Polar', to: R`V_{a0}=0.234\angle 174.6^\circ\text{ pu}`, why: R`$\sqrt{0.2333^2+0.0220^2} = 0.234$; the point is in the second quadrant, $\operatorname{atan2}(0.022, -0.2333) = 174.6^\circ$.` },
        ]);
        const w1 = WT(R`<p>We rotate $V_b$ by $a$ and $V_c$ by $a^2$, add, and divide by 3.</p>`, R`$V_{a1}$`, [
          { kind: 'calc', label: 'Rotate', from: R`aV_b,\quad a^2V_c`, to: R`aV_b=0.8\angle 30^\circ,\quad a^2V_c=1.2\angle 420^\circ=1.2\angle 60^\circ`, why: R`$-90^\circ+120^\circ = 30^\circ$; $180^\circ+240^\circ = 420^\circ = 60^\circ$.` },
          { kind: 'calc', label: 'Rectangular', to: R`V_{a1}=\frac{1}{3}((0.5+j0.866)+(0.693+j0.400)+(0.600+j1.039))`, why: R`$0.8\cos 30^\circ = 0.693$, $1.2\cos 60^\circ = 0.600$, $1.2\sin 60^\circ = 1.039$.` },
          { kind: 'calc', label: 'Add', to: R`V_{a1}=\frac{1}{3}(1.793+j2.305)`, why: 'Real parts and imaginary parts separately.' },
          { kind: 'result', label: R`Polar, $\div 3$`, to: R`V_{a1}=\frac{1}{3}\cdot 2.920\angle 52.1^\circ=0.973\angle 52.1^\circ\text{ pu}`, why: R`$\sqrt{1.793^2+2.305^2} = 2.920$, $\operatorname{atan2}(2.305, 1.793) = 52.1^\circ$.` },
        ]);
        const w2 = WT(R`<p>We rotate $V_b$ by $a^2$ and $V_c$ by $a$, add, and divide by 3.</p>`, R`$V_{a2}$`, [
          { kind: 'calc', label: 'Rotate', from: R`a^2V_b,\quad aV_c`, to: R`a^2V_b=0.8\angle 150^\circ,\quad aV_c=1.2\angle 300^\circ`, why: R`$-90^\circ+240^\circ = 150^\circ$; $180^\circ+120^\circ = 300^\circ$.` },
          { kind: 'calc', label: 'Rectangular', to: R`V_{a2}=\frac{1}{3}((0.5+j0.866)+(-0.693+j0.400)+(0.600-j1.039))`, why: R`$\cos 150^\circ = -0.866$, $\cos 300^\circ = 0.5$, $\sin 300^\circ = -0.866$.` },
          { kind: 'calc', label: 'Add', to: R`V_{a2}=\frac{1}{3}(0.407+j0.227)`, why: 'Real parts and imaginary parts separately.' },
          { kind: 'result', label: R`Polar, $\div 3$`, to: R`V_{a2}=\frac{1}{3}\cdot 0.466\angle 29.1^\circ=0.155\angle 29.1^\circ\text{ pu}`, why: R`$\sqrt{0.407^2+0.227^2} = 0.466$, $\operatorname{atan2}(0.227, 0.407) = 29.1^\circ$. Check: $V_{a0}+V_{a1}+V_{a2} = (-0.233+0.598+0.136) + j(0.022+0.768+0.076) = 0.500 + j0.866 = V_a$.` },
        ]);
        const h0 = [R`The zero-sequence part is the average of the three phasors.`, R`$V_{a0} = \frac13(V_a+V_b+V_c)$, added in rectangular form.`, R`$V_a+V_b+V_c = (0.5+0-1.2) + j(0.866-0.8+0) = -0.7 + j0.066$.`];
        const h1 = [R`Positive sequence: rotate $V_b$ by $a$ ($+120^\circ$) and $V_c$ by $a^2$ ($+240^\circ$) first.`, R`$V_{a1} = \frac13(V_a + aV_b + a^2V_c)$.`, R`$aV_b = 0.8\angle 30^\circ$, $a^2V_c = 1.2\angle 60^\circ$; now add all three in rectangular form.`];
        const h2 = [R`Negative sequence: the $a$'s swap places compared with $V_{a1}$.`, R`$V_{a2} = \frac13(V_a + a^2V_b + aV_c)$.`, R`$a^2V_b = 0.8\angle 150^\circ$, $aV_c = 1.2\angle 300^\circ$; now add all three in rectangular form.`];
        return [
          { label: '(a)', prompt: R`$|V_{a0}|$ in pu`, kind: 'numeric', answer: '0.2344', tol: 0.01, hints: h0, walkthrough: w0 },
          { label: '(b)', prompt: R`angle of $V_{a0}$ in degrees`, kind: 'numeric', answer: '174.61', alsoAccept: ['-185.39'], tol: 0.01, hints: [...h0.slice(0, 2), R`$\frac13(-0.7 + j0.066)$ is in the second quadrant (negative real, positive imaginary): the angle is between $90^\circ$ and $180^\circ$.`], walkthrough: w0 },
          { label: '(c)', prompt: R`$|V_{a1}|$ in pu`, kind: 'numeric', answer: '0.9734', tol: 0.01, hints: h1, walkthrough: w1 },
          { label: '(d)', prompt: R`angle of $V_{a1}$ in degrees`, kind: 'numeric', answer: '52.13', tol: 0.01, hints: h1, walkthrough: w1 },
          { label: '(e)', prompt: R`$|V_{a2}|$ in pu`, kind: 'numeric', answer: '0.1554', tol: 0.01, hints: h2, walkthrough: w2 },
          { label: '(f)', prompt: R`angle of $V_{a2}$ in degrees`, kind: 'numeric', answer: '29.12', tol: 0.01, hints: h2, walkthrough: w2 },
          { label: '(g)', prompt: R`A second set: $V_a = 2\angle 30^\circ$, $V_b = 2\angle -90^\circ$, $V_c = 2\angle 150^\circ$ pu. Its symmetrical components are`, kind: 'choice',
            choices: [R`$V_{a1} = 2\angle 30^\circ$, $V_{a0} = V_{a2} = 0$`, R`$V_{a2} = 2\angle 30^\circ$, $V_{a0} = V_{a1} = 0$`, R`$V_{a0} = V_{a1} = V_{a2} = \tfrac23\angle 30^\circ$`, R`$V_{a0} = 2\angle 30^\circ$, $V_{a1} = V_{a2} = 0$`], answer: 0,
            hints: ['Look at the angles: how far apart are they, and in which order?', R`$b$ lags $a$ by $120^\circ$ and $c$ lags $b$ by $120^\circ$, all lengths equal: what kind of set is that?`, R`$aV_b = 2\angle 30^\circ$ and $a^2V_c = 2\angle 390^\circ = 2\angle 30^\circ$, so $V_{a1} = \frac13(3\cdot 2\angle 30^\circ)$.`],
            solution: R`A balanced $abc$ set is pure positive sequence: $V_{a1} = V_a = 2\angle 30^\circ$; in $V_{a0}$ and $V_{a2}$ the three arrows are $120^\circ$ apart and cancel.` },
        ];
      })(),
    },
    {
      id: 'a2-lg-fault', title: 'Problem 2 — Sequence networks and a line-to-ground fault', difficulty: 'core',
      examples: ['lg-fault', 'sequence-impedances'],
      statement: R`<p>Same layout as the worked example in lesson "The single line-to-ground fault": generator at node 1, line 1–2, Yg–Yg transformer 2–3 (both neutrals grounded), line 3–4. Data in pu on a common base, $E = 1$ pu:</p><ul><li>Generator (solidly grounded): $X_1 = 0.12$, $X_2 = 0.08$, $X_0 = 0.04$.</li><li>Line 1–2, transposed: self-impedance $Z = j0.25$, mutual impedance $M = j0.10$.</li><li>Transformer: $X = 0.08$ in all sequences.</li><li>Line 3–4: $X_1 = X_2 = 0.10$, $X_0 = 0.30$.</li></ul><p>A single line-to-ground fault occurs at node 4.</p>`,
      parts: [
        { label: '(a)', prompt: R`Positive-sequence reactance of line 1–2, in pu`, kind: 'numeric', answer: '0.15', tol: 0.01,
          hints: ['The line is given by its self and mutual impedance.', R`$Z_1 = Z - M$.`, R`$Z_1 = j0.25 - j0.10$.`],
          walkthrough: WT(R`<p>We use $Z_1 = Z - M$ for a transposed line.</p>`, 'Line 1–2, positive sequence', [
            { kind: 'sub', label: 'Values in', from: R`Z_1=\T{Z-x}{Z}-\T{M-x}{M}\qquad \T{Z-1}{j0.25},\ \T{M-1}{j0.10}`, to: R`Z_1=\T{Z-1}{j0.25}-\T{M-1}{j0.10}`, arrows: { 'Z-1': '', 'M-1': '' }, why: 'Each value keeps the colour of its symbol.' },
            { kind: 'result', label: R`$0.25 - 0.10$`, to: R`Z_1=Z_2=j0.15\text{ pu}`, why: R`Negative sequence is the same: $Z_2 = Z_1$.` },
          ], { Z: 1, M: 2 }) },
        { label: '(b)', prompt: R`Zero-sequence reactance of line 1–2, in pu`, kind: 'numeric', answer: '0.45', tol: 0.01,
          hints: ['For zero sequence the mutual terms add.', R`$Z_0 = Z + 2M$.`, R`$Z_0 = j0.25 + 2\cdot j0.10$.`],
          walkthrough: WT(R`<p>We use $Z_0 = Z + 2M$.</p>`, 'Line 1–2, zero sequence', [
            { kind: 'sub', label: 'Values in', from: R`Z_0=\T{Z-x}{Z}+2\,\T{M-x}{M}\qquad \T{Z-1}{j0.25},\ \T{M-1}{j0.10}`, to: R`Z_0=\T{Z-1}{j0.25}+2\cdot\T{M-1}{j0.10}`, arrows: { 'Z-1': '', 'M-1': '' }, why: 'Same values, zero-sequence formula.' },
            { kind: 'result', label: R`$0.25 + 0.20$`, to: R`Z_0=j0.45\text{ pu}`, why: R`Three times $Z_1$ — within the usual 2–3.5.` },
          ], { Z: 1, M: 2 }) },
        { label: '(c)', prompt: R`Positive-sequence Thévenin reactance at node 4, in pu`, kind: 'numeric', answer: '0.45', tol: 0.01,
          hints: ['With the source shorted, how are the elements connected as seen from node 4?', 'All four positive-sequence reactances are in series.', R`$X_1 = 0.12 + 0.15 + 0.08 + 0.10$.`],
          walkthrough: WT(R`<p>We add the series chain from node 4 back to the reference.</p>`, R`$Z_1$ at node 4`, [
            { kind: 'calc', label: 'Series chain', from: R`Z_1=j(X_{G1}+X_{L12,1}+X_T+X_{L34,1})`, to: R`Z_1=j(0.12+0.15+0.08+0.10)=j0.45\text{ pu}`, why: 'One path from node 4 through everything to the shorted source.' },
          ]) },
        { label: '(d)', prompt: R`Negative-sequence Thévenin reactance at node 4, in pu`, kind: 'numeric', answer: '0.41', tol: 0.01,
          hints: ['Same chain as the positive network.', 'Only the generator value changes to its $X_2$.', R`$X_2 = 0.08 + 0.15 + 0.08 + 0.10$.`],
          walkthrough: WT(R`<p>Same chain, negative-sequence values.</p>`, R`$Z_2$ at node 4`, [
            { kind: 'calc', label: 'Series chain', from: R`Z_2=j(X_{G2}+X_{L12,2}+X_T+X_{L34,2})`, to: R`Z_2=j(0.08+0.15+0.08+0.10)=j0.41\text{ pu}`, why: 'Lines and transformer have $X_2 = X_1$.' },
          ]) },
        { label: '(e)', prompt: R`Zero-sequence Thévenin reactance at node 4, in pu`, kind: 'numeric', answer: '0.87', tol: 0.01,
          hints: ['Does zero-sequence current pass the transformer? Is the generator grounded?', 'Yg–Yg with both neutrals grounded passes it; the generator is solidly grounded ($3X_n = 0$). So it is again a series chain.', R`$X_0 = 0.04 + 0.45 + 0.08 + 0.30$.`],
          walkthrough: WT(R`<p>Yg–Yg passes zero sequence and the generator is solidly grounded, so we add the zero-sequence chain.</p>`, R`$Z_0$ at node 4`, [
            { kind: 'calc', label: 'Series chain', from: R`Z_0=j(X_{G0}+X_{L12,0}+X_T+X_{L34,0})`, to: R`Z_0=j(0.04+0.45+0.08+0.30)=j0.87\text{ pu}`, why: R`Line 1–2's $X_0 = 0.45$ from part (b).` },
          ]) },
        { label: '(f)', prompt: R`Fault current $|I_a|$ for a bolted fault ($Z_f = 0$), in pu`, kind: 'numeric', answer: '3/1.73', tol: 0.01,
          hints: ['The three sequence networks are in series.', R`$I_{a1} = \dfrac{E}{Z_1+Z_2+Z_0+3Z_f}$, then $I_a = 3I_{a1}$.`, R`$Z_1+Z_2+Z_0 = j(0.45+0.41+0.87) = j1.73$.`],
          walkthrough: WT(R`<p>We put the three Thévenin reactances into the LG formula.</p>`, 'Bolted LG fault', [
            { kind: 'sub', label: 'Into the formula', from: R`I_{a1}=\frac{E}{\T{p-x}{Z_1}+\T{n-x}{Z_2}+\T{z-x}{Z_0}+3Z_f}\qquad \T{p-1}{j0.45},\ \T{n-1}{j0.41},\ \T{z-1}{j0.87}`, to: R`I_{a1}=\frac{1}{\T{p-1}{j0.45}+\T{n-1}{j0.41}+\T{z-1}{j0.87}+0}`, arrows: { 'p-1': '', 'n-1': '', 'z-1': '' }, why: R`$E = 1$, $Z_f = 0$.` },
            { kind: 'calc', label: 'Add, divide', to: R`I_{a1}=\frac{1}{j1.73}=-j0.578\text{ pu}`, why: R`$1/1.73 = 0.578$, and $1/j = -j$.` },
            { kind: 'result', label: R`$I_a = 3I_{a1}$`, to: R`|I_a|=3\cdot 0.578=1.734\text{ pu}`, why: 'Three equal sequence currents add in phase a.' },
          ], { p: 1, n: 2, z: 3 }) },
        { label: '(g)', prompt: R`Fault current $|I_a|$ if the fault has an impedance $Z_f = j0.05$ pu`, kind: 'numeric', answer: '3/1.88', tol: 0.01,
          hints: ['The fault impedance enters the series loop.', R`It appears as $3Z_f = j0.15$.`, R`$Z_1+Z_2+Z_0+3Z_f = j(1.73+0.15) = j1.88$.`],
          walkthrough: WT(R`<p>Same formula, now with $3Z_f$ in the denominator.</p>`, 'LG fault through Zf', [
            { kind: 'calc', label: R`$3Z_f$`, from: R`3Z_f=3\cdot j0.05`, to: R`3Z_f=j0.15`, why: R`The loop carries $I_{a1}$; $Z_f$ carries $3I_{a1}$.` },
            { kind: 'calc', label: 'Total', from: R`Z_1+Z_2+Z_0+3Z_f`, to: R`Z_1+Z_2+Z_0+3Z_f=j(1.73+0.15)=j1.88`, why: 'Add the fault term to the sum from part (f).' },
            { kind: 'result', label: R`$I_a = 3E/(\ldots)$`, from: R`|I_a|=\frac{3E}{|Z_1+Z_2+Z_0+3Z_f|}`, to: R`|I_a|=\frac{3}{1.88}=1.596\text{ pu}`, why: 'The fault impedance lowers the current by about 8 %.' },
          ]) },
      ],
    },
    {
      id: 'a3-networks', title: 'Problem 3 — Per-unit sequence reactances and the three networks', difficulty: 'core', writeup: true,
      examples: ['sequence-networks', 'sequence-impedances'],
      statement: R`<p>Base 60 MVA, 11 kV at the generator (132 kV on the line).</p><ul><li>Generator G: 40 MVA, 11 kV, $X'' = 0.2$, $X_2 = 0.16$, $X_0 = 0.06$ pu, neutral grounded through $X_n = 0.04$ pu (own base).</li><li>T1: 30 MVA, 11/132 kV, $X = 10\,\%$, Δ on the generator side, Yg on the line side.</li><li>Line: $X_1 = 29.04\ \Omega$, zero-sequence reactance 250 % of $X_1$.</li><li>T2: 20 MVA, 132/11 kV, $X = 8\,\%$, Yg on both sides (both neutrals grounded).</li><li>Synchronous motor M: 15 MVA, 11 kV, $X'' = 0.2$, $X_2 = 0.2$, $X_0 = 0.08$ pu, neutral grounded through $X_n = 0.05$ pu (own base).</li></ul><p>Layout: G – bus 1 – T1 – bus 2 – line – bus 3 – T2 – bus 4 – M.</p>`,
      parts: [
        { label: '(a)', prompt: R`Generator $X_1$ ($= X''$) on the 60 MVA base, in pu`, kind: 'numeric', answer: '0.30', tol: 0.01,
          hints: ['The generator is rated at the base voltage; only the power base changes.', R`$X_{\mathrm{new}} = X_{\mathrm{old}}\cdot S_{\mathrm{new}}/S_{\mathrm{old}}$.`, R`$0.2\cdot 60/40$.`],
          walkthrough: WT(R`<p>Change of base with the same voltage.</p>`, 'Generator X1', [
            { kind: 'sub', label: 'Values in', from: R`X_{\mathrm{new}}=X_{\mathrm{old}}\cdot\frac{S_{\mathrm{new}}}{S_{\mathrm{old}}}`, to: R`X_{\mathrm{new}}=0.2\cdot\frac{60}{40}`, why: R`Voltage ratio $11/11 = 1$.` },
            { kind: 'result', label: R`$0.2\cdot 1.5$`, to: R`X_1=0.30\text{ pu}`, why: 'A bigger base power means a bigger per-unit value.' },
          ]) },
        { label: '(b)', prompt: R`The generator branch in the zero-sequence network, $X_0 + 3X_n$, in pu (60 MVA base)`, kind: 'numeric', answer: '0.27', tol: 0.01,
          hints: ['Convert both $X_0$ and $X_n$ to the new base first.', R`Both get the factor $60/40 = 1.5$; then the neutral reactance is tripled.`, R`$X_0 = 0.09$, $X_n = 0.06$, so $X_0 + 3X_n = 0.09 + 0.18$.`],
          walkthrough: WT(R`<p>Change of base, then $3X_n$.</p>`, 'Generator zero branch', [
            { kind: 'calc', label: 'Factor 1.5', from: R`X_0=0.06,\ X_n=0.04`, to: R`X_0=0.09,\ X_n=0.06`, why: R`$60/40 = 1.5$.` },
            { kind: 'result', label: R`$X_0 + 3X_n$`, from: R`X_{G0}=X_0+3X_n`, to: R`X_{G0}=0.09+3\cdot 0.06=0.27\text{ pu}`, why: R`The neutral carries $3I_{a0}$.` },
          ]) },
        { label: '(c)', prompt: R`T1 reactance on the 60 MVA base, in pu`, kind: 'numeric', answer: '0.20', tol: 0.01,
          hints: ['Per-unit transformer reactances are on their own rating.', R`Factor $60/30$.`, R`$0.10\cdot 2$.`],
          walkthrough: WT(R`<p>Change of base for T1.</p>`, 'T1', [
            { kind: 'result', label: R`$0.10\cdot 60/30$`, from: R`X_{T1}=0.10\cdot\frac{60}{30}`, to: R`X_{T1}=0.20\text{ pu}`, why: 'Same in all three sequences.' },
          ]) },
        { label: '(d)', prompt: R`Base impedance on the 132 kV line, in $\Omega$`, kind: 'numeric', answer: '290.4', tol: 0.01,
          hints: ['Base impedance from base voltage and base power.', R`$Z_b = U_b^2/S_b$ with kV and MVA.`, R`$132^2/60$.`],
          walkthrough: WT(R`<p>$Z_b = U_b^2/S_b$.</p>`, 'Base impedance', [
            { kind: 'result', label: R`$132^2/60$`, from: R`Z_b=\frac{U_b^2}{S_b}`, to: R`Z_b=\frac{132^2}{60}=\frac{17424}{60}=290.4\ \Omega`, why: R`kV$^2$/MVA gives ohms.` },
          ]) },
        { label: '(e)', prompt: R`Line zero-sequence reactance in pu`, kind: 'numeric', answer: '0.25', tol: 0.01,
          hints: ['First the positive-sequence value in pu.', R`$X_1 = 29.04/290.4$, then $X_0 = 2.5X_1$.`, R`$X_1 = 0.10$ pu.`],
          walkthrough: WT(R`<p>Ohms to per unit, then 250 %.</p>`, 'Line', [
            { kind: 'calc', label: 'Positive sequence', from: R`X_{L1}=\frac{29.04}{290.4}`, to: R`X_{L1}=0.10\text{ pu}`, why: 'Ohms divided by base ohms.' },
            { kind: 'result', label: R`$\times 2.5$`, from: R`X_{L0}=2.5\,X_{L1}`, to: R`X_{L0}=2.5\cdot 0.10=0.25\text{ pu}`, why: 'Zero sequence is 250 % of positive.' },
          ]) },
        { label: '(f)', prompt: R`Motor branch in the zero-sequence network, $X_0 + 3X_n$, in pu (60 MVA base)`, kind: 'numeric', answer: '0.92', tol: 0.01,
          hints: ['Same steps as part (b), with the motor rating.', R`Factor $60/15 = 4$ for both $X_0$ and $X_n$.`, R`$X_0 = 0.32$, $X_n = 0.20$, so $0.32 + 3\cdot 0.20$.`],
          walkthrough: WT(R`<p>Change of base, then $3X_n$.</p>`, 'Motor zero branch', [
            { kind: 'calc', label: 'Factor 4', from: R`X_0=0.08,\ X_n=0.05`, to: R`X_0=0.32,\ X_n=0.20`, why: R`$60/15 = 4$.` },
            { kind: 'result', label: R`$X_0 + 3X_n$`, from: R`X_{M0}=X_0+3X_n`, to: R`X_{M0}=0.32+3\cdot 0.20=0.92\text{ pu}`, why: 'The motor is grounded, so this branch connects bus 4 to the reference.' },
          ]) },
        { label: '(g)', prompt: 'In the zero-sequence network, which statement is true?', kind: 'choice',
          choices: ['The generator branch connects through T1 to the line', 'The generator branch is cut off by the Δ of T1; T1 connects bus 2 to the reference', 'T2 is open because the motor is a load', 'Bus 4 floats'], answer: 1,
          hints: ['Go transformer by transformer: which winding faces which bus?', 'T1: Δ on bus 1, Yg on bus 2. T2: Yg on both sides, both grounded.', 'Δ–Yg: the grounded side sees $Z_0$ to the reference, the Δ side is open. Yg–Yg passes zero sequence.'],
          solution: R`T1 (Δ–Yg) connects bus 2 to the reference through $j0.20$ and isolates the generator, whose $j0.27$ hangs between bus 1 and the reference. T2 (Yg–Yg) passes zero sequence, so bus 3 – $j0.24$ – bus 4 – motor $j0.92$ – reference.` },
        { label: '(h)', kind: 'writeup', prompt: 'Draw the positive, negative and zero sequence networks with all values in pu (include T2: 20 MVA, 8 % on the 60 MVA base, and the motor positive and negative values).' },
      ],
      writeupTemplate: [
        { type: 'title', content: 'Sequence networks on a 60 MVA base' },
        { type: 'text', content: 'First I convert every reactance to the common base.' },
        { type: 'equation', content: R`X_{\mathrm{new}} = X_{\mathrm{old}}\,\frac{S_{\mathrm{new}}}{S_{\mathrm{old}}}` },
        { type: 'text', content: 'Then I draw the three networks.' },
      ],
      solution: [
        { type: 'title', content: 'Sequence networks on a 60 MVA base' },
        { type: 'text', content: 'First I convert every reactance to the common base (60 MVA, 11 kV at the machines, 132 kV on the line). All machines are rated at the base voltage, so only the power ratio matters.' },
        { type: 'equation', content: R`X_{\mathrm{new}} = X_{\mathrm{old}}\,\frac{S_{\mathrm{new}}}{S_{\mathrm{old}}}` },
        { type: 'text', content: R`- G (factor 1.5): $X_1 = 0.30$, $X_2 = 0.24$, $X_0 = 0.09$, $X_n = 0.06$, zero branch $X_0 + 3X_n = 0.27$
- T1 (factor 2): $0.20$ in all sequences
- Line: $Z_b = 132^2/60 = 290.4\ \Omega$, $X_1 = X_2 = 29.04/290.4 = 0.10$, $X_0 = 0.25$
- T2 (factor 3): $0.08\cdot 60/20 = 0.24$ in all sequences
- M (factor 4): $X_1 = X_2 = 0.80$, $X_0 = 0.32$, $X_n = 0.20$, zero branch $0.32 + 0.60 = 0.92$` },
        { type: 'heading', content: 'Positive sequence' },
        { type: 'text', content: 'Reference – $E_G$ – $j0.30$ – bus 1 – $j0.20$ – bus 2 – $j0.10$ – bus 3 – $j0.24$ – bus 4 – $j0.80$ – $E_M$ – reference.' },
        { type: 'heading', content: 'Negative sequence' },
        { type: 'text', content: 'The same chain without sources: reference – $j0.24$ – bus 1 – $j0.20$ – bus 2 – $j0.10$ – bus 3 – $j0.24$ – bus 4 – $j0.80$ – reference. Neutral reactances do not appear.' },
        { type: 'heading', content: 'Zero sequence' },
        { type: 'text', content: 'Bus 1 – $j0.27$ – reference (the generator, isolated by the Δ of T1). Bus 2 – $j0.20$ – reference (T1 seen from its grounded star). Bus 2 – $j0.25$ – bus 3 (line). Bus 3 – $j0.24$ – bus 4 (T2, Yg–Yg passes zero sequence). Bus 4 – $j0.92$ – reference (motor with $3X_n$).' },
      ],
    },
    {
      id: 'a4-delta-star-fault', title: 'Problem 4 — LG fault behind a delta–star transformer', difficulty: 'challenge',
      examples: ['lg-fault', 'sequence-networks'],
      statement: R`<p>A generator feeds a step-up transformer. Values in pu on a 50 MVA base: generator $X_1 = 0.20$, $X_2 = 0.15$, $X_0 = 0.05$, neutral grounded through $X_n = 0.05$; transformer $X = 0.10$ (all sequences), Δ on the generator side, solidly grounded star on the 132 kV side. A bolted single line-to-ground fault ($Z_f = 0$) occurs at the 132 kV terminal of the transformer. Pre-fault voltage $E = 1$ pu.</p>`,
      parts: [
        { label: '(a)', prompt: R`Positive-sequence Thévenin reactance at the fault, in pu`, kind: 'numeric', answer: '0.30', tol: 0.01,
          hints: ['From the fault back to the shorted source.', 'Generator and transformer in series.', R`$0.20 + 0.10$.`],
          walkthrough: WT(R`<p>Series chain in the positive network.</p>`, R`$Z_1$`, [
            { kind: 'result', label: 'Series', from: R`Z_1=j(X_{G1}+X_T)`, to: R`Z_1=j(0.20+0.10)=j0.30\text{ pu}`, why: 'One path from the fault to the reference.' },
          ]) },
        { label: '(b)', prompt: R`Negative-sequence Thévenin reactance, in pu`, kind: 'numeric', answer: '0.25', tol: 0.01,
          hints: ['Same chain as the positive network.', R`Generator $X_2$ plus transformer.`, R`$0.15 + 0.10$.`],
          walkthrough: WT(R`<p>Same chain with $X_2$.</p>`, R`$Z_2$`, [
            { kind: 'result', label: 'Series', from: R`Z_2=j(X_{G2}+X_T)`, to: R`Z_2=j(0.15+0.10)=j0.25\text{ pu}`, why: 'No sources in the negative network.' },
          ]) },
        { label: '(c)', prompt: R`Zero-sequence Thévenin reactance, in pu`, kind: 'numeric', answer: '0.10', tol: 0.01,
          hints: ['Draw the zero-sequence equivalent of the transformer first. Which side faces the fault?', 'The fault is on the grounded-star side: that side sees the transformer $Z_0$ down to the reference. What does the Δ do to the generator?', R`The Δ isolates the generator, so its $X_0 + 3X_n$ does not appear at all.`],
          walkthrough: WT(R`<p>We use the Yg–Δ zero-sequence equivalent: the star side connects to the reference through $Z_{0,T}$, the Δ side is open.</p>`, R`$Z_0$`, [
            { kind: 'result', label: 'Only the transformer', from: R`Z_0=jX_{T}\quad(\text{generator cut off by the }\Delta)`, to: R`Z_0=j0.10\text{ pu}`, why: R`The generator's $X_0 + 3X_n = 0.20$ is a trap: no zero-sequence current reaches it.` },
          ]) },
        { label: '(d)', prompt: R`Fault current $|I_a|$ in pu`, kind: 'numeric', answer: '3/0.65', tol: 0.01,
          hints: ['Three networks in series.', R`$I_a = \dfrac{3E}{Z_1+Z_2+Z_0+3Z_f}$.`, R`$Z_1+Z_2+Z_0 = j0.65$.`],
          walkthrough: WT(R`<p>The LG formula with the three reactances.</p>`, 'Fault current', [
            { kind: 'sub', label: 'Into the formula', from: R`I_{a1}=\frac{E}{\T{p-x}{Z_1}+\T{n-x}{Z_2}+\T{z-x}{Z_0}}\qquad \T{p-1}{j0.30},\ \T{n-1}{j0.25},\ \T{z-1}{j0.10}`, to: R`I_{a1}=\frac{1}{\T{p-1}{j0.30}+\T{n-1}{j0.25}+\T{z-1}{j0.10}}`, arrows: { 'p-1': '', 'n-1': '', 'z-1': '' }, why: R`$Z_f = 0$.` },
            { kind: 'calc', label: 'Add, divide', to: R`I_{a1}=\frac{1}{j0.65}=-j1.538\text{ pu}`, why: R`$1/0.65 = 1.538$.` },
            { kind: 'result', label: R`$\times 3$`, to: R`|I_a|=3\cdot 1.538=4.615\text{ pu}`, why: R`Larger than a three-phase fault here ($1/0.30 = 3.33$ pu), because the grounded star makes $Z_0$ small.` },
          ], { p: 1, n: 2, z: 3 }) },
        { label: '(e)', prompt: R`Fault current in amperes`, kind: 'numeric', answer: '3/0.65*50e6/(sqrt(3)*132e3)', tol: 0.01,
          hints: ['Per unit times base current at the fault location.', R`$I_{\mathrm{base}} = S_b/(\sqrt3\,U_b)$ with $U_b = 132$ kV.`, R`$I_{\mathrm{base}} = 50\cdot 10^6/(\sqrt3\cdot 132\cdot 10^3) = 218.7$ A.`],
          walkthrough: WT(R`<p>Base current on the 132 kV side, then per unit times base.</p>`, 'Amperes', [
            { kind: 'calc', label: 'Base current', from: R`I_{\mathrm{base}}=\frac{S_b}{\sqrt3\,U_b}`, to: R`I_{\mathrm{base}}=\frac{50\cdot 10^6}{\sqrt3\cdot 132\cdot 10^3}=218.7\text{ A}`, why: 'Three-phase base power, line-to-line base voltage.' },
            { kind: 'result', label: 'pu × base', from: R`|I_a|=4.615\cdot I_{\mathrm{base}}`, to: R`|I_a|=4.615\cdot 218.7=1009\text{ A}`, why: 'About 1 kA in the faulted phase.' },
          ]) },
      ],
    },
  ],
};
