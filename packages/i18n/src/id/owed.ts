import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const idOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'Rekening penerima',
  'owed.account.bank': 'Nama bank',
  'owed.account.number': 'Rekening',
  'owed.account.name': 'Atas nama',
  'owed.account.every': 'SETIAP BAGIAN AKAN BERTULISKAN',
  'owed.account.pickBank': 'Pilih',
  'owed.account.numberPlaceholder': 'Nomor rekening',
  'owed.account.namePlaceholder': 'Seperti tertulis di bankmu',
  'owed.account.kept': 'Disimpan di sini',
  'owed.account.neverSent': 'Tidak dikirim',
  'owed.account.movesNothing': 'Tidak memindahkan uang',
  'owed.account.notSet': 'Belum diatur',

  'owed.close.title': '{name} membayar kembali {amount}?',
  'owed.close.titleNoName': 'Membayar kembali {amount}?',
  'owed.close.yes': 'Ya, cap lunas',
};
