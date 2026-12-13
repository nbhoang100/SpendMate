import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// The Vietnamese examples are what the parser reads, so they stay as they are.
export const jaAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
