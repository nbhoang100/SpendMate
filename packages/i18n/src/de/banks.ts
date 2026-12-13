import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const deBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'Bank',
  'banks.kind.wallet': 'E-Wallet',
};
