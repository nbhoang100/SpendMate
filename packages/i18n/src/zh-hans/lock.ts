import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const zhHansLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate 已锁定',
  'lock.loadError': 'SpendMate 无法读取应用锁。你的数据仍处于隐藏状态。',
  'lock.retry': '重试',
  'lock.storageError': '无法保存，请重试。',
  'lock.faceId': '用 Face ID 解锁',
  'lock.usePin': '使用 PIN',
  'lock.useFaceId': '使用 Face ID',
  'lock.pinTitle': '输入 PIN',
  'lock.pinWrong': 'PIN 不正确，请重试。',
  'lock.pinWait': '尝试次数过多，请等待 {seconds} 秒。',
  'lock.settingsRow': '应用锁',
  'lock.settingsSub': '打开应用时用 Face ID 或 PIN',
  'lock.setPinTitle': '设置 4 位 PIN',
  'lock.confirmPinTitle': '再次输入 PIN',
  'lock.pinMismatch': '两次 PIN 不一致，请重新开始。',
  'lock.changePin': '更改 PIN',
  'lock.authPrompt': '解锁 SpendMate',
  'lock.authEnablePrompt': '确认开启应用锁',
  'lock.authDisablePrompt': '确认关闭应用锁',
  'lock.fallback': '使用设备密码',
  'lock.enabledToast': '应用锁已开启',
  'lock.disabledToast': '应用锁已关闭',
  'lock.pinChangedToast': 'PIN 已更改',
};
