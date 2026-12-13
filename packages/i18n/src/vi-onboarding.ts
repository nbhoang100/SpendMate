import type { Entry } from './catalogue-types';
import type { enOnboarding } from './en-onboarding';

// Same voice as the companion: "mình" for 6pm, "bạn" for you. The close is "chốt ngày"; Future
// you is "bạn của tương lai"; money in is "tiền vào".
export const viOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': 'Tiền nhà',
  'onboarding.bills.power.name': 'Điện nước',
  'onboarding.bills.phone.name': 'Điện thoại & mạng',

  'onboarding.wallets.cash': 'Tiền mặt',

  'reminder.close.six': 'Sáu giờ rồi. Chốt ngày thôi.',
  'reminder.close.at': '{time} rồi. Chốt ngày thôi.',

  'onboarding.category.food': 'Ăn uống',
  'onboarding.category.drinks': 'Đồ uống',
  'onboarding.category.transport': 'Đi lại',
  'onboarding.category.groceries': 'Đi chợ',
  'onboarding.category.shopping': 'Mua sắm',
  'onboarding.category.fun': 'Giải trí',
  'onboarding.category.health': 'Sức khỏe',
  'onboarding.category.home': 'Nhà cửa',
  'onboarding.category.family': 'Gia đình',
  'onboarding.category.gifts': 'Quà tặng',
};
