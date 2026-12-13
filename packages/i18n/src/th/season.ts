import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const thSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'เต๊ต',
  'season.festival.seollal': 'ซอลลัล',
  'season.festival.chunjie': 'ตรุษจีน',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'เงินปีใหม่',
  'season.envelope.chunjie': 'อั่งเปา',

  'season.offer.later': 'ทีหลัง',
  'season.offer.title': 'กระปุก{festival}',
  'season.offer.kicker': { other: '{festival} · {count} สัปดาห์' },
  'season.offer.perPay': { other: '{amount} ทุกวันเงินเดือนออก · {count} รอบ' },
  'season.offer.ask.gifts': 'ของฝากที่บ้าน',
  'season.offer.ask.trip': 'ค่าเดินทางกลับบ้าน',
  'season.offer.none': 'ไม่มี',
  'season.offer.daily': 'ทุกวันจนถึง{festival}',
  'season.offer.start': 'เริ่มกระปุก{festival}',
};
