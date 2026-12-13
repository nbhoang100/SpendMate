import type { Entry } from './catalogue-types';
import type { enPotsClose } from './en-pots-close';

export const viPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'Lấy từ hũ',
  'potsClose.ask.stays': 'Hôm nay vẫn {amount}',
  'potsClose.ask.allOfJar': 'Cả hũ',
  'potsClose.details.counts': 'Tính vào hôm nay',
  'potsClose.details.claimNo': 'Không',
  'potsClose.details.claimYes': 'Có',
};
