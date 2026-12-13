import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// 6pm speaks in the first person and says "tú". A pot is "una hucha"; Future you is "tu yo del
// futuro"; payday is "el cobro". The "What if" slider is "Y si".
export const esPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'Facturas',
  'plan.river.futureYou': 'Tu yo del futuro',
  'plan.river.free': 'Libre',
  'plan.pot.tpl.home': 'Casa',
  'plan.pot.tpl.car': 'Coche',
  'plan.pot.unit.thousand': 'mil',
  'plan.pot.unit.million': 'millones',
  'plan.pot.unit.billion': 'mil millones',
  'plan.pot.tpl.birthday': 'Cumpleaños',
  'plan.pot.tpl.trip': 'Viaje',
  'plan.pot.tpl.phone': 'Móvil nuevo',
  'plan.pot.tpl.wedding': 'Regalo de boda',
  'plan.pot.tpl.course': 'Curso',
};
