import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const esPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'De un bote',
  'potsClose.ask.stays': 'Hoy sigue en {amount}',
  'potsClose.ask.allOfJar': 'Todo el bote',
  'potsClose.details.counts': 'Cuenta para hoy',
  'potsClose.details.claimNo': 'No',
  'potsClose.details.claimYes': 'Sí',
};
