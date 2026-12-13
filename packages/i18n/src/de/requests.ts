import type { Entry } from '../catalogue-types';
import type { enRequests } from '../en-requests';

export const deRequests: { readonly [Key in keyof typeof enRequests]: Entry } = {};
