/** Review cadences. The quarterly one is the load-bearing one. */

export const RITUALS = [
  {
    id: 'monthly',
    title: 'Monthly',
    duration: '15 minutes',
    questions: [
      'Do my current goals still match what I actually value?',
      'Which channel have I let slip below maintenance?',
      'Have I broken any of my own anti-goals this month?',
      "Who did I mean to reach out to and didn't?",
    ],
  },
  {
    id: 'quarterly',
    title: 'Quarterly',
    duration: '45 minutes',
    questions: [
      'What is creating energy right now?',
      'What is draining energy right now?',
      'Who is dragging me down, and what am I going to do about it?',
      "What am I avoiding purely because I'm afraid of it?",
    ],
  },
  {
    id: 'annual',
    title: 'Annually',
    duration: 'half a day',
    questions: [
      'Retake the assessment and compare the console to last year.',
      'Rewrite the life razor. It is supposed to change.',
      "Rewrite the definition of enough. It creeps if you don't.",
      'Reset which channels are growing and which are being held.',
    ],
  },
];
