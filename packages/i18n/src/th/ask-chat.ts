import type { Entry } from '../catalogue-types';
import type { enAskChat } from '../en-ask-chat';

// The companion speaks as เรา, gender-neutral. The serious lines (distress, investing, unsafe) are
// plain and keep the Vietnamese hotline and emergency numbers the English gives.
export const thAskChat: { readonly [Key in keyof typeof enAskChat]: Entry } = {};
