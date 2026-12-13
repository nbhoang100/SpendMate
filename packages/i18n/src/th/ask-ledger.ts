import type { Entry } from '../catalogue-types';
import type { enAskLedger } from '../en-ask-ledger';

// `{range}` and `{against}` are time phrases that stand on their own after an amount, so each
// `ask.range.*` reads as a complete phrase (วันนี้, สัปดาห์ที่แล้ว, ตั้งแต่วันเงินเดือนออก).
export const thAskLedger: { readonly [Key in keyof typeof enAskLedger]: Entry } = {};
