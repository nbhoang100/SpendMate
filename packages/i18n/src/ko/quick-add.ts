import type { Entry } from '../catalogue-types';
import type { enQuickAdd } from '../en-quick-add';

export const koQuickAdd: { readonly [Key in keyof typeof enQuickAdd]: Entry } = {};
