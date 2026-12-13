import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

// {provider} is a mail service's name (Gmail, Outlook) and {address} an email address; both are
// followed by a noun or a colon, never a particle.
export const koReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': '주소 복사',
  'receiptEmail.share': '내 SpendMate 주소 공유',
  'receiptEmail.offline': '온라인이 되면 주소가 보여요',
  'receiptEmail.from': '보낸 곳: {address}',
  'receiptEmail.deviceMode': 'AI를 이 iPhone에서만 쓰는 동안 꺼짐',
  'receiptEmail.deviceMode.body':
    '영수증 이메일은 저희 서버가 메일을 읽어야 해서, SpendMate이 AI를 이 iPhone에서만 쓰는 동안은 꺼져 있어요. 대신 영수증을 공유하거나 스캔하세요.',
};
