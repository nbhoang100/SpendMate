import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// Ask speaks as the companion (“aku”, “kamu”) but keeps answers plain: the number first, then why.
export const idAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
