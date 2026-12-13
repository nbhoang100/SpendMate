import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME, THEME_IDS, migrateThemeId, themeTokens } from './spendmate-theme';

describe('SpendMate Clean White', () => {
  it('has default and Noel appearances', () => {
    expect(THEME_IDS).toEqual(['white', 'noel']);
    expect(DEFAULT_THEME).toBe('white');
  });

  it('migrates every legacy appearance', () => {
    for (const id of [
      'basic',
      'golden',
      'lacquer',
      'glaze',
      'riso',
      'monsoon',
      'cafe',
      'neon',
      'expo',
      'paper',
      'lantern',
      'emerald',
      'midnight',
      'sand',
    ]) {
      expect(migrateThemeId(id)).toBe('white');
    }
  });

  it('handles missing or invalid settings', () => {
    for (const value of [null, undefined, '', 'unknown', 42, {}]) {
      expect(migrateThemeId(value)).toBe('white');
    }
  });

  it('always uses a light appearance', () => {
    const t = themeTokens(DEFAULT_THEME);
    expect(t.dark).toBe(false);
    expect(t.background).toBe('#FAF5EC');
    expect(t.text).toBe('#2B1D08');
    expect(t.accent).toBe('#DD8A0B');
  });

  it('has a warm dark appearance with amber accent', () => {
    const t = themeTokens(DEFAULT_THEME, true);
    expect(t.dark).toBe(true);
    expect(t.background).toBe('#171106');
    expect(t.accent).toBe('#F0A832');
  });

  it('keeps Noel and gives it blue-green light and deep blue-green dark tokens', () => {
    expect(migrateThemeId('noel')).toBe('noel');
    expect(themeTokens('noel').background).toBe('#E4F1EC');
    expect(themeTokens('noel').accent).toBe('#177245');
    const dark = themeTokens('noel', true);
    expect(dark.dark).toBe(true);
    expect(dark.background).toBe('#0A2530');
    expect(dark.accent).toBe('#35B26F');
  });

  it('provides valid colour tokens', () => {
    for (const [key, value] of Object.entries(themeTokens())) {
      if (key !== 'dark') {
        expect(value).toMatch(/^#[0-9A-F]{6}$/i);
      }
    }
  });
});
