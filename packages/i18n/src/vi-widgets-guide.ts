import type { Entry } from './catalogue-types';
import type { enWidgetsGuide } from './en-widgets-guide';

export const viWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
