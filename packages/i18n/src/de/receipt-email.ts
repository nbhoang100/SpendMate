import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

export const deReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'Adresse kopieren',
  'receiptEmail.share': 'Deine SpendMate-Adresse teilen',
  'receiptEmail.offline': 'Deine Adresse erscheint, sobald du online bist',
  'receiptEmail.from': 'Von {address}',
  'receiptEmail.deviceMode': 'Aus, solange die KI auf diesem iPhone bleibt',
  'receiptEmail.deviceMode.body':
    'Für Beleg-E-Mails muss unser Server deine Mails lesen. Darum sind sie aus, solange SpendMate die KI auf diesem iPhone hält. Teil stattdessen einen Beleg oder scann ihn.',
};
