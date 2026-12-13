import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const thIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'หนึ่ง',
  'income.nth2': 'สอง',
  'income.nth3': 'สาม',
  'income.nth4': 'สี่',
  'income.nth5': 'ห้า',
  'income.landed.label': 'เข้าแล้ว',
  'companion.income.quiet': 'ยังเงียบอยู่ พอเงินเข้า ฉันจะกันค่าบิลไว้ก่อน แล้วค่อยนับวันให้',
  'companion.income.in': {
    other: '{amount} จาก {name} เข้าแล้ว {setAside} วันละ {line} และมีสำรองอีก {count} วัน',
  },
  'companion.income.someone': 'ใครบางคน',
  'companion.income.low': { other: 'ยังพออีก {count} วัน ถึง{date}' },
  'companion.income.quietDays': { other: '{count} วันไม่มีเงินเข้า แต่ยังพอถึง{date}' },
  'companion.income.owes': '{name} ยังติดคุณอยู่ {amount}',
  'companion.income.askReach':
    'รายได้คุณขึ้นลง ฉันเลยเรียนรู้วิธีใหม่ ตอบคำถามเดียว ตัวเลขจะตามเงินที่เข้าจริง',
  'companion.income.inNoHand': '{amount} จาก {name} เข้าแล้ว {setAside} วันละ {line}',
  'companion.income.inPlain': {
    other: '{amount} จาก {name} เข้าแล้ว วันละ {line} และมีสำรองอีก {count} วัน',
  },
  'companion.income.inPlainNoHand': '{amount} จาก {name} เข้าแล้ว วันละ {line}',
  'companion.income.setAside.both': 'กันค่าบิลกับตัวคุณในอนาคตไว้แล้ว',
  'companion.income.setAside.bills': 'กันค่าบิลไว้แล้ว',
  'companion.income.setAside.futureYou': 'กันส่วนของตัวคุณในอนาคตไว้แล้ว',
};
