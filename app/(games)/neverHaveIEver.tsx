import { Card, neverHaveIEverCards } from '@/constants/Cards'
import { Colors } from '@/constants/Colors'
import { usePeople } from '@/contexts/PeopleContext'
import { router } from 'expo-router'
import { ArrowLeft, CircleArrowRight } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const NeverHaveIEver = () => {
  const { people, currentPlayer, setCurrentPlayer } = usePeople()
  const [currentQuestion, setCurrentQuestion] = useState<Card | null>(null)
  
  const getNextPlayer = () => {
    if (currentPlayer === null) {
      return people[0];
    }

    const currentIndex = people.findIndex(person => person.name === currentPlayer.name);
    const nextIndex = (currentIndex + 1) % people.length;
    return people[nextIndex];
  }

  const nextQuestion = () => {
    const question = neverHaveIEverCards[Math.floor(Math.random() * neverHaveIEverCards.length)]
    const player = getNextPlayer()
    setCurrentPlayer(player)
    setCurrentQuestion(question)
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.primaryBlue} />
        </Pressable>
        <Text style={styles.title}>Never Have I Ever</Text>
      </View>

      <View style={styles.content}>
          <View style={styles.gameArea}>
            {currentPlayer && currentQuestion && (
              <View style={styles.playerQuestionSection}>
                <View style={ styles.currentPlayerCard }>
                  <Text style={styles.currentPlayerName}>{currentPlayer.name}</Text>
                </View>
                <Text style={styles.questionText}>{currentQuestion.description}</Text>
              </View>
            )}
            <Pressable style={styles.playButton} onPress={nextQuestion}>
              <Text style={styles.playButtonText}>
                {currentPlayer ? 'Next Player' : 'Start Game'}
              </Text>
              <CircleArrowRight size={24} color={Colors.lightBackground} />
            </Pressable>
          </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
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
    color: Colors.primaryBlue,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Inter_Medium',
    color: Colors.primaryBlue,
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter_Regular',
    color: Colors.primaryBlue,
    opacity: 0.7,
  },
  gameArea: {
    flex: 1,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter_Medium',
    color: Colors.primaryBlue,
    marginBottom: 20,
  },
  peopleList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },
  personCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  personName: {
    color: Colors.lightBackground,
    fontFamily: 'Inter_Medium',
    fontSize: 14,
  },
  playerQuestionSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  currentPlayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 30,
  },
  currentPlayerName: {
    color: Colors.primaryBlue,
    fontFamily: 'Inter_SemiBold',
    fontSize: 24,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 10,
    marginTop: 'auto',
    width: '100%',
    backgroundColor: Colors.primaryBlue,
  },
  playButtonText: {
    color: Colors.lightBackground,
    fontSize: 16,
    fontFamily: 'Inter_SemiBold',
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Inter_SemiBold',
    color: Colors.primaryBlue,
    textAlign: 'center',
    lineHeight: 28,
  },
})

export default NeverHaveIEver