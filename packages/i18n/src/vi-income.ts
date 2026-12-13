import type { Entry } from './catalogue-types';
import type { enIncome } from './en-income';

export const viIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'thứ nhất',
  'income.nth2': 'thứ hai',
  'income.nth3': 'thứ ba',
  'income.nth4': 'thứ tư',
  'income.nth5': 'thứ năm',
  'income.landed.label': 'Đã về',
  'companion.income.quiet':
    'Chưa có gì cả. Tiền về là mình để riêng tiền hoá đơn trước, rồi chia ngày cho bạn.',
  'companion.income.in': {
    other:
      '{amount} của {name} đã về. {setAside}; mỗi ngày của bạn là {line}, và còn {count} ngày dự phòng.',
  },
  'companion.income.someone': 'Ai đó',
  'companion.income.low': { other: 'Bạn còn đủ cho {count} ngày nữa, đến {date}.' },
  'companion.income.quietDays': {
    other: '{count} ngày chưa có tiền vào, nhưng bạn vẫn đủ đến {date}.',
  },
  'companion.income.owes': '{name} còn nợ bạn {amount}.',
  'companion.income.askReach':
    'Lương bạn lúc lên lúc xuống, nên mình vừa học được chiêu mới. Trả lời một câu thôi, số mỗi ngày sẽ đi theo tiền thật sự về.',
  'companion.income.inNoHand': '{amount} của {name} đã về. {setAside}; mỗi ngày của bạn là {line}.',
  'companion.income.inPlain': {
    other: '{amount} của {name} đã về. Mỗi ngày của bạn là {line}, và còn {count} ngày dự phòng.',
  },
  'companion.income.inPlainNoHand': '{amount} của {name} đã về. Mỗi ngày của bạn là {line}.',
  'companion.income.setAside.both': 'Hoá đơn và Tương lai đã để riêng',
  'companion.income.setAside.bills': 'Hoá đơn đã để riêng',
  'companion.income.setAside.futureYou': 'Tương lai đã để riêng',
};
