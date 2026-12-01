// Chapter 0 lesson: Linear equations and matrices. Exports the lesson and its assignment(s).
// Numbers checked in the scratchpad (ls-check.py).

const S = String.raw;

// Schematic pieces (.pefig "sch" class). Horizontal parts are 60 px long, vertical resistors 48 px of zigzag.
const resH = (x, y) => `M${x} ${y}h10l4 -8l8 16l8 -16l8 16l8 -16l4 8h10`;
const indH = (x, y) => `M${x} ${y}h10a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0h10`;
const resV = (x, y1, y2) => `M${x} ${y1}V${y1 + 41}l-7 4l14 8l-14 8l14 8l-14 8l14 8l-7 4V${y2}`;
const isrc = (x) => `<path class="sch" d="M${x} 50V99M${x} 131V180M${x} 121V106"/><circle class="sch" cx="${x}" cy="115" r="16"/><polygon class="dot" points="${x - 5},108 ${x},99 ${x + 5},108"/>`;
const ground = (x) => `<path class="sch" d="M${x} 180V192M${x - 14} 192H${x + 14}M${x - 9} 198H${x + 9}M${x - 4} 204H${x + 4}"/>`;

// Two nodes: current source into node 1 (and optionally node 2), a shunt at each node, one series element between.
function twoNode({ i1, i2, r1, r2, series, inductor, label }) {
  const right = i2 ? 380 : 300;
  return `<svg viewBox="0 0 430 215" role="img" aria-label="${label}">
  <path class="sch" d="M50 50H185M245 50H${right}M50 180H${right}"/>
  <path class="sch" d="${inductor ? indH(185, 50) : resH(185, 50)} ${resV(130, 50, 180)} ${resV(300, 50, 180)}"/>
  ${isrc(50)}${i2 ? isrc(380) : ''}${ground(215)}
  <circle class="dot" cx="130" cy="50" r="4"/><circle class="dot" cx="300" cy="50" r="4"/>
  <text class="sch-t" x="126" y="38">1</text><text class="sch-t" x="296" y="38">2</text>
  <text class="sch-t" x="215" y="32" text-anchor="middle">${series}</text>
  <text class="sch-t" x="142" y="120">${r1}</text><text class="sch-t" x="288" y="120" text-anchor="end">${r2}</text>
  <text class="sch-t" x="28" y="119" text-anchor="end">${i1}</text>${i2 ? `<text class="sch-t" x="402" y="119">${i2}</text>` : ''}
</svg>`;
}

const DC2_SVG = twoNode({ i1: '7 A', i2: '6 A', r1: '0.5 Ω', r2: '1 Ω', series: '1 Ω', label: 'Two-node DC circuit: a 7 ampere source into node 1, 0.5 ohm from node 1 to ground, 1 ohm between node 1 and node 2, 1 ohm from node 2 to ground, and a 6 ampere source into node 2.' });
const AC2_SVG = twoNode({ i1: '10 A', r1: '1 Ω', r2: '0.5 Ω', series: 'j0.5 Ω', inductor: true, label: 'Two-node AC circuit: a 10 ampere source into node 1, 1 ohm from node 1 to ground, an inductor of j0.5 ohm between node 1 and node 2, and 0.5 ohm from node 2 to ground.' });

// Three-node ladder of 1 Ω resistors fed by 4 A into node 1 and 2 A into node 2.
const LADDER_SVG = `<svg viewBox="0 0 450 215" role="img" aria-label="Three-node ladder: a 4 ampere source into node 1 and a 2 ampere source into node 2; 1 ohm from each node to ground, 1 ohm between nodes 1 and 2, and 1 ohm between nodes 2 and 3.">
  <path class="sch" d="M50 50H150M210 50H300M360 50H400M50 180H400"/>
  <path class="sch" d="${resH(150, 50)} ${resH(300, 50)} ${resV(120, 50, 180)} ${resV(240, 50, 180)} ${resV(400, 50, 180)}"/>
  ${isrc(50)}${isrc(280)}${ground(340)}
  <circle class="dot" cx="120" cy="50" r="4"/><circle class="dot" cx="240" cy="50" r="4"/><circle class="dot" cx="400" cy="50" r="4"/>
  <text class="sch-t" x="116" y="38">1</text><text class="sch-t" x="236" y="38">2</text><text class="sch-t" x="396" y="38">3</text>
  <text class="sch-t" x="180" y="32" text-anchor="middle">1 Ω</text><text class="sch-t" x="330" y="32" text-anchor="middle">1 Ω</text>
  <text class="sch-t" x="132" y="120">1 Ω</text><text class="sch-t" x="228" y="120" text-anchor="end">1 Ω</text><text class="sch-t" x="412" y="120">1 Ω</text>
  <text class="sch-t" x="28" y="119" text-anchor="end">4 A</text><text class="sch-t" x="302" y="119">2 A</text>
</svg>`;

const SUB = { a: 1, b: 2, v: 3, k: 4, c: 5 };
const GEN = { x: 1, y: 2, D: 3, m: 4 };
const NUM = { a: 1, b: 2, c: 3, d: 4, p: 5, q: 6 };
const EL3 = { m: 1, k: 2, v: 3, n: 4, w: 5, o: 6 };

