import { ToastHost } from '@/components/UI';
import { GameProvider } from '@/contexts/GameContext';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

function RootNavigator() {
  const { isDark, palette } = useTheme();

  return (
    <View style={[styles.root, { backgroundColor: palette.canvas }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.canvas } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(games)" options={{ headerShown: false }} />
        <Stack.Screen name="customCards" options={{ headerShown: false }} />
      </Stack>
      <ToastHost />
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_Regular: require('../assets/fonts/Inter_18pt-Regular.ttf'),
    Inter_Medium: require('../assets/fonts/Inter_18pt-Medium.ttf'),
    Inter_SemiBold: require('../assets/fonts/Inter_18pt-SemiBold.ttf'),
    Inter_Bold: require('../assets/fonts/Inter_18pt-Bold.ttf'),
  });

  if (!fontsLoaded && !fontError) return null;

  return (
    <ThemeProvider>
      <GameProvider>
        <RootNavigator />
      </GameProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
