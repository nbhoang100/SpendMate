import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own wording: “ponsel ini” for the phone, Google Play for purchases, the gallery for
// pictures, and no Apple product to point at.
export const idAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline':
    'Simpan struknya sebagai gambar, lalu pilih di Pindai. Aku yang baca jumlahnya.',
  'capture.wallet.headline':
    'Apple Pay tidak ada di ponsel ini. Teruskan email struk dari kartumu, dan semuanya muncul sendiri.',
  'capture.widgets.headline':
    'Tahan bagian kosong di layar utama, ketuk Widget, lalu tambahkan 6pm. Pindai QR dan Tambah cepat juga ada di Setelan Cepat.',

  'backup.tooLarge':
    'Cadangan terakhir terlalu besar untuk dikirim. Semuanya masih ada di ponsel ini.',
  'backup.restore.wrongKey': 'Kunci di ponsel ini tidak bisa membuka cadangan ini.',
  'backup.error.keychain':
    'Ponsel ini tidak mau menyimpan kuncinya, jadi belum ada yang dicadangkan. Coba lagi.',
  'backup.error.tooLarge':
    'Cadangan ini terlalu besar untuk dikirim. Semuanya masih ada di ponsel ini.',
  'backup.local.noteBody':
    'File ini terenkripsi. Kuncinya tetap di penyimpanan aman ponsel ini, jadi pemulihan bisa dilakukan di ponsel ini.',

  'capture.email.sub': 'Belum ada alamat penerusan di ponsel ini',
  'capture.scan.tip': 'Tahan tombol pindai untuk Tambah cepat saat tidak ada kode untuk dipindai.',

  'looks.restore.none': 'Tidak ada yang bisa dipulihkan di akun Google ini.',
  'looks.restore.failed': 'Tidak bisa terhubung ke Google Play. Coba lagi.',
  'max.cta.waiting': 'Menunggu Google Play…',
  'max.terms.storeOff': 'Max belum bisa dibeli sekarang: Google Play tidak merespons.',
  'max.sub.backup': 'Cadangan terenkripsi dan riwayat lengkap.',
  'max.note.backup': 'Cadangan terenkripsi',
  'max.welcome.win.more': 'Toples, perjalanan, dan Buku tahunan',

  'privacy.ai.device.title': 'Hanya di ponsel ini',
  'privacy.ai.device.unavailable':
    'Di Android, SpendMate tidak punya model yang berjalan di ponsel.',
  'privacy.leaves.device.none': 'Tidak ada AI. Semuanya dihitung di ponsel ini.',
  'receiptEmail.deviceMode': 'Mati selama AI tetap di ponsel ini',
  'receiptEmail.deviceMode.body':
    'Email struk butuh server kami untuk membaca emailmu, jadi fitur ini mati selama SpendMate menjaga AI tetap di ponsel ini. Pindai struknya saja.',

  'scan.handoff.store': '{wallet} belum ada di ponsel ini',
  'scan.handoff.savedQr':
    'QR disimpan ke galeri: pindai dari fotomu di app bank. Nanti aku tanya waktu kamu kembali.',
  'sharing.saved': 'Tersimpan di galeri.',
  'sharing.photosOff': 'Akses foto untuk SpendMate sedang mati.',

  'startup.failedSub':
    'Tidak ada yang hilang. Coba lagi, dan kalau terus terjadi, mulai ulang ponselmu.',

  'capture.alerts.time': 'Sepuluh detik, sekali',
  'capture.alerts.step1': 'Nyalakan SpendMate di Akses notifikasi',
  'capture.alerts.step1Chip': 'Akses notifikasi → SpendMate',
  'capture.alerts.step2': 'Biarkan notifikasi aplikasi bank dan dompetmu tetap menyala',
  'capture.alerts.step3': 'Tiap pembayaran menunggu di Kotak masuk sampai tutup hari',
  'capture.alerts.step3Chip': 'Kotak masuk',
  'capture.alerts.tip':
    'Kode, pembayaran gagal, dan promo dilewati. Pembayaran yang sudah tertangkap lewat email tidak ditambahkan dua kali.',
  'capture.alerts.privacy':
    'Dibaca dulu di ponsel ini. SpendMate hanya membaca notifikasi bank dan dompetmu. Setelah itu server kami membaca tiap notifikasi sekali lagi: kata-kata dan nominalnya, juga saldo kalau tercantum. Nomor panjang seperti rekening, kartu, dan telepon disamarkan dulu.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'Izinkan akses notifikasi',
  'capture.alerts.actionOpen': 'Setelan akses notifikasi',

  'widgetsGuide.title': 'Widget & kartu',
  'widgetsGuide.home.title': 'Widget layar utama',
  'widgetsGuide.home.largeWhat':
    'Sisa hari ini, pengeluaran terbaru hari ini, plus Pindai QR dan Tambah cepat.',
  'widgetsGuide.home.step1': 'Sentuh lama bagian kosong di layar utama.',
  'widgetsGuide.home.step2': 'Ketuk Widget, lalu cari 6pm.',
  'widgetsGuide.home.step3':
    'Tahan Aman hari ini atau Hari ini lalu seret ke tempatnya. Lebarkan Aman hari ini untuk mendapat Pindai QR dan Tambah cepat.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    'Tidak ada kabar dari {way} selama {count} hari. SpendMate masih punya akses notifikasi?',
  'notify.quiet.cheeky':
    'Tidak ada kabar dari {way} selama {count} hari. Lagi hemat, atau SpendMate kehilangan akses notifikasi?',
  'notify.quiet.roast':
    'Tidak ada kabar dari {way} selama {count} hari. Kamu super hemat, atau SpendMate kehilangan akses notifikasi.',
  'notify.quiet.plain':
    'Tidak ada kabar dari {way} selama {count} hari. Periksa apakah SpendMate masih punya akses notifikasi.',
};
