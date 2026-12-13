import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Interface in friendly です・ます; the companion lines (onboarding.line.*) are casual (だね、よ).
// The close is 締め, Future you is 未来の自分, money in is 入金.
export const jaOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': '戻る',
  'onboarding.continue': '続ける',

  'onboarding.income.sub': '毎月の手取りはだいたいいくら？ 回して設定してください。',
  'onboarding.income.daily': '1日あたり約{amount}（固定費の前）',
  'onboarding.income.currency': '{currency}で計算中 · 変更',
  'onboarding.income.hundredMillions': '億ドン',
  'onboarding.income.millions': '百万ドン',
  'onboarding.income.hundreds': '十万ドン',
  'onboarding.wheel.unit': '{amount}刻み',
  'onboarding.wheel.drag': 'ホイールをドラッグ',
  'onboarding.wheel.tap': '数字をタップ',
  'onboarding.wheel.type': '金額を入力',
  'onboarding.payday.title': '給料日',
  'onboarding.payday.lastDay': '月末',
  'onboarding.payday.varies': '決まってない',
  'onboarding.payday.paidOnDay': '毎月{day}に入金',
  'onboarding.payday.lastDayNote': '毎月の最終日です。',
  'onboarding.payday.variesNote':
    'フリーランスやシフト勤務なら、上の金額を月の目安として使います。いつでも変更できます。',
  'onboarding.day.one': '{n}日',
  'onboarding.day.two': '{n}日',
  'onboarding.day.few': '{n}日',
  'onboarding.day.other': '{n}日',

  'onboarding.bills.rent.name': '家賃',
  'onboarding.bills.power.name': '電気・水道',
  'onboarding.bills.phone.name': 'スマホ・ネット',
  'onboarding.bills.millions': '百万',
  'onboarding.bills.hundreds': '十万',
  'onboarding.bills.tens': '万',

  'onboarding.wallets.cash': '現金',

  'reminder.close.six': '6時です。今日を締めましょう。',
  'reminder.close.at': '{time}です。今日を締めましょう。',

  'onboarding.reveal.sincePayday': '{date}の給料日から、約{amount}使いました',
  'onboarding.reveal.sincePaydayEdit': '給料日から使った額を変更',
  'onboarding.reveal.sincePaydayHint': '固定費は含めません。だいたいでOK。',
  'onboarding.reveal.sincePaydayDone': '完了',
  'onboarding.reveal.futureAtPayday': '未来の自分は給料日から',
  'onboarding.reveal.futureAtPaydayNote':
    '今月の分はもう使っています。未来の自分は{date}から始まります。',

  'onboarding.category.food': '食事',
  'onboarding.category.drinks': 'ドリンク',
  'onboarding.category.transport': '交通',
  'onboarding.category.groceries': '食料品',
  'onboarding.category.shopping': '買い物',
  'onboarding.category.fun': '遊び',
  'onboarding.category.health': '健康',
  'onboarding.category.home': '住まい',
  'onboarding.category.family': '家族',
  'onboarding.category.gifts': 'ギフト',
};
