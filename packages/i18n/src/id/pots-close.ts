import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const idPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'Dari toples',
  'potsClose.ask.stays': 'Hari ini tetap {amount}',
  'potsClose.ask.allOfJar': 'Seluruh toples',
  'potsClose.details.counts': 'Dihitung hari ini',
  'potsClose.details.claimNo': 'Tidak',
  'potsClose.details.claimYes': 'Ya',
};
