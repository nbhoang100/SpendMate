import type { Entry } from '../catalogue-types';
import type { enWorkYear } from '../en-work-year';

export const deWorkYear: { readonly [Key in keyof typeof enWorkYear]: Entry } = {};
