import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own words: "dieses Handy", Google Play, "speichern" and "Galerie"; no Apple names at all.
export const deAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline':
    'Speicher den Beleg als Bild und wähl ihn dann unter „Scannen“ aus. Ich lese den Betrag.',
  'capture.wallet.headline':
    'Kartenzahlungen am Handy kann 6pm hier nicht mitlesen. Leite die Beleg-E-Mails deiner Karte weiter, dann kommen sie von selbst an.',
  'capture.widgets.headline':
    'Halte eine freie Stelle auf dem Startbildschirm gedrückt, tippe auf „Widgets“ und füge SpendMate hinzu. „QR scannen“ und „Schnell erfassen“ gibt es auch als Kacheln in den Schnelleinstellungen.',

  'backup.tooLarge': 'Das letzte Backup war zu groß zum Senden. Alles ist noch auf diesem Handy.',
  'backup.restore.wrongKey': 'Der Schlüssel auf diesem Handy kann dieses Backup nicht öffnen.',
  'backup.error.keychain':
    'Dieses Handy hat den Schlüssel nicht behalten, darum wurde nichts gesichert. Versuch es noch mal.',
  'backup.error.tooLarge': 'Dieses Backup ist zu groß zum Senden. Alles ist noch auf diesem Handy.',
  'backup.local.noteBody':
    'Die Datei ist verschlüsselt. Ihr Schlüssel bleibt im sicheren Speicher dieses Handys, darum geht die Wiederherstellung auf diesem Handy.',

  'capture.email.sub': 'Keine Weiterleitungsadresse auf diesem Handy',
  'capture.scan.tip':
    'Halte die Scan-Taste gedrückt für „Schnell erfassen“, wenn es keinen Code zu scannen gibt.',

  'looks.restore.none': 'Auf diesem Google-Konto gibt es nichts wiederherzustellen.',
  'looks.restore.failed': 'Google Play war nicht erreichbar. Versuch es noch mal.',
  'max.cta.waiting': 'Warte auf Google Play …',
  'max.terms.storeOff': 'Max lässt sich gerade nicht kaufen: Google Play antwortet nicht.',
  'max.sub.backup': 'Verschlüsseltes Backup und komplette Historie.',
  'max.note.backup': 'Verschlüsseltes Backup',
  'max.welcome.win.more': 'Gläser, Reisemodus und das Jahrbuch',

  'privacy.ai.device.title': 'Nur auf diesem Handy',
  'privacy.ai.device.unavailable':
    'Auf Android hat SpendMate kein Modell, das auf dem Handy läuft.',
  'privacy.leaves.device.none': 'Nichts für die KI. Alles wird auf diesem Handy berechnet.',
  'receiptEmail.deviceMode': 'Aus, solange die KI auf diesem Handy bleibt',
  'receiptEmail.deviceMode.body':
    'Für Beleg-E-Mails muss unser Server deine Mails lesen. Darum sind sie aus, solange SpendMate die KI auf diesem Handy hält. Scann stattdessen den Beleg.',

  'scan.handoff.store': '{wallet} ist nicht auf diesem Handy',
  'scan.handoff.savedQr':
    'QR-Code in deiner Galerie gespeichert: Scanne ihn in der Banking-App aus deinen Fotos. Ich frag nach, wenn du zurück bist.',
  'sharing.saved': 'In deiner Galerie gespeichert.',
  'sharing.photosOff': 'Der Zugriff auf Fotos ist für SpendMate deaktiviert.',

  'startup.failedSub':
    'Nichts ist verloren. Versuch es noch mal, und wenn es wieder passiert, starte dein Handy neu.',

  'capture.alerts.time': 'Zehn Sekunden, einmal',
  'capture.alerts.step1': 'Schalte SpendMate unter Benachrichtigungszugriff ein',
  'capture.alerts.step1Chip': 'Benachrichtigungszugriff → SpendMate',
  'capture.alerts.step2': 'Lass die Mitteilungen deiner Bank- und Wallet-Apps an',
  'capture.alerts.step3': 'Jede Zahlung wartet im Eingang auf den Tagesabschluss',
  'capture.alerts.step3Chip': 'Eingang',
  'capture.alerts.tip':
    'Codes, fehlgeschlagene Zahlungen und Werbung werden übersprungen. Eine Zahlung, die schon per E-Mail erwischt wurde, kommt nicht doppelt.',
  'capture.alerts.privacy':
    'Zuerst auf diesem Handy gelesen. SpendMate liest nur die Mitteilungen deiner Banken und Wallets. Danach liest unser Server jede ein zweites Mal: Text und Beträge der Mitteilung, auch der Kontostand, wenn er dasteht. Lange Nummern wie Konto-, Karten- und Telefonnummern werden vorher verdeckt.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'Benachrichtigungszugriff erlauben',
  'capture.alerts.actionOpen': 'Einstellungen für Benachrichtigungszugriff',

  'widgetsGuide.title': 'Widgets & Kacheln',
  'widgetsGuide.home.title': 'Widgets auf dem Startbildschirm',
  'widgetsGuide.home.largeWhat':
    'Was übrig ist, die neuesten Ausgaben von heute, dazu „QR scannen“ und „Schnell erfassen“.',
  'widgetsGuide.home.step1': 'Halte eine freie Stelle auf dem Startbildschirm gedrückt.',
  'widgetsGuide.home.step2': 'Tippe auf „Widgets“ und such nach 6pm.',
  'widgetsGuide.home.step3':
    'Halte „Heute verfügbar“ oder „Heute“ gedrückt und zieh es an seinen Platz. Zieh „Heute verfügbar“ breiter für „QR scannen“ und „Schnell erfassen“.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    'Seit {count} Tagen nichts von {way}. Hat 6pm noch Benachrichtigungszugriff?',
  'notify.quiet.cheeky':
    'Seit {count} Tagen nichts von {way}. Sehr sparsam, oder hat 6pm keinen Benachrichtigungszugriff mehr?',
  'notify.quiet.roast':
    'Seit {count} Tagen nichts von {way}. Entweder bist du ein Engel, oder SpendMate hat keinen Benachrichtigungszugriff mehr.',
  'notify.quiet.plain':
    'Seit {count} Tagen nichts von {way}. Prüf, ob SpendMate noch Benachrichtigungszugriff hat.',
};
