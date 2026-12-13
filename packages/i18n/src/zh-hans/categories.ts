import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

// The app speaks as 我 here, as the English does with “I”.
export const zhHansCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': '颜色',
  'categories.edit.locked': 'SpendMate Max 专享',
  'categories.pack.free': '免费 · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': '基础',
  'categories.pack.street': '小吃和饮品',
  'categories.pack.move': '出行',
  'categories.pack.home': '居家和账单',
  'categories.pack.shop': '购物和穿搭',
  'categories.pack.body': '身心健康',
  'categories.pack.out': '外出玩乐',
  'categories.pack.people': '家人和宠物',
  'categories.pack.money': '钱、礼物和春节',
  'categories.other': '其他',
};
