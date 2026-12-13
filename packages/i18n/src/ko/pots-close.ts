import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const koPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '병에서',
  'potsClose.ask.stays': '오늘은 그대로 {amount}',
  'potsClose.ask.allOfJar': '병 전부',
  'potsClose.details.counts': '오늘로 계산',
  'potsClose.details.claimNo': '아니요',
  'potsClose.details.claimYes': '예',
};
