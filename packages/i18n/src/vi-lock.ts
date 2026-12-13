import type { Entry } from './catalogue-types';
import type { enLock } from './en-lock';

export const viLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate đang khoá',
  'lock.loadError': 'SpendMate không đọc được khoá app. Dữ liệu vẫn được ẩn.',
  'lock.retry': 'Thử lại',
  'lock.storageError': 'Không lưu được. Thử lại nhé.',
  'lock.faceId': 'Mở bằng Face ID',
  'lock.usePin': 'Dùng mã PIN',
  'lock.useFaceId': 'Dùng Face ID',
  'lock.pinTitle': 'Nhập mã PIN',
  'lock.pinWrong': 'Mã PIN chưa đúng. Thử lại nhé.',
  'lock.pinWait': 'Nhập sai nhiều lần. Chờ {seconds} giây nhé.',
  'lock.settingsRow': 'Khoá app',
  'lock.settingsSub': 'Face ID hoặc mã PIN khi mở app',
  'lock.setPinTitle': 'Đặt mã PIN 4 số',
  'lock.confirmPinTitle': 'Nhập lại mã PIN',
  'lock.pinMismatch': 'Hai mã PIN chưa khớp. Nhập lại từ đầu nhé.',
  'lock.changePin': 'Đổi mã PIN',
  'lock.authPrompt': 'Mở khoá SpendMate',
  'lock.authEnablePrompt': 'Xác nhận bật khoá app',
  'lock.authDisablePrompt': 'Xác nhận tắt khoá app',
  'lock.fallback': 'Dùng mật khẩu máy',
  'lock.enabledToast': 'Đã bật khoá app',
  'lock.disabledToast': 'Đã tắt khoá app',
  'lock.pinChangedToast': 'Đã đổi mã PIN',
};
