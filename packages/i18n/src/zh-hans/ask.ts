import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// Ask 6pm is 问问 6pm; the companion answers as 我. Row labels stay short for the answer cards.
export const zhHansAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
