import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 6pm speaks as "aku" and calls you "kamu". The close is "tutup hari"; Future you is "kamu di
// masa depan"; money in is "uang masuk"; payday is "gajian".
export const idOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'Sewa',
  'onboarding.bills.power.name': 'Listrik & air',
  'onboarding.bills.phone.name': 'HP & internet',

  'onboarding.wallets.cash': 'Tunai',

  'reminder.close.six': 'Sudah jam enam. Saatnya tutup harimu.',
  'reminder.close.at': 'Sudah jam {time}. Saatnya tutup harimu.',

  'onboarding.category.food': 'Makan',
  'onboarding.category.drinks': 'Minuman',
  'onboarding.category.transport': 'Transpor',
  'onboarding.category.groceries': 'Dapur',
  'onboarding.category.shopping': 'Belanja',
  'onboarding.category.fun': 'Hiburan',
  'onboarding.category.health': 'Kesehatan',
  'onboarding.category.home': 'Rumah',
  'onboarding.category.family': 'Keluarga',
  'onboarding.category.gifts': 'Hadiah',
};
