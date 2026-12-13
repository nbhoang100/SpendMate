import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const zhHansOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

};
