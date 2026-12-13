import type { Entry } from './catalogue-types';
import type { enAskActions } from './en-ask-actions';

export const viAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
