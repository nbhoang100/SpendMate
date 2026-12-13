import type { Entry } from '../catalogue-types';
import type { enOwed } from '../en-owed';

export const koOwed: { readonly [Key in keyof typeof enOwed]: Entry } = {
  'owed.ask.bank': 'VIETQR · {bank}',

  'owed.account.title': '받는 계좌',
  'owed.account.bank': '은행',
  'owed.account.number': '계좌',
  'owed.account.name': '예금주',
  'owed.account.every': '모든 몫에 이렇게 표시돼요',
  'owed.account.pickBank': '선택',
  'owed.account.numberPlaceholder': '계좌 번호',
  'owed.account.namePlaceholder': '은행에 표시된 대로',
  'owed.account.kept': '이 폰에 저장',
  'owed.account.neverSent': '보내지 않음',
  'owed.account.movesNothing': '돈은 안 움직임',
  'owed.account.notSet': '설정 안 됨',

  'owed.close.title': '{name}이 {amount} 갚는 거예요?',
  'owed.close.titleNoName': '{amount} 갚는 거예요?',
  'owed.close.yes': '네, 받음 도장 찍기',
};
