import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const idSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Tahun Baru Korea',
  'season.festival.chunjie': 'Imlek',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Uang Tahun Baru',
  'season.envelope.chunjie': 'Angpao',

  'season.offer.later': 'Nanti',
  'season.offer.title': 'Celengan {festival}',
  'season.offer.kicker': { other: '{festival} · {count} minggu' },
  'season.offer.perPay': { other: '{amount} tiap gajian · {count} kali gajian' },
  'season.offer.ask.gifts': 'Oleh-oleh keluarga',
  'season.offer.ask.trip': 'Ongkos mudik',
  'season.offer.none': 'Tidak ada',
  'season.offer.daily': 'Tiap hari sampai {festival}',
  'season.offer.start': 'Mulai celengan {festival}',
};
