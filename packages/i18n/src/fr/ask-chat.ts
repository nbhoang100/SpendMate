import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// The companion has no gender, so its lines avoid agreeing adjectives (« fier », « désolé »).
// The helplines are Vietnam's, where 6pm's users live.
export const frAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
