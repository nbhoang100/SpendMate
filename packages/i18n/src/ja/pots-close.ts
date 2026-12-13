import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const jaPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '瓶から',
  'potsClose.ask.stays': '今日は{amount}のまま',
  'potsClose.ask.allOfJar': '瓶ぜんぶ',
  'potsClose.details.counts': '今日の分',
  'potsClose.details.claimNo': 'いいえ',
  'potsClose.details.claimYes': 'はい',
};
