import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const koMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': '월',
  'onboarding.pay.day1': '화',
  'onboarding.pay.day2': '수',
  'onboarding.pay.day3': '목',
  'onboarding.pay.day4': '금',
  'onboarding.pay.day5': '토',
  'onboarding.pay.day6': '일',
};
