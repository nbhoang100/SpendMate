import type { Entry } from '../catalogue-types';
import type { enOnboarding } from '../en-onboarding';

// The payday wheel reads « Payé le » [25] « de chaque mois »: every day form is the bare number.
// Siri's own phrase is the French one (« Noter dans 6pm »), as `native.appShortcuts` registers it.
export const frOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'Retour',
  'onboarding.continue': 'Continuer',

  'onboarding.income.sub':
    'À peu près ce qui arrive chaque mois, après impôts. Fais tourner pour le régler.',
  'onboarding.income.daily': 'Environ {amount} par jour, avant factures',
  'onboarding.income.currency': 'Compté en {currency} · Changer',
  'onboarding.income.hundredMillions': 'Centaines de millions de đồng',
  'onboarding.income.millions': 'Millions de đồng',
  'onboarding.income.hundreds': 'Centaines de milliers',
  'onboarding.wheel.unit': 'Pas de {amount}',
  'onboarding.wheel.drag': 'Faites glisser une roue',
  'onboarding.wheel.tap': 'Touchez un chiffre',
  'onboarding.wheel.type': 'Saisissez le montant',
  'onboarding.payday.title': 'Jour de paie',
  'onboarding.payday.lastDay': 'Dernier jour',
  'onboarding.payday.varies': 'Ça varie',
  'onboarding.payday.paidOnDay': 'Payé le {day} de chaque mois',
  'onboarding.payday.lastDayNote': 'Le dernier jour de chaque mois.',
  'onboarding.payday.variesNote':
    'Freelance ou horaires variables ? Le montant ci-dessus sert d’estimation mensuelle. Modifie-le quand tu veux.',
  'onboarding.day.one': '{n}',
  'onboarding.day.two': '{n}',
  'onboarding.day.few': '{n}',
  'onboarding.day.other': '{n}',

  'onboarding.bills.rent.name': 'Loyer',
  'onboarding.bills.power.name': 'Eau et électricité',
  'onboarding.bills.phone.name': 'Mobile et internet',
  'onboarding.bills.millions': 'Millions',
  'onboarding.bills.hundreds': 'Centaines de milliers',
  'onboarding.bills.tens': 'Dizaines de milliers',

  'onboarding.wallets.cash': 'Espèces',

  'reminder.close.six': 'Il est 18 h. L’heure de clôturer ta journée.',
  'reminder.close.at': 'Il est {time}. L’heure de clôturer ta journée.',

  'onboarding.reveal.sincePayday': 'Depuis la paie du {date}, environ {amount} dépensés',
  'onboarding.reveal.sincePaydayEdit': 'Modifier ce que tu as dépensé depuis la paie',
  'onboarding.reveal.sincePaydayHint': 'Sans compter les factures. Une estimation suffit.',
  'onboarding.reveal.sincePaydayDone': 'OK',
  'onboarding.reveal.futureAtPayday': 'Lancer Toi du futur à la paie',
  'onboarding.reveal.futureAtPaydayNote':
    'Ce mois-ci est déjà dépensé. Toi du futur commence le {date}.',

  'onboarding.category.food': 'Repas',
  'onboarding.category.drinks': 'Boissons',
  'onboarding.category.transport': 'Transports',
  'onboarding.category.groceries': 'Courses',
  'onboarding.category.shopping': 'Achats',
  'onboarding.category.fun': 'Loisirs',
  'onboarding.category.health': 'Santé',
  'onboarding.category.home': 'Maison',
  'onboarding.category.family': 'Famille',
  'onboarding.category.gifts': 'Cadeaux',
};
