export type GameKey = 'truthOrDare' | 'neverHaveIEver' | 'wouldYouRather' | 'pressTheButton';

export type WyrStarterItem = {
  a: string;
  b: string;
  baseA: number;
  baseB: number;
};

export type PtbStarterItem = {
  perk: string;
  drawback: string;
};

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDeck<C extends { id: string; spicy: boolean }, S, T>(opts: {
  custom: C[];
  regular: readonly S[];
  spicy: readonly S[];
  idPrefix: string;
  spicyMode: boolean;
  customCardsFirst: boolean;
  mapCustom: (card: C) => T;
  mapStarter: (item: S, id: string, isSpicy: boolean) => T;
}): T[] {
  const customCards = opts.custom
    .filter((c) => opts.spicyMode || !c.spicy)
    .map(opts.mapCustom);
  const starterBase = opts.regular.map((item, i) =>
    opts.mapStarter(item, `${opts.idPrefix}-s-${i}`, false)
  );
  const spicyBase = opts.spicyMode
    ? opts.spicy.map((item, i) => opts.mapStarter(item, `${opts.idPrefix}-sp-${i}`, true))
    : [];
  const starter = shuffleArray([...starterBase, ...spicyBase]);
  return opts.customCardsFirst ? [...customCards, ...starter] : shuffleArray([...customCards, ...starter]);
}

