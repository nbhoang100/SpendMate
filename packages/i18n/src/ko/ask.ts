import type { Entry } from '../catalogue-types';
import type { enAsk } from '../en-ask';

// Ask speaks as 6pm in 해요체, answering first and showing the maths after. "여윳돈" is free
// money, "미래의 나" is Future you, a pot is "저금통".
export const koAsk: { readonly [Key in keyof typeof enAsk]: Entry } = {};
