import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const thShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': 'แชร์',
  'shareCards.sheetTitle': 'แชร์',
  'shareCards.story': 'สตอรี่',
  'shareCards.post': 'โพสต์',
  'shareCards.showAmounts': 'แสดงยอดเงิน',
  'shareCards.hiddenSub': 'ซ่อนอยู่: เห็นแค่สัดส่วนและจำนวนครั้ง',
  'shareCards.shownSub': 'แสดงอยู่: ยอดเงินทุกยอดบนการ์ด',
  'shareCards.shareImage': 'แชร์รูป',
  'shareCards.year.title': 'ปี {year} ของฉัน ในรูปใบเสร็จ',
  'shareCards.year.receipt': 'SpendMate · ปี',
  'shareCards.year.no': 'เลขที่ {year}',
  'shareCards.year.closed': 'คืนที่ปิดวัน',
  'shareCards.year.noSpend': 'วันที่ไม่ใช้เงิน',
  'shareCards.year.setAside': 'เก็บไว้',
  'shareCards.year.biggest': 'กระปุกใหญ่สุด',
  'shareCards.year.none': 'ยังไม่มี',
  'shareCards.goal.kicker': 'เก็บครบแล้ว · {month}',
  'shareCards.goal.title': '{jar}: ครบ {amount}',
  'shareCards.habit.kicker': '{month} ของฉัน',
  'shareCards.habit.title': '{name} ×{count}',
  'shareCards.habit.spent': 'รวม {amount}',
  'shareCards.habit.switchHint': 'แตะหัวข้อเพื่อสลับระหว่างร้านกับหมวดหมู่',
  'shareCards.streak.title': { other: '{count} คืนติดกัน ปิดวันครบทุกคืน' },
};
