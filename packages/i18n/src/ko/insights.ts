import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion speaks casual 해요체 (light 반말 in cheeky and roast); plain lines are neutral.
// The day's line is "한도", a pot is "저금통", closing the day is "마감". No particle right after a
// placeholder: a noun, a colon or a counter follows it instead.
export const koInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
