/**
 * The assessment: 25 statements, five per channel, each scored 0-4.
 * Maximum 20 per channel, 100 overall.
 *
 * Statements are original to this app. They map deliberately onto the three
 * sub-pillars of each channel so a low score points somewhere specific.
 */

const RAW = [
  ['time', 'I know where my hours actually went last week without guessing.'],
  ['time', "I can decline something that doesn't matter to me without agonising over it."],
  ['time', 'Most weeks contain at least one long, uninterrupted block of deep work.'],
  ['time', "When I'm with people I care about, they get my attention rather than my phone."],
  ['time', "My calendar is shaped more by my priorities than by other people's."],

  ['social', 'There are at least two people I could call at 3am without hesitating.'],
  ['social', 'I reach out to people who matter without waiting for an occasion.'],
  ['social', 'I belong to at least one group or community outside work and family.'],
  ['social', 'The people closest to me would say I listen properly.'],
  ['social', 'The respect I have from others comes from how I behave, not what I own.'],

  ['mental', 'I can explain in plain words what my work is ultimately for.'],
  ['mental', "I'm currently learning something that makes me visibly bad at it."],
  ['mental', 'I get regular stretches of quiet with no input at all.'],
  ['mental', 'When something goes wrong, I recover without spiralling.'],
  ['mental', 'I still get curious about things with no obvious payoff.'],

  ['physical', 'I move deliberately on most days of the week.'],
  ['physical', "Most of what I eat is food I'd recognise as food."],
  ['physical', 'I wake up rested more often than not.'],
  ['physical', "I have a way of discharging stress that isn't distraction."],
  ['physical', 'I could handle something physical and unplanned tomorrow — a long hike, stairs with luggage.'],

  ['financial', 'I know roughly what I earn, spend and own without checking.'],
  ['financial', 'My spending has stayed roughly flat as my income has grown.'],
  ['financial', 'I save or invest automatically, before I get a chance to spend it.'],
  ['financial', 'I could absorb a large unexpected expense without borrowing.'],
  ['financial', 'I have written down what enough actually looks like for me.'],
];

export const QUESTIONS = RAW.map(([pillar, text], i) => ({
  id: `q${String(i + 1).padStart(2, '0')}`,
  pillar,
  text,
}));

export const SCALE = [
  { value: 0, label: 'Not at all' },
  { value: 1, label: 'Rarely' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Mostly' },
  { value: 4, label: 'Always' },
];

export const MAX_PER_CHANNEL = 20;
export const MAX_TOTAL = 100;
