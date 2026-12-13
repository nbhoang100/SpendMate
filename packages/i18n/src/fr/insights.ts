import type { Entry } from '../catalogue-types';
import type { enInsights } from '../en-insights';

// The companion says "je" and "tu", like a friend texting. The daily line is "la barre" in the
// personality lines and "le chiffre du jour" in plain ones; a jar is a "bocal".
export const frInsights: { readonly [Key in keyof typeof enInsights]: Entry } = {};
