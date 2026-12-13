import type { Entry } from './catalogue-types';
import type { enTravel } from './en-travel';

export const viTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'Đổi đơn vị tiền',
};
