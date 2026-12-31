import { Button, CardCounter, TopBar } from '@/components/UI';
import { GAME_COLORS, RADII } from '@/constants/Colors';
import { useGame } from '@/contexts/GameContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NeverHaveIEverScreen() {
  const { palette } = useTheme();
  const { nhieDeck, nhieIndex, nhieFinished, nhieNext, nhiePrev, restartNhie } = useGame();
  const currentCard = nhieDeck[nhieIndex];
  const [translateX] = useState(() => new Animated.Value(0));

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
        onPanResponderMove: (_, gesture) => translateX.setValue(gesture.dx * 0.45),
        onPanResponderRelease: (_, gesture) => {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true, bounciness: 6 }).start();
          if (gesture.dx < -48) nhieNext();
          else if (gesture.dx > 48) nhiePrev();
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
        },
      }),
    [nhieNext, nhiePrev, translateX]
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: palette.canvas }]}>
      <TopBar
        backLabel="Games"
        title="Never Have I Ever"
        onBack={() => router.back()}
        right={
          !nhieFinished && nhieDeck.length > 0 ? (
            <CardCounter index={nhieIndex} total={nhieDeck.length} isSpicy={currentCard?.isSpicy} />
          ) : undefined
        }
      />

      <View style={styles.page}>
        {nhieFinished ? (
          <>
            <View style={styles.stage}>
              <View style={[styles.card, styles.finishedCard]}>
                <Text style={styles.cardText}>You finished all {nhieDeck.length} cards.</Text>
              </View>
            </View>
            <Button label="Play again" onPress={restartNhie} />
          </>
        ) : (
          <>
            <View style={styles.stage}>
              <View style={styles.stack}>
                <View style={styles.layer2} />
                <View style={styles.layer1} />
                <Animated.View {...panResponder.panHandlers} style={[styles.card, { transform: [{ translateX }] }]}>
                  <Text style={styles.quietCustomNote}> </Text>
                  <Text style={styles.cardText}>{currentCard?.text ?? ''}</Text>
                  <Text style={styles.quietCustomNote}>{currentCard?.isCustom ? 'Custom' : ' '}</Text>
                </Animated.View>
              </View>
            </View>

            <View style={styles.actionRow2}>
              <Button variant="secondary" label="Previous" disabled={nhieIndex === 0} onPress={nhiePrev} style={styles.flex1} />
              <Button label="Next" onPress={nhieNext} style={styles.flex1} />
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex1: { flex: 1 },
  page: { flex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  stage: { flex: 1, paddingTop: 4, paddingBottom: 24 },
  stack: { flex: 1, position: 'relative', paddingBottom: 18 },
  layer2: { position: 'absolute', left: 20, right: 20, bottom: 0, height: 40, borderRadius: RADII.card, backgroundColor: GAME_COLORS.marigoldLayer2 },
  layer1: { position: 'absolute', left: 10, right: 10, bottom: 9, height: 40, borderRadius: RADII.card, backgroundColor: GAME_COLORS.marigoldLayer1 },
  card: { flex: 1, width: '100%', minHeight: 300, borderRadius: RADII.card, backgroundColor: GAME_COLORS.marigold, paddingVertical: 28, paddingHorizontal: 24, justifyContent: 'space-between', alignItems: 'center', zIndex: 2 },
  finishedCard: { justifyContent: 'center' },
  cardText: { fontFamily: 'Inter_Medium', fontSize: 22, lineHeight: 32, letterSpacing: -0.22, color: GAME_COLORS.marigoldInk, textAlign: 'center' },
  quietCustomNote: { fontFamily: 'Inter_Medium', fontSize: 13, color: 'rgba(28, 25, 23, 0.72)', minHeight: 18 },
  actionRow2: { flexDirection: 'row', gap: 12 },
});