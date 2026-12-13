import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const frFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'N° {no}',
  'firstCatch.slip.stamp': 'ATTRAPÉE',
  'firstCatch.slip.toYourself': 'À toi-même',
  'firstCatch.slip.moneyIn': 'Rentrée d’argent',
  'firstCatch.slip.note.alert': 'Lu dans une alerte de {bank}',
  'firstCatch.slip.note.alertPlain': 'Lu dans une alerte bancaire',
  'firstCatch.slip.note.shared': 'Lu dans ton reçu partagé, sur ce téléphone',
  'firstCatch.slip.note.applePay': 'Attrapée lors d’un paiement Wallet via Raccourcis',
  'firstCatch.slip.note.email': 'Lu dans un e-mail transféré',
  'firstCatch.slip.note.qr': 'Lu dans le code scanné',
  'firstCatch.slip.notCounted': '{note} · non comptée',
  'firstCatch.fix.access': 'Vérifier l’accès',
  'companion.firstCatch.soft':
    'C’est comme ça qu’elles arriveront toutes. À six heures, tu dis juste oui.',
  'companion.firstCatch.cheeky':
    'Une de faite. Les autres arrivent seules. À six heures, tu hoches la tête.',
  'companion.firstCatch.roast':
    'Tu vois ? Zéro effort. Dis oui à six heures. Même toi, tu y arrives.',
  'companion.firstCatch.plain': 'Attrapée. Les autres arrivent pareil.',
  'companion.firstCatchWaiting.soft': 'Je ne vois encore rien. Tu me laisses entrer ?',
  'companion.firstCatchWaiting.cheeky': 'Rien ne m’est encore parvenu. Tu me laisses entrer ?',
  'companion.firstCatchWaiting.roast': 'Je garde une boîte vide, là. Tu me laisses entrer ?',
  'companion.firstCatchWaiting.plain': 'Rien d’attrapé pour l’instant.',

  'testAlert.send': 'Envoyer une alerte de test',
  'testAlert.sent': 'Envoyée. J’attends qu’elle arrive…',
  'testAlert.works': 'Ça marche. Les vraies alertes bancaires arriveront de la même façon.',
  'testAlert.nothing': 'Rien n’est arrivé. Vérifie que SpendMate a toujours accès aux notifications.',
  'testAlert.nothingShortcut':
    'Rien n’est arrivé. Dans Raccourcis, vérifie que l’automatisation est activée et que SpendMate fait partie de ses apps.',
  'testAlert.blocked':
    'SpendMate n’a pas le droit d’envoyer des notifications, donc le test ne peut pas partir.',
  'testAlert.failed': 'Le test n’a pas pu partir. Réessaie.',
  'testAlert.retry': 'Renvoyer',
  'testAlert.notice.title': 'SpendMate · alerte de test',
  'testAlert.notice.body': 'Test : paiement de {amount}. Ce n’est pas un vrai paiement.',
  'testAlert.channel': 'Alertes de test',
  'testAlert.slip.note': 'Juste un test, pas un paiement. Rien n’a été noté.',
  'testAlert.firstTry':
    'Rien n’est arrivé. Après une installation ou une mise à jour, l’iPhone rate parfois le premier essai : renvoie le test.',
  'testAlert.stillNothing':
    'Toujours rien ? Dans Raccourcis, vérifie qu’Automatisation est activée et que SpendMate fait partie de ses apps.',
};
