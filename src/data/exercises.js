/** Registry for the practice section. Route slug -> metadata. */

export const EXERCISES = [
  { slug: 'moments', name: 'Finite moments', pillar: 'time' },
  { slug: 'energy', name: 'Energy audit', pillar: 'time' },
  { slug: 'two-lists', name: 'Two lists', pillar: 'time' },
  { slug: 'circle', name: 'Circle map', pillar: 'social' },
  { slug: 'pursuit', name: 'Pursuit map', pillar: 'mental' },
  { slug: 'razor', name: 'Life razor', pillar: 'mental' },
  { slug: 'enough', name: 'Enough', pillar: 'financial' },
  { slug: 'reflection', name: 'Daily reflection', pillar: 'mental' },
];

export const EXERCISE_BY_SLUG = Object.fromEntries(EXERCISES.map((e) => [e.slug, e]));
