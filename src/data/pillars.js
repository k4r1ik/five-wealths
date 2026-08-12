/**
 * The five channels.
 *
 * Content note: every definition, gloss and piece of commentary here is written
 * for this app. Nothing is reproduced from Sahil Bloom's book — the framework's
 * structure (five types, three pillars each, a guiding question) is factual and
 * attributable; the words are ours.
 */

export const PILLARS = [
  {
    id: 'time',
    name: 'Time',
    color: 'var(--time)',
    hex: '#1F6F6A',
    definition:
      'The freedom to choose how your hours are spent, with whom, where, and when you trade them for something else.',
    bigQuestion: 'How many moments do you actually have left with the people you love?',
    threePillars: [
      ['Awareness', 'Seeing time as finite, and spending accordingly.'],
      ['Attention', 'Pointing your focus at what matters and ignoring the rest.'],
      ['Control', 'Owning the shape of your calendar rather than inheriting it.'],
    ],
    concepts: [
      {
        title: 'Time billionaire',
        body: 'A phrase from investor Graham Duncan. In your twenties you hold well over a billion seconds. Nobody would trade their remaining time for the fortune of a very rich ninety-year-old — which tells you what the time is actually worth.',
      },
      {
        title: 'Attention residue',
        body: "Sophie Leroy's finding that when you switch tasks, part of your mind stays behind on the last one. A thirty-second check of a message doesn't cost thirty seconds. It costs the re-entry.",
      },
      {
        title: 'Chronos and kairos',
        body: "Clock time versus the moments that actually register. You can't manufacture more chronos. You can absolutely manufacture more kairos.",
      },
    ],
    evidence:
      "Ashley Whillans' research on time poverty links the chronic feeling of having too little time to lower wellbeing, worse health markers and higher stress — and finds people who buy back time report more satisfaction than people who buy things. Correlational and self-reported, so treat it as a strong signal rather than a law.",
    exercises: ['moments', 'energy', 'two-lists'],
  },
  {
    id: 'social',
    name: 'Social',
    color: 'var(--social)',
    hex: '#A03E4C',
    definition:
      'A few relationships with real depth, plus enough breadth that you belong somewhere.',
    bigQuestion:
      'Who is sitting in the front row at your funeral — and does your calendar reflect that?',
    threePillars: [
      ['Depth', 'The small handful you would call at 3am.'],
      ['Breadth', 'A wider circle that gives you belonging, and luck.'],
      ['Earned status', 'Respect that comes from how you behave, not what you bought.'],
    ],
    concepts: [
      {
        title: "Dunbar's number",
        body: "Robin Dunbar's estimate that we can hold roughly 150 stable relationships. Breadth has a ceiling, which means depth is always a choice about what you cut.",
      },
      {
        title: 'Ambivalent relationships',
        body: "Adam Grant's point that people who are unpredictably supportive are harder on you than people who are reliably difficult — because you never stop monitoring them.",
      },
      {
        title: 'Earned versus bought',
        body: "Naval Ravikant's line that a fit body, a calm mind and a house full of love cannot be bought. The whole status pillar is built on the gap between the two.",
      },
    ],
    evidence:
      'The Harvard Study of Adult Development began in 1938 following 724 men and now includes over 2,500 people, including their descendants. Its headline finding: relationship satisfaction at fifty predicted physical health at eighty better than cholesterol did. Read it carefully — it is observational, the original cohort was white, male and mid-century, and director Robert Waldinger frames the result as influence rather than proven cause.',
    exercises: ['circle', 'moments'],
  },
  {
    id: 'mental',
    name: 'Mental',
    color: 'var(--mental)',
    hex: '#4B4FA0',
    definition:
      'A connection to purpose, an appetite for growth, and enough quiet to actually think.',
    bigQuestion: 'What would your ten-year-old self make of how you spend your days?',
    threePillars: [
      ['Purpose', 'A reason to get up that you can say out loud.'],
      ['Growth', 'Being deliberately bad at something new, regularly.'],
      ['Space', 'Unfilled time. No podcast, no feed, no input.'],
    ],
    concepts: [
      {
        title: 'The gap',
        body: "Viktor Frankl's space between stimulus and response, where your freedom lives. The gap needs quiet to exist, which is why constant input feels like it removes your choices.",
      },
      {
        title: 'Follow energy, not passion',
        body: 'Passion is something you name in hindsight. Energy is measurable this week — notice which activities leave you with more of it than you started with, and do more of those.',
      },
      {
        title: 'The pursuit map',
        body: "Plot what you do on two axes: how good you are at it, and how much energy it gives you. High skill plus high energy is where you compound. High skill plus low energy is the trap that pays well.",
      },
    ],
    evidence:
      'A 2019 JAMA Network Open cohort of roughly 7,000 US adults over fifty found those scoring lowest on sense of purpose had a substantially higher rate of death from any cause than those scoring highest. Separately, a small 2014 Stanford study by Oppezzo and Schwartz found walking raised creative output by around 60% versus sitting. Both are worth knowing; neither proves that adding purpose or walks to your week causes the outcome.',
    exercises: ['pursuit', 'razor', 'reflection'],
  },
  {
    id: 'physical',
    name: 'Physical',
    color: 'var(--physical)',
    hex: '#8C6A1F',
    definition:
      'The health that makes the other four usable. It is the only one that decays by default.',
    bigQuestion: 'Will you be able to dance at your eightieth birthday party?',
    threePillars: [
      ['Movement', 'Something most days. The type matters far less than the streak.'],
      ['Nutrition', 'Mostly food you would recognise as food.'],
      ['Recovery', "Sleep, and a way to discharge stress that isn't distraction."],
    ],
    concepts: [
      {
        title: 'Level one is 80% of it',
        body: 'Move about thirty minutes most days. Eat whole food for roughly four out of five meals. Sleep about seven hours. Cold plunges, red light and sauna protocols are level three problems for people who already have level one.',
      },
      {
        title: 'The house you live in',
        body: "Bloom's framing: treat your body like a house you have to live in for another seventy years. You would not skip the roof repair because it isn't leaking yet.",
      },
      {
        title: 'Entropy',
        body: 'Every other channel can sit idle and hold its value. This one loses value while you do nothing. Maintenance here is not optional, it is the floor.',
      },
    ],
    evidence:
      'The specific numbers vary by study and by person, and these are rules of thumb rather than clinical guidance. For anything involving existing conditions, medication or significant weight change, this is a conversation for a doctor, not a framework.',
    exercises: ['energy'],
  },
  {
    id: 'financial',
    name: 'Financial',
    color: 'var(--financial)',
    hex: '#3E5266',
    definition:
      'Assets minus liabilities — where your expectations of what you need count as a liability.',
    bigQuestion: 'What is your actual definition of enough?',
    threePillars: [
      ['Income generation', 'Creating value someone will pay for.'],
      ['Expense management', 'Keeping the baseline from rising with the income.'],
      ['Long-term investment', 'Putting the gap somewhere that compounds, and leaving it alone.'],
    ],
    concepts: [
      {
        title: 'Expectations creep',
        body: "Income rises, so the baseline rises, so the gap never widens. This is the mechanism behind the framework's warning about money — not that money is bad, but that it moves the target as fast as you approach it.",
      },
      {
        title: 'Ask the big questions',
        body: 'Optimise the handful of decisions worth lakhs — rent, salary negotiation, expense ratios, tax structure — and stop auditing the coffee. Small decisions consume attention out of all proportion to what they move.',
      },
      {
        title: 'Never interrupt compounding',
        body: "Charlie Munger's first rule. Most damage to a long-term portfolio is self-inflicted, and it happens at the moment you decide to be clever.",
      },
    ],
    evidence:
      'The familiar line that money stops improving happiness above $75,000 has been retired. A 2023 adversarial collaboration between Killingsworth, Kahneman and Mellers found average wellbeing keeps rising with income — with one exception: for the least happy fifth of people it flattens past roughly $100,000. The honest reading is that money keeps helping on average, but it does not fix problems it did not cause.',
    exercises: ['enough', 'energy'],
  },
];

export const PILLAR_BY_ID = Object.fromEntries(PILLARS.map((p) => [p.id, p]));
export const PILLAR_IDS = PILLARS.map((p) => p.id);
