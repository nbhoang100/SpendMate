import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// 6pm answers as “เรา”, gender-neutral and calm; the numbers carry the answer, the words stay short.
export const thAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
