import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const frPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'D’un bocal',
  'potsClose.ask.stays': 'Aujourd’hui reste à {amount}',
  'potsClose.ask.allOfJar': 'Tout le bocal',
  'potsClose.details.counts': 'Compte aujourd’hui',
  'potsClose.details.claimNo': 'Non',
  'potsClose.details.claimYes': 'Oui',
};
