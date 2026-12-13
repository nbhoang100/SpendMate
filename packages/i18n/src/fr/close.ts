import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// Spends are « dépenses » (feminine); counts that would need agreement are written as « label : n ».
export const frClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'Payé par QR · tu n’as pas dit si c’est passé',
  'close.bill.thisMonth': 'Juste ce mois-ci',
  'close.bill.fromNow': 'À partir de maintenant',
};
