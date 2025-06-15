// src/app/profile.tsx (o il nome del tuo file settings)
import { ACCENT_COLORS, AccentColorName } from '@/constants/Colors';
import { useTheme } from '@/contexts/ThemeContext'; // Importa useTheme e ACCENT_COLORS
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const SettingsScreen = () => { // Ho rinominato 'profile' in 'SettingsScreen' per chiarezza
  const { theme, setTheme, accent, setAccent, colors } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.gradientAccentStart, colors.gradientEnd]} // Usa i colori dal Context
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />

      <View style={[styles.settingsContent, { backgroundColor: colors.cardBackground }]}>

        {/* Dark Mode */}
        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>Dark Mode</Text>
          <Switch
            onValueChange={toggleTheme}
            value={theme === 'dark'}
            trackColor={{ false: colors.tabBarItemUnfocused, true: colors.primaryAccent }}
            thumbColor={colors.primaryAccent}
          />
        </View>

        {/* Accent Color */}
        <View style={styles.accentColorSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Accent Color</Text>
        <View style={styles.accentColorContainer}>
          {Object.keys(ACCENT_COLORS).map((key) => {
            const accentName = key as AccentColorName;
            const accentColor = ACCENT_COLORS[accentName].primary;
            return (
              <TouchableOpacity
                key={accentName}
                style={[
                  styles.accentColorOption,
                  { backgroundColor: accentColor },
                  accent === accentName && styles.selectedAccent
                ]}
                onPress={() => setAccent(accentName)}
              />
            );
          })}
        </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    fontFamily: 'Inter_Regular',
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  gradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  settingsContent: {
    fontFamily: 'Inter_Regular',
    width: '90%',
    padding: 20,
    borderRadius: 15,
    elevation: 5, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  accentColorSection: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: 'Inter_Regular',
    fontSize: 16,
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  settingLabel: {
    fontFamily: 'Inter_Regular',
    fontSize: 16,
  },
  accentColorContainer: {
    fontSize: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    marginBottom: 20,
    gap: 10,
  },
  accentColorOption: {
    width: 30,
    height: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent', // Default
  },
  selectedAccent: {
    borderColor: '#000000', // Colore del bordo quando selezionato, scegli un colore che contrasti
    // O Colors.text per il colore del testo corrente, a seconda del tema
  },
  mainText: {
    fontFamily: "Inter_Regular",
    marginTop: 30,
  },
});

export default SettingsScreen;