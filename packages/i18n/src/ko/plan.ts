import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// A pot is 저금통, Future you is 미래의 나, bills are 고정비, free money is 여윳돈. Amounts are
// never followed by a sound-dependent particle.
export const koPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': '고정비',
  'plan.river.futureYou': '미래의 나',
  'plan.river.free': '여윳돈',
  'plan.pot.tpl.home': '내 집',
  'plan.pot.tpl.car': '자동차',
  'plan.pot.unit.thousand': '천',
  'plan.pot.unit.million': '백만',
  'plan.pot.unit.billion': '십억',
  'plan.pot.tpl.birthday': '생일',
  'plan.pot.tpl.trip': '여행',
  'plan.pot.tpl.phone': '새 휴대폰',
  'plan.pot.tpl.wedding': '축의금',
  'plan.pot.tpl.course': '강의',
};
