import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const idSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Tahun Baru Korea',
  'season.festival.chunjie': 'Imlek',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Uang Tahun Baru',
  'season.envelope.chunjie': 'Angpao',

  'season.card.title': 'Celengan untuk {festival}?',
  'season.card.sub': {
    other: '{festival} tinggal {count} minggu lagi. Isi sedikit tiap gajian.',
  },
  'season.card.open': 'Atur',
  'season.card.later': 'Nanti saja',

  'season.offer.later': 'Nanti',
  'season.offer.title': 'Celengan {festival}',
  'season.offer.kicker': { other: '{festival} · {count} minggu' },
  'season.offer.perPay': { other: '{amount} tiap gajian · {count} kali gajian' },
  'season.offer.ask.gifts': 'Oleh-oleh keluarga',
  'season.offer.ask.trip': 'Ongkos mudik',
  'season.offer.none': 'Tidak ada',
  'season.offer.daily': 'Tiap hari sampai {festival}',
  'season.offer.start': 'Mulai celengan {festival}',

  'season.bonus.title': 'Bonus {festival}-mu?',
  'season.bonus.slipJar': 'Celengan {festival}',
  'season.bonus.jarFull': 'Celengan {festival} · penuh',
  'season.bonus.jarIn': 'Celengan {festival} · +{amount}',
  'season.bonus.today': 'HARI INI',
  'season.bonus.payday': '{date} · GAJIAN',
  'season.bonus.spread': '{amount} dibagi rata · +{daily} sehari sampai {date}',
  'season.bonus.allIn': 'Semuanya masuk celengan',
  'season.bonus.yes': 'Ya, bagi seperti itu',
  'season.bonus.yesAll': 'Ya, masuk celengan',
  'season.bonus.save': 'Simpan {amount} saja',
};
