import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const frBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'Banque',
  'banks.kind.wallet': 'Portefeuille',
};
