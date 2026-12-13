import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// The labels inside the pictured screens are the French iOS and Gmail ones. "Log to 6pm" is the
// shared shortcut's own name, so it stays as it is.
export const frCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': 'Étape {step} sur {total}',
  'capture.walk.next': 'Suivant',
  'capture.walk.back': 'Retour',
  'capture.walk.again': 'Recommencer',

  'capture.walk.wallet.s1Title': 'Ajoute le raccourci 6pm',
  'capture.walk.wallet.s1Body':
    'Touche « Ajouter le raccourci 6pm », puis Ajouter un raccourci. Il s’appelle « Log to 6pm ».',
  'capture.walk.wallet.s2Title': 'Ouvre Automatisation et touche +',
  'capture.walk.wallet.s2Body':
    'Dans Raccourcis, touche Bibliothèque, puis Automatisation, puis +. Si tu vois « Décrire un raccourci », touche Modifier.',
  'capture.walk.wallet.s3Title': 'Ajoute le déclencheur Cartes',
  'capture.walk.wallet.s3Body':
    'Dans le panneau du bas, touche Automatisation, puis Cartes. La carte « Lorsque N’importe quelle carte est touchée » apparaît.',
  'capture.walk.wallet.s4Title': 'Exécute « Log to 6pm »',
  'capture.walk.wallet.s4Body':
    'Touche Rechercher, tape « Exécuter le raccourci » et touche-le. Puis touche Raccourci et choisis « Log to 6pm ».',
  'capture.walk.wallet.s5Title': 'Désactive Afficher lors de l’exécution, puis reviens',
  'capture.walk.wallet.s5Body':
    'Laisse l’automatisation activée. Revenir en arrière l’enregistre. Pour ne repérer que certaines cartes, touche N’importe quelle carte et choisis-les.',
  'capture.walk.wallet.s6Title': 'Fais un test',
  'capture.walk.wallet.s6Body':
    'Paie quelque chose avec Apple Pay sur cet iPhone, puis ouvre 6pm. Le paiement est dans ta Boîte de réception.',
  'capture.walk.wallet.mistake1':
    'Un raccourci sans la carte « Lorsque N’importe quelle carte est touchée » en haut. Il ne s’exécute que si tu le lances toi-même.',
  'capture.walk.wallet.mistake2':
    'Exécuter le raccourci laissé sans raccourci. Touche Raccourci et choisis « Log to 6pm », sinon les paiements n’enregistrent rien.',
  'capture.walk.wallet.mistake3':
    'Afficher lors de l’exécution laissé activé. Chaque paiement s’arrête pour t’afficher une carte au lieu de s’enregistrer sans bruit.',
  'capture.walk.wallet.olderTitle': 'Sur iOS 26',
  'capture.walk.wallet.older1': 'Dans Raccourcis, ouvre l’onglet Automatisation et touche +.',
  'capture.walk.wallet.older2':
    'Touche Cartes, choisis tes cartes, sélectionne Exécuter immédiatement, puis Suivant.',
  'capture.walk.wallet.older3': 'Choisis « Log to 6pm » parmi tes raccourcis, puis OK.',
  'capture.walk.wallet.handTitle': 'Tu préfères le créer toi-même ?',
  'capture.walk.wallet.hand1':
    'Au lieu d’Exécuter le raccourci, ajoute « Noter dans 6pm » et désactive Afficher lors de l’exécution.',
  'capture.walk.wallet.hand2':
    'Règle Montant sur Transaction › Montant, et Où sur Transaction › Commerçant.',

  'capture.walk.share.s1Title': 'Ouvre le ticket dans ton app bancaire',
  'capture.walk.share.s1Body':
    'L’écran qui suit un virement, ou un ticket de ton historique. Touche Partager.',
  'capture.walk.share.s2Title': 'Touche SpendMate',
  'capture.walk.share.s2Body':
    'Fais défiler la rangée d’apps s’il n’y est pas. Tu peux aussi partager une ou plusieurs photos de tickets.',
  'capture.walk.share.s3Title': 'Vérifie et confirme',
  'capture.walk.share.s3Body':
    'Je lis le montant et le destinataire. Confirme, et c’est dans ta Boîte de réception.',
  'capture.walk.share.inInbox': 'Dans ta Boîte de réception',

  'capture.walk.bank.done': 'Virement effectué',
  'capture.walk.bank.from': 'De',
  'capture.walk.bank.yourBank': 'Ta banque',
  'capture.walk.bank.share': 'Partager',
  'capture.walk.bank.home': 'Accueil',

  'capture.walk.test.paid': 'Terminé',
  'capture.walk.test.inbox': 'Boîte de réception',
  'capture.walk.test.row': 'Apple Pay · à vérifier',

  'capture.walk.ios.library': 'Bibliothèque',
  'capture.walk.ios.allShortcuts': 'Tous les raccourcis',
  'capture.walk.ios.shareSheet': 'Feuille de partage',
  'capture.walk.ios.gallery': 'Galerie',
  'capture.walk.ios.automation': 'Automatisation',
  'capture.walk.ios.apps': 'Apps',
  'capture.walk.ios.edit': 'Modifier',
  'capture.walk.ios.noAutomations': 'Aucune automatisation',
  'capture.walk.ios.noAutomationsSub': 'Exécutez des raccourcis automatiquement.',
  'capture.walk.ios.newShortcut': 'Nouveau raccourci',
  'capture.walk.ios.describe': 'Décrire un raccourci',
  'capture.walk.ios.addActions': 'Ajoutez des actions ci-dessous pour créer un raccourci.',
  'capture.walk.ios.search': 'Rechercher',
  'capture.walk.ios.scripting': 'Scripts',
  'capture.walk.ios.sendMessage': 'Envoyer un message',
  'capture.walk.ios.openApp': 'Ouvrir l’app',
  'capture.walk.ios.playMusic': 'Lire de la musique',
  'capture.walk.ios.app': 'App',
  'capture.walk.ios.appEx': '« Lorsque Météo est ouverte ou fermée »',
  'capture.walk.ios.wallet': 'Cartes',
  'capture.walk.ios.walletEx': '« Lorsque je touche une carte ou un pass Cartes »',
  'capture.walk.ios.screenshot': 'Capture d’écran',
  'capture.walk.ios.screenshotEx': '« Lorsqu’une capture d’écran est enregistrée »',
  'capture.walk.ios.when': 'Lorsque',
  'capture.walk.ios.isTapped': 'est touchée',
  'capture.walk.ios.anyCard': 'N’importe quelle carte',
  'capture.walk.ios.showWhenRun': 'Afficher lors de l’exécution',
  'capture.walk.ios.addShortcut': 'Ajouter un raccourci',
  'capture.walk.ios.dontAdd': 'Ne pas ajouter',
  'capture.walk.ios.runShortcut': 'Exécuter le raccourci',
  'capture.walk.ios.run': 'Exécuter',
  'capture.walk.ios.shortcut': 'Raccourci',
  'capture.walk.ios.shortcutA': 'Heure d’arrivée',
  'capture.walk.ios.shortcutB': 'Minuteur lessive',
  'capture.walk.ios.personal': 'Personnelle',
  'capture.walk.ios.walletSummary': 'Lorsque je touche un pass Cartes ou une carte de paiement',
  'capture.walk.ios.messages': 'Messages',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': 'Image',
  'capture.walk.ios.copy': 'Copier',
  'capture.walk.ios.saveImage': 'Enregistrer l’image',
};
