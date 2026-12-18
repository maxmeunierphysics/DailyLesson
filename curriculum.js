/* Curriculum: subjects and their roadmap of modules up to Master level.
   A module becomes available as soon as a content file calls LEARN.addPack with its subject and module number. */
'use strict';
window.LEARN = {
  packs: [], figs: {}, atlas: [],
  addPack(p) { this.packs.push(p); },
  addFigs(f) { Object.assign(this.figs, f); },
  addAtlas(list) { this.atlas.push(...list); },
  /* translations: LEARN.addTr('fr', { lessons, atlas, cats, systems, subjects }) */
  tr: {},
  addTr(lang, obj) { const t = this.tr[lang] = this.tr[lang] || {}; for (const k in obj) t[k] = typeof obj[k] === 'object' ? Object.assign(t[k] || {}, obj[k]) : obj[k]; },
  /* Atlas: categories and body systems (medicine) */
  atlasCats: [['bone', 'Bones'], ['muscle', 'Muscles'], ['organ', 'Organs'], ['mechanism', 'Mechanisms'], ['disease', 'Diseases']],
  systems: {
    body: ['Whole body', '#6a7290'], cell: ['Cell', '#5b8c5a'], skeletal: ['Skeletal', '#a8865a'], muscular: ['Muscular', '#c94f4f'],
    cardiovascular: ['Cardiovascular', '#d6334f'], respiratory: ['Respiratory', '#3a8fd6'], digestive: ['Digestive', '#d98a1e'],
    urinary: ['Urinary', '#b89b16'], nervous: ['Nervous', '#7a55c0'], endocrine: ['Endocrine', '#1f9a8a'],
    immune: ['Immune', '#4f6dd6'], integumentary: ['Skin', '#9c6b8f']
  },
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
    { id: 'electronics', name: 'Electronics', color: '#0e8f9a', glyph: 'Ω', roadmap: [
      [1, 'Foundations', 'Beginner'], [2, 'AC circuits and impedance', 'L1'], [3, 'Semiconductors: diodes, BJTs, MOSFETs', 'L1–L2'],
      [4, 'Amplifiers and operational amplifiers', 'L2'], [5, 'Filters and signal processing', 'L2'], [6, 'Digital logic and sequential circuits', 'L2'],
      [7, 'Microcontrollers and embedded systems', 'L2–L3'], [8, 'Power electronics', 'L3'], [9, 'Data conversion: ADCs and DACs', 'L3'],
      [10, 'RF and transmission lines', 'L3–M1'], [11, 'Noise and precision measurement', 'M1'], [12, 'Optoelectronics and photodetection', 'M1–M2'], [13, 'Analog integrated circuit design', 'M2'] ] },
    { id: 'medicine', name: 'Medicine', color: '#c8364e', glyph: '✚', note: 'For learning only, not medical advice.', roadmap: [
      [1, 'The human body: foundations', 'Year 1'], [2, 'Cell biology, genetics and histology', 'Year 1'], [3, 'Musculoskeletal anatomy', 'Year 1–2'],
      [4, 'Cardiovascular physiology', 'Year 2'], [5, 'Respiratory physiology', 'Year 2'], [6, 'Renal physiology and acid–base', 'Year 2'],
      [7, 'Digestion and metabolism', 'Year 2'], [8, 'Neuroscience', 'Year 2–3'], [9, 'Endocrinology', 'Year 3'], [10, 'Immunology', 'Year 3'],
      [11, 'Pharmacology', 'Year 3–4'], [12, 'Pathology', 'Year 4'], [13, 'Clinical reasoning', 'Year 5–6'] ] },
    { id: 'chemistry', name: 'Chemistry', color: '#1f9a6f', glyph: 'Ch', roadmap: [] },
    { id: 'biology', name: 'Biology', color: '#6a9a1f', glyph: 'Bi', roadmap: [] },
    { id: 'cs', name: 'Computer science', color: '#5b5f6b', glyph: '{ }', roadmap: [] },
    { id: 'history', name: 'History', color: '#a0522d', glyph: 'Hi', roadmap: [] },
    { id: 'literature', name: 'Literature', color: '#9b2f5f', glyph: 'Li', roadmap: [] },
    { id: 'philosophy', name: 'Philosophy', color: '#6a4fb0', glyph: 'Ph', roadmap: [] },
    { id: 'economics', name: 'Economics', color: '#b8860b', glyph: 'Ec', roadmap: [] }
  ]
};
