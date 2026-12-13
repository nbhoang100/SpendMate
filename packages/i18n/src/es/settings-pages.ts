import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const esSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "Actualizaciones de la app",
  'update.check': "Buscar actualizaciones",
  'update.checking': "Buscando…",
  'update.installed': "Versión instalada",
  'update.latest': "Nueva versión",
  'update.size': "Tamaño de descarga",
  'update.whatsNew': "Novedades",
  'update.current': "SpendMate está actualizado.",
  'update.failed': "No se pudo comprobar o abrir la actualización. Inténtalo de nuevo.",
  'settings.group.savings': "Ahorros",
  'settings.group.jars': "Botes de ahorro",
  'settings.group.newYear': "Bote de Año Nuevo",
  'settings.group.utilities': "Utilidades",
  'settings.group.spendmateUtilities': "Utilidades de SpendMate",
  'settings.group.security': "Datos y seguridad",
  'settings.group.privacySecurity': "Privacidad y seguridad",
  'settings.group.data': "Datos",
};
