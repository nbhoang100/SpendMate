import type { Entry } from '../catalogue-types';
import type { enDiary } from '../en-diary';

// "Your line" is the day's number: « ton chiffre ». Month names are lowercase and may start with a
// vowel, so they follow « en » or « pour », never « de ».
export const frDiary: { readonly [Key in keyof typeof enDiary]: Entry } = {
  'diary.title': 'Journal',
  'diary.places.visits': { one: '{count} visite', other: '{count} visites' },
  'diary.zine.kicker': 'JOURNAL D’ARGENT · N° {no}',
  'diary.zine.headline.spare': 'Tu termines {month} avec {amount} de marge.',
  'diary.zine.headline.overPaid':
    'Un peu au-dessus du plan, et Toi du futur a quand même été payé en premier.',
  'diary.zine.headline.over': 'Un peu au-dessus du plan. Le mois prochain repart à zéro.',
  'diary.zine.stamp': 'CLÔTURÉ',
  'diary.zine.spent': 'Dépensé',
  'diary.zine.spentSub': 'plan : {plan}',
  'diary.zine.futureYou': 'Toi du futur',
  'diary.zine.futureYouSub': '{total} au total',
  'diary.zine.under': 'Sous ton chiffre',
  'diary.zine.underSub': 'sur {closed} clôturés',
  'diary.zine.run': 'Plus longue série',
  'diary.zine.days': { one: '{count} jour', other: '{count} jours' },
  'diary.zine.places': 'OÙ C’EST PARTI',
  'diary.zine.quiet': 'JOURNÉE LA PLUS CALME',
  'diary.zine.big': 'JOURNÉE LA PLUS CHARGÉE',
  'diary.zine.every': 'CHAQUE JOUR CLÔTURÉ',
  'diary.zine.note.spare': 'En {month}, tu as tenu bon. Pour {next}, continue comme ça.',
  'diary.zine.note.over': 'En {month}, ça a un peu chauffé. Pour {next}, on gère.',
  'diary.zine.signoff': '— SpendMate',
  'diary.zine.share': 'PARTAGE TON MOIS',
  'diary.zine.shareBrand': 'SpendMate · JOURNAL D’ARGENT',
  'diary.zine.shareDays': 'jours clôturés à 18 h',
  'diary.zine.shareSpent': '{spent} dépensés sur un plan de {plan}',
  'diary.zine.shareUnder': '{pct} % des jours sous mon chiffre',
  'diary.zine.shareFooter': 'CLÔTURE TA JOURNÉE · SpendMate',
  'diary.zine.showAmounts': 'Afficher les montants',
  'diary.zine.showAmountsSub': 'Désactivé par défaut. L’argent, c’est personnel.',
  'diary.fromJar': 'Du bocal « {jar} »',
  'diary.receipt.open': 'Reçu du {date}, total {total}',
  'diary.receipt.openHint': 'Ouvre la journée pour modifier ou supprimer ce qu’elle contient',
};
