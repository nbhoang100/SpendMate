import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// Small talk in the companion's voices: soft is warm 해요체, cheeky and roast drop to light 반말,
// plain and the serious topics stay plain 해요체. Vietnam's hotlines stay as they are.
export const koAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
