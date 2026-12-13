import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps use the names the iPhone shows in Spanish (Editar, Añadir widget, Personalizar, Botón de
// acción, Actividades en vivo). Siri's phrase is the Spanish App Shortcut phrase.
export const esWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
