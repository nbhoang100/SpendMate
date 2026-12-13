import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// The swipe words follow the glossary (Behalten, Ändern, Nicht meins); the receipt speaks to Zukunfts-Ich.
export const deClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'Per QR bezahlt · ob es durchging, hast du nicht gesagt',
  'close.bill.thisMonth': 'Nur diesen Monat',
  'close.bill.fromNow': 'Ab jetzt immer',
};
