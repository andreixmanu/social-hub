import { Card, neverHaveIEverCards } from '@/constants/Cards'
import { usePeople } from '@/contexts/PeopleContext'
import { useTheme } from '@/contexts/ThemeContext'
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import { ArrowLeft } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import { Dimensions, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const { height: screenHeight } = Dimensions.get('window');

const viewabilityConfig = { itemVisiblePercentThreshold: 80 };

const drawCard = () => {
  const randomIndex = Math.floor(Math.random() * neverHaveIEverCards.length);
  return neverHaveIEverCards[randomIndex];
};

const generateGameCard = (id: number, playerIndex: number) => {
  const question = drawCard();
  return { id, playerIndex, type: 'neverHaveIEver' as const, question };
};

const NeverHaveIEver = () => {
  const { people, currentPlayer, setCurrentPlayer } = usePeople()
  const [currentQuestion, setCurrentQuestion] = useState<Card | null>(null)
  const { colors } = useTheme();
  const [gameCards, setGameCards] = useState(() => {
    if (people.length > 0) {
      return [generateGameCard(0, 0)];
    }
    return [];
  });
  const [contentHeight, setContentHeight] = useState(screenHeight - 100); // Initial estimate

  const getNextPlayer = () => {
    if (currentPlayer === null) {
      return people[0];
    }

    const currentIndex = people.findIndex(person => person.name === currentPlayer.name);
    const nextIndex = (currentIndex + 1) % people.length;
    return people[nextIndex];
  }

  const loadMoreCards = () => {
    if (people.length === 0) return;
    const nextPlayerIndex = (gameCards[gameCards.length - 1].playerIndex + 1) % people.length;
    const newCard = generateGameCard(gameCards.length, nextPlayerIndex);
    setGameCards([...gameCards, newCard]);
  }

  // Auto-start the game when component loads
  useEffect(() => {
    if (people.length > 0) {
      const player = people[0]
      setCurrentPlayer(player)
      const question = neverHaveIEverCards[Math.floor(Math.random() * neverHaveIEverCards.length)]
      setCurrentQuestion(question)
    }
  }, [people, setCurrentPlayer])


  const renderGame = ({ item }: { item: { id: number, playerIndex: number, type: 'neverHaveIEver', question: Card | null } }) => {
    const player = people[item.playerIndex];

    if (!player) {
      return <View style={[styles.gameArea, { height: contentHeight }]} />;
    }
    
    return (
      <View style={[styles.gameArea, { height: contentHeight }]}>
        <View style={styles.playerQuestionSection}>
          <View style={styles.currentPlayerCard}>
            <Text style={[
              styles.currentPlayerName, 
              { color: player.sex === "male" ? "#007BFF" : "#E0218A" },
              { backgroundColor: player.sex === "male" ? 'rgba(0, 123, 255, 0.1)' : 'rgba(224, 33, 138, 0.1)' },
              ]}>{player.name}, have you ever</Text>
          </View>
          <View style={styles.questionContainer}>
            
            <Text style={[styles.questionText, { color: colors.primaryAccent }]}>{item.question?.description}</Text>
          </View>
          <Text style={[styles.swipeHint, { color: colors.primaryAccent, opacity: 0.3 }]}>Swipe for next player</Text>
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
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.primaryAccent} />
        </Pressable>
        <Text style={[styles.title, { color: colors.primaryAccent }]}>Never Have I Ever</Text>
      </View>

      {/* Content */}
      <View 
        style={styles.content}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setContentHeight(height);
        }}
      >
        <FlatList 
          data={gameCards}
          renderItem={renderGame}
          keyExtractor={(item) => item.id.toString()}
          pagingEnabled={true}
          showsVerticalScrollIndicator={false}
          onEndReached={loadMoreCards}
          onEndReachedThreshold={0.5}
          getItemLayout={(data, index) => ({
            length: contentHeight,
            offset: contentHeight * index,
            index,
          })}
          viewabilityConfig={viewabilityConfig}
        />
      </View>
    </SafeAreaView>
  )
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
    flex: 1,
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
  },
});
export default NeverHaveIEver