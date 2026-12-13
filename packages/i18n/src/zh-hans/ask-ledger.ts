import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// `{range}` and `{against}` are time words placed before the verb, as Chinese puts them
// (你本周花了…), so every range reads as an adverb of time.
export const zhHansAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
