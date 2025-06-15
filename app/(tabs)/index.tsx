import { Colors } from "@/constants/Colors";
import { Person, usePeople } from "@/contexts/PeopleContext";
import { router } from "expo-router";
import { Mars, Play, User, Users, Venus } from "lucide-react-native";
import { useState } from "react";
import { Alert, Dimensions, Image, ImageSourcePropType, LayoutChangeEvent, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth } = Dimensions.get('window');

const HORIZONTAL_PADDING = 20;
const CARD_MARGIN_HORIZONTAL = 40;

// Person type is now imported from PeopleContext

type CardProps = {
  title: string;
  image: ImageSourcePropType;
  description: string;
  onLayout?: (event: LayoutChangeEvent) => void;
};

// Person creation helper function
const createPerson = (name: string, sex: "male" | "female" = "male"): Person => {
  return {
    name: name.trim(),
    sex: sex,
  };
};

const Card = ({ title, image, description, onLayout }: CardProps) => {
  const { people } = usePeople();

  const handlePress = () => {
    if (people.length === 0) {
      Alert.alert("Error", "Please add at least one person to start the game");
      return;
    }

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
      case "Do you press the button?":
        router.push("/(games)/doYouPressTheButton");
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
  const [newPersonName, setNewPersonName] = useState("");
  const [newPersonSex, setNewPersonSex] = useState<"male" | "female">("male");
  const { people, addPerson, removePerson, clearAllPeople } = usePeople();

  const handleCardLayout = (event: LayoutChangeEvent) => {
    // const { width, height } = event.nativeEvent.layout;
    // console.log('Card dimensions:', { width, height });
  };

  const handleAddPerson = () => {
    if (!newPersonName.trim()) {
      Alert.alert("Error", "Please enter a name");
      return;
    }

    // Check for duplicate names
    const isDuplicate = people.some(person => 
      person.name.toLowerCase() === newPersonName.trim().toLowerCase()
    );

    if (isDuplicate) {
      Alert.alert("Error", "Person with this name already exists");
      return;
    }

    const newPerson = createPerson(newPersonName, newPersonSex);
    addPerson(newPerson);
    setNewPersonName("");
    setNewPersonSex("male"); // Reset to default
  };

  const handleClearAllPeople = () => {
    Alert.alert(
      "Clear All",
      "Are you sure you want to remove all people from the group?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: () => clearAllPeople() }
      ]
    );
  };

  const startGame = () => {
    if (people.length === 0) {
      Alert.alert("Error", "Please add at least one person to start the game");
      return;
    }
    
    setIsModalVisible(false);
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
    { 
      title: "Do you press the button?",
      image: require('@/assets/images/do-you-press-the-button.png'),
      description: "A game of do you press the button? If you choose do you press the button, you will have to answer a question."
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
        <Text style={styles.create_group_button_text}>
          Create Group {people.length > 0 && `(${people.length})`}
        </Text>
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
              <View style={styles.nameInputContainer}>
                <TextInput
                  style={styles.input}
                  value={newPersonName}
                  onChangeText={setNewPersonName}
                  placeholder="Enter name"
                  placeholderTextColor={Colors.primaryBlue}
                  onSubmitEditing={handleAddPerson}
                  returnKeyType="done"
                />
              </View>
              
              <View style={styles.sexSelectorContainer}>
                <Pressable 
                  style={[
                    styles.sexButton, 
                    newPersonSex === "male" && styles.sexButtonSelected
                  ]}
                  onPress={() => setNewPersonSex("male")}
                >
                  <Text style={[
                    styles.sexButtonText,
                    newPersonSex === "male" && styles.sexButtonTextSelected
                  ]}>
                    Male
                  </Text>
                </Pressable>
                <Pressable 
                  style={[
                    styles.sexButton, 
                    newPersonSex === "female" ? styles.femaleSexButtonSelected : styles.femaleSexButton
                  ]}
                  onPress={() => setNewPersonSex("female")}
                >
                  <Text style={[
                    newPersonSex === "female" ? styles.femaleSexButtonTextSelected : styles.femaleSexButtonText
                  ]}>
                    Female
                  </Text>
                </Pressable>
              </View>
              
              <Pressable style={styles.addButton} onPress={handleAddPerson}>
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>
            </View>

            {people.length > 0 && (
              <View style={styles.peopleHeader}>
                <Text style={styles.peopleCountText}>
                  {people.length} {people.length === 1 ? 'person' : 'people'} added
                </Text>
                <Pressable onPress={handleClearAllPeople}>
                  <Text style={styles.clearAllText}>Clear All</Text>
                </Pressable>
              </View>
            )}

            <ScrollView style={styles.peopleList}>
              {people.map((person) => (
                <View key={person.name} style={[styles.personGeneral, {
                  backgroundColor: person.sex === "male" ? Colors.primaryBlue : "#dc8add"
                }]}>
                  <View style={styles.personItem}>
                    <User size={20} color={Colors.lightBackground} />
                    <View style={styles.personInfo}>
                      <View style={styles.personNameRow}>
                        <Text style={styles.personText}>{person.name}</Text>
                        {person.sex === "male" ? (
                          <Mars size={20} color={Colors.lightBackground} />
                        ) : (
                          <Venus size={20} color={Colors.lightBackground} />
                        )}
                      </View>
                    </View>
                  </View>
                  <Pressable onPress={() => removePerson(person.name)}>
                    <Text style={styles.removeText}>×</Text>
                  </Pressable>
                </View>
              ))}
              
              {people.length === 0 && (
                <View style={styles.emptyState}>
                  <User size={40} color={Colors.primaryBlue} style={styles.emptyIcon} />
                  <Text style={styles.emptyText}>No people added yet</Text>
                  <Text style={styles.emptySubtext}>Add someone to get started!</Text>
                </View>
              )}
            </ScrollView>

            <Pressable 
              style={[
                styles.startButton, 
                people.length === 0 && styles.startButtonDisabled
              ]} 
              onPress={startGame}
              disabled={people.length === 0}
            >
              <Text style={[
                styles.buttonText,
                people.length === 0 && styles.buttonTextDisabled
              ]}>
                {people.length === 0 ? 'Add People First' : 'Ready to Play'}
              </Text>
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
    justifyContent: "flex-start",
    padding: 0,
  },
  scrollView: {
    position: "absolute",
    top: 0,
    bottom: 50,
  },
  scrollViewContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingRight: HORIZONTAL_PADDING + CARD_MARGIN_HORIZONTAL + 20,
    alignItems: "center",
  },
  card: {
    borderWidth: 0.4,
    borderColor: Colors.primaryBlue,
    backgroundColor: Colors.lightCardBackground,
    padding: 20,
    shadowColor: Colors.primaryBlue,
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
    color: Colors.primaryBlue,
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
    color: Colors.primaryBlue,
    marginBottom: 10,
  },
  card_button: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: Colors.primaryBlue,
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
    backgroundColor: Colors.primaryBlue,
    padding: 10,
    borderRadius: 10,
    width: '80%',
    height: '8%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 30,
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
    color: Colors.primaryBlue,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  nameInputContainer: {
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.primaryBlue,
    borderRadius: 5,
    padding: 10,
    color: Colors.primaryBlue,
    fontFamily: 'Inter_Regular',
  },
  sexSelectorContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 5,
  },
  sexButton: {
    flex: 1,
    backgroundColor: Colors.lightCardBackground,
    borderWidth: 1,
    borderColor: Colors.primaryBlue,
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
  },
  sexButtonSelected: {
    backgroundColor: Colors.primaryBlue,
  },
  sexButtonText: {
    color: Colors.primaryBlue,
    fontFamily: 'Inter_Medium',
    fontSize: 14,
  },
  sexButtonTextSelected: {
    color: Colors.lightBackground,
  },
  femaleSexButton: {
    flex: 1,
    backgroundColor: '#f4c2f5',
    borderWidth: 1,
    borderColor: '#dc8add',
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
  },
  femaleSexButtonSelected: {
    flex: 1,
    backgroundColor: '#dc8add',
    borderWidth: 1,
    borderColor: '#dc8add',
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
  },
  femaleSexButtonText: {
    color: '#dc8add', 
    fontFamily: 'Inter_Medium',
    fontSize: 14,
  },
  femaleSexButtonTextSelected: {
    color: Colors.lightBackground,
    fontFamily: 'Inter_Medium',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: Colors.primaryBlue,
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  peopleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  peopleCountText: {
    fontSize: 16,
    fontFamily: 'Inter_Medium',
    color: Colors.primaryBlue,
  },
  clearAllText: {
    fontSize: 14,
    fontFamily: 'Inter_Medium',
    color: 'red',
  },
  peopleList: {
    maxHeight: 300,
  },
  personItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  personInfo: {
    flex: 1,
  },
  personGeneral: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.lightCardBackground,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  personNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  personText: {
    fontSize: 16,
    fontFamily: 'Inter_Regular',
    color: Colors.lightBackground,
    flex: 1,
  },
  personSexSelector: {
    flexDirection: 'row',
    gap: 5,
  },
  personSexButton: {
    backgroundColor: Colors.lightBackground,
    borderWidth: 1,
    borderColor: Colors.primaryBlue,
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 25,
    alignItems: 'center',
  },
  personSexButtonSelected: {
    backgroundColor: Colors.primaryBlue,
  },
  personSexButtonText: {
    color: Colors.primaryBlue,
    fontFamily: 'Inter_Medium',
    fontSize: 12,
  },
  personSexButtonTextSelected: {
    color: Colors.lightBackground,
  },
  removeText: {
    fontSize: 24,
    color: 'red',
    paddingHorizontal: 10,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    opacity: 0.3,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Inter_Medium',
    color: Colors.primaryBlue,
    opacity: 0.7,
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter_Regular',
    color: Colors.primaryBlue,
    opacity: 0.5,
  },
  startButton: {
    backgroundColor: Colors.primaryBlue,
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  startButtonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Inter_SemiBold',
  },
  buttonTextDisabled: {
    color: '#999',
  },
});