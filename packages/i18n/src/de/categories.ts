import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

export const deCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'Farbe',
  'categories.edit.locked': 'Gibt’s mit SpendMate Max',
  'categories.pack.free': 'Gratis · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'Das Wichtigste',
  'categories.pack.street': 'Streetfood & Getränke',
  'categories.pack.move': 'Unterwegs',
  'categories.pack.home': 'Wohnen & Rechnungen',
  'categories.pack.shop': 'Shopping & Style',
  'categories.pack.body': 'Körper & Geist',
  'categories.pack.out': 'Ausgehen',
  'categories.pack.people': 'Menschen & Haustiere',
  'categories.pack.money': 'Geld, Geschenke & Tết',
  'categories.other': 'Sonstiges',
};
