import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// `{range}` is always followed by は or の so every range reads as a noun phrase.
export const jaAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
