import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// The spoken examples stay Vietnamese, as in English: they are what the parser reads.
export const deAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
