import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// Each `{range}` carries its own preposition ("hoy", "en el último mes", "del 3 al 9"), so the
// answers read whichever range fills them. "Has gastado" covers past and current spans alike.
export const esAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
