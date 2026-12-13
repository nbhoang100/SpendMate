import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

export const frReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'Copier l’adresse',
  'receiptEmail.share': 'Partager ton adresse SpendMate',
  'receiptEmail.offline': 'Ton adresse s’affiche une fois en ligne',
  'receiptEmail.from': 'De {address}',
  'receiptEmail.deviceMode': 'Désactivé tant que l’IA reste sur cet iPhone',
  'receiptEmail.deviceMode.body':
    'Les tickets par e-mail ont besoin de notre serveur pour lire tes messages, donc c’est désactivé tant que SpendMate garde l’IA sur cet iPhone. Partage ou scanne plutôt le ticket.',
};
