import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// "Presupuesto en pareja" is the feature's name; a shared jar is a "frasco compartido". Apple's
// button is "Iniciar sesión con Apple", as iOS writes it.
export const esTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