export const lesson = {
  id: 'linear-systems',
  title: 'Linear equations and matrices',
  blocks: [
    /* 0 */ { type: 'figure', svg: DC2_SVG, caption: S`Two nodes, two unknown node voltages $V_1$ and $V_2$. The conductances are $\frac{1}{0.5} = 2$ S and $1$ S.` },
    /* 1 */ { type: 'text', html: S`<p>Kirchhoff's current law at each node gives one equation. At node 1 the current leaving through the shunt is $2V_1$ and through the middle resistor $1\cdot(V_1 - V_2)$; together they equal the injected 7 A: $3V_1 - V_2 = 7$. At node 2: $1\cdot(V_2 - V_1) + 1\cdot V_2 = 6$, so $-V_1 + 2V_2 = 6$. Two equations, two unknowns.</p>` },
    /* 2 */ { type: 'derive', title: 'Method 1: substitution', colors: SUB, steps: [
      { kind: 'both', label: S`Equation (2), both sides $+\,V_1$`, from: S`\T{a-1}{-V_1} + 2V_2 = 6`, to: S`2V_2 = 6 \T{a-1}{+ V_1}`, arrows: { 'a-1': '+ V₁ on both sides' },
        why: S`We get $V_1$ on its own in equation (2): $-V_1 + 2V_2 = 6$. Adding $V_1$ to both sides cancels $-V_1$ on the left and makes $+V_1$ appear on the right.` },
      { kind: 'both', label: S`Both sides $-\,6$`, from: S`2V_2 = \T{b-1}{6} + V_1`, to: S`2V_2 \T{b-1}{- 6} = V_1`, arrows: { 'b-1': '− 6 on both sides' },
        why: S`Subtracting 6 from both sides cancels the $+6$ on the right and makes $-6$ appear on the left.` },
      { kind: 'result', label: 'Swap the sides', to: S`V_1 = 2V_2 - 6`, why: S`$a = b$ says the same as $b = a$. Now $V_1$ is written in terms of $V_2$.` },
      { kind: 'sub', label: S`Put it into equation (1)`, from: S`3\,\T{v-1}{V_1} - V_2 = 7\qquad V_1 = \T{v-2}{2V_2 - 6}`, to: S`3(\T{v-2}{2V_2 - 6}) - V_2 = 7`, arrows: { 'v-2': 'replaces V₁' },
        why: S`Equation (1) is $3V_1 - V_2 = 7$. Replacing $V_1$ by $2V_2 - 6$ (in a bracket, because the 3 multiplies all of it) leaves one unknown.` },
      { kind: 'expand', label: 'Multiply the 3 into the bracket', from: S`\T{k-1}{3}(2V_2 - 6) - V_2 = 7`, to: S`\T{k-1}{6V_2} \T{k-2}{- 18} - V_2 = 7`, map: { 'k-1': ['k-1', 'k-2'] }, arrows: { 'k-1': '× each term' },
        why: S`$3\cdot 2V_2 = 6V_2$ and $3\cdot(-6) = -18$.` },
      { kind: 'calc', label: S`$6V_2 - V_2 = 5V_2$`, to: S`5V_2 - 18 = 7`, why: S`Collect the $V_2$ terms: 6 of them minus 1 of them is 5.` },
      { kind: 'both', label: S`Both sides $+\,18$`, from: S`5V_2 \T{c-1}{- 18} = 7`, to: S`5V_2 = 7 \T{c-1}{+ 18}`, arrows: { 'c-1': '+ 18 on both sides' },
        why: S`Adding 18 to both sides cancels the $-18$ on the left and makes $+18$ appear on the right.` },
      { kind: 'calc', label: S`$7 + 18 = 25$`, to: S`5V_2 = 25`, why: 'Add the numbers.' },
      { kind: 'both', label: S`Both sides $\div\, 5$`, to: S`V_2 = 5\text{ V}`, why: S`$25 \div 5 = 5$.` },
      { kind: 'sub', label: S`Back into $V_1 = 2V_2 - 6$`, from: S`V_1 = 2\,\T{v-1}{V_2} - 6\qquad V_2 = \T{v-3}{5}`, to: S`V_1 = 2\cdot\T{v-3}{5} - 6`, arrows: { 'v-3': 'V₂ = 5' },
        why: S`Now that $V_2$ is known, the expression for $V_1$ gives a number.` },
      { kind: 'calc', label: S`$2\cdot 5 - 6$`, to: S`V_1 = 10 - 6 = 4\text{ V}`, why: 'Multiply first, then subtract.' },
      { kind: 'check', label: 'Put both values into both equations', from: S`3V_1 - V_2 = 7,\qquad -V_1 + 2V_2 = 6`, to: S`3\cdot 4 - 5 = 7\ \checkmark,\qquad -4 + 2\cdot 5 = 6\ \checkmark`,
        why: 'Both equations hold, so V₁ = 4 V and V₂ = 5 V.' },
    ] },
    /* 3 */ { type: 'derive', title: 'Method 2: elimination (same system)', colors: SUB, steps: [
      { kind: 'both', label: S`Equation (2), both sides $\times\, 3$`, from: S`-V_1 + 2V_2 = 6`, to: S`-3V_1 + 6V_2 = 18`,
        why: S`Every term is multiplied by 3. We choose 3 so that the $V_1$ term, $-3V_1$, is the opposite of the $3V_1$ in equation (1).` },
      { kind: 'both', label: S`Add equation (1) to it`, from: S`3V_1 - V_2 = 7\qquad -3V_1 + 6V_2 = 18`, to: S`(3V_1 - 3V_1) + (-V_2 + 6V_2) = 7 + 18`,
        why: S`Adding equal things to both sides keeps the equation true: left side plus left side, right side plus right side. Like terms are put together.` },
      { kind: 'cancel', label: S`$3V_1 - 3V_1 = 0$`, from: S`(\T{a-1}{3V_1} \T{a-2}{- 3V_1}) + (-V_2 + 6V_2) = 7 + 18`, to: S`5V_2 = 25`, why: S`$V_1$ is eliminated. $-V_2 + 6V_2 = 5V_2$ and $7 + 18 = 25$.` },
      { kind: 'both', label: S`Both sides $\div\, 5$`, to: S`V_2 = 5\text{ V}`, why: S`$25 \div 5 = 5$, as before.` },
      { kind: 'sub', label: S`Put $V_2 = 5$ into equation (1)`, from: S`3V_1 - \T{v-1}{V_2} = 7\qquad V_2 = \T{v-2}{5}`, to: S`3V_1 - \T{v-2}{5} = 7`, why: 'Any of the two equations works.' },
      { kind: 'both', label: S`Both sides $+\,5$`, to: S`3V_1 = 12`, why: S`Adding 5 cancels $-5$ on the left; $7 + 5 = 12$.` },
      { kind: 'both', label: S`Both sides $\div\, 3$`, to: S`V_1 = 4\text{ V}`, why: S`$12 \div 3 = 4$: the same answer as with substitution.` },
    ] },
    /* 4 */ { type: 'guided', title: 'Your turn: two mesh currents', problem: S`The mesh equations of a two-loop circuit are $4I_1 - I_2 = 10$ (1) and $-I_1 + 3I_2 = 3$ (2). Solve by elimination.`, steps: [
      { prompt: S`Multiply equation (1) by 3 so that its $I_2$ term is $-3I_2$:`, show: S`$12I_1 - 3I_2 = 30$`, why: S`Every term times 3. Now $-3I_2$ is the opposite of the $+3I_2$ in equation (2).` },
      { prompt: S`Add equation (2): $(12I_1 - I_1) + (-3I_2 + 3I_2) = 30 + 3$. The coefficient of $I_1$?`, ask: { kind: 'numeric', answer: '11', label: 'coefficient =' }, hint: S`$12I_1 - I_1$: twelve of them minus one.`, reveal: S`$11I_1 = 33$; the $I_2$ terms cancel.` },
      { prompt: S`$I_1$ in A.`, ask: { kind: 'numeric', answer: '3', label: 'I₁ =' }, hint: S`Both sides $\div 11$.`, reveal: S`$I_1 = 33 \div 11 = 3$ A.` },
      { prompt: S`Put $I_1 = 3$ into equation (1): $4\cdot 3 - I_2 = 10$. $I_2$ in A?`, ask: { kind: 'numeric', answer: '2', label: 'I₂ =' }, hint: S`$12 - I_2 = 10$: subtract 12 from both sides, then multiply by $-1$.`, reveal: S`$-I_2 = -2$, so $I_2 = 2$ A.` },
      { prompt: 'Check in equation (2):', show: S`$-3 + 3\cdot 2 = 3$ ✓`, why: 'Substituting back is the check.' },
    ], finale: S`Choose the multiplier that makes one unknown appear with opposite signs, add, and that unknown is gone. Then substitute back.` },
    /* 5 */ { type: 'text', html: S`<p><b>Matrix form.</b> The coefficients of a system go into a matrix $A$, the unknowns into a column vector $x$, the right-hand sides into a column $b$: $Ax = b$. Multiplying a matrix by a vector means: <b>each row times the column</b> (multiply pairs, add). In circuits this is $\mathbf Y\mathbf V = \mathbf I$: admittance matrix times node voltages equals injected currents.</p>` },
    /* 6 */ { type: 'steps', title: 'Writing the system as A x = b', steps: [
      { do: S`$3V_1 - V_2 = 7,\qquad -V_1 + 2V_2 = 6$`, why: 'The two node equations. The unknowns are written in the same order (V₁, then V₂) in both.' },
      { do: S`$\begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 7 \\ 6 \end{bmatrix}$`, why: 'The coefficients go into the matrix row by row: row 1 holds 3 and −1 from equation (1), row 2 holds −1 and 2 from equation (2). The unknowns form one column, the right-hand sides another.' },
      { do: S`Row 1 times the column: $3\cdot V_1 + (-1)\cdot V_2 = 7$`, why: 'Go along row 1 and down the column, multiply the pairs and add. That gives back equation (1).' },
      { do: S`Row 2 times the column: $(-1)\cdot V_1 + 2\cdot V_2 = 6$`, why: 'Row 2 gives back equation (2). So A x = b is the same system, written compactly.' },
      { do: S`$\mathbf Y = \begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix}$ S, $\ \mathbf V = \begin{bmatrix} V_1 \\ V_2 \end{bmatrix}$, $\ \mathbf I = \begin{bmatrix} 7 \\ 6 \end{bmatrix}$ A`, why: 'In a circuit the matrix is the admittance matrix: on the diagonal the sum of the conductances at each node (2 + 1 = 3, 1 + 1 = 2), off the diagonal minus the conductance between the nodes.' },
    ] },
    /* 7 */ { type: 'derive', symbolic: true, title: 'The general 2 × 2 system: determinant, inverse and Cramer', colors: GEN, steps: [
      { kind: 'both', label: S`Equation (1) $\times\, d$, equation (2) $\times\, b$`, from: S`ax + by = p\quad (1),\qquad cx + dy = q\quad (2)`, to: S`adx + bdy = dp,\qquad bcx + bdy = bq`,
        why: S`Every term of (1) is multiplied by $d$, every term of (2) by $b$. Now both equations contain the same $y$ term, $bdy$. (The order of the letters in a product does not matter: $d\cdot by = bdy$.)` },
      { kind: 'both', label: S`Subtract: (1) $-$ (2)`, to: S`adx - bcx + bdy - bdy = dp - bq`, why: 'Left side minus left side, right side minus right side.' },
      { kind: 'cancel', label: S`$bdy - bdy = 0$`, from: S`adx - bcx \T{m-1}{+ bdy} \T{m-2}{- bdy} = dp - bq`, to: S`adx - bcx = dp - bq`, why: S`$y$ is eliminated.` },
      { kind: 'factor', label: S`Take out the common factor $x$`, from: S`ad\,\T{x-1}{x} - bc\,\T{x-2}{x} = dp - bq`, to: S`(ad - bc)\,\T{x-1}{x} = dp - bq`, map: { 'x-2': 'x-1' }, arrows: { 'x-2': 'common factor x' },
        why: S`Both terms on the left contain $x$; taking it out leaves $ad - bc$ in a bracket (the distributive law backwards).` },
      { kind: 'both', label: S`Both sides $\div\,(ad - bc)$`, from: S`\T{D-1}{(ad - bc)}\,x = dp - bq`, to: S`x = \frac{dp - bq}{\T{D-1}{ad - bc}}`, arrows: { 'D-1': '÷ (ad − bc)' },
        why: S`Dividing both sides by $ad - bc$ leaves $x$ alone on the left. This needs $ad - bc \neq 0$.` },
      { kind: 'both', label: S`For $y$: equation (1) $\times\, c$, equation (2) $\times\, a$`, from: S`ax + by = p\quad (1),\qquad cx + dy = q\quad (2)`, to: S`acx + bcy = cp,\qquad acx + ady = aq`,
        why: S`Now both equations contain the same $x$ term, $acx$.` },
      { kind: 'both', label: S`Subtract: (2) $-$ (1)`, to: S`acx - acx + ady - bcy = aq - cp`, why: 'Left minus left, right minus right.' },
      { kind: 'cancel', label: S`$acx - acx = 0$`, from: S`\T{m-1}{acx} \T{m-2}{- acx} + ady - bcy = aq - cp`, to: S`ady - bcy = aq - cp`, why: S`$x$ is eliminated.` },
      { kind: 'factor', label: S`Take out the common factor $y$`, from: S`ad\,\T{y-1}{y} - bc\,\T{y-2}{y} = aq - cp`, to: S`(ad - bc)\,\T{y-1}{y} = aq - cp`, map: { 'y-2': 'y-1' }, arrows: { 'y-2': 'common factor y' },
        why: 'The same bracket appears: ad − bc.' },
      { kind: 'both', label: S`Both sides $\div\,(ad - bc)$`, from: S`\T{D-1}{(ad - bc)}\,y = aq - cp`, to: S`y = \frac{aq - cp}{\T{D-1}{ad - bc}}`, arrows: { 'D-1': '÷ (ad − bc)' }, why: S`$y$ alone on the left.` },
      { kind: 'result', label: S`Name the denominator: the determinant $\Delta$`, from: S`x = \frac{dp - bq}{ad - bc},\qquad y = \frac{aq - cp}{ad - bc}`, to: S`\Delta = ad - bc,\qquad x = \frac{dp - bq}{\Delta},\qquad y = \frac{aq - cp}{\Delta}`,
        why: S`$\Delta = ad - bc$ is the <b>determinant</b> of $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$: the product of the diagonal minus the product of the other two entries. If $\Delta = 0$ there is no unique solution.` },
      { kind: 'result', label: S`The same as a matrix: $x = A^{-1}b$`, to: S`\begin{bmatrix} x \\ y \end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}\begin{bmatrix} p \\ q \end{bmatrix}`,
        why: S`Row 1 times the column: $(dp - bq)/\Delta = x$ ✓. Row 2: $(-cp + aq)/\Delta = y$ ✓. So the <b>inverse</b> of $A$ is: swap $a$ and $d$, change the sign of $b$ and $c$, divide by $\Delta$.` },
      { kind: 'result', label: S`Cramer's rule: replace a column by the right-hand side`, to: S`x = \frac{1}{\Delta}\begin{vmatrix} p & b \\ q & d \end{vmatrix},\qquad y = \frac{1}{\Delta}\begin{vmatrix} a & p \\ c & q \end{vmatrix}`,
        why: S`$\begin{vmatrix} p & b \\ q & d \end{vmatrix} = pd - bq$ and $\begin{vmatrix} a & p \\ c & q \end{vmatrix} = aq - pc$: the same two tops. For $x$, put $b$'s column $(p, q)$ in place of the $x$ column; for $y$, in place of the $y$ column.` },
    ] },
    /* 8 */ { type: 'derive', title: S`With numbers: the two-node circuit`, given: S`\T{a-0}{a} = 3,\ \T{b-0}{b} = -1,\ \T{c-0}{c} = -1,\ \T{d-0}{d} = 2,\ \T{p-0}{p} = 7,\ \T{q-0}{q} = 6`, colors: NUM, steps: [
      { kind: 'sub', label: 'The determinant', from: S`\Delta = \T{a-x}{a}\,\T{d-x}{d} - \T{b-x}{b}\,\T{c-x}{c}\qquad a = \T{a-1}{3},\ b = \T{b-1}{-1},\ c = \T{c-1}{-1},\ d = \T{d-1}{2}`, to: S`\Delta = \T{a-1}{3}\cdot\T{d-1}{2} - (\T{b-1}{-1})(\T{c-1}{-1})`,
        arrows: { 'a-1': 'a', 'd-1': 'd', 'b-1': 'b', 'c-1': 'c' }, why: S`$x$ is $V_1$ and $y$ is $V_2$. Negative entries go in brackets.` },
      { kind: 'calc', label: S`$(-1)(-1) = +1$`, to: S`\Delta = 6 - 1 = 5`, why: S`$3\cdot 2 = 6$; minus times minus is plus, so we subtract $+1$.` },
      { kind: 'sub', label: S`$V_1 = (dp - bq)/\Delta$`, from: S`V_1 = \frac{\T{d-x}{d}\,\T{p-x}{p} - \T{b-x}{b}\,\T{q-x}{q}}{\Delta}`, to: S`V_1 = \frac{\T{d-2}{2}\cdot\T{p-2}{7} - (\T{b-2}{-1})\cdot\T{q-2}{6}}{5}`, why: S`$d = 2$, $p = 7$, $b = -1$, $q = 6$, $\Delta = 5$.` },
      { kind: 'calc', label: S`$2\cdot 7 = 14$ and $-(-1)\cdot 6 = +6$`, to: S`V_1 = \frac{14 + 6}{5}`, why: 'Minus times minus is plus.' },
      { kind: 'calc', label: S`$20 \div 5$`, to: S`V_1 = \frac{20}{5} = 4\text{ V}`, why: 'The same as with substitution.' },
      { kind: 'sub', label: S`$V_2 = (aq - cp)/\Delta$`, from: S`V_2 = \frac{\T{a-x}{a}\,\T{q-x}{q} - \T{c-x}{c}\,\T{p-x}{p}}{\Delta}`, to: S`V_2 = \frac{\T{a-3}{3}\cdot\T{q-3}{6} - (\T{c-3}{-1})\cdot\T{p-3}{7}}{5}`, why: S`$a = 3$, $q = 6$, $c = -1$, $p = 7$.` },
      { kind: 'calc', label: S`$3\cdot 6 = 18$ and $-(-1)\cdot 7 = +7$`, to: S`V_2 = \frac{18 + 7}{5}`, why: 'Minus times minus is plus.' },
      { kind: 'calc', label: S`$25 \div 5$`, to: S`V_2 = \frac{25}{5} = 5\text{ V}`, why: 'The same as with substitution.' },
      { kind: 'check', label: 'Substitute back', from: S`3V_1 - V_2 = 7,\qquad -V_1 + 2V_2 = 6`, to: S`3\cdot 4 - 5 = 7\ \checkmark,\qquad -4 + 2\cdot 5 = 6\ \checkmark`, why: 'Both equations hold.' },
    ] },
    /* 9 */ { type: 'callout', kind: 'key', title: '2 × 2: determinant, inverse, Cramer', html: S`$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix},\quad \Delta = ad - bc,\quad A^{-1} = \frac{1}{\Delta}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$<p>The solution of $Ax = b$ with $b = (p, q)$ is $x = (dp - bq)/\Delta$, $y = (aq - cp)/\Delta$. Always check by putting the answer back into both equations.</p>` },
    /* 10 */ { type: 'guided', title: 'Your turn: determinant and Cramer', problem: S`Solve $5V_1 - 2V_2 = 4$, $-2V_1 + 4V_2 = 8$ with the determinant.`, steps: [
      { prompt: S`The determinant $\Delta = ad - bc$.`, ask: { kind: 'numeric', answer: '16', label: 'Δ =' }, hint: S`$a = 5$, $b = -2$, $c = -2$, $d = 4$: $5\cdot 4 - (-2)(-2)$.`, reveal: S`$\Delta = 20 - 4 = 16$.` },
      { prompt: S`$V_1 = (dp - bq)/\Delta$, in V.`, ask: { kind: 'numeric', answer: '2', label: 'V₁ =' }, hint: S`$\frac{4\cdot 4 - (-2)\cdot 8}{16} = \frac{16 + 16}{16}$.`, reveal: S`$V_1 = 32/16 = 2$ V.` },
      { prompt: S`$V_2 = (aq - cp)/\Delta$, in V.`, ask: { kind: 'numeric', answer: '3', label: 'V₂ =' }, hint: S`$\frac{5\cdot 8 - (-2)\cdot 4}{16} = \frac{40 + 8}{16}$.`, reveal: S`$V_2 = 48/16 = 3$ V.` },
      { prompt: S`The top-right entry of $A^{-1}$, which is $-b/\Delta$.`, ask: { kind: 'numeric', answer: '2/16', label: '(A⁻¹)₁₂ =' }, hint: S`$b = -2$, so $-b = +2$; divide by 16.`, reveal: S`$2/16 = 0.125$. The whole inverse is $\frac{1}{16}\begin{bmatrix} 4 & 2 \\ 2 & 5 \end{bmatrix}$.` },
      { prompt: 'Check:', show: S`$5\cdot 2 - 2\cdot 3 = 4$ ✓ and $-2\cdot 2 + 4\cdot 3 = 8$ ✓`, why: 'Both equations hold.' },
    ], finale: S`$\Delta = ad - bc$, then the two tops $dp - bq$ and $aq - cp$. Watch the signs: subtracting a negative product adds it.` },
    /* 11 */ { type: 'figure', svg: LADDER_SVG, caption: S`A ladder of 1 Ω resistors: three nodes, three unknown voltages. KCL gives $2V_1 - V_2 = 4$, $-V_1 + 3V_2 - V_3 = 2$, $-V_2 + 2V_3 = 0$.` },
    /* 12 */ { type: 'derive', title: S`Three equations by elimination`, given: S`2V_1 - V_2 = 4\ \ (1),\quad -V_1 + 3V_2 - V_3 = 2\ \ (2),\quad -V_2 + 2V_3 = 0\ \ (3)`, colors: EL3, steps: [
      { kind: 'both', label: S`Equation (2) $\times\, 2$`, from: S`-V_1 + 3V_2 - V_3 = 2`, to: S`-2V_1 + 6V_2 - 2V_3 = 4`,
        why: S`Every term times 2, chosen so that the $V_1$ term, $-2V_1$, is the opposite of the $2V_1$ in equation (1).` },
      { kind: 'both', label: S`Add equation (1)`, from: S`2V_1 - V_2 = 4\qquad -2V_1 + 6V_2 - 2V_3 = 4`, to: S`(2V_1 - 2V_1) + (-V_2 + 6V_2) - 2V_3 = 4 + 4`,
        why: 'Left plus left, right plus right; like terms put together.' },
      { kind: 'cancel', label: S`$2V_1 - 2V_1 = 0$`, from: S`(\T{m-1}{2V_1} \T{m-2}{- 2V_1}) + (-V_2 + 6V_2) - 2V_3 = 4 + 4`, to: S`5V_2 - 2V_3 = 8\quad (4)`,
        why: S`$V_1$ is gone. $-V_2 + 6V_2 = 5V_2$ and $4 + 4 = 8$. Now (4) and (3) are two equations in $V_2$ and $V_3$.` },
      { kind: 'both', label: S`Add equation (3) to (4)`, from: S`5V_2 - 2V_3 = 8\quad (4)\qquad -V_2 + 2V_3 = 0\quad (3)`, to: S`(5V_2 - V_2) + (-2V_3 + 2V_3) = 8 + 0`,
        why: S`$-2V_3$ and $+2V_3$ are already opposites, so adding eliminates $V_3$.` },
      { kind: 'cancel', label: S`$-2V_3 + 2V_3 = 0$`, from: S`(5V_2 - V_2) + (\T{m-1}{-2V_3} \T{m-2}{+ 2V_3}) = 8 + 0`, to: S`4V_2 = 8`, why: S`$5V_2 - V_2 = 4V_2$.` },
      { kind: 'both', label: S`Both sides $\div\, 4$`, from: S`\T{k-1}{4}\,V_2 = 8`, to: S`V_2 = \frac{8}{\T{k-1}{4}} = 2\text{ V}`, arrows: { 'k-1': '÷ 4' }, why: S`$8 \div 4 = 2$.` },
      { kind: 'sub', label: S`Put $V_2 = 2$ into equation (3)`, from: S`-\T{v-1}{V_2} + 2V_3 = 0\qquad V_2 = \T{v-2}{2}`, to: S`-\T{v-2}{2} + 2V_3 = 0`, arrows: { 'v-2': 'V₂ = 2' }, why: 'Equation (3) has only V₂ and V₃, so it gives V₃ at once.' },
      { kind: 'both', label: S`Both sides $+\,2$`, from: S`\T{n-1}{-2} + 2V_3 = 0`, to: S`2V_3 = 0 \T{n-1}{+ 2}`, arrows: { 'n-1': '+ 2 on both sides' }, why: S`Adding 2 cancels the $-2$ on the left and makes $+2$ appear on the right.` },
      { kind: 'both', label: S`Both sides $\div\, 2$`, from: S`2V_3 = 2`, to: S`V_3 = 1\text{ V}`, why: S`$2 \div 2 = 1$.` },
      { kind: 'sub', label: S`Put $V_2 = 2$ into equation (1)`, from: S`2V_1 - \T{w-1}{V_2} = 4\qquad V_2 = \T{w-2}{2}`, to: S`2V_1 - \T{w-2}{2} = 4`, arrows: { 'w-2': 'V₂ = 2' }, why: 'Equation (1) has only V₁ and V₂.' },
      { kind: 'both', label: S`Both sides $+\,2$`, from: S`2V_1 \T{o-1}{- 2} = 4`, to: S`2V_1 = 4 \T{o-1}{+ 2}`, arrows: { 'o-1': '+ 2 on both sides' }, why: S`Adding 2 cancels the $-2$ on the left.` },
      { kind: 'both', label: S`$4 + 2 = 6$, both sides $\div\, 2$`, from: S`2V_1 = 6`, to: S`V_1 = 3\text{ V}`, why: S`$6 \div 2 = 3$.` },
      { kind: 'check', label: 'Check: matrix times vector', from: S`\begin{bmatrix} 2 & -1 & 0 \\ -1 & 3 & -1 \\ 0 & -1 & 2 \end{bmatrix}\begin{bmatrix} 3 \\ 2 \\ 1 \end{bmatrix}`, to: S`\begin{bmatrix} 2\cdot 3 - 1\cdot 2 + 0\cdot 1 \\ -1\cdot 3 + 3\cdot 2 - 1\cdot 1 \\ 0\cdot 3 - 1\cdot 2 + 2\cdot 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \\ 0 \end{bmatrix}\ \checkmark`,
        why: S`Each row times the column $(3, 2, 1)$ gives back the right-hand side $(4, 2, 0)$: all three equations hold.` },
    ] },
    /* 13 */ { type: 'guided', title: 'Your turn: three equations', problem: S`Solve $3V_1 - V_2 = 5$ (1), $-V_1 + 3V_2 - V_3 = 0$ (2), $-V_2 + 3V_3 = 2$ (3).`, steps: [
      { prompt: S`Multiply (2) by 3 and add (1): $-3V_1 + 9V_2 - 3V_3 + 3V_1 - V_2 = 0 + 5$. The coefficient of $V_2$ in the result?`, ask: { kind: 'numeric', answer: '8', label: 'coefficient =' }, hint: S`$9V_2 - V_2$.`, reveal: S`$8V_2 - 3V_3 = 5$ (4): $V_1$ is gone.` },
      { prompt: S`Add (3) to (4): $(8V_2 - V_2) + (-3V_3 + 3V_3) = 5 + 2$. Find $V_2$ in V.`, ask: { kind: 'numeric', answer: '1', label: 'V₂ =' }, hint: S`$7V_2 = 7$; divide both sides by 7.`, reveal: S`$V_2 = 1$ V.` },
      { prompt: S`Put $V_2 = 1$ into (3): $-1 + 3V_3 = 2$. $V_3$ in V?`, ask: { kind: 'numeric', answer: '1', label: 'V₃ =' }, hint: S`Both sides $+1$: $3V_3 = 3$.`, reveal: S`$V_3 = 1$ V.` },
      { prompt: S`Put $V_2 = 1$ into (1): $3V_1 - 1 = 5$. $V_1$ in V?`, ask: { kind: 'numeric', answer: '2', label: 'V₁ =' }, hint: S`Both sides $+1$: $3V_1 = 6$.`, reveal: S`$V_1 = 2$ V.` },
      { prompt: 'Check with a matrix times a vector:', show: S`$\begin{bmatrix} 3 & -1 & 0 \\ -1 & 3 & -1 \\ 0 & -1 & 3 \end{bmatrix}\begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 0 \\ 2 \end{bmatrix}$ ✓`, why: 'Each row times the column gives back the right-hand side.' },
    ], finale: S`Eliminate one unknown to get two equations in two unknowns, eliminate again, then substitute back up the chain.` },
    /* 14 */ { type: 'text', html: S`<p><b>Complex coefficients.</b> In an AC circuit the admittances are complex, so $\mathbf Y$ is a complex matrix. Nothing in the method changes: the determinant, Cramer's rule and the check work exactly as before, with complex arithmetic ($j^2 = -1$, divide with the conjugate).</p>` },
    /* 15 */ { type: 'figure', svg: AC2_SVG, caption: S`Admittances: $\frac{1}{1\ \Omega} = 1$ S, $\frac{1}{j0.5\ \Omega} = -j2$ S, $\frac{1}{0.5\ \Omega} = 2$ S. So $Y_{11} = 1 - j2$, $Y_{12} = Y_{21} = +j2$, $Y_{22} = 2 - j2$ S.` },
    /* 16 */ { type: 'derive', title: S`With numbers: a two-node AC circuit, $\mathbf Y\mathbf V = \mathbf I$`, given: S`Y_{11} = 1 - j2,\ Y_{12} = Y_{21} = j2,\ Y_{22} = 2 - j2\ \text{S},\quad I_1 = 10\text{ A},\ I_2 = 0`, colors: { s: 1, c: 2 }, steps: [
      { kind: 'start', label: 'KCL in matrix form', from: S`\mathbf Y\,\mathbf V = \mathbf I`, to: S`\begin{bmatrix} 1 - j2 & j2 \\ j2 & 2 - j2 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 10 \\ 0 \end{bmatrix}`,
        why: S`Diagonal: everything at the node ($1 + (-j2)$ at node 1, $-j2 + 2$ at node 2). Off the diagonal: minus the admittance between the nodes, $-(-j2) = +j2$. The source injects 10 A at node 1 and nothing at node 2.` },
      { kind: 'sub', label: S`$\Delta = Y_{11}Y_{22} - Y_{12}Y_{21}$`, from: S`\Delta = Y_{11}Y_{22} - Y_{12}Y_{21}`, to: S`\Delta = (1 - j2)(2 - j2) - (j2)(j2)`, why: S`The determinant $ad - bc$ with $a = Y_{11}$, $b = Y_{12}$, $c = Y_{21}$, $d = Y_{22}$.` },
      { kind: 'expand', label: 'Each term times each term', to: S`\Delta = (2 - j2 - j4 + 4\,\T{s-1}{j^2}) - 4\,\T{s-2}{j^2}`, why: S`$1\cdot 2 = 2$; $1\cdot(-j2) = -j2$; $(-j2)\cdot 2 = -j4$; $(-j2)(-j2) = +4j^2$; and $j2\cdot j2 = 4j^2$.` },
      { kind: 'sub', label: S`$j^2 = -1$`, to: S`\Delta = (2 - j2 - j4 - 4) + 4`, why: S`$+4j^2 = -4$, and $-4j^2 = -4\cdot(-1) = +4$.` },
      { kind: 'calc', label: 'Real parts and imaginary parts', to: S`\Delta = 2 - j6`, why: S`Real: $2 - 4 + 4 = 2$. Imaginary: $-j2 - j4 = -j6$.` },
      { kind: 'sub', label: S`Cramer: $V_1 = (Y_{22}I_1 - Y_{12}I_2)/\Delta$`, from: S`V_1 = \frac{Y_{22}I_1 - Y_{12}I_2}{\Delta}`, to: S`V_1 = \frac{(2 - j2)\cdot 10 - j2\cdot 0}{2 - j6}`, why: S`This is $x = (dp - bq)/\Delta$ with $p = I_1 = 10$ and $q = I_2 = 0$.` },
      { kind: 'calc', label: S`$(2 - j2)\cdot 10$, and $\times\, 0$ gives 0`, to: S`V_1 = \frac{20 - j20}{2 - j6}`, why: 'Multiply both parts by 10.' },
      { kind: 'both', label: S`Top and bottom $\times$ the conjugate $2 + j6$`, to: S`V_1 = \frac{(20 - j20)\,\T{c-1}{(2 + j6)}}{(2 - j6)\,\T{c-2}{(2 + j6)}}`, why: 'Multiplying top and bottom by the same number leaves the fraction unchanged and makes the bottom real.' },
      { kind: 'calc', label: S`Bottom: $2^2 + 6^2$`, to: S`V_1 = \frac{(20 - j20)(2 + j6)}{40}`, why: S`A number times its conjugate is $x^2 + y^2 = 4 + 36 = 40$.` },
      { kind: 'expand', label: 'Top: each term times each term', to: S`V_1 = \frac{40 + j120 - j40 - 120\,j^2}{40}`, why: S`$20\cdot 2 = 40$; $20\cdot j6 = j120$; $-j20\cdot 2 = -j40$; $-j20\cdot j6 = -120j^2$.` },
      { kind: 'sub', label: S`$j^2 = -1$`, to: S`V_1 = \frac{40 + j120 - j40 + 120}{40}`, why: S`$-120\cdot(-1) = +120$.` },
      { kind: 'calc', label: 'Real parts and imaginary parts', to: S`V_1 = \frac{160 + j80}{40}`, why: S`$40 + 120 = 160$ and $120 - 40 = 80$.` },
      { kind: 'calc', label: 'Divide both parts by 40', to: S`V_1 = 4 + j2\text{ V}`, why: S`$160/40 = 4$ and $80/40 = 2$.` },
      { kind: 'sub', label: S`Cramer: $V_2 = (Y_{11}I_2 - Y_{21}I_1)/\Delta$`, from: S`V_2 = \frac{Y_{11}I_2 - Y_{21}I_1}{\Delta}`, to: S`V_2 = \frac{(1 - j2)\cdot 0 - j2\cdot 10}{2 - j6}`, why: S`This is $y = (aq - cp)/\Delta$.` },
      { kind: 'calc', label: S`$\times\, 0$ gives 0, $j2\cdot 10 = j20$`, to: S`V_2 = \frac{-j20}{2 - j6}`, why: 'Only one term is left on top.' },
      { kind: 'both', label: S`Top and bottom $\times\,(2 + j6)$`, to: S`V_2 = \frac{-j20\,(2 + j6)}{40}`, why: S`The same conjugate as before, so the bottom is again $2^2 + 6^2 = 40$.` },
      { kind: 'expand', label: S`Top: $-j20$ times each term`, to: S`V_2 = \frac{-j40 - 120\,j^2}{40}`, why: S`$-j20\cdot 2 = -j40$; $-j20\cdot j6 = -120j^2$.` },
      { kind: 'sub', label: S`$j^2 = -1$, real part first`, to: S`V_2 = \frac{120 - j40}{40}`, why: S`$-120\cdot(-1) = +120$; written as $120 - j40$.` },
      { kind: 'calc', label: 'Divide both parts by 40', to: S`V_2 = 3 - j1\text{ V}`, why: S`$120/40 = 3$ and $40/40 = 1$.` },
      { kind: 'check', label: S`Check row 1: $Y_{11}V_1 + Y_{12}V_2 = I_1$`, from: S`(1 - j2)(4 + j2) + j2\,(3 - j1)`, to: S`(4 + j2 - j8 + 4) + (j6 + 2) = 10\ \checkmark`,
        why: S`$(1 - j2)(4 + j2) = 4 + j2 - j8 - 4j^2 = 8 - j6$ and $j2(3 - j1) = j6 - 2j^2 = 2 + j6$; together $10 + j0$, the injected current.` },
    ] },
    /* 17 */ { type: 'guided', title: 'Your turn: a complex 2 × 2 system', problem: S`A 10 A source feeds node 1. Node 1 has 1 Ω to ground, an inductor $j1\ \Omega$ joins the nodes, node 2 has 1 Ω to ground. So $\begin{bmatrix} 1 - j1 & j1 \\ j1 & 1 - j1 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 10 \\ 0 \end{bmatrix}$. Find $V_1$ and $V_2$.`, steps: [
      { prompt: S`$\Delta = (1 - j1)(1 - j1) - (j1)(j1) = (1 - j2 + j^2) - j^2$. Its real part?`, ask: { kind: 'numeric', answer: '1', label: 'Re Δ =' }, hint: S`$j^2 = -1$: $(1 - j2 - 1) + 1$.`, reveal: S`Real part $1 - 1 + 1 = 1$.` },
      { prompt: S`The imaginary part of $\Delta$.`, ask: { kind: 'numeric', answer: '-2', label: 'Im Δ =' }, hint: S`Only $-j2$ has a $j$.`, reveal: S`$\Delta = 1 - j2$.` },
      { prompt: S`$V_1 = \frac{Y_{22}I_1}{\Delta} = \frac{10 - j10}{1 - j2} = \frac{(10 - j10)(1 + j2)}{5}$. Its real part, in V?`, ask: { kind: 'numeric', answer: '6', label: 'Re V₁ =' }, hint: S`Top: $10 + j20 - j10 - 20j^2 = 30 + j10$. Bottom: $1^2 + 2^2 = 5$.`, reveal: S`$\frac{30 + j10}{5} = 6 + j2$ V.` },
      { prompt: S`The imaginary part of $V_1$, in V.`, ask: { kind: 'numeric', answer: '2', label: 'Im V₁ =' }, hint: S`$10 \div 5$.`, reveal: S`$V_1 = 6 + j2$ V.` },
      { prompt: S`$V_2 = \frac{-Y_{21}I_1}{\Delta} = \frac{-j10\,(1 + j2)}{5}$. Its real part, in V?`, ask: { kind: 'numeric', answer: '4', label: 'Re V₂ =' }, hint: S`Top: $-j10 - 20j^2 = 20 - j10$.`, reveal: S`$\frac{20 - j10}{5} = 4 - j2$ V.` },
      { prompt: S`The imaginary part of $V_2$, in V.`, ask: { kind: 'numeric', answer: '-2', label: 'Im V₂ =' }, hint: S`$-10 \div 5$.`, reveal: S`$V_2 = 4 - j2$ V.` },
    ], finale: S`Check row 2: $j1(6 + j2) + (1 - j1)(4 - j2) = (-2 + j6) + (2 - j6) = 0$ ✓. Same recipe as for real numbers, with $j^2 = -1$ and the conjugate.` },
    /* 18 */ { type: 'text', html: S`<p><b>A 3 × 3 matrix times a vector</b>: each row times the column. Symmetrical components (later in the course) turn sequence voltages into phase voltages with $\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix}\begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix}$, where $a = 1\angle 120^\circ = -0.5 + j0.866$ and $a^2 = 1\angle 240^\circ = -0.5 - j0.866$.</p>` },
    /* 19 */ { type: 'derive', title: S`With numbers: sequence voltages to phase voltages`, given: S`a = -0.5 + j0.866,\quad a^2 = -0.5 - j0.866,\quad V_{a0} = 0,\ V_{a1} = 100,\ V_{a2} = 20\text{ V}`, steps: [
      { kind: 'calc', label: 'Row 1 times the column', from: S`\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix}\begin{bmatrix} 0 \\ 100 \\ 20 \end{bmatrix}`, to: S`V_a = 1\cdot 0 + 1\cdot 100 + 1\cdot 20`,
        why: 'Along row 1, down the column: multiply the pairs and add.' },
      { kind: 'calc', label: 'Add', to: S`V_a = 120\text{ V}`, why: S`$0 + 100 + 20 = 120$.` },
      { kind: 'calc', label: 'Row 2 times the column', from: S`\text{row 2} = \begin{bmatrix} 1 & a^2 & a \end{bmatrix}`, to: S`V_b = 1\cdot 0 + a^2\cdot 100 + a\cdot 20`, why: 'Row 2 holds 1, a², a.' },
      { kind: 'sub', label: S`Put in $a^2$ and $a$`, to: S`V_b = 0 + (-0.5 - j0.866)\cdot 100 + (-0.5 + j0.866)\cdot 20`, why: 'Rectangular form, because the next step adds.' },
      { kind: 'calc', label: 'Multiply each bracket by its number', to: S`V_b = (-50 - j86.6) + (-10 + j17.32)`, why: S`$100\cdot(-0.5) = -50$, $100\cdot 0.866 = 86.6$; $20\cdot(-0.5) = -10$, $20\cdot 0.866 = 17.32$.` },
      { kind: 'factor', label: 'Group the real parts and the imaginary parts', to: S`V_b = (-50 - 10) + j(-86.6 + 17.32)`, why: 'Real with real, imaginary with imaginary.' },
      { kind: 'calc', label: 'Add', to: S`V_b = -60 - j69.28\text{ V}`, why: S`$-86.6 + 17.32 = -69.28$.` },
      { kind: 'calc', label: 'Row 3 times the column', from: S`\text{row 3} = \begin{bmatrix} 1 & a & a^2 \end{bmatrix}`, to: S`V_c = 1\cdot 0 + a\cdot 100 + a^2\cdot 20`, why: S`Row 3 holds 1, $a$, $a^2$: $a$ and $a^2$ have swapped places.` },
      { kind: 'sub', label: S`Put in $a$ and $a^2$`, to: S`V_c = 0 + (-0.5 + j0.866)\cdot 100 + (-0.5 - j0.866)\cdot 20`, why: 'Same values as before.' },
      { kind: 'calc', label: 'Multiply each bracket by its number', to: S`V_c = (-50 + j86.6) + (-10 - j17.32)`, why: 'As in row 2, with the signs of the imaginary parts swapped.' },
      { kind: 'factor', label: 'Group the real parts and the imaginary parts', to: S`V_c = (-50 - 10) + j(86.6 - 17.32)`, why: 'Real with real, imaginary with imaginary.' },
      { kind: 'calc', label: 'Add', to: S`V_c = -60 + j69.28\text{ V}`, why: S`$86.6 - 17.32 = 69.28$.` },
      { kind: 'check', label: S`The three add up to $3V_{a0}$`, from: S`V_a + V_b + V_c = 3V_{a0}`, to: S`120 + (-60 - j69.28) + (-60 + j69.28) = 0 = 3\cdot 0\ \checkmark`,
        why: S`Adding the three rows gives $3V_{a0} + (1 + a + a^2)(V_{a1} + V_{a2})$, and $1 + a + a^2 = 0$. Here $V_{a0} = 0$, so the phase voltages add to zero.` },
    ] },
    /* 20 */ { type: 'guided', title: 'Your turn: a 3 × 3 matrix times a vector', problem: S`Find $V_a$, $V_b$, $V_c$ for $V_{a0} = 10$ V, $V_{a1} = 50$ V, $V_{a2} = 0$, with the matrix above ($a = -0.5 + j0.866$, $a^2 = -0.5 - j0.866$).`, steps: [
      { prompt: S`Row 1: $V_a = 10 + 50 + 0$, in V.`, ask: { kind: 'numeric', answer: '60', tol: 0.01, label: 'V_a =' }, hint: 'Row 1 is all ones: add the three entries.', reveal: S`$V_a = 60$ V.` },
      { prompt: S`Row 2: $V_b = 10 + a^2\cdot 50 + a\cdot 0$. Its real part, in V?`, ask: { kind: 'numeric', answer: '-15', tol: 0.01, label: 'Re V_b =' }, hint: S`$a^2\cdot 50 = -25 - j43.3$; then add 10 to the real part.`, reveal: S`$10 - 25 = -15$.` },
      { prompt: S`The imaginary part of $V_b$, in V.`, ask: { kind: 'numeric', answer: '-50*sin(pi/3)', tol: 0.01, label: 'Im V_b =' }, hint: S`$50\cdot(-0.866)$.`, reveal: S`$V_b = -15 - j43.3$ V.` },
      { prompt: S`Row 3: $V_c = 10 + a\cdot 50 + a^2\cdot 0$. Its imaginary part, in V?`, ask: { kind: 'numeric', answer: '50*sin(pi/3)', tol: 0.01, label: 'Im V_c =' }, hint: S`$a\cdot 50 = -25 + j43.3$.`, reveal: S`$V_c = -15 + j43.3$ V.` },
      { prompt: 'Check:', show: S`$V_a + V_b + V_c = 60 - 15 - 15 + j(-43.3 + 43.3) = 30 = 3\cdot 10$ ✓`, why: S`The sum is $3V_{a0}$.` },
    ], finale: 'Each row times the column, then add in rectangular form. Rows 2 and 3 differ only in where a and a² sit.' },
    /* 21 */ { type: 'callout', kind: 'key', title: 'The tools in one place', html: S`<ul><li>Two equations: substitution (solve one for an unknown, put it in the other) or elimination (multiply so one unknown has opposite signs, add).</li><li>Matrix form $Ax = b$; matrix times vector = each row times the column.</li><li>2 × 2: $\Delta = ad - bc$, $x = (dp - bq)/\Delta$, $y = (aq - cp)/\Delta$.</li><li>3 × 3: eliminate one unknown at a time, then substitute back.</li><li>Complex coefficients ($\mathbf Y\mathbf V = \mathbf I$): the same steps with $j^2 = -1$ and the conjugate.</li><li>Always check by substituting back.</li></ul>` },
  ],
  lecture: [
    { say: 'Every circuit with more than one node gives you several equations in several unknowns. By the end of this lesson you can solve this one: the two node voltages V 1 and V 2 of an AC circuit, with complex numbers in a matrix.',
      show: { type: 'board', title: 'Where this lesson ends', tex: S`\begin{bmatrix} 1 - j2 & j2 \\ j2 & 2 - j2 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 10 \\ 0 \end{bmatrix}`, html: 'two nodes of an AC circuit: find V₁ and V₂' } },
    { say: 'Start with direct current. Two nodes, a current source at each, and three resistors. The unknowns are the node voltages, voltage 1, V 1, and voltage 2, V 2.', clear: true, show: 0 },
    { say: 'Kirchhoff at each node gives one equation. First: 3 times the voltage V 1, minus the voltage V 2, is equal to 7. Second: minus the voltage V 1, plus 2 times the voltage V 2, is equal to 6.', show: { type: 'board', title: 'KCL at nodes 1 and 2', tex: S`3V_1 - V_2 = 7\ \ (1),\qquad -V_1 + 2V_2 = 6\ \ (2)` } },
    { say: 'Method one, substitution: get one unknown on its own. Take equation 2 and solve it for the voltage V 1.', clear: true, show: 2, step: 2,
      moves: { 'a-1': 'Add the voltage V 1 to both sides: minus V 1 leaves the left and arrives on the right as plus V 1.', 'b-1': 'Subtract 6 from both sides: the 6 arrives on the left as minus 6.' } },
    { say: 'Put 2 times the voltage V 2, minus 6, in place of the voltage V 1 in equation 1. Multiply out, collect the terms in the voltage V 2, add 18 and divide by 5: that voltage is 5 volts.', step: 8,
      moves: { 'v-2': '2 times the voltage V 2, minus 6, slides into the place of the voltage V 1.', 'k-1': 'The 3 multiplies both terms: 6 times the voltage V 2, and minus 18.', 'c-1': 'Add 18 to both sides: minus 18 arrives on the right as plus 18.' } },
    { say: 'Put the voltage V 2 equal to 5 back in: the voltage V 1 is 2 times 5, minus 6, which is 4 volts. Check both equations: 12 minus 5 is 7, and minus 4 plus 10 is 6.', step: 11,
      moves: { 'v-3': '5 takes the place of the voltage V 2.' } },
    { say: 'Method two, elimination. Multiply equation 2 by 3, so its term in the voltage V 1 is minus 3 times V 1, and add equation 1. The voltage V 1 cancels, 5 times the voltage V 2 is equal to 25, and that voltage is 5 volts again. The voltage V 1 follows as 4 volts.', clear: true, show: 3, step: 6 },
    { say: 'Your turn: two mesh currents, I 1 and I 2. Use elimination, one step at a time.', show: 4 },
    { say: 'Well done. Pick the multiplier that gives opposite signs, add, and substitute back.' },
    { say: 'Engineers write the system as a matrix times a vector: A x equals b. Each row holds one equation, and row times column gives that equation back.', clear: true, show: 6, step: 4 },
    { say: 'Now the general recipe. Multiply the first equation by d and the second by b, subtract, and the y terms cancel. Take out x, and divide by a d minus b c.', clear: true, show: 7, step: 4,
      moves: { 'x-2': 'The two x terms join: x times the bracket a d minus b c.', 'D-1': 'Divide both sides by a d minus b c: the bracket moves under the right side.' } },
    { say: 'The same trick gives y. The denominator a d minus b c is the determinant, delta. As a matrix this is the inverse: swap a and d, change the sign of b and c, divide by delta. Cramer says the same: replace a column by the right-hand side.', step: 12,
      moves: { 'y-2': 'The two y terms join into one.', 'D-1': 'The bracket moves under the right side.' } },
    { say: 'Our circuit: a is 3, b and c are minus 1, d is 2. The determinant delta is 6 minus 1, which is 5. And the voltage V 1 is 2 times 7, plus 6, all divided by 5: 4 volts.', clear: true, show: 8, step: 4,
      moves: { 'a-1': '3 goes in for a.', 'd-1': '2 goes in for d.', 'b-1': 'Minus 1 goes in for b.', 'c-1': 'And minus 1 for c.' } },
    { say: 'The voltage V 2 is 3 times 6, plus 7, all divided by 5: 5 volts. Put both back into both equations: they hold.', step: 8 },
    { say: 'Your turn: the determinant first, then Cramer for each voltage, V 1 and V 2.', show: 10 },
    { say: 'Good. Watch the signs: subtracting a negative product adds it.' },
    { say: 'Three nodes give three equations. Here is a ladder of 1 ohm resistors, fed by 4 amps and 2 amps.', clear: true, show: 11 },
    { say: 'Elimination again, one unknown at a time. Double equation 2 and add equation 1: the voltage V 1 cancels. Then add equation 3: the voltage V 3 cancels, so 4 times the voltage V 2 is equal to 8, and that voltage is 2 volts.', show: 12, step: 5,
      moves: { 'k-1': 'Divide both sides by 4: the 4 moves under the 8.' } },
    { say: 'Work back up: equation 3 gives the voltage V 3 equal to 1 volt, and equation 1 gives the voltage V 1 equal to 3 volts.', step: 11,
      moves: { 'v-2': '2 volts goes in for the voltage V 2 in equation 3.', 'n-1': 'Add 2 to both sides: minus 2 arrives on the right as plus 2.', 'w-2': '2 volts goes in for the voltage V 2 in equation 1.', 'o-1': 'Add 2 to both sides again.' } },
    { say: 'Check with a matrix times a vector: each row times the column 3, 2, 1 gives back 4, 2 and 0.', step: 12 },
    { say: 'Your turn: three equations. Eliminate, eliminate again, then substitute back.', show: 13 },
    { say: 'Well done. Each elimination removes one unknown, and the check is a matrix times a vector.' },
    { say: 'Now an AC circuit: a 10 amp source, a 1 ohm resistor, an inductor of j 0.5 ohms, and a 0.5 ohm resistor. The admittances are complex, so the admittance matrix Y is complex.', clear: true, show: 15 },
    { say: 'Write Kirchhoff in matrix form: the admittance matrix Y, times the node voltages V, is equal to the injected currents I. The determinant delta: multiply out, j squared is minus 1, and delta is 2 minus j 6.', show: 16, step: 4 },
    { say: 'Cramer for the voltage V 1: 20 minus j 20, divided by 2 minus j 6. Multiply top and bottom by the conjugate, 2 plus j 6. The bottom becomes 40, and the voltage V 1 is 4 plus j 2 volts.', step: 12 },
    { say: 'The voltage V 2 the same way: 3 minus j 1 volts. Check with row 1: it gives back the 10 amps of the injected current I 1.', step: 19 },
    { say: 'Your turn: a complex 2 by 2 system. Same recipe, one step at a time.', show: 17 },
    { say: 'Well done. The method never changes; only the arithmetic is complex.' },
    { say: 'Last tool: a 3 by 3 matrix times a vector, the step behind symmetrical components. The matrix holds 1, a and a squared, where a is 1 at 120 degrees.', clear: true,
      show: { type: 'board', title: 'The operator a', tex: S`a = 1\angle 120^\circ = -0.5 + j0.866,\qquad a^2 = 1\angle 240^\circ = -0.5 - j0.866` } },
    { say: 'Row 1 times the column: 0 plus 100 plus 20 is 120 volts. Row 2: a squared times 100 plus a times 20. Multiply out and add: minus 60 minus j 69.28 volts.', show: 19, step: 6 },
    { say: 'Row 3 has a and a squared swapped: minus 60 plus j 69.28 volts. Check: the three phase voltages V a, V b and V c add up to zero, which is three times the zero-sequence voltage of phase a, V a 0.', step: 12 },
    { say: 'Your turn: a 3 by 3 matrix times a vector.', show: 20 },
    { say: 'Good. Each row times the column, then add in rectangular form.' },
    { say: 'To sum up: eliminate or substitute, use the determinant for 2 by 2, and always check by multiplying back.', clear: true,
      show: { type: 'board', title: 'Linear systems', tex: S`\Delta = ad - bc,\qquad x = \frac{dp - bq}{\Delta},\qquad y = \frac{aq - cp}{\Delta}`, html: 'check: matrix times solution = right-hand side' } },
  ],
};

