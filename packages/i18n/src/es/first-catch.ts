import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const esFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'N.º {no}',
  'firstCatch.slip.stamp': 'PILLADO',
  'firstCatch.slip.toYourself': 'A ti',
  'firstCatch.slip.moneyIn': 'Ingreso',
  'firstCatch.slip.note.alert': 'Leído de un aviso de {bank}',
  'firstCatch.slip.note.alertPlain': 'Leído de un aviso del banco',
  'firstCatch.slip.note.shared': 'Leído de tu ticket compartido, en este móvil',
  'firstCatch.slip.note.applePay': 'Pillado de un pago con Wallet vía Atajos',
  'firstCatch.slip.note.email': 'Leído de un correo reenviado',
  'firstCatch.slip.note.qr': 'Leído del código que escaneaste',
  'firstCatch.slip.notCounted': '{note} · no cuenta',
  'firstCatch.fix.access': 'Ver acceso',
  'companion.firstCatch.soft': 'Así llegarán todos. A las seis solo dices que sí.',
  'companion.firstCatch.cheeky': 'Uno menos. El resto llega solo. A las seis, asientes.',
  'companion.firstCatch.roast': '¿Ves? Cero esfuerzo. Di que sí a las seis. Hasta tú puedes.',
  'companion.firstCatch.plain': 'Pillado. Los demás llegan igual.',
  'companion.firstCatchWaiting.soft': 'Todavía no veo nada. ¿Me dejas entrar?',
  'companion.firstCatchWaiting.cheeky': 'Aún no me ha llegado nada. ¿Me dejas entrar?',
  'companion.firstCatchWaiting.roast': 'Estoy vigilando una bandeja vacía. ¿Me dejas entrar?',
  'companion.firstCatchWaiting.plain': 'Nada pillado aún.',

  'testAlert.send': 'Enviar un aviso de prueba',
  'testAlert.sent': 'Enviado. Esperando a que llegue…',
  'testAlert.works': 'Funciona. Los avisos reales del banco llegarán igual.',
  'testAlert.nothing':
    'No ha llegado nada. Mira si SpendMate sigue teniendo acceso a las notificaciones.',
  'testAlert.nothingShortcut':
    'No ha llegado nada. En Atajos, mira si la automatización está activada y si SpendMate está entre sus apps.',
  'testAlert.blocked':
    'SpendMate no tiene permiso para enviar notificaciones, así que la prueba no puede salir.',
  'testAlert.failed': 'No se pudo enviar la prueba. Inténtalo otra vez.',
  'testAlert.retry': 'Enviar de nuevo',
  'testAlert.notice.title': 'SpendMate · aviso de prueba',
  'testAlert.notice.body': 'Prueba: pago de {amount}. No es un pago real.',
  'testAlert.channel': 'Avisos de prueba',
  'testAlert.slip.note': 'Solo una prueba, no un pago. No se ha apuntado nada.',
  'testAlert.firstTry':
    'No ha llegado nada. Tras instalar o actualizar, el iPhone a veces pierde el primer intento: envíalo de nuevo.',
  'testAlert.stillNothing':
    '¿Sigue sin llegar? En Atajos, mira que Automatización esté activada y que SpendMate esté entre sus apps.',
};
