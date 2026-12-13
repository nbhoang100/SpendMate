import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// 6pm speaks as "aku", you are "kamu". A pot is a "celengan"; Future you, the jar, is named
// "Masa depanmu" (short enough for a jar's label), and in a sentence the person it saves for is
// "kamu di masa depan"; payday is "gajian"; free money is "uang bebas".
export const idPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'Tagihan',
  'plan.river.futureYou': 'Masa depanmu',
  'plan.river.free': 'Bebas',
  'plan.pot.tpl.home': 'Rumah',
  'plan.pot.tpl.car': 'Mobil',
  'plan.pot.unit.thousand': 'ribu',
  'plan.pot.unit.million': 'juta',
  'plan.pot.unit.billion': 'miliar',
  'plan.pot.tpl.birthday': 'Ulang tahun',
  'plan.pot.tpl.trip': 'Liburan',
  'plan.pot.tpl.phone': 'HP baru',
  'plan.pot.tpl.wedding': 'Kado nikahan',
  'plan.pot.tpl.course': 'Kursus',
};
