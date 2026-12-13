import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// Ask talks like the companion: « je » and « tu », short answers that show the sum.
export const frAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
