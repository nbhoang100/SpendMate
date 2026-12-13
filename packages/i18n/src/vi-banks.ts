import type { Entry } from './catalogue-types';
import type { enBanks } from './en-banks';

export const viBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'Ngân hàng',
  'banks.kind.wallet': 'Ví điện tử',
};
