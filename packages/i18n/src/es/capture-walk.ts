import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// Labels inside the pictured screens are the ones Spanish iOS (Atajos, Cartera) and Gmail in
// Spanish show, so the steps match what the user sees. 6pm's own Inbox is "Bandeja"; the shared
// shortcut keeps its name “Log to 6pm”, as it shows in Atajos.
export const esCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': 'Paso {step} de {total}',
  'capture.walk.next': 'Siguiente',
  'capture.walk.back': 'Atrás',
  'capture.walk.again': 'Empezar de nuevo',

  'capture.walk.wallet.s1Title': 'Añade el atajo de 6pm',
  'capture.walk.wallet.s1Body':
    'Toca “Añadir el atajo de 6pm” y luego Añadir atajo. Se llama “Log to 6pm”.',
  'capture.walk.wallet.s2Title': 'Abre Automatización y toca +',
  'capture.walk.wallet.s2Body':
    'En Atajos, toca Biblioteca, luego Automatización y luego +. Si ves “Describe un atajo”, toca Editar.',
  'capture.walk.wallet.s3Title': 'Añade el activador de Cartera',
  'capture.walk.wallet.s3Body':
    'En el panel de abajo, toca Automatización y luego Cartera. Aparece la tarjeta “Cuando se pulse cualquier tarjeta”.',
  'capture.walk.wallet.s4Title': 'Ejecuta “Log to 6pm”',
  'capture.walk.wallet.s4Body':
    'Toca Buscar, escribe “Ejecutar atajo” y tócalo. Luego toca Atajo y elige “Log to 6pm”.',
  'capture.walk.wallet.s5Title': 'Desactiva Mostrar al ejecutar y vuelve atrás',
  'capture.walk.wallet.s5Body':
    'Deja Automatización activada. Al volver atrás se guarda. Para pillar solo algunas tarjetas, toca Cualquier tarjeta y elígelas.',
  'capture.walk.wallet.s6Title': 'Pruébalo',
  'capture.walk.wallet.s6Body':
    'Paga algo con Apple Pay en este iPhone y abre 6pm. El pago está en tu Bandeja.',
  'capture.walk.wallet.mistake1':
    'Un atajo sin la tarjeta “Cuando se pulse cualquier tarjeta” arriba. Solo se ejecuta cuando lo lanzas tú.',
  'capture.walk.wallet.mistake2':
    'Ejecutar atajo sin ningún atajo elegido. Toca Atajo y elige “Log to 6pm”, o los pagos no apuntan nada.',
  'capture.walk.wallet.mistake3':
    'Mostrar al ejecutar activado. Cada pago se detiene para enseñarte una tarjeta en vez de apuntarse sin más.',
  'capture.walk.wallet.olderTitle': 'En iOS 26',
  'capture.walk.wallet.older1': 'En Atajos, abre la pestaña Automatización y toca +.',
  'capture.walk.wallet.older2':
    'Toca Cartera, elige tus tarjetas, marca Ejecutar inmediatamente y luego Siguiente.',
  'capture.walk.wallet.older3': 'Elige “Log to 6pm” entre tus atajos y luego OK.',
  'capture.walk.wallet.handTitle': '¿Prefieres montarlo tú?',
  'capture.walk.wallet.hand1':
    'En lugar de Ejecutar atajo, añade “Apuntar en 6pm” y desactiva Mostrar al ejecutar.',
  'capture.walk.wallet.hand2':
    'Pon Importe en Transacción › Importe, y Dónde en Transacción › Comercio.',

  'capture.walk.share.s1Title': 'Abre el comprobante en la app de tu banco',
  'capture.walk.share.s1Body':
    'La pantalla que sale tras una transferencia, o una de tu historial. Toca Compartir.',
  'capture.walk.share.s2Title': 'Toca SpendMate',
  'capture.walk.share.s2Body':
    'Desliza la fila de apps si no aparece. También puedes compartir una o varias fotos de tickets.',
  'capture.walk.share.s3Title': 'Revísalo y confirma',
  'capture.walk.share.s3Body':
    'Leo el importe y a quién pagaste. Confirma y ya está en tu Bandeja.',
  'capture.walk.share.inInbox': 'En tu Bandeja',

  'capture.walk.bank.done': 'Transferencia realizada',
  'capture.walk.bank.from': 'Desde',
  'capture.walk.bank.yourBank': 'Tu banco',
  'capture.walk.bank.share': 'Compartir',
  'capture.walk.bank.home': 'Inicio',

  'capture.walk.test.paid': 'Hecho',
  'capture.walk.test.inbox': 'Bandeja',
  'capture.walk.test.row': 'Apple Pay · por revisar',

  'capture.walk.ios.library': 'Biblioteca',
  'capture.walk.ios.allShortcuts': 'Todos los atajos',
  'capture.walk.ios.shareSheet': 'Hoja de compartir',
  'capture.walk.ios.gallery': 'Galería',
  'capture.walk.ios.automation': 'Automatización',
  'capture.walk.ios.apps': 'Apps',
  'capture.walk.ios.edit': 'Editar',
  'capture.walk.ios.noAutomations': 'No hay automatizaciones',
  'capture.walk.ios.noAutomationsSub': 'Haz que los atajos se ejecuten automáticamente.',
  'capture.walk.ios.newShortcut': 'Nuevo atajo',
  'capture.walk.ios.describe': 'Describe un atajo',
  'capture.walk.ios.addActions': 'Añade acciones desde abajo para crear un atajo.',
  'capture.walk.ios.search': 'Buscar',
  'capture.walk.ios.scripting': 'Scripts',
  'capture.walk.ios.sendMessage': 'Enviar mensaje',
  'capture.walk.ios.openApp': 'Abrir app',
  'capture.walk.ios.playMusic': 'Reproducir música',
  'capture.walk.ios.app': 'App',
  'capture.walk.ios.appEx': '“Cuando se abra o se cierre Tiempo”',
  'capture.walk.ios.wallet': 'Cartera',
  'capture.walk.ios.walletEx': '“Cuando pulse una tarjeta o un pase de Cartera”',
  'capture.walk.ios.screenshot': 'Captura de pantalla',
  'capture.walk.ios.screenshotEx': '“Cuando se guarde una captura de pantalla”',
  'capture.walk.ios.when': 'Cuando',
  'capture.walk.ios.isTapped': 'se pulse',
  'capture.walk.ios.anyCard': 'Cualquier tarjeta',
  'capture.walk.ios.showWhenRun': 'Mostrar al ejecutar',
  'capture.walk.ios.addShortcut': 'Añadir atajo',
  'capture.walk.ios.dontAdd': 'No añadir',
  'capture.walk.ios.runShortcut': 'Ejecutar atajo',
  'capture.walk.ios.run': 'Ejecutar',
  'capture.walk.ios.shortcut': 'Atajo',
  'capture.walk.ios.shortcutA': 'Llegada a casa',
  'capture.walk.ios.shortcutB': 'Temporizador colada',
  'capture.walk.ios.personal': 'Personal',
  'capture.walk.ios.walletSummary': 'Cuando pulse un pase o una tarjeta de pago de Cartera',
  'capture.walk.ios.messages': 'Mensajes',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': 'Imagen',
  'capture.walk.ios.copy': 'Copiar',
  'capture.walk.ios.saveImage': 'Guardar imagen',
};
