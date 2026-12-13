import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const zhHansMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': '周一',
  'onboarding.pay.day1': '周二',
  'onboarding.pay.day2': '周三',
  'onboarding.pay.day3': '周四',
  'onboarding.pay.day4': '周五',
  'onboarding.pay.day5': '周六',
  'onboarding.pay.day6': '周日',
};
