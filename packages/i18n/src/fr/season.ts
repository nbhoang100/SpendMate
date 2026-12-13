import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const frSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Nouvel An coréen',
  'season.festival.chunjie': 'Nouvel An chinois',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Étrennes',
  'season.envelope.chunjie': 'Enveloppes rouges',

  'season.card.title': 'Une cagnotte {festival} ?',
  'season.card.sub': {
    one: '{festival} arrive dans une semaine. Remplis-la un peu à chaque paie.',
    other: '{festival} arrive dans {count} semaines. Remplis-la un peu à chaque paie.',
  },
  'season.card.open': 'La créer',
  'season.card.later': 'Pas maintenant',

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

  'season.bonus.title': 'Ta prime de {festival} ?',
  'season.bonus.slipJar': 'Cagnotte {festival}',
  'season.bonus.jarFull': 'Cagnotte {festival} · pleine',
  'season.bonus.jarIn': 'Cagnotte {festival} · +{amount}',
  'season.bonus.today': 'AUJOURD’HUI',
  'season.bonus.payday': '{date} · JOUR DE PAIE',
  'season.bonus.spread': '{amount} répartis · +{daily} par jour jusqu’au {date}',
  'season.bonus.allIn': 'Tout va dans la cagnotte',
  'season.bonus.yes': 'Oui, répartis comme ça',
  'season.bonus.yesAll': 'Oui, dans la cagnotte',
  'season.bonus.save': 'Plutôt mettre {amount} de côté',
};
