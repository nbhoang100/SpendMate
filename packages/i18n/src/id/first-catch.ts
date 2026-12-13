import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const idFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'No. {no}',
  'firstCatch.slip.stamp': 'TERTANGKAP',
  'firstCatch.slip.toYourself': 'Ke dirimu sendiri',
  'firstCatch.slip.moneyIn': 'Uang masuk',
  'firstCatch.slip.note.alert': 'Dibaca dari notifikasi {bank}',
  'firstCatch.slip.note.alertPlain': 'Dibaca dari notifikasi bank',
  'firstCatch.slip.note.shared': 'Dibaca dari struk yang kamu bagikan, di ponsel ini',
  'firstCatch.slip.note.applePay': 'Tertangkap dari ketukan Wallet lewat Pintasan',
  'firstCatch.slip.note.email': 'Dibaca dari email yang diteruskan',
  'firstCatch.slip.note.qr': 'Dibaca dari kode yang kamu pindai',
  'firstCatch.slip.notCounted': '{note} · tidak dihitung',
  'firstCatch.fix.access': 'Cek akses',
  'companion.firstCatch.soft': 'Begitulah semuanya akan datang. Jam enam kamu tinggal bilang ya.',
  'companion.firstCatch.cheeky': 'Satu beres. Sisanya datang sendiri. Jam enam tinggal angguk.',
  'companion.firstCatch.roast': 'Lihat? Nol usaha. Jam enam bilang ya. Kamu pasti bisa.',
  'companion.firstCatch.plain': 'Tertangkap. Yang lain datang dengan cara yang sama.',
  'companion.firstCatchWaiting.soft': 'Aku belum lihat apa-apa. Boleh aku masuk?',
  'companion.firstCatchWaiting.cheeky': 'Belum ada yang sampai ke aku. Boleh aku masuk?',
  'companion.firstCatchWaiting.roast': 'Aku jaga kotak masuk kosong nih. Boleh aku masuk?',
  'companion.firstCatchWaiting.plain': 'Belum ada yang tertangkap.',

  'testAlert.send': 'Kirim notifikasi uji coba',
  'testAlert.sent': 'Terkirim. Menunggu notifikasinya masuk…',
  'testAlert.works': 'Berhasil. Notifikasi bank yang asli akan masuk dengan cara yang sama.',
  'testAlert.nothing': 'Belum ada yang masuk. Cek apakah SpendMate masih punya akses notifikasi.',
  'testAlert.nothingShortcut':
    'Belum ada yang masuk. Di Pintasan, cek apakah otomatisasinya menyala dan SpendMate ada di daftar app-nya.',
  'testAlert.blocked':
    'SpendMate belum diizinkan mengirim notifikasi, jadi uji cobanya tidak bisa dikirim.',
  'testAlert.failed': 'Tes belum bisa dikirim. Coba sekali lagi.',
  'testAlert.retry': 'Kirim lagi',
  'testAlert.notice.title': 'SpendMate · notifikasi uji coba',
  'testAlert.notice.body': 'Uji coba: pembayaran {amount}. Ini bukan pembayaran sungguhan.',
  'testAlert.channel': 'Notifikasi uji coba',
  'testAlert.slip.note': 'Hanya uji coba, bukan pembayaran. Tidak ada yang dicatat.',
  'testAlert.firstTry':
    'Belum ada yang masuk. Setelah instal atau pembaruan, iPhone kadang melewatkan percobaan pertama, jadi kirim lagi.',
  'testAlert.stillNothing':
    'Masih belum? Di Pintasan, cek apakah Otomatisasi menyala dan SpendMate ada di daftar app-nya.',
};
