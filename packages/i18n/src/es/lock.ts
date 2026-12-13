import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const esLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate está bloqueado',
  'lock.loadError': 'SpendMate no pudo leer el bloqueo de la app. Tus datos siguen ocultos.',
  'lock.retry': 'Intentar de nuevo',
  'lock.storageError': 'No se pudo guardar. Inténtalo de nuevo.',
  'lock.faceId': 'Desbloquear con Face ID',
  'lock.usePin': 'Usar PIN',
  'lock.useFaceId': 'Usar Face ID',
  'lock.pinTitle': 'Introduce tu PIN',
  'lock.pinWrong': 'PIN incorrecto. Inténtalo de nuevo.',
  'lock.pinWait': 'Demasiados intentos. Espera {seconds} s.',
  'lock.settingsRow': 'Bloqueo de la app',
  'lock.settingsSub': 'Face ID o PIN al abrir la app',
  'lock.setPinTitle': 'Crea un PIN de 4 dígitos',
  'lock.confirmPinTitle': 'Introduce el PIN otra vez',
  'lock.pinMismatch': 'Los PIN no coinciden. Empieza de nuevo.',
  'lock.changePin': 'Cambiar PIN',
  'lock.authPrompt': 'Desbloquear SpendMate',
  'lock.authEnablePrompt': 'Confirma para activar el bloqueo',
  'lock.authDisablePrompt': 'Confirma para desactivar el bloqueo',
  'lock.fallback': 'Usar código del dispositivo',
  'lock.enabledToast': 'Bloqueo activado',
  'lock.disabledToast': 'Bloqueo desactivado',
  'lock.pinChangedToast': 'PIN cambiado',
};
