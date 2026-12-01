// Course registry. Each course has parts; each module belongs to one course and one part.
// Module ids must be unique across all courses. See CONTENT.md for the module format.

import c01 from './calculus/01-functions.js';
import c02 from './calculus/02-limits.js';
import c03 from './calculus/03-derivatives.js';
import c04 from './calculus/04-derivative-apps.js';
import c05 from './calculus/05-antiderivatives.js';
import c06 from './calculus/06-definite-integral.js';
import c07 from './calculus/07-ftc.js';
import c08 from './calculus/08-substitution.js';
import c09 from './calculus/09-volumes.js';
import c10 from './calculus/10-arclength.js';
import c11 from './calculus/11-numerical.js';
import c12 from './calculus/12-parts.js';
import c13 from './calculus/13-inverse-sub.js';
import c14 from './calculus/14-improper.js';
import c15 from './calculus/15-ode-first.js';
import c16 from './calculus/16-ode-models.js';
import c17 from './calculus/17-ode-second.js';
import c18 from './calculus/18-sequences.js';
import c19 from './calculus/19-series.js';
import c20 from './calculus/20-alternating.js';
import c21 from './calculus/21-power-series.js';
import c22 from './calculus/22-taylor.js';
import ee00 from './ee/00-foundations.js';
import ee01 from './ee/01-ee-intro.js';
import ee02 from './ee/02-phasors.js';
import ee03 from './ee/03-thevenin.js';
import ee04 from './ee/04-ac-power.js';
import ee05 from './ee/05-three-phase.js';
import ee06 from './ee/06-transformer.js';
import ee07 from './ee/07-nodal.js';
import ee08 from './ee/08-sync-machine.js';
import ee09 from './ee/09-symmetrical.js';
import ee10 from './ee/10-distribution.js';
import ee11 from './ee/11-transfer.js';
import ee12 from './ee/12-control.js';
import pe00 from './pe/00-exam.js';
import pe01 from './pe/01-fundamentals.js';
import pe02 from './pe/02-components.js';
import pe03 from './pe/03-transients.js';
import pe04 from './pe/04-kirchhoff.js';
import pe05 from './pe/05-semiconductors.js';
import pe06 from './pe/06-converters.js';
import pe07 from './pe/07-practice.js';
import pe08 from './pe/08-ac-dc.js';
import pe09 from './pe/09-dc-ac.js';
import pe10 from './pe/10-fourier.js';
import pe11 from './pe/11-modulation.js';
import pe12 from './pe/12-system.js';
import peF from './pe/00-foundations.js';

export const COURSES = [
  {
    id: 'calculus',
    title: 'Calculus',
    subtitle: 'Differential & integral calculus, ODEs and series',
    description: 'From limits and derivatives to integration techniques, differential equations and Taylor series — taught with live graphs first, then written the way the course wants it: in the MATLAB Live Editor.',
    tutorScope: 'calculus from basics to the level of the course MATH.APP.160 (integration and its applications, integration techniques, improper integrals, first and second order ODEs, sequences, series, power and Taylor series)',
  },
  {
    id: 'ee',
    title: 'Electrical Engineering',
    subtitle: 'EE.EES.300 Fundamentals of Electrical and Power Engineering',
    description: 'AC circuits and power, three-phase systems and per-unit values, transformers, nodal analysis, synchronous machines, symmetrical components and faults, distribution networks, transfer functions and feedback control — following lectures 1–6 and exercises 1–6, every derivation shown step by step and then applied with numbers.',
    tutorScope: 'the course EE.EES.300 Fundamentals of Electrical and Power Engineering (Tampere University): phasors and impedance, Thevenin/Norton, AC power (P, Q, S, power factor, S = VI*), three-phase systems, per-unit values and change of base, transformer equivalent circuits from rating-plate values, nodal admittance matrix and iterative load flow, synchronous machines, symmetrical components and sequence networks, single-line-to-ground and three-phase faults, radial distribution voltage drop and backward/forward sweep, Laplace transfer functions, first- and second-order step responses, damping factor and quality factor, feedback and PID control',
  },
  {
    id: 'pe',
    title: 'Power Electronics',
    subtitle: 'EE.PEE.210 Power Electronics 1: lectures 1–8',
    description: 'Power Electronics 1 following lectures 1–8 and exercises 1–6: conversion schemes, circuit laws and components, RC/RL transients, KCL/KVL, power semiconductors, DC-DC buck and boost converters, AC-DC rectifiers, DC-AC inverters, Fourier analysis and harmonics, PWM and control, and a converter system design. Every lesson is a hand-drawn lecture; every derivation is shown step by step and then applied with real numbers.',
    tutorScope: 'the course EE.PEE.210 Power Electronics 1 (Tampere University, lectures 1–8): conversion types, components, Ampère and Faraday, RC/RL charging and discharging, KCL/KVL incl. diode and bridge circuits, power semiconductors (PN, Schottky, PIN diodes, BJT, SCR, MOSFET, IGBT, SiC/GaN), buck and boost DC-DC converters with volt-second and amp-second balance, single- and three-phase diode and thyristor rectifiers (conduction states, capacitor filter and ripple, average voltage and power, firing angle), half- and full-bridge and three-phase two- and three-level inverters, Fourier series, harmonic spectra and THD, the Fourier transform and DFT, PWM, sinusoidal PWM and modulation index, bipolar and unipolar switching, space-vector PWM, open and closed loop P/PI/PID control, and sizing a battery/PV backup power system',
  },
];

