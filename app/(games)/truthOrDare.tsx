import { Card, dareCards, truthCards } from '@/constants/Cards';
import { usePeople } from '@/contexts/PeopleContext';
import { useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const TruthOrDare = () => {
  const [selectedType, setSelectedType] = useState<'truth' | 'dare'>('truth');
  const { colors } = useTheme();
  const { people, currentPlayer, setCurrentPlayer } = usePeople()
  const [currentQuestion, setCurrentQuestion] = useState<Card | null>(null)

  useEffect(() => {
    if (people.length > 0) {
      const player = people[0]
      setCurrentPlayer(player)
    }
  }, [people, setCurrentPlayer])

  const nextQuestion = () => {
    const question = drawCard()
    const player = getNextPlayer()
    setCurrentPlayer(player)
    setCurrentQuestion(question)
  }

  const getNextPlayer = () => {
    if (currentPlayer === null) {
      return people[0];
    }

    const currentIndex = people.findIndex(person => person.name === currentPlayer.name);
    const nextIndex = (currentIndex + 1) % people.length;
    return people[nextIndex];
  }

  const drawCard = () => {
    const cards = selectedType === 'truth' ? truthCards : dareCards;
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} className='items-center justify-center'>
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.primaryAccent} />
        </Pressable>
        <Text style={[styles.title, { color: colors.primaryAccent }]}>Truth or Dare</Text>
      </View>

      {/* Content */}
        <FlatList 
        style={styles.content} 
        contentContainerStyle={{ 
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center', 
          padding: 20,
        }}
        data={people}
        renderItem={({ item }) => (
        <View style={styles.gameArea}>
          <View style={styles.playerQuestionSection}>
            <View style={styles.currentPlayerCard}>
              {currentPlayer && (
                <Text style={[styles.currentPlayerName, { color: currentPlayer.sex === "male" ? "#007BFF" : "#E0218A" }]}>{currentPlayer.name}</Text>
              )}
            </View>
            <View style={styles.buttonsContainer}>
              <Pressable style={styles.truthButton}>
                <Text>Truth</Text>
              </Pressable>
              <Text> or </Text>
              <Pressable style={styles.dareButton}>
                <Text>Dare</Text>
              </Pressable>
            </View>
            <View style={styles.questionContainer}>
              {currentQuestion && (
                <Text style={[styles.questionText, { color: colors.text }]}>{currentQuestion.description}</Text>
              )}
            </View>
          </View>
        </View>
        )}
      />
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
    borderWidth: 1,
    borderColor: 'red',
  },
  truthButton: {
    padding: 10,
    borderRadius: 5,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007BFF',
  },
  dareButton: {
    padding: 10,
    borderRadius: 5,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0218A',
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
    borderWidth: 1,
    borderColor: 'blue',
    width: '100%',
  },
  gameArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'green',
    width: '100%',
  },
  playerQuestionSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'green',
    width: '100%',
  },
  currentPlayerCard: {
    padding: 10,
    borderRadius: 5,
  },
  currentPlayerName: {
    fontSize: 20,
    fontFamily: 'Inter_Bold',
  },
  questionContainer: {
    padding: 10,
    borderRadius: 5,
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Inter_Regular',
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
});