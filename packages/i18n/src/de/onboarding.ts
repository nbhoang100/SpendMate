import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// The payday wheel reads „Gehalt am [25.] jedes Monats“; every ordinal form is "{n}.".
export const deOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'Zurück',
  'onboarding.continue': 'Weiter',

  'onboarding.income.sub':
    'Ungefähr das, was jeden Monat netto reinkommt. Dreh, um es einzustellen.',
  'onboarding.income.daily': 'Etwa {amount} pro Tag, vor Fixkosten',
  'onboarding.income.currency': 'Gerechnet in {currency} · Ändern',
  'onboarding.income.hundredMillions': 'Hundert Millionen Đồng',
  'onboarding.income.millions': 'Millionen Đồng',
  'onboarding.income.hundreds': 'Hunderttausend',
  'onboarding.wheel.unit': 'Schritte von {amount}',
  'onboarding.wheel.drag': 'Rad ziehen',
  'onboarding.wheel.tap': 'Zahl antippen',
  'onboarding.wheel.type': 'Betrag eingeben',
  'onboarding.payday.title': 'Zahltag',
  'onboarding.payday.lastDay': 'Monatsende',
  'onboarding.payday.varies': 'Wechselt',
  'onboarding.payday.paidOnDay': 'Gehalt am {day} jedes Monats',
  'onboarding.payday.lastDayNote': 'Der letzte Tag jedes Monats.',
  'onboarding.payday.variesNote':
    'Freiberuflich oder Schichtarbeit? Die Zahl oben gilt als monatliche Schätzung. Du kannst sie jederzeit ändern.',
  'onboarding.day.one': '{n}.',
  'onboarding.day.two': '{n}.',
  'onboarding.day.few': '{n}.',
  'onboarding.day.other': '{n}.',

  'onboarding.bills.rent.name': 'Miete',
  'onboarding.bills.power.name': 'Strom & Wasser',
  'onboarding.bills.phone.name': 'Handy & Internet',
  'onboarding.bills.millions': 'Millionen',
  'onboarding.bills.hundreds': 'Hunderttausend',
  'onboarding.bills.tens': 'Zehntausend',

  'onboarding.wallets.cash': 'Bargeld',

  'reminder.close.six': 'Es ist sechs. Zeit, deinen Tag abzuschließen.',
  'reminder.close.at': 'Es ist {time}. Zeit, deinen Tag abzuschließen.',

  'onboarding.reveal.sincePayday': 'Seit dem Zahltag am {date} etwa {amount} ausgegeben',
  'onboarding.reveal.sincePaydayEdit': 'Ändern, was du seit dem Zahltag ausgegeben hast',
  'onboarding.reveal.sincePaydayHint': 'Ohne Fixkosten. Ungefähr reicht.',
  'onboarding.reveal.sincePaydayDone': 'Fertig',
  'onboarding.reveal.futureAtPayday': 'Zukunfts-Ich ab dem Zahltag starten',
  'onboarding.reveal.futureAtPaydayNote':
    'Dieser Monat ist schon ausgegeben. Zukunfts-Ich startet am {date}.',

  'onboarding.category.food': 'Essen',
  'onboarding.category.drinks': 'Getränke',
  'onboarding.category.transport': 'Verkehr',
  'onboarding.category.groceries': 'Einkauf',
  'onboarding.category.shopping': 'Shopping',
  'onboarding.category.fun': 'Freizeit',
  'onboarding.category.health': 'Gesundheit',
  'onboarding.category.home': 'Zuhause',
  'onboarding.category.family': 'Familie',
  'onboarding.category.gifts': 'Geschenke',
};
