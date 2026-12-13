import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// Same voice as the companion: 我 for 6pm, 你 for you. The close is 日结, closing is 结束今天;
// Future you is 未来的你; money in is 进账. The payday wheel reads 每月 [25 日] 发薪.
export const zhHansOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': '返回',
  'onboarding.continue': '继续',

  'onboarding.income.sub': '每月税后大约到手多少。转动来设置。',
  'onboarding.income.daily': '每天约 {amount}，未扣账单',
  'onboarding.income.currency': '正在用 {currency} 计算 · 更改',
  'onboarding.income.hundredMillions': '亿越南盾',
  'onboarding.income.millions': '百万越南盾',
  'onboarding.income.hundreds': '十万',
  'onboarding.wheel.unit': '每格 {amount}',
  'onboarding.wheel.drag': '拖动滚轮',
  'onboarding.wheel.tap': '点按数字',
  'onboarding.wheel.type': '输入金额',
  'onboarding.payday.title': '发薪日',
  'onboarding.payday.lastDay': '月底',
  'onboarding.payday.varies': '不固定',
  'onboarding.payday.paidOnDay': '每月{day}发薪',
  'onboarding.payday.lastDayNote': '每月的最后一天。',
  'onboarding.payday.variesNote': '自由职业或轮班？上面的数字会当作每月的估算。随时可以修改。',
  'onboarding.day.one': '{n} 日',
  'onboarding.day.two': '{n} 日',
  'onboarding.day.few': '{n} 日',
  'onboarding.day.other': '{n} 日',

  'onboarding.bills.rent.name': '房租',
  'onboarding.bills.power.name': '水电',
  'onboarding.bills.phone.name': '话费和网费',
  'onboarding.bills.millions': '百万',
  'onboarding.bills.hundreds': '十万',
  'onboarding.bills.tens': '万',

  'onboarding.wallets.cash': '现金',

  'reminder.close.six': '六点了。该结束今天了。',
  'reminder.close.at': '{time} 了。该结束今天了。',

  'onboarding.reveal.sincePayday': '{date} 发薪以来，大约花了 {amount}',
  'onboarding.reveal.sincePaydayEdit': '修改发薪以来花的钱',
  'onboarding.reveal.sincePaydayHint': '不算固定账单。大概就行。',
  'onboarding.reveal.sincePaydayDone': '完成',
  'onboarding.reveal.futureAtPayday': '从发薪日开始存给未来的你',
  'onboarding.reveal.futureAtPaydayNote': '这个月已经花完了。未来的你从 {date} 开始。',

  'onboarding.category.food': '餐饮',
  'onboarding.category.drinks': '饮品',
  'onboarding.category.transport': '交通',
  'onboarding.category.groceries': '买菜',
  'onboarding.category.shopping': '购物',
  'onboarding.category.fun': '娱乐',
  'onboarding.category.health': '健康',
  'onboarding.category.home': '居家',
  'onboarding.category.family': '家人',
  'onboarding.category.gifts': '礼物',
};
