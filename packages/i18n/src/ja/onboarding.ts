import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Interface in friendly です・ます; the companion lines (onboarding.line.*) are casual (だね、よ).
// The close is 締め, Future you is 未来の自分, money in is 入金.
export const jaOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': '家賃',
  'onboarding.bills.power.name': '電気・水道',
  'onboarding.bills.phone.name': 'スマホ・ネット',

  'onboarding.wallets.cash': '現金',

  'reminder.close.six': '6時です。今日を締めましょう。',
  'reminder.close.at': '{time}です。今日を締めましょう。',

  'onboarding.category.food': '食事',
  'onboarding.category.drinks': 'ドリンク',
  'onboarding.category.transport': '交通',
  'onboarding.category.groceries': '食料品',
  'onboarding.category.shopping': '買い物',
  'onboarding.category.fun': '遊び',
  'onboarding.category.health': '健康',
  'onboarding.category.home': '住まい',
  'onboarding.category.family': '家族',
  'onboarding.category.gifts': 'ギフト',
};
