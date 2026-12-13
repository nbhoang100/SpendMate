import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// Budget together is ふたりで家計; a shared jar is a 共有の瓶.
export const jaTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
