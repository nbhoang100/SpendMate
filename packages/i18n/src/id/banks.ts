import type { Entry } from '../catalogue-types';
import type { enBanks } from '../en-banks';

// A wallet here is an e-wallet ("dompet digital"), not Apple's Wallet app.
export const idBanks: { readonly [Key in keyof typeof enBanks]: Entry } = {
  'banks.kind.bank': 'Bank',
  'banks.kind.wallet': 'Dompet digital',
};
