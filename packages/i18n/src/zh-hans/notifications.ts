import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const zhHansNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': '发薪日',
  'notify.channel.capture': '抓取消费',
  'notify.channel.reminders': '你设的提醒',

  'notify.payday.amounts.soft': '发薪日。{jars}存进罐子，到{date}每天{daily}。',
  'notify.payday.amounts.cheeky': '发薪啦！{jars}存进罐子，到{date}每天{daily}。',
  'notify.payday.amounts.roast': '发薪日。眨眼间{jars}已存好，到{date}每天{daily}。',
  'notify.payday.amounts.plain': '发薪日。{jars}存入存钱罐，到{date}每天{daily}。',
  'notify.payday.noJars': '发薪日。到{date}每天{daily}。',
  'notify.payday.hidden': '发薪日。存钱罐已经存好了。',
  'notify.payday.hiddenNoJars': '发薪日。新的一个月开始了。',

  'notify.firstCatch.amounts.soft': '抓到第一笔：{amount} · {name}。就这么简单。',
  'notify.firstCatch.amounts.cheeky': '抓到第一笔：{amount} · {name}。简单吧？',
  'notify.firstCatch.amounts.roast': '抓到第一笔：{amount} · {name}。一点都不疼。',
  'notify.firstCatch.amounts.plain': '第一笔：{amount} · {name}。',
  'notify.firstCatch.hidden': '抓到{name}的第一笔。就这么简单。',
  'notify.firstCatch.noName': '抓到第一笔了。就这么简单。',

  'notify.quiet.soft': '{way}已经{count}天没动静了。自动化还开着吗？',
  'notify.quiet.cheeky': '{way}已经{count}天没动静了。是太省了，还是自动化关了？',
  'notify.quiet.roast': '{way}已经{count}天没动静了。要么你是圣人，要么自动化关了。',
  'notify.quiet.plain': '{way}已经{count}天没有消息。请检查自动化是否开启。',
  'notify.quiet.yourAlerts': '银行通知',

  'notify.owed.one.soft': '{name}还欠你{amount}。方便时再提。',
  'notify.owed.one.cheeky': '{name}还欠你{amount}。要不要友好地提醒一下？',
  'notify.owed.one.roast': '{name}还欠你{amount}。你的钱想你了。',
  'notify.owed.one.plain': '{name}欠你{amount}。',
  'notify.owed.oneHidden': '{name}还欠你钱。方便时再提。',
  'notify.owed.noName': '还有{amount}没还你。',
  'notify.owed.noNameHidden': '有人还欠你钱。方便时再提。',
  'notify.owed.many': '{count}个人还欠你{amount}。',
  'notify.owed.manyHidden': '{count}个人还欠你钱。',

  'settings.notifications': '通知',
  'notify.settings.turnOn': '打开',
  'notify.settings.offInSettings': '已在设置中关闭',
  'notify.settings.offSub': '打开之前，什么都收不到。',
};
