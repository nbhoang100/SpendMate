import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// "Can I afford" is "ist … drin?", the everyday German for it. Pot names sit in „ “ after "Glas".
export const deAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
