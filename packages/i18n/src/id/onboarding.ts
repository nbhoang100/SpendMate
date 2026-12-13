import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 6pm speaks as "aku" and calls you "kamu". The close is "tutup hari"; Future you is "kamu di
// masa depan"; money in is "uang masuk"; payday is "gajian".
export const idOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'Kembali',
  'onboarding.continue': 'Lanjut',

  'onboarding.income.sub': 'Kira-kira yang masuk tiap bulan, setelah pajak. Putar untuk mengatur.',
  'onboarding.income.daily': 'Sekitar {amount} sehari, sebelum tagihan',
  'onboarding.income.currency': 'Dihitung dalam {currency} · Ganti',
  'onboarding.income.hundredMillions': 'Ratusan juta đồng',
  'onboarding.income.millions': 'Jutaan đồng',
  'onboarding.income.hundreds': 'Ratusan ribu',
  'onboarding.wheel.unit': 'Kelipatan {amount}',
  'onboarding.wheel.drag': 'Geser roda',
  'onboarding.wheel.tap': 'Ketuk angka',
  'onboarding.wheel.type': 'Ketik jumlahnya',
  'onboarding.payday.title': 'Hari gajian',
  'onboarding.payday.lastDay': 'Akhir bulan',
  'onboarding.payday.varies': 'Tidak tentu',
  'onboarding.payday.paidOnDay': 'Gajian tanggal {day} setiap bulan',
  'onboarding.payday.lastDayNote': 'Hari terakhir setiap bulan.',
  'onboarding.payday.variesNote':
    'Freelance atau kerja shift? Angka di atas dipakai sebagai perkiraan bulanan. Ubah kapan saja.',
  'onboarding.day.one': '{n}',
  'onboarding.day.two': '{n}',
  'onboarding.day.few': '{n}',
  'onboarding.day.other': '{n}',

  'onboarding.bills.rent.name': 'Sewa',
  'onboarding.bills.power.name': 'Listrik & air',
  'onboarding.bills.phone.name': 'HP & internet',
  'onboarding.bills.millions': 'Jutaan',
  'onboarding.bills.hundreds': 'Ratusan ribu',
  'onboarding.bills.tens': 'Puluhan ribu',

  'onboarding.wallets.cash': 'Tunai',

  'reminder.close.six': 'Sudah jam enam. Saatnya tutup harimu.',
  'reminder.close.at': 'Sudah jam {time}. Saatnya tutup harimu.',

  'onboarding.reveal.sincePayday': 'Sejak gajian {date}, sudah terpakai sekitar {amount}',
  'onboarding.reveal.sincePaydayEdit': 'Ubah yang terpakai sejak gajian',
  'onboarding.reveal.sincePaydayHint': 'Tidak termasuk tagihan. Kira-kira saja.',
  'onboarding.reveal.sincePaydayDone': 'Selesai',
  'onboarding.reveal.futureAtPayday': 'Mulai kamu di masa depan saat gajian',
  'onboarding.reveal.futureAtPaydayNote':
    'Bulan ini sudah terpakai. Kamu di masa depan mulai {date}.',

  'onboarding.category.food': 'Makan',
  'onboarding.category.drinks': 'Minuman',
  'onboarding.category.transport': 'Transpor',
  'onboarding.category.groceries': 'Dapur',
  'onboarding.category.shopping': 'Belanja',
  'onboarding.category.fun': 'Hiburan',
  'onboarding.category.health': 'Kesehatan',
  'onboarding.category.home': 'Rumah',
  'onboarding.category.family': 'Keluarga',
  'onboarding.category.gifts': 'Hadiah',
};
