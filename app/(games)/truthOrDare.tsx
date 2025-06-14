import { dareCards, truthCards } from '@/constants/Cards';
import { Colors } from '@/constants/Colors';
import React, { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const TruthOrDare = () => {
  const [selectedType, setSelectedType] = useState<'truth' | 'dare' | null>(null);

  const drawCard = () => {
    const cards = selectedType === 'truth' ? truthCards : dareCards;
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
  }

  return (
    <SafeAreaView style={styles.container} className='items-center justify-center'>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>User, select your fate</Text>
        <View>
          <Pressable style={styles.truthButton} onPress={() => setSelectedType('truth')}>
            <Text style={styles.buttonText}>Truth</Text>
          </Pressable>
          <Pressable style={styles.dareButton} onPress={() => setSelectedType('dare')}>
            <Text style={styles.buttonText}>Dare</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default TruthOrDare

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'red',
    padding: 30,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter_Regular',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  truthButton: {
    backgroundColor: Colors.darkPrimaryBlue,
    padding: 10,
    borderRadius: 5,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dareButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    margin: 20,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontFamily: 'Inter_Regular',
    fontWeight: 'bold',
  },
});