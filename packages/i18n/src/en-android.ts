import type { Variants } from './catalogue-types';

/**
 * How Android reads the keys that are not true there as the catalogue writes them: "this phone"
 * for "this iPhone", Google Play for the App Store, a backup key that stays on the phone, no share
 * sheet, Apple Pay or Siri to point at, and Android's own way to add widgets.
 */
export const enAndroid = {
  // Ask: the ways in that this phone has, and what to do instead of the ones it lacks.
  'capture.share.headline':
    'Save the receipt as a picture, then choose it in Scan. I’ll read the amount.',
  'capture.wallet.headline':
    'Apple Pay isn’t on this phone. Forward your card’s receipt emails and they turn up on their own.',
  'capture.widgets.headline':
    'Hold an empty spot on your Home screen, tap Widgets and add 6pm. Scan QR and Quick add are Quick Settings tiles too.',

  // Backup: the key is kept on this phone only, so a backup opens only here.
  'backup.tooLarge': 'The last backup was too big to send. Everything is still on this phone.',
  'backup.restore.wrongKey': 'The key on this phone can’t open this backup.',
  'backup.error.keychain': 'This phone wouldn’t keep the key, so nothing was backed up. Try again.',
  'backup.error.tooLarge':
    'This backup is too big for one file. Everything is still on this phone.',
  'backup.local.noteBody':
    'The file is encrypted. Its key stays in this phone’s secure storage, so restore works on this phone.',

  // How spending gets caught.
  'capture.email.sub': 'No forwarding address on this phone',
  'capture.scan.tip': 'Hold the scan button for Quick add when there’s no code to scan.',

  // Looks and Max are bought through Google Play.
  'looks.restore.none': 'Nothing to restore on this Google account.',
  'looks.restore.failed': 'Couldn’t reach Google Play. Try again.',
  'max.cta.waiting': 'Waiting for Google Play…',
  'max.terms.storeOff': 'Max can’t be bought just now: Google Play isn’t answering.',
  'max.sub.backup': 'Encrypted backup and full history.',
  'max.note.backup': 'Encrypted backup',
  'max.welcome.win.more': 'Pots, travel and the Year book',

  // Where AI runs, and privacy.
  'privacy.ai.device.title': 'Only on this phone',
  'privacy.ai.device.unavailable': 'On Android, SpendMate has no model to run on the phone.',
  'privacy.leaves.device.none': 'Nothing AI. Everything is worked out on this phone.',
  'receiptEmail.deviceMode': 'Off while AI stays on this phone',
  'receiptEmail.deviceMode.body':
    'Receipt email needs our server to read your mail, so it’s off while SpendMate keeps AI on this phone. Scan the receipt instead.',

  // Scan's bank hand-off, and pictures saved to the phone.
  'scan.handoff.store': '{wallet} isn’t on this phone',
  'scan.handoff.savedQr':
    'QR saved to your gallery: scan it from your photos in the bank app. I’ll ask when you’re back.',
  'sharing.saved': 'Saved to your gallery.',
  'sharing.photosOff': 'Photo access is off for 6pm.',

  'startup.failedSub': 'Nothing is lost. Try again, and if it keeps happening, restart your phone.',

  // The privacy promise: this phone, and a backup key that stays on it.

  // Bank alerts: read by the notification listener, turned on under Notification access.
  'capture.alerts.time': 'Ten seconds, once',
  'capture.alerts.step1': 'Turn on SpendMate under Notification access',
  'capture.alerts.step1Chip': 'Notification access → SpendMate',
  'capture.alerts.step2': 'Keep your bank and wallet apps’ notifications on',
  'capture.alerts.step3': 'Each payment waits in your Inbox for the close',
  'capture.alerts.step3Chip': 'Inbox',
  'capture.alerts.tip':
    'Codes, failed payments and promos are skipped. A payment an email already caught isn’t added twice.',
  'capture.alerts.privacy':
    'Read on this phone first. SpendMate reads only your banks’ and wallets’ notifications. Each is then read a second time on our server, which gets its words and amounts, the balance too if it prints one. Long numbers such as accounts, cards and phones are hidden first.',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'Allow notification access',
  'capture.alerts.actionOpen': 'Notification access settings',

  // The widgets guide: Android's Home screen widgets and Quick Settings tiles.
  'widgetsGuide.title': 'Widgets & tiles',
  'widgetsGuide.home.title': 'Home screen widgets',
  'widgetsGuide.home.largeWhat': 'What’s left, today’s newest spends, and Scan QR and Quick add.',
  'widgetsGuide.home.step1': 'Touch and hold an empty spot on your Home screen.',
  'widgetsGuide.home.step2': 'Tap Widgets, then find 6pm.',
  'widgetsGuide.home.step3':
    'Hold Safe today or Today and drag it into place. Stretch Safe today wider for Scan QR and Quick add.',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    'Nothing from {way} in {count} days. Does SpendMate still have notification access?',
  'notify.quiet.cheeky':
    'Nothing from {way} in {count} days. Very calm, or did SpendMate lose notification access?',
  'notify.quiet.roast':
    'Nothing from {way} in {count} days. Either you’re a saint or SpendMate lost notification access.',
  'notify.quiet.plain':
    'Nothing from {way} in {count} days. Check that SpendMate still has notification access.',
} as const satisfies Variants;
