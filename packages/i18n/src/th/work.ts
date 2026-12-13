import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const thWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'งาน',
  'work.stampOffered': 'งาน?',
  'work.perDay': '+{amount} ต่อวัน',
  'work.landing': 'จากงาน',
  'work.close.yoursSpend': 'ของคุณ · นับวันนี้',
  'work.close.workSpend': 'ของงาน · วันของคุณคงเดิม',
  'work.close.yoursIn': 'ของคุณ · เข้าวันต่อๆ ไป',
  'work.close.workIn': 'ของงาน · ยอดขายวันนี้',
  'work.close.rememberedIn': 'ประทับแล้ว ต่อจากนี้เงินของ {name} เป็นเงินงาน',
  'work.close.rememberedShop': 'ประทับแล้ว ต่อจากนี้ {name} เป็นค่างาน',
  'work.card.title': 'งาน',
};
