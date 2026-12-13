import type { Entry } from '../catalogue-types';
import type { enTravel } from '../en-travel';

// Travel mode is "Mode perjalanan"; the home currency shows "di bawahnya" (underneath).
export const idTravel: { readonly [Key in keyof typeof enTravel]: Entry } = {
  'travel.quick.currency': 'Ganti mata uang',
};
