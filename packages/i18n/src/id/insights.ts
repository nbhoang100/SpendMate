import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion says "aku" for itself and "kamu" for you, casual Jakarta texting with nih, deh, ya.
// The day's limit is "batas"; a jar is a "toples"; closing the day is "tutup hari".
export const idInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
