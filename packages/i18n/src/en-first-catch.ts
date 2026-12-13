/**
 * The first catch: onboarding waiting live for one real catch and printing it as receipt Nº 001,
 * where it got stuck after a while, Today's reminder to let spending log itself (from the morning
 * after, until a way that runs by itself catches something), each way's heartbeat in Settings and
 * the receipts read on this phone.
 */
export const enFirstCatch = {
  'firstCatch.slip.no': 'Nº {no}',
  'firstCatch.slip.stamp': 'CAUGHT',
  'firstCatch.slip.toYourself': 'To yourself',
  'firstCatch.slip.moneyIn': 'Money in',
  'firstCatch.slip.note.alert': 'Read from a {bank} alert',
  'firstCatch.slip.note.alertPlain': 'Read from a bank alert',
  'firstCatch.slip.note.shared': 'Read from your shared receipt, on this phone',
  'firstCatch.slip.note.applePay': 'Caught from a Wallet tap via Shortcuts',
  'firstCatch.slip.note.email': 'Read from a forwarded email',
  'firstCatch.slip.note.qr': 'Read from the code you scanned',
  'firstCatch.slip.notCounted': '{note} · not counted',
  'firstCatch.fix.access': 'Check access',
  'companion.firstCatch.soft': 'That’s how they’ll all arrive. You just say yes at six.',
  'companion.firstCatch.cheeky': 'One down. The rest turn up on their own. You just nod at six.',
  'companion.firstCatch.roast': 'See? Zero effort. Just say yes at six. Even you can manage that.',
  'companion.firstCatch.plain': 'Caught. The rest arrive the same way.',
  'companion.firstCatchWaiting.soft': 'I can’t see anything yet. Let me in?',
  'companion.firstCatchWaiting.cheeky': 'Nothing’s reached me yet. Let me in?',
  'companion.firstCatchWaiting.roast': 'I’m guarding an empty inbox here. Let me in?',
  'companion.firstCatchWaiting.plain': 'Nothing caught yet.',

  // The test alert a person sends to themselves: what its tile and button say, what became of it
  // (nothing arrived is said for Android's Notification access and, apart, for the iPhone's
  // Shortcuts automation), the notification's own words, and the foot of the slip that proves it
  // arrived.
  'testAlert.send': 'Send a test alert',
  'testAlert.sent': 'Sent. Watching for it…',
  'testAlert.works': 'It works. Real bank alerts will arrive the same way.',
  'testAlert.nothing': 'Nothing arrived. Check that SpendMate still has notification access.',
  'testAlert.nothingShortcut':
    'Nothing arrived. In Shortcuts, check that the automation is on and that 6pm is among its apps.',
  'testAlert.blocked': 'SpendMate isn’t allowed to send notifications, so the test can’t go out.',
  'testAlert.failed': 'The test couldn’t be sent. Try once more.',
  'testAlert.retry': 'Send again',
  'testAlert.notice.title': 'SpendMate · test alert',
  'testAlert.notice.body': 'Test: {amount} paid. This is not a real payment.',
  'testAlert.channel': 'Test alerts',
  'testAlert.slip.note': 'A test, not a payment. Nothing was added.',
  // A test that never came through the Shortcut: the first try after an install is often lost.
  'testAlert.firstTry':
    'Nothing arrived. iPhone can miss the first try after an install or update, so send it again.',
  'testAlert.stillNothing':
    'Still nothing? In Shortcuts, check that Automation is on and SpendMate is among its apps.',
} as const;
