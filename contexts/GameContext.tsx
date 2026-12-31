import {
  buildDeck,
  GameKey,
  NHIE_SPICY,
  NHIE_STARTER,
  normalizeNhieStatement,
  PTB_SPICY,
  PTB_STARTER,
  shuffleArray,
  TOD_STARTER,
  validatePlayerName,
  WYR_SPICY,
  WYR_STARTER,
} from '@/constants/Cards';
import { AVATAR_COLORS } from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

const PLAYERS_KEY = 'socialhub_players_v2';
const SETTINGS_KEY = 'socialhub_settings_v2';
const CUSTOM_CARDS_KEY = 'socialhub_custom_cards_v2';

export type Person = {
  id: number;
  name: string;
  color: string;
  score: number;
};

export type GameSettings = {
  spicyMode: boolean;
  trackScores: boolean;
  customCardsFirst: boolean;
};

export type CustomTodCard = { id: string; mode: 'truth' | 'dare'; text: string; spicy: boolean };
export type CustomNhieCard = { id: string; text: string; spicy: boolean };
export type CustomWyrCard = { id: string; a: string; b: string; spicy: boolean };
export type CustomPtbCard = { id: string; perk: string; drawback: string; spicy: boolean };

export type CustomCardsMap = {
  truthOrDare: CustomTodCard[];
  neverHaveIEver: CustomNhieCard[];
  wouldYouRather: CustomWyrCard[];
  pressTheButton: CustomPtbCard[];
};

export type PlayableTextCard = { id: string; text: string; isCustom: boolean; isSpicy: boolean };
export type PlayableWyrCard = {
  id: string;
  a: string;
  b: string;
  baseA: number;
  baseB: number;
  isCustom: boolean;
  isSpicy: boolean;
};
export type PlayablePtbCard = {
  id: string;
  perk: string;
  drawback: string;
  isCustom: boolean;
  isSpicy: boolean;
};

const DEFAULT_PLAYERS: Person[] = [
  { id: 1, name: 'Marco', color: AVATAR_COLORS[0], score: 0 },
  { id: 2, name: 'Giulia', color: AVATAR_COLORS[1], score: 0 },
  { id: 3, name: 'Luca', color: AVATAR_COLORS[2], score: 0 },
  { id: 4, name: 'Sofia', color: AVATAR_COLORS[3], score: 0 },
];

const DEFAULT_SETTINGS: GameSettings = {
  spicyMode: false,
  trackScores: true,
  customCardsFirst: true,
};

const EMPTY_CUSTOM_CARDS: CustomCardsMap = {
  truthOrDare: [],
  neverHaveIEver: [],
  wouldYouRather: [],
  pressTheButton: [],
};

const makeNhieDeck = (cards: CustomCardsMap, s: GameSettings) =>
  buildDeck<CustomNhieCard, string, PlayableTextCard>({
    custom: cards.neverHaveIEver,
    regular: NHIE_STARTER,
    spicy: NHIE_SPICY,
    idPrefix: 'nhie',
    spicyMode: s.spicyMode,
    customCardsFirst: s.customCardsFirst,
    mapCustom: (c) => ({ id: c.id, text: c.text, isCustom: true, isSpicy: Boolean(c.spicy) }),
    mapStarter: (text, id, isSpicy) => ({ id, text, isCustom: false, isSpicy }),
  });

const makeWyrDeck = (cards: CustomCardsMap, s: GameSettings) =>
  buildDeck<CustomWyrCard, (typeof WYR_STARTER)[number], PlayableWyrCard>({
    custom: cards.wouldYouRather,
    regular: WYR_STARTER,
    spicy: WYR_SPICY,
    idPrefix: 'wyr',
    spicyMode: s.spicyMode,
    customCardsFirst: s.customCardsFirst,
    mapCustom: (c) => ({
      id: c.id,
      a: c.a,
      b: c.b,
      baseA: 50,
      baseB: 50,
      isCustom: true,
      isSpicy: Boolean(c.spicy),
    }),
    mapStarter: (item, id, isSpicy) => ({ id, ...item, isCustom: false, isSpicy }),
  });

