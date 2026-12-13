import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const dePotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'Aus einem Glas',
  'potsClose.ask.stays': 'Heute bleibt bei {amount}',
  'potsClose.ask.allOfJar': 'Das ganze Glas',
  'potsClose.details.counts': 'Zählt für heute',
  'potsClose.details.claimNo': 'Nein',
  'potsClose.details.claimYes': 'Ja',
};
