import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion is gender-neutral (นะ / เลย / แล้ว, never ครับ/ค่ะ) and calls the user คุณ. A jar is
// a โหล, a spend is a รายการ, the day's line is ยอด (เส้น when it is playing the opponent).
export const thInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
