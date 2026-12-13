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
  'privacy.leaves.title': 'Yang keluar dari ponselmu',
  'privacy.leaves.server.ask': 'Pertanyaan, dengan nama kategori dan toplesmu, untuk membacanya',
  'privacy.leaves.server.lines': 'Beberapa fakta dalam satu kalimat temanmu',
  'privacy.leaves.server.receipts': 'Foto struk yang tidak bisa dibaca ponselmu',
  'privacy.leaves.server.voice': 'Suaramu saat bicara, untuk diubah jadi teks',
  'privacy.leaves.device.none': 'Tidak ada AI. Semuanya dihitung di iPhone ini.',
  'privacy.leaves.device.network':
    'Kurs (hanya tanggal), pembaruan app, dan pembelian tetap memakai internet.',
  'privacy.leaves.device.emails': 'Email struk mati dalam mode ini.',
};
