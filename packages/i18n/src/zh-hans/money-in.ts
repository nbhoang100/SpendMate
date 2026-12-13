import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const zhHansMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': '进账',
  'moneyIn.row.tag': '进账',
  'moneyIn.row.pay': '你的工资',
};
