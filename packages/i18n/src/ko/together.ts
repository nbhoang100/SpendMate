import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// "함께 예산" is the feature's name; a shared pot is "공동 저금통". The other person is "파트너",
// whoever they are to the user. Apple's button reads "Apple로 로그인".
export const koTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
