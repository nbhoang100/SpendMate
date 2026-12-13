import type { Entry } from './catalogue-types';
import type { enPlan } from './en-plan';

// Same voice as the companion: "mình" for 6pm, "bạn" for you. A pot is a "hũ"; Future you is
// "bạn của tương lai".
export const viPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'Hoá đơn',
  'plan.river.futureYou': 'Bạn của tương lai',
  'plan.river.free': 'Còn lại',
  'plan.pot.tpl.home': 'Mua nhà',
  'plan.pot.tpl.car': 'Mua xe',
  'plan.pot.unit.thousand': 'nghìn',
  'plan.pot.unit.million': 'triệu',
  'plan.pot.unit.billion': 'tỷ',
  'plan.pot.tpl.birthday': 'Sinh nhật',
  'plan.pot.tpl.trip': 'Đi chơi',
  'plan.pot.tpl.phone': 'Điện thoại mới',
  'plan.pot.tpl.wedding': 'Quà cưới',
  'plan.pot.tpl.course': 'Khoá học',
};
