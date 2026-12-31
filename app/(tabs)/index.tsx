import { Person, usePeople } from "@/contexts/PeopleContext";
import { useTheme } from "@/contexts/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import { Href, router } from "expo-router";
import { Mars, Play, User, Users, Venus } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ImageSourcePropType,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth } = Dimensions.get("window");

const HORIZONTAL_PADDING = 20;
const CARD_MARGIN_HORIZONTAL = 40;

const showAlert = (title: string, message: string) => {
  if (Platform.OS === "web") {
    globalThis.alert(`${title}: ${message}`);
    return;
  }
  Alert.alert(title, message);
};

const confirmAction = (title: string, message: string, onConfirm: () => void) => {
  if (Platform.OS === "web") {
    if (globalThis.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Clear", style: "destructive", onPress: onConfirm },
  ]);
};

type GameCardConfig = {
  title: string;
  route: Href;
  image: ImageSourcePropType;
  description: string;
};

const GAME_CARDS: GameCardConfig[] = [
  {
    title: "Truth or Dare",
    route: "/(games)/truthOrDare",
    image: require("@/assets/images/truth-or-dare.png"),
    description:
      "A game of truth or dare. If you choose truth, you will have to answer a question. If you choose dare, you will have to do something.",
  },
  {
    title: "Never Have I Ever",
    route: "/(games)/neverHaveIEver",
    image: require("@/assets/images/never-have-i-ever.png"),
    description:
      "A game of never have I ever. If you choose never have I ever, you will have to answer a question.",
  },
  {
    title: "Would You Rather",
    route: "/(games)/wouldYouRather",
    image: require("@/assets/images/would-you-rather.png"),
    description:
      "A game of would you rather. If you choose would you rather, you will have to answer a question.",
  },
  {
    title: "Do you press the button?",
    route: "/(games)/doYouPressTheButton",
    image: require("@/assets/images/do-you-press-the-button.png"),
    description:
      "A game of do you press the button? If you choose do you press the button, you will have to answer a question.",
  },
];

const Card = ({ route, image, description }: Omit<GameCardConfig, "title">) => {
  const { people } = usePeople();
  const { colors } = useTheme();

  const handlePress = () => {
    if (people.length === 0) {
      showAlert("Error", "Please add at least one person to start the game");
      return;
    }
    router.push(route);
  };

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: colors.primaryAccent,
          backgroundColor: colors.cardBackground,
          shadowColor: colors.primaryAccent,
        },
      ]}
    >
      <Image source={image} style={styles.card_image} resizeMode="contain" />
      <Text style={[styles.card_description, { color: colors.primaryAccent }]}>
        {description}
      </Text>
      <Pressable
        style={[styles.card_button, { backgroundColor: colors.primaryAccent }]}
        onPress={handlePress}
      >
        <Play size={20} color={colors.background} />
        <Text style={[styles.card_button_text, { color: colors.background }]}>
          Play
        </Text>
      </Pressable>
    </View>
  );
};

