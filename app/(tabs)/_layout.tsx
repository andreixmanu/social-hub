import { useTheme } from '@/contexts/ThemeContext';
import { Tabs } from 'expo-router';
import { LayoutGrid, Settings, Users } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 10);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.tabActive,
        tabBarInactiveTintColor: palette.textMuted,
        tabBarLabelStyle: {
          fontFamily: 'Inter_Medium',
          fontSize: 11,
          lineHeight: 14,
          marginTop: 2,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarIconStyle: {
          width: 22,
          height: 22,
        },
        tabBarStyle: {
          backgroundColor: palette.surface,
          borderTopWidth: 1,
          borderTopColor: palette.hairline,
          elevation: 0,
          shadowOpacity: 0,
          paddingTop: 6,
          paddingBottom: bottomPad,
          height: 62 + bottomPad,
        },
        sceneStyle: {
          backgroundColor: palette.canvas,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Games',
          tabBarIcon: ({ color }) => (
            <LayoutGrid size={20} color={color} strokeWidth={1.75} />
          ),
        }}
      />
      <Tabs.Screen
        name="players"
        options={{
          title: 'Players',
          tabBarIcon: ({ color }) => (
            <Users size={20} color={color} strokeWidth={1.75} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <Settings size={20} color={color} strokeWidth={1.75} />
          ),
        }}
      />
    </Tabs>
  );
}