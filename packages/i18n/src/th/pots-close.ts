import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const thPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'จากโหล',
  'potsClose.ask.title': 'จากโหล {jar} ไหม?',
  'potsClose.ask.stays': 'วันนี้ยังเหลือ {amount}',
  'potsClose.ask.yes': 'ใช่ จากโหล',
  'potsClose.ask.no': 'ไม่ นับเป็นของวันนี้',
  'potsClose.ask.allOfJar': 'ทั้งโหล',
  'potsClose.ask.tomorrow': 'พรุ่งนี้',
  'potsClose.ask.yesPart': 'ใช่ เอา {amount} จากโหล',
  'potsClose.ask.noAll': 'ไม่ นับทั้งหมด',
  'potsClose.ready.full': '{jar} เต็มแล้ว',
  'potsClose.ready.month': '{jar} คือเดือนนี้',
  'potsClose.ready.of': '{saved} จาก {target}',
  'potsClose.ready.earlyWeeks': { other: 'เร็วกว่ากำหนด {count} สัปดาห์' },
  'potsClose.ready.earlyMonths': { other: 'เร็วกว่ากำหนด {count} เดือน' },
  'potsClose.ready.earlyDays': { other: 'เร็วกว่ากำหนด {count} วัน' },
  'potsClose.ready.fromPayday': 'ตั้งแต่วันเงินเดือนออก วันละ',
  'potsClose.ready.lovely': 'เยี่ยม',
  'potsClose.ready.share': 'แชร์',
  'potsClose.ready.line.other.soft': 'พร้อมเมื่อคุณพร้อม',
  'potsClose.details.counts': 'นับเป็นของวันนี้',
  'potsClose.details.claimNo': 'ไม่',
  'potsClose.details.claimYes': 'ใช่',
};
