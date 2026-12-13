import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const idLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate terkunci',
  'lock.loadError': 'SpendMate tidak dapat membaca kunci aplikasi. Datamu tetap tersembunyi.',
  'lock.retry': 'Coba lagi',
  'lock.storageError': 'Tidak dapat menyimpan. Coba lagi.',
  'lock.faceId': 'Buka dengan Face ID',
  'lock.usePin': 'Gunakan PIN',
  'lock.useFaceId': 'Gunakan Face ID',
  'lock.pinTitle': 'Masukkan PIN',
  'lock.pinWrong': 'PIN salah. Coba lagi.',
  'lock.pinWait': 'Terlalu banyak percobaan. Tunggu {seconds} dtk.',
  'lock.settingsRow': 'Kunci aplikasi',
  'lock.settingsSub': 'Face ID atau PIN saat membuka aplikasi',
  'lock.setPinTitle': 'Buat PIN 4 digit',
  'lock.confirmPinTitle': 'Masukkan PIN lagi',
  'lock.pinMismatch': 'PIN tidak sama. Ulangi dari awal.',
  'lock.changePin': 'Ganti PIN',
  'lock.authPrompt': 'Buka kunci SpendMate',
  'lock.authEnablePrompt': 'Konfirmasi untuk menyalakan kunci aplikasi',
  'lock.authDisablePrompt': 'Konfirmasi untuk mematikan kunci aplikasi',
  'lock.fallback': 'Gunakan kata sandi perangkat',
  'lock.enabledToast': 'Kunci aplikasi menyala',
  'lock.disabledToast': 'Kunci aplikasi mati',
  'lock.pinChangedToast': 'PIN diganti',
};
