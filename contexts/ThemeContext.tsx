// src/contexts/ThemeContext.tsx
import {
  ACCENT_COLORS,
  AccentColorName,
  AppColors,
  getColors,
  themeHasVariants,
  THEMES,
  ThemeName,
  ThemeVariant
} from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  theme: ThemeName;
  variant?: ThemeVariant;
  accent?: AccentColorName;
  setTheme: (theme: ThemeName, variant?: ThemeVariant) => void;
  setAccent: (accent: AccentColorName) => void;
  colors: AppColors;
  hasVariants: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeName>('classic');
  const [variant, setVariantState] = useState<ThemeVariant>('light');
  const [accent, setAccentState] = useState<AccentColorName>('blue');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [savedTheme, savedVariant, savedAccent] = await Promise.all([
          AsyncStorage.getItem('appTheme'),
          AsyncStorage.getItem('appThemeVariant'),
          AsyncStorage.getItem('appAccentColor'),
        ]);

        if (savedTheme === 'light' || savedTheme === 'dark') {
          setThemeState('classic');
          setVariantState(savedTheme);
          await AsyncStorage.setItem('appTheme', 'classic');
          await AsyncStorage.setItem('appThemeVariant', savedTheme);
        } else if (savedTheme && Object.hasOwn(THEMES, savedTheme)) {
          const themeName = savedTheme as ThemeName;
          setThemeState(themeName);
          if (themeHasVariants(themeName) && (savedVariant === 'light' || savedVariant === 'dark')) {
            setVariantState(savedVariant);
          }
        }

        if (savedAccent && Object.hasOwn(ACCENT_COLORS, savedAccent)) {
          setAccentState(savedAccent as AccentColorName);
        }
      } catch (error) {
        console.error("Failed to load theme settings:", error);
        setThemeState('classic');
        setVariantState('light');
        setAccentState('blue');
      }
    };
    loadSettings();
  }, []);

  const setTheme = async (newTheme: ThemeName, newVariant?: ThemeVariant) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem('appTheme', newTheme);

    if (themeHasVariants(newTheme)) {
      const variantToUse = newVariant || 'light';
      setVariantState(variantToUse);
      await AsyncStorage.setItem('appThemeVariant', variantToUse);
    } else {
      setVariantState('light');
      await AsyncStorage.removeItem('appThemeVariant');
    }
  };

  const setAccent = async (newAccent: AccentColorName) => {
    setAccentState(newAccent);
    await AsyncStorage.setItem('appAccentColor', newAccent);
  };

  const hasVariants = themeHasVariants(theme);
  const colors = getColors(
    theme,
    hasVariants ? variant : undefined,
    hasVariants ? accent : undefined
  );

  const value = {
    theme,
    variant: hasVariants ? variant : undefined,
    accent: hasVariants ? accent : undefined,
    setTheme,
    setAccent,
    colors,
    hasVariants,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};