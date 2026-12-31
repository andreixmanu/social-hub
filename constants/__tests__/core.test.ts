import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import appConfig from '../../app.json';
import {
  Card,
  dareCards,
  doYouPressTheButtonCards,
  drawRandomCard,
  neverHaveIEverCards,
  truthCards,
  wouldYouRatherCards,
} from '../Cards';
import {
  ACCENT_COLORS,
  AccentColorName,
  getColors,
  themeHasVariants,
  THEMES,
  ThemeName,
  ThemeVariant,
} from '../Colors';

const ALL_DECKS: Record<string, Card[]> = {
  truthCards,
  dareCards,
  neverHaveIEverCards,
  wouldYouRatherCards,
  doYouPressTheButtonCards,
};

describe('Colors', () => {
  test('getColors falls back safely on invalid theme, variant, or accent', () => {
    const colors = getColors(
      'unknown' as ThemeName,
      'solarized' as ThemeVariant,
      'pink' as AccentColorName
    );
    expect(colors.primaryAccent).toBe(ACCENT_COLORS.blue.primary);
    expect(colors.background).toBe('#FFFFFF');
  });

  test('getColors returns standalone theme colors unchanged', () => {
    const colors = getColors('ocean', 'dark', 'magenta');
    expect(colors.background).toBe('#0C4A6E');
    expect(colors.primaryAccent).toBe('#38BDF8');
  });

  test('getColors resolves every theme, variant, and accent combination', () => {
    for (const [name, config] of Object.entries(THEMES)) {
      const themeName = name as ThemeName;
      if (!config.hasVariants) {
        const colors = getColors(themeName);
        expect(colors.background).toBeTruthy();
        expect(colors.primaryAccent).toBeTruthy();
        continue;
      }

      for (const variant of ['light', 'dark'] as ThemeVariant[]) {
        for (const accent of Object.keys(ACCENT_COLORS) as AccentColorName[]) {
          const colors = getColors(themeName, variant, accent);
          expect(colors.background).toBeTruthy();
          expect(colors.primaryAccent).toBe(ACCENT_COLORS[accent].primary);
        }
      }
    }
  });

  test('themeHasVariants matches theme definitions and throws for unknown theme', () => {
    expect(themeHasVariants('classic')).toBe(true);
    expect(themeHasVariants('minimal')).toBe(true);
    expect(themeHasVariants('ocean')).toBe(false);
    expect(() => themeHasVariants('nonexistent' as ThemeName)).toThrow();
  });
});

describe('Cards', () => {
  test('every deck is non-empty with unique IDs and valid card fields', () => {
    for (const [deckName, deck] of Object.entries(ALL_DECKS)) {
      expect(deck.length, `${deckName} should not be empty`).toBeGreaterThan(0);
      const ids = new Set<number>();
      for (const card of deck) {
        expect(ids.has(card.id), `${deckName} has duplicate id ${card.id}`).toBe(false);
        ids.add(card.id);
        expect(card.description.trim().length, `${deckName} card ${card.id} empty`).toBeGreaterThan(0);
        expect(typeof card.adult).toBe('boolean');
      }
    }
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
});

describe('Android release config (app.json)', () => {
  const root = join(import.meta.dir, '..', '..');
  const { expo } = appConfig;

  test('has required Expo metadata and valid Android package name', () => {
    expect(expo.name.trim().length).toBeGreaterThan(0);
    expect(expo.slug.trim().length).toBeGreaterThan(0);
    expect(expo.version).toMatch(/^\d+\.\d+\.\d+/);
    expect(expo.scheme.trim().length).toBeGreaterThan(0);
    expect(expo.android.package).toMatch(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/);
  });

  test('references existing image assets', () => {
    expect(existsSync(join(root, expo.icon))).toBe(true);
    expect(existsSync(join(root, expo.android.adaptiveIcon.foregroundImage))).toBe(true);
    expect(existsSync(join(root, expo.web.favicon))).toBe(true);
  });
});
