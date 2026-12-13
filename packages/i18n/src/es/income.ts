import type { Entry } from '../catalogue-types';
import type { enIncome } from '../en-income';

export const esIncome: { readonly [Key in keyof typeof enIncome]: Entry } = {
  'income.nth1': 'primera',
  'income.nth2': 'segunda',
  'income.nth3': 'tercera',
  'income.nth4': 'cuarta',
  'income.nth5': 'quinta',
  'income.landed.label': 'Ha entrado',
  'companion.income.quiet':
    'Todo tranquilo. Cuando entre dinero, aparto primero las facturas y luego cuento tus días.',
  'companion.income.in': {
    one: 'Entraron los {amount} de {name}. {setAside}; tu día es {line}, y hay {count} día más de reserva.',
    other:
      'Entraron los {amount} de {name}. {setAside}; tu día es {line}, y hay {count} días más de reserva.',
  },
  'companion.income.someone': 'Alguien',
  'companion.income.low': {
    one: 'Te queda {count} día cubierto, hasta el {date}.',
    other: 'Te quedan {count} días cubiertos, hasta el {date}.',
  },
  'companion.income.quietDays': {
    one: '{count} día sin que entre nada, y estás cubierto hasta el {date}.',
    other: '{count} días sin que entre nada, y estás cubierto hasta el {date}.',
  },
  'companion.income.owes': '{name} aún te debe {amount}.',
  'companion.income.askReach':
    'Tu sueldo varía, así que aprendí un truco nuevo. Una pregunta y tu número sigue lo que de verdad entra.',
  'companion.income.inNoHand': 'Entraron los {amount} de {name}. {setAside}; tu día es {line}.',
  'companion.income.inPlain': {
    one: 'Entraron los {amount} de {name}. Tu día es {line}, y hay {count} día más de reserva.',
    other: 'Entraron los {amount} de {name}. Tu día es {line}, y hay {count} días más de reserva.',
  },
  'companion.income.inPlainNoHand': 'Entraron los {amount} de {name}. Tu día es {line}.',
  'companion.income.setAside.both': 'Las facturas y Tu yo futuro ya están apartados',
  'companion.income.setAside.bills': 'Las facturas ya están apartadas',
  'companion.income.setAside.futureYou': 'Tu yo futuro ya está apartado',
};
