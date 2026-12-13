import type { Entry } from './catalogue-types';
import type { enOwed } from './en-owed';

// "Đòi" for Ask and "Bao luôn" for Cover it, as the design writes them.
export const viOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

};
