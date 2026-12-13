import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

export const koBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': '은행',
  'banks.kind.wallet': '전자지갑',
};
