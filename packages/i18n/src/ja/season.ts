import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const jaSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'テト',
  'season.festival.seollal': 'ソルラル',
  'season.festival.chunjie': '春節',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'お年玉',
  'season.envelope.chunjie': '紅包',

  'season.offer.later': 'あとで',
  'season.offer.title': '{festival}の貯金箱',
  'season.offer.kicker': { other: '{festival} · {count}週間' },
  'season.offer.perPay': { other: '給料日ごとに{amount} · 給料日{count}回' },
  'season.offer.ask.gifts': '実家へのおみやげ',
  'season.offer.ask.trip': '帰省の交通費',
  'season.offer.none': 'なし',
  'season.offer.daily': '{festival}まで毎日',
  'season.offer.start': '{festival}の貯金箱を始める',
};
