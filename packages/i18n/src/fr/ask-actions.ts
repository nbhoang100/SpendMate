import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// Spoken examples stay Vietnamese-flavoured (« 45k », « 10tr », « phở »): that is how prices read
// where 6pm is used.
export const frAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
