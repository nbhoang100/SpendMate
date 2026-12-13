import type { Entry } from './catalogue-types';
import type { enMoneyReaches } from './en-money-reaches';

export const viMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'T2',
  'onboarding.pay.day1': 'T3',
  'onboarding.pay.day2': 'T4',
  'onboarding.pay.day3': 'T5',
  'onboarding.pay.day4': 'T6',
  'onboarding.pay.day5': 'T7',
  'onboarding.pay.day6': 'CN',
};
