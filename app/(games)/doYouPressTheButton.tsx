import { Button, CardCounter, TopBar, uiStyles } from '@/components/UI';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PressTheButtonScreen() {
  const { palette } = useTheme();
  const { ptbDeck, ptbIndex, ptbPressed, ptbWalkedAway, ptbFinished, recordPtb, restartPtb } = useGame();
  const [isPressed, setIsPressed] = useState(false);

  const item = ptbDeck[ptbIndex];
  const total = ptbPressed + ptbWalkedAway;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <TopBar
        backLabel="Games"
        title="Press the Button"
        onBack={() => router.back()}
        right={
          !ptbFinished && ptbDeck.length > 0 ? (
            <CardCounter index={ptbIndex} total={ptbDeck.length} isSpicy={item?.isSpicy} />
          ) : undefined
        }
      />

      <View style={styles.page}>
        {ptbFinished ? (
          <>
            <View style={[uiStyles.groupedSurface, styles.mt20, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
              <View style={uiStyles.listRow}>
                <Text style={[uiStyles.rowTitle, { color: palette.text }]}>Result</Text>
                <Text style={[styles.rowValue, { color: palette.text }]}>
                  Pressed {ptbPressed} of {total}
                </Text>
              </View>
              <View style={[uiStyles.listRow, { borderTopWidth: 1, borderTopColor: palette.hairline }]}>
                <Text style={[uiStyles.rowTitle, { color: palette.text }]}>Did not press</Text>
                <Text style={[styles.rowValue, { color: palette.text }]}>{ptbWalkedAway}</Text>
              </View>
            </View>
            <View style={styles.mt24}>
              <Button label="Play again" onPress={restartPtb} />
            </View>
          </>
        ) : (
          <>
            {item && (
              <View style={[styles.ptbCard, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
                <View style={styles.ptbSection}>
                  <Text style={[styles.ptbLabel, { color: palette.textMuted }]}>You get</Text>
                  <Text style={[styles.ptbText, { color: palette.text }]}>{item.perk}</Text>
                </View>
                <View style={[styles.ptbSection, { borderTopWidth: 1, borderTopColor: palette.hairline }]}>
                  <Text style={[styles.ptbLabel, { color: palette.textMuted }]}>But</Text>
                  <Text style={[styles.ptbText, { color: palette.text }]}>{item.drawback}</Text>
                </View>
              </View>
            )}

            <View style={styles.controls}>
              <View style={styles.arcadeWrapper}>
                <View style={styles.arcadeLip} />
                <Pressable
                  onPress={() => recordPtb(true)}
                  onPressIn={() => setIsPressed(true)}
                  onPressOut={() => setIsPressed(false)}
                  accessibilityRole="button"
                  style={[
                    styles.arcadeBtn,
                    {
                      backgroundColor: isPressed ? GAME_COLORS.coralHover : GAME_COLORS.coral,
                      transform: [{ translateY: isPressed ? 4 : 0 }],
                    },
                  ]}
                >
                  <Text style={styles.arcadeBtnLabel}>Press</Text>
                </Pressable>
              </View>

              <Pressable
                onPress={() => recordPtb(false)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.mutedBtn, pressed && { backgroundColor: palette.surfaceAlt }]}
              >
                <Text style={[styles.mutedBtnLabel, { color: palette.textMuted }]}>Don&apos;t press</Text>
              </Pressable>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mt20: { marginTop: 20 },
  mt24: { marginTop: 24 },
  page: { flex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  ptbCard: { borderWidth: 1, borderRadius: RADII.card, overflow: 'hidden' },
  ptbSection: { padding: 20, gap: 8 },
  ptbLabel: { fontFamily: 'Inter_Medium', fontSize: 13 },
  ptbText: { fontFamily: 'Inter_Medium', fontSize: 17, lineHeight: 24 },
  controls: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20, paddingTop: 24 },
  arcadeWrapper: { width: 128, height: 134, position: 'relative' },
  arcadeLip: { position: 'absolute', top: 6, left: 0, width: 128, height: 128, borderRadius: 64, backgroundColor: GAME_COLORS.coralLip },
  arcadeBtn: { position: 'absolute', top: 0, left: 0, width: 128, height: 128, borderRadius: 64, alignItems: 'center', justifyContent: 'center' },
  arcadeBtnLabel: { fontFamily: 'Inter_SemiBold', fontSize: 18, color: '#FFFFFF' },
  mutedBtn: { height: 40, paddingHorizontal: 16, borderRadius: RADII.sm, alignItems: 'center', justifyContent: 'center' },
  mutedBtnLabel: { fontFamily: 'Inter_Medium', fontSize: 15 },
  rowValue: { fontFamily: 'Inter_Medium', fontSize: 15, fontVariant: ['tabular-nums'] },
});