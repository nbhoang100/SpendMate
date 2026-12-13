import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const esWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.card.title': 'Trabajo',
};
