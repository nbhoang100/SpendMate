import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const esNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'Día de cobro',
  'notify.channel.capture': 'Pillar gastos',
  'notify.channel.reminders': 'Tus recordatorios',

  'notify.payday.amounts.soft': 'Día de cobro. {jars} a tus botes, {daily} al día hasta el {date}.',
  'notify.payday.amounts.cheeky':
    '¡Día de cobro! {jars} a tus botes, {daily} al día hasta el {date}.',
  'notify.payday.amounts.roast':
    'Día de cobro. {jars} ahorrados en un parpadeo, {daily} al día hasta el {date}.',
  'notify.payday.amounts.plain':
    'Día de cobro. {jars} a los botes, {daily} al día hasta el {date}.',
  'notify.payday.noJars': 'Día de cobro. {daily} al día hasta el {date}.',
  'notify.payday.hidden': 'Día de cobro. Tus botes ya tienen lo suyo.',
  'notify.payday.hiddenNoJars': 'Día de cobro. Empieza un mes nuevo.',

  'notify.firstCatch.amounts.soft': 'Pillado el primero: {amount} · {name}. No hace falta más.',
  'notify.firstCatch.amounts.cheeky': 'Pillado el primero: {amount} · {name}. Fácil, ¿no?',
  'notify.firstCatch.amounts.roast': 'Pillado el primero: {amount} · {name}. Ni ha dolido.',
  'notify.firstCatch.amounts.plain': 'Primer gasto: {amount} · {name}.',
  'notify.firstCatch.hidden': 'Pillado el primero en {name}. No hace falta más.',
  'notify.firstCatch.noName': 'Pillado el primero. No hace falta más.',

  'notify.quiet.soft': 'Nada de {way} en {count} días. ¿Sigue activa la automatización?',
  'notify.quiet.cheeky':
    'Nada de {way} en {count} días. ¿Mucha calma, o se apagó la automatización?',
  'notify.quiet.roast':
    'Nada de {way} en {count} días. O eres pura disciplina o la automatización está apagada.',
  'notify.quiet.plain':
    'Nada de {way} en {count} días. Comprueba que la automatización siga activa.',
  'notify.quiet.yourAlerts': 'tus avisos del banco',

  'notify.owed.one.soft': '{name} aún te debe {amount}. Pídeselo cuando te venga bien.',
  'notify.owed.one.cheeky': '{name} aún te debe {amount}. ¿Toca un recordatorio amable?',
  'notify.owed.one.roast': '{name} aún te debe {amount}. Tu dinero te echa de menos.',
  'notify.owed.one.plain': '{name} aún te debe {amount}.',
  'notify.owed.oneHidden': '{name} aún te debe dinero. Pídeselo cuando te venga bien.',
  'notify.owed.noName': 'Aún te deben {amount}.',
  'notify.owed.noNameHidden': 'Alguien aún te debe dinero. Pídeselo cuando te venga bien.',
  'notify.owed.many': '{count} personas aún te deben {amount}.',
  'notify.owed.manyHidden': '{count} personas aún te deben dinero.',

  'settings.notifications': 'Notificaciones',
  'notify.settings.turnOn': 'Activar',
  'notify.settings.offInSettings': 'Desactivadas en Ajustes',
  'notify.settings.offSub': 'No te llega nada hasta que las actives.',
};
