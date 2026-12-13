import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// Pots are « cagnottes » (feminine); the Occasions section is « Événements ».
export const frPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'Factures',
  'plan.river.futureYou': 'Toi du futur',
  'plan.river.free': 'Libre',
  'plan.pot.tpl.home': 'Maison',
  'plan.pot.tpl.car': 'Voiture',
  'plan.pot.unit.thousand': 'mille',
  'plan.pot.unit.million': 'million',
  'plan.pot.unit.billion': 'milliard',
  'plan.pot.tpl.birthday': 'Anniversaire',
  'plan.pot.tpl.trip': 'Voyage',
  'plan.pot.tpl.phone': 'Nouveau téléphone',
  'plan.pot.tpl.wedding': 'Cadeau de mariage',
  'plan.pot.tpl.course': 'Formation',
};
