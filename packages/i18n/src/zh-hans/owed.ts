import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const zhHansOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': '收款账户',
  'owed.account.bank': '银行',
  'owed.account.number': '账号',
  'owed.account.name': '户名',
  'owed.account.every': '每一份都会显示',
  'owed.account.pickBank': '选择',
  'owed.account.numberPlaceholder': '账户号码',
  'owed.account.namePlaceholder': '按银行显示填写',
  'owed.account.kept': '保存在本机',
  'owed.account.neverSent': '从不上传',
  'owed.account.movesNothing': '不动用资金',
  'owed.account.notSet': '未设置',

  'owed.close.title': '{name}还你 {amount}？',
  'owed.close.titleNoName': '还你 {amount}？',
  'owed.close.yes': '是，盖章已付',
};
