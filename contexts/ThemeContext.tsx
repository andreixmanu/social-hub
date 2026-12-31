import { AppPalette, getPalette, ThemeVariant } from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';

const THEME_VARIANT_KEY = 'appThemeVariant';

interface ThemeContextType {
  variant: ThemeVariant;
  isDark: boolean;
  setVariant: (variant: ThemeVariant) => void;
  palette: AppPalette;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [variant, setVariantState] = useState<ThemeVariant>('light');
  const dirtyRef = useRef(false);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_VARIANT_KEY);
        if (!dirtyRef.current && (saved === 'light' || saved === 'dark')) {
          setVariantState(saved);
        }
      } catch (error) {
        console.error('Failed to load theme variant:', error);
      }
    };
    load();
  }, []);

  const setVariant = (newVariant: ThemeVariant) => {
    dirtyRef.current = true;
    setVariantState(newVariant);
    AsyncStorage.setItem(THEME_VARIANT_KEY, newVariant).catch((error) => {
      console.error('Failed to save theme variant:', error);
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        variant,
        isDark: variant === 'dark',
        setVariant,
        palette: getPalette(variant),
      }}
    >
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