export default function Index() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newPersonName, setNewPersonName] = useState("");
  const [newPersonSex, setNewPersonSex] = useState<Person["sex"]>("male");
  const { people, addPerson, removePerson, clearAllPeople } = usePeople();
  const { colors } = useTheme();

  const handleAddPerson = () => {
    const trimmedName = newPersonName.trim();
    if (!trimmedName) {
      showAlert("Error", "Please enter a name");
      return;
    }

    const isDuplicate = people.some(
      (person) => person.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      showAlert("Error", "Person with this name already exists");
      return;
    }

    addPerson({ name: trimmedName, sex: newPersonSex });
    setNewPersonName("");
    setNewPersonSex("male");
  };

  const handleClearAllPeople = () => {
    confirmAction(
      "Clear All",
      "Are you sure you want to remove all people from the group?",
      clearAllPeople
    );
  };

  const startGame = () => {
    if (people.length === 0) {
      showAlert("Error", "Please add at least one person to start the game");
      return;
    }
    setIsModalVisible(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.gradientAccentStart, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />
      <ScrollView
        style={styles.scrollView}
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {GAME_CARDS.map((card) => (
          <Card
            key={String(card.route)}
            route={card.route}
            image={card.image}
            description={card.description}
          />
        ))}
      </ScrollView>

      <Pressable
        style={[styles.create_group_button, { backgroundColor: colors.primaryAccent }]}
        onPress={() => setIsModalVisible(true)}
      >
        <Users size={20} color={colors.background} />
        <Text style={[styles.create_group_button_text, { color: colors.background }]}>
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
            style={[styles.modalContent, { backgroundColor: colors.background }]}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={[styles.modalTitle, { color: colors.primaryAccent }]}>
              Add People to Group
            </Text>

            <View style={styles.inputContainer}>
              <View style={styles.nameInputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    { borderColor: colors.primaryAccent, color: colors.primaryAccent },
                  ]}
                  value={newPersonName}
                  onChangeText={setNewPersonName}
                  placeholder="Enter name"
                  placeholderTextColor={colors.primaryAccent}
                  onSubmitEditing={handleAddPerson}
                  returnKeyType="done"
                />
              </View>

              <View style={styles.sexSelectorContainer}>
                <Pressable
                  style={[
                    styles.sexButton,
                    { backgroundColor: colors.cardBackground, borderColor: "#007BFF" },
                    newPersonSex === "male" && { backgroundColor: "#007BFF" },
                  ]}
                  onPress={() => setNewPersonSex("male")}
                >
                  <Text
                    style={[
                      styles.sexButtonText,
                      { color: "#007BFF" },
                      newPersonSex === "male" && { color: colors.background },
                    ]}
                  >
                    Male
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.sexButton,
                    newPersonSex === "female"
                      ? styles.femaleSexButtonSelected
                      : styles.femaleSexButton,
                  ]}
                  onPress={() => setNewPersonSex("female")}
                >
                  <Text
                    style={[
                      newPersonSex === "female"
                        ? styles.femaleSexButtonTextSelected
                        : styles.femaleSexButtonText,
                    ]}
                  >
                    Female
                  </Text>
                </Pressable>
              </View>

              <Pressable
                style={[styles.addButton, { backgroundColor: colors.primaryAccent }]}
                onPress={handleAddPerson}
              >
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>
            </View>

            {people.length > 0 && (
              <View style={styles.peopleHeader}>
                <Text style={[styles.peopleCountText, { color: colors.primaryAccent }]}>
                  {people.length} {people.length === 1 ? "person" : "people"} added
                </Text>
                <Pressable onPress={handleClearAllPeople}>
                  <Text style={styles.clearAllText}>Clear All</Text>
                </Pressable>
              </View>
            )}

            <ScrollView style={styles.peopleList}>
              {people.map((person) => (
                <View
                  key={person.name}
                  style={[
                    styles.personGeneral,
                    {
                      backgroundColor:
                        person.sex === "male" ? colors.primaryAccent : "#dc8add",
                    },
                  ]}
                >
                  <View style={styles.personItem}>
                    <User size={20} color={colors.background} />
                    <View style={styles.personInfo}>
                      <View style={styles.personNameRow}>
                        <Text style={[styles.personText, { color: colors.background }]}>
                          {person.name}
                        </Text>
                        {person.sex === "male" ? (
                          <Mars size={20} color={colors.background} />
                        ) : (
                          <Venus size={20} color={colors.background} />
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
                  <User size={40} color={colors.primaryAccent} style={styles.emptyIcon} />
                  <Text style={[styles.emptyText, { color: colors.primaryAccent }]}>
                    No people added yet
                  </Text>
                  <Text style={[styles.emptySubtext, { color: colors.primaryAccent }]}>
                    Add someone to get started!
                  </Text>
                </View>
              )}
            </ScrollView>

            <Pressable
              style={[
                styles.startButton,
                { backgroundColor: colors.primaryAccent },
                people.length === 0 && styles.startButtonDisabled,
              ]}
              onPress={startGame}
              disabled={people.length === 0}
            >
              <Text
                style={[
                  styles.buttonText,
                  people.length === 0 && styles.buttonTextDisabled,
                ]}
              >
                {people.length === 0 ? "Add People First" : "Ready to Play"}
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
    flexDirection: "column",
    justifyContent: "flex-start",
    padding: 0,
  },
  gradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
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
    padding: 20,
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
    borderRadius: 15,
    width: screenWidth - HORIZONTAL_PADDING * 2,
    height: "70%",
    marginRight: CARD_MARGIN_HORIZONTAL,
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 10,
  },
  card_image: {
    width: "100%",
    height: "50%",
    borderRadius: 10,
  },
  card_description: {
    marginTop: 20,
    fontSize: 16,
    fontFamily: "Inter_Regular",
    marginBottom: 10,
    textAlign: "center",
  },
  card_button: {
    flexDirection: "row",
    gap: 10,
    padding: 10,
    borderRadius: 10,
    width: "100%",
    height: "12%",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 10,
  },
  card_button_text: {
    fontSize: 16,
    fontFamily: "Inter_SemiBold",
  },
  create_group_button: {
    flexDirection: "row",
    gap: 10,
    padding: 10,
    borderRadius: 10,
    width: "80%",
    height: "8%",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
  },
  create_group_button_text: {
    fontSize: 16,
    fontFamily: "Inter_SemiBold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    borderRadius: 20,
    padding: 20,
    width: "90%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: "Inter_Bold",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 20,
  },
  nameInputContainer: {
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    fontFamily: "Inter_Regular",
  },
  sexSelectorContainer: {
    flexDirection: "row",
    marginBottom: 10,
    gap: 5,
  },
  sexButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    alignItems: "center",
  },
  sexButtonText: {
    fontFamily: "Inter_Medium",
    fontSize: 14,
  },
  femaleSexButton: {
    flex: 1,
    backgroundColor: "#f4c2f5",
    borderWidth: 1,
    borderColor: "#dc8add",
    borderRadius: 5,
    padding: 10,
    alignItems: "center",
  },
  femaleSexButtonSelected: {
    flex: 1,
    backgroundColor: "#dc8add",
    borderWidth: 1,
    borderColor: "#dc8add",
    borderRadius: 5,
    padding: 10,
    alignItems: "center",
  },
  femaleSexButtonText: {
    color: "#dc8add",
    fontFamily: "Inter_Medium",
    fontSize: 14,
  },
  femaleSexButtonTextSelected: {
    color: "#FFFFFF",
    fontFamily: "Inter_Medium",
    fontSize: 14,
  },
  addButton: {
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  peopleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  peopleCountText: {
    fontSize: 16,
    fontFamily: "Inter_Medium",
  },
  clearAllText: {
    fontSize: 14,
    fontFamily: "Inter_Medium",
    color: "red",
  },
  peopleList: {
    maxHeight: 300,
  },
  personItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  personInfo: {
    flex: 1,
  },
  personGeneral: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  personNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  personText: {
    fontSize: 16,
    fontFamily: "Inter_Regular",
    flex: 1,
  },
  removeText: {
    fontSize: 24,
    color: "red",
    paddingHorizontal: 10,
    fontWeight: "bold",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyIcon: {
    opacity: 0.3,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: "Inter_Medium",
    opacity: 0.7,
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: "Inter_Regular",
    opacity: 0.5,
  },
  startButton: {
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  startButtonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "Inter_SemiBold",
  },
  buttonTextDisabled: {
    color: "#999",
  },
});