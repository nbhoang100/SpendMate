import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

// French writes sizes in « Go » and a space before « % ».
export const frPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'Sur notre serveur, avec Claude',
  'privacy.ai.server.text':
    'Les réponses les plus fines, et une voix qui comprend bien le vietnamien. Seuls une question ou quelques faits quittent ton téléphone, jamais ta liste de dépenses.',
  'privacy.ai.server.tag': 'Recommandé',
  'privacy.ai.device.title': 'Uniquement sur cet iPhone',
  'privacy.ai.device.text':
    'Rien côté IA ne quitte ton téléphone. Un modèle est téléchargé une seule fois, en Wi‑Fi.',
  'privacy.ai.device.unavailable': 'Cet iPhone n’a pas assez de mémoire pour un modèle à lui.',
};
