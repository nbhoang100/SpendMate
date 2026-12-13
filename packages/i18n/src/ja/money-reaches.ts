import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const jaMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': '月',
  'onboarding.pay.day1': '火',
  'onboarding.pay.day2': '水',
  'onboarding.pay.day3': '木',
  'onboarding.pay.day4': '金',
  'onboarding.pay.day5': '土',
  'onboarding.pay.day6': '日',
};
