import type { Entry } from '../catalogue-types';
import type { enBackup } from '../en-backup';

// {when} is one of the backup.ago lines (방금, 3분 전), so it reads before a verb. The keychain is
// "iCloud 키체인", as the Korean iPhone names it.
export const koBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': '백업',

  'backup.tooLarge':
    '지난 백업은 너무 커서 보내지 못했어요. 모든 기록은 이 iPhone에 그대로 있어요.',
  'backup.empty': '아직 백업할 게 없어요. 지출을 먼저 추가한 뒤 다시 오세요.',

  'backup.deletePending':
    'SpendMate이 온라인이 되면 바로 백업이 삭제돼요. 그동안은 아무것도 보내지 않아요.',

  'backup.restore.working': '복원 중…',
  'backup.restore.unsupported':
    '더 새로운 버전의 SpendMate으로 만든 백업이에요. 앱을 업데이트한 뒤 복원하세요.',
  'backup.restore.wrongKey': '이 iPhone에 있는 키로는 이 백업을 열 수 없어요.',
  'backup.restore.damaged': '손상된 백업이라 복원할 수 없어요.',

  'backup.error.network': 'SpendMate에 연결하지 못했어요. 잠시 후 다시 시도하세요.',
  'backup.error.keychain':
    'iCloud 키체인에 키를 저장하지 못해서 백업하지 않았어요. iOS 설정에서 켜져 있는지 확인하세요.',
  'backup.error.tooLarge':
    '백업이 너무 커서 보낼 수 없어요. 모든 기록은 이 iPhone에 그대로 있어요.',
  'backup.retry': '다시 시도',
  'backup.error.generic': '잘 안 됐어요. 다시 시도하세요.',

  'backup.local.subtitle': '직접 보관하는 암호화된 파일',
  'backup.local.chip': '파일',
  'backup.local.newChip': '새 기능',
  'backup.local.rowSub': '암호화된 파일 · 서버 없음',
  'backup.local.lastTitle': '최근 백업',
  'backup.local.lastNone': '아직 백업 파일이 없어요',
  'backup.local.lastNoneSub': '파일을 내보내 안전한 곳에 보관하세요.',
  'backup.local.encryptedChip': '암호화됨 · 로컬 파일',
  'backup.local.export': '백업 파일 내보내기',
  'backup.local.exporting': '백업 파일을 만드는 중…',
  'backup.local.restore': '파일에서 복원',
  'backup.local.opening': '파일을 여는 중…',
  'backup.local.restoreNote':
    '최대 40 MB의 SpendMate 백업 파일을 고르세요. 확인하기 전까지는 아무것도 바뀌지 않아요.',
  'backup.local.noteTitle': '로컬 파일만, 서버 없음',
  'backup.local.noteBody':
    '파일은 암호화돼 있어요. 키는 iCloud 키체인에 남아 있어, 같은 Apple ID로 로그인하고 iCloud 키체인이 켜진 iPhone에서 복원할 수 있어요.',
  'backup.local.confirmTitle': '이 백업을 복원할까요?',
  'backup.local.confirmBody': '현재 데이터가 이 백업으로 교체돼요. 되돌릴 수 없어요.',
  'backup.local.fileCreatedLabel': '만든 날짜',
  'backup.local.fileExpensesLabel': '지출',
  'backup.local.fileExpenses': { other: '지출 {count}건' },
  'backup.local.fileSizeLabel': '파일 크기',
  'backup.local.fileNameLabel': '파일',
  'backup.local.restoreButton': '복원',
  'backup.local.exportDone': '백업 파일을 만들었어요. 안전한 곳에 보관하세요.',
  'backup.local.restoreDone': '백업을 복원했어요.',
  'backup.local.openingRestore': '백업 파일에서 복원',
  'backup.local.error.notBackup':
    'SpendMate 백업 파일이 아니에요. SpendMate에서 내보낸 파일을 고르세요.',
  'backup.local.error.tooLargeFile':
    '파일이 너무 커요. 백업 파일은 최대 40 MB이며, 기록이 아주 많으면 파일 하나에 들어가지 않을 수 있어요.',

  'companion.backupDone.soft': '백업 완료. 하루하루가 안전하게 담겼어요.',
  'companion.backupDone.cheeky': '백업 완료. 최악의 화요일까지 이제 안전해.',
  'companion.backupDone.roast': '백업 완료. 네 흑역사도 이제 클라우드에 영원히.',
  'companion.backupDone.plain': '백업을 완료했어요.',
  'companion.backupRestored.soft': '다시 와 줘서 반가워요. 전부 그대로 있어요.',
  'companion.backupRestored.cheeky': '클라우드에서 귀환. 빠진 거 하나 없어.',
  'companion.backupRestored.roast': '복원 완료. 폰은 이제 그만 잃어버리자.',
  'companion.backupRestored.plain': '백업을 복원했어요.',
};
