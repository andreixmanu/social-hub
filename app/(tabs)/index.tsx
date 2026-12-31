import {
  ArtNhie,
  ArtPtb,
  ArtTod,
  ArtWyr,
  DieIcon,
  FlameFilledIcon,
  FlameOutlineIcon,
} from '@/components/BrandIcons';
import { AvatarDot } from '@/components/UI';
import { GameKey } from '@/constants/Cards';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Href, router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type GameCardDef = {
  key: GameKey;
  title: string;
  route: Href;
  backgroundColor: string;
  textColor: string;
  renderArt: () => React.ReactNode;
};

const GAMES: GameCardDef[] = [
  { key: 'truthOrDare', title: 'Truth or Dare', route: '/(games)/truthOrDare', backgroundColor: GAME_COLORS.cobalt, textColor: '#FFFFFF', renderArt: () => <ArtTod /> },
  { key: 'neverHaveIEver', title: 'Never Have I Ever', route: '/(games)/neverHaveIEver', backgroundColor: GAME_COLORS.marigold, textColor: GAME_COLORS.marigoldInk, renderArt: () => <ArtNhie /> },
  { key: 'wouldYouRather', title: 'Would You Rather', route: '/(games)/wouldYouRather', backgroundColor: GAME_COLORS.teal, textColor: '#FFFFFF', renderArt: () => <ArtWyr /> },
  { key: 'pressTheButton', title: 'Press the Button', route: '/(games)/doYouPressTheButton', backgroundColor: GAME_COLORS.coral, textColor: '#FFFFFF', renderArt: () => <ArtPtb /> },
];

export default function GamesHomeScreen() {
  const { palette } = useTheme();
  const { people, settings, toggleSetting, getGameCardCount } = useGame();

  const [isSpinning, setIsSpinning] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const pickRandomGame = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const targetIdx = Math.floor(Math.random() * GAMES.length);
    const totalSteps = 6 + targetIdx;
    let step = 0;

    const tick = () => {
      setHighlightedIdx(step % GAMES.length);
      if (step < totalSteps) {
        step += 1;
        timerRef.current = setTimeout(tick, 75);
      } else {
        timerRef.current = setTimeout(() => {
          setIsSpinning(false);
          setHighlightedIdx(null);
          router.push(GAMES[targetIdx].route);
        }, 160);
      }
    };
    tick();
  };

  const visiblePlayers = people.slice(0, 3);
  const spicyOn = settings.spicyMode;

  const renderCard = (game: GameCardDef, index: number) => {
    const isHighlighted = highlightedIdx === index;
    const isDimmed = highlightedIdx !== null && !isHighlighted;
    const count = getGameCardCount(game.key);

    return (
      <Pressable
        key={game.key}
        disabled={isSpinning}
        accessibilityRole="button"
        accessibilityLabel={`${game.title}, ${count} cards`}
        onPress={() => router.push(game.route)}
        style={({ pressed }) => [
          styles.gameCard,
          {
            backgroundColor: game.backgroundColor,
            opacity: isDimmed ? 0.36 : pressed ? 0.92 : 1,
            borderWidth: isHighlighted ? 3 : 0,
            borderColor: isHighlighted ? palette.text : 'transparent',
          },
        ]}
      >
        <View style={styles.cardArt}>{game.renderArt()}</View>
        <View style={styles.cardFooter}>
          <Text style={[styles.cardTitle, { color: game.textColor }]} numberOfLines={2}>
            {game.title}
          </Text>
          <Text style={[styles.cardCount, { color: game.textColor }]}>{count} cards</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>Games</Text>

        <View style={styles.headerActions}>
          <Pressable
            onPress={() => toggleSetting('spicyMode')}
            accessibilityRole="button"
            accessibilityState={{ selected: spicyOn }}
            accessibilityLabel="Toggle spicy questions"
            style={({ pressed }) => [
              styles.spicyPill,
              spicyOn
                ? { backgroundColor: GAME_COLORS.flame, borderColor: GAME_COLORS.flame, opacity: pressed ? 0.9 : 1 }
                : { backgroundColor: pressed ? palette.surfaceAlt : palette.surface, borderColor: palette.hairline },
            ]}
          >
            {spicyOn ? <FlameFilledIcon size={16} color="#FFFFFF" /> : <FlameOutlineIcon color={palette.text} />}
            <Text style={[styles.spicyText, { color: spicyOn ? '#FFFFFF' : palette.text }]}>Spicy</Text>
          </Pressable>

          <Pressable
            onPress={pickRandomGame}
            disabled={isSpinning}
            accessibilityRole="button"
            accessibilityLabel="Pick a random game"
            style={({ pressed }) => [
              styles.iconCircleBtn,
              {
                backgroundColor: pressed ? palette.surfaceAlt : palette.surface,
                borderColor: palette.hairline,
                opacity: isSpinning ? 0.5 : 1,
              },
            ]}
          >
            <DieIcon color={palette.text} />
          </Pressable>

          <Pressable
            onPress={() => router.push('/(tabs)/players')}
            accessibilityRole="button"
            accessibilityLabel={`Manage players, ${people.length} players`}
            style={({ pressed }) => [
              styles.avatarStackBtn,
              {
                backgroundColor: pressed ? palette.surfaceAlt : palette.surface,
                borderColor: palette.hairline,
                paddingLeft: visiblePlayers.length > 0 ? 4 : 12,
              },
            ]}
          >
            {visiblePlayers.length > 0 && (
              <View style={styles.avatarStack}>
                {visiblePlayers.map((player, idx) => (
                  <AvatarDot
                    key={player.id}
                    name={player.name}
                    color={player.color}
                    borderColor={palette.surface}
                    style={idx > 0 ? styles.avatarOverlap : undefined}
                  />
                ))}
              </View>
            )}
            <Text style={[styles.avatarCount, { color: palette.text }]}>{people.length}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.grid}>
        <View style={styles.gridRow}>
          {renderCard(GAMES[0], 0)}
          {renderCard(GAMES[1], 1)}
        </View>
        <View style={styles.gridRow}>
          {renderCard(GAMES[2], 2)}
          {renderCard(GAMES[3], 3)}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { height: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: 'Inter_SemiBold', fontSize: 24, letterSpacing: -0.48, lineHeight: 29 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  spicyPill: { height: 36, borderRadius: RADII.pill, borderWidth: 1, paddingLeft: 10, paddingRight: 12, flexDirection: 'row', alignItems: 'center', gap: 6 },
  spicyText: { fontFamily: 'Inter_Medium', fontSize: 13 },
  iconCircleBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarStackBtn: { height: 36, borderRadius: RADII.pill, borderWidth: 1, paddingRight: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  avatarStack: { flexDirection: 'row', alignItems: 'center' },
  avatarOverlap: { marginLeft: -8 },
  avatarCount: { fontFamily: 'Inter_Medium', fontSize: 13, fontVariant: ['tabular-nums'] },
  grid: { flex: 1, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16, gap: 12 },
  gridRow: { flex: 1, flexDirection: 'row', gap: 12 },
  gameCard: { flex: 1, borderRadius: RADII.card, padding: 20, justifyContent: 'space-between', overflow: 'hidden' },
  cardArt: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cardFooter: { gap: 4 },
  cardTitle: { fontFamily: 'Inter_SemiBold', fontSize: 20, lineHeight: 23.6, letterSpacing: -0.4 },
  cardCount: { fontFamily: 'Inter_Medium', fontSize: 13, opacity: 0.8, fontVariant: ['tabular-nums'] },
});