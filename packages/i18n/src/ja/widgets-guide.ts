import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// The steps use the button names the Japanese iPhone shows (編集, ウィジェットを追加, カスタマイズ).
export const jaWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
