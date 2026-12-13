import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// Kickers are short nouns (Japanese has no case). The receipt's handwritten notes stay casual.
export const jaClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'QRで支払い · 完了したかは未確認',
  'close.bill.thisMonth': '今月だけ',
  'close.bill.fromNow': '今後ずっと',
};
