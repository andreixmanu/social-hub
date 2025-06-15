// src/constants/Colors.tsx (o dove lo hai)

// Definizioni di base per i colori primari (accenti)
export const ACCENT_COLORS = {
  blue: {
    primary: "#007BFF",
    gradientStart: "#BBDEFB",
  },
  magenta: {
    primary: "#E0218A",
    gradientStart: "#F8BBDE",
  },
  orange: {
    primary: "#FF5733",
    gradientStart: "#FFB74D",
  },
};

// Definizioni per i temi Chiaro e Scuro
export const THEME_COLORS = {
  light: {
    background: "#FFFFFF", // Sfondo principale bianco per il tema chiaro
    cardBackground: "#FFFFFF", // Card bianca
    text: "#333333", // Testo scuro per leggibilità
    tabBarBackground: "#FFFFFF",
    tabBarItemUnfocused: "#808080",
    gradientEnd: "#FFFFFF", // La parte bianca del gradiente
  },
  dark: {
    background: "#1A1A1D", // Sfondo scuro
    cardBackground: "#2C2C2C", // Card leggermente più chiara del background
    text: "#F0F0F0", // Testo chiaro
    tabBarBackground: "#000000",
    tabBarItemUnfocused: "#808080",
    gradientEnd: "#1A1A1D", // Il colore finale del gradiente per il tema scuro
  },
};

// Tipo per i temi disponibili e i colori di accento
export type ThemeName = keyof typeof THEME_COLORS; // 'light' | 'dark'
export type AccentColorName = keyof typeof ACCENT_COLORS; // 'blue' | 'magenta' | 'orange'

// La funzione principale che ti darà i colori attuali
export const getColors = (theme: ThemeName, accent: AccentColorName) => {
  const accentPalette = ACCENT_COLORS[accent];
  const themePalette = THEME_COLORS[theme];

  return {
    ...themePalette, // Tutti i colori del tema (background, text, ecc.)
    primaryAccent: accentPalette.primary, // Il colore di accento principale
    gradientAccentStart: accentPalette.gradientStart, // Il colore di inizio per il gradiente di accento
  };
};

// Definisci un tipo per i colori restituiti da getColors
export type AppColors = ReturnType<typeof getColors>;