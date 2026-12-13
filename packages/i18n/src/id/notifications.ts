import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const idNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'Hari gajian',
  'notify.channel.capture': 'Tangkap pengeluaran',
  'notify.channel.reminders': 'Pengingat yang kamu atur',

  'notify.payday.amounts.soft': 'Hari gajian. {jars} ke celenganmu, {daily} sehari sampai {date}.',
  'notify.payday.amounts.cheeky': 'Gajian! {jars} ke celenganmu, {daily} sehari sampai {date}.',
  'notify.payday.amounts.roast':
    'Hari gajian. {jars} tersimpan sebelum sempat berkedip, {daily} sehari sampai {date}.',
  'notify.payday.amounts.plain': 'Hari gajian. {jars} ke celengan, {daily} sehari sampai {date}.',
  'notify.payday.noJars': 'Hari gajian. {daily} sehari sampai {date}.',
  'notify.payday.hidden': 'Hari gajian. Celenganmu sudah terisi.',
  'notify.payday.hiddenNoJars': 'Hari gajian. Bulan baru dimulai.',

  'notify.firstCatch.amounts.soft': 'Yang pertama tertangkap: {amount} · {name}. Semudah itu.',
  'notify.firstCatch.amounts.cheeky': 'Yang pertama tertangkap: {amount} · {name}. Gampang, kan?',
  'notify.firstCatch.amounts.roast':
    'Yang pertama tertangkap: {amount} · {name}. Nggak sakit, kan?',
  'notify.firstCatch.amounts.plain': 'Tangkapan pertama: {amount} · {name}.',
  'notify.firstCatch.hidden': 'Yang pertama dari {name} tertangkap. Semudah itu.',
  'notify.firstCatch.noName': 'Yang pertama tertangkap. Semudah itu.',

  'notify.quiet.soft':
    'Tidak ada kabar dari {way} selama {count} hari. Otomatisasinya masih aktif?',
  'notify.quiet.cheeky':
    'Tidak ada kabar dari {way} selama {count} hari. Lagi hemat, atau otomatisasinya mati?',
  'notify.quiet.roast':
    'Tidak ada kabar dari {way} selama {count} hari. Kamu super hemat, atau otomatisasinya mati.',
  'notify.quiet.plain':
    'Tidak ada kabar dari {way} selama {count} hari. Periksa apakah otomatisasi masih aktif.',
  'notify.quiet.yourAlerts': 'notifikasi bankmu',

  'notify.owed.one.soft': '{name} masih berutang {amount} padamu. Tagih saat kamu sempat.',
  'notify.owed.one.cheeky': '{name} masih berutang {amount} padamu. Saatnya colek pelan?',
  'notify.owed.one.roast': '{name} masih berutang {amount} padamu. Uangmu kangen kamu.',
  'notify.owed.one.plain': '{name} masih berutang {amount} padamu.',
  'notify.owed.oneHidden': '{name} masih berutang padamu. Tagih saat kamu sempat.',
  'notify.owed.noName': 'Masih ada utang {amount} ke kamu.',
  'notify.owed.noNameHidden': 'Ada yang masih berutang padamu. Tagih saat kamu sempat.',
  'notify.owed.many': '{count} orang masih berutang {amount} padamu.',
  'notify.owed.manyHidden': '{count} orang masih berutang padamu.',

  'settings.notifications': 'Notifikasi',
  'notify.settings.turnOn': 'Nyalakan',
  'notify.settings.offInSettings': 'Mati di Pengaturan',
  'notify.settings.offSub': 'Tidak ada yang sampai sebelum dinyalakan.',
};
