import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const deIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'erste',
  'income.nth2': 'zweite',
  'income.nth3': 'dritte',
  'income.nth4': 'vierte',
  'income.nth5': 'fünfte',
  'income.landed.label': 'Angekommen',
  'companion.income.quiet':
    'Bisher ruhig. Wenn Geld ankommt, lege ich erst die Rechnungen beiseite und zähle dann deine Tage.',
  'companion.income.in': {
    one: '{amount} von {name} sind da. {setAside}; dein Tag ist {line}, und {count} weiterer Tag ist in Reserve.',
    other:
      '{amount} von {name} sind da. {setAside}; dein Tag ist {line}, und {count} weitere Tage sind in Reserve.',
  },
  'companion.income.someone': 'Jemand',
  'companion.income.low': {
    one: 'Du bist noch {count} Tag gedeckt, bis {date}.',
    other: 'Du bist noch {count} Tage gedeckt, bis {date}.',
  },
  'companion.income.quietDays': {
    one: 'Seit {count} Tag kam nichts, und du bist bis {date} gedeckt.',
    other: 'Seit {count} Tagen kam nichts, und du bist bis {date} gedeckt.',
  },
  'companion.income.owes': '{name} schuldet dir noch {amount}.',
  'companion.income.askReach':
    'Dein Einkommen schwankt, also habe ich etwas Neues gelernt. Eine Frage, und deine Zahl folgt dem, was wirklich ankommt.',
  'companion.income.inNoHand': '{amount} von {name} sind da. {setAside}; dein Tag ist {line}.',
  'companion.income.inPlain': {
    one: '{amount} von {name} sind da. Dein Tag ist {line}, und {count} weiterer Tag ist in Reserve.',
    other:
      '{amount} von {name} sind da. Dein Tag ist {line}, und {count} weitere Tage sind in Reserve.',
  },
  'companion.income.inPlainNoHand': '{amount} von {name} sind da. Dein Tag ist {line}.',
  'companion.income.setAside.both': 'Rechnungen und Zukunfts-Ich sind beiseitegelegt',
  'companion.income.setAside.bills': 'Die Rechnungen sind beiseitegelegt',
  'companion.income.setAside.futureYou': 'Zukunfts-Ich ist beiseitegelegt',
};
