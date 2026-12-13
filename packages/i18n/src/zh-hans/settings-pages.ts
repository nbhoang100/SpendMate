import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const zhHansSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "应用更新",
  'update.check': "检查更新",
  'update.checking': "正在检查…",
  'update.installed': "当前版本",
  'update.latest': "最新版本",
  'update.size': "下载大小",
  'update.whatsNew': "更新内容",
  'update.current': "SpendMate 已是最新版本。",
  'update.failed': "无法检查或打开更新，请重试。",
  'settings.group.savings': "储蓄",
  'settings.group.jars': "储蓄罐",
  'settings.group.newYear': "新年储蓄罐",
  'settings.group.utilities': "实用工具",
  'settings.group.spendmateUtilities': "SpendMate 实用工具",
  'settings.group.security': "数据与安全",
  'settings.group.privacySecurity': "隐私与安全",
  'settings.group.data': "数据",
};
