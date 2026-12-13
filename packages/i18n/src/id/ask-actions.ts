import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// Spoken examples stay in Vietnamese, as the English keeps them (“trà sữa 45k”).
export const idAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