const makePtbDeck = (cards: CustomCardsMap, s: GameSettings) =>
  buildDeck<CustomPtbCard, (typeof PTB_STARTER)[number], PlayablePtbCard>({
    custom: cards.pressTheButton,
    regular: PTB_STARTER,
    spicy: PTB_SPICY,
    idPrefix: 'ptb',
    spicyMode: s.spicyMode,
    customCardsFirst: s.customCardsFirst,
    mapCustom: (c) => ({
      id: c.id,
      perk: c.perk,
      drawback: c.drawback,
      isCustom: true,
      isSpicy: Boolean(c.spicy),
    }),
    mapStarter: (item, id, isSpicy) => ({ id, ...item, isCustom: false, isSpicy }),
  });

type AddCustomCardPayload =
  | { game: 'truthOrDare'; mode: 'truth' | 'dare'; text: string; spicy: boolean }
  | { game: 'neverHaveIEver'; text: string; spicy: boolean }
  | { game: 'wouldYouRather'; a: string; b: string; spicy: boolean }
  | { game: 'pressTheButton'; perk: string; drawback: string; spicy: boolean };

const persistJson = (key: string, value: unknown) => {
  AsyncStorage.setItem(key, JSON.stringify(value)).catch((err) => {
    console.error(`Failed to save ${key}:`, err);
  });
};

