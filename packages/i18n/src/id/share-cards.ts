import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const idShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': 'Bagikan',
  'shareCards.sheetTitle': 'Bagikan',
  'shareCards.story': 'Cerita',
  'shareCards.post': 'Postingan',
  'shareCards.showAmounts': 'Tampilkan jumlah',
  'shareCards.hiddenSub': 'Disembunyikan: hanya porsi dan hitungan',
  'shareCards.shownSub': 'Ditampilkan: semua jumlah di kartu',
  'shareCards.shareImage': 'Bagikan gambar',
  'shareCards.year.title': '{year}-ku, dalam satu struk.',
  'shareCards.year.receipt': 'SpendMate · tahun',
  'shareCards.year.no': 'No. {year}',
  'shareCards.year.closed': 'Malam ditutup',
  'shareCards.year.noSpend': 'Hari tanpa belanja',
  'shareCards.year.setAside': 'Disisihkan',
  'shareCards.year.biggest': 'Celengan terbesar',
  'shareCards.year.none': 'Belum ada',
  'shareCards.goal.kicker': 'Terkumpul · {month}',
  'shareCards.goal.title': '{jar}: {amount} terkumpul',
  'shareCards.habit.kicker': '{month} saya',
  'shareCards.habit.title': '{name} ×{count}.',
  'shareCards.habit.spent': 'Total {amount}',
  'shareCards.habit.switchHint': 'Ketuk judul untuk beralih antara tempat dan kategori',
  'shareCards.streak.title': { other: '{count} malam berturut-turut, semuanya ditutup.' },
};
