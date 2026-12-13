import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const frSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "Mises à jour de l’application",
  'update.check': "Rechercher des mises à jour",
  'update.checking': "Recherche en cours…",
  'update.installed': "Version installée",
  'update.latest': "Nouvelle version",
  'update.size': "Taille du téléchargement",
  'update.whatsNew': "Nouveautés",
  'update.current': "SpendMate est à jour.",
  'update.failed': "Impossible de vérifier ou d’ouvrir la mise à jour. Réessayez.",
  'settings.group.savings': "Épargne",
  'settings.group.jars': "Cagnottes",
  'settings.group.newYear': "Cagnotte du Nouvel An",
  'settings.group.utilities': "Utilitaires",
  'settings.group.spendmateUtilities': "Utilitaires SpendMate",
  'settings.group.security': "Données et sécurité",
  'settings.group.privacySecurity': "Confidentialité et sécurité",
  'settings.group.data': "Données",
};
