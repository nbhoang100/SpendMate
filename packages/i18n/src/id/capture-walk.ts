import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// The labels inside the pictured screens are the Indonesian iOS and Gmail ones. The shortcut keeps
// its installed name, “Log to 6pm”.
export const idCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': 'Langkah {step} dari {total}',
  'capture.walk.next': 'Lanjut',
  'capture.walk.back': 'Kembali',
  'capture.walk.again': 'Ulangi dari awal',

  'capture.walk.wallet.s1Title': 'Tambahkan pintasan 6pm',
  'capture.walk.wallet.s1Body':
    'Ketuk “Tambahkan pintasan 6pm”, lalu Tambah Pintasan. Namanya “Log to 6pm”.',
  'capture.walk.wallet.s2Title': 'Buka Otomatisasi dan ketuk +',
  'capture.walk.wallet.s2Body':
    'Di Pintasan, ketuk Pustaka, lalu Otomatisasi, lalu +. Kalau muncul “Jelaskan pintasan”, ketuk Edit.',
  'capture.walk.wallet.s3Title': 'Tambahkan pemicu Dompet',
  'capture.walk.wallet.s3Body':
    'Di panel bawah, ketuk Otomatisasi, lalu Dompet. Kartu “Saat Kartu Apa Pun diketuk” akan muncul.',
  'capture.walk.wallet.s4Title': 'Jalankan “Log to 6pm”',
  'capture.walk.wallet.s4Body':
    'Ketuk Cari, ketik “Jalankan Pintasan”, lalu ketuk hasilnya. Lalu ketuk Pintasan dan pilih “Log to 6pm”.',
  'capture.walk.wallet.s5Title': 'Matikan Tampilkan Saat Dijalankan, lalu kembali',
  'capture.walk.wallet.s5Body':
    'Biarkan Otomatisasi menyala. Kembali berarti tersimpan. Untuk menangkap kartu tertentu saja, ketuk Kartu Apa Pun dan pilih.',
  'capture.walk.wallet.s6Title': 'Coba sekarang',
  'capture.walk.wallet.s6Body':
    'Bayar sesuatu dengan Apple Pay di iPhone ini, lalu buka 6pm. Ketukannya ada di Kotak masuk.',
  'capture.walk.wallet.mistake1':
    'Pintasan tanpa kartu “Saat Kartu Apa Pun diketuk” di atasnya. Ia hanya berjalan kalau kamu menjalankannya sendiri.',
  'capture.walk.wallet.mistake2':
    'Jalankan Pintasan dibiarkan tanpa pintasan. Ketuk Pintasan dan pilih “Log to 6pm”, kalau tidak ketukan tidak tercatat.',
  'capture.walk.wallet.mistake3':
    'Tampilkan Saat Dijalankan masih menyala. Setiap ketukan berhenti untuk menampilkan kartu, bukan mencatat diam-diam.',
  'capture.walk.wallet.olderTitle': 'Di iOS 26',
  'capture.walk.wallet.older1': 'Di Pintasan, buka tab Otomatisasi dan ketuk +.',
  'capture.walk.wallet.older2':
    'Ketuk Dompet, pilih kartumu, pilih Jalankan Segera, lalu Berikutnya.',
  'capture.walk.wallet.older3': 'Pilih “Log to 6pm” dari pintasanmu, lalu Selesai.',
  'capture.walk.wallet.handTitle': 'Mau merakit sendiri?',
  'capture.walk.wallet.hand1':
    'Alih-alih Jalankan Pintasan, tambahkan “Log in 6pm” dan matikan Tampilkan Saat Dijalankan.',
  'capture.walk.wallet.hand2':
    'Atur Jumlah ke Transaksi › Jumlah, dan Tempat ke Transaksi › Pedagang.',

  'capture.walk.share.s1Title': 'Buka struk di app bankmu',
  'capture.walk.share.s1Body': 'Layar setelah transfer, atau satu dari riwayat. Ketuk Bagikan.',
  'capture.walk.share.s2Title': 'Ketuk SpendMate',
  'capture.walk.share.s2Body':
    'Geser deretan app kalau belum kelihatan. Kamu juga bisa membagikan satu atau beberapa foto struk.',
  'capture.walk.share.s3Title': 'Cek dan konfirmasi',
  'capture.walk.share.s3Body':
    'Aku membaca jumlah dan penerimanya. Konfirmasi, dan langsung masuk Kotak masuk.',
  'capture.walk.share.inInbox': 'Di Kotak masuk',

  'capture.walk.bank.done': 'Transfer berhasil',
  'capture.walk.bank.from': 'Dari',
  'capture.walk.bank.yourBank': 'Bankmu',
  'capture.walk.bank.share': 'Bagikan',
  'capture.walk.bank.home': 'Beranda',

  'capture.walk.test.paid': 'Selesai',
  'capture.walk.test.inbox': 'Kotak masuk',
  'capture.walk.test.row': 'Apple Pay · perlu dicek',

  'capture.walk.ios.library': 'Pustaka',
  'capture.walk.ios.allShortcuts': 'Semua Pintasan',
  'capture.walk.ios.shareSheet': 'Lembar Berbagi',
  'capture.walk.ios.gallery': 'Galeri',
  'capture.walk.ios.automation': 'Otomatisasi',
  'capture.walk.ios.apps': 'App',
  'capture.walk.ios.edit': 'Edit',
  'capture.walk.ios.noAutomations': 'Tidak Ada Otomatisasi',
  'capture.walk.ios.noAutomationsSub': 'Buat pintasan berjalan secara otomatis.',
  'capture.walk.ios.newShortcut': 'Pintasan Baru',
  'capture.walk.ios.describe': 'Jelaskan pintasan',
  'capture.walk.ios.addActions': 'Tambahkan tindakan dari bawah untuk membuat pintasan.',
  'capture.walk.ios.search': 'Cari',
  'capture.walk.ios.scripting': 'Skrip',
  'capture.walk.ios.sendMessage': 'Kirim Pesan',
  'capture.walk.ios.openApp': 'Buka App',
  'capture.walk.ios.playMusic': 'Putar Musik',
  'capture.walk.ios.app': 'App',
  'capture.walk.ios.appEx': '“Saat Cuaca dibuka atau ditutup”',
  'capture.walk.ios.wallet': 'Dompet',
  'capture.walk.ios.walletEx': '“Saat saya mengetuk Kartu atau Pass Dompet”',
  'capture.walk.ios.screenshot': 'Jepretan Layar',
  'capture.walk.ios.screenshotEx': '“Saat jepretan layar disimpan”',
  'capture.walk.ios.when': 'Saat',
  'capture.walk.ios.isTapped': 'diketuk',
  'capture.walk.ios.anyCard': 'Kartu Apa Pun',
  'capture.walk.ios.showWhenRun': 'Tampilkan Saat Dijalankan',
  'capture.walk.ios.addShortcut': 'Tambah Pintasan',
  'capture.walk.ios.dontAdd': 'Jangan Tambah',
  'capture.walk.ios.runShortcut': 'Jalankan Pintasan',
  'capture.walk.ios.run': 'Jalankan',
  'capture.walk.ios.shortcut': 'Pintasan',
  'capture.walk.ios.shortcutA': 'Perkiraan Tiba di Rumah',
  'capture.walk.ios.shortcutB': 'Timer Cucian',
  'capture.walk.ios.personal': 'Pribadi',
  'capture.walk.ios.walletSummary': 'Saat saya mengetuk pass atau kartu pembayaran Dompet',
  'capture.walk.ios.messages': 'Pesan',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': 'Gambar',
  'capture.walk.ios.copy': 'Salin',
  'capture.walk.ios.saveImage': 'Simpan Gambar',
};
