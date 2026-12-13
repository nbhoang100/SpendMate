import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// Each {range} is a time phrase that needs no particle (오늘, 이번 주, 월급날 이후), so it opens the
// sentence. Spends are counted with 건, visits with 번.
export const koAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
