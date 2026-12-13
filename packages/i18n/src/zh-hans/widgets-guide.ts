import type { Entry } from '../catalogue-types';
import type { enWidgetsGuide } from '../en-widgets-guide';

// Steps use iOS's own Chinese labels in “ ” (编辑, 添加小组件, 自定, 添加控制, 操作按钮, 实时活动).
export const zhHansWidgetsGuide: { readonly [Key in keyof typeof enWidgetsGuide]: Entry } = {};
