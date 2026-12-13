import type { Entry } from './catalogue-types';
import type { enFirstCatch } from './en-first-catch';

// A Shortcut is a "phím tắt"; a receipt is a "biên lai"; a catch is "bắt được" (see vi-intents.ts).
export const viFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'Số {no}',
  'firstCatch.slip.stamp': 'ĐÃ BẮT',
  'firstCatch.slip.toYourself': 'Cho chính bạn',
  'firstCatch.slip.moneyIn': 'Tiền vào',
  'firstCatch.slip.note.alert': 'Đọc từ thông báo của {bank}',
  'firstCatch.slip.note.alertPlain': 'Đọc từ thông báo ngân hàng',
  'firstCatch.slip.note.shared': 'Đọc từ biên lai bạn chia sẻ, ngay trên máy',
  'firstCatch.slip.note.applePay': 'Bắt từ một lần chạm Wallet qua Phím tắt',
  'firstCatch.slip.note.email': 'Đọc từ email bạn chuyển tiếp',
  'firstCatch.slip.note.qr': 'Đọc từ mã bạn quét',
  'firstCatch.slip.notCounted': '{note} · không tính',
  'firstCatch.fix.access': 'Xem quyền truy cập',
  'companion.firstCatch.soft': 'Từ giờ khoản nào cũng về như vậy. Sáu giờ bạn chỉ cần gật đầu.',
  'companion.firstCatch.cheeky': 'Xong một khoản. Mấy khoản sau tự về. Sáu giờ gật đầu là được.',
  'companion.firstCatch.roast': 'Thấy chưa? Khỏi động tay. Sáu giờ gật đầu thôi, dễ mà.',
  'companion.firstCatch.plain': 'Đã bắt được. Các khoản sau cũng về như vậy.',
  'companion.firstCatchWaiting.soft': 'Mình chưa thấy gì cả. Cho mình xem với?',
  'companion.firstCatchWaiting.cheeky': 'Chưa có gì tới tay mình. Cho mình xem với?',
  'companion.firstCatchWaiting.roast': 'Mình đang canh một hộp thư trống trơn. Cho mình xem với?',
  'companion.firstCatchWaiting.plain': 'Chưa bắt được khoản nào.',

  'testAlert.send': 'Gửi thử một thông báo',
  'testAlert.sent': 'Đã gửi. Đang chờ nó về…',
  'testAlert.works': 'Chạy rồi. Thông báo ngân hàng thật cũng sẽ về như vậy.',
  'testAlert.nothing': 'Chưa thấy gì. Kiểm tra xem SpendMate còn quyền truy cập thông báo không.',
  'testAlert.nothingShortcut':
    'Chưa thấy gì. Trong Phím tắt, kiểm tra xem tự động hóa đã bật chưa và SpendMate có trong danh sách ứng dụng không.',
  'testAlert.blocked': 'SpendMate chưa được phép gửi thông báo nên chưa gửi thử được.',
  'testAlert.failed': 'Chưa gửi thử được. Thử lại lần nữa nhé.',
  'testAlert.retry': 'Gửi lại',
  'testAlert.notice.title': 'SpendMate · thông báo thử',
  'testAlert.notice.body': 'Thử: đã thanh toán {amount}. Đây không phải giao dịch thật.',
  'testAlert.channel': 'Thông báo thử',
  'testAlert.slip.note': 'Chỉ là thử, không phải thanh toán. Không có gì được ghi thêm.',
  'testAlert.firstTry':
    'Chưa thấy gì. iPhone đôi khi lỡ lần thử đầu sau khi cài hoặc cập nhật, gửi lại nhé.',
  'testAlert.stillNothing':
    'Vẫn chưa có? Trong Phím tắt, kiểm tra Tự động hóa đã bật và SpendMate có trong danh sách ứng dụng.',
};
