import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const deShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': 'Teilen',
  'shareCards.sheetTitle': 'Teilen',
  'shareCards.story': 'Story',
  'shareCards.post': 'Beitrag',
  'shareCards.showAmounts': 'Beträge zeigen',
  'shareCards.hiddenSub': 'Verborgen: nur Anteile und Anzahlen',
  'shareCards.shownSub': 'Sichtbar: jeder Betrag auf der Karte',
  'shareCards.shareImage': 'Bild teilen',
  'shareCards.year.title': 'Mein {year}, als Kassenbon.',
  'shareCards.year.receipt': 'SpendMate · Jahr',
  'shareCards.year.no': 'Nr. {year}',
  'shareCards.year.closed': 'Abende abgeschlossen',
  'shareCards.year.noSpend': 'Tage ohne Ausgaben',
  'shareCards.year.setAside': 'Zurückgelegt',
  'shareCards.year.biggest': 'Größtes Glas',
  'shareCards.year.none': 'Noch keins',
  'shareCards.goal.kicker': 'Gespart · {month}',
  'shareCards.goal.title': '{jar}: {amount} gespart',
  'shareCards.habit.kicker': 'Mein {month}',
  'shareCards.habit.title': '{name} ×{count}.',
  'shareCards.habit.spent': '{amount} insgesamt',
  'shareCards.habit.switchHint':
    'Tippe auf die Überschrift, um zwischen Laden und Kategorie zu wechseln',
  'shareCards.streak.title': {
    one: '{count} Abend, Tag abgeschlossen.',
    other: '{count} Abende am Stück, jeder Tag abgeschlossen.',
  },
};
