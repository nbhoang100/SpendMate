import { Platform } from 'react-native';

/**
 * Every face the app names, by the first family of a CSS font stack, as the app ships it
 * (tools/fonts/build_fonts.py): a variable file with the axes it keeps, a static family with one
 * file per weight, or the system face. The old looks' faces went in 6.0.7 stage 18.
 */
export type Face =
  | { readonly kind: 'system' }
  | {
      readonly kind: 'variable';
      readonly family: string;
      /** The weight range the file keeps; a weight outside it is clamped, as the browser does. */
      readonly wght: readonly [number, number];
      /** The optical-size range, for faces that have the axis. */
      readonly opsz: readonly [number, number] | null;
      /**
       * Tracking, in em, that closes up the face's tabular figures where they are set far apart
       * for their shapes (the odometer's columns).
       */
      readonly figureTracking?: number;
    }
  | { readonly kind: 'static'; readonly byWeight: (weight: number) => string };

/**
 * The name a variable file is drawn by: iOS registers it under its family name, Android finds it
 * by its file name in assets/fonts (`BricolageGrotesque-Variable.ttf`).
 */
export function variableFamily(family: string): string {
  return Platform.OS === 'ios' ? family : `${family}-Variable`;
}

const variable = (
  family: string,
  wght: readonly [number, number],
  opsz: readonly [number, number] | null = null,
  figureTracking?: number,
): Face => ({
  kind: 'variable',
  family: variableFamily(family),
  wght,
  opsz,
  ...(figureTracking === undefined ? {} : { figureTracking }),
});

/** A static family: the cut nearest the weight asked for (the heavier one on a tie). */
function cuts(byWeight: Readonly<Record<number, string>>): Face {
  const weights = Object.keys(byWeight)
    .map(Number)
    .sort((a, b) => a - b);
  return {
    kind: 'static',
    byWeight: (w) => {
      let best = weights[0] ?? 400;
      for (const cut of weights) if (Math.abs(cut - w) <= Math.abs(best - w)) best = cut;
      return byWeight[best] ?? '';
    },
  };
}

const SYSTEM: Face = { kind: 'system' };
const BRICOLAGE = variable('BricolageGrotesque', [300, 800], [12, 96]);

const viet = (prefix: string) =>
  cuts({
    400: `${prefix}-Regular`,
    500: `${prefix}-Medium`,
    600: `${prefix}-SemiBold`,
    700: `${prefix}-Bold`,
  });

/** Faces display type is set in (the hero number, headings). */
const DISPLAY: Readonly<Record<string, Face>> = {
  'Bricolage Grotesque': BRICOLAGE,
  'Be Vietnam Pro': cuts({ 500: 'BeVietnamPro-Medium', 600: 'BeVietnamPro-SemiBold' }),
  'IBM Plex Mono': cuts({
    400: 'IBMPlexMono-Regular',
    500: 'IBMPlexMono-Medium',
    600: 'IBMPlexMono-SemiBold',
  }),
};

/** Faces interface text is set in (labels, rows, buttons). */
const UI: Readonly<Record<string, Face>> = {
  'Be Vietnam Pro': viet('BeVietnamPro'),
};

/** "'Literata', Georgia, serif" → "Literata". */
export function firstFamily(cssFont: string): string {
  return (
    cssFont
      .split(',')[0]
      ?.trim()
      .replace(/^['"]|['"]$/g, '') ?? ''
  );
}

const isSystem = (family: string) =>
  family === '-apple-system' || family === 'system-ui' || family.startsWith('SF Pro');

/**
 * The face the app ships for a CSS font stack. The system stack (`-apple-system`) is SF Pro; an
 * unknown display face falls back to Bricolage Grotesque, an unknown interface face to SF Pro.
 */
export function faceOf(cssFont: string, role: 'display' | 'ui'): Face {
  const first = firstFamily(cssFont);
  if (isSystem(first)) return SYSTEM;
  if (role === 'display') return DISPLAY[first] ?? BRICOLAGE;
  return UI[first] ?? DISPLAY[first] ?? SYSTEM;
}
