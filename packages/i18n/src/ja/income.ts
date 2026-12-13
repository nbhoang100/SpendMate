import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const jaIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': '1',
  'income.nth2': '2',
  'income.nth3': '3',
  'income.nth4': '4',
  'income.nth5': '5',
  'income.landed.label': '入金',
  'companion.income.quiet':
    'いまは静か。お金が入ったら、まず請求の分を取り分けて、それから日数を数えるね。',
  'companion.income.in': {
    other: '{name}から{amount}が入ったよ。{setAside}。1日{line}で、予備があと{count}日分。',
  },
  'companion.income.someone': '誰か',
  'companion.income.low': { other: 'あと{count}日分、{date}まで足りるよ。' },
  'companion.income.quietDays': { other: '{count}日入金なしでも、{date}まで大丈夫。' },
  'companion.income.owes': '{name}からまだ{amount}もらっていないよ。',
  'companion.income.askReach':
    '給料が毎回違うから、新しい技を覚えたよ。質問ひとつで、数字が実際に入ったお金に合わせて動くよ。',
  'companion.income.inNoHand': '{name}から{amount}が入ったよ。{setAside}。1日{line}。',
  'companion.income.inPlain': {
    other: '{name}から{amount}が入ったよ。1日{line}で、予備があと{count}日分。',
  },
  'companion.income.inPlainNoHand': '{name}から{amount}が入ったよ。1日{line}。',
  'companion.income.setAside.both': '請求と未来の自分の分は取り分け済み',
  'companion.income.setAside.bills': '請求の分は取り分け済み',
  'companion.income.setAside.futureYou': '未来の自分の分は取り分け済み',
};
