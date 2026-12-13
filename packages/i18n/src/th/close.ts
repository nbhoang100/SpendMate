import type { Entry } from '../catalogue-types';
import type { enClose } from '../en-close';

// Swipe words follow the glossary (เก็บไว้ / แก้ไข / ไม่ใช่ของฉัน); the receipt's notes stay soft and small.
export const thClose: { readonly [Key in keyof typeof enClose]: Entry } = {
  'close.card.fromQr': 'จ่ายด้วย QR · ยังไม่ได้บอกว่าสำเร็จไหม',
  'close.bill.thisMonth': 'แค่เดือนนี้',
  'close.bill.fromNow': 'ต่อไปเลย',
};
