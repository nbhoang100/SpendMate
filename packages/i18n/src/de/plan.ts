import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// Same voice as the companion: "ich" for 6pm, "du" for you. Bills are Fixkosten, a pot is a
// Spartopf, occasions are Anlässe; Future you is Zukunfts-Ich, used like a name without an article.
export const dePlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'Fixkosten',
  'plan.river.futureYou': 'Zukunfts-Ich',
  'plan.river.free': 'Frei',
  'plan.pot.tpl.home': 'Wohnung',
  'plan.pot.tpl.car': 'Auto',
  'plan.pot.unit.thousand': 'Tausend',
  'plan.pot.unit.million': 'Millionen',
  'plan.pot.unit.billion': 'Milliarden',
  'plan.pot.tpl.birthday': 'Geburtstag',
  'plan.pot.tpl.trip': 'Reise',
  'plan.pot.tpl.phone': 'Neues Handy',
  'plan.pot.tpl.wedding': 'Hochzeitsgeschenk',
  'plan.pot.tpl.course': 'Kurs',
};
