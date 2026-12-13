import type { Entry } from '../catalogue-types';
import type { enInsightsHabits } from '../en-insights-habits';

// Same voice as the companion's other lines: casual 해요체, light 반말 in cheeky and roast. The day's
// line is "한도"; cheeky and roast tease the habit and end on a way forward.
export const koInsightsHabits: { readonly [Key in keyof typeof enInsightsHabits]: Entry } = {};
