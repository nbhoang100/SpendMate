import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const idPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'Dari toples',
  'potsClose.ask.title': 'Dari toples {jar}?',
  'potsClose.ask.stays': 'Hari ini tetap {amount}',
  'potsClose.ask.yes': 'Ya, dari toples',
  'potsClose.ask.no': 'Tidak, hitung hari ini',
  'potsClose.ask.allOfJar': 'Seluruh toples',
  'potsClose.ask.tomorrow': 'Besok',
  'potsClose.ask.yesPart': 'Ya, {amount} dari toples',
  'potsClose.ask.noAll': 'Tidak, hitung semua',
  'potsClose.ready.full': '{jar} sudah penuh',
  'potsClose.ready.month': '{jar} bulan ini',
  'potsClose.ready.of': '{saved} dari {target}',
  'potsClose.ready.earlyWeeks': { other: '{count} minggu lebih awal' },
  'potsClose.ready.earlyMonths': { other: '{count} bulan lebih awal' },
  'potsClose.ready.earlyDays': { other: '{count} hari lebih awal' },
  'potsClose.ready.fromPayday': 'Mulai gajian, tiap hari',
  'potsClose.ready.lovely': 'Mantap',
  'potsClose.ready.share': 'Bagikan',
  'potsClose.ready.line.other.soft': 'Siap kapan pun kamu mau.',
  'potsClose.details.counts': 'Dihitung hari ini',
  'potsClose.details.claimNo': 'Tidak',
  'potsClose.details.claimYes': 'Ya',
};
