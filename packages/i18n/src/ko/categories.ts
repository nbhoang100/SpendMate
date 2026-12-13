import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

export const koCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': '색',
  'categories.edit.locked': 'SpendMate Max에 포함',
  'categories.pack.free': '무료 · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': '기본',
  'categories.pack.street': '길거리 음식·음료',
  'categories.pack.move': '이동',
  'categories.pack.home': '집·고정비',
  'categories.pack.shop': '쇼핑·스타일',
  'categories.pack.body': '몸과 마음',
  'categories.pack.out': '외출',
  'categories.pack.people': '사람·반려동물',
  'categories.pack.money': '돈·선물·설',
  'categories.other': '기타',
};
