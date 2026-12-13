import type { Entry } from '../catalogue-types';
import type { enSettingsPages } from '../en-settings-pages';

export const jaSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "アプリのアップデート",
  'update.check': "アップデートを確認",
  'update.checking': "確認中…",
  'update.installed': "現在のバージョン",
  'update.latest': "新しいバージョン",
  'update.size': "ダウンロードサイズ",
  'update.whatsNew': "新機能",
  'update.current': "SpendMateは最新です。",
  'update.failed': "アップデートを確認または開けませんでした。もう一度お試しください。",
  'settings.group.savings': "貯蓄",
  'settings.group.jars': "貯金箱",
  'settings.group.newYear': "新年の貯金箱",
  'settings.group.utilities': "便利機能",
  'settings.group.spendmateUtilities': "SpendMate の便利機能",
  'settings.group.security': "データとセキュリティ",
  'settings.group.privacySecurity': "プライバシーとセキュリティ",
  'settings.group.data': "データ",
};
