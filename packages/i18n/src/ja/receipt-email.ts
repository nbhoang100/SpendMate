import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

export const jaReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'アドレスをコピー',
  'receiptEmail.share': 'SpendMateのアドレスを共有',
  'receiptEmail.offline': 'オンラインになるとアドレスが表示されます',
  'receiptEmail.from': '{address}から',
  'receiptEmail.deviceMode': 'AIがこのiPhoneの中だけの間はオフ',
  'receiptEmail.deviceMode.body':
    'レシートメールはサーバーでメールを読む必要があるため、SpendMateがAIをこのiPhoneの中だけで使っている間はオフになります。代わりにレシートを共有するか、スキャンしてください。',
};
