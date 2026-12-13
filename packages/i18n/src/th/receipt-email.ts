import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

// Forwarding is การส่งต่อ, the word Gmail and Outlook use in Thai.
export const thReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': 'คัดลอกที่อยู่',
  'receiptEmail.share': 'แชร์ที่อยู่ SpendMate ของคุณ',
  'receiptEmail.offline': 'ที่อยู่ของคุณจะแสดงเมื่อออนไลน์',
  'receiptEmail.from': 'จาก {address}',
  'receiptEmail.deviceMode': 'ปิดอยู่ขณะที่ AI ทำงานบน iPhone เครื่องนี้',
  'receiptEmail.deviceMode.body':
    'อีเมลใบเสร็จต้องให้เซิร์ฟเวอร์ของเราอ่านเมลของคุณ จึงปิดไว้ขณะที่ SpendMate ให้ AI ทำงานบน iPhone เครื่องนี้ แชร์หรือสแกนใบเสร็จแทนได้',
};
