import type { Entry } from '../catalogue-types';
import type { enBackup } from '../en-backup';

// Plain です・ます for the sheet; the companion's lines at the end are casual.
export const jaBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': 'バックアップ',

  'backup.tooLarge':
    '前回のバックアップは大きすぎて送れませんでした。データはすべてこのiPhoneに残っています。',
  'backup.empty':
    'まだバックアップするものがありません。まず支出を追加してから戻ってきてください。',

  'backup.deletePending':
    'SpendMateがオンラインになり次第、バックアップを削除します。それまでは何も送信しません。',

  'backup.restore.working': '復元中…',
  'backup.restore.unsupported':
    'このバックアップは新しいバージョンのSpendMateで作られています。アプリをアップデートしてから復元してください。',
  'backup.restore.wrongKey': 'このiPhoneの鍵ではこのバックアップを開けません。',
  'backup.restore.damaged': 'このバックアップは破損しているため復元できません。',

  'backup.error.network': 'SpendMateに接続できませんでした。少ししてからもう一度お試しください。',
  'backup.error.keychain':
    'iCloudキーチェーンに鍵を保存できなかったため、バックアップしていません。「設定」でオンになっているか確認してください。',
  'backup.error.tooLarge':
    'このバックアップは大きすぎて送れません。データはすべてこのiPhoneに残っています。',
  'backup.retry': 'もう一度',
  'backup.error.generic': 'うまくいきませんでした。もう一度お試しください。',

  'backup.local.subtitle': '自分で保管する暗号化ファイル',
  'backup.local.chip': 'ファイル',
  'backup.local.newChip': '新着',
  'backup.local.rowSub': '暗号化ファイル · サーバーなし',
  'backup.local.lastTitle': '最新のバックアップ',
  'backup.local.lastNone': 'バックアップファイルはまだありません',
  'backup.local.lastNoneSub': '1つ書き出して、安全な場所に保存してください。',
  'backup.local.encryptedChip': '暗号化済み · ローカルファイル',
  'backup.local.export': 'バックアップファイルを書き出す',
  'backup.local.exporting': 'バックアップファイルを作成中…',
  'backup.local.restore': 'ファイルから復元',
  'backup.local.opening': 'ファイルを開いています…',
  'backup.local.restoreNote':
    'SpendMateのバックアップファイル（最大40 MB）を選んでください。確認するまで何も変わりません。',
  'backup.local.noteTitle': 'ローカルファイルのみ、サーバーなし',
  'backup.local.noteBody':
    'ファイルは暗号化されています。鍵はiCloudキーチェーンに残るので、同じApple IDでiCloudキーチェーンがオンのiPhoneで復元できます。',
  'backup.local.confirmTitle': 'このバックアップを復元しますか？',
  'backup.local.confirmBody': '現在のデータはこのバックアップに置き換わります。元に戻せません。',
  'backup.local.fileCreatedLabel': '作成日',
  'backup.local.fileExpensesLabel': '支出',
  'backup.local.fileExpenses': { other: '支出{count}件' },
  'backup.local.fileSizeLabel': 'ファイルサイズ',
  'backup.local.fileNameLabel': 'ファイル',
  'backup.local.restoreButton': '復元',
  'backup.local.exportDone': 'バックアップファイルを作成しました。安全な場所に保存してください。',
  'backup.local.restoreDone': 'バックアップを復元しました。',
  'backup.local.openingRestore': 'バックアップファイルから復元',
  'backup.local.error.notBackup':
    'これはSpendMateのバックアップファイルではありません。SpendMateが書き出したファイルを選んでください。',
  'backup.local.error.tooLargeFile':
    'このファイルは大きすぎます。バックアップファイルは最大40 MBで、履歴がとても大きいと1つのファイルに入らないことがあります。',

  'companion.backupDone.soft': 'バックアップ完了。毎日の記録はもう安心だよ。',
  'companion.backupDone.cheeky': 'バックアップ完了。最悪だった火曜日も、これで安全。',
  'companion.backupDone.roast': 'バックアップ完了。あの日の散財も、クラウドで永久保存。',
  'companion.backupDone.plain': 'バックアップが完了しました。',
  'companion.backupRestored.soft': 'おかえり。全部ここにあるよ。',
  'companion.backupRestored.cheeky': 'クラウドから帰還。抜けはなし。',
  'companion.backupRestored.roast': '復元完了。もうスマホはなくさないでね。',
  'companion.backupRestored.plain': 'バックアップを復元しました。',
};
