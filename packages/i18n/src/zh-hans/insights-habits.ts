import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the other companion lines: lead with the number, tease the habit, end with a way
// forward. 节奏 is the cycle's pace; 平均节奏 an even pace.
export const zhHansInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
