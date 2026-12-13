import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// The labels inside the pictured screens are the German iOS and Gmail ones; steps quote them in „ “.
// “Log to 6pm” is the shortcut’s own name and stays as it is.
export const deCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': 'Schritt {step} von {total}',
  'capture.walk.next': 'Weiter',
  'capture.walk.back': 'Zurück',
  'capture.walk.again': 'Von vorn',

  'capture.walk.wallet.s1Title': 'Den 6pm-Kurzbefehl hinzufügen',
  'capture.walk.wallet.s1Body':
    'Tippe auf „6pm-Kurzbefehl hinzufügen“, dann auf „Kurzbefehl hinzufügen“. Er heißt „Log to 6pm“.',
  'capture.walk.wallet.s2Title': '„Automation“ öffnen und + tippen',
  'capture.walk.wallet.s2Body':
    'Tippe in Kurzbefehle auf „Mediathek“, dann „Automation“, dann +. Siehst du „Kurzbefehl beschreiben“, tippe auf „Bearbeiten“.',
  'capture.walk.wallet.s3Title': 'Den Wallet-Auslöser hinzufügen',
  'capture.walk.wallet.s3Body':
    'Tippe im Bereich unten auf „Automation“, dann auf „Wallet“. Die Karte „Wenn Beliebige Karte angetippt wird“ erscheint.',
  'capture.walk.wallet.s4Title': '„Log to 6pm“ ausführen',
  'capture.walk.wallet.s4Body':
    'Tippe auf „Suchen“, gib „Kurzbefehl ausführen“ ein und tippe darauf. Dann tippe auf „Kurzbefehl“ und wähle „Log to 6pm“.',
  'capture.walk.wallet.s5Title': '„Beim Ausführen anzeigen“ aus, dann zurück',
  'capture.walk.wallet.s5Body':
    'Lass die Automation an. Beim Zurückgehen wird sie gesichert. Nur bestimmte Karten? Tippe auf „Beliebige Karte“ und wähle sie aus.',
  'capture.walk.wallet.s6Title': 'Ausprobieren',
  'capture.walk.wallet.s6Body':
    'Bezahl etwas mit Apple Pay auf diesem iPhone und öffne dann 6pm. Die Zahlung liegt in deinem Eingang.',
  'capture.walk.wallet.mistake1':
    'Ein Kurzbefehl ohne die Karte „Wenn Beliebige Karte angetippt wird“ ganz oben. Er läuft nur, wenn du ihn selbst startest.',
  'capture.walk.wallet.mistake2':
    '„Kurzbefehl ausführen“ ohne gewählten Kurzbefehl. Tippe auf „Kurzbefehl“ und wähle „Log to 6pm“, sonst wird nichts erfasst.',
  'capture.walk.wallet.mistake3':
    '„Beim Ausführen anzeigen“ ist noch an. Dann hält jede Zahlung an und zeigt dir eine Karte, statt still zu erfassen.',
  'capture.walk.wallet.olderTitle': 'Unter iOS 26',
  'capture.walk.wallet.older1': 'Öffne in Kurzbefehle den Tab „Automation“ und tippe auf +.',
  'capture.walk.wallet.older2':
    'Tippe auf „Wallet“, wähle deine Karten, dann „Sofort ausführen“ und „Weiter“.',
  'capture.walk.wallet.older3': 'Wähle „Log to 6pm“ aus deinen Kurzbefehlen, dann „Fertig“.',
  'capture.walk.wallet.handTitle': 'Lieber selbst bauen?',
  'capture.walk.wallet.hand1':
    'Füge statt „Kurzbefehl ausführen“ die Aktion „In 6pm erfassen“ hinzu und schalte „Beim Ausführen anzeigen“ aus.',
  'capture.walk.wallet.hand2':
    'Setze „Betrag“ auf „Transaktion › Betrag“ und „Wo“ auf „Transaktion › Händler“.',

  'capture.walk.share.s1Title': 'Den Beleg in deiner Banking-App öffnen',
  'capture.walk.share.s1Body':
    'Der Bildschirm nach einer Überweisung oder einer aus deinem Verlauf. Tippe auf „Teilen“.',
  'capture.walk.share.s2Title': 'Auf SpendMate tippen',
  'capture.walk.share.s2Body':
    'Ist es nicht zu sehen, scroll durch die App-Reihe. Du kannst auch ein oder mehrere Fotos von Belegen teilen.',
  'capture.walk.share.s3Title': 'Prüfen und bestätigen',
  'capture.walk.share.s3Body':
    'Ich lese den Betrag und wen du bezahlt hast. Bestätige, und es liegt in deinem Eingang.',
  'capture.walk.share.inInbox': 'In deinem Eingang',

  'capture.walk.bank.done': 'Überweisung erfolgreich',
  'capture.walk.bank.from': 'Von',
  'capture.walk.bank.yourBank': 'Deine Bank',
  'capture.walk.bank.share': 'Teilen',
  'capture.walk.bank.home': 'Start',

  'capture.walk.test.paid': 'Fertig',
  'capture.walk.test.inbox': 'Eingang',
  'capture.walk.test.row': 'Apple Pay · zu prüfen',

  'capture.walk.ios.library': 'Mediathek',
  'capture.walk.ios.allShortcuts': 'Alle Kurzbefehle',
  'capture.walk.ios.shareSheet': 'Share-Sheet',
  'capture.walk.ios.gallery': 'Galerie',
  'capture.walk.ios.automation': 'Automation',
  'capture.walk.ios.apps': 'Apps',
  'capture.walk.ios.edit': 'Bearbeiten',
  'capture.walk.ios.noAutomations': 'Keine Automationen',
  'capture.walk.ios.noAutomationsSub': 'Kurzbefehle automatisch ausführen lassen.',
  'capture.walk.ios.newShortcut': 'Neuer Kurzbefehl',
  'capture.walk.ios.describe': 'Kurzbefehl beschreiben',
  'capture.walk.ios.addActions': 'Füge unten Aktionen hinzu, um einen Kurzbefehl zu erstellen.',
  'capture.walk.ios.search': 'Suchen',
  'capture.walk.ios.scripting': 'Skripterstellung',
  'capture.walk.ios.sendMessage': 'Nachricht senden',
  'capture.walk.ios.openApp': 'App öffnen',
  'capture.walk.ios.playMusic': 'Musik wiedergeben',
  'capture.walk.ios.app': 'App',
  'capture.walk.ios.appEx': '„Wenn Wetter geöffnet oder geschlossen wird“',
  'capture.walk.ios.wallet': 'Wallet',
  'capture.walk.ios.walletEx': '„Wenn ich eine Wallet-Karte oder einen Pass antippe“',
  'capture.walk.ios.screenshot': 'Bildschirmfoto',
  'capture.walk.ios.screenshotEx': '„Wenn ein Bildschirmfoto gesichert wird“',
  'capture.walk.ios.when': 'Wenn',
  'capture.walk.ios.isTapped': 'angetippt wird',
  'capture.walk.ios.anyCard': 'Beliebige Karte',
  'capture.walk.ios.showWhenRun': 'Beim Ausführen anzeigen',
  'capture.walk.ios.addShortcut': 'Kurzbefehl hinzufügen',
  'capture.walk.ios.dontAdd': 'Nicht hinzufügen',
  'capture.walk.ios.runShortcut': 'Kurzbefehl ausführen',
  'capture.walk.ios.run': 'Ausführen',
  'capture.walk.ios.shortcut': 'Kurzbefehl',
  'capture.walk.ios.shortcutA': 'Ankunft zu Hause',
  'capture.walk.ios.shortcutB': 'Wäsche-Timer',
  'capture.walk.ios.personal': 'Persönlich',
  'capture.walk.ios.walletSummary': 'Wenn ich einen Wallet-Pass oder eine Zahlungskarte antippe',
  'capture.walk.ios.messages': 'Nachrichten',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': 'Bild',
  'capture.walk.ios.copy': 'Kopieren',
  'capture.walk.ios.saveImage': 'Bild sichern',
};
