import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const frOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'Compte de réception',
  'owed.account.bank': 'Banque',
  'owed.account.number': 'Compte',
  'owed.account.name': 'Titulaire',
  'owed.account.every': 'CHAQUE BANDE DIRA',
  'owed.account.pickBank': 'Choisir',
  'owed.account.numberPlaceholder': 'Numéro de compte',
  'owed.account.namePlaceholder': 'Comme ta banque l’affiche',
  'owed.account.kept': 'Gardé ici',
  'owed.account.neverSent': 'Jamais envoyé',
  'owed.account.movesNothing': 'Ne bouge rien',
  'owed.account.notSet': 'Pas encore',

  'owed.close.title': '{name} te rembourse {amount} ?',
  'owed.close.titleNoName': 'Remboursement de {amount} ?',
  'owed.close.yes': 'Oui, tamponner payé',
};
