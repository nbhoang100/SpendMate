import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same companion voice as the other insight lines: gender-neutral, คุณ for the user, the joke lands
// on the purchase or the pattern. A cycle is a รอบ; the day's line is ยอด.
export const thInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
