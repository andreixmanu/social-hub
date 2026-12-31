import { Card, dareCards, drawRandomCard, truthCards } from '@/constants/Cards';
import { usePeople } from '@/contexts/PeopleContext';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height: screenHeight } = Dimensions.get('window');

type TruthOrDareCard = {
  id: number;
  playerIndex: number;
  type: 'truth' | 'dare';
  question: Card | null;
};

const generateGameCard = (id: number, playerIndex: number): TruthOrDareCard => ({
  id,
  playerIndex,
  type: 'truth',
  question: null,
});

const TruthOrDare = () => {
  const { colors } = useTheme();
  const { people } = usePeople();
  const [gameCards, setGameCards] = useState<TruthOrDareCard[]>([generateGameCard(0, 0)]);
  const [contentHeight, setContentHeight] = useState(screenHeight - 100);

  const handleChoice = (type: 'truth' | 'dare', cardId: number) => {
    const cards = type === 'truth' ? truthCards : dareCards;
    setGameCards((currentGameCards) => {
      const lastDrawnId = [...currentGameCards]
        .reverse()
        .find((c) => c.type === type && c.question !== null)?.question?.id;
      const newQuestion = drawRandomCard(cards, lastDrawnId);
      return currentGameCards.map((card) =>
        card.id === cardId ? { ...card, type, question: newQuestion } : card
      );
    });
  };

  const loadMoreCards = () => {
    if (people.length === 0 || gameCards.length === 0) return;
    const nextPlayerIndex = (gameCards[gameCards.length - 1].playerIndex + 1) % people.length;
    setGameCards((prev) => [...prev, generateGameCard(prev.length, nextPlayerIndex)]);
  };

  const renderGameCard = ({ item }: { item: TruthOrDareCard }) => {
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
              {player.name}
            </Text>
          </View>
          {!item.question ? (
            <View style={styles.buttonsContainer}>
              <Pressable style={styles.truthButton} onPress={() => handleChoice('truth', item.id)}>
                <Text style={styles.buttonText}>Truth</Text>
              </Pressable>
              <Text style={[styles.orText, { color: colors.primaryAccent }]}> or </Text>
              <Pressable style={styles.dareButton} onPress={() => handleChoice('dare', item.id)}>
                <Text style={styles.buttonText}>Dare</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.typeIndicator}>
              <View style={styles.questionContainer}>
                <Text
                  style={[
                    styles.questionText,
                    { color: item.type === 'truth' ? '#007BFF' : '#E0218A' },
                  ]}
                >
                  {item.question.description}
                </Text>
              </View>
              <Text style={[styles.swipeHint, { color: colors.primaryAccent }]}>
                Swipe for next player
              </Text>
            </View>
          )}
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
        <Text style={[styles.title, { color: colors.primaryAccent }]}>Truth or Dare</Text>
      </View>

      <View
        style={styles.content}
        onLayout={(event) => setContentHeight(event.nativeEvent.layout.height)}
      >
        <FlatList
          data={gameCards}
          renderItem={renderGameCard}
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
};

export default TruthOrDare;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  truthButton: {
    padding: 10,
    borderRadius: 10,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007BFF',
    width: '35%',
  },
  dareButton: {
    padding: 10,
    borderRadius: 10,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0218A',
    width: '35%',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontFamily: 'Inter_Regular',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    width: '100%',
  },
  gameArea: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  playerQuestionSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  currentPlayerCard: {
    padding: 10,
    borderRadius: 5,
  },
  currentPlayerName: {
    padding: 10,
    borderRadius: 10,
    fontSize: 32,
    fontFamily: 'Inter_Bold',
  },
  questionContainer: {
    padding: 10,
    borderRadius: 5,
    width: '80%',
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Inter_SemiBold',
    textAlign: 'center',
  },
  orText: {
    fontSize: 20,
    fontFamily: 'Inter_Bold',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  typeIndicator: {
    margin: 10,
    alignItems: 'center',
  },
  swipeHint: {
    fontSize: 14,
    fontFamily: 'Inter_Regular',
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.3,
  },
});