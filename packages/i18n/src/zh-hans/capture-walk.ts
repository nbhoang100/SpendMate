import type { Entry } from '../catalogue-types';
import type { enCaptureWalk } from '../en-capture-walk';

// The labels inside the pictured screens are the Simplified Chinese iOS and Gmail ones (轻点,
// 快捷指令, 自动化, 钱包). The shortcut file keeps its English name, “Log to 6pm”.
export const zhHansCaptureWalk: { readonly [Key in keyof typeof enCaptureWalk]: Entry } = {
  'capture.walk.stepOf': '第 {step}/{total} 步',
  'capture.walk.next': '下一步',
  'capture.walk.back': '上一步',
  'capture.walk.again': '从头再看',

  'capture.walk.wallet.s1Title': '添加 6pm 的快捷指令',
  'capture.walk.wallet.s1Body':
    '轻点“添加 6pm 快捷指令”，再轻点“添加快捷指令”。它的名字是“Log to 6pm”。',
  'capture.walk.wallet.s2Title': '打开“自动化”并轻点 +',
  'capture.walk.wallet.s2Body':
    '在“快捷指令”中，依次轻点“资源库”“自动化”和 +。如果看到“描述快捷指令”，轻点“编辑”。',
  'capture.walk.wallet.s3Title': '添加“钱包”触发条件',
  'capture.walk.wallet.s3Body':
    '在底部面板中轻点“自动化”，再轻点“钱包”。会出现“当轻点任意卡片时”这张卡片。',
  'capture.walk.wallet.s4Title': '运行“Log to 6pm”',
  'capture.walk.wallet.s4Body':
    '轻点“搜索”，输入“运行快捷指令”并轻点它。然后轻点“快捷指令”，选择“Log to 6pm”。',
  'capture.walk.wallet.s5Title': '关闭“运行时显示”，然后返回',
  'capture.walk.wallet.s5Body':
    '保持自动化开启。返回即自动存储。只想记下部分卡片，就轻点“任意卡片”并选择。',
  'capture.walk.wallet.s6Title': '试一试',
  'capture.walk.wallet.s6Body':
    '用这台 iPhone 上的 Apple Pay 付一笔钱，然后打开 6pm。这笔会出现在收件箱里。',
  'capture.walk.wallet.mistake1':
    '快捷指令顶部没有“当轻点任意卡片时”这张卡片。这样它只会在你手动运行时才运行。',
  'capture.walk.wallet.mistake2':
    '“运行快捷指令”里没选快捷指令。轻点“快捷指令”并选择“Log to 6pm”，否则什么都记不下来。',
  'capture.walk.wallet.mistake3':
    '“运行时显示”没关。每次付款都会停下来弹出一张卡片，而不是悄悄记下。',
  'capture.walk.wallet.olderTitle': '在 iOS 26 上',
  'capture.walk.wallet.older1': '在“快捷指令”中，打开“自动化”标签页并轻点 +。',
  'capture.walk.wallet.older2': '轻点“钱包”，选择卡片，选“立即运行”，然后轻点“下一步”。',
  'capture.walk.wallet.older3': '从快捷指令中选择“Log to 6pm”，然后轻点“完成”。',
  'capture.walk.wallet.handTitle': '想自己动手搭？',
  'capture.walk.wallet.hand1': '不用“运行快捷指令”，改为添加“记到 6pm”，并关闭“运行时显示”。',
  'capture.walk.wallet.hand2': '把“金额”设为“交易 › 金额”，把“在哪里”设为“交易 › 商家”。',

  'capture.walk.share.s1Title': '在银行 App 中打开小票',
  'capture.walk.share.s1Body': '转账后的那个页面，或者交易记录里的一笔。轻点“分享”。',
  'capture.walk.share.s2Title': '轻点 SpendMate',
  'capture.walk.share.s2Body': '没看到就滑动 App 那一行。也可以分享一张或多张小票照片。',
  'capture.walk.share.s3Title': '看一眼，确认',
  'capture.walk.share.s3Body': '我会读出金额和收款方。确认后，它就进了收件箱。',
  'capture.walk.share.inInbox': '已进收件箱',

  'capture.walk.bank.done': '转账成功',
  'capture.walk.bank.from': '付款账户',
  'capture.walk.bank.yourBank': '你的银行',
  'capture.walk.bank.share': '分享',
  'capture.walk.bank.home': '首页',

  'capture.walk.test.paid': '完成',
  'capture.walk.test.inbox': '收件箱',
  'capture.walk.test.row': 'Apple Pay · 待确认',

  'capture.walk.ios.library': '资源库',
  'capture.walk.ios.allShortcuts': '所有快捷指令',
  'capture.walk.ios.shareSheet': '共享表单',
  'capture.walk.ios.gallery': '快捷指令中心',
  'capture.walk.ios.automation': '自动化',
  'capture.walk.ios.apps': 'App',
  'capture.walk.ios.edit': '编辑',
  'capture.walk.ios.noAutomations': '无自动化',
  'capture.walk.ios.noAutomationsSub': '让快捷指令自动运行。',
  'capture.walk.ios.newShortcut': '新快捷指令',
  'capture.walk.ios.describe': '描述快捷指令',
  'capture.walk.ios.addActions': '从下方添加操作以创建快捷指令。',
  'capture.walk.ios.search': '搜索',
  'capture.walk.ios.scripting': '脚本',
  'capture.walk.ios.sendMessage': '发送信息',
  'capture.walk.ios.openApp': '打开 App',
  'capture.walk.ios.playMusic': '播放音乐',
  'capture.walk.ios.app': 'App',
  'capture.walk.ios.appEx': '“当‘天气’打开或关闭时”',
  'capture.walk.ios.wallet': '钱包',
  'capture.walk.ios.walletEx': '“当我轻点钱包卡片或票证时”',
  'capture.walk.ios.screenshot': '截屏',
  'capture.walk.ios.screenshotEx': '“当存储截屏时”',
  'capture.walk.ios.when': '当',
  'capture.walk.ios.isTapped': '被轻点时',
  'capture.walk.ios.anyCard': '任意卡片',
  'capture.walk.ios.showWhenRun': '运行时显示',
  'capture.walk.ios.addShortcut': '添加快捷指令',
  'capture.walk.ios.dontAdd': '不添加',
  'capture.walk.ios.runShortcut': '运行快捷指令',
  'capture.walk.ios.run': '运行',
  'capture.walk.ios.shortcut': '快捷指令',
  'capture.walk.ios.shortcutA': '到家时间',
  'capture.walk.ios.shortcutB': '洗衣计时',
  'capture.walk.ios.personal': '个人',
  'capture.walk.ios.walletSummary': '当我轻点钱包票证或支付卡时',
  'capture.walk.ios.messages': '信息',
  'capture.walk.ios.mail': '邮件',
  'capture.walk.ios.image': '图像',
  'capture.walk.ios.copy': '拷贝',
  'capture.walk.ios.saveImage': '存储图像',
};
