import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps quote the iPhone's own German labels in „ “; the Siri phrase matches the German App Shortcut.
export const deWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
