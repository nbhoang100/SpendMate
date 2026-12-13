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
  'privacy.leaves.title': 'スマホから出るもの',
  'privacy.leaves.server.ask': '質問と、それを読むためのカテゴリ名と瓶の名前',
  'privacy.leaves.server.lines': '相棒のひとことに使う、いくつかの事実',
  'privacy.leaves.server.receipts': 'スマホで読み取れなかったレシートの写真',
  'privacy.leaves.server.voice': '話している間の音声（文字にするため）',
  'privacy.leaves.device.none': 'AIのためには何も出ません。すべてこのiPhoneの中で処理します。',
  'privacy.leaves.device.network':
    '為替レート（日付のみ）、アプリのアップデート、購入にはインターネットを使います。',
  'privacy.leaves.device.emails': 'このモードではレシートメールはオフになります。',
};
