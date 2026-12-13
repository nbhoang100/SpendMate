import type { Entry } from './catalogue-types';
import type { enSettingsPages } from './en-settings-pages';

export const viSettingsPages: { readonly [Key in keyof typeof enSettingsPages]: Entry } = {
  'update.section': "Cập nhật ứng dụng",
  'update.check': "Kiểm tra cập nhật",
  'update.checking': "Đang kiểm tra…",
  'update.installed': "Phiên bản hiện tại",
  'update.latest': "Phiên bản mới",
  'update.size': "Dung lượng",
  'update.whatsNew': "Có gì mới?",
  'update.current': "SpendMate đã là phiên bản mới nhất.",
  'update.failed': "Không thể kiểm tra hoặc mở bản cập nhật. Hãy thử lại.",
  'settings.group.savings': "Tiết kiệm",
  'settings.group.jars': "Hũ tiết kiệm",
  'settings.group.newYear': "Hũ Tết",
  'settings.group.utilities': "Tiện ích",
  'settings.group.spendmateUtilities': "Tiện ích SpendMate",
  'settings.group.security': "Dữ liệu và bảo mật",
  'settings.group.privacySecurity': "Quyền riêng tư và bảo mật",
  'settings.group.data': "Dữ liệu",
};
