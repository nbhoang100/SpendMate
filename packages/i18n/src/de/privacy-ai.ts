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
};
