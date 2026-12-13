import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const thSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "อัปเดตแอป",
  'update.check': "ตรวจสอบการอัปเดต",
  'update.checking': "กำลังตรวจสอบ…",
  'update.installed': "เวอร์ชันปัจจุบัน",
  'update.latest': "เวอร์ชันใหม่",
  'update.size': "ขนาดดาวน์โหลด",
  'update.whatsNew': "มีอะไรใหม่",
  'update.current': "SpendMate เป็นเวอร์ชันล่าสุดแล้ว",
  'update.failed': "ไม่สามารถตรวจสอบหรือเปิดการอัปเดตได้ โปรดลองอีกครั้ง",
  'settings.group.savings': "เงินออม",
  'settings.group.jars': "กระปุกออมเงิน",
  'settings.group.newYear': "กระปุกเงินปีใหม่",
  'settings.group.utilities': "เครื่องมือ",
  'settings.group.spendmateUtilities': "เครื่องมือ SpendMate",
  'settings.group.security': "ข้อมูลและความปลอดภัย",
  'settings.group.privacySecurity': "ความเป็นส่วนตัวและความปลอดภัย",
  'settings.group.data': "ข้อมูล",
};
