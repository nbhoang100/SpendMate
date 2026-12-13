import type { Entry } from './catalogue-types';
import type { enNotifications } from './en-notifications';

export const viNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'Ngày lương',
  'notify.channel.capture': 'Bắt chi tiêu',
  'notify.channel.reminders': 'Nhắc bạn đã hẹn',

  'notify.payday.amounts.soft': 'Ngày lương. {jars} vào các hũ, {daily} mỗi ngày đến {date}.',
  'notify.payday.amounts.cheeky': 'Lương về! {jars} vào các hũ, {daily} mỗi ngày đến {date}.',
  'notify.payday.amounts.roast':
    'Ngày lương. {jars} cất đi trước khi kịp tiêu, {daily} mỗi ngày đến {date}.',
  'notify.payday.amounts.plain': 'Ngày lương. {jars} vào các hũ, {daily} mỗi ngày đến {date}.',
  'notify.payday.noJars': 'Ngày lương. {daily} mỗi ngày đến {date}.',
  'notify.payday.hidden': 'Ngày lương. Các hũ đã được bỏ tiền.',
  'notify.payday.hiddenNoJars': 'Ngày lương. Tháng mới bắt đầu.',

  'notify.firstCatch.amounts.soft': 'Bắt được khoản đầu tiên: {amount} · {name}. Chỉ vậy thôi.',
  'notify.firstCatch.amounts.cheeky': 'Bắt được khoản đầu tiên: {amount} · {name}. Dễ ha?',
  'notify.firstCatch.amounts.roast': 'Bắt được khoản đầu tiên: {amount} · {name}. Có đau đâu.',
  'notify.firstCatch.amounts.plain': 'Khoản đầu tiên: {amount} · {name}.',
  'notify.firstCatch.hidden': 'Bắt được khoản đầu tiên từ {name}. Chỉ vậy thôi.',
  'notify.firstCatch.noName': 'Bắt được khoản đầu tiên. Chỉ vậy thôi.',

  'notify.quiet.soft': '{count} ngày nay không có gì từ {way}. Phím tắt tự động còn bật không?',
  'notify.quiet.cheeky': '{count} ngày nay {way} im re. Bạn tiết kiệm, hay phím tắt bị tắt?',
  'notify.quiet.roast': '{count} ngày nay {way} im re. Hoặc bạn là thánh, hoặc phím tắt tắt rồi.',
  'notify.quiet.plain': '{count} ngày nay không có gì từ {way}. Kiểm tra phím tắt tự động.',
  'notify.quiet.yourAlerts': 'thông báo ngân hàng',

  'notify.owed.one.soft': '{name} còn nợ bạn {amount}. Lúc nào tiện thì nhắc nha.',
  'notify.owed.one.cheeky': '{name} còn nợ bạn {amount}. Nhắc nhẹ một cái?',
  'notify.owed.one.roast': '{name} còn nợ bạn {amount}. Tiền của bạn nhớ bạn đó.',
  'notify.owed.one.plain': '{name} còn nợ bạn {amount}.',
  'notify.owed.oneHidden': '{name} còn nợ bạn. Lúc nào tiện thì nhắc nha.',
  'notify.owed.noName': 'Còn {amount} người ta nợ bạn.',
  'notify.owed.noNameHidden': 'Có người còn nợ bạn. Lúc nào tiện thì nhắc nha.',
  'notify.owed.many': '{count} người còn nợ bạn {amount}.',
  'notify.owed.manyHidden': '{count} người còn nợ bạn.',

  'settings.notifications': 'Thông báo',
  'notify.settings.turnOn': 'Bật lên',
  'notify.settings.offInSettings': 'Đang tắt trong Cài đặt',
  'notify.settings.offSub': 'Chưa bật thì không có gì đến được với bạn.',
};
