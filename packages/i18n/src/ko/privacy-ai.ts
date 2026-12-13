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
  'privacy.leaves.title': '폰 밖으로 나가는 것',
  'privacy.leaves.server.ask': '질문을 읽기 위한 질문 내용과 카테고리·저금통 이름',
  'privacy.leaves.server.lines': '짝꿍의 한마디에 들어가는 몇 가지 사실',
  'privacy.leaves.server.receipts': '폰이 읽지 못한 영수증 사진',
  'privacy.leaves.server.voice': '텍스트로 바꾸기 위한, 말하는 동안의 음성',
  'privacy.leaves.device.none': 'AI로 나가는 건 없어요. 모든 처리는 이 iPhone에서 해요.',
  'privacy.leaves.device.network': '환율(날짜만 보내요), 앱 업데이트, 구매는 여전히 인터넷을 써요.',
  'privacy.leaves.device.emails': '이 모드에서는 영수증 이메일이 꺼져요.',
};
