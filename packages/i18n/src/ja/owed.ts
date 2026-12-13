import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const jaOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': '受取口座',
  'owed.account.bank': '銀行',
  'owed.account.number': '口座番号',
  'owed.account.name': '名義',
  'owed.account.every': 'どの分にもこう表示',
  'owed.account.pickBank': '選ぶ',
  'owed.account.numberPlaceholder': '口座番号を入力',
  'owed.account.namePlaceholder': '銀行の表記どおり',
  'owed.account.kept': 'この端末に保存',
  'owed.account.neverSent': '送信しない',
  'owed.account.movesNothing': 'お金は動かない',
  'owed.account.notSet': '未設定',

  'owed.close.title': '{name}から{amount}の返金？',
  'owed.close.titleNoName': '{amount}の返金？',
  'owed.close.yes': 'はい、支払済にする',
};
