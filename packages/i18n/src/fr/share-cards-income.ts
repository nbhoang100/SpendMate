import type { Entry } from '../catalogue-types';
import type { enShareCardsIncome } from '../en-share-cards-income';

// The work year's head reads "42 missions pour 9 clients, en un an.": the client count carries
// its "pour", so it never reads word for word as the English.
export const frShareCardsIncome: { readonly [Key in keyof typeof enShareCardsIncome]: Entry } = {
  'shareCards.fifth.kickerWeekly': '{month} · payé chaque {weekday}',
  'shareCards.fifth.kickerFortnight': '{month} · payé toutes les deux semaines',
  'shareCards.fifth.titleWeekly': 'Cinq {weekday}s. J’ai gardé le cinquième.',
  'shareCards.fifth.titleFortnight': 'Trois paies. J’ai gardé la troisième.',
  'shareCards.fifth.billsWhole4': 'Factures complètes, 4e paie',
  'shareCards.fifth.billsWhole2': 'Factures complètes, 2e paie',
  'shareCards.fifth.daysInHand': 'Jours en réserve',
  'shareCards.fifth.keptWeekly': 'La cinquième paie',
  'shareCards.fifth.keptFortnight': 'La troisième paie',

  'shareCards.shop.kicker': '{month} · {shop}',
  'shareCards.shop.myShop': 'Ma boutique',
  'shareCards.shop.daysOpen': {
    one: '{count} jour d’ouverture',
    other: '{count} jours d’ouverture',
  },
  'shareCards.shop.titleSoldOut': '{open}. Tout vendu {count} fois.',
  'shareCards.shop.titleSales': {
    one: '{open}, {count} vente repérée.',
    other: '{open}, {count} ventes repérées.',
  },
  'shareCards.shop.best': 'Meilleur jour',
  'shareCards.shop.transfers': 'Virements repérés',
  'shareCards.shop.regulars': 'Habitués',
  'shareCards.shop.kept': 'Gardé',

  'companion.coveredCard.soft': '{count} jours calmes, et tout va bien.',
  'companion.coveredCard.cheeky': '{count} jours calmes. Toujours tranquille.',
  'companion.coveredCard.roast': '{count} jours de silence. Toujours debout.',
  'companion.coveredCard.plain': '{count} jours depuis la dernière rentrée.',
  'companion.coveredCardNew.soft': '{count} jours sans t’inquiéter.',
  'companion.coveredCardNew.cheeky': '{count} jours de réglés.',
  'companion.coveredCardNew.roast': '{count} jours couverts. Essaie de ne pas tout claquer.',
  'companion.coveredCardNew.plain': 'Couvert pour {count} jours.',
  'companion.fifthCard.soft': 'Un {weekday} qui ne te demande rien.',
  'companion.fifthCard.cheeky': 'Un {weekday} sans contrainte.',
  'companion.fifthCard.roast': 'Un {weekday} dont tu n’avais même pas besoin. Regarde-toi.',
  'companion.fifthCard.plain': 'Un {weekday} en plus, gardé.',
  'companion.shopCard.soft': 'Le {weekday} est doux avec cette boutique.',
  'companion.shopCard.cheeky': 'Le {weekday} porte cette boutique.',
  'companion.shopCard.roast': 'Ici, c’est le {weekday} qui fait tout le boulot.',
  'companion.shopCard.plain': 'Meilleur jour de la semaine : {weekday}.',
  'companion.thanksCard.soft': 'Le code l’a retrouvé. Personne n’a eu à relancer.',
  'companion.thanksCard.cheeky': 'Retrouvé grâce au code. Zéro relance.',
  'companion.thanksCard.roast': 'Payé par le code. Pas de textos gênants.',
  'companion.thanksCard.plain': 'Rapproché grâce au code.',
  'companion.workYearCard.soft': 'C’est {month} qui a porté l’année.',
  'companion.workYearCard.cheeky': 'Le gros du boulot ? {month}.',
  'companion.workYearCard.roast': 'C’est {month} qui t’a porté. Dis merci.',
  'companion.workYearCard.plain': 'Mois le plus chargé : {month}.',
};
