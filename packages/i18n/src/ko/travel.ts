import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

export const koTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': '통화 바꾸기',
};
