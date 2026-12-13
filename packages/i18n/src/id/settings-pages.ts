import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const idSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "Pembaruan aplikasi",
  'update.check': "Periksa pembaruan",
  'update.checking': "Memeriksa…",
  'update.installed': "Versi terpasang",
  'update.latest': "Versi baru",
  'update.size': "Ukuran unduhan",
  'update.whatsNew': "Yang baru",
  'update.current': "SpendMate sudah menggunakan versi terbaru.",
  'update.failed': "Tidak dapat memeriksa atau membuka pembaruan. Coba lagi.",
  'settings.group.savings': "Tabungan",
  'settings.group.jars': "Celengan tabungan",
  'settings.group.newYear': "Tabungan Tahun Baru",
  'settings.group.utilities': "Utilitas",
  'settings.group.spendmateUtilities': "Utilitas SpendMate",
  'settings.group.security': "Data dan keamanan",
  'settings.group.privacySecurity': "Privasi dan keamanan",
  'settings.group.data': "Data aplikasi",
};
