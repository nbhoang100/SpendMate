import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

export const esTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'Cambiar moneda',
};
