import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const jaNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': '給料日',
  'notify.channel.capture': '支出のキャッチ',
  'notify.channel.reminders': '自分で設定したリマインダー',

  'notify.payday.amounts.soft': '給料日です。貯金びんに{jars}、{date}まで1日{daily}。',
  'notify.payday.amounts.cheeky': '給料日！貯金びんに{jars}、{date}まで1日{daily}。',
  'notify.payday.amounts.roast': '給料日です。まばたきする間に{jars}を貯金、{date}まで1日{daily}。',
  'notify.payday.amounts.plain': '給料日。貯金びんへ{jars}、{date}まで1日{daily}。',
  'notify.payday.noJars': '給料日です。{date}まで1日{daily}。',
  'notify.payday.hidden': '給料日です。貯金びんに入れておきました。',
  'notify.payday.hiddenNoJars': '給料日です。新しい月が始まります。',

  'notify.firstCatch.amounts.soft': '最初の1件をキャッチ：{amount} · {name}。これだけです。',
  'notify.firstCatch.amounts.cheeky': '最初の1件をキャッチ：{amount} · {name}。簡単でしょ？',
  'notify.firstCatch.amounts.roast':
    '最初の1件をキャッチ：{amount} · {name}。痛くもなかったでしょ。',
  'notify.firstCatch.amounts.plain': '最初の1件：{amount} · {name}。',
  'notify.firstCatch.hidden': '{name}での最初の1件をキャッチしました。これだけです。',
  'notify.firstCatch.noName': '最初の1件をキャッチしました。これだけです。',

  'notify.quiet.soft':
    '{count}日間、{way}から何も届いていません。オートメーションはオンのままですか？',
  'notify.quiet.cheeky':
    '{count}日間、{way}から何も届いていません。節約中？それともオートメーションがオフ？',
  'notify.quiet.roast':
    '{count}日間、{way}から何も届いていません。聖人なのか、オートメーションがオフなのか。',
  'notify.quiet.plain':
    '{count}日間、{way}から何も届いていません。オートメーションがオンか確認してください。',
  'notify.quiet.yourAlerts': '銀行の通知',

  'notify.owed.one.soft': '{name}にまだ{amount}貸しています。都合のいいときに声をかけて。',
  'notify.owed.one.cheeky': '{name}にまだ{amount}貸しています。そろそろやんわり声をかける？',
  'notify.owed.one.roast': '{name}にまだ{amount}貸しています。お金があなたを恋しがっています。',
  'notify.owed.one.plain': '{name}に{amount}貸しています。',
  'notify.owed.oneHidden': '{name}にまだ貸しています。都合のいいときに声をかけて。',
  'notify.owed.noName': 'まだ{amount}が戻っていません。',
  'notify.owed.noNameHidden': 'まだ戻っていないお金があります。都合のいいときに声をかけて。',
  'notify.owed.many': '{count}人にまだ{amount}貸しています。',
  'notify.owed.manyHidden': '{count}人にまだ貸しています。',

  'settings.notifications': '通知',
  'notify.settings.turnOn': 'オンにする',
  'notify.settings.offInSettings': '設定でオフ',
  'notify.settings.offSub': 'オンにするまで何も届きません。',
};
