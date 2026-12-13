import type { Entry } from '../catalogue-types';
import type { enFirstCatch } from '../en-first-catch';

export const zhHansFirstCatch: { readonly [Key in keyof typeof enFirstCatch]: Entry } = {
  'firstCatch.slip.no': 'No. {no}',
  'firstCatch.slip.stamp': '抓到',
  'firstCatch.slip.toYourself': '给自己',
  'firstCatch.slip.moneyIn': '进账',
  'firstCatch.slip.note.alert': '读自{bank}的通知',
  'firstCatch.slip.note.alertPlain': '读自银行通知',
  'firstCatch.slip.note.shared': '读自你分享的小票，在这台手机上',
  'firstCatch.slip.note.applePay': '经快捷指令从 Wallet 付款抓到',
  'firstCatch.slip.note.email': '读自转发的邮件',
  'firstCatch.slip.note.qr': '读自你扫描的码',
  'firstCatch.slip.notCounted': '{note} · 不计入',
  'firstCatch.fix.access': '查看权限',
  'companion.firstCatch.soft': '以后每笔都会这样进来。六点你只要点头。',
  'companion.firstCatch.cheeky': '搞定一笔。其余的会自己来。六点点个头就行。',
  'companion.firstCatch.roast': '看吧，零力气。六点说声好。你也做得到。',
  'companion.firstCatch.plain': '抓到了。其余的也会这样进来。',
  'companion.firstCatchWaiting.soft': '我还什么都看不到。让我进去看看？',
  'companion.firstCatchWaiting.cheeky': '还没有东西到我这儿。让我进去看看？',
  'companion.firstCatchWaiting.roast': '我在看守一个空空的收件箱。让我进去看看？',
  'companion.firstCatchWaiting.plain': '还没抓到任何一笔。',

  'testAlert.send': '发一条测试通知',
  'testAlert.sent': '已发送，正在等它到达…',
  'testAlert.works': '成功了。真正的银行通知也会这样到达。',
  'testAlert.nothing': '什么都没收到。请看看 SpendMate 是否还有通知使用权。',
  'testAlert.nothingShortcut':
    '什么都没收到。请在“快捷指令”里看看自动化是否已开启，以及 SpendMate 是否在它的 App 列表里。',
  'testAlert.blocked': 'SpendMate 没有发送通知的权限，所以测试发不出去。',
  'testAlert.failed': '测试没能发出。请再试一次。',
  'testAlert.retry': '再发一次',
  'testAlert.notice.title': 'SpendMate · 测试通知',
  'testAlert.notice.body': '测试：支付 {amount}。这不是真实付款。',
  'testAlert.channel': '测试通知',
  'testAlert.slip.note': '只是测试，不是付款。什么都没有记下。',
  'testAlert.firstTry': '什么都没收到。安装或更新后，iPhone 有时会漏掉第一次，再发一次试试。',
  'testAlert.stillNothing':
    '还是没有？请在“快捷指令”里确认“自动化”已开启，且 SpendMate 在它的 App 列表里。',
};
