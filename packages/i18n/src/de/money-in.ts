import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const deMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'Einnahme',
  'moneyIn.row.tag': 'Einnahme',
  'moneyIn.row.pay': 'Dein Gehalt',
};
