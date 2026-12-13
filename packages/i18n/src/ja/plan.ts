import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// Bills are 固定費, a pot is 貯金箱, Future you is 未来の自分, free money is 自由に使えるお金.
// The companion's asides in the river notes stay polite here, as plain interface copy.
export const jaPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': '固定費',
  'plan.river.futureYou': '未来の自分',
  'plan.river.free': '自由',
  'plan.pot.tpl.home': '家',
  'plan.pot.tpl.car': '車',
  'plan.pot.unit.thousand': '千',
  'plan.pot.unit.million': '百万',
  'plan.pot.unit.billion': '十億',
  'plan.pot.tpl.birthday': '誕生日',
  'plan.pot.tpl.trip': '旅行',
  'plan.pot.tpl.phone': '新しいスマホ',
  'plan.pot.tpl.wedding': 'ご祝儀',
  'plan.pot.tpl.course': '習いごと',
};
