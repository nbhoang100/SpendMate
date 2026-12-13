import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const koPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': '병에서',
  'potsClose.ask.title': '{jar} 병에서 쓸까요?',
  'potsClose.ask.stays': '오늘은 그대로 {amount}',
  'potsClose.ask.yes': '네, 병에서',
  'potsClose.ask.no': '아니요, 오늘로 계산',
  'potsClose.ask.allOfJar': '병 전부',
  'potsClose.ask.tomorrow': '내일',
  'potsClose.ask.yesPart': '네, 병에서 {amount}',
  'potsClose.ask.noAll': '아니요, 전부 계산',
  'potsClose.ready.full': '{jar} 가득 찼어요',
  'potsClose.ready.month': '{jar}, 이번 달이에요',
  'potsClose.ready.of': '{target} 중 {saved}',
  'potsClose.ready.earlyWeeks': { other: '{count}주 일찍' },
  'potsClose.ready.earlyMonths': { other: '{count}개월 일찍' },
  'potsClose.ready.earlyDays': { other: '{count}일 일찍' },
  'potsClose.ready.fromPayday': '월급날부터 하루',
  'potsClose.ready.lovely': '좋아요',
  'potsClose.ready.share': '공유',
  'potsClose.ready.line.other.soft': '필요할 때 언제든.',
  'potsClose.details.counts': '오늘로 계산',
  'potsClose.details.claimNo': '아니요',
  'potsClose.details.claimYes': '예',
};
