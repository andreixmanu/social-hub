import { Card, neverHaveIEverCards } from '@/constants/Cards'
import { usePeople } from '@/contexts/PeopleContext'
import { useTheme } from '@/contexts/ThemeContext'
import { router } from 'expo-router'
import { ArrowLeft, CircleArrowRight } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const NeverHaveIEver = () => {
  const { people, currentPlayer, setCurrentPlayer } = usePeople()
  const [currentQuestion, setCurrentQuestion] = useState<Card | null>(null)
  const { colors } = useTheme();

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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.primaryAccent} />
        </Pressable>
        <Text style={[styles.title, { color: colors.primaryAccent }]}>Never Have I Ever</Text>
      </View>

      <View style={styles.content}>
          <View style={styles.gameArea}>
            {currentPlayer && currentQuestion && (
              <View style={styles.playerQuestionSection}>
                <View style={ styles.currentPlayerCard }>
                  <Text style={[styles.currentPlayerName, { color: currentPlayer.sex === "male" ? "#007BFF" : "#E0218A" }]}>{currentPlayer.name}</Text>
                </View>
                <Text style={[styles.questionText, { color: colors.text }]}>{currentQuestion.description}</Text>
              </View>
            )}
            <Pressable style={[styles.playButton, { backgroundColor: colors.primaryAccent }]} onPress={nextQuestion}>
              <Text style={[styles.playButtonText, { color: colors.background }]}>
                {currentPlayer ? 'Next Player' : 'Start Game'}
              </Text>
                <CircleArrowRight size={24} color={colors.background} />
            </Pressable>
          </View>
      </View>
    </SafeAreaView>
  )
}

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
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter_Regular',
    opacity: 0.7,
  },
  gameArea: {
    flex: 1,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter_Medium',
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
  },
  playButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_SemiBold',
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Inter_SemiBold',
    textAlign: 'center',
    lineHeight: 28,
  },
})

export default NeverHaveIEver