import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// Ranges slot in after the amount (« Tu as dépensé 1,2M cette semaine »), so each reads as an
// adverb; a row label capitalises it. Dates arrive as « 9 octobre » and take « le ».
export const frAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
