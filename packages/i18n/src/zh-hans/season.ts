import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const zhHansSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': '春节',
  'season.festival.seollal': '韩国新年',
  'season.festival.chunjie': '春节',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': '压岁钱',
  'season.envelope.chunjie': '红包',

  'season.offer.later': '以后再说',
  'season.offer.title': '{festival}罐',
  'season.offer.kicker': { other: '{festival} · {count}周' },
  'season.offer.perPay': { other: '每个发薪日 {amount} · {count}个发薪日' },
  'season.offer.ask.gifts': '给家里的礼物',
  'season.offer.ask.trip': '回家路费',
  'season.offer.none': '不用',
  'season.offer.daily': '到{festival}前每天',
  'season.offer.start': '开始存{festival}罐',
};
