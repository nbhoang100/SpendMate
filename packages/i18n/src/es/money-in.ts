import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const esMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'Dinero que entra',
  'moneyIn.row.tag': 'Dinero que entra',
  'moneyIn.row.pay': 'Tu sueldo',
};
