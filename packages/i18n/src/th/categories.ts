import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

export const thCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'สี',
  'categories.edit.locked': 'มากับ SpendMate Max',
  'categories.pack.free': 'ฟรี · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'พื้นฐาน',
  'categories.pack.street': 'ของกินริมทางและเครื่องดื่ม',
  'categories.pack.move': 'การเดินทาง',
  'categories.pack.home': 'บ้านและบิล',
  'categories.pack.shop': 'ช้อปปิ้งและแต่งตัว',
  'categories.pack.body': 'กายและใจ',
  'categories.pack.out': 'ออกไปเที่ยว',
  'categories.pack.people': 'คนและสัตว์เลี้ยง',
  'categories.pack.money': 'เงิน ของขวัญ และเทศกาล',
  'categories.other': 'อื่นๆ',
};