export const PARTS = [
  { course: 'calculus', id: 'foundations', title: 'Foundations', desc: 'The prerequisites: functions, limits and derivatives.', hw: '' },
  { course: 'calculus', id: 'integration', title: 'Integration', desc: 'Antiderivatives, the definite integral, the Fundamental Theorem and substitution.', hw: 'HW0' },
  { course: 'calculus', id: 'applications', title: 'Applications & numerical integration', desc: 'Volumes, arc length, displacement and numerical rules with error bounds.', hw: 'HW1' },
  { course: 'calculus', id: 'techniques', title: 'Integration techniques', desc: 'Integration by parts, inverse substitutions, partial fractions and improper integrals.', hw: 'HW2' },
  { course: 'calculus', id: 'odes', title: 'Differential equations', desc: 'Slope fields, separable and linear equations, models, and second-order linear ODEs.', hw: 'HW3–HW4' },
  { course: 'calculus', id: 'series', title: 'Sequences & series', desc: 'Convergence of sequences and series, power series and Taylor polynomials.', hw: 'HW5–HW6' },
  { course: 'ee', id: 'ee-start', title: 'Before you start', desc: 'Chapter 0: units and rearranging formulas, sine and cosine, complex numbers, linear systems, derivatives and integrals, logarithms and decibels.', hw: '' },
  { course: 'ee', id: 'ee-circuits', title: 'AC circuits & power', desc: 'Lecture 1 · Exercises 1–2: phasors and impedance, network reduction, Thévenin and Norton, AC power.', hw: '' },
  { course: 'ee', id: 'ee-grid', title: 'The power system', desc: 'Lectures 2–3 · Exercises 2–3: three-phase systems, per-unit values, transformers, nodal analysis, synchronous machines.', hw: '' },
  { course: 'ee', id: 'ee-faults', title: 'Unbalance, distribution & faults', desc: 'Lectures 4–5 · Exercises 4–5: symmetrical components, sequence networks, voltage drop, radial load flow and fault currents.', hw: '' },
  { course: 'ee', id: 'ee-dynamics', title: 'Dynamics & control', desc: 'Lecture 6 · Exercise 6: transfer functions, step responses, second-order systems, feedback and PID control.', hw: '' },
  { course: 'pe', id: 'pe-start', title: 'Before you start', desc: 'Chapter 0: rearranging formulas and units, exponentials and time constants, slopes and areas (averages of waveforms), sine waves and RMS, sums of sines.', hw: '' },
  { course: 'pe', id: 'pe-basics', title: 'Fundamentals & circuits', desc: 'Lectures 1–2 · Exercise 1: conversion schemes, circuit laws and components, KCL/KVL with diodes and bridges, RC and RL transients.', hw: '' },
  { course: 'pe', id: 'pe-devices', title: 'Semiconductors & DC-DC', desc: 'Lectures 3–4 · Exercises 2–3: power semiconductor devices, buck and boost converters.', hw: '' },
  { course: 'pe', id: 'pe-ac', title: 'Rectifiers & inverters', desc: 'Lectures 5–6 · Exercises 4–5: AC-DC diode and thyristor rectifiers, DC-AC two-level, three-level and multilevel inverters.', hw: '' },
  { course: 'pe', id: 'pe-control', title: 'Harmonics, modulation & control', desc: 'Lectures 7–8 · Exercises 5–6: Fourier series and THD, PWM and SPWM, control loops, and a backup power system design.', hw: '' },
  { course: 'pe', id: 'pe-prep', title: 'Exam prep & practice', desc: 'Mini exam format, negative marking, the formula sheet, and practice problems, blanks, drawing and quiz.', hw: '' },
];

const calculus = [c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22].map((m) => ({ ...m, course: 'calculus' }));
const ee = [ee00, ee01, ee02, ee03, ee04, ee05, ee06, ee07, ee08, ee09, ee10, ee11, ee12].map((m) => ({ ...m, course: 'ee' }));

const pe = [peF, pe01, pe02, pe04, pe03, pe05, pe06, pe08, pe09, pe10, pe11, pe12, pe00, pe07].map((m) => ({ ...m, course: 'pe' }));

export const MODULES = [...calculus, ...ee, ...pe];

export const HOMEWORK_TEMPLATE = {
  title: 'Homework N',
  blocks: [
    { type: 'title', content: 'Homework N' },
    { type: 'text', content: 'Fill in the homework solutions into this Live Script, under the subsections titled "Solution". Mark each attempted problem as such by editing the parenthesized text in the problem titles. When done, export to PDF (or .mlx and then PDF from MATLAB).' },
    { type: 'text', content: 'Write your solutions as if explaining to a fellow student who has not read the course material: say in English what you are about to do (technique, theorem) before doing it. Do not use the Symbolic Toolbox (`syms`).' },
    { type: 'text', content: 'Example — the evaluation rule of definite integrals, with $f = f(x)$ the integrand and $F = F(x)$ an antiderivative:' },
    { type: 'equation', content: 'I = \\int_a^b f(x)\\,\\mathrm d x = F(b) - F(a) \\,.' },
    { type: 'heading', content: 'Problem 1 (Attempted | Not attempted)' },
    { type: 'heading2', content: 'Solution' },
    { type: 'text', content: 'Solution of problem 1 goes here.' },
    { type: 'heading', content: 'Problem 2 (Attempted | Not attempted)' },
    { type: 'heading2', content: 'Solution' },
    { type: 'text', content: 'Solution of problem 2 goes here.' },
    { type: 'heading', content: 'Problem 3 (Attempted | Not attempted)' },
    { type: 'heading2', content: 'Solution' },
    { type: 'text', content: 'Solution of problem 3 goes here.' },
    { type: 'heading', content: 'Function definitions' },
    { type: 'text', content: 'Place any function definitions needed above here, in their own code blocks. Press Alt+Enter to switch between text and code.' },
  ],
};
