import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// The payday wheel reads „Gehalt am [25.] jedes Monats“; every ordinal form is "{n}.".
export const deOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'Miete',
  'onboarding.bills.power.name': 'Strom & Wasser',
  'onboarding.bills.phone.name': 'Handy & Internet',

  'onboarding.wallets.cash': 'Bargeld',

  'reminder.close.six': 'Es ist sechs. Zeit, deinen Tag abzuschließen.',
  'reminder.close.at': 'Es ist {time}. Zeit, deinen Tag abzuschließen.',

  'onboarding.category.food': 'Essen',
  'onboarding.category.drinks': 'Getränke',
  'onboarding.category.transport': 'Verkehr',
  'onboarding.category.groceries': 'Einkauf',
  'onboarding.category.shopping': 'Shopping',
  'onboarding.category.fun': 'Freizeit',
  'onboarding.category.health': 'Gesundheit',
  'onboarding.category.home': 'Zuhause',
  'onboarding.category.family': 'Familie',
  'onboarding.category.gifts': 'Geschenke',
};
