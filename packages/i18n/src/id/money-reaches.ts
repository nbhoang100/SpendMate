import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const idMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'Sen',
  'onboarding.pay.day1': 'Sel',
  'onboarding.pay.day2': 'Rab',
  'onboarding.pay.day3': 'Kam',
  'onboarding.pay.day4': 'Jum',
  'onboarding.pay.day5': 'Sab',
  'onboarding.pay.day6': 'Min',
};
