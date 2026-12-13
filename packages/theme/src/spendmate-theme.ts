export const THEME_IDS = ['white'] as const;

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
} as const satisfies Readonly<Record<ThemeId, ThemeTokens>>;

/** Every legacy appearance migrates to Clean White. */
export function migrateThemeId(_value: unknown): ThemeId {
  return DEFAULT_THEME;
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

export function themeTokens(_id: ThemeId = DEFAULT_THEME, dark = false): ThemeTokens {
  return dark ? DARK_TOKENS : THEMES.white;
}
