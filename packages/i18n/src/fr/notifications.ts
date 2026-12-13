import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const frNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'Jour de paie',
  'notify.channel.capture': 'Repérage des dépenses',
  'notify.channel.reminders': 'Tes rappels',

  'notify.payday.amounts.soft':
    'Jour de paie. {jars} dans tes bocaux, {daily} par jour jusqu’au {date}.',
  'notify.payday.amounts.cheeky':
    'Jour de paie ! {jars} dans tes bocaux, {daily} par jour jusqu’au {date}.',
  'notify.payday.amounts.roast':
    'Jour de paie. {jars} mis de côté en un clin d’œil, {daily} par jour jusqu’au {date}.',
  'notify.payday.amounts.plain':
    'Jour de paie. {jars} dans les bocaux, {daily} par jour jusqu’au {date}.',
  'notify.payday.noJars': 'Jour de paie. {daily} par jour jusqu’au {date}.',
  'notify.payday.hidden': 'Jour de paie. Tes bocaux sont remplis.',
  'notify.payday.hiddenNoJars': 'Jour de paie. Un nouveau mois commence.',

  'notify.firstCatch.amounts.soft':
    'Première dépense attrapée : {amount} · {name}. C’est tout ce qu’il faut.',
  'notify.firstCatch.amounts.cheeky':
    'Première dépense attrapée : {amount} · {name}. Facile, non ?',
  'notify.firstCatch.amounts.roast': 'Première dépense attrapée : {amount} · {name}. Même pas mal.',
  'notify.firstCatch.amounts.plain': 'Première dépense : {amount} · {name}.',
  'notify.firstCatch.hidden': 'Première dépense attrapée chez {name}. C’est tout ce qu’il faut.',
  'notify.firstCatch.noName': 'Première dépense attrapée. C’est tout ce qu’il faut.',

  'notify.quiet.soft':
    'Aucune nouvelle de {way} depuis {count} jours. L’automatisation est toujours activée ?',
  'notify.quiet.cheeky':
    'Aucune nouvelle de {way} depuis {count} jours. Très sage, ou l’automatisation est coupée ?',
  'notify.quiet.roast':
    'Aucune nouvelle de {way} depuis {count} jours. Soit tu es un ange, soit l’automatisation est coupée.',
  'notify.quiet.plain':
    'Aucune nouvelle de {way} depuis {count} jours. Vérifie que l’automatisation est activée.',
  'notify.quiet.yourAlerts': 'tes alertes bancaires',

  'notify.owed.one.soft': '{name} te doit encore {amount}. Demande quand ça t’arrange.',
  'notify.owed.one.cheeky': '{name} te doit encore {amount}. Un petit rappel amical ?',
  'notify.owed.one.roast': '{name} te doit encore {amount}. Ton argent s’ennuie de toi.',
  'notify.owed.one.plain': '{name} te doit encore {amount}.',
  'notify.owed.oneHidden': '{name} te doit encore de l’argent. Demande quand ça t’arrange.',
  'notify.owed.noName': 'On te doit encore {amount}.',
  'notify.owed.noNameHidden': 'Quelqu’un te doit encore de l’argent. Demande quand ça t’arrange.',
  'notify.owed.many': '{count} personnes te doivent encore {amount}.',
  'notify.owed.manyHidden': '{count} personnes te doivent encore de l’argent.',

  'settings.notifications': 'Notifications',
  'notify.settings.turnOn': 'Activer',
  'notify.settings.offInSettings': 'Coupées dans Réglages',
  'notify.settings.offSub': 'Rien ne t’arrive tant qu’elles sont coupées.',
};
