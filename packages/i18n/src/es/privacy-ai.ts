import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

// Plain and exact: what runs where and what leaves the phone. "IA" for AI, as Spanish iOS writes it.
export const esPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'En nuestro servidor, con Claude',
  'privacy.ai.server.text':
    'Las respuestas más finas y una voz que entiende bien el vietnamita. Solo sale de tu teléfono una pregunta o unos pocos datos, nunca tu lista de gastos.',
  'privacy.ai.server.tag': 'Recomendado',
  'privacy.ai.device.title': 'Solo en este iPhone',
  'privacy.ai.device.text':
    'Nada de IA sale de tu teléfono. Se descarga un modelo una sola vez, por Wi‑Fi.',
  'privacy.ai.device.unavailable': 'Este iPhone no tiene memoria para un modelo propio.',
  'privacy.leaves.title': 'Qué sale de tu teléfono',
  'privacy.leaves.server.ask':
    'Una pregunta, con los nombres de tus categorías y frascos, para entenderla',
  'privacy.leaves.server.lines': 'Los pocos datos de una frase del compañero',
  'privacy.leaves.server.receipts': 'Una foto de ticket que tu teléfono no pueda leer',
  'privacy.leaves.server.voice': 'Tu voz mientras hablas, para pasarla a texto',
  'privacy.leaves.device.none': 'Nada de IA. Todo se calcula en este iPhone.',
  'privacy.leaves.device.network':
    'Los tipos de cambio (solo una fecha), las actualizaciones de la app y las compras siguen usando internet.',
  'privacy.leaves.device.emails': 'El correo de recibos está desactivado en este modo.',
};
