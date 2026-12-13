import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// `{range}` and `{against}` are the lowercase spans below, so each answer reads as one sentence.
export const idAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
