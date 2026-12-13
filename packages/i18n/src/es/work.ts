import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const esWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'TRABAJO',
  'work.stampOffered': '¿TRABAJO?',
  'work.perDay': '+{amount} AL DÍA',
  'work.landing': 'Del trabajo',
  'work.close.yoursSpend': 'TUYO · CUENTA HOY',
  'work.close.workSpend': 'DEL TRABAJO · TU DÍA SIGUE IGUAL',
  'work.close.yoursIn': 'TUYO · A TUS DÍAS',
  'work.close.workIn': 'DEL TRABAJO · CAJA DE HOY',
  'work.close.rememberedIn': 'Sellado. Desde ahora el dinero de {name} es de trabajo.',
  'work.close.rememberedShop': 'Sellado. Desde ahora {name} es de trabajo.',
  'work.card.title': 'Trabajo',
};
