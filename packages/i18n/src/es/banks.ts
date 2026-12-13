import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const esBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'Banco',
  'banks.kind.wallet': 'Monedero',
};
