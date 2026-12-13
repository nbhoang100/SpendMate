import type { Entry } from './catalogue-types';
import type { enInsights } from './en-insights';

// Same voice as the companion's other lines: "mình" for itself, "bạn" for you, Saigon texting.
// Roast teases the habit, never the person. A jar is a "hũ"; closing the day is "chốt ngày".
export const viInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
