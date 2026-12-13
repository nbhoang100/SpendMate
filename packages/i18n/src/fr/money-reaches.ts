import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const frMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'lun',
  'onboarding.pay.day1': 'mar',
  'onboarding.pay.day2': 'mer',
  'onboarding.pay.day3': 'jeu',
  'onboarding.pay.day4': 'ven',
  'onboarding.pay.day5': 'sam',
  'onboarding.pay.day6': 'dim',
};
