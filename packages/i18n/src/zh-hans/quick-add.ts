import type { Entry } from '../catalogue-types';
import type { enQuickAdd } from '../en-quick-add';

export const zhHansQuickAdd: { readonly [Key in keyof typeof enQuickAdd]: Entry } = {};