function useGameValue() {
  const [people, setPeople] = useState<Person[]>(DEFAULT_PLAYERS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [customCards, setCustomCards] = useState<CustomCardsMap>(EMPTY_CUSTOM_CARDS);

  const dirtyPlayersRef = useRef(false);
  const dirtySettingsRef = useRef(false);
  const dirtyCardsRef = useRef(false);
  const settingsRef = useRef(DEFAULT_SETTINGS);
  const cardsRef = useRef(EMPTY_CUSTOM_CARDS);

  // Truth or Dare
  const [todTurnIndex, setTodTurnIndex] = useState(0);
  const [todMode, setTodMode] = useState<'truth' | 'dare' | null>(null);
  const [todCard, setTodCard] = useState<PlayableTextCard | null>(null);
  const todActiveRef = useRef(false);
  const todUsedKeysRef = useRef<{ truth: string[]; dare: string[] }>({ truth: [], dare: [] });

  // Card decks
  const [nhieDeck, setNhieDeck] = useState<PlayableTextCard[]>(() =>
    makeNhieDeck(EMPTY_CUSTOM_CARDS, DEFAULT_SETTINGS)
  );
  const [nhieIndex, setNhieIndex] = useState(0);

  const [wyrDeck, setWyrDeck] = useState<PlayableWyrCard[]>(() =>
    makeWyrDeck(EMPTY_CUSTOM_CARDS, DEFAULT_SETTINGS)
  );
  const [wyrIndex, setWyrIndex] = useState(0);
  const [wyrVotes, setWyrVotes] = useState<Record<string, 'a' | 'b'>>({});

  const [ptbDeck, setPtbDeck] = useState<PlayablePtbCard[]>(() =>
    makePtbDeck(EMPTY_CUSTOM_CARDS, DEFAULT_SETTINGS)
  );
  const [ptbChoices, setPtbChoices] = useState<boolean[]>([]);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const clearTodPrompt = useCallback(() => {
    todActiveRef.current = false;
    setTodMode(null);
    setTodCard(null);
  }, []);

  const rebuildDecks = useCallback((cards: CustomCardsMap, nextSettings: GameSettings) => {
    setNhieDeck(makeNhieDeck(cards, nextSettings));
    setNhieIndex(0);
    setWyrDeck(makeWyrDeck(cards, nextSettings));
    setWyrIndex(0);
    setWyrVotes({});
    setPtbDeck(makePtbDeck(cards, nextSettings));
    setPtbChoices([]);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const [savedPlayers, savedSettings, savedCustom] = await Promise.all([
          AsyncStorage.getItem(PLAYERS_KEY),
          AsyncStorage.getItem(SETTINGS_KEY),
          AsyncStorage.getItem(CUSTOM_CARDS_KEY),
        ]);

        if (!dirtyPlayersRef.current && savedPlayers !== null) {
          const parsed = JSON.parse(savedPlayers);
          if (Array.isArray(parsed)) {
            setPeople(
              parsed
                .filter((p) => p && typeof p.name === 'string' && p.name.trim().length > 0)
                .map((p, i) => ({
                  id: typeof p.id === 'number' ? p.id : Date.now() + i,
                  name: p.name.trim(),
                  color: typeof p.color === 'string' ? p.color : AVATAR_COLORS[i % AVATAR_COLORS.length],
                  score: typeof p.score === 'number' ? p.score : 0,
                }))
            );
          }
        }

        let nextSettings = settingsRef.current;
        let loadedSettings = false;
        if (!dirtySettingsRef.current && savedSettings) {
          const parsed = JSON.parse(savedSettings);
          if (parsed && typeof parsed === 'object') {
            nextSettings = {
              spicyMode: Boolean(parsed.spicyMode),
              trackScores: typeof parsed.trackScores === 'boolean' ? parsed.trackScores : true,
              customCardsFirst:
                typeof parsed.customCardsFirst === 'boolean' ? parsed.customCardsFirst : true,
            };
            settingsRef.current = nextSettings;
            setSettings(nextSettings);
            loadedSettings = true;
          }
        }

        let nextCustom = cardsRef.current;
        let loadedCustom = false;
        if (!dirtyCardsRef.current && savedCustom) {
          const parsed = JSON.parse(savedCustom);
          if (parsed && typeof parsed === 'object') {
            nextCustom = {
              truthOrDare: Array.isArray(parsed.truthOrDare) ? parsed.truthOrDare : [],
              neverHaveIEver: Array.isArray(parsed.neverHaveIEver) ? parsed.neverHaveIEver : [],
              wouldYouRather: Array.isArray(parsed.wouldYouRather) ? parsed.wouldYouRather : [],
              pressTheButton: Array.isArray(parsed.pressTheButton) ? parsed.pressTheButton : [],
            };
            cardsRef.current = nextCustom;
            setCustomCards(nextCustom);
            loadedCustom = true;
          }
        }

        if (loadedSettings || loadedCustom) {
          rebuildDecks(nextCustom, nextSettings);
        }
      } catch (error) {
        console.error('Failed to load game state:', error);
      }
    };
    load();
  }, [rebuildDecks]);

  const savePeople = useCallback((next: Person[]) => {
    dirtyPlayersRef.current = true;
    setPeople(next);
    persistJson(PLAYERS_KEY, next);
  }, []);

  const addPerson = useCallback(
    (rawName: string): { ok: true } | { ok: false; error: string } => {
      const error = validatePlayerName(rawName, people.map((p) => p.name));
      if (error) return { ok: false, error };
      savePeople([
        ...people,
        {
          id: Date.now(),
          name: rawName.trim(),
          color: AVATAR_COLORS[people.length % AVATAR_COLORS.length],
          score: 0,
        },
      ]);
      return { ok: true };
    },
    [people, savePeople]
  );

  const removePerson = useCallback(
    (id: number) => {
      const removedIdx = people.findIndex((p) => p.id === id);
      if (removedIdx === -1) return;
      const currentIdx = people.length > 0 ? todTurnIndex % people.length : 0;
      const next = people.filter((p) => p.id !== id);
      savePeople(next);
      if (next.length === 0) {
        setTodTurnIndex(0);
        clearTodPrompt();
      } else if (removedIdx === currentIdx) {
        setTodTurnIndex(currentIdx % next.length);
        clearTodPrompt();
      } else if (removedIdx < currentIdx) {
        setTodTurnIndex(currentIdx - 1);
      }
    },
    [clearTodPrompt, people, savePeople, todTurnIndex]
  );

  const shufflePeople = useCallback(() => {
    savePeople(shuffleArray(people));
    setTodTurnIndex(0);
    clearTodPrompt();
    showToast('Order shuffled');
  }, [clearTodPrompt, people, savePeople, showToast]);

  const toggleSetting = useCallback(
    (key: keyof GameSettings) => {
      dirtySettingsRef.current = true;
      const next = { ...settingsRef.current, [key]: !settingsRef.current[key] };
      settingsRef.current = next;
      setSettings(next);
      persistJson(SETTINGS_KEY, next);
      if (key === 'spicyMode') {
        if (!next.spicyMode && todCard?.isSpicy) clearTodPrompt();
        rebuildDecks(cardsRef.current, next);
        showToast(next.spicyMode ? 'Spicy questions on' : 'Spicy questions off');
      } else if (key === 'customCardsFirst') {
        rebuildDecks(cardsRef.current, next);
      }
    },
    [clearTodPrompt, rebuildDecks, showToast, todCard]
  );

  const getGameCardCount = useCallback(
    (gameKey: GameKey) => {
      if (gameKey === 'neverHaveIEver') return nhieDeck.length;
      if (gameKey === 'wouldYouRather') return wyrDeck.length;
      if (gameKey === 'pressTheButton') return ptbDeck.length;
      const spicyOn = settings.spicyMode;
      return (
        TOD_STARTER.regular.truth.length +
        TOD_STARTER.regular.dare.length +
        (spicyOn ? TOD_STARTER.spicy.truth.length + TOD_STARTER.spicy.dare.length : 0) +
        customCards.truthOrDare.filter((c) => spicyOn || !c.spicy).length
      );
    },
    [customCards.truthOrDare, nhieDeck.length, ptbDeck.length, settings.spicyMode, wyrDeck.length]
  );

  const commitCustomCards = useCallback(
    (next: CustomCardsMap, toast: string) => {
      dirtyCardsRef.current = true;
      cardsRef.current = next;
      setCustomCards(next);
      persistJson(CUSTOM_CARDS_KEY, next);
      rebuildDecks(next, settingsRef.current);
      showToast(toast);
    },
    [rebuildDecks, showToast]
  );

  const addCustomCard = useCallback(
    (payload: AddCustomCardPayload): { ok: true } | { ok: false; error: string } => {
      const id = `cc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const cur = cardsRef.current;
      let next: CustomCardsMap;

      if (payload.game === 'truthOrDare') {
        const text = payload.text.trim();
        if (!text) return { ok: false, error: 'Enter a prompt.' };
        next = { ...cur, truthOrDare: [{ id, mode: payload.mode, text, spicy: payload.spicy }, ...cur.truthOrDare] };
      } else if (payload.game === 'neverHaveIEver') {
        const text = normalizeNhieStatement(payload.text);
        if (!text) return { ok: false, error: 'Enter a statement.' };
        next = { ...cur, neverHaveIEver: [{ id, text, spicy: payload.spicy }, ...cur.neverHaveIEver] };
      } else if (payload.game === 'wouldYouRather') {
        const a = payload.a.trim();
        const b = payload.b.trim();
        if (!a || !b) return { ok: false, error: 'Enter both Option A and Option B.' };
        next = { ...cur, wouldYouRather: [{ id, a, b, spicy: payload.spicy }, ...cur.wouldYouRather] };
      } else {
        const perk = payload.perk.trim();
        const drawback = payload.drawback.trim();
        if (!perk || !drawback) return { ok: false, error: 'Enter both fields.' };
        next = { ...cur, pressTheButton: [{ id, perk, drawback, spicy: payload.spicy }, ...cur.pressTheButton] };
      }

      commitCustomCards(next, 'Card added');
      return { ok: true };
    },
    [commitCustomCards]
  );

  const deleteCustomCard = useCallback(
    (game: GameKey, cardId: string) => {
      if (todCard?.id === cardId) clearTodPrompt();
      const cur = cardsRef.current;
      commitCustomCards({ ...cur, [game]: cur[game].filter((c) => c.id !== cardId) }, 'Card deleted');
    },
    [clearTodPrompt, commitCustomCards, todCard?.id]
  );

  const resetProgress = useCallback(() => {
    savePeople(people.map((p) => ({ ...p, score: 0 })));
    setTodTurnIndex(0);
    clearTodPrompt();
    todUsedKeysRef.current = { truth: [], dare: [] };
    rebuildDecks(cardsRef.current, settingsRef.current);
    showToast('Game progress reset');
  }, [clearTodPrompt, people, rebuildDecks, savePeople, showToast]);

  const nextTodPlayer = useCallback(() => {
    if (people.length <= 1) return;
    setTodTurnIndex((prev) => (prev + 1) % people.length);
    clearTodPrompt();
  }, [clearTodPrompt, people.length]);

  const chooseTodMode = useCallback(
    (mode: 'truth' | 'dare') => {
      const spicyOn = settings.spicyMode;
      const fullPool: PlayableTextCard[] = [
        ...customCards.truthOrDare
          .filter((c) => c.mode === mode && (spicyOn || !c.spicy))
          .map((c) => ({ id: c.id, text: c.text, isCustom: true, isSpicy: Boolean(c.spicy) })),
        ...TOD_STARTER.regular[mode].map((text, i) => ({
          id: `${mode}_r_${i}`,
          text,
          isCustom: false,
          isSpicy: false,
        })),
        ...(spicyOn
          ? TOD_STARTER.spicy[mode].map((text, i) => ({
              id: `${mode}_sp_${i}`,
              text,
              isCustom: false,
              isSpicy: true,
            }))
          : []),
      ];

      let used = todUsedKeysRef.current[mode];
      let available = fullPool.filter((c) => !used.includes(c.id));
      if (available.length === 0) {
        todUsedKeysRef.current[mode] = [];
        used = todUsedKeysRef.current[mode];
        available = fullPool;
      }
      const availableCustom = available.filter((c) => c.isCustom);
      const pickPool = settings.customCardsFirst && availableCustom.length > 0 ? availableCustom : available;
      const pick = pickPool[Math.floor(Math.random() * pickPool.length)];
      used.push(pick.id);
      todActiveRef.current = true;
      setTodMode(mode);
      setTodCard(pick);
    },
    [customCards.truthOrDare, settings.customCardsFirst, settings.spicyMode]
  );

  const finishTodTurn = useCallback(
    (completed: boolean) => {
      if (!todActiveRef.current) return;
      todActiveRef.current = false;
      if (completed && settings.trackScores && people.length > 0) {
        const current = people[todTurnIndex % people.length];
        if (current) {
          savePeople(people.map((p) => (p.id === current.id ? { ...p, score: p.score + 1 } : p)));
        }
      }
      if (people.length > 0) setTodTurnIndex((prev) => (prev + 1) % people.length);
      setTodMode(null);
      setTodCard(null);
    },
    [people, savePeople, settings.trackScores, todTurnIndex]
  );

  const nhieFinished = nhieIndex >= nhieDeck.length;
  const nhieNext = useCallback(
    () => setNhieIndex((i) => Math.min(nhieDeck.length, i + 1)),
    [nhieDeck.length]
  );
  const nhiePrev = useCallback(() => setNhieIndex((i) => Math.max(0, i - 1)), []);
  const restartNhie = useCallback(() => {
    setNhieDeck(makeNhieDeck(cardsRef.current, settingsRef.current));
    setNhieIndex(0);
  }, []);

  const voteWyr = useCallback(
    (cardId: string, choice: 'a' | 'b') => setWyrVotes((prev) => ({ ...prev, [cardId]: choice })),
    []
  );

  const wyrNext = useCallback(() => {
    if (wyrIndex < wyrDeck.length - 1) setWyrIndex(wyrIndex + 1);
    else {
      setWyrDeck(makeWyrDeck(cardsRef.current, settingsRef.current));
      setWyrIndex(0);
      setWyrVotes({});
    }
  }, [wyrDeck.length, wyrIndex]);

  const ptbIndex = ptbChoices.length;
  const ptbFinished = ptbIndex >= ptbDeck.length;
  const ptbPressed = ptbChoices.filter(Boolean).length;
  const ptbWalkedAway = ptbIndex - ptbPressed;
  const recordPtb = useCallback(
    (didPress: boolean) =>
      setPtbChoices((prev) => (prev.length >= ptbDeck.length ? prev : [...prev, didPress])),
    [ptbDeck.length]
  );
  const restartPtb = useCallback(() => {
    setPtbDeck(makePtbDeck(cardsRef.current, settingsRef.current));
    setPtbChoices([]);
  }, []);

  return {
    people,
    addPerson,
    removePerson,
    shufflePeople,
    settings,
    customCards,
    toggleSetting,
    getGameCardCount,
    addCustomCard,
    deleteCustomCard,
    resetProgress,
    todTurnIndex,
    todMode,
    todCard,
    chooseTodMode,
    nextTodPlayer,
    finishTodTurn,
    nhieDeck,
    nhieIndex,
    nhieFinished,
    nhieNext,
    nhiePrev,
    restartNhie,
    wyrDeck,
    wyrIndex,
    wyrVotes,
    voteWyr,
    wyrNext,
    ptbDeck,
    ptbIndex,
    ptbPressed,
    ptbWalkedAway,
    ptbFinished,
    recordPtb,
    restartPtb,
    toastMessage,
  };
}

const GameContext = createContext<ReturnType<typeof useGameValue> | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => (
  <GameContext.Provider value={useGameValue()}>{children}</GameContext.Provider>
);

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
