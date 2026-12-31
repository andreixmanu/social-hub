import { BottomSheet, Button, FlatSwitch, SegmentedControl, uiStyles } from '@/components/UI';
import { GAME_COLORS } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const;

export default function SettingsScreen() {
  const { palette, variant, setVariant } = useTheme();
  const { settings, customCards, toggleSetting, resetProgress } = useGame();
  const [resetVisible, setResetVisible] = useState(false);

  const totalCustom = Object.values(customCards).reduce((sum, list) => sum + list.length, 0);
  const surfaceStyle = [
    uiStyles.groupedSurface,
    { backgroundColor: palette.surface, borderColor: palette.hairline },
  ];

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <Text style={[styles.screenTitle, { color: palette.text }]}>Settings</Text>

        <Text style={[uiStyles.sectionHeading, { color: palette.textMuted }]}>Appearance</Text>
        <View style={surfaceStyle}>
          <View style={uiStyles.listRow}>
            <Text style={[uiStyles.rowTitle, { color: palette.text }]}>Theme</Text>
            <SegmentedControl
              options={THEME_OPTIONS}
              value={variant}
              onChange={setVariant}
              style={styles.themeSegment}
            />
          </View>
        </View>

        <Text style={[uiStyles.sectionHeading, styles.mt24, { color: palette.textMuted }]}>Content</Text>
        <View style={surfaceStyle}>
          <Pressable
            onPress={() => router.push('/customCards')}
            accessibilityRole="button"
            style={({ pressed }) => [uiStyles.listRow, pressed && { backgroundColor: palette.surfaceAlt }]}
          >
            <Text style={[uiStyles.rowTitle, { color: palette.text }]}>Custom cards</Text>
            <View style={styles.rowRight}>
              <Text style={[styles.rowCount, { color: palette.textMuted }]}>{totalCustom}</Text>
              <ChevronRight size={16} color={palette.textMuted} strokeWidth={2} />
            </View>
          </Pressable>
        </View>

        <Text style={[uiStyles.sectionHeading, styles.mt24, { color: palette.textMuted }]}>Gameplay</Text>
        <View style={surfaceStyle}>
          <View style={uiStyles.listRow}>
            <Text style={[uiStyles.rowTitle, styles.flex1, { color: palette.text }]}>
              Track scores in Truth or Dare
            </Text>
            <FlatSwitch
              value={settings.trackScores}
              onToggle={() => toggleSetting('trackScores')}
              accessibilityLabel="Track scores in Truth or Dare"
            />
          </View>
          <View style={[uiStyles.listRow, { borderTopWidth: 1, borderTopColor: palette.hairline }]}>
            <Text style={[uiStyles.rowTitle, styles.flex1, { color: palette.text }]}>
              Include custom cards first
            </Text>
            <FlatSwitch
              value={settings.customCardsFirst}
              onToggle={() => toggleSetting('customCardsFirst')}
              accessibilityLabel="Include custom cards first"
            />
          </View>
        </View>

        <Text style={[uiStyles.sectionHeading, styles.mt24, { color: palette.textMuted }]}>Data</Text>
        <View style={surfaceStyle}>
          <Pressable
            onPress={() => setResetVisible(true)}
            accessibilityRole="button"
            style={({ pressed }) => [uiStyles.listRow, pressed && { backgroundColor: palette.surfaceAlt }]}
          >
            <Text style={[uiStyles.rowTitle, { color: GAME_COLORS.coral }]}>Reset game progress</Text>
          </Pressable>
        </View>
      </ScrollView>

      <BottomSheet visible={resetVisible} onClose={() => setResetVisible(false)}>
        <Text style={[styles.sheetTitle, { color: palette.text }]}>Reset game progress?</Text>
        <Text style={[styles.sheetBody, { color: palette.textMuted }]}>
          This clears all Truth or Dare scores and resets card decks. Your custom cards stay saved.
        </Text>
        <View style={styles.actionRow2}>
          <Button variant="secondary" label="Cancel" onPress={() => setResetVisible(false)} style={styles.flex1} />
          <Button
            variant="destructive"
            label="Reset"
            onPress={() => {
              resetProgress();
              setResetVisible(false);
            }}
            style={styles.flex1}
          />
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex1: { flex: 1 },
  mt24: { marginTop: 24 },
  page: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 32 },
  screenTitle: { fontFamily: 'Inter_SemiBold', fontSize: 24, lineHeight: 29, letterSpacing: -0.48, marginBottom: 20 },
  themeSegment: { width: 144 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowCount: { fontFamily: 'Inter_Regular', fontSize: 15, fontVariant: ['tabular-nums'] },
  sheetTitle: { fontFamily: 'Inter_SemiBold', fontSize: 18, marginBottom: 8 },
  sheetBody: { fontFamily: 'Inter_Regular', fontSize: 14, lineHeight: 21, marginBottom: 24 },
  actionRow2: { flexDirection: 'row', gap: 12 },
});