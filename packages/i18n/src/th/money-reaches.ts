import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const thMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'จ.',
  'onboarding.pay.day1': 'อ.',
  'onboarding.pay.day2': 'พ.',
  'onboarding.pay.day3': 'พฤ.',
  'onboarding.pay.day4': 'ศ.',
  'onboarding.pay.day5': 'ส.',
  'onboarding.pay.day6': 'อา.',
};
