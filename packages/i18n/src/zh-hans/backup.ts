import type { Entry } from '../catalogue-types';
import type { enBackup } from '../en-backup';

// iCloud Keychain is Apple's own iCloud 钥匙串; {when} is a relative time such as 5 分钟前.
export const zhHansBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': '备份',

  'backup.tooLarge': '上一次备份太大，没能发送。所有内容都还在这台 iPhone 上。',
  'backup.empty': '还没有可以备份的内容。先添加一笔支出，再回来看看。',

  'backup.deletePending': 'SpendMate 一联网就会删除你的备份。在此期间不会再发送任何内容。',

  'backup.restore.working': '正在恢复…',
  'backup.restore.unsupported': '这份备份由更新版本的 SpendMate 创建。请更新 App 后再恢复。',
  'backup.restore.wrongKey': '这台 iPhone 上的密钥打不开这份备份。',
  'backup.restore.damaged': '这份备份已损坏，无法恢复。',

  'backup.error.network': '连不上 SpendMate。稍后再试。',
  'backup.error.keychain':
    'iCloud 钥匙串没能保存密钥，所以什么都没备份。请在 iOS“设置”中确认它已打开。',
  'backup.error.tooLarge': '这份备份太大，无法发送。所有内容都还在这台 iPhone 上。',
  'backup.retry': '再试一次',
  'backup.error.generic': '没有成功。再试一次。',

  'backup.local.subtitle': '由你自己保管的加密文件',
  'backup.local.chip': '文件',
  'backup.local.newChip': '新',
  'backup.local.rowSub': '加密文件 · 无服务器',
  'backup.local.lastTitle': '最近的备份',
  'backup.local.lastNone': '还没有备份文件',
  'backup.local.lastNoneSub': '导出一个文件，并把它保存在安全的地方。',
  'backup.local.encryptedChip': '已加密 · 本地文件',
  'backup.local.export': '导出备份文件',
  'backup.local.exporting': '正在创建备份文件…',
  'backup.local.restore': '从文件恢复',
  'backup.local.opening': '正在打开文件…',
  'backup.local.restoreNote': '选择 SpendMate 备份文件，最大 40 MB。在你确认之前，什么都不会改变。',
  'backup.local.noteTitle': '仅本地文件，无服务器',
  'backup.local.noteBody':
    '文件已加密。密钥保存在你的 iCloud 钥匙串中，因此可以在使用同一 Apple ID 且打开 iCloud 钥匙串的 iPhone 上恢复。',
  'backup.local.confirmTitle': '恢复这份备份吗？',
  'backup.local.confirmBody': '你当前的数据将被这份备份替换，且无法撤销。',
  'backup.local.fileCreatedLabel': '创建时间',
  'backup.local.fileExpensesLabel': '支出',
  'backup.local.fileExpenses': { other: '{count} 笔支出' },
  'backup.local.fileSizeLabel': '文件大小',
  'backup.local.fileNameLabel': '文件',
  'backup.local.restoreButton': '恢复',
  'backup.local.exportDone': '备份文件已创建。请把它保存在安全的地方。',
  'backup.local.restoreDone': '备份已恢复。',
  'backup.local.openingRestore': '从备份文件恢复',
  'backup.local.error.notBackup': '这不是 SpendMate 备份文件。请选择 SpendMate 导出的文件。',
  'backup.local.error.tooLargeFile':
    '这个文件太大了。备份文件最大 40 MB，记录非常多时可能装不进一个文件。',

  'companion.backupDone.soft': '备份好了。你的每一天都安全了。',
  'companion.backupDone.cheeky': '备份好了。连你最糟糕的那个星期二也安全了。',
  'companion.backupDone.roast': '备份好了。你的黑历史从此永存云端。',
  'companion.backupDone.plain': '备份完成。',
  'companion.backupRestored.soft': '欢迎回来。一切都在。',
  'companion.backupRestored.cheeky': '从云端回来啦。一样不少。',
  'companion.backupRestored.roast': '恢复好了。这台手机可要看紧点。',
  'companion.backupRestored.plain': '备份已恢复。',
};
