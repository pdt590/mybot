import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "ไม่สามารถเริ่ม MyBot ได้",
  "startup.failedBody": "{message}\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ ดูขั้นตอนการกู้คืนได้ในคู่มือแก้ไขปัญหา",
  "startup.damagedDataBody":
    "ข้อมูล MyBot ในคอมพิวเตอร์เครื่องนี้เสียหาย และ MyBot เปิดข้อมูลนี้ไม่ได้ ข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ\n\nอย่าลบโฟลเดอร์ข้อมูลของ MyBot ให้ทำสำเนาโฟลเดอร์ไว้ก่อนลองอีกครั้ง หาก MyBot ยังเปิดไม่ได้หลังจากลองหลายครั้ง จะมีหน้าต่างกู้คืนแสดงขึ้น คุณสามารถส่งออกข้อมูลวินิจฉัยจากหน้าต่างนั้นแล้วส่งไฟล์มาพร้อมรายงานของคุณ",
  "startup.archiveChangedTitle": "ไฟล์ของ MyBot ถูกเปลี่ยนแปลง",
  "startup.archiveChangedBody":
    "โปรแกรมอื่นได้เปลี่ยนไฟล์ app.asar ของ MyBot ตอนนี้ MyBot ยังทำงานอยู่ แต่จะเปิดไม่ได้หลังจากคุณออกจากแอป\n\nหากต้องการซ่อมแซม MyBot ให้ติดตั้งใหม่ ข้อมูลในเครื่องของคุณจะยังอยู่",
  "startup.filesDamagedBody":
    "ไฟล์บางไฟล์ของ MyBot เสียหายหรือหายไป\n\nหากต้องการซ่อมแซม MyBot ให้ติดตั้งใหม่ ข้อมูลในเครื่องของคุณจะยังอยู่",
  "startup.newerDataUpdatingTitle": "กำลังอัปเดต MyBot",
  "startup.newerDataUpdatingBody":
    "MyBot เวอร์ชันที่ใหม่กว่าได้บันทึกข้อมูลของคุณไว้ MyBot จะติดตั้งเวอร์ชันล่าสุดแล้วเปิดอีกครั้ง\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  "startup.newerDataTitle": "ติดตั้ง MyBot เวอร์ชันล่าสุด",
  "startup.newerDataBody":
    "MyBot เวอร์ชันที่ใหม่กว่าได้บันทึกข้อมูลของคุณไว้ และเวอร์ชันนี้ ({version}) เปิดข้อมูลนั้นไม่ได้ ติดตั้งเวอร์ชันล่าสุดเพื่อเปิดข้อมูลของคุณ\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  "startup.newerDataQuit": "ออก",
  "startup.newerDataLoopTitle": "MyBot เวอร์ชันล่าสุดเปิดไม่สำเร็จ",
  "startup.newerDataLoopBody":
    "MyBot เวอร์ชันที่ใหม่กว่าได้บันทึกข้อมูลของคุณไว้ และเวอร์ชันนี้ ({version}) เปิดข้อมูลนั้นไม่ได้ MyBot {loopVersion} หยุดทำงานก่อนเปิดเสร็จหลายครั้งติดต่อกัน จึงจะไม่ติดตั้งซ้ำอีก\n\nติดตั้งเวอร์ชันที่ใหม่กว่า {loopVersion} เมื่อมีให้ใช้ หากต้องการความช่วยเหลือ ให้เปิดคู่มือ\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  "startup.missingDataTitle": "MyBot ไม่พบเอเจนต์และแชตของคุณ",
  "startup.missingDataBody":
    "คอมพิวเตอร์นี้มีโฟลเดอร์เอเจนต์จากการใช้ MyBot ครั้งก่อน แต่ไฟล์ข้อมูลของ MyBot หายไป หากดำเนินการต่อ MyBot จะเริ่มโดยไม่มีเอเจนต์และแชต โฟลเดอร์เอเจนต์จะยังอยู่\n\nหากคุณมีข้อมูลสำรอง ให้ออกจาก MyBot แล้วกู้คืนโฟลเดอร์ข้อมูลของ MyBot ก่อน",
  "startup.missingDataStart": "เริ่มแบบว่าง",
  "startup.windowBlockedTitle": "MyBot เปิดหน้าต่างไม่ได้",
  "startup.windowBlockedBody":
    "ซอฟต์แวร์ความปลอดภัยในคอมพิวเตอร์เครื่องนี้อาจหยุดหน้าต่าง MyBot ไว้ ติดตั้ง MyBot เวอร์ชันล่าสุด แล้วเริ่มอีกครั้ง หาก MyBot ยังเปิดไม่ได้ ให้เพิ่ม MyBot.exe เป็นแอปพลิเคชันที่เชื่อถือได้ในซอฟต์แวร์ความปลอดภัย Smart App Control ในความปลอดภัยของ Windows ไม่มีการตั้งค่านี้\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  "startup.windowBlockedUpdatingBody":
    "ซอฟต์แวร์ความปลอดภัยในคอมพิวเตอร์เครื่องนี้อาจหยุดหน้าต่าง MyBot ไว้ MyBot จะติดตั้งเวอร์ชันล่าสุดแล้วเปิดอีกครั้ง\n\nข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  "startup.recoveryWindowTitle": "การกู้คืน MyBot",
  "startup.recoveryTitle": "MyBot เปิดไม่สำเร็จ",
  "startup.recoveryBody": {
    other: "MyBot {version} หยุดทำงานก่อนเปิดเสร็จ {count} ครั้งติดต่อกัน ข้อมูลในเครื่องของคุณไม่ได้ถูกรีเซ็ตหรือเขียนทับ",
  },
  "startup.recoveryHint":
    "ลองอีกครั้ง หรือติดตั้งเวอร์ชันล่าสุดที่เคยเปิดได้ หากต้องการความช่วยเหลือ ให้ส่งออกข้อมูลวินิจฉัยแล้วส่งไฟล์มาพร้อมรายงานของคุณ",
  "startup.recoveryHintLatest":
    "MyBot ไม่พบเวอร์ชันก่อนหน้าที่เปิดข้อมูลของคุณได้ ลองอีกครั้ง หรือติดตั้งเวอร์ชันล่าสุด หากต้องการความช่วยเหลือ ให้ส่งออกข้อมูลวินิจฉัยแล้วส่งไฟล์มาพร้อมรายงานของคุณ",
  "startup.recoveryHintDamagedData":
    "ข้อมูล MyBot ในคอมพิวเตอร์เครื่องนี้เสียหาย MyBot เวอร์ชันอื่นก็เปิดข้อมูลนี้ไม่ได้ อย่าลบโฟลเดอร์ข้อมูล ให้เปิดโฟลเดอร์แล้วทำสำเนาไว้ จากนั้นส่งออกข้อมูลวินิจฉัยแล้วส่งไฟล์มาพร้อมรายงานของคุณ",
  "startup.recoveryRetry": "ลองอีกครั้ง",
  "startup.recoveryExportDiagnostics": "ส่งออกข้อมูลวินิจฉัย",
  "startup.recoveryOpenDataFolder": "เปิดโฟลเดอร์ข้อมูล",
  "startup.recoveryQuit": "ออก",
  "startup.recoveryDiagnosticsSaved": "บันทึกไฟล์ข้อมูลวินิจฉัยแล้ว",
  "startup.recoveryActionFailed": "MyBot ไม่สามารถดำเนินการนี้ได้",
  "startup.databaseTitle": "กำลังเตรียมข้อมูลของคุณ",
  "startup.databaseBody": "MyBot จะเปิดเองเมื่อเสร็จแล้ว",
  "startup.databaseReading": "กำลังอ่านข้อมูลของคุณ",
  "startup.databaseReadAmount": "{read} จาก {total}",
  "startup.databaseUpdating": "กำลังอัปเดตข้อมูลของคุณสำหรับเวอร์ชันนี้",
  "startup.databaseChecking": "กำลังตรวจสอบว่าข้อมูลของคุณเสียหายหรือไม่",
} as const satisfies PartialTranslation<typeof source>;
