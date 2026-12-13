import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Same voice as the companion: เรา for 6pm, คุณ for you. The close is ปิดวัน; Future you is
// ตัวคุณในอนาคต; money in is เงินเข้า. The amount wheels name Thai place values (แสน, หมื่น).
export const thOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'ค่าเช่า',
  'onboarding.bills.power.name': 'ค่าน้ำค่าไฟ',
  'onboarding.bills.phone.name': 'ค่าโทรและเน็ต',

  'onboarding.wallets.cash': 'เงินสด',

  'reminder.close.six': 'หกโมงแล้ว ได้เวลาปิดวัน',
  'reminder.close.at': '{time} แล้ว ได้เวลาปิดวัน',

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
