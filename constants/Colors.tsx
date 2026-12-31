export const GAME_COLORS = {
  cobalt: '#2563EB',
  cobaltHover: '#1D4ED8',
  coral: '#E11D48',
  coralHover: '#BE123C',
  coralLip: '#9F1239',
  marigold: '#EAB308',
  marigoldInk: '#1C1917',
  marigoldLayer1: '#D4A106',
  marigoldLayer2: '#BA8C05',
  teal: '#0D9488',
  tealHover: '#0F766E',
  indigo: '#4F46E5',
  indigoHover: '#4338CA',
  flame: '#E03E2D',
} as const;

export const AVATAR_COLORS = [
  '#E11D48',
  '#2563EB',
  '#0D9488',
  '#D97706',
  '#4F46E5',
  '#7C3AED',
] as const;

export const RADII = {
  sm: 10,
  md: 14,
  lg: 20,
  card: 24,
  pill: 999,
} as const;

export const PALETTE = {
  light: {
    canvas: '#F6F5F0',
    surface: '#FFFFFF',
    surfaceAlt: '#EEEDE6',
    hairline: '#E4E2D8',
    text: '#16171C',
    textMuted: '#646672',
    tabActive: '#2563EB',
    switchTrack: '#D4D2C7',
    switchOn: '#2563EB',
    scrim: 'rgba(22, 23, 28, 0.36)',
  },
  dark: {
    canvas: '#121318',
    surface: '#1C1E26',
    surfaceAlt: '#252833',
    hairline: '#2B2F3C',
    text: '#F4F5F7',
    textMuted: '#9397A8',
    tabActive: '#60A5FA',
    switchTrack: '#34394A',
    switchOn: '#2563EB',
    scrim: 'rgba(0, 0, 0, 0.56)',
  },
} as const;

export type ThemeVariant = 'light' | 'dark';
export type AppPalette = (typeof PALETTE)['light'] | (typeof PALETTE)['dark'];

export const getPalette = (variant: ThemeVariant): AppPalette =>
  variant === 'dark' ? PALETTE.dark : PALETTE.light;