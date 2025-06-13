import { Colors } from "@/constants/Colors";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { Bell, User } from "lucide-react-native";
import { View } from "react-native";

export default function RootLayout() {

  const [fontsLoaded, fontError] = useFonts({
    // Usa i nomi che preferisci, ma indica chiaramente la variante e il peso
    "Inter_Regular": require("../assets/fonts/Inter_18pt-Regular.ttf"),
    "Inter_Medium": require("../assets/fonts/Inter_18pt-Medium.ttf"),
    "Inter_SemiBold": require("../assets/fonts/Inter_18pt-SemiBold.ttf"),
    "Inter_Bold": require("../assets/fonts/Inter_18pt-Bold.ttf"),
    // Aggiungi qui le varianti italic _18pt se ti servono
    // 'Inter_18pt_Italic': require('../assets/fonts/Inter_18pt-Italic.ttf'),
  });

  if (!fontsLoaded && !fontError) { return null; }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: true,
          headerTitle: "",
          headerStyle: {
            backgroundColor: Colors.lightBackground,
          },
          headerTintColor: Colors.darkPrimaryBlue,
          headerTitleStyle: {
            fontFamily: "Inter_SemiBold",
          },
          headerRight: () => (
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 32 }}
            >
              <Bell color={Colors.darkPrimaryBlue} size={24} />
              <User color={Colors.darkPrimaryBlue} size={24} />
            </View>
          ),
        }}
      />
    </Stack>
  );
}
