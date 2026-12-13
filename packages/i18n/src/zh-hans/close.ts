import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// The swipe words are the glossary's: 保留 / 修改 / 不是我的. The receipt's handwritten notes
// stay lowercase-quiet in tone, without full stops where the English drops them.
export const zhHansClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': '扫码支付 · 你还没说成功没有',
  'close.bill.thisMonth': '只有这个月',
  'close.bill.fromNow': '以后都这样',
};
