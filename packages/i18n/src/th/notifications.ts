import type { Entry } from '../catalogue-types';
import type { enNotifications } from '../en-notifications';

export const thNotifications: { readonly [Key in keyof typeof enNotifications]: Entry } = {
  'notify.channel.payday': 'วันเงินเดือนออก',
  'notify.channel.capture': 'จับรายจ่าย',
  'notify.channel.reminders': 'การเตือนที่คุณตั้งไว้',

  'notify.payday.amounts.soft': 'เงินเดือนออก {jars} เข้ากระปุก {daily} ต่อวันถึง {date}',
  'notify.payday.amounts.cheeky': 'เงินเดือนออกแล้ว! {jars} เข้ากระปุก {daily} ต่อวันถึง {date}',
  'notify.payday.amounts.roast':
    'เงินเดือนออก เก็บ {jars} ก่อนจะทันกะพริบตา {daily} ต่อวันถึง {date}',
  'notify.payday.amounts.plain': 'วันเงินเดือนออก {jars} เข้ากระปุก {daily} ต่อวันถึง {date}',
  'notify.payday.noJars': 'เงินเดือนออก {daily} ต่อวันถึง {date}',
  'notify.payday.hidden': 'เงินเดือนออก เติมกระปุกของคุณแล้ว',
  'notify.payday.hiddenNoJars': 'เงินเดือนออก เริ่มเดือนใหม่แล้ว',

  'notify.firstCatch.amounts.soft': 'จับรายการแรกได้แล้ว: {amount} · {name} แค่นี้เอง',
  'notify.firstCatch.amounts.cheeky': 'จับรายการแรกได้แล้ว: {amount} · {name} ง่ายใช่ไหม?',
  'notify.firstCatch.amounts.roast': 'จับรายการแรกได้แล้ว: {amount} · {name} ไม่เจ็บเลยใช่ไหม',
  'notify.firstCatch.amounts.plain': 'รายการแรก: {amount} · {name}',
  'notify.firstCatch.hidden': 'จับรายการแรกจาก {name} ได้แล้ว แค่นี้เอง',
  'notify.firstCatch.noName': 'จับรายการแรกได้แล้ว แค่นี้เอง',

  'notify.quiet.soft': '{count} วันแล้วที่ไม่มีอะไรจาก {way} ระบบอัตโนมัติยังเปิดอยู่ไหม?',
  'notify.quiet.cheeky':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} ประหยัดสุด ๆ หรือระบบอัตโนมัติปิดอยู่?',
  'notify.quiet.roast':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} ถ้าคุณไม่ใช่นักบุญ ก็ระบบอัตโนมัติปิดแล้ว',
  'notify.quiet.plain': '{count} วันแล้วที่ไม่มีอะไรจาก {way} ตรวจสอบว่าระบบอัตโนมัติยังเปิดอยู่',
  'notify.quiet.yourAlerts': 'แจ้งเตือนธนาคารของคุณ',

  'notify.owed.one.soft': '{name} ยังติดเงินคุณ {amount} สะดวกเมื่อไหร่ค่อยทวง',
  'notify.owed.one.cheeky': '{name} ยังติดเงินคุณ {amount} ถึงเวลาสะกิดเบา ๆ ไหม?',
  'notify.owed.one.roast': '{name} ยังติดเงินคุณ {amount} เงินของคุณคิดถึงคุณนะ',
  'notify.owed.one.plain': '{name} ยังติดเงินคุณ {amount}',
  'notify.owed.oneHidden': '{name} ยังติดเงินคุณอยู่ สะดวกเมื่อไหร่ค่อยทวง',
  'notify.owed.noName': 'ยังมีคนติดเงินคุณ {amount}',
  'notify.owed.noNameHidden': 'ยังมีคนติดเงินคุณอยู่ สะดวกเมื่อไหร่ค่อยทวง',
  'notify.owed.many': '{count} คนยังติดเงินคุณ {amount}',
  'notify.owed.manyHidden': '{count} คนยังติดเงินคุณอยู่',

  'settings.notifications': 'การแจ้งเตือน',
  'notify.settings.turnOn': 'เปิดใช้',
  'notify.settings.offInSettings': 'ปิดอยู่ในการตั้งค่า',
  'notify.settings.offSub': 'จะไม่มีอะไรส่งถึงคุณจนกว่าจะเปิด',
};
