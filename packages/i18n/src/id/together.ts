import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// “Anggaran bersama” is the feature's name; a shared jar is a “toples bersama”. Apple's button is
// “Masuk dengan Apple”.
export const idTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
