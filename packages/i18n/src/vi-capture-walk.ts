import type { Entry } from './catalogue-types';
import type { enCaptureWalk } from './en-capture-walk';

/** The labels inside the pictured screens are the Vietnamese iOS and Gmail ones. */
export const viCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': 'Bước {step}/{total}',
  'capture.walk.next': 'Tiếp',
  'capture.walk.back': 'Lùi lại',
  'capture.walk.again': 'Xem lại từ đầu',

  'capture.walk.wallet.s1Title': 'Thêm phím tắt của 6pm',
  'capture.walk.wallet.s1Body':
    'Chạm “Thêm phím tắt 6pm”, rồi Thêm phím tắt. Nó tên là “Log to 6pm”.',
  'capture.walk.wallet.s2Title': 'Mở Tự động hóa và chạm +',
  'capture.walk.wallet.s2Body':
    'Trong Phím tắt, chạm Thư viện, rồi Tự động hóa, rồi +. Nếu thấy “Mô tả phím tắt”, chạm Sửa.',
  'capture.walk.wallet.s3Title': 'Thêm bộ kích hoạt Ví',
  'capture.walk.wallet.s3Body':
    'Ở bảng phía dưới, chạm Tự động hóa rồi chạm Ví. Thẻ “Khi Bất kỳ thẻ nào được chạm vào” sẽ hiện ra.',
  'capture.walk.wallet.s4Title': 'Chạy “Log to 6pm”',
  'capture.walk.wallet.s4Body':
    'Chạm Tìm kiếm, gõ “Chạy phím tắt” rồi chạm vào nó. Sau đó chạm Phím tắt và chọn “Log to 6pm”.',
  'capture.walk.wallet.s5Title': 'Tắt Hiển thị khi chạy, rồi quay lại',
  'capture.walk.wallet.s5Body':
    'Để Tự động hóa bật. Quay lại là đã lưu. Muốn chỉ bắt vài thẻ, chạm Bất kỳ thẻ nào và chọn thẻ.',
  'capture.walk.wallet.s6Title': 'Thử ngay',
  'capture.walk.wallet.s6Body':
    'Trả một món bằng Apple Pay trên iPhone này, rồi mở 6pm. Lần chạm đã nằm trong Inbox.',
  'capture.walk.wallet.mistake1':
    'Tạo phím tắt mà không có thẻ “Khi Bất kỳ thẻ nào được chạm vào” ở trên cùng. Nó chỉ chạy khi bạn tự bấm.',
  'capture.walk.wallet.mistake2':
    'Để Chạy phím tắt mà chưa chọn phím tắt. Chạm Phím tắt và chọn “Log to 6pm”, không thì chẳng ghi được gì.',
  'capture.walk.wallet.mistake3':
    'Để bật Hiển thị khi chạy. Mỗi lần chạm sẽ dừng lại hiện một thẻ thay vì ghi lặng lẽ.',
  'capture.walk.wallet.olderTitle': 'Trên iOS 26',
  'capture.walk.wallet.older1': 'Trong Phím tắt, mở tab Tự động hóa và chạm +.',
  'capture.walk.wallet.older2': 'Chạm Ví, chọn thẻ, chọn Chạy ngay lập tức, rồi Tiếp.',
  'capture.walk.wallet.older3': 'Chọn “Log to 6pm” trong danh sách phím tắt, rồi Xong.',
  'capture.walk.wallet.handTitle': 'Muốn tự làm lấy?',
  'capture.walk.wallet.hand1':
    'Thay vì Chạy phím tắt, thêm “Ghi vào 6pm” và tắt Hiển thị khi chạy.',
  'capture.walk.wallet.hand2':
    'Đặt Số tiền là Giao dịch › Số lượng, và Ở đâu là Giao dịch › Điểm bán hàng.',

  'capture.walk.share.s1Title': 'Mở biên lai trong app ngân hàng',
  'capture.walk.share.s1Body':
    'Màn hình sau khi chuyển khoản, hoặc một giao dịch cũ. Chạm Chia sẻ.',
  'capture.walk.share.s2Title': 'Chạm SpendMate',
  'capture.walk.share.s2Body':
    'Chưa thấy thì vuốt hàng ứng dụng. Bạn cũng chia sẻ được một hay nhiều ảnh biên lai.',
  'capture.walk.share.s3Title': 'Xem lại và xác nhận',
  'capture.walk.share.s3Body':
    'Mình đọc số tiền và người nhận. Xác nhận là khoản chi nằm trong Inbox.',
  'capture.walk.share.inInbox': 'Đã vào Inbox',

  'capture.walk.bank.done': 'Chuyển khoản thành công',
  'capture.walk.bank.from': 'Từ',
  'capture.walk.bank.yourBank': 'Ngân hàng của bạn',
  'capture.walk.bank.share': 'Chia sẻ',
  'capture.walk.bank.home': 'Trang chủ',

  'capture.walk.test.paid': 'Xong',
  'capture.walk.test.inbox': 'Inbox',
  'capture.walk.test.row': 'Apple Pay · chờ duyệt',

  'capture.walk.ios.library': 'Thư viện',
  'capture.walk.ios.allShortcuts': 'Tất cả phím tắt',
  'capture.walk.ios.shareSheet': 'Bảng chia sẻ',
  'capture.walk.ios.gallery': 'Bộ sưu tập',
  'capture.walk.ios.automation': 'Tự động hóa',
  'capture.walk.ios.apps': 'Ứng dụng',
  'capture.walk.ios.edit': 'Sửa',
  'capture.walk.ios.noAutomations': 'Không có mục tự động hóa',
  'capture.walk.ios.noAutomationsSub': 'Làm cho các phím tắt chạy tự động.',
  'capture.walk.ios.newShortcut': 'Phím tắt mới',
  'capture.walk.ios.describe': 'Mô tả phím tắt',
  'capture.walk.ios.addActions': 'Thêm các tác vụ ở bên dưới để tạo một phím tắt.',
  'capture.walk.ios.search': 'Tìm kiếm',
  'capture.walk.ios.scripting': 'Soạn tập lệnh',
  'capture.walk.ios.sendMessage': 'Gửi tin nhắn',
  'capture.walk.ios.openApp': 'Mở ứng dụng',
  'capture.walk.ios.playMusic': 'Phát nhạc',
  'capture.walk.ios.app': 'Ứng dụng',
  'capture.walk.ios.appEx': '“Khi mở hoặc đóng ứng dụng Thời tiết”',
  'capture.walk.ios.wallet': 'Ví',
  'capture.walk.ios.walletEx': '“Khi tôi chạm vào một thẻ hoặc vé trong Ví”',
  'capture.walk.ios.screenshot': 'Ảnh màn hình',
  'capture.walk.ios.screenshotEx': '“Khi ảnh màn hình được lưu”',
  'capture.walk.ios.when': 'Khi',
  'capture.walk.ios.isTapped': 'được chạm vào',
  'capture.walk.ios.anyCard': 'Bất kỳ thẻ nào',
  'capture.walk.ios.showWhenRun': 'Hiển thị khi chạy',
  'capture.walk.ios.addShortcut': 'Thêm phím tắt',
  'capture.walk.ios.dontAdd': 'Không thêm',
  'capture.walk.ios.runShortcut': 'Chạy phím tắt',
  'capture.walk.ios.run': 'Chạy',
  'capture.walk.ios.shortcut': 'Phím tắt',
  'capture.walk.ios.shortcutA': 'Giờ về nhà',
  'capture.walk.ios.shortcutB': 'Hẹn giờ giặt đồ',
  'capture.walk.ios.personal': 'Cá nhân',
  'capture.walk.ios.walletSummary': 'Khi tôi chạm vào một thẻ thanh toán hoặc thẻ Ví',
  'capture.walk.ios.messages': 'Tin nhắn',
  'capture.walk.ios.mail': 'Mail',
  'capture.walk.ios.image': 'Hình ảnh',
  'capture.walk.ios.copy': 'Sao chép',
  'capture.walk.ios.saveImage': 'Lưu hình ảnh',
};
