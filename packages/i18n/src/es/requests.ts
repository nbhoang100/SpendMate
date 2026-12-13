import type { Entry } from '../catalogue-types';
import type { enRequests } from '../en-requests';

export const esRequests: { readonly [Key in keyof typeof enRequests]: Entry } = {};
