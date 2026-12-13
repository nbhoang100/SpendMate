import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// The companion's casual voice for small talk; the serious topics are plain です・ます.
export const jaAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
