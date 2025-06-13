import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { Dimensions, Image, ImageSourcePropType, LayoutChangeEvent, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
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
        <Text style={styles.card_button_text}>Play</Text>
      </Pressable>
    </View>
  );
};

export default function Index() {
  const handleCardLayout = (event: LayoutChangeEvent) => {
    //const { width, height } = event.nativeEvent.layout;
    //console.log('Card dimensions:', { width, height });
  };

  const cards = [
    { 
      title: "Truth or Dare",
      image: require('@/assets/images/truth-or-dare.png'),
      description: "A game of truth or dare. You can choose to play truth or dare. If you choose truth, you will have to answer a question. If you choose dare, you will have to do something."
    },
    { 
      title: "Never Have I Ever",
      image: require('@/assets/images/never-have-i-ever.png'),
      description: "A game of never have I ever. You can choose to play never have I ever. If you choose never have I ever, you will have to answer a question."
    },
    { 
      title: "Would You Rather",
      image: require('@/assets/images/would-you-rather.png'),
      description: "A game of would you rather. You can choose to play would you rather. If you choose would you rather, you will have to answer a question."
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
    fontFamily: "Inter_Regular",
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
});