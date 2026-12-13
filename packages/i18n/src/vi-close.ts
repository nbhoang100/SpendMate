import type { Entry } from './catalogue-types';
import type { enClose } from './en-close';

export const viClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'Trả bằng QR · bạn chưa nói đã thành công chưa',
  'close.bill.thisMonth': 'Chỉ tháng này',
  'close.bill.fromNow': 'Từ giờ trở đi',
};
