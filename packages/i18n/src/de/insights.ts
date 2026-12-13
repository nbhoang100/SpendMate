import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion says "ich" and "du", texting-casual. The day's line is "die Linie"; `{compare}`
// carries its own "als"/"wie", so the lines around it never add one.
export const deInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
