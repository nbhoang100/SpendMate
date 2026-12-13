import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const frWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'TRAVAIL',
  'work.stampOffered': 'TRAVAIL ?',
  'work.perDay': '+{amount} PAR JOUR',
  'work.landing': 'Du travail',
  'work.close.yoursSpend': 'À TOI · COMPTE AUJOURD’HUI',
  'work.close.workSpend': 'AU TRAVAIL · TA JOURNÉE RESTE',
  'work.close.yoursIn': 'À TOI · DANS TES JOURS',
  'work.close.workIn': 'AU TRAVAIL · RECETTE DU JOUR',
  'work.close.rememberedIn': 'Tamponné. L’argent de {name} est du travail désormais.',
  'work.close.rememberedShop': 'Tamponné. {name} est du travail désormais.',
  'work.card.title': 'Travail',
};
