import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const koSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "앱 업데이트",
  'update.check': "업데이트 확인",
  'update.checking': "확인 중…",
  'update.installed': "현재 버전",
  'update.latest': "새 버전",
  'update.size': "다운로드 크기",
  'update.whatsNew': "새로운 기능",
  'update.current': "SpendMate가 최신 버전입니다.",
  'update.failed': "업데이트를 확인하거나 열 수 없습니다. 다시 시도하세요.",
  'settings.group.savings': "저축",
  'settings.group.jars': "저축 통장",
  'settings.group.newYear': "새해 저축",
  'settings.group.utilities': "편의 기능",
  'settings.group.spendmateUtilities': "SpendMate 편의 기능",
  'settings.group.security': "데이터 및 보안",
  'settings.group.privacySecurity': "개인정보 보호 및 보안",
  'settings.group.data': "데이터",
};
