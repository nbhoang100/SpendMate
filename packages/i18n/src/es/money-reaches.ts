import type { Entry } from '../catalogue-types';
import type { enMoneyReaches } from '../en-money-reaches';

export const esMoneyReaches: { readonly [Key in keyof typeof enMoneyReaches]: Entry } = {
  'onboarding.pay.day0': 'lun',
  'onboarding.pay.day1': 'mar',
  'onboarding.pay.day2': 'mié',
  'onboarding.pay.day3': 'jue',
  'onboarding.pay.day4': 'vie',
  'onboarding.pay.day5': 'sáb',
  'onboarding.pay.day6': 'dom',
};
