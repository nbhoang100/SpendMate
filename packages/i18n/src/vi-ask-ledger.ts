import type { Entry } from './catalogue-types';
import type { enAskLedger } from './en-ask-ledger';

export const viAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
