import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const frSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Nouvel An coréen',
  'season.festival.chunjie': 'Nouvel An chinois',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Étrennes',
  'season.envelope.chunjie': 'Enveloppes rouges',

  'season.offer.later': 'Plus tard',
  'season.offer.title': 'Une cagnotte {festival}',
  'season.offer.kicker': {
    one: '{festival} · 1 semaine',
    other: '{festival} · {count} semaines',
  },
  'season.offer.perPay': {
    one: '{amount} le jour de paie · 1 paie',
    other: '{amount} à chaque paie · {count} paies',
  },
  'season.offer.ask.gifts': 'Cadeaux pour la famille',
  'season.offer.ask.trip': 'Le retour au pays',
  'season.offer.none': 'Aucun',
  'season.offer.daily': 'Chaque jour jusqu’à {festival}',
  'season.offer.start': 'Lancer la cagnotte {festival}',
};
