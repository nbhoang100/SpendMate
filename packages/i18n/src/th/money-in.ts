import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const thMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'เงินเข้า',
  'moneyIn.row.tag': 'เงินเข้า',
  'moneyIn.row.pay': 'เงินเดือนของคุณ',
};
