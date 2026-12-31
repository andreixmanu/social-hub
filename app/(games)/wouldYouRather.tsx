import { Button, CardCounter, TopBar } from '@/components/UI';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WouldYouRatherScreen() {
  const { palette } = useTheme();
  const { wyrDeck, wyrIndex, wyrVotes, voteWyr, wyrNext } = useGame();

  const item = wyrDeck[wyrIndex];
  const voted = item ? wyrVotes[item.id] ?? null : null;
  const isLast = wyrIndex === wyrDeck.length - 1;

  let pctA = item?.baseA ?? 50;
  let pctB = item?.baseB ?? 50;
  if (voted === 'a') {
    pctA = Math.min(99, pctA + 1);
    pctB = 100 - pctA;
  } else if (voted === 'b') {
    pctB = Math.min(99, pctB + 1);
    pctA = 100 - pctB;
  }

  const renderHalf = (choice: 'a' | 'b', text: string, pct: number) => {
    const isA = choice === 'a';
    const selected = voted === choice;
    const muted = voted !== null && !selected;
    return (
      <Pressable
        onPress={() => voteWyr(item.id, choice)}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        style={({ pressed }) => [
          styles.half,
          isA ? styles.halfA : styles.halfB,
          {
            backgroundColor: isA
              ? pressed ? GAME_COLORS.tealHover : GAME_COLORS.teal
              : pressed ? GAME_COLORS.indigoHover : GAME_COLORS.indigo,
            opacity: muted ? 0.52 : 1,
          },
        ]}
      >
        <Text style={styles.optionText}>{text}</Text>
        {voted !== null && (
          <View style={styles.resultBox}>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>{selected ? 'Your pick' : isA ? 'Option A' : 'Option B'}</Text>
              <Text style={styles.resultPct}>{pct}%</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <TopBar
        backLabel="Games"
        title="Would You Rather"
        onBack={() => router.back()}
        right={wyrDeck.length > 0 ? <CardCounter index={wyrIndex} total={wyrDeck.length} isSpicy={item?.isSpicy} /> : undefined}
      />

      <View style={styles.page}>
        {item && (
          <View style={styles.stage}>
            <View style={styles.splitCard}>
              {renderHalf('a', item.a, pctA)}
              {renderHalf('b', item.b, pctB)}
              <View pointerEvents="none" style={styles.orBadgeWrapper}>
                <View style={[styles.orBadge, { backgroundColor: palette.surface }]}>
                  <Text style={[styles.orText, { color: palette.text }]}>or</Text>
                </View>
              </View>
            </View>
          </View>
        )}
        <Button label={isLast ? 'Start over' : 'Next card'} onPress={wyrNext} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  page: { flex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  stage: { flex: 1, paddingTop: 4, paddingBottom: 20 },
  splitCard: { flex: 1, borderRadius: RADII.card, overflow: 'hidden', position: 'relative' },
  half: { flex: 1, minHeight: 180, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center', gap: 16 },
  halfA: { paddingTop: 28, paddingBottom: 36, borderBottomWidth: 1, borderBottomColor: 'rgba(255, 255, 255, 0.25)' },
  halfB: { paddingTop: 36, paddingBottom: 28 },
  optionText: { fontFamily: 'Inter_Medium', fontSize: 19, lineHeight: 27, color: '#FFFFFF', textAlign: 'center', maxWidth: 280 },
  resultBox: { width: '100%', maxWidth: 240, gap: 6 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resultLabel: { fontFamily: 'Inter_Medium', fontSize: 13, color: '#FFFFFF' },
  resultPct: { fontFamily: 'Inter_Medium', fontSize: 13, color: '#FFFFFF', fontVariant: ['tabular-nums'] },
  barTrack: { width: '100%', height: 8, borderRadius: RADII.pill, backgroundColor: 'rgba(255, 255, 255, 0.24)', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: RADII.pill, backgroundColor: '#FFFFFF' },
  orBadgeWrapper: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  orBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  orText: { fontFamily: 'Inter_SemiBold', fontSize: 13 },
});