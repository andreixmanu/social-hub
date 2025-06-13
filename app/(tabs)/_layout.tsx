// Questo è il tuo file _layout.js

import { Colors } from "@/constants/Colors";
import { Tabs } from "expo-router";
import { Bolt, House } from "lucide-react-native";
import { StyleSheet, View } from "react-native"; // Importa View e StyleSheet

const _layout = () => {
  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.darkPrimaryBlue,
          tabBarInactiveTintColor: Colors.darkTabBarItemUnfocused,
          tabBarIconStyle: {
            width: 24,
            height: 24,
          },
          tabBarStyle: {
            backgroundColor: Colors.lightBackground,
            borderColor: Colors.darkPrimaryBlue,
            shadowColor: Colors.darkPrimaryBlue,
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
                color={focused ? Colors.darkPrimaryBlue : Colors.darkTabBarItemUnfocused}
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
                color={focused ? Colors.darkPrimaryBlue : Colors.darkTabBarItemUnfocused}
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
    color: Colors.darkPrimaryBlue,
  },
  profilePicture: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.darkPrimaryBlue,
  },
  profilePictureImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.darkPrimaryBlue,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.darkBackground, // Usa il colore di sfondo del tuo tema scuro qui
  },
});

export default _layout;