// src/app/(tabs)/settings.tsx
import { ACCENT_COLORS, AccentColorName, THEMES, ThemeName, ThemeVariant } from '@/constants/Colors';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const SettingsScreen = () => {
  const { theme, variant, accent, setTheme, setAccent, colors, hasVariants } = useTheme();

  const toggleVariant = () => {
    if (hasVariants && variant) {
      setTheme(theme, variant === 'light' ? 'dark' : 'light');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.gradientAccentStart, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.settingsContent, { backgroundColor: colors.cardBackground }]}>
          
          {/* Theme Selection */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Theme</Text>
            <View style={styles.themeGrid}>
              {Object.keys(THEMES).map((key) => {
                const themeName = key as ThemeName;
                const themeConfig = THEMES[themeName];
                
                if (!themeConfig.hasVariants) {
                  // Standalone theme
                  return (
                    <TouchableOpacity
                      key={themeName}
                      style={[
                        styles.themeOption,
                        { backgroundColor: themeConfig.colors.cardBackground },
                        theme === themeName && styles.selectedTheme
                      ]}
                      onPress={() => setTheme(themeName)}
                    >
                      <View style={[styles.themePreview, { backgroundColor: themeConfig.colors.background }]}>
                        <View style={[styles.themeAccent, { backgroundColor: themeConfig.colors.primaryAccent }]} />
                      </View>
                      <Text style={[styles.themeName, { color: colors.text }]}>{themeConfig.name}</Text>
                    </TouchableOpacity>
                  );
                } else {
                  // Theme with variants
                  return (
                    <View key={themeName} style={styles.variantThemeContainer}>
                      <Text style={[styles.variantThemeTitle, { color: colors.text }]}>{themeConfig.name}</Text>
                      <View style={styles.variantRow}>
                        {(['light', 'dark'] as ThemeVariant[]).map((variantOption) => (
                          <TouchableOpacity
                            key={`${themeName}-${variantOption}`}
                            style={[
                              styles.variantOption,
                              { backgroundColor: themeConfig.variants[variantOption].cardBackground },
                              theme === themeName && variant === variantOption && styles.selectedTheme
                            ]}
                            onPress={() => setTheme(themeName, variantOption)}
                          >
                            <View style={[
                              styles.themePreview, 
                              { backgroundColor: themeConfig.variants[variantOption].background }
                            ]}>
                              <View style={[
                                styles.themeAccent, 
                                { backgroundColor: accent ? ACCENT_COLORS[accent].primary : ACCENT_COLORS.blue.primary }
                              ]} />
                            </View>
                            <Text style={[styles.themeName, { color: colors.text }]}>
                              {variantOption === 'light' ? 'Light' : 'Dark'}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  );
                }
              })}
            </View>
          </View>

          {/* Light/Dark Toggle for themes with variants */}
          {hasVariants && (
            <View style={styles.section}>
              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>Dark Mode</Text>
                <Switch
                  onValueChange={toggleVariant}
                  value={variant === 'dark'}
                  trackColor={{ false: colors.tabBarItemUnfocused, true: colors.primaryAccent }}
                  thumbColor={colors.primaryAccent}
                />
              </View>
            </View>
          )}

          {/* Accent Color - only for themes with variants */}
          {hasVariants && (
            <View style={styles.section}>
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
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    fontFamily: 'Inter_Regular',
    flex: 1,
  },
  gradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontFamily: 'Inter_Regular',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  themeGrid: {
    gap: 15,
  },
  themeOption: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  selectedTheme: {
    borderColor: '#007BFF',
    borderWidth: 3,
  },
  themePreview: {
    width: 50,
    height: 30,
    borderRadius: 6,
    marginBottom: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  themeAccent: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  themeName: {
    fontFamily: 'Inter_Regular',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  variantThemeContainer: {
    marginBottom: 15,
  },
  variantThemeTitle: {
    fontFamily: 'Inter_Regular',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  variantRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 10,
  },
  variantOption: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontFamily: 'Inter_Regular',
    fontSize: 16,
  },
  accentColorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 10,
    marginTop: 10,
  },
  accentColorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  selectedAccent: {
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default SettingsScreen;