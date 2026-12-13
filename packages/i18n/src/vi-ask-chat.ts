import type { Entry } from './catalogue-types';
import type { enAskChat } from './en-ask-chat';

export const viAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
