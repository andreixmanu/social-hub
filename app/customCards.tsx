import { FlameFilledIcon, FlameOutlineIcon } from '@/components/BrandIcons';
import { Button, FlatSwitch, SegmentedControl, TopBar, uiStyles } from '@/components/UI';
import { GameKey } from '@/constants/Cards';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GAME_TABS: { id: GameKey; label: string; activeBg: string; activeText: string }[] = [
  { id: 'truthOrDare', label: 'Truth or Dare', activeBg: GAME_COLORS.cobalt, activeText: '#FFFFFF' },
  { id: 'neverHaveIEver', label: 'Never Have I Ever', activeBg: GAME_COLORS.marigold, activeText: GAME_COLORS.marigoldInk },
  { id: 'wouldYouRather', label: 'Would You Rather', activeBg: GAME_COLORS.teal, activeText: '#FFFFFF' },
  { id: 'pressTheButton', label: 'Press the Button', activeBg: GAME_COLORS.coral, activeText: '#FFFFFF' },
];

const TOD_OPTIONS = [
  { value: 'truth', label: 'Truth', activeBg: GAME_COLORS.cobalt, activeText: '#FFFFFF' },
  { value: 'dare', label: 'Dare', activeBg: GAME_COLORS.coral, activeText: '#FFFFFF' },
] as const;

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  multiline?: boolean;
}) {
  const { palette } = useTheme();
  return (
    <View style={styles.fieldGroup}>
      <Text style={[styles.fieldLabel, { color: palette.textMuted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.textMuted}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          uiStyles.textInput,
          multiline && styles.textArea,
          { backgroundColor: palette.surface, borderColor: palette.hairline, color: palette.text },
        ]}
      />
    </View>
  );
}

