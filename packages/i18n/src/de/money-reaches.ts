import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const deMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'Mo',
  'onboarding.pay.day1': 'Di',
  'onboarding.pay.day2': 'Mi',
  'onboarding.pay.day3': 'Do',
  'onboarding.pay.day4': 'Fr',
  'onboarding.pay.day5': 'Sa',
  'onboarding.pay.day6': 'So',
};
