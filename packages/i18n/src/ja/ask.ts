import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// 6pm answers in friendly です・ます; the suggested questions are the user's own casual voice.
export const jaAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
