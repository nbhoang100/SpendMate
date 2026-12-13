import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const thOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': 'บัญชีรับเงิน',
  'owed.account.bank': 'ธนาคาร',
  'owed.account.number': 'บัญชี',
  'owed.account.name': 'ชื่อบัญชี',
  'owed.account.every': 'ทุกส่วนจะแสดง',
  'owed.account.pickBank': 'เลือก',
  'owed.account.numberPlaceholder': 'เลขบัญชี',
  'owed.account.namePlaceholder': 'ตามที่ธนาคารแสดง',
  'owed.account.kept': 'เก็บไว้ในเครื่อง',
  'owed.account.neverSent': 'ไม่ส่งออกไป',
  'owed.account.movesNothing': 'ไม่ย้ายเงิน',
  'owed.account.notSet': 'ยังไม่ตั้ง',

  'owed.close.title': '{name} คืน {amount} ใช่ไหม?',
  'owed.close.titleNoName': 'คืน {amount} ใช่ไหม?',
  'owed.close.yes': 'ใช่ ประทับว่าจ่ายแล้ว',
};
