import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const jaBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': '銀行',
  'banks.kind.wallet': 'ウォレット',
};
