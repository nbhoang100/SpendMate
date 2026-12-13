import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const koNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': '월급날',
  'notify.channel.capture': '지출 잡기',
  'notify.channel.reminders': '내가 설정한 알림',

  'notify.payday.amounts.soft': '월급날이에요. 저금통에 {jars}, {date}까지 하루 {daily}.',
  'notify.payday.amounts.cheeky': '월급날! 저금통에 {jars}, {date}까지 하루 {daily}.',
  'notify.payday.amounts.roast': '월급날이에요. 눈 깜짝할 새 {jars} 저축, {date}까지 하루 {daily}.',
  'notify.payday.amounts.plain': '월급날입니다. 저금통에 {jars}, {date}까지 하루 {daily}.',
  'notify.payday.noJars': '월급날이에요. {date}까지 하루 {daily}.',
  'notify.payday.hidden': '월급날이에요. 저금통을 채웠어요.',
  'notify.payday.hiddenNoJars': '월급날이에요. 새 달이 시작돼요.',

  'notify.firstCatch.amounts.soft': '첫 지출을 잡았어요: {amount} · {name}. 이게 다예요.',
  'notify.firstCatch.amounts.cheeky': '첫 지출을 잡았어요: {amount} · {name}. 쉽죠?',
  'notify.firstCatch.amounts.roast': '첫 지출을 잡았어요: {amount} · {name}. 하나도 안 아팠죠?',
  'notify.firstCatch.amounts.plain': '첫 지출: {amount} · {name}.',
  'notify.firstCatch.hidden': '{name}에서 첫 지출을 잡았어요. 이게 다예요.',
  'notify.firstCatch.noName': '첫 지출을 잡았어요. 이게 다예요.',

  'notify.quiet.soft': '{count}일째 {way}에서 소식이 없어요. 자동화가 아직 켜져 있나요?',
  'notify.quiet.cheeky':
    '{count}일째 {way}에서 소식이 없어요. 아주 알뜰한 건가요, 자동화가 꺼진 건가요?',
  'notify.quiet.roast': '{count}일째 {way}에서 소식이 없어요. 성인군자거나, 자동화가 꺼졌거나.',
  'notify.quiet.plain': '{count}일째 {way}에서 소식이 없습니다. 자동화가 켜져 있는지 확인하세요.',
  'notify.quiet.yourAlerts': '은행 알림',

  'notify.owed.one.soft': '{name}에게 아직 {amount} 받을 게 있어요. 편할 때 요청해요.',
  'notify.owed.one.cheeky': '{name}에게 아직 {amount} 받을 게 있어요. 살짝 말 걸어 볼까요?',
  'notify.owed.one.roast': '{name}에게 아직 {amount} 받을 게 있어요. 돈이 당신을 그리워해요.',
  'notify.owed.one.plain': '{name}에게 아직 {amount} 받을 게 있습니다.',
  'notify.owed.oneHidden': '{name}에게 아직 받을 돈이 있어요. 편할 때 요청해요.',
  'notify.owed.noName': '받을 돈이 아직 {amount} 남았어요.',
  'notify.owed.noNameHidden': '아직 받을 돈이 있어요. 편할 때 요청해요.',
  'notify.owed.many': '{count}명에게 아직 {amount} 받을 게 있어요.',
  'notify.owed.manyHidden': '{count}명에게 아직 받을 돈이 있어요.',

  'settings.notifications': '알림',
  'notify.settings.turnOn': '켜기',
  'notify.settings.offInSettings': '설정에서 꺼짐',
  'notify.settings.offSub': '켜기 전에는 아무것도 오지 않아요.',
};
