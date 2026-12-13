import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// The payday wheel reads « Payé le » [25] « de chaque mois »: every day form is the bare number.
// Siri's own phrase is the French one (« Noter dans 6pm »), as `native.appShortcuts` registers it.
export const frOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'Loyer',
  'onboarding.bills.power.name': 'Eau et électricité',
  'onboarding.bills.phone.name': 'Mobile et internet',

  'onboarding.wallets.cash': 'Espèces',

  'reminder.close.six': 'Il est 18 h. L’heure de clôturer ta journée.',
  'reminder.close.at': 'Il est {time}. L’heure de clôturer ta journée.',

  'onboarding.category.food': 'Repas',
  'onboarding.category.drinks': 'Boissons',
  'onboarding.category.transport': 'Transports',
  'onboarding.category.groceries': 'Courses',
  'onboarding.category.shopping': 'Achats',
  'onboarding.category.fun': 'Loisirs',
  'onboarding.category.health': 'Santé',
  'onboarding.category.home': 'Maison',
  'onboarding.category.family': 'Famille',
  'onboarding.category.gifts': 'Cadeaux',
};
