import type { Entry } from './catalogue-types';
import type { enOnboarding } from './en-onboarding';

// Same voice as the companion: "mình" for 6pm, "bạn" for you. The close is "chốt ngày"; Future
// you is "bạn của tương lai"; money in is "tiền vào".
export const viOnboarding: { readonly [Key in keyof typeof enOnboarding]: Entry } = {
  'onboarding.back': 'Quay lại',
  'onboarding.continue': 'Tiếp tục',

  

  'onboarding.income.sub': 'Mỗi tháng nhận về khoảng bao nhiêu, sau thuế. Xoay để chỉnh.',
  'onboarding.income.daily': 'Khoảng {amount} mỗi ngày, chưa trừ hoá đơn',
  'onboarding.income.currency': 'Đang tính bằng {currency} · Đổi',
  'onboarding.income.hundredMillions': 'Trăm triệu đồng',
  'onboarding.income.millions': 'Triệu đồng',
  'onboarding.income.hundreds': 'Trăm nghìn',
  'onboarding.wheel.unit': 'Mỗi nấc {amount}',
  'onboarding.wheel.drag': 'Kéo bánh xe',
  'onboarding.wheel.tap': 'Chạm vào số',
  'onboarding.wheel.type': 'Nhập số tiền',
  'onboarding.payday.title': 'Ngày lương',
  'onboarding.payday.lastDay': 'Cuối tháng',
  'onboarding.payday.varies': 'Không cố định',
  'onboarding.payday.paidOnDay': 'Nhận lương ngày {day} hằng tháng',
  'onboarding.payday.lastDayNote': 'Ngày cuối cùng của mỗi tháng.',
  'onboarding.payday.variesNote':
    'Làm tự do hay theo ca? Số ở trên được tính là thu nhập ước chừng mỗi tháng. Sửa lúc nào cũng được.',
  'onboarding.day.one': '{n}',
  'onboarding.day.two': '{n}',
  'onboarding.day.few': '{n}',
  'onboarding.day.other': '{n}',

  'onboarding.bills.rent.name': 'Tiền nhà',
  'onboarding.bills.power.name': 'Điện nước',
  'onboarding.bills.phone.name': 'Điện thoại & mạng',
  'onboarding.bills.millions': 'Triệu',
  'onboarding.bills.hundreds': 'Trăm nghìn',
  'onboarding.bills.tens': 'Chục nghìn',

  'onboarding.wallets.cash': 'Tiền mặt',

  'reminder.close.six': 'Sáu giờ rồi. Chốt ngày thôi.',
  'reminder.close.at': '{time} rồi. Chốt ngày thôi.',

  'onboarding.reveal.sincePayday': 'Từ ngày lương {date}, đã tiêu khoảng {amount}',
  'onboarding.reveal.sincePaydayEdit': 'Sửa số đã tiêu từ ngày lương',
  'onboarding.reveal.sincePaydayHint': 'Không tính hoá đơn. Khoảng chừng là được.',
  'onboarding.reveal.sincePaydayDone': 'Xong',
  'onboarding.reveal.futureAtPayday': 'Để dành cho bạn của tương lai từ ngày lương',
  'onboarding.reveal.futureAtPaydayNote':
    'Tháng này đã tiêu hết rồi. Bạn của tương lai bắt đầu từ {date}.',

  'onboarding.category.food': 'Ăn uống',
  'onboarding.category.drinks': 'Đồ uống',
  'onboarding.category.transport': 'Đi lại',
  'onboarding.category.groceries': 'Đi chợ',
  'onboarding.category.shopping': 'Mua sắm',
  'onboarding.category.fun': 'Giải trí',
  'onboarding.category.health': 'Sức khỏe',
  'onboarding.category.home': 'Nhà cửa',
  'onboarding.category.family': 'Gia đình',
  'onboarding.category.gifts': 'Quà tặng',
};
