import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const koWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': '업무',
  'work.stampOffered': '업무?',
  'work.perDay': '하루 +{amount}',
  'work.landing': '업무에서',
  'work.close.yoursSpend': '내 돈 · 오늘에 반영',
  'work.close.workSpend': '업무 돈 · 오늘은 그대로',
  'work.close.yoursIn': '내 돈 · 하루하루에',
  'work.close.workIn': '업무 돈 · 오늘 매출',
  'work.close.rememberedIn': '도장 찍음. 이제 {name}의 돈은 업무예요.',
  'work.close.rememberedShop': '도장 찍음. 이제 {name}은 업무예요.',
  'work.card.title': '업무',
};
