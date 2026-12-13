import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const deOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'Empfangskonto',
  'owed.account.bank': 'Geldinstitut',
  'owed.account.number': 'Konto',
  'owed.account.name': 'Inhaber',
  'owed.account.every': 'JEDER STREIFEN ZEIGT',
  'owed.account.pickBank': 'Wählen',
  'owed.account.numberPlaceholder': 'Kontonummer',
  'owed.account.namePlaceholder': 'Wie deine Bank ihn zeigt',
  'owed.account.kept': 'Hier gespeichert',
  'owed.account.neverSent': 'Nie gesendet',
  'owed.account.movesNothing': 'Bewegt nichts',
  'owed.account.notSet': 'Nicht eingerichtet',

  'owed.close.title': '{name} zahlt {amount} zurück?',
  'owed.close.titleNoName': '{amount} zurückgezahlt?',
  'owed.close.yes': 'Ja, als bezahlt stempeln',
};
