import type { Entry } from '../catalogue-types';
import type { enBackup } from '../en-backup';

// "Backup" is the word German iOS uses; iCloud Keychain is "iCloud-Schlüsselbund".
export const deBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': 'Backup',

  'backup.tooLarge': 'Das letzte Backup war zu groß zum Senden. Alles ist noch auf diesem iPhone.',
  'backup.empty': 'Noch nichts zu sichern. Trag zuerst eine Ausgabe ein und komm dann wieder.',

  'backup.deletePending':
    'Dein Backup wird gelöscht, sobald SpendMate online ist. Bis dahin wird nichts mehr gesendet.',

  'backup.restore.working': 'Wird wiederhergestellt …',
  'backup.restore.unsupported':
    'Dieses Backup stammt von einer neueren 6pm-Version. Aktualisiere die App, um es wiederherzustellen.',
  'backup.restore.wrongKey': 'Der Schlüssel auf diesem iPhone kann dieses Backup nicht öffnen.',
  'backup.restore.damaged': 'Dieses Backup ist beschädigt und kann nicht wiederhergestellt werden.',

  'backup.error.network': 'SpendMate war nicht erreichbar. Versuch es gleich noch mal.',
  'backup.error.keychain':
    'Der iCloud-Schlüsselbund hat den Schlüssel nicht behalten, darum wurde nichts gesichert. Prüf in den iOS-Einstellungen, ob er aktiviert ist.',
  'backup.error.tooLarge':
    'Dieses Backup ist zu groß zum Senden. Alles ist noch auf diesem iPhone.',
  'backup.retry': 'Noch mal',
  'backup.error.generic': 'Das hat nicht geklappt. Versuch es noch mal.',

  'backup.local.subtitle': 'Eine verschlüsselte Datei, die du selbst behältst',
  'backup.local.chip': 'Datei',
  'backup.local.newChip': 'Neu',
  'backup.local.rowSub': 'Verschlüsselte Datei · kein Server',
  'backup.local.lastTitle': 'Letztes Backup',
  'backup.local.lastNone': 'Noch keine Backup-Datei',
  'backup.local.lastNoneSub': 'Exportiere eine und speichere sie an einem sicheren Ort.',
  'backup.local.encryptedChip': 'Verschlüsselt · lokale Datei',
  'backup.local.export': 'Backup-Datei exportieren',
  'backup.local.exporting': 'Backup-Datei wird erstellt …',
  'backup.local.restore': 'Aus Datei wiederherstellen',
  'backup.local.opening': 'Datei wird geöffnet …',
  'backup.local.restoreNote':
    'Wähle eine SpendMate-Backup-Datei, bis zu 40 MB. Nichts ändert sich, bis du bestätigst.',
  'backup.local.noteTitle': 'Nur lokale Datei, kein Server',
  'backup.local.noteBody':
    'Die Datei ist verschlüsselt. Ihr Schlüssel bleibt in deinem iCloud-Schlüsselbund, darum geht die Wiederherstellung auf iPhones mit derselben Apple ID und aktiviertem iCloud-Schlüsselbund.',
  'backup.local.confirmTitle': 'Dieses Backup wiederherstellen?',
  'backup.local.confirmBody':
    'Deine aktuellen Daten werden durch dieses Backup ersetzt. Das lässt sich nicht rückgängig machen.',
  'backup.local.fileCreatedLabel': 'Erstellt',
  'backup.local.fileExpensesLabel': 'Ausgaben',
  'backup.local.fileExpenses': { one: '{count} Ausgabe', other: '{count} Ausgaben' },
  'backup.local.fileSizeLabel': 'Dateigröße',
  'backup.local.fileNameLabel': 'Datei',
  'backup.local.restoreButton': 'Wiederherstellen',
  'backup.local.exportDone': 'Backup-Datei erstellt. Speichere sie an einem sicheren Ort.',
  'backup.local.restoreDone': 'Backup wiederhergestellt.',
  'backup.local.openingRestore': 'Aus Backup-Datei wiederherstellen',
  'backup.local.error.notBackup':
    'Das ist keine SpendMate-Backup-Datei. Wähle die Datei, die SpendMate exportiert hat.',
  'backup.local.error.tooLargeFile':
    'Diese Datei ist zu groß. Backup-Dateien haben höchstens 40 MB, und ein sehr großer Verlauf passt vielleicht nicht in eine Datei.',

  'companion.backupDone.soft': 'Gesichert. Deine Tage sind in Sicherheit.',
  'companion.backupDone.cheeky': 'Gesichert. Sogar dein schlimmster Dienstag ist jetzt sicher.',
  'companion.backupDone.roast': 'Gesichert. Deine Fehltritte liegen jetzt für immer in der Cloud.',
  'companion.backupDone.plain': 'Backup abgeschlossen.',
  'companion.backupRestored.soft': 'Willkommen zurück. Alles ist da.',
  'companion.backupRestored.cheeky': 'Zurück aus der Cloud. Nichts fehlt.',
  'companion.backupRestored.roast':
    'Wiederhergestellt. Auf das neue Handy passen wir jetzt besser auf, ja?',
  'companion.backupRestored.plain': 'Backup wiederhergestellt.',
};
