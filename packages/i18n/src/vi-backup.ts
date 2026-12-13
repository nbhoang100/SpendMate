import type { Entry } from './catalogue-types';
import type { enBackup } from './en-backup';

export const viBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': 'Sao lưu',

  'backup.tooLarge': 'Bản sao lưu gần nhất quá lớn nên chưa gửi được. Mọi thứ vẫn nằm trên iPhone.',
  'backup.empty': 'Chưa có gì để sao lưu. Thêm một khoản chi trước rồi quay lại nhé.',

  'backup.deletePending':
    'Bản sao lưu sẽ được xóa ngay khi SpendMate có mạng. Trong lúc đó sẽ không gửi thêm gì.',

  'backup.restore.working': 'Đang khôi phục…',
  'backup.restore.unsupported':
    'File sao lưu này do phiên bản SpendMate mới hơn tạo ra. Hãy cập nhật ứng dụng để khôi phục.',
  'backup.restore.wrongKey':
    'iPhone này không có khóa của file sao lưu. Hãy khôi phục trên iPhone cùng Apple ID và đã bật Chuỗi khóa iCloud.',
  'backup.restore.damaged': 'File sao lưu bị hỏng nên không thể khôi phục.',

  'backup.error.network': 'Không kết nối được 6pm. Thử lại sau giây lát nhé.',
  'backup.error.keychain':
    'Chuỗi khóa iCloud không lưu được khóa nên chưa tạo file sao lưu. Kiểm tra xem nó đã bật trong Cài đặt iOS chưa.',
  'backup.error.tooLarge': 'Bản sao lưu này quá lớn cho một file. Mọi thứ vẫn nằm trên iPhone.',
  'backup.retry': 'Thử lại',
  'backup.error.generic': 'Chưa được. Thử lại nhé.',

  'backup.local.subtitle': 'File mã hoá do bạn tự giữ',
  'backup.local.chip': 'Tệp',
  'backup.local.newChip': 'Mới',
  'backup.local.rowSub': 'File mã hoá · không máy chủ',
  'backup.local.lastTitle': 'Bản sao lưu gần nhất',
  'backup.local.lastNone': 'Chưa có file sao lưu',
  'backup.local.lastNoneSub': 'Xuất một file rồi lưu ở nơi an toàn nhé.',
  'backup.local.encryptedChip': 'Đã mã hoá · file cục bộ',
  'backup.local.export': 'Xuất file sao lưu',
  'backup.local.exporting': 'Đang tạo file sao lưu…',
  'backup.local.restore': 'Khôi phục từ file',
  'backup.local.opening': 'Đang mở file…',
  'backup.local.restoreNote':
    'Chọn file sao lưu của SpendMate, tối đa 40 MB. Chưa có gì thay đổi cho tới khi bạn xác nhận.',
  'backup.local.noteTitle': 'Chỉ file cục bộ, không máy chủ',
  'backup.local.noteBody':
    'File đã được mã hoá. Khóa nằm trong Chuỗi khóa iCloud của bạn, nên khôi phục được trên các iPhone cùng Apple ID và đã bật Chuỗi khóa iCloud.',
  'backup.local.confirmTitle': 'Khôi phục bản sao lưu này?',
  'backup.local.confirmBody':
    'Dữ liệu hiện tại sẽ bị thay bằng bản sao lưu này. Không hoàn tác được.',
  'backup.local.fileCreatedLabel': 'Ngày tạo',
  'backup.local.fileExpensesLabel': 'Khoản chi',
  'backup.local.fileExpenses': { other: '{count} khoản chi' },
  'backup.local.fileSizeLabel': 'Dung lượng',
  'backup.local.fileNameLabel': 'Tên tệp',
  'backup.local.restoreButton': 'Khôi phục',
  'backup.local.exportDone': 'Đã tạo file sao lưu. Lưu file ở nơi an toàn nhé.',
  'backup.local.restoreDone': 'Đã khôi phục bản sao lưu.',
  'backup.local.openingRestore': 'Khôi phục từ file sao lưu',
  'backup.local.error.notBackup':
    'Đây không phải file sao lưu của SpendMate. Hãy chọn đúng file SpendMate đã xuất.',
  'backup.local.error.tooLargeFile':
    'File này quá lớn. File sao lưu tối đa 40 MB, và lịch sử quá lớn có thể không vừa trong một file.',

  'companion.backupDone.soft': 'Sao lưu xong rồi. Các ngày của bạn an toàn.',
  'companion.backupDone.cheeky': 'Sao lưu xong. Thứ Ba tệ nhất của bạn cũng an toàn rồi.',
  'companion.backupDone.roast': 'Sao lưu xong. Mấy lần lỡ tay của bạn nằm trên mây mãi mãi.',
  'companion.backupDone.plain': 'Sao lưu hoàn tất.',
  'companion.backupRestored.soft': 'Chào mừng bạn về. Mọi thứ đều ở đây.',
  'companion.backupRestored.cheeky': 'Từ đám mây về rồi. Không thiếu gì cả.',
  'companion.backupRestored.roast': 'Khôi phục rồi. Lần sau đừng làm mất điện thoại nữa nhé.',
  'companion.backupRestored.plain': 'Đã khôi phục bản sao lưu.',
};
