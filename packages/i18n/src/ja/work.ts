import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const jaWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.card.title': '仕事',
};
