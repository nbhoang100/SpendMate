import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

export const frTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'Changer de devise',
};
