import type { Entry } from './catalogue-types';
import type { enSeason } from './en-season';

export const viSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Tết Seollal',
  'season.festival.chunjie': 'Tết Trung Quốc',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Tiền mừng tuổi',
  'season.envelope.chunjie': 'Bao lì xì đỏ',

  'season.offer.later': 'Để sau',
  'season.offer.title': 'Hũ {festival}',
  'season.offer.kicker': { other: '{festival} · {count} tuần' },
  'season.offer.perPay': { other: '{amount} mỗi kỳ lương · {count} kỳ lương' },
  'season.offer.ask.gifts': 'Quà biếu',
  'season.offer.ask.trip': 'Về quê',
  'season.offer.none': 'Không',
  'season.offer.daily': 'Mỗi ngày đến {festival}',
  'season.offer.start': 'Bắt đầu hũ {festival}',
} as const;
