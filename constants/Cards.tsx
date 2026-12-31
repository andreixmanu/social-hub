export type Card = {
  id: number;
  description: string;
  adult: boolean;
};

export const drawRandomCard = (cards: Card[], excludeId?: number): Card => {
  const pool = excludeId !== undefined && cards.length > 1
    ? cards.filter((card) => card.id !== excludeId)
    : cards;
  return pool[Math.floor(Math.random() * pool.length)];
};

export const truthCards: Card[] = [
  {
    id: 1,
    description: "What's the most embarrassing thing you've ever done?",
    adult: false
  },
  {
    id: 2,
    description: "What's your biggest regret?",
    adult: false
  },
  {
    id: 3,
    description: "What's the biggest lie you've ever told?",
    adult: false
  },
  {
    id: 4,
    description: "What's the most trouble you've ever been in?",
    adult: false
  },
  {
    id: 5,
    description: "What's your biggest fear?",
    adult: false
  },
  {
    id: 6,
    description: "What's the most funniest thing you've ever done?",
    adult: false
  },
  {
    id: 7,
    description: "What's the most cringy thing you've ever done?",
    adult: false
  }
];

export const dareCards: Card[] = [
  {
    id: 1,
    description: "Dance to a song of your choice for 30 seconds",
    adult: false
  },
  {
    id: 2,
    description: "Call your best friend and sing them a song",
    adult: false
  },
  {
    id: 3,
    description: "Do your best impression of a celebrity",
    adult: false
  },
  {
    id: 4,
    description: "Let someone post anything they want on your social media",
    adult: false
  },
  {
    id: 5,
    description: "Let the group give you a new hairstyle",
    adult: false
  },
  // Add more dare cards as needed
]; 

export const neverHaveIEverCards: Card[] = [
  {
    id: 1,
    description: "been in love?",
    adult: false
  },
  {
    id: 2,
    description: "liked someone of the same sex?",
    adult: false
  },
  {
    id: 3,
    description: "been in a relationship for more than 3 months?",
    adult: false
  },
  {
    id: 4,
    description: "been in a relationship for more than 6 months?",
    adult: false
  },
  {
    id: 5,
    description: "been in a relationship for more than 1 year?",
    adult: false
  },
  {
    id: 6,
    description: "been in a relationship for more than 2 years?",
    adult: false
  }
]

export const wouldYouRatherCards: Card[] = [
  {
    id: 1,
    description: "be a cat or a dog?",
    adult: false
  },
  {
    id: 2,
    description: "be a lion or a tiger?",
    adult: false
  },
  {
    id: 3,
    description: "be a boy or a girl?",
    adult: false
  },
  {
    id: 4,
    description: "be an astronaut or a pilot?",
    adult: false
  },
  {
    id: 5,
    description: "be a superhero or a villain?",
    adult: false
  },
]

export const doYouPressTheButtonCards: Card[] = [
  {
    id: 1,
    description: "you live forever, but you can't touch anything",
    adult: false
  },
  {
    id: 2,
    description: "your dad is a millionaire, but you can't use his money",
    adult: false
  },
  {
    id: 3,
    description: "the world is ending in 10 seconds, but you can save it",
    adult: false
  },
  
  
]