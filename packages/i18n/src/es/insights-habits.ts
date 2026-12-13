import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other insights: "tú", warm and short. Roast teases the purchase or the
// pattern, never the person, and avoids gendered adjectives about the user.
export const esInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
