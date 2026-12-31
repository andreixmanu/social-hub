import { expect, test } from 'bun:test';
import { Card, drawRandomCard } from '../Cards';
import { getColors, ThemeName, ThemeVariant, AccentColorName, ACCENT_COLORS } from '../Colors';

test('getColors falls back safely on invalid theme, variant, or accent', () => {
  const colors = getColors('unknown' as ThemeName, 'solarized' as ThemeVariant, 'pink' as AccentColorName);
  expect(colors.primaryAccent).toBe(ACCENT_COLORS.blue.primary);
  expect(colors.background).toBe('#FFFFFF');
});

test('getColors returns standalone theme colors unchanged', () => {
  const colors = getColors('ocean', 'dark', 'magenta');
  expect(colors.background).toBe('#0C4A6E');
  expect(colors.primaryAccent).toBe('#38BDF8');
});

test('getColors applies valid variant and accent', () => {
  const colors = getColors('classic', 'dark', 'magenta');
  expect(colors.background).toBe('#1A1A1D');
  expect(colors.primaryAccent).toBe(ACCENT_COLORS.magenta.primary);
});

test('drawRandomCard avoids repeating excluded card when deck has multiple cards', () => {
  const deck: Card[] = [
    { id: 1, description: 'A', adult: false },
    { id: 2, description: 'B', adult: false },
  ];
  for (let i = 0; i < 20; i++) {
    expect(drawRandomCard(deck, 1).id).toBe(2);
  }
});

test('drawRandomCard returns the only card when deck has length 1', () => {
  const deck: Card[] = [{ id: 1, description: 'Only', adult: false }];
  expect(drawRandomCard(deck, 1).id).toBe(1);
});
