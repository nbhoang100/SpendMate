import type { Entry } from '../catalogue-types';
import type { enPotsClose } from '../en-pots-close';

export const frPotsClose: { readonly [Key in keyof typeof enPotsClose]: Entry } = {
  'potsClose.fromJar': 'D’un bocal',
  'potsClose.ask.title': 'Du bocal {jar} ?',
  'potsClose.ask.stays': 'Aujourd’hui reste à {amount}',
  'potsClose.ask.yes': 'Oui, du bocal',
  'potsClose.ask.no': 'Non, compte-le aujourd’hui',
  'potsClose.ask.allOfJar': 'Tout le bocal',
  'potsClose.ask.tomorrow': 'Demain',
  'potsClose.ask.yesPart': 'Oui, {amount} du bocal',
  'potsClose.ask.noAll': 'Non, compte tout',
  'potsClose.ready.full': '{jar} est plein',
  'potsClose.ready.month': '{jar}, c’est ce mois-ci',
  'potsClose.ready.of': '{saved} sur {target}',
  'potsClose.ready.earlyWeeks': { one: 'une semaine d’avance', other: '{count} semaines d’avance' },
  'potsClose.ready.earlyMonths': { one: 'un mois d’avance', other: '{count} mois d’avance' },
  'potsClose.ready.earlyDays': { one: 'un jour d’avance', other: '{count} jours d’avance' },
  'potsClose.ready.fromPayday': 'Dès la paie, chaque jour',
  'potsClose.ready.lovely': 'Super',
  'potsClose.ready.share': 'Partager',
  'potsClose.ready.line.other.soft': 'Prêt quand tu l’es.',
  'potsClose.details.counts': 'Compte aujourd’hui',
  'potsClose.details.claimNo': 'Non',
  'potsClose.details.claimYes': 'Oui',
};
