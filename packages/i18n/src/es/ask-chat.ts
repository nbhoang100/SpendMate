import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// Small talk in the companion's voices, "tú" throughout; the serious topics (distress, investing,
// unsafe requests) are plain and keep the Vietnamese hotline and emergency numbers as they are.
export const esAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
