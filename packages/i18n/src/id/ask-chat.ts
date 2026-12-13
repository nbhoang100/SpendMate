import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// Small talk in the companion's voice; the serious lines (distress, investing, unsafe) are plain and
// keep their numbers exactly.
export const idAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
