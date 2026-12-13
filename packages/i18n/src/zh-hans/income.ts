import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const zhHansIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': '一',
  'income.nth2': '二',
  'income.nth3': '三',
  'income.nth4': '四',
  'income.nth5': '五',
  'income.landed.label': '已到账',
  'companion.income.quiet': '目前还很安静。钱一到账，我先把账单的钱留出来，再帮你分到每一天。',
  'companion.income.in': {
    other: '{name}的{amount}到账了。{setAside}；你每天{line}，还有{count}天备用。',
  },
  'companion.income.someone': '有人',
  'companion.income.low': { other: '你还够用{count}天，到{date}。' },
  'companion.income.quietDays': { other: '{count}天没有进账，你还是够用到{date}。' },
  'companion.income.owes': '{name}还欠你{amount}。',
  'companion.income.askReach':
    '你的收入时多时少，我学了个新招。回答一个问题，你的数字就会跟着真正到账的钱走。',
  'companion.income.inNoHand': '{name}的{amount}到账了。{setAside}；你每天{line}。',
  'companion.income.inPlain': {
    other: '{name}的{amount}到账了。你每天{line}，还有{count}天备用。',
  },
  'companion.income.inPlainNoHand': '{name}的{amount}到账了。你每天{line}。',
  'companion.income.setAside.both': '账单和未来的你已经留好',
  'companion.income.setAside.bills': '账单已经留好',
  'companion.income.setAside.futureYou': '未来的你已经留好',
};
