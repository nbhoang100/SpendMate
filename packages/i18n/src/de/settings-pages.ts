import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const deSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "App-Aktualisierungen",
  'update.check': "Nach Updates suchen",
  'update.checking': "Suche läuft…",
  'update.installed': "Installierte Version",
  'update.latest': "Neue Version",
  'update.size': "Downloadgröße",
  'update.whatsNew': "Was ist neu?",
  'update.current': "SpendMate ist auf dem neuesten Stand.",
  'update.failed': "Update konnte nicht geprüft oder geöffnet werden. Erneut versuchen.",
  'settings.group.savings': "Ersparnisse",
  'settings.group.jars': "Spartöpfe",
  'settings.group.newYear': "Neujahrsspartopf",
  'settings.group.utilities': "Hilfsfunktionen",
  'settings.group.spendmateUtilities': "SpendMate-Hilfsfunktionen",
  'settings.group.security': "Daten und Sicherheit",
  'settings.group.privacySecurity': "Datenschutz und Sicherheit",
  'settings.group.data': "Daten",
};
