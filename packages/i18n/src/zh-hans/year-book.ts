import type { Entry } from '../catalogue-types';
import type { enYearBook } from '../en-year-book';

// 6PM stays in capitals on the cover, as the English prints it.
export const zhHansYearBook: { readonly [Key in keyof typeof enYearBook]: Entry } = {};
