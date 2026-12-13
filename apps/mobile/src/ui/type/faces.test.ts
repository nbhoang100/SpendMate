import { describe, expect, it } from '@jest/globals';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { THEME_IDS, spendmatePalette } from '@6pm/theme';

import { faceOf, firstFamily, type Face } from './faces';

const shipped = new Set(
  readdirSync(join(__dirname, '../../../assets/fonts')).map((f) =>
    f.replace(/(-Variable)?\.ttf$/, ''),
  ),
);

/** The font files a face can name, across the weights the app sets. */
function filesOf(face: Face): string[] {
  if (face.kind === 'system') return [];
  if (face.kind === 'variable') return [face.family];
  return [400, 500, 550, 600, 650, 700, 800].map(face.byWeight);
}

describe('faces', () => {
  it('ships every face the palette names, display and interface', () => {
    for (const look of THEME_IDS) {
      const p = spendmatePalette(look);
      const shown = faceOf(p.dispFont, 'display');
      const ui = faceOf(p.uiFont, 'ui');
      if (!/apple-system/.test(p.dispFont)) {
        expect(shown.kind === 'variable' && shown.family === 'BricolageGrotesque').toBe(
          firstFamily(p.dispFont) === 'Bricolage Grotesque',
        );
      }
      if (/apple-system|system-ui/.test(p.uiFont)) {
        expect(ui.kind).toBe('system');
      } else {
        expect(ui.kind).not.toBe('system');
      }
      for (const file of [...filesOf(shown), ...filesOf(ui)]) expect(shipped).toContain(file);
    }
  });

  it('keeps system fonts for Clean White', () => {
    for (const look of THEME_IDS) {
      const p = spendmatePalette(look);
      expect(faceOf(p.uiFont, 'ui').kind).toBe('system');
      expect(faceOf(p.dispFont, 'display').kind).toBe('system');
    }
  });

  it('sets the nearest static cut, and clamps a variable weight to the file', () => {
    const viet = faceOf("'Be Vietnam Pro', system-ui, sans-serif", 'ui');
    expect(viet.kind === 'static' && viet.byWeight(650)).toBe('BeVietnamPro-Bold');
    expect(viet.kind === 'static' && viet.byWeight(550)).toBe('BeVietnamPro-SemiBold');
    const mono = faceOf("'IBM Plex Mono', monospace", 'display');
    expect(mono.kind === 'static' && mono.byWeight(600)).toBe('IBMPlexMono-SemiBold');
  });

  it('falls back for faces the app no longer ships', () => {
    // The old looks' faces went in 6.0.7 stage 18: an unknown display face is Bricolage,
    // an unknown interface face is the system face.
    expect(faceOf("'Bodoni Moda', Didot, serif", 'display')).toMatchObject({
      family: 'BricolageGrotesque',
    });
    expect(faceOf("'Barlow', sans-serif", 'ui').kind).toBe('system');
  });
});
