/**
 * Plan and Today for money that is not one monthly salary: a pay by the week or the fortnight
 * (this pay, its slices, In hand) and money that only lands (nothing yet, days covered, "Make it
 * last until"), with the companion’s lines for them.
 */
export const enIncome = {
  'income.nth1': 'first',
  'income.nth2': 'second',
  'income.nth3': 'third',
  'income.nth4': 'fourth',
  'income.nth5': 'fifth',
  'income.landed.label': 'Landed',
  'companion.income.quiet':
    'Quiet so far. When money lands I’ll set the bills aside first, then count your days.',
  'companion.income.in': {
    one: '{name}’s {amount} is in. {setAside}; your day is {line}, and {count} more day is in hand.',
    other:
      '{name}’s {amount} is in. {setAside}; your day is {line}, and {count} more days are in hand.',
  },
  'companion.income.someone': 'Someone',
  'companion.income.low': {
    one: 'You’re covered {count} more day, to {date}.',
    other: 'You’re covered {count} more days, to {date}.',
  },
  'companion.income.quietDays': {
    one: 'Nothing in for {count} day, and you’re covered to {date}.',
    other: 'Nothing in for {count} days, and you’re covered to {date}.',
  },
  'companion.income.owes': '{name} still owes you {amount}.',
  'companion.income.askReach':
    'Your pay moves around, so I’ve learned a new trick. One question and your number follows what really lands.',
  'companion.income.inNoHand': '{name}’s {amount} is in. {setAside}; your day is {line}.',
  'companion.income.inPlain': {
    one: '{name}’s {amount} is in. Your day is {line}, and {count} more day is in hand.',
    other: '{name}’s {amount} is in. Your day is {line}, and {count} more days are in hand.',
  },
  'companion.income.inPlainNoHand': '{name}’s {amount} is in. Your day is {line}.',
  'companion.income.setAside.both': 'The bills and Future you are set aside',
  'companion.income.setAside.bills': 'The bills are set aside',
  'companion.income.setAside.futureYou': 'Future you is set aside',
} as const;
