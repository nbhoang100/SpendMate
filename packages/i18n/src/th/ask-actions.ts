import type { Entry } from '../catalogue-types';
import type { enAskActions } from '../en-ask-actions';

// The how-to answers use the glossary's words (ยอดรายวัน, โหล, ตัวคุณในอนาคต, เพิ่มด่วน, แผน).
// Quick add's examples stay Vietnamese, as the English keeps them: they are what the parser reads.
export const thAskActions: { readonly [Key in keyof typeof enAskActions]: Entry } = {};
