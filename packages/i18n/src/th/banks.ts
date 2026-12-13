import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const thBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'ธนาคาร',
  'banks.kind.wallet': 'วอลเล็ต',
};
