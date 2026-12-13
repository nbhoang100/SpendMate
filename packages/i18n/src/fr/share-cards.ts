import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const frShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': 'Partager',
  'shareCards.sheetTitle': 'Partager',
  'shareCards.story': 'Story',
  'shareCards.post': 'Publication',
  'shareCards.showAmounts': 'Afficher les montants',
  'shareCards.hiddenSub': 'Masqués : seulement les parts et les nombres',
  'shareCards.shownSub': 'Affichés : chaque montant de la carte',
  'shareCards.shareImage': 'Partager l’image',
  'shareCards.year.title': 'Mon {year}, en ticket de caisse.',
  'shareCards.year.receipt': 'SpendMate · année',
  'shareCards.year.no': 'N° {year}',
  'shareCards.year.closed': 'Soirs clôturés',
  'shareCards.year.noSpend': 'Jours sans dépense',
  'shareCards.year.setAside': 'Mis de côté',
  'shareCards.year.biggest': 'Plus gros bocal',
  'shareCards.year.none': 'Aucun pour l’instant',
  'shareCards.goal.kicker': 'Mis de côté · {month}',
  'shareCards.goal.title': '{jar} : {amount} mis de côté',
  'shareCards.habit.kicker': 'Mon mois de {month}',
  'shareCards.habit.title': '{name} ×{count}.',
  'shareCards.habit.spent': '{amount} au total',
  'shareCards.habit.switchHint': 'Touche le titre pour passer du lieu à la catégorie',
  'shareCards.streak.title': {
    one: '{count} soir, journée clôturée.',
    other: '{count} soirs d’affilée, chaque journée clôturée.',
  },
};
