import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import appConfig from '../../app.json';
import {
  buildDeck,
  NHIE_SPICY,
  NHIE_STARTER,
  normalizeNhieStatement,
  PTB_SPICY,
  PTB_STARTER,
  shuffleArray,
  TOD_STARTER,
  validatePlayerName,
  WYR_SPICY,
  WYR_STARTER,
} from '../Cards';
import { getPalette, PALETTE } from '../Colors';

describe('Colors', () => {
  test('getPalette returns distinct light and dark palettes', () => {
    const light = getPalette('light');
    const dark = getPalette('dark');
    expect(light).toEqual(PALETTE.light);
    expect(dark).toEqual(PALETTE.dark);
    expect(light.canvas).not.toBe(dark.canvas);
    expect(light.text).not.toBe(dark.text);
  });
});

describe('Cards and game helpers', () => {
  test('starter decks are non-empty and well-formed', () => {
    for (const list of [
      TOD_STARTER.regular.truth,
      TOD_STARTER.regular.dare,
      TOD_STARTER.spicy.truth,
      TOD_STARTER.spicy.dare,
      NHIE_STARTER,
      NHIE_SPICY,
    ]) {
      expect(list.length).toBeGreaterThan(0);
      for (const text of list) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }

    for (const deck of [WYR_STARTER, WYR_SPICY]) {
      expect(deck.length).toBeGreaterThan(0);
      for (const item of deck) {
        expect(item.a.trim().length).toBeGreaterThan(0);
        expect(item.b.trim().length).toBeGreaterThan(0);
        expect(item.baseA + item.baseB).toBe(100);
      }
    }

    for (const deck of [PTB_STARTER, PTB_SPICY]) {
      expect(deck.length).toBeGreaterThan(0);
      for (const item of deck) {
        expect(item.perk.trim().length).toBeGreaterThan(0);
        expect(item.drawback.trim().length).toBeGreaterThan(0);
      }
    }
  });

  test('buildDeck filters spicy cards and respects customCardsFirst', () => {
    const custom = [
      { id: 'c1', text: 'Custom regular', spicy: false },
      { id: 'c2', text: 'Custom spicy', spicy: true },
    ];
    const mildDeck = buildDeck({
      custom,
      regular: ['R1', 'R2'],
      spicy: ['S1'],
      idPrefix: 't',
      spicyMode: false,
      customCardsFirst: true,
      mapCustom: (c) => ({ id: c.id, text: c.text, isSpicy: c.spicy }),
      mapStarter: (text, id, isSpicy) => ({ id, text, isSpicy }),
    });
    expect(mildDeck.length).toBe(3);
    expect(mildDeck[0].id).toBe('c1');
    expect(mildDeck.some((c) => c.isSpicy)).toBe(false);

    const spicyDeck = buildDeck({
      custom,
      regular: ['R1', 'R2'],
      spicy: ['S1'],
      idPrefix: 't',
      spicyMode: true,
      customCardsFirst: true,
      mapCustom: (c) => ({ id: c.id, text: c.text, isSpicy: c.spicy }),
      mapStarter: (text, id, isSpicy) => ({ id, text, isSpicy }),
    });
    expect(spicyDeck.length).toBe(5);
    expect(spicyDeck.slice(0, 2).map((c) => c.id)).toEqual(['c1', 'c2']);
  });

  test('normalizeNhieStatement auto-prefixes only when missing', () => {
    expect(normalizeNhieStatement('   ')).toBe('');
    expect(normalizeNhieStatement('Eaten pizza for breakfast')).toBe(
      'Never have I ever eaten pizza for breakfast'
    );
    expect(normalizeNhieStatement('Never have I ever lied')).toBe('Never have I ever lied');
  });

  test('validatePlayerName rejects empty and case-insensitive duplicates', () => {
    expect(validatePlayerName('   ', ['Marco'])).toBe('Enter a player name.');
    expect(validatePlayerName('marco', ['Marco'])).toBe('That player is already in the list.');
    expect(validatePlayerName('Elena', ['Marco'])).toBeNull();
  });

  test('shuffleArray preserves elements without mutating input', () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffleArray(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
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
