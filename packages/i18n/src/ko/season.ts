import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const koSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': '뗏',
  'season.festival.seollal': '설날',
  'season.festival.chunjie': '춘절',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': '세뱃돈',
  'season.envelope.chunjie': '홍바오',

  'season.card.title': '{festival} 저금통 만들까요?',
  'season.card.sub': {
    other: '{festival}까지 {count}주 남았어요. 월급날마다 조금씩 채워요.',
  },
  'season.card.open': '만들기',
  'season.card.later': '지금은 말고',

  'season.offer.later': '나중에',
  'season.offer.title': '{festival} 저금통',
  'season.offer.kicker': { other: '{festival} · {count}주' },
  'season.offer.perPay': { other: '월급날마다 {amount} · 월급날 {count}번' },
  'season.offer.ask.gifts': '부모님 선물',
  'season.offer.ask.trip': '귀성길',
  'season.offer.none': '없음',
  'season.offer.daily': '{festival}까지 매일',
  'season.offer.start': '{festival} 저금통 시작',

  'season.bonus.title': '{festival} 상여금이에요?',
  'season.bonus.slipJar': '{festival} 저금통',
  'season.bonus.jarFull': '{festival} 저금통 · 가득',
  'season.bonus.jarIn': '{festival} 저금통 · +{amount}',
  'season.bonus.today': '오늘',
  'season.bonus.payday': '{date} · 월급날',
  'season.bonus.spread': '{amount} 나눠 쓰기 · {date}까지 하루 +{daily}',
  'season.bonus.allIn': '전부 저금통에 넣어요',
  'season.bonus.yes': '네, 그렇게 나눠요',
  'season.bonus.yesAll': '네, 저금통에 넣어요',
  'season.bonus.save': '대신 {amount} 모아 두기',
};
