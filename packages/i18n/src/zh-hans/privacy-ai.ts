import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

export const zhHansPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': '在我们的服务器上，用 Claude',
  'privacy.ai.server.text':
    '回答最聪明，语音也能听准越南语。离开手机的只有一个问题或几条信息，从不包括你的支出列表。',
  'privacy.ai.server.tag': '推荐',
  'privacy.ai.device.title': '只在这台 iPhone 上',
  'privacy.ai.device.text': 'AI 相关的内容都不会离开你的手机。模型只需通过无线局域网下载一次。',
  'privacy.ai.device.unavailable': '这台 iPhone 的内存不够运行自己的模型。',
};
