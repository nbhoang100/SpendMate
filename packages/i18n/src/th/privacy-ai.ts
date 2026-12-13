import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

// Plain and reassuring: this is a privacy choice, so no jokes. Settings is การตั้งค่า, as on the iPhone.
export const thPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'บนเซิร์ฟเวอร์ของเรา กับ Claude',
  'privacy.ai.server.text':
    'คำตอบคมที่สุด และฟังภาษาเวียดนามได้แม่น มีแค่คำถามหรือข้อมูลไม่กี่อย่างที่ออกจากโทรศัพท์ ไม่เคยส่งรายการใช้จ่ายของคุณ',
  'privacy.ai.server.tag': 'แนะนำ',
  'privacy.ai.device.title': 'บน iPhone เครื่องนี้เท่านั้น',
  'privacy.ai.device.text': 'ไม่มีอะไรด้าน AI ออกจากโทรศัพท์ ดาวน์โหลดโมเดลครั้งเดียวผ่าน Wi‑Fi',
  'privacy.ai.device.unavailable': 'iPhone เครื่องนี้มีหน่วยความจำไม่พอสำหรับโมเดลของตัวเอง',
};
