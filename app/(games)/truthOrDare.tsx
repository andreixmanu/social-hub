import { Card, dareCards, truthCards } from '@/constants/Cards';
import { usePeople } from '@/contexts/PeopleContext';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View, ViewToken } from 'react-native';

const { height: screenHeight } = Dimensions.get('window');

const viewabilityConfig = { itemVisiblePercentThreshold: 80 };

const TruthOrDare = () => {
  const { colors } = useTheme();
  const [selectedType, setSelectedType] = useState<'truth' | 'dare'>('truth');
  const { people } = usePeople()
  const [gameCards, setGameCards] = useState([{ id: 0, playerIndex: 0, type: 'truth' as 'truth' | 'dare', question: null as Card | null }]); // Initialize with first card
  const [contentHeight, setContentHeight] = useState(screenHeight - 100); // Initial estimate
  const [cardDrawn, setCardDrawn] = useState(false);
  
  const onViewableItemsChanged = React.useRef(
    ({ viewableItems }: { viewableItems: ViewToken[]; changed: ViewToken[] }) => {
      if (viewableItems.length) {
        const currentItem = viewableItems[0].item as (typeof gameCards)[0];
        // a new card is on the screen → reset to "not drawn" if it has a question
        // if not, it means it's a fresh card and we need to choose.
        setCardDrawn(currentItem.question === null);
      }
    }
  ).current;

  useEffect(() => {
    // Initialize first card with a question when people are loaded
    if (people.length > 0 && gameCards[0].playerIndex === 0 && gameCards.length === 1 && gameCards[0].question === null) {
      const firstCard = generateGameCard(0, 0);
      setGameCards([firstCard]);
    }
  }, [people, gameCards])

  const drawCard = (type: 'truth' | 'dare') => {
    const cards = type === 'truth' ? truthCards : dareCards;
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
  }

  const generateGameCard = (id: number, playerIndex: number) => {
    return { id, playerIndex, type: 'truth' as 'truth' | 'dare', question: null as Card | null };
  }

  const handleChoice = (type: 'truth' | 'dare', cardId: number) => {
    const newQuestion = drawCard(type);
    setGameCards((currentGameCards) =>
      currentGameCards.map((card) => {
        if (card.id === cardId) {
          return { ...card, type: type, question: newQuestion };
        }
        return card;
      })
    );
    setCardDrawn(false);
  };

  const loadMoreCards = () => {
    if (people.length === 0) return;
    const nextPlayerIndex = (gameCards[gameCards.length - 1].playerIndex + 1) % people.length;
    const newCard = generateGameCard(gameCards.length, nextPlayerIndex);
    setGameCards([...gameCards, newCard]);
  }

  const renderGameCard = ({ item }: { item: { id: number, playerIndex: number, type: 'truth' | 'dare', question: Card | null } }) => {
    const player = people[item.playerIndex];
    
    if (!player) {
      return (
        <View style={[styles.gameArea, { height: contentHeight }]}>
          <Text>Loading player...</Text>
        </View>
      );
    }
    
    return (
      <View style={[styles.gameArea, { height: contentHeight }]}>
        <View style={styles.playerQuestionSection}>
          <View style={styles.currentPlayerCard}>
            <Text style={[styles.currentPlayerName, { color: player.sex === "male" ? "#007BFF" : "#E0218A" }]}>
              {player.name}
            </Text>
          </View>

          {cardDrawn || !item.question ? (
            <View style={styles.buttonsContainer}>
              <Pressable
                style={styles.truthButton}
                onPress={() => {
                  handleChoice('truth', item.id);
                }}
              >
                <Text style={styles.buttonText}>Truth</Text>
              </Pressable>
              <Text style={[styles.orText, { color: colors.primaryAccent }]}> or </Text>
              <Pressable
                style={styles.dareButton}
                onPress={() => {
                  handleChoice('dare', item.id);
                }}
              >
                <Text style={styles.buttonText}>Dare</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.typeIndicator}>
              <View style={styles.questionContainer}>
                {item.question && <Text style={[styles.questionText, { color: item.type === 'truth' ? '#007BFF' : '#E0218A' }]}>{item.question.description}</Text>}
              </View>

              <Text style={[styles.swipeHint, { color: colors.primaryAccent, opacity: 0.3 }]}>Swipe for next player</Text>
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
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.primaryAccent} />
        </Pressable>
        <Text style={[styles.title, { color: colors.primaryAccent }]}>Truth or Dare</Text>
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
          renderItem={renderGameCard}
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
          onViewableItemsChanged={onViewableItemsChanged}
        />
      </View>
    </SafeAreaView>
  )
}

export default TruthOrDare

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
  playerCard: {
    padding: 10,
    borderRadius: 5,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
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
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 5,
    margin: 20,
  },
  playButtonText: {
    fontSize: 20,
    fontFamily: 'Inter_Regular',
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
  },
});