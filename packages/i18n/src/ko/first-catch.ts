import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const koFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'No. {no}',
  'firstCatch.slip.stamp': '잡음',
  'firstCatch.slip.toYourself': '나에게',
  'firstCatch.slip.moneyIn': '들어온 돈',
  'firstCatch.slip.note.alert': '{bank} 알림에서 읽음',
  'firstCatch.slip.note.alertPlain': '은행 알림에서 읽음',
  'firstCatch.slip.note.shared': '공유한 영수증에서, 이 휴대폰에서 읽음',
  'firstCatch.slip.note.applePay': '단축어를 통한 Wallet 결제에서 잡음',
  'firstCatch.slip.note.email': '전달된 이메일에서 읽음',
  'firstCatch.slip.note.qr': '스캔한 코드에서 읽음',
  'firstCatch.slip.notCounted': '{note} · 계산 안 함',
  'firstCatch.fix.access': '권한 확인',
  'companion.firstCatch.soft': '앞으로 다 이렇게 들어와요. 6시에 네라고만 하면 돼요.',
  'companion.firstCatch.cheeky': '하나 끝. 나머지는 알아서 와요. 6시에 고개만 끄덕이면 돼요.',
  'companion.firstCatch.roast': '봤죠? 노력 제로. 6시에 네라고만 해요. 당신도 할 수 있어요.',
  'companion.firstCatch.plain': '잡았어요. 나머지도 똑같이 들어와요.',
  'companion.firstCatchWaiting.soft': '아직 아무것도 안 보여요. 들여보내 줄래요?',
  'companion.firstCatchWaiting.cheeky': '아직 아무것도 안 왔어요. 들여보내 줄래요?',
  'companion.firstCatchWaiting.roast': '텅 빈 받은편지함을 지키는 중이에요. 들여보내 줄래요?',
  'companion.firstCatchWaiting.plain': '아직 잡은 게 없어요.',

  'testAlert.send': '알림 테스트하기',
  'testAlert.sent': '보냈어요. 도착하는지 보고 있어요…',
  'testAlert.works': '잘 돼요. 실제 은행 알림도 똑같이 도착해요.',
  'testAlert.nothing': '아무것도 안 왔어요. SpendMate에 알림 접근 권한이 있는지 확인하세요.',
  'testAlert.nothingShortcut':
    '아무것도 안 왔어요. 단축어에서 자동화가 켜져 있는지, SpendMate이 앱 목록에 있는지 확인하세요.',
  'testAlert.blocked': 'SpendMate에 알림을 보낼 권한이 없어서 테스트를 보낼 수 없어요.',
  'testAlert.failed': '테스트를 보내지 못했어요. 다시 해 보세요.',
  'testAlert.retry': '다시 보내기',
  'testAlert.notice.title': 'SpendMate · 테스트 알림',
  'testAlert.notice.body': '테스트: {amount} 결제. 실제 결제가 아니에요.',
  'testAlert.channel': '테스트 알림',
  'testAlert.slip.note': '테스트일 뿐, 결제가 아니에요. 아무것도 기록하지 않았어요.',
  'testAlert.firstTry':
    '아무것도 안 왔어요. 설치나 업데이트 직후에는 iPhone이 첫 시도를 놓칠 때가 있어요. 다시 보내 보세요.',
  'testAlert.stillNothing':
    '그래도 안 오나요? 단축어에서 자동화가 켜져 있는지, SpendMate이 앱 목록에 있는지 확인하세요.',
};
