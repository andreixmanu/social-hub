// src/contexts/ThemeContext.tsx
import {
  AccentColorName,
  AppColors,
  getColors,
  getThemeDisplayName,
  themeHasVariants,
  ThemeName,
  ThemeVariant
} from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Define the type for the Context state
interface ThemeContextType {
  theme: ThemeName;
  variant?: ThemeVariant;
  accent?: AccentColorName;
  setTheme: (theme: ThemeName, variant?: ThemeVariant) => void;
  setAccent: (accent: AccentColorName) => void;
  colors: AppColors;
  hasVariants: boolean;
  displayName: string;
}

// Create the Context with a default value that will be overridden
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme provider
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeName>('classic'); // Default to classic theme
  const [variant, setVariantState] = useState<ThemeVariant>('light'); // Default variant
  const [accent, setAccentState] = useState<AccentColorName>('blue'); // Default accent

  // Clear old storage values on first run (migration helper)
  const clearOldStorageValues = async () => {
    try {
      const oldTheme = await AsyncStorage.getItem('appTheme');
      if (oldTheme === 'light' || oldTheme === 'dark') {
        await AsyncStorage.removeItem('appTheme');
        await AsyncStorage.removeItem('appThemeVariant');
        console.log('Cleared old theme storage values');
      }
    } catch (error) {
      console.log('Error clearing old storage:', error);
    }
  };

  // Load saved theme settings on app startup
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('appTheme');
        const savedVariant = await AsyncStorage.getItem('appThemeVariant');
        const savedAccent = await AsyncStorage.getItem('appAccentColor');
        
        if (savedTheme) {
          const themeName = savedTheme as ThemeName;
          
          // Check if the saved theme exists in the new system
          try {
            if (themeHasVariants(themeName)) {
              setThemeState(themeName);
              // Only set variant if the theme supports variants
              if (savedVariant) {
                setVariantState(savedVariant as ThemeVariant);
              }
            } else {
              // Standalone theme
              setThemeState(themeName);
            }
          } catch (themeError) {
            // Theme doesn't exist in new system, migrate old themes
            console.log('Migrating old theme:', themeName);
            if ((themeName as string) === 'light' || (themeName as string) === 'dark') {
              // Migrate old light/dark themes to classic with variant
              setThemeState('classic');
              setVariantState((themeName as string) === 'dark' ? 'dark' : 'light');
              // Save the migrated theme
              await AsyncStorage.setItem('appTheme', 'classic');
              await AsyncStorage.setItem('appThemeVariant', (themeName as string) === 'dark' ? 'dark' : 'light');
            } else {
              // Unknown theme, use default
              setThemeState('classic');
              setVariantState('light');
            }
          }
        }
        
        if (savedAccent) setAccentState(savedAccent as AccentColorName);
      } catch (error) {
        console.error("Failed to load theme settings:", error);
        // Set defaults on error
        setThemeState('classic');
        setVariantState('light');
        setAccentState('blue');
      }
    };
    loadSettings();
  }, []);

  // Functions to change and save theme/variant/accent
  const setTheme = async (newTheme: ThemeName, newVariant?: ThemeVariant) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem('appTheme', newTheme);
    
    if (themeHasVariants(newTheme)) {
      const variantToUse = newVariant || 'light';
      setVariantState(variantToUse);
      await AsyncStorage.setItem('appThemeVariant', variantToUse);
    } else {
      // Clear variant for standalone themes
      setVariantState('light'); // Reset to default
      await AsyncStorage.removeItem('appThemeVariant');
    }
  };

  const setAccent = async (newAccent: AccentColorName) => {
    setAccentState(newAccent);
    await AsyncStorage.setItem('appAccentColor', newAccent);
  };

  // Calculate current colors whenever theme, variant, or accent change
  const hasVariants = themeHasVariants(theme);
  const colors = getColors(
    theme, 
    hasVariants ? variant : undefined, 
    hasVariants ? accent : undefined
  );
  
  const displayName = getThemeDisplayName(theme, hasVariants ? variant : undefined);

  const value = {
    theme,
    variant: hasVariants ? variant : undefined,
    accent: hasVariants ? accent : undefined,
    setTheme,
    setAccent,
    colors,
    hasVariants,
    displayName,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook for easy theme consumption
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};