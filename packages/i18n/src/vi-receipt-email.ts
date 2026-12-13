import type { Entry } from './catalogue-types';
import type { enReceiptEmail } from './en-receipt-email';

export const viReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'Sao chép địa chỉ',
  'receiptEmail.share': 'Chia sẻ địa chỉ SpendMate của bạn',
  'receiptEmail.offline': 'Địa chỉ của bạn hiện ra khi có mạng',
  'receiptEmail.from': 'Từ {address}',
  'receiptEmail.deviceMode': 'Tắt khi AI chạy ngay trên iPhone',
  'receiptEmail.deviceMode.body':
    'Biên lai qua email cần máy chủ của chúng tôi đọc thư, nên tính năng này tắt khi SpendMate giữ AI ngay trên iPhone. Bạn có thể chia sẻ hoặc quét biên lai thay thế.',
};
