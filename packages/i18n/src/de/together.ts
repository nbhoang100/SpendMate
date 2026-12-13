import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// A shared jar is a "gemeinsames Glas"; Apple's sign-in keeps its German name, "Mit Apple anmelden".
export const deTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
