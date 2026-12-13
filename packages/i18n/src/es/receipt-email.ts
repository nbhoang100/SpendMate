import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

// "Correo de recibos" is the feature; a mail service's own confirm step is named plainly.
export const esReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'Copiar dirección',
  'receiptEmail.share': 'Compartir tu dirección de SpendMate',
  'receiptEmail.offline': 'Tu dirección aparece cuando tengas conexión',
  'receiptEmail.from': 'De {address}',
  'receiptEmail.deviceMode': 'Desactivado mientras la IA siga en este iPhone',
  'receiptEmail.deviceMode.body':
    'El correo de recibos necesita que nuestro servidor lea tu correo, así que está desactivado mientras SpendMate mantenga la IA en este iPhone. Comparte el ticket o escanéalo.',
};
