import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps use the names iOS shows in French (Modifier, Ajouter un widget, Personnaliser, Réglages).
export const frWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
