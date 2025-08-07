// src/constants/Colors.tsx

// Base color palette
const COLORS = {
  // Accent colors
  blue: "#007BFF",
  blueLight: "#BBDEFB",
  magenta: "#E0218A",
  magentaLight: "#F8BBDE",
  orange: "#FF5733",
  orangeLight: "#FFB74D",
  green: "#28A745",
  greenLight: "#C8E6C9",
  purple: "#6F42C1",
  purpleLight: "#E1BEE7",
  
  // Neutral colors
  white: "#FFFFFF",
  black: "#000000",
  gray100: "#F8F9FA",
  gray200: "#E9ECEF",
  gray300: "#DEE2E6",
  gray400: "#CED4DA",
  gray500: "#ADB5BD",
  gray600: "#6C757D",
  gray700: "#495057",
  gray800: "#343A40",
  gray900: "#212529",
  
  // Dark theme colors
  darkBg: "#1A1A1D",
  darkCard: "#2C2C2C",
  darkText: "#F0F0F0",
};

// Theme definitions
export const THEMES = {
  // Standalone themes (no light/dark variants)
  ocean: {
    name: "Ocean",
    hasVariants: false,
    colors: {
      background: "#0C4A6E",
      cardBackground: "#075985",
      text: "#F0F9FF",
      tabBarBackground: "#0369A1",
      tabBarItemUnfocused: "#7DD3FC",
      primaryAccent: "#38BDF8",
      gradientAccentStart: "#7DD3FC",
      gradientEnd: "#0C4A6E",
    }
  },
  sunset: {
    name: "Sunset",
    hasVariants: false,
    colors: {
      background: "#7C2D12",
      cardBackground: "#9A3412",
      text: "#FFF7ED",
      tabBarBackground: "#C2410C",
      tabBarItemUnfocused: "#FDBA74",
      primaryAccent: "#FB923C",
      gradientAccentStart: "#FDBA74",
      gradientEnd: "#7C2D12",
    }
  },
  forest: {
    name: "Forest",
    hasVariants: false,
    colors: {
      background: "#14532D",
      cardBackground: "#166534",
      text: "#F0FDF4",
      tabBarBackground: "#15803D",
      tabBarItemUnfocused: "#86EFAC",
      primaryAccent: "#4ADE80",
      gradientAccentStart: "#86EFAC",
      gradientEnd: "#14532D",
    }
  },
  
  // Themes with light/dark variants
  classic: {
    name: "Classic",
    hasVariants: true,
    variants: {
      light: {
        background: COLORS.white,
        cardBackground: COLORS.white,
        text: COLORS.gray800,
        tabBarBackground: COLORS.white,
        tabBarItemUnfocused: COLORS.gray500,
        gradientEnd: COLORS.white,
      },
      dark: {
        background: COLORS.darkBg,
        cardBackground: COLORS.darkCard,
        text: COLORS.darkText,
        tabBarBackground: COLORS.black,
        tabBarItemUnfocused: COLORS.gray500,
        gradientEnd: COLORS.darkBg,
      }
    }
  },
  minimal: {
    name: "Minimal",
    hasVariants: true,
    variants: {
      light: {
        background: COLORS.gray100,
        cardBackground: COLORS.white,
        text: COLORS.gray900,
        tabBarBackground: COLORS.gray100,
        tabBarItemUnfocused: COLORS.gray400,
        gradientEnd: COLORS.gray100,
      },
      dark: {
        background: COLORS.gray900,
        cardBackground: COLORS.gray800,
        text: COLORS.gray100,
        tabBarBackground: COLORS.gray900,
        tabBarItemUnfocused: COLORS.gray600,
        gradientEnd: COLORS.gray900,
      }
    }
  }
} as const;

// Accent colors (work with themes that have variants)
export const ACCENT_COLORS = {
  blue: {
    primary: COLORS.blue,
    gradientStart: COLORS.blueLight,
  },
  magenta: {
    primary: COLORS.magenta,
    gradientStart: COLORS.magentaLight,
  },
  orange: {
    primary: COLORS.orange,
    gradientStart: COLORS.orangeLight,
  },
  green: {
    primary: COLORS.green,
    gradientStart: COLORS.greenLight,
  },
  purple: {
    primary: COLORS.purple,
    gradientStart: COLORS.purpleLight,
  },
} as const;

// Types
export type ThemeName = keyof typeof THEMES;
export type AccentColorName = keyof typeof ACCENT_COLORS;
export type ThemeVariant = 'light' | 'dark';

// Get colors function
export const getColors = (themeName: ThemeName, variant?: ThemeVariant, accent?: AccentColorName) => {
  const theme = THEMES[themeName];
  
  if (!theme.hasVariants) {
    // Standalone theme - return colors as-is
    return theme.colors;
  }
  
  // Theme with variants
  const variantToUse = variant || 'light';
  const baseColors = theme.variants[variantToUse];
  
  if (accent) {
    const accentPalette = ACCENT_COLORS[accent];
    return {
      ...baseColors,
      primaryAccent: accentPalette.primary,
      gradientAccentStart: accentPalette.gradientStart,
    };
  }
  
  // Default accent for variant themes
  return {
    ...baseColors,
    primaryAccent: ACCENT_COLORS.blue.primary,
    gradientAccentStart: ACCENT_COLORS.blue.gradientStart,
  };
};

// Helper to check if theme has variants
export const themeHasVariants = (themeName: ThemeName): boolean => {
  const theme = THEMES[themeName];
  if (!theme) {
    throw new Error(`Theme '${themeName}' not found`);
  }
  return theme.hasVariants;
};

// Get theme display name
export const getThemeDisplayName = (themeName: ThemeName, variant?: ThemeVariant): string => {
  const theme = THEMES[themeName];
  if (!theme.hasVariants) {
    return theme.name;
  }
  return `${theme.name} ${variant === 'dark' ? 'Dark' : 'Light'}`;
};

// Type for the colors returned by getColors
export type AppColors = ReturnType<typeof getColors>;