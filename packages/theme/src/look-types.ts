/**
 * The old looks' ids. The looks themselves went in 6.0.7 stage 18; the ids stay because
 * stored settings and the Max catalogue still name them, and every one migrates to Clean White.
 */
export const LOOK_IDS = [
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
] as const;

export type LookId = (typeof LOOK_IDS)[number];

/** The default look: "The original. Film grain, lens flare and a sunset that means it." */
export const DEFAULT_LOOK: LookId = 'golden';

/**
 * A look's settings: `v` picks the variant, `k` is the intensity slider (0–100, default 70), and
 * each of the look's two effect switches is keyed by its control key (e.g. `grain`, `flare`).
 */
export interface LookConfig {
  readonly v: number;
  readonly k: number;
  readonly [control: string]: number | boolean;
}

/**
 * Colour tokens for one frame. Colours are CSS colour strings (hex or rgba); `sky`, `skyDeep` and
 * `pageBg` are CSS gradient strings and the shadows are CSS box-shadow strings, all of which React
 * Native renders natively (`backgroundImage`, `boxShadow`).
 */
export interface Palette {
  /** The five interpolated sky colours: top, middle, bottom, bloom 1, bloom 2. */
  readonly st: readonly [string, string, string, string, string];
  readonly dark: boolean;
  readonly b1: string;
  readonly b2: string;
  readonly edgeTop: string;
  readonly sky: string;
  readonly skyDeep: string;
  readonly pageBg: string;
  readonly ink: string;
  readonly inkSoft: string;
  readonly glass: string;
  readonly glassBorder: string;
  readonly glassShadow: string;
  readonly sheet: string;
  readonly sheetSolid: string;
  readonly cell: string;
  readonly cardShadow: string;
  readonly hair: string;
  readonly chipBg: string;
  readonly tabActive: string;
  readonly btnBg: string;
  readonly btnFg: string;
  readonly bubbleBg: string;
  readonly bubbleFg: string;
  readonly accent: string;
  readonly dispFont: string;
  /** CSS font stack of the interface face. */
  readonly uiFont: string;
  readonly textGlow: string;
  /** Ink on an accent fill (the FAB, the lit close button, the inbox badge). */
  readonly accentFg: string;
  /** The coloured shadow under an accent fill. */
  readonly accentGlow: string;
  /** The hero number's text shadow, size (CSS px) and font variation settings. */
  readonly heroGlow: string;
  readonly heroSize: string;
  readonly heroVar: string;
  /** Scale for the display-face amounts, so a wide face fits where a narrow one was drawn. */
  readonly numK: number;
  readonly [override: string]: unknown;
}
