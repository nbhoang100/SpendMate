import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const zhHansBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': '银行',
  'banks.kind.wallet': '电子钱包',
};
