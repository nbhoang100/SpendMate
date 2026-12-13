import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// A shared jar is a « bocal commun ». French puts 0 and 1 in the same plural form, so the
// singular keeps its {count}.
export const frTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
