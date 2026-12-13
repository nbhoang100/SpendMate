import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const jaMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': '入金',
  'moneyIn.row.tag': '入金',
  'moneyIn.row.pay': 'あなたの給料',
};
