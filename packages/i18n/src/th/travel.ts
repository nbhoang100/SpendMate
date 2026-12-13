import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

export const thTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'เปลี่ยนสกุลเงิน',
};
