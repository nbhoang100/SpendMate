import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// Swipe verbs follow the glossary (Simpan / Ubah / Bukan punyaku); cash is "tunai", receipts "struk".
export const idClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'Dibayar lewat QR · kamu belum bilang berhasil atau tidak',
  'close.bill.thisMonth': 'Bulan ini saja',
  'close.bill.fromNow': 'Mulai sekarang',
};
