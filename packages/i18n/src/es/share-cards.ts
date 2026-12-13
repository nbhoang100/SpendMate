import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const esShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': 'Compartir',
  'shareCards.sheetTitle': 'Compartir',
  'shareCards.story': 'Historia',
  'shareCards.post': 'Publicación',
  'shareCards.showAmounts': 'Mostrar importes',
  'shareCards.hiddenSub': 'Ocultos: solo partes y recuentos',
  'shareCards.shownSub': 'Visibles: cada importe de la tarjeta',
  'shareCards.shareImage': 'Compartir imagen',
  'shareCards.year.title': 'Mi {year}, en un ticket.',
  'shareCards.year.receipt': 'SpendMate · año',
  'shareCards.year.no': 'N.º {year}',
  'shareCards.year.closed': 'Noches cerradas',
  'shareCards.year.noSpend': 'Días sin gastar',
  'shareCards.year.setAside': 'Apartado',
  'shareCards.year.biggest': 'Bote más grande',
  'shareCards.year.none': 'Ninguno aún',
  'shareCards.goal.kicker': 'Ahorrado · {month}',
  'shareCards.goal.title': '{jar}: {amount} ahorrados',
  'shareCards.habit.kicker': 'Mi {month}',
  'shareCards.habit.title': '{name} ×{count}.',
  'shareCards.habit.spent': '{amount} en total',
  'shareCards.habit.switchHint': 'Toca el titular para cambiar entre el sitio y la categoría',
  'shareCards.streak.title': {
    one: '{count} noche, día cerrado.',
    other: '{count} noches seguidas, cada día cerrado.',
  },
};
