import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const frLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate est verrouillé',
  'lock.loadError': "SpendMate n'a pas pu lire le verrouillage. Tes données restent masquées.",
  'lock.retry': 'Réessayer',
  'lock.storageError': "Échec de l'enregistrement. Réessaie.",
  'lock.faceId': 'Déverrouiller avec Face ID',
  'lock.usePin': 'Utiliser le code PIN',
  'lock.useFaceId': 'Utiliser Face ID',
  'lock.pinTitle': 'Saisis ton code PIN',
  'lock.pinWrong': 'Code PIN incorrect. Réessaie.',
  'lock.pinWait': "Trop d'essais. Attends {seconds} s.",
  'lock.settingsRow': "Verrouillage de l'app",
  'lock.settingsSub': "Face ID ou code PIN à l'ouverture",
  'lock.setPinTitle': 'Choisis un code PIN à 4 chiffres',
  'lock.confirmPinTitle': 'Saisis le code PIN à nouveau',
  'lock.pinMismatch': 'Les codes ne correspondent pas. Recommence.',
  'lock.changePin': 'Changer le code PIN',
  'lock.authPrompt': 'Déverrouiller SpendMate',
  'lock.authEnablePrompt': "Confirmer l'activation du verrouillage",
  'lock.authDisablePrompt': 'Confirmer la désactivation du verrouillage',
  'lock.fallback': "Utiliser le code de l'appareil",
  'lock.enabledToast': 'Verrouillage activé',
  'lock.disabledToast': 'Verrouillage désactivé',
  'lock.pinChangedToast': 'Code PIN modifié',
};
