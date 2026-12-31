import { Card, drawRandomCard } from '@/constants/Cards';
import { usePeople } from '@/contexts/PeopleContext';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height: screenHeight } = Dimensions.get('window');

type CardGameScreenProps = {
  title: string;
  promptSuffix: string;
  cards: Card[];
};

type GameCardItem = {
  id: number;
  playerIndex: number;
  question: Card;
};

export default function CardGameScreen({ title, promptSuffix, cards }: CardGameScreenProps) {
  const { people } = usePeople();
  const { colors } = useTheme();
  const [gameCards, setGameCards] = useState<GameCardItem[]>(() => [
    { id: 0, playerIndex: 0, question: drawRandomCard(cards) },
  ]);
  const [contentHeight, setContentHeight] = useState(screenHeight - 100);

  const loadMoreCards = () => {
    if (people.length === 0 || gameCards.length === 0) return;
    const lastCard = gameCards[gameCards.length - 1];
    const nextPlayerIndex = (lastCard.playerIndex + 1) % people.length;
    const nextCard: GameCardItem = {
      id: gameCards.length,
      playerIndex: nextPlayerIndex,
      question: drawRandomCard(cards, lastCard.question.id),
    };
    setGameCards((prev) => [...prev, nextCard]);
  };

  const renderGame = ({ item }: { item: GameCardItem }) => {
    const player = people[item.playerIndex];
    if (!player) {
      return <View style={[styles.gameArea, { height: contentHeight }]} />;
    }

    return (
      <View style={[styles.gameArea, { height: contentHeight }]}>
        <View style={styles.playerQuestionSection}>
          <View style={styles.currentPlayerCard}>
            <Text
              style={[
                styles.currentPlayerName,
                {
                  color: player.sex === 'male' ? '#007BFF' : '#E0218A',
                  backgroundColor:
                    player.sex === 'male' ? 'rgba(0, 123, 255, 0.1)' : 'rgba(224, 33, 138, 0.1)',
                },
              ]}
            >
              {player.name}, {promptSuffix}
            </Text>
          </View>
          <View style={styles.questionContainer}>
            <Text style={[styles.questionText, { color: colors.primaryAccent }]}>
              {item.question.description}
            </Text>
          </View>
          <Text style={[styles.swipeHint, { color: colors.primaryAccent }]}>
            Swipe for next player
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.gradientAccentStart, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.primaryAccent} />
        </Pressable>
        <Text style={[styles.title, { color: colors.primaryAccent }]}>{title}</Text>
      </View>

      <View
        style={styles.content}
        onLayout={(event) => setContentHeight(event.nativeEvent.layout.height)}
      >
        <FlatList
          data={gameCards}
          renderItem={renderGame}
          keyExtractor={(item) => item.id.toString()}
          pagingEnabled={true}
          showsVerticalScrollIndicator={false}
          onEndReached={loadMoreCards}
          onEndReachedThreshold={0.5}
          getItemLayout={(_, index) => ({
            length: contentHeight,
            offset: contentHeight * index,
            index,
          })}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
  backButton: {
    marginRight: 15,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter_Bold',
  },
  content: {
    flex: 1,
  },
  gameArea: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerQuestionSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentPlayerCard: {
    padding: 20,
    borderRadius: 10,
  },
  currentPlayerName: {
    fontSize: 28,
    padding: 10,
    borderRadius: 10,
    fontFamily: 'Inter_Bold',
    textAlign: 'center',
  },
  questionContainer: {
    padding: 10,
  },
  questionText: {
    fontSize: 32,
    fontFamily: 'Inter_SemiBold',
    textAlign: 'center',
  },
  swipeHint: {
    fontSize: 14,
    fontFamily: 'Inter_Regular',
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.3,
  },
});
