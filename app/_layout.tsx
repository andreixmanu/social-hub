import { Colors } from "@/constants/Colors";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {

  const [fontsLoaded, fontError] = useFonts({
    "Inter_Regular": require("../assets/fonts/Inter_18pt-Regular.ttf"),
    "Inter_Medium": require("../assets/fonts/Inter_18pt-Medium.ttf"),
    "Inter_SemiBold": require("../assets/fonts/Inter_18pt-SemiBold.ttf"),
    "Inter_Bold": require("../assets/fonts/Inter_18pt-Bold.ttf"),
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
        }}
      />
      <Stack.Screen
        name="(games)"
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}
