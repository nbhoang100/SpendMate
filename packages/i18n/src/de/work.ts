import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const deWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'ARBEIT',
  'work.stampOffered': 'ARBEIT?',
  'work.perDay': '+{amount} PRO TAG',
  'work.landing': 'Aus der Arbeit',
  'work.close.yoursSpend': 'DEINS · ZÄHLT HEUTE',
  'work.close.workSpend': 'ARBEIT · DEIN TAG BLEIBT',
  'work.close.yoursIn': 'DEINS · IN DEINE TAGE',
  'work.close.workIn': 'ARBEIT · HEUTIGE EINNAHMEN',
  'work.close.rememberedIn': 'Gestempelt. Das Geld von {name} ist ab jetzt Arbeit.',
  'work.close.rememberedShop': 'Gestempelt. {name} ist ab jetzt Arbeit.',
  'work.card.title': 'Arbeit',
};
