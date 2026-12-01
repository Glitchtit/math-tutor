// Power Electronics course (EE.PEE.210) — chapter 0: the maths the lectures take for granted.
// One file per lesson in ./00-foundations/ (each exports `lesson` and `assignments`).
import * as L0 from './00-foundations/units-algebra.js';
import * as L1 from './00-foundations/exponentials.js';
import * as L2 from './00-foundations/slopes-areas.js';
import * as L3 from './00-foundations/sine-rms.js';
import * as L4 from './00-foundations/sums-of-sines.js';

const L = [L0, L1, L2, L3, L4];

export default {
  id: 'pe-foundations',
  number: 0,
  part: 'pe-start',
  title: 'Before you start: the toolkit',
  summary: 'Chapter 0: the mathematics the power electronics lectures take for granted — rearranging formulas and SI prefixes, exponentials and time constants, slopes and areas (derivatives, integrals and the average of a waveform), sine waves, radians and RMS, and sums of sines (harmonics, square roots of sums of squares).',
  intro: String.raw`<p>Every lecture after this one leans on a small toolkit: rearranging a formula and handling milli, micro and kilo; the exponential $e^{-t/\tau}$ of charging circuits; slopes and areas, which give $v = L\,\mathrm di/\mathrm dt$, $i = C\,\mathrm dv/\mathrm dt$ and the average of a switched waveform; sine waves, radians and RMS values for rectifiers and inverters; and sums of sines for harmonics and THD. This chapter teaches each tool from the ground up, every step written out, then used with numbers.</p>`,
  lessons: L.map((x) => x.lesson),
  matlab: [],
  assignments: L.flatMap((x) => x.assignments),
};
