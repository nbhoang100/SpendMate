import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own wording: "이 폰" for this phone, Google Play for the store, 갤러리 for pictures, and
// a backup key that stays on the phone. No Apple product or Apple app name appears here.
export const koAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline':
    '영수증을 이미지로 저장한 다음 스캔에서 골라 주세요. 금액은 제가 읽을게요.',
  'capture.wallet.headline':
    '이 폰에는 Apple Pay가 없어요. 카드 영수증 이메일을 전달하면 알아서 들어와요.',
  'capture.widgets.headline':
    '홈 화면 빈 곳을 길게 누르고 위젯에서 SpendMate을 추가해요. QR 스캔과 빠른 추가는 빠른 설정 타일로도 있어요.',

  'backup.tooLarge': '지난 백업은 너무 커서 보내지 못했어요. 모든 기록은 이 폰에 그대로 있어요.',
  'backup.restore.wrongKey': '이 폰에 있는 키로는 이 백업을 열 수 없어요.',
  'backup.error.keychain': '이 폰이 키를 저장하지 못해서 백업하지 않았어요. 다시 시도하세요.',
  'backup.error.tooLarge': '백업이 너무 커서 보낼 수 없어요. 모든 기록은 이 폰에 그대로 있어요.',
  'backup.local.noteBody':
    '파일은 암호화돼 있어요. 키는 이 폰의 보안 저장소에 남아 있어, 이 폰에서 복원할 수 있어요.',

  'capture.email.sub': '이 폰에는 전달 주소가 없어요',
  'capture.scan.tip': '스캔할 코드가 없을 땐 스캔 버튼을 길게 눌러 빠른 추가를 여세요.',

  'looks.restore.none': '이 Google 계정에는 복원할 구매가 없어요.',
  'looks.restore.failed': 'Google Play에 연결하지 못했어요. 다시 시도하세요.',
  'max.cta.waiting': 'Google Play 응답 기다리는 중…',
  'max.terms.storeOff': '지금은 Max를 구매할 수 없어요: Google Play가 응답하지 않아요.',
  'max.sub.backup': '암호화 백업과 전체 기록.',
  'max.note.backup': '암호화 백업',
  'max.welcome.win.more': '저금통, 여행, 이어북',

  'privacy.ai.device.title': '이 폰에서만',
  'privacy.ai.device.unavailable': 'Android에서는 SpendMate이 폰 안에서 돌릴 모델이 없어요.',
  'privacy.leaves.device.none': 'AI로 나가는 건 없어요. 모든 처리는 이 폰에서 해요.',
  'receiptEmail.deviceMode': 'AI를 이 폰에서만 쓰는 동안 꺼짐',
  'receiptEmail.deviceMode.body':
    '영수증 이메일은 저희 서버가 메일을 읽어야 해서, SpendMate이 AI를 이 폰에서만 쓰는 동안은 꺼져 있어요. 대신 영수증을 스캔하세요.',

  'scan.handoff.store': '이 폰에 {wallet} 앱이 없어요',
  'scan.handoff.savedQr':
    'QR을 갤러리에 저장했어요. 은행 앱에서 갤러리 이미지로 스캔하세요. 돌아오면 물어볼게요.',
  'sharing.saved': '갤러리에 저장했어요.',
  'sharing.photosOff': 'SpendMate의 사진 접근이 꺼져 있어요.',

  'startup.failedSub': '사라진 건 없어요. 다시 시도해 보고, 계속 이러면 폰을 다시 시작하세요.',

  'capture.alerts.time': '처음 한 번, 10초',
  'capture.alerts.step1': '알림 접근 권한에서 SpendMate 켜기',
  'capture.alerts.step1Chip': '알림 접근 권한 → SpendMate',
  'capture.alerts.step2': '은행과 지갑 앱의 알림을 켜 두기',
  'capture.alerts.step3': '결제마다 수신함에서 마감을 기다려요',
  'capture.alerts.step3Chip': '수신함',
  'capture.alerts.tip':
    '인증번호, 실패한 결제, 프로모션은 건너뛰어요. 이메일로 이미 잡힌 결제는 두 번 들어가지 않아요.',
  'capture.alerts.privacy':
    '먼저 이 폰 안에서 읽어요. SpendMate은 은행과 지갑의 알림만 읽어요. 그다음 서버에서 한 번 더 읽어요. 알림 문구와 금액이 전송되고, 잔액이 적혀 있으면 잔액도 포함돼요. 계좌·카드·전화번호 같은 긴 번호는 먼저 가려요.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': '알림 접근 허용',
  'capture.alerts.actionOpen': '알림 접근 설정',

  'widgetsGuide.title': '위젯과 타일',
  'widgetsGuide.home.title': '홈 화면용 위젯',
  'widgetsGuide.home.largeWhat': '남은 돈과 오늘의 최근 지출, 그리고 QR 스캔과 빠른 추가.',
  'widgetsGuide.home.step1': '홈 화면의 빈 곳을 길게 누르세요.',
  'widgetsGuide.home.step2': '위젯을 탭하고 SpendMate을 찾으세요.',
  'widgetsGuide.home.step3':
    '오늘 쓸 수 있는 돈이나 오늘을 길게 눌러 원하는 곳에 놓으세요. 오늘 쓸 수 있는 돈을 넓히면 QR 스캔과 빠른 추가가 생겨요.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    '{count}일째 {way}에서 소식이 없어요. SpendMate에 알림 접근 권한이 아직 있나요?',
  'notify.quiet.cheeky':
    '{count}일째 {way}에서 소식이 없어요. 아주 알뜰한 건가요, SpendMate의 알림 접근 권한이 꺼진 건가요?',
  'notify.quiet.roast':
    '{count}일째 {way}에서 소식이 없어요. 성인군자거나, SpendMate의 알림 접근 권한이 꺼졌거나.',
  'notify.quiet.plain':
    '{count}일째 {way}에서 소식이 없습니다. SpendMate에 알림 접근 권한이 있는지 확인하세요.',
};
