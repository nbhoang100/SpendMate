import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

// 6pm speaks in the first person here, politely (覚えておきます).
export const jaCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': '色',
  'categories.edit.locked': 'SpendMate Maxで利用可',
  'categories.pack.free': '無料 · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': '基本',
  'categories.pack.street': '屋台とドリンク',
  'categories.pack.move': '移動',
  'categories.pack.home': '住まいと固定費',
  'categories.pack.shop': '買い物とおしゃれ',
  'categories.pack.body': '心とからだ',
  'categories.pack.out': 'おでかけ',
  'categories.pack.people': '人とペット',
  'categories.pack.money': 'お金、贈り物、テト',
  'categories.other': 'その他',
};
