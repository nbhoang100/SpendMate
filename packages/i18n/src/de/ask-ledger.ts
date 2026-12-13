import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// `{range}` never opens a sentence, so it can stay lowercase wherever it lands.
export const deAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
