import type { Entry } from './catalogue-types';
import type { enCategories } from './en-categories';

export const viCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'Màu',
  'categories.edit.locked': 'Có trong SpendMate Max',
  'categories.pack.free': 'Miễn phí · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'Cơ bản',
  'categories.pack.street': 'Ăn vặt & đồ uống',
  'categories.pack.move': 'Đi lại',
  'categories.pack.home': 'Nhà cửa & hoá đơn',
  'categories.pack.shop': 'Mua sắm & làm đẹp',
  'categories.pack.body': 'Sức khoẻ & tinh thần',
  'categories.pack.out': 'Đi chơi',
  'categories.pack.people': 'Gia đình & thú cưng',
  'categories.pack.money': 'Tiền, quà & Tết',
  'categories.other': 'Khác',
};
