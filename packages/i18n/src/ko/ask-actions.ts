import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// Ask asks before it saves anything. The spoken examples stay in Vietnamese (“trà sữa 45k”,
// “10tr”), the way people in Vietnam actually log a spend, and the way the phone reads it.
export const koAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
