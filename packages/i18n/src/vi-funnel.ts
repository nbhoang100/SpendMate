import type { Entry } from './catalogue-types';
import type { enFunnel } from './en-funnel';

export const viFunnel: { readonly [Key in keyof typeof enFunnel]: Entry } = {};
