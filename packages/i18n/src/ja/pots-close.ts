import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const jaPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '瓶から',
  'potsClose.ask.title': '{jar}の瓶から？',
  'potsClose.ask.stays': '今日は{amount}のまま',
  'potsClose.ask.yes': 'はい、瓶から',
  'potsClose.ask.no': 'いいえ、今日の分に',
  'potsClose.ask.allOfJar': '瓶ぜんぶ',
  'potsClose.ask.tomorrow': '明日',
  'potsClose.ask.yesPart': 'はい、瓶から{amount}',
  'potsClose.ask.noAll': 'いいえ、全部今日に',
  'potsClose.ready.full': '{jar}がいっぱい',
  'potsClose.ready.month': '{jar}は今月',
  'potsClose.ready.of': '{target}中{saved}',
  'potsClose.ready.earlyWeeks': { other: '{count}週間早く' },
  'potsClose.ready.earlyMonths': { other: '{count}か月早く' },
  'potsClose.ready.earlyDays': { other: '{count}日早く' },
  'potsClose.ready.fromPayday': '給料日から1日',
  'potsClose.ready.lovely': 'いいね',
  'potsClose.ready.share': '共有',
  'potsClose.ready.line.other.soft': 'いつでも使えるよ。',
  'potsClose.details.counts': '今日の分',
  'potsClose.details.claimNo': 'いいえ',
  'potsClose.details.claimYes': 'はい',
};