export function normalizeNhieStatement(raw: string): string {
  const text = raw.trim();
  if (!text || /^never have i ever/i.test(text)) return text;
  return `Never have I ever ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
}

export function validatePlayerName(rawName: string, existingNames: string[]): string | null {
  const name = rawName.trim();
  if (!name) return 'Enter a player name.';
  if (existingNames.some((n) => n.toLowerCase() === name.toLowerCase())) {
    return 'That player is already in the list.';
  }
  return null;
}

export const TOD_STARTER = {
  regular: {
    truth: [
      'What song do you still know every lyric to even though you rarely play it?',
      'Which movie have you rewatched more times than you would normally admit?',
      'What food combination do you genuinely enjoy that other people find strange?',
      'What was the last thing you bought that you ended up never using?',
      'What is the most creative excuse you have used to cancel plans at the last minute?',
      'Who in this room would you trust most to plan a surprise weekend trip for you?',
      'What is an unpopular opinion you hold about a famous show or artist?',
      'Have you ever pretended to recognize someone because it was too late to ask their name?',
      'What is the most awkward message you have ever sent to the wrong chat?',
      'Who in this room is the worst at replying to texts, and who is the fastest?',
      'Have you ever muted a group chat for a year and never unmuted it?',
      'What is the pettiest reason you have ever stopped talking to someone?',
    ],
    dare: [
      'Show the group the last three photos in your camera roll.',
      'Let the person on your left pick the next song played in the room.',
      'Speak in a whisper until your next turn comes around.',
      'Read the most recent note in your phone out loud.',
      'Read the last text message you sent out loud with zero context.',
      'Show your weekly screen time average to everyone in the room.',
      'Do an impression of another player until someone guesses who it is.',
      'Keep a completely straight face while the group tries to make you laugh for twenty seconds.',
      "Let the group pick a new contact name for you in the next player's phone.",
      "Text a close friend 'We need to talk about the chairs' and do not explain for five minutes.",
      'Let the person to your right choose your lock screen photo for the rest of the evening.',
      'Reveal the oldest unread message sitting in your inbox right now.',
    ],
  },
  spicy: {
    truth: [
      'Who in this room do you think is the best kisser, and why?',
      'What is the boldest flirtatious message you have ever sent to someone?',
      "Have you ever had a crush on someone in this room or a close friend's ex?",
      'What is one thing that instantly attracts you to someone on a first date?',
    ],
    dare: [
      'Give the person on your left a genuine, overly dramatic compliment while holding eye contact.',
      'Show the group the last person you searched for on social media.',
      'Let the group pick a flirty one-line bio and keep it on your profile for an hour.',
      'Whisper a secret you have never told this group into the ear of the person across from you.',
    ],
  },
} as const;

export const NHIE_STARTER: string[] = [
  'Never have I ever waved back at someone who was waving at the person behind me.',
  'Never have I ever left a party early without saying goodbye to anyone.',
  'Never have I ever typed a long reply, deleted all of it, and sent a single word instead.',
  'Never have I ever pretended to know a song just to fit in with the group.',
  'Never have I ever booked a trip with less than twenty-four hours of notice.',
  'Never have I ever blamed my phone battery dying to end a conversation.',
  "Never have I ever accidentally liked an old photo while scrolling someone's profile.",
  'Never have I ever stayed awake until sunrise just talking with friends.',
  'Never have I ever sent a screenshot of a conversation to the person in the screenshot.',
  'Never have I ever walked into the wrong room and sat down before realizing.',
  'Never have I ever ordered takeout just to avoid doing the dishes.',
  "Never have I ever forgotten someone's name five seconds after they introduced themselves.",
];

export const NHIE_SPICY: string[] = [
  'Never have I ever kissed someone I met on the exact same night.',
  'Never have I ever texted an ex after midnight and regretted it the next morning.',
  'Never have I ever gone on a date just for the free dinner or drinks.',
  'Never have I ever kept a secret relationship hidden from my close friends.',
  "Never have I ever pretended to be into someone's hobby just to spend more time with them.",
  'Never have I ever left a party with someone without telling my friends first.',
];

export const WYR_STARTER: WyrStarterItem[] = [
  { a: 'Always have full phone battery wherever you go', b: 'Always have fast, free internet everywhere', baseA: 42, baseB: 58 },
  { a: 'Speak every human language fluently', b: 'Understand what every animal is thinking', baseA: 64, baseB: 36 },
  { a: 'Have a personal chef for every meal', b: 'Have free flights anywhere in the world for life', baseA: 47, baseB: 53 },
  { a: 'Never wait in a line again', b: 'Hit every green traffic light for the rest of your life', baseA: 69, baseB: 31 },
  { a: 'Only listen to music released before 2010', b: 'Only listen to music released this year', baseA: 74, baseB: 26 },
  { a: 'Live in a quiet mountain cabin', b: 'Live in a small apartment in the center of Tokyo', baseA: 51, baseB: 49 },
  { a: 'Rewind any ten-second moment once a day', b: 'Pause time for ten minutes once a week', baseA: 44, baseB: 56 },
  { a: 'Need only two hours of sleep per night', b: 'Never feel tired after a long flight', baseA: 81, baseB: 19 },
  { a: 'Always know when someone is lying to you', b: 'Always get away with a harmless white lie', baseA: 62, baseB: 38 },
  { a: 'Give up coffee and tea for a year', b: 'Give up streaming services for a year', baseA: 39, baseB: 61 },
  { a: 'Read twice as fast with full memory', b: 'Learn any musical instrument in a single month', baseA: 58, baseB: 42 },
  { a: 'Have every restaurant meal be free', b: 'Have every grocery trip delivered instantly for free', baseA: 66, baseB: 34 },
];

export const WYR_SPICY: WyrStarterItem[] = [
  { a: 'Have your entire group read your last five DMs', b: 'Have your ex rate your dating history out of ten', baseA: 41, baseB: 59 },
  { a: 'Go on a blind date picked by your best friend', b: 'Go on a date with the last person you texted', baseA: 63, baseB: 37 },
  { a: 'Date someone who is ten out of ten looks with zero humor', b: 'Date someone average looking who makes you laugh constantly', baseA: 18, baseB: 82 },
  { a: 'Always know who has a crush on you', b: 'Always know when someone is flirting just to be polite', baseA: 72, baseB: 28 },
  { a: 'Accidentally send a flirty text to your boss', b: 'Accidentally send a flirty text to your family group chat', baseA: 34, baseB: 66 },
  { a: 'Never be able to kiss on a first date', b: 'Never be able to text between the first and second date', baseA: 55, baseB: 45 },
];

export const PTB_STARTER: PtbStarterItem[] = [
  { perk: 'You receive one million dollars tax-free today.', drawback: 'Every time you sneeze, a random song plays from your phone for ten seconds.' },
  { perk: 'You only need two hours of sleep to feel completely rested.', drawback: 'You can never drink coffee, tea, or energy drinks again.' },
  { perk: 'You can teleport to any city in the world instantly.', drawback: 'You always arrive wearing mismatched socks.' },
  { perk: 'You master any musical instrument the moment you pick it up.', drawback: 'You can only play it when at least ten people are watching.' },
  { perk: 'Every restaurant meal you order is free for life.', drawback: 'Your drink order is always slightly different from what you asked for.' },
  { perk: 'You never lose your keys, wallet, or phone again.', drawback: 'You are always three minutes late to every appointment.' },
  { perk: 'You can speak and read every language effortlessly.', drawback: 'You occasionally forget simple words in your native language.' },
  { perk: 'You get free front-row tickets to any concert or match.', drawback: 'You have to sit next to someone who talks through the whole event.' },
  { perk: 'You can cook any recipe at restaurant quality.', drawback: 'You always have to wash every dish by hand afterward.' },
  { perk: 'You never get stuck in traffic again.', drawback: 'Every flight you take is delayed by forty-five minutes.' },
  { perk: 'You remember every name and face you ever meet.', drawback: 'You always forget where you parked your car.' },
  { perk: 'You can speak to your pet for ten minutes every day.', drawback: 'Your pet judges your outfit choices out loud.' },
];

export const PTB_SPICY: PtbStarterItem[] = [
  { perk: 'You instantly know if anyone you meet is attracted to you.', drawback: 'They can also tell the exact moment you find them attractive.' },
  { perk: 'Your next romantic partner is your exact ideal match.', drawback: 'Your friends get to read your entire first month of texts together.' },
  { perk: 'You have effortless charm on every first date.', drawback: 'You always blurt out one embarrassing truth before the bill arrives.' },
  { perk: 'You can erase your most awkward romantic memory forever.', drawback: 'Everyone in this room gets to hear the story one last time first.' },
  { perk: 'You never get ghosted again for the rest of your life.', drawback: 'You have to give brutally honest feedback after every bad date.' },
  { perk: 'You get a free luxury weekend getaway with anyone you choose.', drawback: 'Your most recent ex is staying in the room right next door.' },
];