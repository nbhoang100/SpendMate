import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// Amount examples stay in the forms 6pm reads (45k, 10M), since the phone parses them as typed.
export const zhHansAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
