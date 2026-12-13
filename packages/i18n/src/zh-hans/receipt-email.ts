import type { Entry } from '../catalogue-types';
import type { enReceiptEmail } from '../en-receipt-email';

export const zhHansReceiptEmail: { readonly [Key in keyof typeof enReceiptEmail]: Entry } = {
  'receiptEmail.copy': '拷贝地址',
  'receiptEmail.share': '分享你的 SpendMate 地址',
  'receiptEmail.offline': '联网后会显示你的地址',
  'receiptEmail.from': '来自 {address}',
  'receiptEmail.deviceMode': 'AI 只在这台 iPhone 上运行时关闭',
  'receiptEmail.deviceMode.body':
    '小票邮件需要我们的服务器读取你的邮件，所以当 SpendMate 让 AI 只在这台 iPhone 上运行时，它会关闭。可以改为分享或扫描小票。',
};
