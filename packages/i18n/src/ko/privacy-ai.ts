import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

// Plain, exact wording about what leaves the phone; "Claude" and "AI" keep their names.
export const koPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'Claude와 함께, 저희 서버에서',
  'privacy.ai.server.text':
    '가장 똑똑한 답과 베트남어를 정확히 알아듣는 음성 인식. 폰 밖으로 나가는 건 질문이나 몇 가지 사실뿐, 지출 목록은 절대 나가지 않아요.',
  'privacy.ai.server.tag': '추천',
  'privacy.ai.device.title': '이 iPhone에서만',
  'privacy.ai.device.text':
    'AI 관련 정보는 폰 밖으로 나가지 않아요. 모델은 Wi‑Fi로 한 번만 내려받아요.',
  'privacy.ai.device.unavailable': '이 iPhone은 자체 모델을 돌릴 메모리가 부족해요.',
};
