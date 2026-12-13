export const THEME_IDS = ['white', 'noel'] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME: ThemeId = 'white';

export interface ThemeTokens {
  readonly dark: boolean;
  readonly background: string;
  readonly surface: string;
  readonly elevated: string;
  readonly text: string;
  readonly muted: string;
  readonly border: string;
  readonly accent: string;
  readonly onAccent: string;
  readonly success: string;
  readonly warning: string;
  readonly danger: string;
}

export const THEMES = {
  white: {
    dark: false,
    background: '#FAF5EC',
    surface: '#FFFDF6',
    elevated: '#FFFDF6',
    text: '#2B1D08',
    muted: '#7A6748',
    border: '#EADFC6',
    accent: '#DD8A0B',
    onAccent: '#FFFFFF',
    success: '#34C759',
    warning: '#B45309',
    danger: '#FF3B30',
  },
  noel: {
    dark: false,
    background: '#F4EFE0',
    surface: '#FFFDF4',
    elevated: '#EAF0DC',
    text: '#17352A',
    muted: '#5C7263',
    border: '#D8DFC8',
    accent: '#C1272D',
    onAccent: '#FFFFFF',
    success: '#1E7A46',
    warning: '#B45309',
    danger: '#C1272D',
  },
} as const satisfies Readonly<Record<ThemeId, ThemeTokens>>;

/** Noel survives; every legacy appearance migrates to Clean White. */
export function migrateThemeId(value: unknown): ThemeId {
  return value === 'noel' ? 'noel' : DEFAULT_THEME;
}

const DARK_TOKENS: ThemeTokens = {
  dark: true,
  background: '#171106',
  surface: '#241A0D',
  elevated: '#32240F',
  text: '#F7EBD2',
  muted: '#C4A97A',
  border: '#3A2C15',
  accent: '#F0A832',
  onAccent: '#FFFFFF',
  success: '#34C759',
  warning: '#F6BD60',
  danger: '#FF453A',
};

const NOEL_DARK_TOKENS: ThemeTokens = {
  dark: true,
  background: '#0D1B33',
  surface: '#16263F',
  elevated: '#1E3350',
  text: '#F7EFDA',
  muted: '#B9C4CE',
  border: '#2A4060',
  accent: '#E9B44C',
  onAccent: '#2B1D08',
  success: '#4ADE80',
  warning: '#E9B44C',
  danger: '#FF6B6B',
};

export function themeTokens(id: ThemeId = DEFAULT_THEME, dark = false): ThemeTokens {
  if (id === 'noel') return dark ? NOEL_DARK_TOKENS : THEMES.noel;
  return dark ? DARK_TOKENS : THEMES.white;
}
