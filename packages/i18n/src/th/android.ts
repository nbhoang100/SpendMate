import type { Entry } from '../catalogue-types';
import type { enAndroid } from '../en-android';

// Android's own wording: “โทรศัพท์เครื่องนี้” for the phone, Google Play for purchases, the gallery
// for pictures, and no Apple product named anywhere.
export const thAndroid: { readonly [Key in keyof typeof enAndroid]: Entry } = {
  'capture.share.headline': 'บันทึกใบเสร็จเป็นรูป แล้วเลือกรูปนั้นในหน้าสแกน เราจะอ่านยอดเงินให้',
  'capture.wallet.headline':
    'โทรศัพท์เครื่องนี้ไม่มี Apple Pay ส่งต่ออีเมลใบเสร็จของบัตรมา แล้วรายการจะโผล่ขึ้นมาเอง',
  'capture.widgets.headline':
    'กดค้างที่ว่างบนหน้าจอหลัก แตะวิดเจ็ต แล้วเพิ่ม SpendMate สแกนคิวอาร์และเพิ่มด่วนก็วางไว้ในการตั้งค่าด่วนได้ด้วย',

  'backup.tooLarge': 'ข้อมูลสำรองครั้งล่าสุดใหญ่เกินกว่าจะส่ง ทุกอย่างยังอยู่บนโทรศัพท์เครื่องนี้',
  'backup.restore.wrongKey': 'กุญแจบนโทรศัพท์เครื่องนี้เปิดข้อมูลสำรองนี้ไม่ได้',
  'backup.error.keychain': 'โทรศัพท์เครื่องนี้ไม่ยอมเก็บกุญแจ เลยยังไม่ได้สำรองอะไร ลองอีกครั้งนะ',
  'backup.error.tooLarge': 'ข้อมูลสำรองนี้ใหญ่เกินกว่าจะส่ง ทุกอย่างยังอยู่บนโทรศัพท์เครื่องนี้',
  'backup.local.noteBody':
    'ไฟล์นี้เข้ารหัสแล้ว กุญแจอยู่ในพื้นที่จัดเก็บที่ปลอดภัยของโทรศัพท์เครื่องนี้ จึงกู้คืนได้บนเครื่องนี้',

  'capture.email.sub': 'โทรศัพท์เครื่องนี้ยังไม่มีที่อยู่สำหรับส่งต่อ',
  'capture.scan.tip': 'ถ้าไม่มีโค้ดให้สแกน กดปุ่มสแกนค้างไว้เพื่อเพิ่มด่วน',

  'looks.restore.none': 'ไม่มีอะไรให้กู้คืนในบัญชี Google นี้',
  'looks.restore.failed': 'เชื่อมต่อ Google Play ไม่ได้ ลองใหม่อีกครั้งนะ',
  'max.cta.waiting': 'กำลังรอ Google Play…',
  'max.terms.storeOff': 'ตอนนี้ยังซื้อ Max ไม่ได้: Google Play ไม่ตอบสนอง',
  'max.sub.backup': 'สำรองข้อมูลแบบเข้ารหัส และประวัติทั้งหมด',
  'max.note.backup': 'สำรองข้อมูลแบบเข้ารหัส',
  'max.welcome.win.more': 'โหล โหมดเดินทาง และสมุดประจำปี',

  'privacy.ai.device.title': 'บนโทรศัพท์เครื่องนี้เท่านั้น',
  'privacy.ai.device.unavailable': 'บน Android SpendMate ไม่มีโมเดลที่รันบนเครื่องได้',
  'privacy.leaves.device.none': 'ไม่มีอะไรด้าน AI ทุกอย่างคำนวณบนโทรศัพท์เครื่องนี้',
  'receiptEmail.deviceMode': 'ปิดอยู่ขณะที่ AI ทำงานบนโทรศัพท์เครื่องนี้',
  'receiptEmail.deviceMode.body':
    'อีเมลใบเสร็จต้องให้เซิร์ฟเวอร์ของเราอ่านเมลของคุณ จึงปิดไว้ขณะที่ SpendMate ให้ AI ทำงานบนโทรศัพท์เครื่องนี้ สแกนใบเสร็จแทนได้',

  'scan.handoff.store': 'โทรศัพท์เครื่องนี้ไม่มี {wallet}',
  'scan.handoff.savedQr':
    'บันทึก QR ลงแกลเลอรีแล้ว: สแกนจากรูปในแอปธนาคารได้เลย กลับมาเมื่อไหร่เดี๋ยวถามนะ',
  'sharing.saved': 'บันทึกลงแกลเลอรีแล้ว',
  'sharing.photosOff': 'SpendMate ยังไม่ได้รับสิทธิ์เข้าถึงรูป',

  'startup.failedSub': 'ไม่มีอะไรหายนะ ลองใหม่อีกครั้ง ถ้ายังเป็นอยู่ ให้รีสตาร์ทโทรศัพท์',

  'capture.alerts.time': 'สิบวินาที ครั้งเดียว',
  'capture.alerts.step1': 'เปิด SpendMate ในการเข้าถึงการแจ้งเตือน',
  'capture.alerts.step1Chip': 'การเข้าถึงการแจ้งเตือน → SpendMate',
  'capture.alerts.step2': 'เปิดการแจ้งเตือนของแอปธนาคารและวอลเล็ตไว้',
  'capture.alerts.step3': 'ทุกรายการรอในกล่องขาเข้าจนถึงตอนปิดวัน',
  'capture.alerts.step3Chip': 'กล่องขาเข้า',
  'capture.alerts.tip':
    'รหัส OTP การจ่ายที่ไม่สำเร็จ และโปรโมชันจะถูกข้าม รายการที่อีเมลจับได้แล้วจะไม่ถูกเพิ่มซ้ำ',
  'capture.alerts.privacy':
    'อ่านบนเครื่องนี้ก่อน SpendMate อ่านเฉพาะการแจ้งเตือนจากธนาคารและวอลเล็ตของคุณ จากนั้นเซิร์ฟเวอร์ของเราอ่านซ้ำอีกครั้ง โดยได้รับข้อความและจำนวนเงินในแจ้งเตือน รวมถึงยอดคงเหลือถ้ามีระบุไว้ เลขยาว ๆ เช่น เลขบัญชี เลขบัตร และเบอร์โทร จะถูกซ่อนก่อนส่ง',
  // Android has no model to keep on the phone, so the step's card does not offer that.
  'capture.alerts.actionAdd': 'อนุญาตการเข้าถึงการแจ้งเตือน',
  'capture.alerts.actionOpen': 'ตั้งค่าการเข้าถึงการแจ้งเตือน',

  'widgetsGuide.title': 'วิดเจ็ตและไทล์',
  'widgetsGuide.home.title': 'วิดเจ็ตบนหน้าจอหลัก',
  'widgetsGuide.home.largeWhat': 'ยอดที่เหลือ รายจ่ายล่าสุดของวันนี้ พร้อมสแกนคิวอาร์และเพิ่มด่วน',
  'widgetsGuide.home.step1': 'แตะค้างที่ที่ว่างบนหน้าจอหลัก',
  'widgetsGuide.home.step2': 'แตะวิดเจ็ต แล้วหา SpendMate',
  'widgetsGuide.home.step3':
    'แตะค้าง วันนี้ใช้ได้ หรือ วันนี้ แล้วลากไปวาง ขยาย วันนี้ใช้ได้ ให้กว้างขึ้นเพื่อให้มีสแกนคิวอาร์และเพิ่มด่วน',
  // Settings pages: the receipts read and the money kept on this phone.

  // Capture: Android reads bank alerts through Notification access, not a Shortcuts automation.
  'notify.quiet.soft':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} SpendMate ยังมีสิทธิ์เข้าถึงการแจ้งเตือนอยู่ไหม?',
  'notify.quiet.cheeky':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} ประหยัดสุด ๆ หรือ SpendMate เสียสิทธิ์เข้าถึงการแจ้งเตือน?',
  'notify.quiet.roast':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} ถ้าคุณไม่ใช่นักบุญ ก็ SpendMate เสียสิทธิ์เข้าถึงการแจ้งเตือนแล้ว',
  'notify.quiet.plain':
    '{count} วันแล้วที่ไม่มีอะไรจาก {way} ตรวจสอบว่า SpendMate ยังมีสิทธิ์เข้าถึงการแจ้งเตือน',
};
