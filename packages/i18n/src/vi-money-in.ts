import type { Entry } from './catalogue-types';
import type { enMoneyIn } from './en-money-in';

// A jar is a "hũ"; Future you is "Tương lai" (see vi-pots.ts).
export const viMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'Tiền vào',

  'moneyIn.row.tag': 'Tiền vào',

  'moneyIn.row.pay': 'Lương của bạn',
};
