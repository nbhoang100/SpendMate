import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const thFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'เลขที่ {no}',
  'firstCatch.slip.stamp': 'จับได้',
  'firstCatch.slip.toYourself': 'ให้ตัวเอง',
  'firstCatch.slip.moneyIn': 'เงินเข้า',
  'firstCatch.slip.note.alert': 'อ่านจากแจ้งเตือนของ {bank}',
  'firstCatch.slip.note.alertPlain': 'อ่านจากแจ้งเตือนธนาคาร',
  'firstCatch.slip.note.shared': 'อ่านจากใบเสร็จที่คุณแชร์ บนเครื่องนี้',
  'firstCatch.slip.note.applePay': 'จับได้จากการแตะ Wallet ผ่านคำสั่งลัด',
  'firstCatch.slip.note.email': 'อ่านจากอีเมลที่ส่งต่อ',
  'firstCatch.slip.note.qr': 'อ่านจากโค้ดที่คุณสแกน',
  'firstCatch.slip.notCounted': '{note} · ไม่นับ',
  'firstCatch.fix.access': 'ดูสิทธิ์เข้าถึง',
  'companion.firstCatch.soft': 'ต่อจากนี้ทุกรายการจะมาแบบนี้ ตอนหกโมงคุณแค่ตอบตกลง',
  'companion.firstCatch.cheeky': 'เสร็จไปหนึ่ง ที่เหลือมาเอง หกโมงแค่พยักหน้า',
  'companion.firstCatch.roast': 'เห็นไหม ไม่ต้องทำอะไรเลย หกโมงแค่ตอบตกลง คุณเองก็ทำได้',
  'companion.firstCatch.plain': 'จับได้แล้ว รายการอื่นจะมาแบบเดียวกัน',
  'companion.firstCatchWaiting.soft': 'ยังไม่เห็นอะไรเลย ให้เข้าไปดูหน่อยได้ไหม',
  'companion.firstCatchWaiting.cheeky': 'ยังไม่มีอะไรมาถึงเลย ให้เข้าไปดูหน่อยได้ไหม',
  'companion.firstCatchWaiting.roast': 'เฝ้ากล่องจดหมายว่างเปล่าอยู่นะ ให้เข้าไปหน่อยได้ไหม',
  'companion.firstCatchWaiting.plain': 'ยังไม่มีรายการที่จับได้',

  'testAlert.send': 'ส่งแจ้งเตือนทดสอบ',
  'testAlert.sent': 'ส่งแล้ว กำลังรอให้มาถึง…',
  'testAlert.works': 'ใช้ได้แล้ว แจ้งเตือนธนาคารจริงก็จะมาถึงแบบเดียวกัน',
  'testAlert.nothing': 'ยังไม่มีอะไรมาถึง ลองดูว่า SpendMate ยังมีสิทธิ์เข้าถึงการแจ้งเตือนอยู่ไหม',
  'testAlert.nothingShortcut':
    'ยังไม่มีอะไรมาถึง ในแอปคำสั่งลัด ลองดูว่าระบบอัตโนมัติเปิดอยู่ไหม และ SpendMate อยู่ในรายการแอปหรือเปล่า',
  'testAlert.blocked': 'SpendMate ยังไม่ได้รับอนุญาตให้ส่งการแจ้งเตือน จึงส่งทดสอบไม่ได้',
  'testAlert.failed': 'ส่งทดสอบไม่สำเร็จ ลองอีกครั้ง',
  'testAlert.retry': 'ส่งอีกครั้ง',
  'testAlert.notice.title': 'SpendMate · แจ้งเตือนทดสอบ',
  'testAlert.notice.body': 'ทดสอบ: จ่าย {amount} นี่ไม่ใช่การจ่ายเงินจริง',
  'testAlert.channel': 'แจ้งเตือนทดสอบ',
  'testAlert.slip.note': 'แค่ทดสอบ ไม่ใช่การจ่ายเงิน ไม่มีอะไรถูกบันทึก',
  'testAlert.firstTry':
    'ยังไม่มีอะไรมาถึง หลังติดตั้งหรืออัปเดต iPhone อาจพลาดครั้งแรกได้ ลองส่งอีกครั้ง',
  'testAlert.stillNothing':
    'ยังไม่มาอีก? ในแอปคำสั่งลัด ดูว่าเปิด ระบบอัตโนมัติ แล้ว และมี SpendMate อยู่ในรายการแอป',
};
