import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot gagal dimulai",
  "startup.failedBody":
    "{message}\n\nData lokal Anda tidak direset atau ditimpa. Lihat langkah pemulihan di panduan pemecahan masalah.",
  "startup.damagedDataBody":
    "Data MyBot di komputer ini rusak dan MyBot tidak dapat membukanya. Data lokal Anda tidak direset atau ditimpa.\n\nJangan hapus folder data MyBot. Buat salinan folder sebelum mencoba lagi. Jika MyBot tidak terbuka setelah beberapa kali dicoba, jendela pemulihan akan muncul. Di sana Anda dapat mengekspor data diagnostik dan mengirim filenya bersama laporan Anda.",
  "startup.archiveChangedTitle": "File MyBot berubah",
  "startup.archiveChangedBody":
    "Program lain mengubah file app.asar milik MyBot. MyBot masih berjalan, tetapi tidak akan bisa dibuka lagi setelah Anda keluar.\n\nUntuk memperbaiki MyBot, pasang ulang aplikasinya. Data lokal Anda tetap tersimpan.",
  "startup.filesDamagedBody":
    "Beberapa file MyBot rusak atau hilang.\n\nUntuk memperbaiki MyBot, pasang ulang aplikasinya. Data lokal Anda tetap tersimpan.",
  "startup.newerDataUpdatingTitle": "Memperbarui MyBot",
  "startup.newerDataUpdatingBody":
    "Versi MyBot yang lebih baru menyimpan data Anda. MyBot akan memasang versi terbaru, lalu terbuka kembali.\n\nData lokal Anda tidak direset atau ditimpa.",
  "startup.newerDataTitle": "Pasang MyBot terbaru",
  "startup.newerDataBody":
    "Versi MyBot yang lebih baru menyimpan data Anda dan versi ini ({version}) tidak dapat membukanya. Pasang versi terbaru untuk membuka data Anda.\n\nData lokal Anda tidak direset atau ditimpa.",
  "startup.newerDataQuit": "Keluar",
  "startup.newerDataLoopTitle": "MyBot terbaru gagal dibuka",
  "startup.newerDataLoopBody":
    "Versi MyBot yang lebih baru menyimpan data Anda dan versi ini ({version}) tidak dapat membukanya. MyBot {loopVersion} berhenti sebelum terbuka beberapa kali berturut-turut sehingga tidak dipasang ulang.\n\nPasang versi yang lebih baru dari {loopVersion} saat tersedia. Untuk mendapatkan bantuan, buka panduan.\n\nData lokal Anda tidak direset atau ditimpa.",
  "startup.missingDataTitle": "MyBot tidak menemukan agen dan chat Anda",
  "startup.missingDataBody":
    "Komputer ini memiliki folder agen dari penggunaan MyBot sebelumnya, tetapi file data MyBot tidak ada. Jika Anda melanjutkan, MyBot dimulai tanpa agen dan tanpa chat. Folder agen tetap ada.\n\nJika Anda memiliki cadangan, keluar dari MyBot dan pulihkan folder data MyBot terlebih dahulu.",
  "startup.missingDataStart": "Mulai kosong",
  "startup.windowBlockedTitle": "MyBot gagal membuka jendelanya",
  "startup.windowBlockedBody":
    "Perangkat lunak keamanan di komputer ini mungkin memblokir jendela MyBot. Pasang MyBot versi terbaru, lalu jalankan kembali. Jika MyBot masih tidak terbuka, tambahkan MyBot.exe sebagai aplikasi tepercaya di perangkat lunak keamanan Anda. Smart App Control di Windows Security tidak menyediakan pengaturan ini.\n\nData lokal Anda tidak direset atau ditimpa.",
  "startup.windowBlockedUpdatingBody":
    "Perangkat lunak keamanan di komputer ini mungkin memblokir jendela MyBot. MyBot akan memasang versi terbaru, lalu terbuka kembali.\n\nData lokal Anda tidak direset atau ditimpa.",
  "startup.recoveryWindowTitle": "Pemulihan MyBot",
  "startup.recoveryTitle": "MyBot gagal dibuka",
  "startup.recoveryBody": {
    other:
      "MyBot {version} berhenti sebelum terbuka sebanyak {count} kali berturut-turut. Data lokal Anda tidak direset atau ditimpa.",
  },
  "startup.recoveryHint":
    "Coba lagi atau pasang versi terakhir yang berhasil dibuka. Untuk mendapatkan bantuan, ekspor data diagnostik dan kirim filenya bersama laporan Anda.",
  "startup.recoveryHintLatest":
    "MyBot tidak menemukan versi lama yang dapat membuka data Anda. Coba lagi atau pasang versi terbaru. Untuk mendapatkan bantuan, ekspor data diagnostik dan kirim filenya bersama laporan Anda.",
  "startup.recoveryHintDamagedData":
    "Data MyBot di komputer ini rusak. Versi MyBot lain juga tidak dapat membukanya. Jangan hapus folder data. Buka folder itu dan buat salinan. Lalu ekspor data diagnostik dan kirim filenya bersama laporan Anda.",
  "startup.recoveryRetry": "Coba lagi",
  "startup.recoveryExportDiagnostics": "Ekspor data diagnostik",
  "startup.recoveryOpenDataFolder": "Buka folder data",
  "startup.recoveryQuit": "Keluar",
  "startup.recoveryDiagnosticsSaved": "File diagnostik disimpan.",
  "startup.recoveryActionFailed": "MyBot gagal melakukan tindakan ini.",
  "startup.databaseTitle": "Menyiapkan data Anda",
  "startup.databaseBody": "MyBot akan terbuka sendiri setelah selesai.",
  "startup.databaseReading": "Membaca data Anda",
  "startup.databaseReadAmount": "{read} dari {total}",
  "startup.databaseUpdating": "Memperbarui data Anda untuk versi ini",
  "startup.databaseChecking": "Memeriksa kerusakan pada data Anda",
} as const satisfies PartialTranslation<typeof source>;
