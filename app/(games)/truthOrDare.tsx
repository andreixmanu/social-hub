import { FlameFilledIcon, MarkDare, MarkTruth } from '@/components/BrandIcons';
import { AvatarDot, BottomSheet, Button, TopBar, uiStyles } from '@/components/UI';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TruthOrDareScreen() {
  const { palette } = useTheme();
  const {
    people,
    settings,
    todTurnIndex,
    todMode,
    todCard,
    chooseTodMode,
    nextTodPlayer,
    finishTodTurn,
  } = useGame();
  const [scoresOpen, setScoresOpen] = useState(false);

  const sortedPlayers = useMemo(() => [...people].sort((a, b) => b.score - a.score), [people]);
  const currentPlayer = people.length > 0 ? people[todTurnIndex % people.length] : null;

  const textBtn = (label: string, onPress: () => void) => (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      style={({ pressed }) => [uiStyles.headerTextBtn, pressed && { backgroundColor: palette.surfaceAlt }]}
    >
      <Text style={[uiStyles.headerTextBtnLabel, { color: palette.tabActive }]}>{label}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <TopBar
        backLabel="Games"
        title="Truth or Dare"
        onBack={() => router.back()}
        right={settings.trackScores ? textBtn('Scores', () => setScoresOpen(true)) : undefined}
      />

      <View style={styles.page}>
        {!currentPlayer ? (
          <View style={[uiStyles.emptyState, styles.mt20, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
            <Text style={[uiStyles.emptyText, { color: palette.textMuted }]}>
              Add at least one player to play Truth or Dare.
            </Text>
            <View style={styles.emptyBtnWrap}>
              <Button label="Add players" onPress={() => router.push('/(tabs)/players')} />
            </View>
          </View>
        ) : (
          <>
            <View style={styles.turnBar}>
              <View style={styles.turnPlayer}>
                <AvatarDot name={currentPlayer.name} color={currentPlayer.color} />
                <Text style={[styles.turnName, { color: palette.text }]} numberOfLines={1}>
                  {currentPlayer.name}&apos;s turn
                </Text>
              </View>
              {people.length > 1 && textBtn('Next player', nextTodPlayer)}
            </View>

            {todCard ? (
              <>
                <View style={[styles.promptCard, { backgroundColor: todMode === 'truth' ? GAME_COLORS.cobalt : GAME_COLORS.coral }]}>
                  <View style={styles.promptMeta}>
                    <Text style={styles.promptMetaText}>{todMode === 'truth' ? 'Truth' : 'Dare'}</Text>
                    {todCard.isSpicy && (
                      <View style={styles.spicyMeta}>
                        <FlameFilledIcon size={14} color="#FFFFFF" />
                        <Text style={styles.promptMetaText}>Spicy</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.promptBody}>{todCard.text}</Text>
                  <Text style={styles.quietCustomNote}>{todCard.isCustom ? 'Custom' : ' '}</Text>
                </View>

                <View style={styles.actionRow2}>
                  <Button variant="secondary" label="Skip" onPress={() => finishTodTurn(false)} style={styles.flex1} />
                  <Button label="Done" onPress={() => finishTodTurn(true)} style={styles.flex1} />
                </View>
              </>
            ) : (
              <View style={styles.choiceStack}>
                <Pressable
                  onPress={() => chooseTodMode('truth')}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.choiceCard, { backgroundColor: pressed ? GAME_COLORS.cobaltHover : GAME_COLORS.cobalt }]}
                >
                  <MarkTruth />
                  <Text style={styles.choiceTitle}>Truth</Text>
                </Pressable>
                <Pressable
                  onPress={() => chooseTodMode('dare')}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.choiceCard, { backgroundColor: pressed ? GAME_COLORS.coralHover : GAME_COLORS.coral }]}
                >
                  <MarkDare />
                  <Text style={styles.choiceTitle}>Dare</Text>
                </Pressable>
              </View>
            )}
          </>
        )}
      </View>

      <BottomSheet visible={scoresOpen} onClose={() => setScoresOpen(false)}>
        <View style={styles.sheetHeader}>
          <Text style={[styles.sheetTitle, { color: palette.text }]}>Scores</Text>
          {textBtn('Done', () => setScoresOpen(false))}
        </View>
        {sortedPlayers.length === 0 ? (
          <Text style={[uiStyles.emptyText, { color: palette.textMuted, textAlign: 'left' }]}>
            No players added yet.
          </Text>
        ) : (
          <View style={[uiStyles.groupedSurface, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
            {sortedPlayers.map((player, index) => (
              <View key={player.id} style={[uiStyles.listRow, index > 0 && { borderTopWidth: 1, borderTopColor: palette.hairline }]}>
                <View style={styles.scoreRowLeft}>
                  <AvatarDot name={player.name} color={player.color} />
                  <Text style={[uiStyles.rowTitle, styles.flexShrink, { color: palette.text }]} numberOfLines={1}>
                    {player.name}
                  </Text>
                </View>
                <Text style={[styles.scoreValue, { color: palette.text }]}>{player.score}</Text>
              </View>
            ))}
          </View>
        )}
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex1: { flex: 1 },
  flexShrink: { flexShrink: 1 },
  mt20: { marginTop: 20 },
  page: { flex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  emptyBtnWrap: { width: '100%', marginTop: 16 },
  turnBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4, marginBottom: 16 },
  turnPlayer: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, marginRight: 8 },
  turnName: { fontFamily: 'Inter_SemiBold', fontSize: 16, flexShrink: 1 },
  choiceStack: { flex: 1, gap: 12 },
  choiceCard: { flex: 1, minHeight: 180, borderRadius: RADII.card, padding: 24, justifyContent: 'space-between' },
  choiceTitle: { fontFamily: 'Inter_SemiBold', fontSize: 26, letterSpacing: -0.52, color: '#FFFFFF' },
  promptCard: { flex: 1, minHeight: 320, borderRadius: RADII.card, padding: 24, justifyContent: 'space-between' },
  promptMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  spicyMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  promptMetaText: { fontFamily: 'Inter_Medium', fontSize: 14, color: 'rgba(255, 255, 255, 0.88)' },
  promptBody: { fontFamily: 'Inter_Medium', fontSize: 21, lineHeight: 30, color: '#FFFFFF', textAlign: 'center', paddingVertical: 16, paddingHorizontal: 4 },
  quietCustomNote: { fontFamily: 'Inter_Medium', fontSize: 13, color: 'rgba(255, 255, 255, 0.78)', textAlign: 'center', minHeight: 18 },
  actionRow2: { flexDirection: 'row', gap: 12, marginTop: 16 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  sheetTitle: { fontFamily: 'Inter_SemiBold', fontSize: 18 },
  scoreRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  scoreValue: { fontFamily: 'Inter_Medium', fontSize: 15, fontVariant: ['tabular-nums'] },
});