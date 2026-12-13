import type { Entry } from './catalogue-types';
import type { enAsk } from './en-ask';

export const viAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {} as const;
