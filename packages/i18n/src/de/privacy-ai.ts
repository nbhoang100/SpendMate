import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

// AI is "KI" in German; Wi-Fi is "WLAN" as on the iPhone.
export const dePrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'Auf unserem Server, mit Claude',
  'privacy.ai.server.text':
    'Die schärfsten Antworten und eine Spracheingabe, die Vietnamesisch richtig versteht. Nur eine Frage oder ein paar Fakten verlassen dein Handy, nie deine Liste der Ausgaben.',
  'privacy.ai.server.tag': 'Empfohlen',
  'privacy.ai.device.title': 'Nur auf diesem iPhone',
  'privacy.ai.device.text':
    'Nichts für die KI verlässt dein Handy. Ein Modell wird einmalig über WLAN geladen.',
  'privacy.ai.device.unavailable': 'Dieses iPhone hat nicht genug Speicher für ein eigenes Modell.',
  'privacy.leaves.title': 'Was dein Handy verlässt',
  'privacy.leaves.server.ask':
    'Eine Frage, mit den Namen deiner Kategorien und Gläser, um sie zu verstehen',
  'privacy.leaves.server.lines': 'Die paar Fakten in einem Spruch deines Begleiters',
  'privacy.leaves.server.receipts': 'Ein Belegfoto, das dein Handy nicht lesen kann',
  'privacy.leaves.server.voice': 'Deine Stimme, während du sprichst, um sie in Text umzuwandeln',
  'privacy.leaves.device.none': 'Nichts für die KI. Alles wird auf diesem iPhone berechnet.',
  'privacy.leaves.device.network':
    'Wechselkurse (nur ein Datum), App-Updates und Käufe brauchen weiterhin Internet.',
  'privacy.leaves.device.emails': 'Beleg-E-Mails sind in diesem Modus aus.',
};
