import type { Entry } from '../catalogue-types';
import type { enBackup } from '../en-backup';

// iCloud Keychain is พวงกุญแจ iCloud and iOS Settings is การตั้งค่า, as the iPhone shows them.
export const thBackup: { readonly [Key in keyof typeof enBackup]: Entry } = {
  'backup.title': 'สำรองข้อมูล',

  'backup.tooLarge': 'ข้อมูลสำรองครั้งล่าสุดใหญ่เกินกว่าจะส่ง ทุกอย่างยังอยู่บน iPhone เครื่องนี้',
  'backup.empty': 'ยังไม่มีอะไรให้สำรอง เพิ่มรายจ่ายก่อนแล้วค่อยกลับมานะ',

  'backup.deletePending':
    'ข้อมูลสำรองจะถูกลบทันทีที่ SpendMate ออนไลน์ ระหว่างนี้จะไม่มีอะไรถูกส่งเพิ่ม',

  'backup.restore.working': 'กำลังกู้คืน…',
  'backup.restore.unsupported':
    'ข้อมูลสำรองนี้สร้างจาก SpendMate เวอร์ชันใหม่กว่า อัปเดตแอปก่อนแล้วค่อยกู้คืน',
  'backup.restore.wrongKey': 'กุญแจบน iPhone เครื่องนี้เปิดข้อมูลสำรองนี้ไม่ได้',
  'backup.restore.damaged': 'ข้อมูลสำรองนี้เสียหาย กู้คืนไม่ได้',

  'backup.error.network': 'ติดต่อ SpendMate ไม่ได้ ลองใหม่อีกสักครู่นะ',
  'backup.error.keychain':
    'พวงกุญแจ iCloud ไม่ยอมเก็บกุญแจ เลยยังไม่ได้สำรองอะไร ตรวจดูว่าเปิดไว้ในการตั้งค่าของ iOS แล้ว',
  'backup.error.tooLarge': 'ข้อมูลสำรองนี้ใหญ่เกินกว่าจะส่ง ทุกอย่างยังอยู่บน iPhone เครื่องนี้',
  'backup.retry': 'ลองอีกครั้ง',
  'backup.error.generic': 'ไม่สำเร็จ ลองอีกครั้งนะ',

  'backup.local.subtitle': 'ไฟล์เข้ารหัสที่คุณเก็บเอง',
  'backup.local.chip': 'ไฟล์',
  'backup.local.newChip': 'ใหม่',
  'backup.local.rowSub': 'ไฟล์เข้ารหัส · ไม่มีเซิร์ฟเวอร์',
  'backup.local.lastTitle': 'ข้อมูลสำรองล่าสุด',
  'backup.local.lastNone': 'ยังไม่มีไฟล์สำรอง',
  'backup.local.lastNoneSub': 'ส่งออกไฟล์หนึ่งแล้วเก็บไว้ในที่ปลอดภัย',
  'backup.local.encryptedChip': 'เข้ารหัสแล้ว · ไฟล์ในเครื่อง',
  'backup.local.export': 'ส่งออกไฟล์สำรอง',
  'backup.local.exporting': 'กำลังสร้างไฟล์สำรอง…',
  'backup.local.restore': 'กู้คืนจากไฟล์',
  'backup.local.opening': 'กำลังเปิดไฟล์…',
  'backup.local.restoreNote':
    'เลือกไฟล์สำรองของ SpendMate ขนาดไม่เกิน 40 MB จะยังไม่มีอะไรเปลี่ยนจนกว่าคุณจะยืนยัน',
  'backup.local.noteTitle': 'เฉพาะไฟล์ในเครื่อง ไม่มีเซิร์ฟเวอร์',
  'backup.local.noteBody':
    'ไฟล์นี้เข้ารหัสแล้ว กุญแจอยู่ในพวงกุญแจ iCloud ของคุณ จึงกู้คืนได้บน iPhone ที่ใช้ Apple ID เดียวกันและเปิดพวงกุญแจ iCloud ไว้',
  'backup.local.confirmTitle': 'กู้คืนข้อมูลสำรองนี้ไหม?',
  'backup.local.confirmBody': 'ข้อมูลปัจจุบันของคุณจะถูกแทนที่ด้วยข้อมูลสำรองนี้ และย้อนกลับไม่ได้',
  'backup.local.fileCreatedLabel': 'สร้างเมื่อ',
  'backup.local.fileExpensesLabel': 'รายจ่าย',
  'backup.local.fileExpenses': { other: 'รายจ่าย {count} รายการ' },
  'backup.local.fileSizeLabel': 'ขนาดไฟล์',
  'backup.local.fileNameLabel': 'ไฟล์',
  'backup.local.restoreButton': 'กู้คืน',
  'backup.local.exportDone': 'สร้างไฟล์สำรองแล้ว เก็บไว้ในที่ปลอดภัยนะ',
  'backup.local.restoreDone': 'กู้คืนข้อมูลสำรองแล้ว',
  'backup.local.openingRestore': 'กู้คืนจากไฟล์สำรอง',
  'backup.local.error.notBackup':
    'นี่ไม่ใช่ไฟล์สำรองของ SpendMate โปรดเลือกไฟล์ที่ SpendMate ส่งออก',
  'backup.local.error.tooLargeFile':
    'ไฟล์นี้ใหญ่เกินไป ไฟล์สำรองมีขนาดได้ไม่เกิน 40 MB และประวัติที่ใหญ่มากอาจใส่ในไฟล์เดียวไม่พอ',

  'companion.backupDone.soft': 'สำรองแล้ว วันของคุณปลอดภัยดี',
  'companion.backupDone.cheeky': 'สำรองแล้ว แม้แต่วันอังคารที่แย่ที่สุดก็ปลอดภัยแล้ว',
  'companion.backupDone.roast': 'สำรองแล้ว ความพลาดทั้งหลายขึ้นไปอยู่บนคลาวด์ตลอดกาล',
  'companion.backupDone.plain': 'สำรองข้อมูลเสร็จแล้ว',
  'companion.backupRestored.soft': 'ยินดีต้อนรับกลับ ทุกอย่างอยู่ครบ',
  'companion.backupRestored.cheeky': 'กลับมาจากคลาวด์แล้ว ไม่มีอะไรหาย',
  'companion.backupRestored.roast': 'กู้คืนแล้ว คราวนี้อย่าทำโทรศัพท์หายอีกนะ',
  'companion.backupRestored.plain': 'กู้คืนข้อมูลสำรองแล้ว',
};
