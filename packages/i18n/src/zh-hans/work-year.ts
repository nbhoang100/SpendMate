import type { Entry } from '../catalogue-types';
import type { enWorkYear } from '../en-work-year';

export const zhHansWorkYear: { readonly [Key in keyof typeof enWorkYear]: Entry } = {};
