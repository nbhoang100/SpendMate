import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const thPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'จากโหล',
  'potsClose.ask.stays': 'วันนี้ยังเหลือ {amount}',
  'potsClose.ask.allOfJar': 'ทั้งโหล',
  'potsClose.details.counts': 'นับเป็นของวันนี้',
  'potsClose.details.claimNo': 'ไม่',
  'potsClose.details.claimYes': 'ใช่',
};