export const assignments = [
  {
    id: 'ls-a1',
    title: 'Linear systems 1 — Two mesh currents',
    difficulty: 'core',
    examples: ['linear-systems'],
    statement: S`<p>The mesh equations of a two-loop circuit are $5I_1 - I_2 = 13$ (1) and $-I_1 + 4I_2 = 5$ (2).</p>`,
    parts: [
      { label: '(a)', prompt: S`$I_2$ in A.`, kind: 'numeric', answer: '2', tol: 0.01,
        hints: [S`Eliminate $I_1$: multiply equation (2) by 5 so that its $I_1$ term is $-5I_1$.`, S`$(2)\times 5$: $-5I_1 + 20I_2 = 25$. Now add equation (1).`, S`$19I_2 = 38$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We eliminate $I_1$: multiply equation (2) by 5 and add equation (1).</p>` },
          { type: 'derive', steps: [
            { kind: 'both', label: S`Equation (2) $\times\, 5$`, from: S`-I_1 + 4I_2 = 5`, to: S`-5I_1 + 20I_2 = 25`, why: S`Now $-5I_1$ is the opposite of the $5I_1$ in (1).` },
            { kind: 'both', label: 'Add equation (1)', from: S`5I_1 - I_2 = 13\qquad -5I_1 + 20I_2 = 25`, to: S`(5I_1 - 5I_1) + (-I_2 + 20I_2) = 13 + 25`, why: 'Left plus left, right plus right.' },
            { kind: 'calc', label: S`$I_1$ cancels`, to: S`19I_2 = 38`, why: S`$-I_2 + 20I_2 = 19I_2$ and $13 + 25 = 38$.` },
            { kind: 'both', label: S`Both sides $\div\, 19$`, to: S`I_2 = 2\text{ A}`, why: S`$38 \div 19 = 2$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`$I_1$ in A.`, kind: 'numeric', answer: '3', tol: 0.01,
        hints: [S`Put $I_2 = 2$ into equation (1).`, S`$5I_1 - 2 = 13$: add 2 to both sides.`],
        walkthrough: [
          { do: S`$5I_1 - 2 = 13$`, why: 'Equation (1) with I₂ = 2.' },
          { do: S`$5I_1 = 15$`, why: 'Both sides + 2.' },
          { do: S`$I_1 = 3$ A`, why: S`Both sides ÷ 5. Check in (2): $-3 + 4\cdot 2 = 5$ ✓.` },
        ] },
    ],
  },
  {
    id: 'ls-a2',
    title: 'Linear systems 2 — Determinant, inverse and Cramer',
    difficulty: 'core',
    examples: ['linear-systems'],
    statement: S`<p>Solve $\begin{bmatrix} 4 & -2 \\ -2 & 3 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 2 \\ 7 \end{bmatrix}$ (volts and amperes).</p>`,
    parts: [
      { label: '(a)', prompt: S`The determinant $\Delta$.`, kind: 'numeric', answer: '8', tol: 0.01,
        hints: [S`$\Delta = ad - bc$.`, S`$4\cdot 3 - (-2)(-2)$.`],
        walkthrough: [{ do: S`$\Delta = ad - bc$`, why: 'Product of the diagonal minus product of the other two.' }, { do: S`$\Delta = 4\cdot 3 - (-2)(-2)$`, why: 'a = 4, b = −2, c = −2, d = 3.' }, { do: S`$\Delta = 12 - 4 = 8$`, why: 'Minus times minus is plus, so we subtract +4.' }] },
      { label: '(b)', prompt: S`$V_1$ in V.`, kind: 'numeric', answer: '2.5', tol: 0.01,
        hints: [S`$V_1 = (dp - bq)/\Delta$.`, S`$\frac{3\cdot 2 - (-2)\cdot 7}{8}$.`, S`$\frac{6 + 14}{8}$.`],
        walkthrough: [{ do: S`$V_1 = \dfrac{dp - bq}{\Delta}$`, why: "Cramer's rule for the first unknown." }, { do: S`$V_1 = \dfrac{3\cdot 2 - (-2)\cdot 7}{8} = \dfrac{6 + 14}{8}$`, why: 'd = 3, p = 2, b = −2, q = 7; minus a negative adds.' }, { do: S`$V_1 = \dfrac{20}{8} = 2.5$ V`, why: 'Divide.' }] },
      { label: '(c)', prompt: S`$V_2$ in V.`, kind: 'numeric', answer: '4', tol: 0.01,
        hints: [S`$V_2 = (aq - cp)/\Delta$.`, S`$\frac{4\cdot 7 - (-2)\cdot 2}{8}$.`],
        walkthrough: [{ do: S`$V_2 = \dfrac{aq - cp}{\Delta}$`, why: "Cramer's rule for the second unknown." }, { do: S`$V_2 = \dfrac{4\cdot 7 - (-2)\cdot 2}{8} = \dfrac{28 + 4}{8}$`, why: 'a = 4, q = 7, c = −2, p = 2.' }, { do: S`$V_2 = \dfrac{32}{8} = 4$ V`, why: S`Check: $4\cdot 2.5 - 2\cdot 4 = 2$ ✓ and $-2\cdot 2.5 + 3\cdot 4 = 7$ ✓.` }] },
      { label: '(d)', prompt: S`The top-left entry of $A^{-1}$.`, kind: 'numeric', answer: '3/8', tol: 0.01,
        hints: [S`$A^{-1} = \frac{1}{\Delta}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.`, S`The top-left entry is $d/\Delta = 3/8$.`],
        walkthrough: [{ do: S`$A^{-1} = \dfrac{1}{8}\begin{bmatrix} 3 & 2 \\ 2 & 4 \end{bmatrix}$`, why: 'Swap a and d, change the sign of b and c, divide by Δ.' }, { do: S`Top-left: $\dfrac{3}{8}$`, why: 'd over Δ.' }, { do: S`$= 0.375$`, why: S`Check: row 1 of $A^{-1}$ times $(2, 7)$: $(3\cdot 2 + 2\cdot 7)/8 = 2.5 = V_1$ ✓.` }] },
    ],
  },
  {
    id: 'ls-a3',
    title: 'Linear systems 3 — Three node voltages',
    difficulty: 'core',
    examples: ['linear-systems'],
    statement: S`<p>Solve $2V_1 - V_2 = 5$ (1), $-V_1 + 2V_2 - V_3 = 0$ (2), $-V_2 + 2V_3 = 1$ (3).</p>`,
    parts: [
      { label: '(a)', prompt: S`$V_2$ in V.`, kind: 'numeric', answer: '3', tol: 0.01,
        hints: [S`Eliminate $V_1$: equation (2) $\times 2$, then add equation (1).`, S`That gives $3V_2 - 2V_3 = 5$ (4). Now add equation (3) to (4).`, S`$2V_2 = 6$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We eliminate $V_1$, then $V_3$, exactly as in the worked example.</p>` },
          { type: 'derive', steps: [
            { kind: 'both', label: S`Equation (2) $\times\, 2$`, from: S`-V_1 + 2V_2 - V_3 = 0`, to: S`-2V_1 + 4V_2 - 2V_3 = 0`, why: S`$-2V_1$ is the opposite of $2V_1$ in (1).` },
            { kind: 'both', label: 'Add equation (1)', from: S`2V_1 - V_2 = 5\qquad -2V_1 + 4V_2 - 2V_3 = 0`, to: S`3V_2 - 2V_3 = 5\quad (4)`, why: S`$2V_1 - 2V_1 = 0$, $-V_2 + 4V_2 = 3V_2$, $5 + 0 = 5$.` },
            { kind: 'both', label: 'Add equation (3) to (4)', from: S`3V_2 - 2V_3 = 5\qquad -V_2 + 2V_3 = 1`, to: S`2V_2 = 6`, why: S`$-2V_3 + 2V_3 = 0$; $3V_2 - V_2 = 2V_2$; $5 + 1 = 6$.` },
            { kind: 'both', label: S`Both sides $\div\, 2$`, to: S`V_2 = 3\text{ V}`, why: S`$6 \div 2 = 3$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`$V_3$ in V.`, kind: 'numeric', answer: '2', tol: 0.01,
        hints: [S`Put $V_2 = 3$ into equation (3).`, S`$-3 + 2V_3 = 1$: add 3 to both sides.`],
        walkthrough: [{ do: S`$-3 + 2V_3 = 1$`, why: 'Equation (3) with V₂ = 3.' }, { do: S`$2V_3 = 4$`, why: 'Both sides + 3.' }, { do: S`$V_3 = 2$ V`, why: 'Both sides ÷ 2.' }] },
      { label: '(c)', prompt: S`$V_1$ in V.`, kind: 'numeric', answer: '4', tol: 0.01,
        hints: [S`Put $V_2 = 3$ into equation (1).`, S`$2V_1 - 3 = 5$.`],
        walkthrough: [{ do: S`$2V_1 - 3 = 5$`, why: 'Equation (1) with V₂ = 3.' }, { do: S`$2V_1 = 8$, so $V_1 = 4$ V`, why: 'Both sides + 3, then ÷ 2.' }, { do: S`Check (2): $-4 + 2\cdot 3 - 2 = 0$ ✓`, why: 'The equation not used yet holds too.' }] },
    ],
  },
  {
    id: 'ls-a4',
    title: 'Linear systems 4 — A complex two-node system',
    difficulty: 'challenge',
    examples: ['linear-systems'],
    statement: S`<p>A 25 A source feeds node 1 of an AC circuit with $\begin{bmatrix} 3 - j1 & j1 \\ j1 & 1 - j1 \end{bmatrix}\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 25 \\ 0 \end{bmatrix}$ (admittances in S).</p>`,
    parts: [
      { label: '(a)', prompt: S`The real part of $\Delta = Y_{11}Y_{22} - Y_{12}Y_{21}$.`, kind: 'numeric', answer: '3', tol: 0.01,
        hints: [S`$\Delta = (3 - j1)(1 - j1) - (j1)(j1)$.`, S`$(3 - j3 - j1 + j^2) - j^2$; use $j^2 = -1$.`, S`$(3 - j4 - 1) + 1$.`],
        walkthrough: [
          { type: 'text', html: S`<p>We multiply out the determinant term by term and replace $j^2$ by $-1$.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Determinant', from: S`\Delta = Y_{11}Y_{22} - Y_{12}Y_{21}`, to: S`\Delta = (3 - j1)(1 - j1) - (j1)(j1)`, why: 'ad − bc.' },
            { kind: 'expand', label: 'Each term times each term', to: S`\Delta = (3 - j3 - j1 + j^2) - j^2`, why: S`$3\cdot 1$, $3\cdot(-j1)$, $(-j1)\cdot 1$, $(-j1)(-j1) = j^2$; and $j1\cdot j1 = j^2$.` },
            { kind: 'sub', label: S`$j^2 = -1$`, to: S`\Delta = (3 - j4 - 1) + 1`, why: S`$+j^2 = -1$ and $-j^2 = +1$.` },
            { kind: 'calc', label: 'Real and imaginary parts', to: S`\Delta = 3 - j4`, why: S`$3 - 1 + 1 = 3$.` },
          ] },
        ] },
      { label: '(b)', prompt: S`The imaginary part of $\Delta$.`, kind: 'numeric', answer: '-4', tol: 0.01,
        hints: [S`Collect the $j$ terms of $(3 - j3 - j1 + j^2) - j^2$.`, S`$-j3 - j1$.`],
        walkthrough: [{ do: S`$\Delta = 3 - j3 - j1 - 1 + 1$`, why: 'From (a), after j² = −1.' }, { do: S`imaginary part: $-3 - 1$`, why: 'Only −j3 and −j1 carry j.' }, { do: S`$= -4$, so $\Delta = 3 - j4$`, why: 'Add.' }] },
      { label: '(c)', prompt: S`The real part of $V_1 = Y_{22}I_1/\Delta$, in V.`, kind: 'numeric', answer: '7', tol: 0.01,
        hints: [S`$V_1 = \frac{(1 - j1)\cdot 25}{3 - j4}$.`, S`Multiply top and bottom by $3 + j4$; the bottom becomes $9 + 16 = 25$.`, S`Top: $(25 - j25)(3 + j4) = 75 + j100 - j75 - 100j^2$.`],
        walkthrough: [
          { type: 'text', html: S`<p>Cramer with $I_2 = 0$, then the conjugate trick.</p>` },
          { type: 'derive', steps: [
            { kind: 'sub', label: 'Cramer', from: S`V_1 = \frac{Y_{22}I_1 - Y_{12}I_2}{\Delta}`, to: S`V_1 = \frac{(1 - j1)\cdot 25}{3 - j4} = \frac{25 - j25}{3 - j4}`, why: S`$I_2 = 0$ removes the second term.` },
            { kind: 'both', label: S`Top and bottom $\times\,(3 + j4)$`, to: S`V_1 = \frac{(25 - j25)(3 + j4)}{25}`, why: S`$3^2 + 4^2 = 25$.` },
            { kind: 'expand', label: 'Multiply out the top', to: S`V_1 = \frac{75 + j100 - j75 - 100\,j^2}{25}`, why: 'Each term times each term.' },
            { kind: 'sub', label: S`$j^2 = -1$`, to: S`V_1 = \frac{75 + 100 + j25}{25} = \frac{175 + j25}{25}`, why: S`$-100\cdot(-1) = +100$; $j100 - j75 = j25$.` },
            { kind: 'result', label: 'Divide by 25', to: S`V_1 = 7 + j1\text{ V}`, why: S`$175/25 = 7$, $25/25 = 1$.` },
          ] },
        ] },
      { label: '(d)', prompt: S`The imaginary part of $V_1$, in V.`, kind: 'numeric', answer: '1', tol: 0.01,
        hints: [S`From (c): $\frac{175 + j25}{25}$.`, S`$25 \div 25$.`],
        walkthrough: [{ do: S`$V_1 = \dfrac{175 + j25}{25}$`, why: 'From (c).' }, { do: S`$\mathrm{Im}\,V_1 = 25 \div 25$`, why: 'Divide the imaginary part by the real bottom.' }, { do: S`$= 1$ V`, why: S`$V_1 = 7 + j1$ V.` }] },
      { label: '(e)', prompt: S`$|V_2|$ in V, where $V_2 = -Y_{21}I_1/\Delta$.`, kind: 'numeric', answer: '5', tol: 0.01,
        hints: [S`$V_2 = \frac{-j25}{3 - j4}$. Easiest in polar form: divide the lengths.`, S`$|-j25| = 25$ and $|3 - j4| = 5$.`],
        walkthrough: [{ do: S`$V_2 = \dfrac{-j1\cdot 25}{3 - j4} = \dfrac{-j25\,(3 + j4)}{25}$`, why: 'Cramer, then the conjugate.' }, { do: S`$= \dfrac{-j75 + 100}{25} = 4 - j3$ V`, why: S`$-j25\cdot j4 = -100j^2 = +100$.` }, { do: S`$|V_2| = \sqrt{16 + 9} = 5$ V`, why: S`Or directly: $25/5 = 5$. Check row 2: $j1(7 + j1) + (1 - j1)(4 - j3) = (-1 + j7) + (1 - j7) = 0$ ✓.` }] },
    ],
  },
  {
    id: 'ls-a5',
    title: 'Linear systems 5 — Sequence voltages to phase voltages',
    difficulty: 'core',
    examples: ['linear-systems'],
    statement: S`<p>With $a = -0.5 + j0.866$ and $a^2 = -0.5 - j0.866$, find $\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix}\begin{bmatrix} 0 \\ 60 \\ 20 \end{bmatrix}$ V.</p>`,
    parts: [
      { label: '(a)', prompt: S`$V_a$ in V.`, kind: 'numeric', answer: '80', tol: 0.01,
        hints: ['Row 1 times the column.', S`$1\cdot 0 + 1\cdot 60 + 1\cdot 20$.`],
        walkthrough: [{ do: S`$V_a = 1\cdot 0 + 1\cdot 60 + 1\cdot 20$`, why: 'Row 1 is all ones.' }, { do: S`$V_a = 0 + 60 + 20$`, why: 'Multiply the pairs.' }, { do: S`$V_a = 80$ V`, why: 'Add.' }] },
      { label: '(b)', prompt: S`The real part of $V_b$, in V.`, kind: 'numeric', answer: '-40', tol: 0.01,
        hints: [S`Row 2: $V_b = 0 + a^2\cdot 60 + a\cdot 20$.`, S`$a^2\cdot 60 = -30 - j51.96$ and $a\cdot 20 = -10 + j17.32$.`, S`Real parts: $-30 - 10$.`],
        walkthrough: [
          { type: 'text', html: S`<p>Row 2 times the column, then add in rectangular form.</p>` },
          { type: 'derive', steps: [
            { kind: 'calc', label: 'Row 2 times the column', from: S`\text{row 2} = \begin{bmatrix} 1 & a^2 & a \end{bmatrix}`, to: S`V_b = 1\cdot 0 + a^2\cdot 60 + a\cdot 20`, why: 'Multiply the pairs and add.' },
            { kind: 'sub', label: S`Put in $a^2$ and $a$`, to: S`V_b = (-0.5 - j0.866)\cdot 60 + (-0.5 + j0.866)\cdot 20`, why: 'Rectangular form for adding.' },
            { kind: 'calc', label: 'Multiply each bracket', to: S`V_b = (-30 - j51.96) + (-10 + j17.32)`, why: S`$60\cdot 0.866 = 51.96$, $20\cdot 0.866 = 17.32$.` },
            { kind: 'result', label: 'Group and add', to: S`V_b = -40 - j34.64\text{ V}`, why: S`$-30 - 10 = -40$; $-51.96 + 17.32 = -34.64$.` },
          ] },
        ] },
      { label: '(c)', prompt: S`The imaginary part of $V_b$, in V.`, kind: 'numeric', answer: '-40*sin(pi/3)', tol: 0.01,
        hints: [S`Imaginary parts of $(-30 - j51.96) + (-10 + j17.32)$.`, S`$-51.96 + 17.32$.`],
        walkthrough: [{ do: S`$V_b = (-30 - j51.96) + (-10 + j17.32)$`, why: 'From (b).' }, { do: S`$\mathrm{Im}\,V_b = -51.96 + 17.32$`, why: 'Imaginary with imaginary.' }, { do: S`$= -34.64$ V`, why: 'Add.' }] },
      { label: '(d)', prompt: S`The imaginary part of $V_c$, in V.`, kind: 'numeric', answer: '40*sin(pi/3)', tol: 0.01,
        hints: [S`Row 3 has $a$ and $a^2$ swapped: $V_c = a\cdot 60 + a^2\cdot 20$.`, S`$(-30 + j51.96) + (-10 - j17.32)$.`],
        walkthrough: [{ do: S`$V_c = 0 + a\cdot 60 + a^2\cdot 20$`, why: 'Row 3 is 1, a, a².' }, { do: S`$V_c = (-30 + j51.96) + (-10 - j17.32)$`, why: 'Multiply each bracket.' }, { do: S`$V_c = -40 + j34.64$ V, so $\mathrm{Im}\,V_c = 34.64$ V`, why: S`Check: $V_a + V_b + V_c = 80 - 40 - 40 = 0 = 3V_{a0}$ ✓.` }] },
    ],
  },
];
