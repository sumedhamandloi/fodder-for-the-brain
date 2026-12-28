/** Curated content for the Glasshouse and the Brain Playground. No scores, no timers: just things to think with. */

export interface ThoughtExperiment {
  id: string;
  title: string;
  setup: string;
  question: string;
  angles: string[]; // ways people have thought about it, revealed only if you want them
  origin: string;
}

export const THOUGHT_EXPERIMENTS: ThoughtExperiment[] = [
  {
    id: 'experience-machine',
    title: 'The Experience Machine',
    setup: 'Imagine a machine that could give you any experiences you wanted: a wonderful life, felt from the inside as completely real. Once you plug in, you would not know you were in the machine.',
    question: 'Would you plug in for life? If not, what would you be missing?',
    angles: [
      'Many people say no, which suggests we care about actually doing things, not only about feeling we did them.',
      'Some say we also want to be a certain kind of person, and a person floating in a tank is not anyone in particular.',
      'Others answer yes, and ask why reality should matter if the experience is identical.',
    ],
    origin: 'Robert Nozick, Anarchy, State, and Utopia (1974)',
  },
  {
    id: 'marys-room',
    title: 'Mary’s Room',
    setup: 'Mary is a brilliant scientist who knows every physical fact about colour vision, but she has lived her whole life in a black-and-white room. One day she steps outside and sees a red apple.',
    question: 'Does Mary learn something new when she sees red for the first time?',
    angles: [
      'If she does learn something, perhaps not all knowledge is physical facts.',
      'Some argue she gains a new ability (to recognise or imagine red), not a new fact.',
      'Others say she simply meets an old fact in a new way, like learning a city’s name in another language.',
    ],
    origin: 'Frank Jackson, “Epiphenomenal Qualia” (1982)',
  },
  {
    id: 'veil',
    title: 'The Veil of Ignorance',
    setup: 'You are designing the rules of a new society. The catch: you do not know who you will be in it: rich or poor, healthy or ill, in the majority or a minority.',
    question: 'What rules would you choose?',
    angles: [
      'Not knowing your place may push you to protect the people with the least.',
      'Some think people would gamble on being lucky; others think most would play it safe.',
      'It is a way of testing whether a rule is fair, not just good for you.',
    ],
    origin: 'John Rawls, A Theory of Justice (1971)',
  },
  {
    id: 'theseus-you',
    title: 'The Teleporter',
    setup: 'A teleporter scans you, destroys the original, and builds an exact copy on Mars, memories and all. The copy feels exactly like you.',
    question: 'Is the person on Mars you? Would you step in?',
    angles: [
      'If you are your pattern of memories and personality, then yes, you arrived.',
      'If you are this particular continuous body and brain, then you ended and someone new began.',
      'Derek Parfit suggested that what matters may not be identity at all, but psychological connection.',
    ],
    origin: 'Derek Parfit, Reasons and Persons (1984)',
  },
  {
    id: 'trolley-gentle',
    title: 'The Lighthouse Keeper’s Choice',
    setup: 'A lighthouse keeper can guide one large ship safely past the rocks, or two small boats, but not both in time. Everyone aboard is equally dear to someone.',
    question: 'How should the keeper decide, and does the way you decide matter as much as the outcome?',
    angles: [
      'Counting lives treats each person equally, but can feel cold.',
      'Some think it matters whether you cause harm or merely fail to prevent it.',
      'Others focus on what kind of person the keeper becomes through the choice.',
    ],
    origin: 'A gentle variation on the family of “trolley problems” (Philippa Foot, 1967)',
  },
];

export const REFLECTIONS = [
  'What is something you changed your mind about this year? What changed it?',
  'Which of your opinions would you most like to be wrong about?',
  'What do you believe that most people around you don’t?',
  'When did a small kindness from a stranger stay with you?',
  'What question would you love to know the answer to, even if it’s useless?',
  'What did you enjoy as a child that you’ve stopped doing? Why did you stop?',
  'If you could understand one thing completely, what would it be?',
  'What is a mistake you’re quietly glad you made?',
];

// ---------------------------------------------------------------- Brain Playground
export interface PatternPuzzle {
  id: string;
  sequence: string[];
  options: string[];
  answer: string;
  hint: string; // a nudge, offered before the answer
  why: string;
}

