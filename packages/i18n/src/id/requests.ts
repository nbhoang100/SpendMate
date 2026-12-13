import type { Entry } from '../catalogue-types';
import type { enRequests } from '../en-requests';

export const idRequests: { readonly [Key in keyof typeof enRequests]: Entry } = {};
