import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 해요체 throughout; the companion's lines are a touch more casual. The close is 마감, Future you is
// 미래의 나, money in is 들어온 돈, bills are 고정비. Counters follow numbers: {count}건, {count}일.
export const koOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.bills.rent.name': '월세',
  'onboarding.bills.power.name': '전기·수도',
  'onboarding.bills.phone.name': '통신비',

  'onboarding.wallets.cash': '현금',

  'reminder.close.six': '여섯 시예요. 오늘을 마감할 시간이에요.',
  'reminder.close.at': '벌써 {time}. 오늘을 마감할 시간이에요.',

  'onboarding.category.food': '식비',
  'onboarding.category.drinks': '음료',
  'onboarding.category.transport': '교통',
  'onboarding.category.groceries': '장보기',
  'onboarding.category.shopping': '쇼핑',
  'onboarding.category.fun': '여가',
  'onboarding.category.health': '건강',
  'onboarding.category.home': '생활',
  'onboarding.category.family': '가족',
  'onboarding.category.gifts': '선물',
};
