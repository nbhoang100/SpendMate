import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const thSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'เต๊ต',
  'season.festival.seollal': 'ซอลลัล',
  'season.festival.chunjie': 'ตรุษจีน',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'เงินปีใหม่',
  'season.envelope.chunjie': 'อั่งเปา',

  'season.card.title': 'ทำกระปุก{festival}ไหม?',
  'season.card.sub': {
    other: 'อีก {count} สัปดาห์จะถึง{festival} ค่อยๆ เติมทุกวันเงินเดือนออก',
  },
  'season.card.open': 'ตั้งเลย',
  'season.card.later': 'ไว้ก่อน',

  'season.offer.later': 'ทีหลัง',
  'season.offer.title': 'กระปุก{festival}',
  'season.offer.kicker': { other: '{festival} · {count} สัปดาห์' },
  'season.offer.perPay': { other: '{amount} ทุกวันเงินเดือนออก · {count} รอบ' },
  'season.offer.ask.gifts': 'ของฝากที่บ้าน',
  'season.offer.ask.trip': 'ค่าเดินทางกลับบ้าน',
  'season.offer.none': 'ไม่มี',
  'season.offer.daily': 'ทุกวันจนถึง{festival}',
  'season.offer.start': 'เริ่มกระปุก{festival}',

  'season.bonus.title': 'โบนัส{festival}ของคุณใช่ไหม?',
  'season.bonus.slipJar': 'กระปุก{festival}',
  'season.bonus.jarFull': 'กระปุก{festival} · เต็ม',
  'season.bonus.jarIn': 'กระปุก{festival} · +{amount}',
  'season.bonus.today': 'วันนี้',
  'season.bonus.payday': '{date} · วันเงินเดือนออก',
  'season.bonus.spread': 'กระจาย {amount} · +{daily} ต่อวันถึง {date}',
  'season.bonus.allIn': 'ใส่กระปุกทั้งหมด',
  'season.bonus.yes': 'ใช่ แบ่งแบบนี้เลย',
  'season.bonus.yesAll': 'ใช่ ใส่กระปุกเลย',
  'season.bonus.save': 'เก็บ {amount} แทน',
};
