import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const frIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'première',
  'income.nth2': 'deuxième',
  'income.nth3': 'troisième',
  'income.nth4': 'quatrième',
  'income.nth5': 'cinquième',
  'income.landed.label': 'Arrivé',
  'companion.income.quiet':
    'Calme pour l’instant. Quand l’argent arrive, je mets d’abord les factures de côté, puis je compte tes jours.',
  'companion.income.in': {
    one: 'Les {amount} de {name} sont arrivés. {setAside} ; ta journée est à {line}, et {count} jour de plus en réserve.',
    other:
      'Les {amount} de {name} sont arrivés. {setAside} ; ta journée est à {line}, et {count} jours de plus en réserve.',
  },
  'companion.income.someone': 'Quelqu’un',
  'companion.income.low': {
    one: 'Tu es couvert encore {count} jour, jusqu’au {date}.',
    other: 'Tu es couvert encore {count} jours, jusqu’au {date}.',
  },
  'companion.income.quietDays': {
    one: 'Rien d’arrivé depuis {count} jour, et tu es couvert jusqu’au {date}.',
    other: 'Rien d’arrivé depuis {count} jours, et tu es couvert jusqu’au {date}.',
  },
  'companion.income.owes': '{name} te doit encore {amount}.',
  'companion.income.askReach':
    'Ta paie varie, alors j’ai appris un nouveau tour. Une question, et ton chiffre suit ce qui arrive vraiment.',
  'companion.income.inNoHand':
    'Les {amount} de {name} sont arrivés. {setAside} ; ta journée est à {line}.',
  'companion.income.inPlain': {
    one: 'Les {amount} de {name} sont arrivés. Ta journée est à {line}, et {count} jour de plus en réserve.',
    other:
      'Les {amount} de {name} sont arrivés. Ta journée est à {line}, et {count} jours de plus en réserve.',
  },
  'companion.income.inPlainNoHand': 'Les {amount} de {name} sont arrivés. Ta journée est à {line}.',
  'companion.income.setAside.both': 'Factures et Toi du futur mis de côté',
  'companion.income.setAside.bills': 'Factures mises de côté',
  'companion.income.setAside.futureYou': 'Toi du futur mis de côté',
};
