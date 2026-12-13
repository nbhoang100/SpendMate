import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const zhHansPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '从罐子里',
  'potsClose.ask.stays': '今天仍是{amount}',
  'potsClose.ask.allOfJar': '整罐',
  'potsClose.details.counts': '算在今天',
  'potsClose.details.claimNo': '否',
  'potsClose.details.claimYes': '是',
};
