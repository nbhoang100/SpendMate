import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const esOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'Cuenta para cobrar',
  'owed.account.bank': 'Banco',
  'owed.account.number': 'Cuenta',
  'owed.account.name': 'Titular',
  'owed.account.every': 'CADA TIRA DIRÁ',
  'owed.account.pickBank': 'Elegir',
  'owed.account.numberPlaceholder': 'Número de cuenta',
  'owed.account.namePlaceholder': 'Como lo muestra tu banco',
  'owed.account.kept': 'Guardado aquí',
  'owed.account.neverSent': 'Nunca se envía',
  'owed.account.movesNothing': 'No mueve dinero',
  'owed.account.notSet': 'Sin configurar',

  'owed.close.title': '¿{name} te devuelve {amount}?',
  'owed.close.titleNoName': '¿Te devuelven {amount}?',
  'owed.close.yes': 'Sí, sellar como pagado',
};
