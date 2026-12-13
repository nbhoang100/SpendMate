import type { Entry } from '../catalogue-types';
import type { enTogether } from '../en-together';

// The feature is งบด้วยกัน and a shared jar is a โหลร่วม. Sign in with Apple uses Apple's own
// Thai name, ลงชื่อเข้าด้วย Apple.
export const thTogether: { readonly [Key in keyof typeof enTogether]: Entry } = {};
