import type { Entry } from '../catalogue-types';
import type { enWork } from '../en-work';

export const zhHansWork: { readonly [Key in keyof typeof enWork]: Entry } = {
  'work.stamp': '工作',
  'work.stampOffered': '工作？',
  'work.perDay': '每天 +{amount}',
  'work.landing': '来自工作',
  'work.close.yoursSpend': '算你的 · 计入今天',
  'work.close.workSpend': '算工作 · 今天不变',
  'work.close.yoursIn': '算你的 · 加到每天',
  'work.close.workIn': '算工作 · 今日营业额',
  'work.close.rememberedIn': '已盖章。从现在起，{name} 的钱算工作。',
  'work.close.rememberedShop': '已盖章。从现在起，{name} 算工作。',
  'work.card.title': '工作',
};
