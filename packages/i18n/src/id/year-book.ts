import type { Entry } from '../catalogue-types';
import type { enYearBook } from '../en-year-book';

// The year book is "buku tahunan"; it is bound ("dijilid") on 31 December.
export const idYearBook: { readonly [Key in keyof typeof enYearBook]: Entry } = {};
