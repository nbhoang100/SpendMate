import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const koLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate가 잠겨 있어요',
  'lock.loadError': 'SpendMate가 앱 잠금을 읽지 못했습니다. 데이터는 계속 숨겨져 있습니다.',
  'lock.retry': '다시 시도',
  'lock.storageError': '저장하지 못했습니다. 다시 시도하세요.',
  'lock.faceId': 'Face ID로 잠금 해제',
  'lock.usePin': 'PIN 사용',
  'lock.useFaceId': 'Face ID 사용',
  'lock.pinTitle': 'PIN 입력',
  'lock.pinWrong': 'PIN이 틀렸어요. 다시 시도해 주세요.',
  'lock.pinWait': '시도가 너무 많아요. {seconds}초 기다려 주세요.',
  'lock.settingsRow': '앱 잠금',
  'lock.settingsSub': '앱을 열 때 Face ID 또는 PIN',
  'lock.setPinTitle': '4자리 PIN 설정',
  'lock.confirmPinTitle': 'PIN 다시 입력',
  'lock.pinMismatch': 'PIN이 일치하지 않아요. 처음부터 다시 해 주세요.',
  'lock.changePin': 'PIN 변경',
  'lock.authPrompt': 'SpendMate 잠금 해제',
  'lock.authEnablePrompt': '앱 잠금 켜기 확인',
  'lock.authDisablePrompt': '앱 잠금 끄기 확인',
  'lock.fallback': '기기 암호 사용',
  'lock.enabledToast': '앱 잠금이 켜졌어요',
  'lock.disabledToast': '앱 잠금이 꺼졌어요',
  'lock.pinChangedToast': 'PIN이 변경됐어요',
};
