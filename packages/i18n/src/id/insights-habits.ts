import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other insight lines: "aku" for itself, "kamu" for you, casual Jakarta texting,
// one slang word at most. Roast teases the purchase or the pattern, never the person.
export const idInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
