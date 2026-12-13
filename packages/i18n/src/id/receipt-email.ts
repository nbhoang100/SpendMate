import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

export const idReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'Salin alamat',
  'receiptEmail.share': 'Bagikan alamat SpendMate-mu',
  'receiptEmail.offline': 'Alamatmu muncul begitu kamu online',
  'receiptEmail.from': 'Dari {address}',
  'receiptEmail.deviceMode': 'Mati selama AI tetap di iPhone ini',
  'receiptEmail.deviceMode.body':
    'Email struk butuh server kami untuk membaca emailmu, jadi fitur ini mati selama SpendMate menjaga AI tetap di iPhone ini. Bagikan atau pindai struknya saja.',
};
