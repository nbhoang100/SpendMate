import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Same voice as the companion: เรา for 6pm, คุณ for you. The close is ปิดวัน; Future you is
// ตัวคุณในอนาคต; money in is เงินเข้า. The amount wheels name Thai place values (แสน, หมื่น).
export const thOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'ย้อนกลับ',
  'onboarding.continue': 'ต่อไป',

  'onboarding.income.sub': 'แต่ละเดือนได้รับประมาณเท่าไหร่ หลังหักภาษี หมุนเพื่อตั้งค่า',
  'onboarding.income.daily': 'ราววันละ {amount} ก่อนหักบิล',
  'onboarding.income.currency': 'กำลังคิดเป็น {currency} · เปลี่ยน',
  'onboarding.income.hundredMillions': 'หลักร้อยล้านดอง',
  'onboarding.income.millions': 'หลักล้านดอง',
  'onboarding.income.hundreds': 'หลักแสน',
  'onboarding.wheel.unit': 'ทีละ {amount}',
  'onboarding.wheel.drag': 'ลากวงล้อ',
  'onboarding.wheel.tap': 'แตะตัวเลข',
  'onboarding.wheel.type': 'พิมพ์จำนวนเงิน',
  'onboarding.payday.title': 'วันเงินเดือนออก',
  'onboarding.payday.lastDay': 'สิ้นเดือน',
  'onboarding.payday.varies': 'ไม่แน่นอน',
  'onboarding.payday.paidOnDay': 'เงินเดือนออกวันที่ {day} ของทุกเดือน',
  'onboarding.payday.lastDayNote': 'วันสุดท้ายของทุกเดือน',
  'onboarding.payday.variesNote':
    'ฟรีแลนซ์หรือทำงานเป็นกะ? ตัวเลขด้านบนจะใช้เป็นรายได้ประมาณต่อเดือน แก้ไขได้ทุกเมื่อ',
  'onboarding.day.one': '{n}',
  'onboarding.day.two': '{n}',
  'onboarding.day.few': '{n}',
  'onboarding.day.other': '{n}',

  'onboarding.bills.rent.name': 'ค่าเช่า',
  'onboarding.bills.power.name': 'ค่าน้ำค่าไฟ',
  'onboarding.bills.phone.name': 'ค่าโทรและเน็ต',
  'onboarding.bills.millions': 'หลักล้าน',
  'onboarding.bills.hundreds': 'หลักแสน',
  'onboarding.bills.tens': 'หลักหมื่น',

  'onboarding.wallets.cash': 'เงินสด',

  'reminder.close.six': 'หกโมงแล้ว ได้เวลาปิดวัน',
  'reminder.close.at': '{time} แล้ว ได้เวลาปิดวัน',

  'onboarding.reveal.sincePayday': 'ตั้งแต่เงินเดือนออกเมื่อ {date} ใช้ไปราว {amount}',
  'onboarding.reveal.sincePaydayEdit': 'เปลี่ยนยอดที่ใช้ไปตั้งแต่เงินเดือนออก',
  'onboarding.reveal.sincePaydayHint': 'ไม่นับบิลประจำ ตัวเลขคร่าวๆ ก็พอ',
  'onboarding.reveal.sincePaydayDone': 'เสร็จสิ้น',
  'onboarding.reveal.futureAtPayday': 'เริ่มเก็บให้ตัวคุณในอนาคตตอนเงินเดือนออก',
  'onboarding.reveal.futureAtPaydayNote': 'เดือนนี้ใช้ไปหมดแล้ว ตัวคุณในอนาคตจะเริ่มวันที่ {date}',

  'onboarding.category.food': 'อาหาร',
  'onboarding.category.drinks': 'เครื่องดื่ม',
  'onboarding.category.transport': 'เดินทาง',
  'onboarding.category.groceries': 'จ่ายตลาด',
  'onboarding.category.shopping': 'ช้อปปิ้ง',
  'onboarding.category.fun': 'บันเทิง',
  'onboarding.category.health': 'สุขภาพ',
  'onboarding.category.home': 'บ้าน',
  'onboarding.category.family': 'ครอบครัว',
  'onboarding.category.gifts': 'ของขวัญ',
};
