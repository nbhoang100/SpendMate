import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 6pm talks in the first person and says "tú". The close is "el cierre"; Future you is "tu yo del
// futuro"; payday is "el día de cobro". Siri's phrase is the Spanish App Shortcut phrase.
export const esOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'Alquiler',
  'onboarding.bills.power.name': 'Luz y agua',
  'onboarding.bills.phone.name': 'Móvil e internet',

  'onboarding.wallets.cash': 'Efectivo',

  'reminder.close.six': 'Son las seis. Hora de cerrar tu día.',
  'reminder.close.at': 'Son las {time}. Hora de cerrar tu día.',

  'onboarding.category.food': 'Comida',
  'onboarding.category.drinks': 'Bebidas',
  'onboarding.category.transport': 'Transporte',
  'onboarding.category.groceries': 'Súper',
  'onboarding.category.shopping': 'Compras',
  'onboarding.category.fun': 'Ocio',
  'onboarding.category.health': 'Salud',
  'onboarding.category.home': 'Casa',
  'onboarding.category.family': 'Familia',
  'onboarding.category.gifts': 'Regalos',
};
