import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const jaSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'テト',
  'season.festival.seollal': 'ソルラル',
  'season.festival.chunjie': '春節',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'お年玉',
  'season.envelope.chunjie': '紅包',

  'season.card.title': '{festival}の貯金箱を作りますか？',
  'season.card.sub': {
    other: '{festival}まであと{count}週間。給料日ごとに少しずつ貯めましょう。',
  },
  'season.card.open': '作る',
  'season.card.later': '今はいい',

  'season.offer.later': 'あとで',
  'season.offer.title': '{festival}の貯金箱',
  'season.offer.kicker': { other: '{festival} · {count}週間' },
  'season.offer.perPay': { other: '給料日ごとに{amount} · 給料日{count}回' },
  'season.offer.ask.gifts': '実家へのおみやげ',
  'season.offer.ask.trip': '帰省の交通費',
  'season.offer.none': 'なし',
  'season.offer.daily': '{festival}まで毎日',
  'season.offer.start': '{festival}の貯金箱を始める',

  'season.bonus.title': '{festival}のボーナスですか？',
  'season.bonus.slipJar': '{festival}の貯金箱',
  'season.bonus.jarFull': '{festival}の貯金箱 · 満杯',
  'season.bonus.jarIn': '{festival}の貯金箱 · +{amount}',
  'season.bonus.today': '今日',
  'season.bonus.payday': '{date} · 給料日',
  'season.bonus.spread': '{amount}を毎日に分ける · {date}まで1日+{daily}',
  'season.bonus.allIn': '全額を貯金箱へ',
  'season.bonus.yes': 'はい、その分け方で',
  'season.bonus.yesAll': 'はい、貯金箱へ',
  'season.bonus.save': '代わりに{amount}を貯める',
};