/** Roughly easiest first. Each has one clean rule; the nudge points at where to look, never at the answer. */
export const PATTERNS: PatternPuzzle[] = [
  { id: 'p1', sequence: ['2', '3', '5', '9', '17'], options: ['33', '32', '34', '31'], answer: '33',
    hint: 'Look at the gaps between the numbers.',
    why: 'The gaps double each time: +1, +2, +4, +8, so next is +16 and 17 + 16 = 33. (Or: double each number and take away one.)' },
  { id: 'p2', sequence: ['Z', 'X', 'U', 'Q', 'L'], options: ['F', 'G', 'H', 'E'], answer: 'F',
    hint: 'Count backwards through the alphabet. How big is each step?',
    why: 'Stepping back through the alphabet by 2, then 3, 4, 5 letters. The next step is 6 letters back from L, which lands on F.' },
  { id: 'p3', sequence: ['1', '2', '6', '24', '120'], options: ['720', '240', '600', '144'], answer: '720',
    hint: 'Divide each number by the one before it.',
    why: 'Multiply by 2, then 3, then 4, then 5, so next is ×6: 120 × 6 = 720. These are the factorials: 1 × 2 × 3 × 4 × 5 × 6.' },
  { id: 'p4', sequence: ['1', '2', '4', '7', '28', '33', '198'], options: ['205', '1386', '204', '226'], answer: '205',
    hint: 'Two rules are taking turns.',
    why: 'Add 1, multiply by 2, add 3, multiply by 4, add 5, multiply by 6… so next you add 7: 198 + 7 = 205.' },
  { id: 'p5', sequence: ['1', '4', '27', '256'], options: ['3125', '625', '1024', '3025'], answer: '3125',
    hint: 'Each number is a whole number raised to a power. Which numbers, and which powers?',
    why: 'Each number is raised to its own power: 1¹, 2², 3³, 4⁴. Next is 5⁵ = 3125.' },
  { id: 'p6', sequence: ['1', '2', '6', '30', '210'], options: ['2310', '1470', '2520', '1890'], answer: '2310',
    hint: 'Divide each number by the one before. Do those multipliers have something in common?',
    why: 'Multiply by 2, 3, 5, then 7: the prime numbers. The next prime is 11, and 210 × 11 = 2310.' },
  { id: 'p7', sequence: ['61', '52', '63', '94', '46'], options: ['18', '81', '77', '27'], answer: '18',
    hint: 'Try reading each number backwards.',
    why: 'Read backwards they are 16, 25, 36, 49, 64: the square numbers. The next square is 81, which written backwards is 18.' },
  { id: 'p8', sequence: ['3', '3', '5', '4', '4', '3', '5', '5'], options: ['4', '5', '3', '6'], answer: '4',
    hint: 'These numbers describe words, not amounts.',
    why: 'They count the letters in one, two, three, four, five, six, seven, eight. Next is “nine”, which has 4 letters.' },
  { id: 'p9', sequence: ['8', '5', '4', '9', '1', '7', '6'], options: ['3', '2', '0', '10'], answer: '3',
    hint: 'Say each number out loud. Is there an order to the words?',
    why: 'The digits are in alphabetical order of their names: eight, five, four, nine, one, seven, six… then three (followed by two and zero).' },
  { id: 'p10', sequence: ['1', '11', '21', '1211', '111221'], options: ['312211', '1112221', '13112221', '3112221'], answer: '312211',
    hint: 'Read the previous term aloud, describing exactly what you see.',
    why: 'Each term describes the one before. “1” is one 1, so 11. “11” is two 1s, so 21. “21” is one 2, one 1, so 1211. And “111221” is three 1s, two 2s, one 1: 312211. It’s called the look-and-say sequence.' },
];

export interface Case {
  id: string;
  title: string;
  story: string;
  clues: string[];
  question: string;
  options: string[];
  answer: string;
  hint: string; // a nudge, offered before the answer
  reasoning: string;
}

