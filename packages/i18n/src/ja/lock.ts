import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const jaLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMateはロック中です',
  'lock.loadError': 'SpendMateはアプリロックを読み取れませんでした。データは非表示のままです。',
  'lock.retry': 'もう一度試す',
  'lock.storageError': '保存できませんでした。もう一度試してください。',
  'lock.faceId': 'Face IDで解除',
  'lock.usePin': 'PINを使う',
  'lock.useFaceId': 'Face IDを使う',
  'lock.pinTitle': 'PINを入力',
  'lock.pinWrong': 'PINが違います。もう一度お試しください。',
  'lock.pinWait': '試行回数が多すぎます。{seconds}秒お待ちください。',
  'lock.settingsRow': 'アプリロック',
  'lock.settingsSub': 'アプリを開くときにFace IDまたはPIN',
  'lock.setPinTitle': '4桁のPINを設定',
  'lock.confirmPinTitle': 'PINをもう一度入力',
  'lock.pinMismatch': 'PINが一致しません。最初からやり直してください。',
  'lock.changePin': 'PINを変更',
  'lock.authPrompt': 'SpendMateのロックを解除',
  'lock.authEnablePrompt': 'アプリロックをオンにする確認',
  'lock.authDisablePrompt': 'アプリロックをオフにする確認',
  'lock.fallback': 'デバイスのパスコードを使う',
  'lock.enabledToast': 'アプリロックがオンになりました',
  'lock.disabledToast': 'アプリロックがオフになりました',
  'lock.pinChangedToast': 'PINを変更しました',
};
