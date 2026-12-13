import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps use the names the iPhone shows in Thai (แก้ไข, เพิ่มวิดเจ็ต, กำหนดเอง, เพิ่มตัวควบคุม, ปุ่มการทำงาน).
// The Siri phrase stays in English: it is the phrase 6pm registers with Siri.
export const thWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
