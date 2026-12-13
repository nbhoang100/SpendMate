import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

export const idPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'Di server kami, dengan Claude',
  'privacy.ai.server.text':
    'Jawaban paling tajam, dan suara yang paham bahasa Vietnam. Hanya satu pertanyaan atau beberapa fakta yang keluar dari ponselmu, tidak pernah daftar pengeluaranmu.',
  'privacy.ai.server.tag': 'Disarankan',
  'privacy.ai.device.title': 'Hanya di iPhone ini',
  'privacy.ai.device.text':
    'Tidak ada AI yang keluar dari ponselmu. Model diunduh sekali, lewat Wi‑Fi.',
  'privacy.ai.device.unavailable': 'Memori iPhone ini tidak cukup untuk model sendiri.',
};
