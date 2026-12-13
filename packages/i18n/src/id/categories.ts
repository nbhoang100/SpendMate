import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

// A merchant is a "toko"; a learned rule is an "aturan".
export const idCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'Warna',
  'categories.edit.locked': 'Ada di SpendMate Max',
  'categories.pack.free': 'Gratis · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'Kebutuhan pokok',
  'categories.pack.street': 'Jajanan & minuman',
  'categories.pack.move': 'Di perjalanan',
  'categories.pack.home': 'Rumah & tagihan',
  'categories.pack.shop': 'Belanja & gaya',
  'categories.pack.body': 'Tubuh & pikiran',
  'categories.pack.out': 'Jalan-jalan',
  'categories.pack.people': 'Orang & hewan',
  'categories.pack.money': 'Uang, hadiah & Tết',
  'categories.other': 'Lainnya',
};
