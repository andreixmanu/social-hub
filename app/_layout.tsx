import { PeopleProvider } from "@/contexts/PeopleContext";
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
    <PeopleProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="(games)"
          options={{ headerShown: false, presentation: "modal" }}
        />
      </Stack>
    </PeopleProvider>
  );
}
