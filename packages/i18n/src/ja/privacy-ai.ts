import type { Entry } from '../catalogue-types';
import type { enPrivacyAi } from '../en-privacy-ai';

export const jaPrivacyAi: { readonly [Key in keyof typeof enPrivacyAi]: Entry } = {
  'privacy.ai.server.title': 'SpendMateのサーバーで、Claudeと',
  'privacy.ai.server.text':
    'いちばん的確な答えと、ベトナム語もきちんと聞き取る音声入力。スマホから出るのは質問かいくつかの事実だけで、支出の一覧は出ません。',
  'privacy.ai.server.tag': 'おすすめ',
  'privacy.ai.device.title': 'このiPhoneの中だけで',
  'privacy.ai.device.text':
    'AIのためにスマホから出るものはありません。モデルはWi‑Fiで一度だけダウンロードします。',
  'privacy.ai.device.unavailable': 'このiPhoneには、専用モデルを動かすだけのメモリがありません。',
};
