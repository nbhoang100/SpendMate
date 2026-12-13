import type { Entry } from '../catalogue-types';
import type { enLock } from '../en-lock';

export const thLock: { readonly [Key in keyof typeof enLock]: Entry } = {
  'lock.title': 'SpendMate ถูกล็อกอยู่',
  'lock.loadError': 'SpendMate อ่านการล็อกแอปไม่ได้ ข้อมูลของคุณยังคงถูกซ่อนอยู่',
  'lock.retry': 'ลองอีกครั้ง',
  'lock.storageError': 'บันทึกไม่ได้ ลองอีกครั้ง',
  'lock.faceId': 'ปลดล็อกด้วย Face ID',
  'lock.usePin': 'ใช้ PIN',
  'lock.useFaceId': 'ใช้ Face ID',
  'lock.pinTitle': 'ใส่ PIN ของคุณ',
  'lock.pinWrong': 'PIN ไม่ถูกต้อง ลองอีกครั้ง',
  'lock.pinWait': 'ลองหลายครั้งเกินไป รอ {seconds} วินาที',
  'lock.settingsRow': 'ล็อกแอป',
  'lock.settingsSub': 'Face ID หรือ PIN เมื่อเปิดแอป',
  'lock.setPinTitle': 'ตั้ง PIN 4 หลัก',
  'lock.confirmPinTitle': 'ใส่ PIN อีกครั้ง',
  'lock.pinMismatch': 'PIN ไม่ตรงกัน เริ่มใหม่นะ',
  'lock.changePin': 'เปลี่ยน PIN',
  'lock.authPrompt': 'ปลดล็อก SpendMate',
  'lock.authEnablePrompt': 'ยืนยันเพื่อเปิดการล็อกแอป',
  'lock.authDisablePrompt': 'ยืนยันเพื่อปิดการล็อกแอป',
  'lock.fallback': 'ใช้รหัสผ่านเครื่อง',
  'lock.enabledToast': 'เปิดการล็อกแอปแล้ว',
  'lock.disabledToast': 'ปิดการล็อกแอปแล้ว',
  'lock.pinChangedToast': 'เปลี่ยน PIN แล้ว',
};
