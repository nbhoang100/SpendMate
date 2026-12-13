/** Backup: the Settings row, the Backup sheet, restoring on a new iPhone, and the companion's lines. */
export const enBackup = {
  'backup.title': 'Backup',

  'backup.tooLarge': 'The last backup was too big to send. Everything is still on this iPhone.',
  'backup.empty': 'Nothing to back up yet. Add an expense first, then come back.',

  'backup.deletePending':
    'Your backup will be deleted as soon as SpendMate is online. Nothing more is sent meanwhile.',

  'backup.restore.working': 'Restoring…',
  'backup.restore.unsupported':
    'This backup file was made by a newer SpendMate. Update the app to restore it.',
  'backup.restore.wrongKey':
    'This iPhone doesn’t have the key for this backup file. Restore on an iPhone signed in to the same Apple ID with iCloud Keychain on.',
  'backup.restore.damaged': 'This backup file is damaged and can’t be restored.',

  'backup.error.network': 'Couldn’t reach 6pm. Try again in a moment.',
  'backup.error.keychain':
    'iCloud Keychain wouldn’t keep the key, so no backup file was made. Check it is on in iOS Settings.',
  'backup.error.tooLarge':
    'This backup is too large for one file. Everything is still on this iPhone.',
  'backup.retry': 'Try again',
  'backup.error.generic': 'That didn’t work. Try again.',

  'backup.local.subtitle': 'An encrypted file you keep yourself',
  'backup.local.chip': 'File',
  'backup.local.newChip': 'New',
  'backup.local.rowSub': 'Encrypted file · no server',
  'backup.local.lastTitle': 'Latest backup',
  'backup.local.lastNone': 'No backup file yet',
  'backup.local.lastNoneSub': 'Export one and save it somewhere safe.',
  'backup.local.encryptedChip': 'Encrypted · local file',
  'backup.local.export': 'Export backup file',
  'backup.local.exporting': 'Creating backup file…',
  'backup.local.restore': 'Restore from file',
  'backup.local.opening': 'Opening file…',
  'backup.local.restoreNote':
    'Pick a SpendMate backup file, up to 40 MB. Nothing changes until you confirm.',
  'backup.local.noteTitle': 'Local file only, no server',
  'backup.local.noteBody':
    'The file is encrypted. Its key stays in your iCloud Keychain, so restore works on iPhones signed in to the same Apple ID with iCloud Keychain on.',
  'backup.local.confirmTitle': 'Restore this backup?',
  'backup.local.confirmBody':
    'Your current data will be replaced by this backup. This cannot be undone.',
  'backup.local.fileCreatedLabel': 'Created',
  'backup.local.fileExpensesLabel': 'Expenses',
  'backup.local.fileExpenses': { one: '{count} expense', other: '{count} expenses' },
  'backup.local.fileSizeLabel': 'File size',
  'backup.local.fileNameLabel': 'File',
  'backup.local.restoreButton': 'Restore',
  'backup.local.exportDone': 'Backup file created. Save it somewhere safe.',
  'backup.local.restoreDone': 'Backup restored.',
  'backup.local.openingRestore': 'Restore from backup file',
  'backup.local.error.notBackup':
    'This is not a SpendMate backup file. Pick the file SpendMate exported.',
  'backup.local.error.tooLargeFile':
    'This file is too large. Backup files are at most 40 MB, and a very large history may not fit in one file.',

  'companion.backupDone.soft': 'Backed up. Your days are safe.',
  'companion.backupDone.cheeky': 'Backed up. Even your worst Tuesday is safe now.',
  'companion.backupDone.roast': 'Backed up. Your mistakes are in the cloud forever.',
  'companion.backupDone.plain': 'Backup complete.',
  'companion.backupRestored.soft': 'Welcome back. Everything is here.',
  'companion.backupRestored.cheeky': 'Back from the cloud. Nothing missing.',
  'companion.backupRestored.roast': 'Restored. Try not to lose another phone.',
  'companion.backupRestored.plain': 'Backup restored.',
} as const;
