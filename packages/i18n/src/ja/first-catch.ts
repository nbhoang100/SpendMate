import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const jaFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'No. {no}',
  'firstCatch.slip.stamp': 'キャッチ',
  'firstCatch.slip.toYourself': '自分あて',
  'firstCatch.slip.moneyIn': '入金',
  'firstCatch.slip.note.alert': '{bank}の通知から読み取り',
  'firstCatch.slip.note.alertPlain': '銀行の通知から読み取り',
  'firstCatch.slip.note.shared': '共有した明細から、この端末で読み取り',
  'firstCatch.slip.note.applePay': 'ショートカット経由のWallet決済から',
  'firstCatch.slip.note.email': '転送されたメールから読み取り',
  'firstCatch.slip.note.qr': 'スキャンしたコードから読み取り',
  'firstCatch.slip.notCounted': '{note} · 集計に含めない',
  'firstCatch.fix.access': 'アクセスを確認',
  'companion.firstCatch.soft': 'これからはみんなこうやって届きます。6時に「はい」と言うだけ。',
  'companion.firstCatch.cheeky': '1件完了。あとは勝手に届きます。6時にうなずくだけ。',
  'companion.firstCatch.roast': 'ほらね、手間ゼロ。6時に「はい」と言うだけ。あなたでもできる。',
  'companion.firstCatch.plain': 'キャッチしました。ほかも同じように届きます。',
  'companion.firstCatchWaiting.soft': 'まだ何も見えません。入れてくれる？',
  'companion.firstCatchWaiting.cheeky': 'まだ何も届いていません。入れてくれる？',
  'companion.firstCatchWaiting.roast': '空っぽの受信箱を見張ってます。入れてくれる？',
  'companion.firstCatchWaiting.plain': 'まだキャッチなし。',

  'testAlert.send': '通知をテスト',
  'testAlert.sent': '送信しました。届くのを待っています…',
  'testAlert.works': 'うまくいきました。本物の銀行の通知も同じように届きます。',
  'testAlert.nothing': '何も届きませんでした。SpendMateに通知へのアクセスがあるか確認してください。',
  'testAlert.nothingShortcut':
    '何も届きませんでした。ショートカットで、オートメーションがオンになっているか、SpendMateがアプリのリストにあるか確認してください。',
  'testAlert.blocked': 'SpendMateは通知を送る許可がないため、テストを送れません。',
  'testAlert.failed': 'テストを送れませんでした。もう一度お試しください。',
  'testAlert.retry': 'もう一度送る',
  'testAlert.notice.title': 'SpendMate · テスト通知',
  'testAlert.notice.body': 'テスト：{amount}の支払い。実際の支払いではありません。',
  'testAlert.channel': 'テスト通知',
  'testAlert.slip.note': 'テストです。支払いではないので、何も記録していません。',
  'testAlert.firstTry':
    '何も届きませんでした。インストールやアップデートの直後は、iPhoneが最初の1回を取りこぼすことがあります。もう一度送ってください。',
  'testAlert.stillNothing':
    'それでも届かない？ショートカットで、オートメーションがオンか、SpendMateがアプリのリストにあるか確認してください。',
};
