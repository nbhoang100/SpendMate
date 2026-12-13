import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// The close is 마감. Swipe words: 맞아요 (keep), 수정 (edit), 내 거 아님 (not mine). Receipt lines
// keep the till-slip voice: short noun phrases.
export const koClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'QR로 결제 · 완료됐는지 아직 몰라요',
  'close.bill.thisMonth': '이번 달만',
  'close.bill.fromNow': '앞으로 계속',
};
