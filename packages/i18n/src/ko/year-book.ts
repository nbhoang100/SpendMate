import type { Entry } from '../catalogue-types';
import type { enYearBook } from '../en-year-book';

export const koYearBook: { readonly [Key in keyof typeof enYearBook]: Entry } = {};
