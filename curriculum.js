/* Curriculum: subjects and their roadmap of modules up to Master level.
   A module becomes available as soon as a content file calls LEARN.addPack with its subject and module number. */
'use strict';
window.LEARN = {
  packs: [],
  addPack(p) { this.packs.push(p); },
  subjects: [
    { id: 'maths', name: 'Mathematics', color: '#2f5bd3', glyph: '∑', roadmap: [
      [1, 'Foundations', 'Lycée → L1'], [2, 'Linear algebra', 'L1–L2'], [3, 'Analysis: series and functions', 'L2'],
      [4, 'Multivariable calculus and ODEs', 'L2'], [5, 'Probability and statistics', 'L2–L3'], [6, 'Groups, rings and fields', 'L3'],
      [7, 'Metric spaces and topology', 'L3'], [8, 'Measure theory and Lebesgue integration', 'L3–M1'], [9, 'Fourier analysis and Hilbert spaces', 'M1'],
      [10, 'Complex analysis', 'M1'], [11, 'Functional analysis', 'M1–M2'], [12, 'Differential geometry', 'M2'], [13, 'Partial differential equations', 'M2'] ] },
    { id: 'physics', name: 'Physics', color: '#e0672a', glyph: 'Ψ', roadmap: [
      [1, 'Foundations', 'Lycée → L1'], [2, 'Electromagnetism', 'L1–L2'], [3, 'Thermodynamics and kinetic theory', 'L2'],
      [4, 'Analytical mechanics', 'L2–L3'], [5, 'Optics: geometric, wave, Fourier', 'L2–L3'], [6, 'Quantum mechanics I', 'L3'],
      [7, 'Special relativity', 'L3'], [8, 'Statistical physics', 'L3–M1'], [9, 'Quantum mechanics II', 'M1'],
      [10, 'Condensed matter', 'M1'], [11, 'Quantum optics', 'M2'], [12, 'Introduction to quantum field theory', 'M2'], [13, 'General relativity', 'M2'] ] },
    { id: 'chemistry', name: 'Chemistry', color: '#1f9a6f', glyph: 'Ch', roadmap: [] },
    { id: 'biology', name: 'Biology', color: '#6a9a1f', glyph: 'Bi', roadmap: [] },
    { id: 'cs', name: 'Computer science', color: '#5b5f6b', glyph: '{ }', roadmap: [] },
    { id: 'history', name: 'History', color: '#a0522d', glyph: 'Hi', roadmap: [] },
    { id: 'literature', name: 'Literature', color: '#9b2f5f', glyph: 'Li', roadmap: [] },
    { id: 'philosophy', name: 'Philosophy', color: '#6a4fb0', glyph: 'Ph', roadmap: [] },
    { id: 'economics', name: 'Economics', color: '#b8860b', glyph: 'Ec', roadmap: [] }
  ]
};