/** Each case has exactly one answer that follows from the clues alone. Roughly easiest first. */
export const CASES: Case[] = [
  {
    id: 'c1',
    title: 'The Sunrise Queue',
    story: 'Five neighbours walked down to the dock one morning to watch the sunrise, arriving one at a time: Mabel, Theo, Rosa, Finn and Juniper.',
    clues: [
      'Rosa arrived immediately after Theo.',
      'Mabel arrived before Theo.',
      'Finn arrived after Rosa, but he wasn’t the last to arrive.',
      'At least three people were already on the dock when Juniper got there.',
    ],
    question: 'Who arrived fourth?',
    options: ['Rosa', 'Finn', 'Juniper', 'Theo'],
    answer: 'Finn',
    hint: 'The first three clues chain four people into an order. Then ask where Juniper can fit.',
    reasoning: 'Clues 1 to 3 give Mabel, then Theo, then Rosa straight after him, then Finn. Juniper has at least three people before her, so she is fourth or fifth. If she were fourth, Finn would be last, which clue 3 rules out. So the order is Mabel, Theo, Rosa, Finn, Juniper, and Finn is fourth.',
  },
  {
    id: 'c2',
    title: 'The Mislabelled Seed Packets',
    story: 'Rosa has three seed packets labelled “Tulip”, “Lavender” and “Tulip & Lavender”. She admits, a little embarrassed, that every label is on the wrong packet. Tulip and lavender seeds are easy to tell apart.',
    clues: [
      'Every label is wrong.',
      'You may shake out just one seed, from just one packet.',
      'After that, you must relabel all three packets correctly.',
    ],
    question: 'Which packet should you take a seed from?',
    options: ['The one labelled “Tulip”', 'The one labelled “Lavender”', 'The one labelled “Tulip & Lavender”'],
    answer: 'The one labelled “Tulip & Lavender”',
    hint: 'Is there a packet you can be sure is not the mix?',
    reasoning: 'The packet labelled “Tulip & Lavender” can’t be the mix, because its label is wrong. So it holds only one kind, and a single seed tells you which. Say it’s tulip. The packet labelled “Lavender” can’t be lavender (wrong label) and can’t be tulip (you’ve just found that one), so it’s the mix. The last packet, labelled “Tulip”, must be lavender. One seed fixes all three. From any other packet, one seed could leave you guessing.',
  },
  {
    id: 'c3',
    title: 'The Koi and the Food Tin',
    story: 'Finn has a rule he’s sure of: whenever anyone feeds the koi, the food tin gets lighter. This morning he picks up the tin, and it is definitely lighter than it was last night.',
    clues: [
      'Whenever the koi are fed, the tin gets lighter.',
      'This morning, the tin is lighter.',
      'Finn keeps the tin on the dock, next to the bird feeder.',
    ],
    question: 'Can Finn be sure someone fed the koi?',
    options: ['Yes, certainly', 'No, not from this alone', 'No, this proves nobody fed them'],
    answer: 'No, not from this alone',
    hint: '“If it rains, the path gets wet.” The path is wet. Did it definitely rain?',
    reasoning: 'The rule says feeding makes the tin lighter, not that only feeding does. Someone might have filled the bird feeder from it, or spilled some. Reasoning backwards from “the tin is lighter” to “the koi were fed” is a classic slip called affirming the consequent. It doesn’t prove nobody fed them either; it just doesn’t settle it.',
  },
  {
    id: 'c4',
    title: 'The Eight Pebbles',
    story: 'Juniper has eight pebbles that look identical, but one is very slightly heavier than the rest. She has an old balance scale from the glasshouse: two pans and no weights.',
    clues: [
      'Exactly one pebble is heavier; the other seven weigh the same.',
      'Each weighing compares whatever is on the two pans.',
      'The scale can only show: left heavier, right heavier, or balanced.',
    ],
    question: 'What is the fewest weighings that always finds the heavy pebble?',
    options: ['1', '2', '3', '4'],
    answer: '2',
    hint: 'You don’t have to put every pebble on the scale. What do the ones left off tell you?',
    reasoning: 'Weigh three against three and leave two aside. If one side sinks, the heavy pebble is among those three: weigh one against one, and if they balance it’s the third. If the first weighing balances, it’s one of the two set aside, so weigh them against each other. Two weighings always work. One can’t: a single weighing has only three possible results, and there are eight pebbles it could be.',
  },
  {
    id: 'c5',
    title: 'The Missing Atlas',
    story: 'Theo’s big atlas vanished from the library overnight. Four regulars have keys: Mabel, Juniper, Finn and Rosa, and one of them took it. Each says one thing:',
    clues: [
      'Mabel: “Juniper took it.”',
      'Juniper: “Finn took it.”',
      'Finn: “Juniper is lying.”',
      'Rosa: “I didn’t take it.”',
      'Theo knows that exactly one of these four statements is true.',
    ],
    question: 'Who took the atlas?',
    options: ['Mabel', 'Juniper', 'Finn', 'Rosa'],
    answer: 'Rosa',
    hint: 'Look at Juniper’s and Finn’s statements together. How many of those two can be true?',
    reasoning: 'Finn says Juniper is lying, so exactly one of those two is telling the truth, whoever took it. That uses up the one true statement, so Mabel and Rosa must both be lying. Rosa lying means she took it. Check: Mabel’s claim is false, Juniper’s is false, Finn’s is true. Exactly one true statement.',
  },
];

export interface Puzzle3 {
  id: string;
  observation: string;
  ideas: string[];
}

/** What Else Could It Be? Practising the habit of more than one explanation. */
export const WHAT_ELSE: Puzzle3[] = [
  { id: 'w1', observation: 'The grass is wet this morning.', ideas: ['It rained overnight.', 'Dew formed as the air cooled.', 'Someone watered the garden.', 'A sprinkler came on.', 'Fog settled on it.'] },
  { id: 'w2', observation: 'A friend hasn’t replied to your message all day.', ideas: ['They’re busy or travelling.', 'Their phone is off or lost.', 'They read it and are thinking about a reply.', 'It didn’t arrive.', 'They’re having a hard day of their own.'] },
  { id: 'w3', observation: 'The bakery that always has a queue has none today.', ideas: ['It’s a holiday.', 'They’re closed early.', 'Bad weather kept people home.', 'A new bakery opened nearby.', 'You came at an unusual time.'] },
  { id: 'w4', observation: 'Your houseplant’s leaves are turning yellow.', ideas: ['Too much water.', 'Too little water.', 'Not enough light.', 'It’s simply shedding old leaves.', 'It needs nutrients.'] },
  { id: 'w5', observation: 'A shop’s sales went up after it painted its door blue.', ideas: ['The blue door caught people’s eye.', 'It was also the start of the busy season.', 'A new office opened next door.', 'The shop changed its prices at the same time.', 'Pure coincidence.'] },
  { id: 'w6', observation: 'You remember a dream vividly one morning, but usually don’t.', ideas: ['You woke up during or right after a dream.', 'You slept lighter than usual.', 'The dream was emotionally striking.', 'You thought about it straight away, which helped it stick.', 'Your alarm went off at a different time.'] },
];
