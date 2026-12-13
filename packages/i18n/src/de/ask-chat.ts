import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// The safety lines stay plain and keep the Vietnamese hotline and emergency numbers.
export const deAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
