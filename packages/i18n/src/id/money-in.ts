import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const idMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'Uang masuk',
  'moneyIn.row.tag': 'Uang masuk',
  'moneyIn.row.pay': 'Gajimu',
};
