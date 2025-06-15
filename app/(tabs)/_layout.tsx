// Questo è il tuo file _layout.js

import { useTheme } from "@/contexts/ThemeContext";
import { Tabs } from "expo-router";
import { Bolt, House } from "lucide-react-native";
import { StyleSheet, View } from "react-native"; // Importa View e StyleSheet

const Layout = () => {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primaryAccent,
          tabBarInactiveTintColor: colors.tabBarItemUnfocused,
          tabBarIconStyle: {
            width: 24,
            height: 24,
          },
          tabBarStyle: {
            backgroundColor: colors.background,
            borderColor: colors.primaryAccent,
            shadowColor: colors.primaryAccent,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 10,
            shadowRadius: 2,
            elevation: 20,
            marginHorizontal: 20,
            height: 60,
            width: "100%",
            alignSelf: "center",
            borderTopWidth: 0,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
                <House
                color={focused ? colors.primaryAccent : colors.tabBarItemUnfocused}
                strokeWidth={1}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Bolt
                color={focused ? colors.primaryAccent : colors.tabBarItemUnfocused}
                strokeWidth={1}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  profilePicture: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  container: {
    flex: 1,
  },
});

export default Layout;