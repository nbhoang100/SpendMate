import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// Ask doing things, always confirmed first, and how 6pm works in a few plain sentences. The spoken
// examples stay in Vietnamese, as the English keeps them.
export const esAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
