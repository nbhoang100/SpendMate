import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const zhHansPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '从罐子里',
  'potsClose.ask.title': '从{jar}罐子里出？',
  'potsClose.ask.stays': '今天仍是{amount}',
  'potsClose.ask.yes': '是，从罐子出',
  'potsClose.ask.no': '不，算在今天',
  'potsClose.ask.allOfJar': '整罐',
  'potsClose.ask.tomorrow': '明天',
  'potsClose.ask.yesPart': '是，从罐子出{amount}',
  'potsClose.ask.noAll': '不，全算进来',
  'potsClose.ready.full': '{jar}装满了',
  'potsClose.ready.month': '{jar}就在这个月',
  'potsClose.ready.of': '{saved} / {target}',
  'potsClose.ready.earlyWeeks': { other: '提前{count}周' },
  'potsClose.ready.earlyMonths': { other: '提前{count}个月' },
  'potsClose.ready.earlyDays': { other: '提前{count}天' },
  'potsClose.ready.fromPayday': '从发薪日起，每天',
  'potsClose.ready.lovely': '太好了',
  'potsClose.ready.share': '分享',
  'potsClose.ready.line.other.soft': '随时可以用。',
  'potsClose.details.counts': '算在今天',
  'potsClose.details.claimNo': '否',
  'potsClose.details.claimYes': '是',
};
