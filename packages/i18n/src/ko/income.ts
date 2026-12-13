import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const koIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': '첫',
  'income.nth2': '두',
  'income.nth3': '세',
  'income.nth4': '네',
  'income.nth5': '다섯',
  'income.landed.label': '들어온 돈',
  'companion.income.quiet':
    '아직 조용해요. 돈이 들어오면 청구서 몫부터 떼어 두고, 하루하루를 세어 줄게요.',
  'companion.income.in': {
    other:
      '{name}에서 {amount} 들어왔어요. {setAside}. 하루 {line}에 여유분이 {count}일 더 있어요.',
  },
  'companion.income.someone': '누군가',
  'companion.income.low': { other: '{date}까지 {count}일 더 괜찮아요.' },
  'companion.income.quietDays': { other: '{count}일째 들어온 돈이 없지만, {date}까지는 괜찮아요.' },
  'companion.income.owes': '{name}이 아직 {amount}를 안 줬어요.',
  'companion.income.askReach':
    '급여가 들쭉날쭉하니 새 요령을 배웠어요. 질문 하나면 숫자가 실제로 들어온 돈을 따라가요.',
  'companion.income.inNoHand': '{name}에서 {amount} 들어왔어요. {setAside}. 하루 {line}이에요.',
  'companion.income.inPlain': {
    other: '{name}에서 {amount} 들어왔어요. 하루 {line}에 여유분이 {count}일 더 있어요.',
  },
  'companion.income.inPlainNoHand': '{name}에서 {amount} 들어왔어요. 하루 {line}이에요.',
  'companion.income.setAside.both': '청구서와 미래의 나 몫은 떼어 뒀어요',
  'companion.income.setAside.bills': '청구서 몫은 떼어 뒀어요',
  'companion.income.setAside.futureYou': '미래의 나 몫은 떼어 뒀어요',
};
