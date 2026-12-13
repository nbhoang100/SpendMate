import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other companion lines: lead with the number, tease the habit, end with a wink.
// `{compare}` already carries its "als".
export const deInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
