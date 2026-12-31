import { AvatarDot, Button, uiStyles } from '@/components/UI';
import { GAME_COLORS } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { X } from 'lucide-react-native';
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

export default function PlayersScreen() {
  const { palette } = useTheme();
  const { people, addPerson, removePerson, shufflePeople } = useGame();

  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const count = people.length;

  const handleAdd = () => {
    const result = addPerson(nameInput);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    setNameInput('');
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.screenHeader}>
            <Text style={[styles.screenTitle, { color: palette.text }]}>Players</Text>
            <Text style={[styles.headerCount, { color: palette.textMuted }]}>
              {count === 1 ? '1 player' : `${count} players`}
            </Text>
          </View>

          <View style={styles.inputRow}>
            <TextInput
              value={nameInput}
              onChangeText={(text) => {
                setNameInput(text);
                if (error) setError('');
              }}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onSubmitEditing={handleAdd}
              returnKeyType="done"
              maxLength={24}
              placeholder="Player name"
              placeholderTextColor={palette.textMuted}
              accessibilityLabel="Player name"
              style={[
                uiStyles.textInput,
                styles.flex1,
                {
                  backgroundColor: palette.surface,
                  borderColor: isFocused ? GAME_COLORS.cobalt : palette.hairline,
                  color: palette.text,
                },
              ]}
            />
            <Button label="Add" onPress={handleAdd} />
          </View>

          {error.length > 0 && (
            <Text style={[styles.fieldError, { color: GAME_COLORS.coral }]} accessibilityRole="alert">
              {error}
            </Text>
          )}

          {count === 0 ? (
            <View style={[uiStyles.emptyState, styles.mt20, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
              <Text style={[uiStyles.emptyText, { color: palette.textMuted }]}>No players yet.</Text>
            </View>
          ) : (
            <View style={[uiStyles.groupedSurface, styles.mt20, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
              {people.map((person, index) => (
                <View key={person.id} style={[uiStyles.listRow, index > 0 && { borderTopWidth: 1, borderTopColor: palette.hairline }]}>
                  <View style={styles.rowLeft}>
                    <AvatarDot name={person.name} color={person.color} />
                    <Text style={[uiStyles.rowTitle, styles.flexShrink, { color: palette.text }]} numberOfLines={1}>
                      {person.name}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => removePerson(person.id)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${person.name}`}
                    style={({ pressed }) => [uiStyles.iconActionBtn, pressed && { backgroundColor: palette.surfaceAlt }]}
                  >
                    <X size={16} color={palette.textMuted} strokeWidth={2} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}

          {count >= 2 && (
            <View style={styles.mt16}>
              <Button variant="secondary" label="Shuffle order" onPress={shufflePeople} />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex1: { flex: 1 },
  flexShrink: { flexShrink: 1 },
  mt16: { marginTop: 16 },
  mt20: { marginTop: 20 },
  page: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 32 },
  screenHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 },
  screenTitle: { fontFamily: 'Inter_SemiBold', fontSize: 24, lineHeight: 29, letterSpacing: -0.48 },
  headerCount: { fontFamily: 'Inter_Medium', fontSize: 13, fontVariant: ['tabular-nums'] },
  inputRow: { flexDirection: 'row', gap: 8 },
  fieldError: { marginTop: 8, marginLeft: 4, fontFamily: 'Inter_Medium', fontSize: 13 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
});
