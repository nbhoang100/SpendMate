import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// Small talk in the companion's voice; the safety lines are plain and keep Vietnam's numbers.
export const zhHansAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
