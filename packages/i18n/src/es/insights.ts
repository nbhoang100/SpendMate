import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion talks to "tú", short and warm, Spain-neutral. The day's line is "el límite" (the
// jokes may say "pasarse de la raya"); a jar is a "frasco"; closing the day is "el cierre".
export const esInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
