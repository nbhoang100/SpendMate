import type { Entry } from './catalogue-types';
import type { enSeason } from './en-season';

export const viSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Tết Seollal',
  'season.festival.chunjie': 'Tết Trung Quốc',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Tiền mừng tuổi',
  'season.envelope.chunjie': 'Bao lì xì đỏ',

  'season.card.title': 'Làm hũ {festival} không?',
  'season.card.sub': { other: 'Còn {count} tuần nữa là {festival}. Mỗi kỳ lương bỏ vào một ít.' },
  'season.card.open': 'Làm hũ',
  'season.card.later': 'Để sau',

  'season.offer.later': 'Để sau',
  'season.offer.title': 'Hũ {festival}',
  'season.offer.kicker': { other: '{festival} · {count} tuần' },
  'season.offer.perPay': { other: '{amount} mỗi kỳ lương · {count} kỳ lương' },
  'season.offer.ask.gifts': 'Quà biếu',
  'season.offer.ask.trip': 'Về quê',
  'season.offer.none': 'Không',
  'season.offer.daily': 'Mỗi ngày đến {festival}',
  'season.offer.start': 'Bắt đầu hũ {festival}',

  'season.bonus.title': 'Thưởng {festival} của bạn hả?',
  'season.bonus.slipJar': 'Hũ {festival}',
  'season.bonus.jarFull': 'Hũ {festival} · đầy',
  'season.bonus.jarIn': 'Hũ {festival} · +{amount}',
  'season.bonus.today': 'HÔM NAY',
  'season.bonus.payday': '{date} · NGÀY LƯƠNG',
  'season.bonus.spread': '{amount} chia đều · thêm {daily} mỗi ngày đến {date}',
  'season.bonus.allIn': 'Bỏ hết vào hũ',
  'season.bonus.yes': 'Đúng, chia vậy đi',
  'season.bonus.yesAll': 'Đúng, bỏ vào hũ',
  'season.bonus.save': 'Để dành {amount}',
} as const;
