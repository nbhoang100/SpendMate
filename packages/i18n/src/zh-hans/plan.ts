import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// Same voice as the companion: 我 for 6pm, 你 for you. A pot is 存钱罐; Future you is 未来的你;
// free money is 可自由花的钱, shortened to 可自由花 where space is tight. {month} arrives in Chinese.
export const zhHansPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': '固定账单',
  'plan.river.futureYou': '未来的你',
  'plan.river.free': '可自由花',
  'plan.pot.tpl.home': '买房',
  'plan.pot.tpl.car': '买车',
  'plan.pot.unit.thousand': '千',
  'plan.pot.unit.million': '百万',
  'plan.pot.unit.billion': '十亿',
  'plan.pot.tpl.birthday': '生日',
  'plan.pot.tpl.trip': '旅行',
  'plan.pot.tpl.phone': '新手机',
  'plan.pot.tpl.wedding': '婚礼礼金',
  'plan.pot.tpl.course': '课程',
};
