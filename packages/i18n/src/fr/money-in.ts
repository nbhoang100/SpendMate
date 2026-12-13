import type { Entry } from '../catalogue-types';
import type { enMoneyIn } from '../en-money-in';

export const frMoneyIn: { readonly [Key in keyof typeof enMoneyIn]: Entry } = {
  'moneyIn.name': 'Rentrée d’argent',
  'moneyIn.row.tag': 'Rentrée d’argent',
  'moneyIn.row.pay': 'Ton salaire',
};
