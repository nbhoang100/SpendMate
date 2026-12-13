import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion says 我 for itself and 你 for the user, like a friend texting. The daily line is
// 额度; a jar is 罐子; the close is 日结. Roast teases the habit, never the person.
export const zhHansInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
