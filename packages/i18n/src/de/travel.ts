import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

export const deTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'Währung wechseln',
};
