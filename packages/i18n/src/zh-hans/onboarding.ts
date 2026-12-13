import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Same voice as the companion: 我 for 6pm, 你 for you. The close is 日结, closing is 结束今天;
// Future you is 未来的你; money in is 进账. The payday wheel reads 每月 [25 日] 发薪.
export const zhHansOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': '房租',
  'onboarding.bills.power.name': '水电',
  'onboarding.bills.phone.name': '话费和网费',

  'onboarding.wallets.cash': '现金',

  'reminder.close.six': '六点了。该结束今天了。',
  'reminder.close.at': '{time} 了。该结束今天了。',

  'onboarding.category.food': '餐饮',
  'onboarding.category.drinks': '饮品',
  'onboarding.category.transport': '交通',
  'onboarding.category.groceries': '买菜',
  'onboarding.category.shopping': '购物',
  'onboarding.category.fun': '娱乐',
  'onboarding.category.health': '健康',
  'onboarding.category.home': '居家',
  'onboarding.category.family': '家人',
  'onboarding.category.gifts': '礼物',
};
