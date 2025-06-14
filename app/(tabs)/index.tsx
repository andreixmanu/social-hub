import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { Play, User, Users } from "lucide-react-native";
import { useState } from "react";
import { Dimensions, Image, ImageSourcePropType, LayoutChangeEvent, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth } = Dimensions.get('window');

const HORIZONTAL_PADDING = 20;
const CARD_MARGIN_HORIZONTAL = 40;

type CardProps = {
  title: string;
  image: ImageSourcePropType;
  description: string;
  onLayout?: (event: LayoutChangeEvent) => void;
};

const Card = ({ title, image, description, onLayout }: CardProps) => {
  const handlePress = () => {
    switch (title) {
      case "Truth or Dare":
        router.push("/(games)/truthOrDare");
        break;
      case "Never Have I Ever":
        router.push("/(games)/neverHaveIEver");
        break;
      case "Would You Rather":
        router.push("/(games)/wouldYouRather");
        break;
    }
  };

  return (
    <View style={styles.card} onLayout={onLayout}>
      <Image source={image} style={styles.card_image} resizeMode="contain" />
      <Text style={styles.card_title}>{title}</Text>
      <Text style={styles.card_description}>{description}</Text>
      <Pressable style={styles.card_button} onPress={handlePress}>
        <Play size={20} color={Colors.lightBackground} />
        <Text style={styles.card_button_text}>Play</Text>
      </Pressable>
    </View>
  );
};

export default function Index() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [people, setPeople] = useState<string[]>([]);
  const [newPerson, setNewPerson] = useState('');

  const handleCardLayout = (event: LayoutChangeEvent) => {
    //const { width, height } = event.nativeEvent.layout;
    //console.log('Card dimensions:', { width, height });
  };

  const addPerson = () => {
    if (newPerson.trim()) {
      setPeople([...people, newPerson.trim()]);
      setNewPerson('');
    }
  };

  const removePerson = (index: number) => {
    setPeople(people.filter((_, i) => i !== index));
  };

  const cards = [
    { 
      title: "Truth or Dare",
      image: require('@/assets/images/truth-or-dare.png'),
      description: "A game of truth or dare. If you choose truth, you will have to answer a question. If you choose dare, you will have to do something."
    },
    { 
      title: "Never Have I Ever",
      image: require('@/assets/images/never-have-i-ever.png'),
      description: "A game of never have I ever. If you choose never have I ever, you will have to answer a question."
    },
    { 
      title: "Would You Rather",
      image: require('@/assets/images/would-you-rather.png'),
      description: "A game of would you rather. If you choose would you rather, you will have to answer a question."
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {cards.map((card, index) => (
          <Card 
            key={index}
            title={card.title}
            image={card.image}
            description={card.description}
            onLayout={handleCardLayout}
          />
        ))}
      </ScrollView>
      <Pressable 
        style={styles.create_group_button}
        onPress={() => setIsModalVisible(true)}
      >
        <Users size={20} color={Colors.lightBackground} />
        <Text style={styles.create_group_button_text}>Create Group</Text>
      </Pressable>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        statusBarTranslucent={true}
      >
        <Pressable 
          style={styles.modalContainer} 
          onPress={() => setIsModalVisible(false)}
        >
          <Pressable 
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={styles.modalTitle}>Add People to Group</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={newPerson}
                onChangeText={setNewPerson}
                placeholder="Enter name"
                placeholderTextColor={Colors.darkPrimaryBlue}
              />
              <Pressable style={styles.addButton} onPress={addPerson}>
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.peopleList}>
              {people.map((person, index) => (
                <View key={index} style={styles.personGeneral}>
                  <View style={styles.personItem}>
                    <User size={20} color={Colors.darkPrimaryBlue} />
                    <Text style={styles.personText}>{person}</Text>
                  </View>
                  <Pressable onPress={() => removePerson(index)}>
                    <Text style={styles.removeText}>×</Text>
                  </Pressable>
                </View>
              ))}
            </ScrollView>

            <Pressable 
              style={styles.startButton} 
              onPress={() => setIsModalVisible(false)}
            >
              <Text style={styles.buttonText}>Ready</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
    fontFamily: "Inter_Regular",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 20,
  },
  scrollView: {
    height: "100%",
  },
  scrollViewContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingRight: HORIZONTAL_PADDING + CARD_MARGIN_HORIZONTAL + 20,
    alignItems: "center",
  },
  card: {
    backgroundColor: Colors.lightCardBackground,
    padding: 20,
    shadowColor: Colors.darkPrimaryBlue,
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
    borderRadius: 15,
    width: screenWidth - (HORIZONTAL_PADDING * 2),
    height: '75%',
    marginRight: CARD_MARGIN_HORIZONTAL,
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 10,
  },
  card_title: {
    fontSize: 28,
    fontFamily: "Inter_SemiBold",
    color: Colors.darkPrimaryBlue,
    marginBottom: 10,
  },
  card_image: {
    width: '100%',
    height: '50%',
    borderRadius: 10,
  },
  card_description: {
    fontSize: 16,
    fontFamily: "Inter_Regular",
    color: Colors.darkPrimaryBlue,
    marginBottom: 10,
  },
  card_button: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: Colors.darkPrimaryBlue,
    padding: 10,
    borderRadius: 10,
    width: '100%',
    height: '12%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
  },
  card_button_text: {
    color: Colors.lightBackground,
    fontSize: 16,
    fontFamily: "Inter_SemiBold",
  },
  create_group_button: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: Colors.darkPrimaryBlue,
    padding: 10,
    borderRadius: 10,
    width: '80%',
    height: '8%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  create_group_button_text: {
    color: Colors.lightBackground,
    fontSize: 16,
    fontFamily: "Inter_SemiBold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: Colors.lightBackground,
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: 'Inter_Bold',
    color: Colors.darkPrimaryBlue,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.darkPrimaryBlue,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    color: Colors.darkPrimaryBlue,
  },
  addButton: {
    backgroundColor: Colors.darkPrimaryBlue,
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  peopleList: {
    maxHeight: 300,
  },
  personItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  personGeneral: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.lightCardBackground,
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  personText: {
    fontSize: 16,
    fontFamily: 'Inter_Regular',
    color: Colors.darkPrimaryBlue,
  },
  removeText: {
    fontSize: 24,
    color: 'red',
    paddingHorizontal: 10,
  },
  startButton: {
    backgroundColor: Colors.darkPrimaryBlue,
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Inter_SemiBold',
  },
});