import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const jaWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': '仕事',
  'work.stampOffered': '仕事？',
  'work.perDay': '1日 +{amount}',
  'work.landing': '仕事から',
  'work.close.yoursSpend': 'あなたの分 · 今日に計上',
  'work.close.workSpend': '仕事の分 · 今日はそのまま',
  'work.close.yoursIn': 'あなたの分 · 毎日に',
  'work.close.workIn': '仕事の分 · 今日の売上',
  'work.close.rememberedIn': 'スタンプしました。これから {name} のお金は仕事です。',
  'work.close.rememberedShop': 'スタンプしました。これから {name} は仕事です。',
  'work.card.title': '仕事',
};
