import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const koMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': '들어온 돈',
  'moneyIn.row.tag': '들어온 돈',
  'moneyIn.row.pay': '내 월급',
};
