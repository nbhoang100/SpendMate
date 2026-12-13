import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const koSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': '뗏',
  'season.festival.seollal': '설날',
  'season.festival.chunjie': '춘절',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': '세뱃돈',
  'season.envelope.chunjie': '홍바오',

  'season.offer.later': '나중에',
  'season.offer.title': '{festival} 저금통',
  'season.offer.kicker': { other: '{festival} · {count}주' },
  'season.offer.perPay': { other: '월급날마다 {amount} · 월급날 {count}번' },
  'season.offer.ask.gifts': '부모님 선물',
  'season.offer.ask.trip': '귀성길',
  'season.offer.none': '없음',
  'season.offer.daily': '{festival}까지 매일',
  'season.offer.start': '{festival} 저금통 시작',
};
