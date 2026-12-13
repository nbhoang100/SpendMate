import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own wording: « ce téléphone », Google Play and the gallery; never an Apple name.
export const frAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline':
    'Enregistre le ticket en image, puis choisis-la dans Scanner. Je lirai le montant.',
  'capture.wallet.headline':
    'Apple Pay n’existe pas sur ce téléphone. Transfère les e-mails de tickets de ta carte, et ils arrivent tout seuls.',
  'capture.widgets.headline':
    'Maintiens un espace vide de l’écran d’accueil, touche Widgets et ajoute 6pm. Scanner QR et Ajout rapide sont aussi des blocs des Réglages rapides.',

  'backup.tooLarge':
    'La dernière sauvegarde était trop lourde pour être envoyée. Tout est encore sur ce téléphone.',
  'backup.restore.wrongKey': 'La clé de ce téléphone ne peut pas ouvrir cette sauvegarde.',
  'backup.error.keychain':
    'Ce téléphone n’a pas gardé la clé, donc rien n’a été sauvegardé. Réessaie.',
  'backup.error.tooLarge':
    'Cette sauvegarde est trop lourde pour être envoyée. Tout est encore sur ce téléphone.',
  'backup.local.noteBody':
    'Le fichier est chiffré. Sa clé reste dans le stockage sécurisé de ce téléphone, donc la restauration marche sur ce téléphone.',

  'capture.email.sub': 'Pas d’adresse de transfert sur ce téléphone',
  'capture.scan.tip':
    'Maintiens le bouton de scan pour Ajout rapide quand il n’y a pas de code à scanner.',

  'looks.restore.none': 'Rien à restaurer sur ce compte Google.',
  'looks.restore.failed': 'Impossible de joindre Google Play. Réessaie.',
  'max.cta.waiting': 'En attente de Google Play…',
  'max.terms.storeOff': 'Max ne peut pas être acheté pour l’instant : Google Play ne répond pas.',
  'max.sub.backup': 'Sauvegarde chiffrée et historique complet.',
  'max.note.backup': 'Sauvegarde chiffrée',
  'max.welcome.win.more': 'Bocaux, voyages et l’Album de l’année',

  'privacy.ai.device.title': 'Uniquement sur ce téléphone',
  'privacy.ai.device.unavailable':
    'Sur Android, SpendMate n’a pas de modèle qui tourne sur le téléphone.',
  'privacy.leaves.device.none': 'Rien côté IA. Tout est calculé sur ce téléphone.',
  'receiptEmail.deviceMode': 'Désactivé tant que l’IA reste sur ce téléphone',
  'receiptEmail.deviceMode.body':
    'Les tickets par e-mail ont besoin de notre serveur pour lire tes messages, donc c’est désactivé tant que SpendMate garde l’IA sur ce téléphone. Scanne plutôt le ticket.',

  'scan.handoff.store': '{wallet} n’est pas sur ce téléphone',
  'scan.handoff.savedQr':
    'QR enregistré dans ta galerie : scanne-le depuis tes photos dans l’app bancaire. Je te demande à ton retour.',
  'sharing.saved': 'Enregistrée dans ta galerie.',
  'sharing.photosOff': 'L’accès aux photos est désactivé pour 6pm.',

  'startup.failedSub': 'Rien n’est perdu. Réessaie et, si ça continue, redémarre ton téléphone.',

  'capture.alerts.time': 'Dix secondes, une fois',
  'capture.alerts.step1': 'Active SpendMate dans Accès aux notifications',
  'capture.alerts.step1Chip': 'Accès aux notifications → SpendMate',
  'capture.alerts.step2':
    'Laisse les notifications de tes applis bancaires et portefeuilles activées',
  'capture.alerts.step3': 'Chaque paiement attend dans ta Boîte de réception jusqu’à la clôture',
  'capture.alerts.step3Chip': 'Boîte de réception',
  'capture.alerts.tip':
    'Les codes, les paiements échoués et les promos sont ignorés. Un paiement déjà repéré par e-mail n’est pas ajouté deux fois.',
  'capture.alerts.privacy':
    'Lues d’abord sur ce téléphone. SpendMate ne lit que les notifications de tes banques et portefeuilles. Notre serveur lit ensuite chacune une seconde fois : il reçoit ses mots et ses montants, et le solde s’il y figure. Les longs numéros (comptes, cartes, téléphones) sont masqués avant.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'Autoriser l’accès aux notifications',
  'capture.alerts.actionOpen': 'Réglages d’accès aux notifications',

  'widgetsGuide.title': 'Widgets et blocs',
  'widgetsGuide.home.title': 'Widgets pour l’écran d’accueil',
  'widgetsGuide.home.largeWhat':
    'Ce qui reste, les dépenses les plus récentes du jour, avec Scanner QR et Ajout rapide.',
  'widgetsGuide.home.step1': 'Maintiens un espace vide de l’écran d’accueil.',
  'widgetsGuide.home.step2': 'Touche Widgets, puis cherche 6pm.',
  'widgetsGuide.home.step3':
    'Maintiens À dépenser aujourd’hui ou Aujourd’hui et fais-le glisser à sa place. Élargis À dépenser aujourd’hui pour avoir Scanner QR et Ajout rapide.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    'Aucune nouvelle de {way} depuis {count} jours. SpendMate a toujours accès aux notifications ?',
  'notify.quiet.cheeky':
    'Aucune nouvelle de {way} depuis {count} jours. Très sage, ou SpendMate a perdu l’accès aux notifications ?',
  'notify.quiet.roast':
    'Aucune nouvelle de {way} depuis {count} jours. Soit tu es un ange, soit SpendMate a perdu l’accès aux notifications.',
  'notify.quiet.plain':
    'Aucune nouvelle de {way} depuis {count} jours. Vérifie que SpendMate a toujours accès aux notifications.',
};
