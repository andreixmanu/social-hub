// src/contexts/ThemeContext.tsx
import { AccentColorName, AppColors, getColors, ThemeName } from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Installa se non l'hai: npx expo install @react-native-async-storage/async-storage
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Definisci il tipo per lo stato del Context
interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  accent: AccentColorName;
  setAccent: (accent: AccentColorName) => void;
  colors: AppColors; // I colori attuali basati su tema e accento
}

// Crea il Context con un valore di default che verrà sovrascritto
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider del tema
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeName>('light'); // Default
  const [accent, setAccentState] = useState<AccentColorName>('blue'); // Default

  // Carica il tema e l'accento salvati all'avvio dell'app
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('appTheme');
        const savedAccent = await AsyncStorage.getItem('appAccentColor');
        if (savedTheme) setThemeState(savedTheme as ThemeName);
        if (savedAccent) setAccentState(savedAccent as AccentColorName);
      } catch (error) {
        console.error("Failed to load theme settings:", error);
      }
    };
    loadSettings();
  }, []);

  // Funzioni per cambiare e salvare il tema/accento
  const setTheme = async (newTheme: ThemeName) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem('appTheme', newTheme);
  };

  const setAccent = async (newAccent: AccentColorName) => {
    setAccentState(newAccent);
    await AsyncStorage.setItem('appAccentColor', newAccent);
  };

  // Calcola i colori correnti ogni volta che theme o accent cambiano
  const colors = getColors(theme, accent);

  const value = {
    theme,
    setTheme,
    accent,
    setAccent,
    colors,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personalizzato per un facile consumo del tema
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};