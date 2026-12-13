import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// 해요체 throughout; the companion's lines are a touch more casual. The close is 마감, Future you is
// 미래의 나, money in is 들어온 돈, bills are 고정비. Counters follow numbers: {count}건, {count}일.
export const koOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': '뒤로',
  'onboarding.continue': '계속',

  'onboarding.income.sub': '세후로 매달 대략 얼마 들어오나요? 돌려서 맞춰요.',
  'onboarding.income.daily': '고정비 빼기 전, 하루 약 {amount}',
  'onboarding.income.currency': '{currency} 기준으로 계산 중 · 변경',
  'onboarding.income.hundredMillions': '억 동 단위',
  'onboarding.income.millions': '백만 동 단위',
  'onboarding.income.hundreds': '십만 동 단위',
  'onboarding.wheel.unit': '{amount} 단위',
  'onboarding.wheel.drag': '휠을 드래그',
  'onboarding.wheel.tap': '숫자를 탭',
  'onboarding.wheel.type': '금액 입력',
  'onboarding.payday.title': '월급날',
  'onboarding.payday.lastDay': '말일',
  'onboarding.payday.varies': '그때그때',
  'onboarding.payday.paidOnDay': '매달 {day}에 월급이 들어와요',
  'onboarding.payday.lastDayNote': '매달 마지막 날이에요.',
  'onboarding.payday.variesNote':
    '프리랜서나 교대 근무인가요? 위 금액을 한 달 예상치로 써요. 언제든 고칠 수 있어요.',
  'onboarding.day.one': '{n}일',
  'onboarding.day.two': '{n}일',
  'onboarding.day.few': '{n}일',
  'onboarding.day.other': '{n}일',

  'onboarding.bills.rent.name': '월세',
  'onboarding.bills.power.name': '전기·수도',
  'onboarding.bills.phone.name': '통신비',
  'onboarding.bills.millions': '백만',
  'onboarding.bills.hundreds': '십만',
  'onboarding.bills.tens': '만',

  'onboarding.wallets.cash': '현금',

  'reminder.close.six': '여섯 시예요. 오늘을 마감할 시간이에요.',
  'reminder.close.at': '벌써 {time}. 오늘을 마감할 시간이에요.',

  'onboarding.reveal.sincePayday': '{date} 월급날 이후 약 {amount} 썼어요',
  'onboarding.reveal.sincePaydayEdit': '월급날 이후 쓴 돈 고치기',
  'onboarding.reveal.sincePaydayHint': '고정비는 빼고요. 대충이면 돼요.',
  'onboarding.reveal.sincePaydayDone': '완료',
  'onboarding.reveal.futureAtPayday': '미래의 나는 월급날부터 시작',
  'onboarding.reveal.futureAtPaydayNote':
    '이번 달은 이미 다 썼어요. 미래의 나는 {date}부터 시작해요.',

  'onboarding.category.food': '식비',
  'onboarding.category.drinks': '음료',
  'onboarding.category.transport': '교통',
  'onboarding.category.groceries': '장보기',
  'onboarding.category.shopping': '쇼핑',
  'onboarding.category.fun': '여가',
  'onboarding.category.health': '건강',
  'onboarding.category.home': '생활',
  'onboarding.category.family': '가족',
  'onboarding.category.gifts': '선물',
};
