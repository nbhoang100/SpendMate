import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other insight lines: "je" and "tu", one wink per line at most. Dates arrive as
// "9 octobre", so they take "le".
export const frInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
