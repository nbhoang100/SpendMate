import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const deLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate ist gesperrt',
  'lock.faceId': 'Mit Face ID entsperren',
  'lock.usePin': 'PIN verwenden',
  'lock.useFaceId': 'Face ID verwenden',
  'lock.pinTitle': 'PIN eingeben',
  'lock.pinWrong': 'Falsche PIN. Versuch es noch einmal.',
  'lock.pinWait': 'Zu viele Versuche. Warte {seconds} s.',
  'lock.settingsRow': 'App-Sperre',
  'lock.settingsSub': 'Face ID oder PIN beim Öffnen der App',
  'lock.setPinTitle': '4-stellige PIN festlegen',
  'lock.confirmPinTitle': 'PIN noch einmal eingeben',
  'lock.pinMismatch': 'Die PINs stimmen nicht überein. Fang von vorne an.',
  'lock.changePin': 'PIN ändern',
  'lock.authPrompt': 'SpendMate entsperren',
  'lock.authEnablePrompt': 'App-Sperre einschalten bestätigen',
  'lock.authDisablePrompt': 'App-Sperre ausschalten bestätigen',
  'lock.fallback': 'Gerätecode verwenden',
  'lock.enabledToast': 'App-Sperre ist an',
  'lock.disabledToast': 'App-Sperre ist aus',
  'lock.pinChangedToast': 'PIN geändert',
};
