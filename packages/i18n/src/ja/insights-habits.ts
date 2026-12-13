import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other insight lines: casual companion, です・ます for plain. Cheeky and roast
// poke at the purchase or the pattern, never the person.
export const jaInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
