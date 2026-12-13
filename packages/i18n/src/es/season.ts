import type { Entry } from '../catalogue-types';
import type { enSeason } from '../en-season';

export const esSeason: { readonly [Key in keyof typeof enSeason]: Entry } = {
  'season.festival.tet': 'Tết',
  'season.festival.seollal': 'Año Nuevo coreano',
  'season.festival.chunjie': 'Año Nuevo chino',
  'season.envelope.tet': 'Lì xì',
  'season.envelope.seollal': 'Dinero de Año Nuevo',
  'season.envelope.chunjie': 'Sobres rojos',

  'season.offer.later': 'Luego',
  'season.offer.title': 'Una hucha para {festival}',
  'season.offer.kicker': {
    one: '{festival} · 1 semana',
    other: '{festival} · {count} semanas',
  },
  'season.offer.perPay': {
    one: '{amount} el día de cobro · 1 cobro',
    other: '{amount} cada día de cobro · {count} cobros',
  },
  'season.offer.ask.gifts': 'Regalos para casa',
  'season.offer.ask.trip': 'El viaje a casa',
  'season.offer.none': 'Nada',
  'season.offer.daily': 'Cada día hasta {festival}',
  'season.offer.start': 'Empezar la hucha de {festival}',
};
