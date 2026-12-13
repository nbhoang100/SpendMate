import type { Entry } from '../catalogue-types';
import type { enPlan } from '../en-plan';

// Same voice as the companion: เรา for 6pm, คุณ for you. A pot is กระปุก, Future you is
// ตัวคุณในอนาคต, payday is วันเงินเดือนออก. {month} here can carry a year, so it stands on its own.
export const thPlan: { readonly [Key in keyof typeof enPlan]: Entry } = {
  'plan.river.bills': 'บิลประจำ',
  'plan.river.futureYou': 'ตัวคุณในอนาคต',
  'plan.river.free': 'อิสระ',
  'plan.pot.tpl.home': 'บ้าน',
  'plan.pot.tpl.car': 'รถ',
  'plan.pot.unit.thousand': 'พัน',
  'plan.pot.unit.million': 'ล้าน',
  'plan.pot.unit.billion': 'พันล้าน',
  'plan.pot.tpl.birthday': 'วันเกิด',
  'plan.pot.tpl.trip': 'ทริปเที่ยว',
  'plan.pot.tpl.phone': 'มือถือใหม่',
  'plan.pot.tpl.wedding': 'ซองงานแต่ง',
  'plan.pot.tpl.course': 'คอร์สเรียน',
};
