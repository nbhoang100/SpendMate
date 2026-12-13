import type { Entry } from './catalogue-types';
import type { enPrivacyAi } from './en-privacy-ai';

export const viPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'Trên máy chủ, với Claude',
  'privacy.ai.server.text':
    'Trả lời sắc nhất, nghe tiếng Việt chuẩn nhất. Chỉ một câu hỏi hay vài thông tin rời khỏi máy, không bao giờ là danh sách chi tiêu.',
  'privacy.ai.server.tag': 'Nên dùng',
  'privacy.ai.device.title': 'Chỉ trên iPhone này',
  'privacy.ai.device.text':
    'Không gì liên quan AI rời khỏi máy. Tải mô hình về một lần, qua Wi‑Fi.',
  'privacy.ai.device.unavailable': 'iPhone này không đủ bộ nhớ để chạy mô hình riêng.',
};
