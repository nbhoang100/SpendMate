import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// "Pillado" for what 6pm caught on its own; "Guardar" is the swipe right, so a saved edit says "cambios".
export const esClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'Pagado con QR · no dijiste si salió',
  'close.bill.thisMonth': 'Solo este mes',
  'close.bill.fromNow': 'A partir de ahora',
};
