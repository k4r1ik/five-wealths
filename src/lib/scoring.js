import { PILLARS } from '@/data/pillars.js';
import { QUESTIONS, MAX_PER_CHANNEL } from '@/data/questions.js';

/** Sum each channel's five answers. Unanswered counts as zero. */
export function channelScores(answers = {}) {
  const out = {};
  for (const pillar of PILLARS) {
    out[pillar.id] = QUESTIONS.filter((q) => q.pillar === pillar.id).reduce(
      (sum, q) => sum + (answers[q.id] ?? 0),
      0
    );
  }
  return out;
}

export function totalScore(scores) {
  return Object.values(scores).reduce((a, b) => a + b, 0);
}

export function answeredCount(answers = {}) {
  return QUESTIONS.filter((q) => answers[q.id] !== undefined).length;
}

export function isComplete(answers = {}) {
  return answeredCount(answers) === QUESTIONS.length;
}

const BANDS = [
  {
    max: 7,
    label: 'Depleted',
    note: 'This channel is running on empty. It is the highest-return place to spend a season.',
  },
  {
    max: 12,
    label: 'Patchy',
    note: 'Working sometimes, failing under pressure. Systems here would hold better than willpower.',
  },
  {
    max: 16,
    label: 'Solid',
    note: 'Functioning. Worth maintaining rather than optimising further right now.',
  },
  {
    max: MAX_PER_CHANNEL,
    label: 'Compounding',
    note: 'Strong enough to carry weight while you work on something else.',
  },
];

export function band(score) {
  return BANDS.find((b) => score <= b.max) ?? BANDS[BANDS.length - 1];
}

/** Lowest-scoring channel — the one worth pointing the user at. */
export function weakestChannel(scores) {
  return [...PILLARS].sort((a, b) => scores[a.id] - scores[b.id])[0];
}
