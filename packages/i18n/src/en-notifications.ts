/**
 * What 6pm's notifications say, and Settings › Your day › Notifications. The close reminder's
 * news lines follow the companion's tones (soft, cheeky, roast) and serious mode's plain words;
 * `{lead}` is the reminder's "It’s six." or "It’s {time}.". Lines that leave amounts out are what
 * the lock screen shows until the person allows amounts there. No line shames, sells, or warns
 * about a streak.
 */
export const enNotifications = {
  'notify.channel.payday': 'Payday',
  'notify.channel.capture': 'Capture',
  'notify.channel.reminders': 'Reminders you set',

  'notify.payday.amounts.soft': 'Payday. {jars} into your jars, {daily} a day to {date}.',
  'notify.payday.amounts.cheeky': 'Payday! {jars} into your jars, {daily} a day to {date}.',
  'notify.payday.amounts.roast':
    'Payday. {jars} saved before you could blink, {daily} a day to {date}.',
  'notify.payday.amounts.plain': 'Payday. {jars} into your jars, {daily} a day to {date}.',
  'notify.payday.noJars': 'Payday. {daily} a day to {date}.',
  'notify.payday.hidden': 'Payday. Your jars are filled.',
  'notify.payday.hiddenNoJars': 'Payday. A new month starts.',

  'notify.firstCatch.amounts.soft':
    'Caught your first one: {amount} · {name}. That’s all it takes.',
  'notify.firstCatch.amounts.cheeky': 'Caught your first one: {amount} · {name}. Easy, right?',
  'notify.firstCatch.amounts.roast': 'Caught your first one: {amount} · {name}. Didn’t even hurt.',
  'notify.firstCatch.amounts.plain': 'First catch: {amount} · {name}.',
  'notify.firstCatch.hidden': 'Caught your first one from {name}. That’s all it takes.',
  'notify.firstCatch.noName': 'Caught your first one. That’s all it takes.',

  'notify.quiet.soft': 'Nothing from {way} in {count} days. Is the automation still on?',
  'notify.quiet.cheeky': 'Nothing from {way} in {count} days. Very calm, or is the automation off?',
  'notify.quiet.roast':
    'Nothing from {way} in {count} days. Either you’re a saint or the automation’s off.',
  'notify.quiet.plain': 'Nothing from {way} in {count} days. Check the automation is still on.',
  'notify.quiet.yourAlerts': 'your bank alerts',

  'notify.owed.one.soft': '{name} still owes you {amount}. Ask when it suits you.',
  'notify.owed.one.cheeky': '{name} still owes you {amount}. Time for a friendly nudge?',
  'notify.owed.one.roast': '{name} still owes you {amount}. Your money misses you.',
  'notify.owed.one.plain': '{name} still owes you {amount}.',
  'notify.owed.oneHidden': '{name} still owes you. Ask when it suits you.',
  'notify.owed.noName': '{amount} is still owed to you.',
  'notify.owed.noNameHidden': 'Someone still owes you. Ask when it suits you.',
  'notify.owed.many': '{count} people still owe you {amount}.',
  'notify.owed.manyHidden': '{count} people still owe you.',

  'settings.notifications': 'Notifications',
  'notify.settings.turnOn': 'Turn on',
  'notify.settings.offInSettings': 'Off in Settings',
  'notify.settings.offSub': 'Nothing reaches you until they’re on.',
} as const;
