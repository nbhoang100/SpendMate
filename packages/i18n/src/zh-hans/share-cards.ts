import type { Entry } from '../catalogue-types';
import type { enShareCards } from '../en-share-cards';

export const zhHansShareCards: { readonly [Key in keyof typeof enShareCards]: Entry } = {
  'shareCards.chip': '分享',
  'shareCards.sheetTitle': '分享',
  'shareCards.story': '快拍',
  'shareCards.post': '帖子',
  'shareCards.showAmounts': '显示金额',
  'shareCards.hiddenSub': '已隐藏：只显示比例和次数',
  'shareCards.shownSub': '已显示：卡片上的每个金额',
  'shareCards.shareImage': '分享图片',
  'shareCards.year.title': '我的{year}，打成一张小票。',
  'shareCards.year.receipt': 'SpendMate · 年度',
  'shareCards.year.no': '第{year}号',
  'shareCards.year.closed': '日结的晚上',
  'shareCards.year.noSpend': '零花费天数',
  'shareCards.year.setAside': '已存下',
  'shareCards.year.biggest': '最大的存钱罐',
  'shareCards.year.none': '还没有',
  'shareCards.goal.kicker': '攒够了 · {month}',
  'shareCards.goal.title': '{jar}：\n攒够{amount}',
  'shareCards.habit.kicker': '我的{month}',
  'shareCards.habit.title': '{name} ×{count}',
  'shareCards.habit.spent': '一共{amount}',
  'shareCards.habit.switchHint': '轻点标题，在店铺和类别之间切换',
  'shareCards.streak.title': { other: '连续{count}个晚上，\n晚晚日结。' },
};
