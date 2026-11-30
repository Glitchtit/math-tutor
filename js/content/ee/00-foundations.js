// Electrical engineering course (EE.EES.300) — chapter 0: everything to know before the lectures.
// One file per lesson in ./00-foundations/ (each exports `lesson` and `assignments`).
import * as L0 from './00-foundations/units-algebra.js';
import * as L1 from './00-foundations/trig-ac.js';
import * as L2 from './00-foundations/complex-numbers.js';
import * as L3 from './00-foundations/linear-systems.js';
import * as L4 from './00-foundations/calculus-circuits.js';
import * as L5 from './00-foundations/logs-db.js';

const L = [L0, L1, L2, L3, L4, L5];

export default {
  id: 'ee-foundations',
  number: 0,
  part: 'ee-start',
  title: 'Before you start: the toolkit',
  summary: 'Chapter 0: the mathematics and basic electrical quantities the course takes for granted — units and rearranging formulas, sine and cosine, complex numbers, linear systems and matrices, derivatives and integrals in circuits, exponentials, logarithms and decibels.',
  intro: String.raw`<p>Everything in the twelve modules after this one rests on a small toolkit: SI units and rearranging formulas, sine and cosine, complex numbers with $j$, linear equations and matrices, derivatives and integrals, and logarithms and decibels. This chapter teaches each tool from the ground up, with every step written out and a numbers example, so that the lectures never assume something you have not seen.</p>`,
  lessons: L.map((x) => x.lesson),
  matlab: [],
  assignments: L.flatMap((x) => x.assignments),
};
