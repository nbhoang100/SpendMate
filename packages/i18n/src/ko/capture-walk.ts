import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// Labels inside the pictured screens are the Korean iPhone's and Gmail's own (단축어, 자동화, 지갑,
// 받은편지함). The shortcut file keeps its name, “Log to 6pm”; 6pm's own inbox is 수신함.
export const koCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': '{total}단계 중 {step}단계',
  'capture.walk.next': '다음',
  'capture.walk.back': '이전',
  'capture.walk.again': '처음부터',

  'capture.walk.wallet.s1Title': '6pm 단축어 추가하기',
  'capture.walk.wallet.s1Body':
    '“6pm 단축어 추가”를 탭한 다음 단축어 추가를 탭하세요. 이름은 “Log to 6pm”이에요.',
  'capture.walk.wallet.s2Title': '자동화를 열고 + 탭하기',
  'capture.walk.wallet.s2Body':
    '단축어에서 보관함, 자동화, + 순서로 탭하세요. “단축어 설명하기”가 보이면 편집을 탭하세요.',
  'capture.walk.wallet.s3Title': '지갑 트리거 추가하기',
  'capture.walk.wallet.s3Body':
    '아래쪽 패널에서 자동화, 지갑 순서로 탭하세요. “지갑에서 모든 카드 중 하나를 탭할 때” 카드가 나타나요.',
  'capture.walk.wallet.s4Title': '“Log to 6pm” 실행하기',
  'capture.walk.wallet.s4Body':
    '검색을 탭하고 “단축어 실행”을 입력해 탭하세요. 그다음 단축어를 탭하고 “Log to 6pm”을 고르세요.',
  'capture.walk.wallet.s5Title': '실행할 때 보기를 끄고 돌아가기',
  'capture.walk.wallet.s5Body':
    '자동화는 켜 둔 채로 두세요. 돌아가면 저장돼요. 일부 카드만 잡으려면 모든 카드를 탭해 골라 주세요.',
  'capture.walk.wallet.s6Title': '테스트하기',
  'capture.walk.wallet.s6Body':
    '이 iPhone에서 Apple Pay로 결제한 다음 6pm을 열어 보세요. 방금 결제가 수신함에 와 있어요.',
  'capture.walk.wallet.mistake1':
    '맨 위에 “지갑에서 모든 카드 중 하나를 탭할 때” 카드가 없는 단축어. 직접 실행할 때만 돌아가요.',
  'capture.walk.wallet.mistake2':
    '단축어 실행에 단축어를 안 고른 경우. 단축어를 탭해 “Log to 6pm”을 고르지 않으면 아무것도 기록되지 않아요.',
  'capture.walk.wallet.mistake3':
    '실행할 때 보기를 켜 둔 경우. 결제할 때마다 조용히 기록하지 않고 멈춰서 카드를 보여 줘요.',
  'capture.walk.wallet.olderTitle': 'iOS 26에서는',
  'capture.walk.wallet.older1': '단축어에서 자동화 탭을 열고 +를 탭하세요.',
  'capture.walk.wallet.older2':
    '지갑을 탭해 카드를 고르고, 즉시 실행을 선택한 다음 다음을 탭하세요.',
  'capture.walk.wallet.older3': '단축어 목록에서 “Log to 6pm”을 고르고 완료를 탭하세요.',
  'capture.walk.wallet.handTitle': '직접 만들어 보고 싶다면?',
  'capture.walk.wallet.hand1': '단축어 실행 대신 “6pm에 기록”을 추가하고 실행할 때 보기를 끄세요.',
  'capture.walk.wallet.hand2': '금액은 거래 › 금액으로, 장소는 거래 › 판매자로 설정하세요.',

  'capture.walk.share.s1Title': '은행 앱에서 영수증 열기',
  'capture.walk.share.s1Body': '이체 직후 화면이나 거래 내역의 한 건을 열고 공유를 탭하세요.',
  'capture.walk.share.s2Title': 'SpendMate 탭하기',
  'capture.walk.share.s2Body':
    '안 보이면 앱 줄을 넘겨 보세요. 영수증 사진을 한 장 이상 공유해도 돼요.',
  'capture.walk.share.s3Title': '확인하고 저장하기',
  'capture.walk.share.s3Body': '금액과 받는 사람은 제가 읽어요. 확인하면 수신함에 들어가요.',
  'capture.walk.share.inInbox': '수신함에 도착',

  'capture.walk.bank.done': '이체 완료',
  'capture.walk.bank.from': '보내는 계좌',
  'capture.walk.bank.yourBank': '내 은행',
  'capture.walk.bank.share': '공유',
  'capture.walk.bank.home': '홈',

  'capture.walk.test.paid': '완료',
  'capture.walk.test.inbox': '수신함',
  'capture.walk.test.row': 'Apple Pay · 확인 대기',

  'capture.walk.ios.library': '보관함',
  'capture.walk.ios.allShortcuts': '모든 단축어',
  'capture.walk.ios.shareSheet': '공유 시트',
  'capture.walk.ios.gallery': '갤러리',
  'capture.walk.ios.automation': '자동화',
  'capture.walk.ios.apps': '앱',
  'capture.walk.ios.edit': '편집',
  'capture.walk.ios.noAutomations': '자동화 없음',
  'capture.walk.ios.noAutomationsSub': '단축어가 자동으로 실행되도록 하십시오.',
  'capture.walk.ios.newShortcut': '새로운 단축어',
  'capture.walk.ios.describe': '단축어 설명하기',
  'capture.walk.ios.addActions': '아래에서 동작을 추가하여 단축어를 생성하십시오.',
  'capture.walk.ios.search': '검색',
  'capture.walk.ios.scripting': '스크립트 작성',
  'capture.walk.ios.sendMessage': '메시지 보내기',
  'capture.walk.ios.openApp': '앱 열기',
  'capture.walk.ios.playMusic': '음악 재생',
  'capture.walk.ios.app': '앱',
  'capture.walk.ios.appEx': '“날씨 앱이 열리거나 닫힐 때”',
  'capture.walk.ios.wallet': '지갑',
  'capture.walk.ios.walletEx': '“지갑 카드 또는 패스를 탭할 때”',
  'capture.walk.ios.screenshot': '스크린샷',
  'capture.walk.ios.screenshotEx': '“스크린샷이 저장될 때”',
  'capture.walk.ios.when': '지갑에서',
  'capture.walk.ios.isTapped': '중 하나를 탭할 때',
  'capture.walk.ios.anyCard': '모든 카드',
  'capture.walk.ios.showWhenRun': '실행할 때 보기',
  'capture.walk.ios.addShortcut': '단축어 추가',
  'capture.walk.ios.dontAdd': '추가 안 함',
  'capture.walk.ios.runShortcut': '단축어 실행',
  'capture.walk.ios.run': '실행',
  'capture.walk.ios.shortcut': '단축어',
  'capture.walk.ios.shortcutA': '집 도착 예정 시간',
  'capture.walk.ios.shortcutB': '빨래 타이머',
  'capture.walk.ios.personal': '개인용',
  'capture.walk.ios.walletSummary': '지갑 패스 또는 결제 카드를 탭할 때',
  'capture.walk.ios.messages': '메시지',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': '이미지',
  'capture.walk.ios.copy': '복사',
  'capture.walk.ios.saveImage': '이미지 저장',
};
