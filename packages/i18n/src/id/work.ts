import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const idWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': 'KERJA',
  'work.stampOffered': 'KERJA?',
  'work.perDay': '+{amount} SEHARI',
  'work.landing': 'Dari kerja',
  'work.close.yoursSpend': 'MILIKMU · DIHITUNG HARI INI',
  'work.close.workSpend': 'UNTUK KERJA · HARIMU TETAP',
  'work.close.yoursIn': 'MILIKMU · KE HARI-HARIMU',
  'work.close.workIn': 'UNTUK KERJA · OMZET HARI INI',
  'work.close.rememberedIn': 'Sudah dicap. Mulai sekarang uang {name} adalah uang kerja.',
  'work.close.rememberedShop': 'Sudah dicap. Mulai sekarang {name} untuk kerja.',
  'work.card.title': 'Kerja',
};
