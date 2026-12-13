import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const deSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Koreanisches Neujahr',
  'season.festival.chunjie': 'Chinesisches Neujahr',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Neujahrsgeld',
  'season.envelope.chunjie': 'Rote Umschläge',

  'season.offer.later': 'Später',
  'season.offer.title': 'Ein Spartopf für {festival}',
  'season.offer.kicker': {
    one: '{festival} · 1 Woche',
    other: '{festival} · {count} Wochen',
  },
  'season.offer.perPay': {
    one: '{amount} am Zahltag · 1 Zahltag',
    other: '{amount} pro Zahltag · {count} Zahltage',
  },
  'season.offer.ask.gifts': 'Geschenke für die Familie',
  'season.offer.ask.trip': 'Die Heimreise',
  'season.offer.none': 'Keine',
  'season.offer.daily': 'Jeden Tag bis {festival}',
  'season.offer.start': 'Spartopf für {festival} starten',
};
