import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const deNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'Zahltag',
  'notify.channel.capture': 'Ausgaben erwischen',
  'notify.channel.reminders': 'Deine Erinnerungen',

  'notify.payday.amounts.soft': 'Zahltag. {jars} in deine Spargläser, {daily} pro Tag bis {date}.',
  'notify.payday.amounts.cheeky':
    'Zahltag! {jars} in deine Spargläser, {daily} pro Tag bis {date}.',
  'notify.payday.amounts.roast':
    'Zahltag. {jars} gespart, bevor du blinzeln konntest, {daily} pro Tag bis {date}.',
  'notify.payday.amounts.plain': 'Zahltag. {jars} in die Spargläser, {daily} pro Tag bis {date}.',
  'notify.payday.noJars': 'Zahltag. {daily} pro Tag bis {date}.',
  'notify.payday.hidden': 'Zahltag. Deine Spargläser sind gefüllt.',
  'notify.payday.hiddenNoJars': 'Zahltag. Ein neuer Monat beginnt.',

  'notify.firstCatch.amounts.soft': 'Die erste erwischt: {amount} · {name}. Mehr braucht es nicht.',
  'notify.firstCatch.amounts.cheeky': 'Die erste erwischt: {amount} · {name}. Leicht, oder?',
  'notify.firstCatch.amounts.roast':
    'Die erste erwischt: {amount} · {name}. Hat nicht mal wehgetan.',
  'notify.firstCatch.amounts.plain': 'Erste Ausgabe erwischt: {amount} · {name}.',
  'notify.firstCatch.hidden': 'Die erste bei {name} erwischt. Mehr braucht es nicht.',
  'notify.firstCatch.noName': 'Die erste erwischt. Mehr braucht es nicht.',

  'notify.quiet.soft': 'Seit {count} Tagen nichts von {way}. Ist die Automation noch an?',
  'notify.quiet.cheeky':
    'Seit {count} Tagen nichts von {way}. Sehr sparsam, oder ist die Automation aus?',
  'notify.quiet.roast':
    'Seit {count} Tagen nichts von {way}. Entweder bist du ein Engel, oder die Automation ist aus.',
  'notify.quiet.plain': 'Seit {count} Tagen nichts von {way}. Prüf, ob die Automation noch an ist.',
  'notify.quiet.yourAlerts': 'deinen Bankmitteilungen',

  'notify.owed.one.soft': '{name} schuldet dir noch {amount}. Frag, wann es dir passt.',
  'notify.owed.one.cheeky': '{name} schuldet dir noch {amount}. Zeit für einen netten Stups?',
  'notify.owed.one.roast': '{name} schuldet dir noch {amount}. Dein Geld vermisst dich.',
  'notify.owed.one.plain': '{name} schuldet dir noch {amount}.',
  'notify.owed.oneHidden': '{name} schuldet dir noch etwas. Frag, wann es dir passt.',
  'notify.owed.noName': 'Dir stehen noch {amount} zu.',
  'notify.owed.noNameHidden': 'Jemand schuldet dir noch etwas. Frag, wann es dir passt.',
  'notify.owed.many': '{count} Leute schulden dir noch {amount}.',
  'notify.owed.manyHidden': '{count} Leute schulden dir noch etwas.',

  'settings.notifications': 'Mitteilungen',
  'notify.settings.turnOn': 'Einschalten',
  'notify.settings.offInSettings': 'In Einstellungen aus',
  'notify.settings.offSub': 'Bis sie an sind, kommt nichts bei dir an.',
};