export default function CustomCardsScreen() {
  const { palette } = useTheme();
  const { customCards, addCustomCard, deleteCustomCard } = useGame();

  const [activeGame, setActiveGame] = useState<GameKey>('truthOrDare');
  const [todMode, setTodMode] = useState<'truth' | 'dare'>('truth');
  const [isSpicy, setIsSpicy] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({
    todPrompt: '',
    nhieText: '',
    wyrA: '',
    wyrB: '',
    ptbPerk: '',
    ptbDrawback: '',
  });

  const setField = (key: keyof typeof fields) => (value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const activeTab = GAME_TABS.find((t) => t.id === activeGame) ?? GAME_TABS[0];
  const cards = customCards[activeGame];

  const handleSubmit = () => {
    const result =
      activeGame === 'truthOrDare'
        ? addCustomCard({ game: 'truthOrDare', mode: todMode, text: fields.todPrompt, spicy: isSpicy })
        : activeGame === 'neverHaveIEver'
          ? addCustomCard({ game: 'neverHaveIEver', text: fields.nhieText, spicy: isSpicy })
          : activeGame === 'wouldYouRather'
            ? addCustomCard({ game: 'wouldYouRather', a: fields.wyrA, b: fields.wyrB, spicy: isSpicy })
            : addCustomCard({
                game: 'pressTheButton',
                perk: fields.ptbPerk,
                drawback: fields.ptbDrawback,
                spicy: isSpicy,
              });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError('');
    setIsSpicy(false);
    setFields((prev) => ({
      ...prev,
      ...(activeGame === 'truthOrDare' ? { todPrompt: '' } : {}),
      ...(activeGame === 'neverHaveIEver' ? { nhieText: '' } : {}),
      ...(activeGame === 'wouldYouRather' ? { wyrA: '', wyrB: '' } : {}),
      ...(activeGame === 'pressTheButton' ? { ptbPerk: '', ptbDrawback: '' } : {}),
    }));
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <TopBar backLabel="Settings" title="Custom cards" onBack={() => router.back()} />

      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.gameTabs}>
            {([0, 2] as const).map((offset) => (
              <View key={offset} style={styles.gameTabsRow}>
                {GAME_TABS.slice(offset, offset + 2).map((tab) => {
                  const selected = activeGame === tab.id;
                  return (
                    <Pressable
                      key={tab.id}
                      onPress={() => {
                        setActiveGame(tab.id);
                        setError('');
                      }}
                      accessibilityRole="tab"
                      accessibilityState={{ selected }}
                      style={[
                        styles.gameTabBtn,
                        selected
                          ? { backgroundColor: tab.activeBg, borderColor: tab.activeBg }
                          : { backgroundColor: palette.surface, borderColor: palette.hairline },
                      ]}
                    >
                      <Text numberOfLines={1} style={[styles.gameTabText, { color: selected ? tab.activeText : palette.text }]}>
                        {tab.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>

          <View style={[styles.formCard, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
            {activeGame === 'truthOrDare' && (
              <>
                <SegmentedControl options={TOD_OPTIONS} value={todMode} onChange={setTodMode} />
                <Field
                  label="Prompt"
                  value={fields.todPrompt}
                  onChangeText={setField('todPrompt')}
                  placeholder="Write a truth or dare prompt"
                  multiline
                />
              </>
            )}

            {activeGame === 'neverHaveIEver' && (
              <Field
                label="Statement"
                value={fields.nhieText}
                onChangeText={setField('nhieText')}
                placeholder="Never have I ever..."
                multiline
              />
            )}

            {activeGame === 'wouldYouRather' && (
              <>
                <Field label="Option A" value={fields.wyrA} onChangeText={setField('wyrA')} placeholder="First choice" />
                <Field label="Option B" value={fields.wyrB} onChangeText={setField('wyrB')} placeholder="Second choice" />
              </>
            )}

            {activeGame === 'pressTheButton' && (
              <>
                <Field label="You get" value={fields.ptbPerk} onChangeText={setField('ptbPerk')} placeholder="The benefit" />
                <Field label="But" value={fields.ptbDrawback} onChangeText={setField('ptbDrawback')} placeholder="The catch" />
              </>
            )}

            <View style={styles.spicyRow}>
              <View style={styles.spicyLeft}>
                {isSpicy ? <FlameFilledIcon color={GAME_COLORS.flame} /> : <FlameOutlineIcon color={palette.textMuted} />}
                <Text style={[uiStyles.rowTitle, { color: palette.text }]}>Spicy question</Text>
              </View>
              <FlatSwitch
                value={isSpicy}
                onToggle={() => setIsSpicy((prev) => !prev)}
                activeColor={GAME_COLORS.flame}
                accessibilityLabel="Spicy question"
              />
            </View>

            {error.length > 0 && (
              <Text style={[styles.fieldError, { color: GAME_COLORS.coral }]} accessibilityRole="alert">
                {error}
              </Text>
            )}

            <Button
              label="Add card"
              onPress={handleSubmit}
              backgroundColor={activeTab.activeBg}
              textColor={activeTab.activeText}
            />
          </View>

          <View style={styles.listSection}>
            <Text style={[uiStyles.sectionHeading, { color: palette.textMuted }]}>
              Added cards ({cards.length})
            </Text>

            {cards.length === 0 ? (
              <View style={[uiStyles.emptyState, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
                <Text style={[uiStyles.emptyText, { color: palette.textMuted }]}>No custom cards yet.</Text>
              </View>
            ) : (
              <View style={[uiStyles.groupedSurface, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
                {cards.map((card, index) => {
                  const titleText =
                    'text' in card ? card.text : 'a' in card ? card.a : card.perk;
                  const subText =
                    'mode' in card
                      ? card.mode === 'truth'
                        ? 'Truth'
                        : 'Dare'
                      : 'b' in card
                        ? `or ${card.b}`
                        : 'drawback' in card
                          ? `But ${card.drawback}`
                          : '';

                  return (
                    <View
                      key={card.id}
                      style={[uiStyles.listRow, index > 0 && { borderTopWidth: 1, borderTopColor: palette.hairline }]}
                    >
                      <View style={styles.cardRowText}>
                        <Text style={[uiStyles.rowTitle, { color: palette.text }]}>{titleText}</Text>
                        {(subText.length > 0 || card.spicy) && (
                          <View style={styles.subRow}>
                            {card.spicy && <FlameFilledIcon size={13} color={GAME_COLORS.flame} />}
                            <Text style={[styles.rowSub, { color: palette.textMuted }]}>{subText || 'Spicy'}</Text>
                          </View>
                        )}
                      </View>
                      <Pressable
                        onPress={() => deleteCustomCard(activeGame, card.id)}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel="Delete card"
                        style={({ pressed }) => [uiStyles.iconActionBtn, pressed && { backgroundColor: palette.surfaceAlt }]}
                      >
                        <Trash2 size={16} color={palette.textMuted} strokeWidth={1.8} />
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  page: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 32 },
  gameTabs: { gap: 8, marginBottom: 16 },
  gameTabsRow: { flexDirection: 'row', gap: 8 },
  gameTabBtn: {
    flex: 1,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: RADII.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameTabText: { fontFamily: 'Inter_Medium', fontSize: 13 },
  formCard: { borderWidth: 1, borderRadius: RADII.lg, padding: 16, gap: 14 },
  fieldGroup: { gap: 6 },
  fieldLabel: { fontFamily: 'Inter_Medium', fontSize: 13 },
  textArea: { minHeight: 84, height: undefined, paddingVertical: 12, lineHeight: 22 },
  spicyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 },
  spicyLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  fieldError: { fontFamily: 'Inter_Medium', fontSize: 13 },
  listSection: { marginTop: 24 },
  cardRowText: { flex: 1, gap: 2 },
  subRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  rowSub: { fontFamily: 'Inter_Regular', fontSize: 13 },
});
