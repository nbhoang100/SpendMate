import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

export const frCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'Couleur',
  'categories.edit.locked': 'Inclus avec SpendMate Max',
  'categories.pack.free': 'Gratuit · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'Essentiels',
  'categories.pack.street': 'Street food et boissons',
  'categories.pack.move': 'En déplacement',
  'categories.pack.home': 'Maison et factures',
  'categories.pack.shop': 'Shopping et style',
  'categories.pack.body': 'Corps et esprit',
  'categories.pack.out': 'Sorties',
  'categories.pack.people': 'Proches et animaux',
  'categories.pack.money': 'Argent, cadeaux et Tết',
  'categories.other': 'Autre',
};
