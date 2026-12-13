import type { Entry } from './catalogue-types';
import type { enInsightsHabits } from './en-insights-habits';

// Same voice as `vi-insights`: "mình" for itself, "bạn" for you, Saigon texting, one slang word
// at most. Roast teases the purchase or the pattern, never the person.
export const viInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
