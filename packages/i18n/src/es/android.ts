import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own wording: "este teléfono" for the iPhone, Google Play for the App Store, a backup
// key that never leaves the phone, and no Apple product named anywhere.
export const esAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline':
    'Guarda el comprobante como imagen y elígelo en Escanear. Yo leo el importe.',
  'capture.wallet.headline':
    'Este teléfono no tiene Apple Pay. Reenvía los correos de recibos de tu tarjeta y aparecerán solos.',
  'capture.widgets.headline':
    'Mantén pulsado un espacio vacío de la pantalla de inicio, toca Widgets y añade 6pm. Escanear QR y Añadir rápido también están en Ajustes rápidos.',

  'backup.tooLarge':
    'La última copia era demasiado grande para enviarla. Todo sigue en este teléfono.',
  'backup.restore.wrongKey': 'La clave de este teléfono no puede abrir esta copia.',
  'backup.error.keychain':
    'Este teléfono no ha guardado la clave, así que no se ha copiado nada. Inténtalo de nuevo.',
  'backup.error.tooLarge':
    'Esta copia es demasiado grande para enviarla. Todo sigue en este teléfono.',
  'backup.local.noteBody':
    'El archivo está cifrado. Su clave se queda en el almacenamiento seguro de este teléfono, así que puedes restaurarlo en este teléfono.',

  'capture.email.sub': 'Sin dirección de reenvío en este teléfono',
  'capture.scan.tip':
    'Mantén pulsado el botón de escanear para Añadir rápido cuando no haya código que escanear.',

  'looks.restore.none': 'No hay nada que restaurar en esta cuenta de Google.',
  'looks.restore.failed': 'No se ha podido conectar con Google Play. Inténtalo de nuevo.',
  'max.cta.waiting': 'Esperando a Google Play…',
  'max.terms.storeOff': 'Ahora mismo no se puede comprar Max: Google Play no responde.',
  'max.sub.backup': 'Copia de seguridad cifrada e historial completo.',
  'max.note.backup': 'Copia cifrada',
  'max.welcome.win.more': 'Frascos, viajes y el Anuario',

  'privacy.ai.device.title': 'Solo en este teléfono',
  'privacy.ai.device.unavailable':
    'En Android, SpendMate no tiene un modelo que funcione en el teléfono.',
  'privacy.leaves.device.none': 'Nada de IA. Todo se calcula en este teléfono.',
  'receiptEmail.deviceMode': 'Desactivado mientras la IA siga en este teléfono',
  'receiptEmail.deviceMode.body':
    'El correo de recibos necesita que nuestro servidor lea tu correo, así que está desactivado mientras SpendMate mantenga la IA en este teléfono. Escanea el ticket en su lugar.',

  'scan.handoff.store': '{wallet} no está en este teléfono',
  'scan.handoff.savedQr':
    'QR guardado en tu galería: escanéalo desde tus fotos en la app del banco. Te preguntaré cuando vuelvas.',
  'sharing.saved': 'Guardado en tu galería.',
  'sharing.photosOff': 'SpendMate no tiene acceso a tus fotos.',

  'startup.failedSub':
    'No se ha perdido nada. Inténtalo de nuevo y, si sigue pasando, reinicia el teléfono.',

  'capture.alerts.time': 'Diez segundos, una vez',
  'capture.alerts.step1': 'Activa SpendMate en Acceso a notificaciones',
  'capture.alerts.step1Chip': 'Acceso a notificaciones → SpendMate',
  'capture.alerts.step2': 'Deja activadas las notificaciones de tus apps de banco y billetera',
  'capture.alerts.step3': 'Cada pago espera en tu Bandeja hasta el cierre',
  'capture.alerts.step3Chip': 'Bandeja',
  'capture.alerts.tip':
    'Los códigos, los pagos fallidos y las promos se saltan. Un pago que ya pilló un correo no se añade dos veces.',
  'capture.alerts.privacy':
    'Se leen primero en este teléfono. SpendMate solo lee las notificaciones de tus bancos y billeteras. Después nuestro servidor lee cada una otra vez: recibe sus palabras y sus importes, y el saldo si aparece. Los números largos, como cuentas, tarjetas y teléfonos, se ocultan antes.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'Permitir acceso a notificaciones',
  'capture.alerts.actionOpen': 'Ajustes de acceso a notificaciones',

  'widgetsGuide.title': 'Widgets y recuadros',
  'widgetsGuide.home.title': 'Widgets para la pantalla de inicio',
  'widgetsGuide.home.largeWhat':
    'Lo que queda, los gastos más nuevos de hoy, y Escanear QR y Añadir rápido.',
  'widgetsGuide.home.step1': 'Mantén pulsado un espacio vacío de la pantalla de inicio.',
  'widgetsGuide.home.step2': 'Toca Widgets y busca 6pm.',
  'widgetsGuide.home.step3':
    'Mantén pulsado Puedes gastar hoy o Hoy y arrástralo a su sitio. Ensancha Puedes gastar hoy para tener Escanear QR y Añadir rápido.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    'Nada de {way} en {count} días. ¿SpendMate sigue teniendo acceso a las notificaciones?',
  'notify.quiet.cheeky':
    'Nada de {way} en {count} días. ¿Mucha calma, o SpendMate perdió el acceso a las notificaciones?',
  'notify.quiet.roast':
    'Nada de {way} en {count} días. O eres pura disciplina o SpendMate perdió el acceso a las notificaciones.',
  'notify.quiet.plain':
    'Nada de {way} en {count} días. Comprueba que SpendMate siga teniendo acceso a las notificaciones.',
};
