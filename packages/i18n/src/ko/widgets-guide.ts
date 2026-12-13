import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps use the names the iPhone shows in Korean (편집, 위젯 추가, 사용자화, 제어 항목 추가,
// 동작 버튼, 실시간 현황). Siri's phrase stays English, as Siri listens for it.
export const koWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
