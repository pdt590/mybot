import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "MyBot tidak dapat membaca sesi yang tersimpan. Keyring asli mungkin terkunci atau tidak ditemukan. Pulihkan aksesnya dan mulai ulang server sebelum Anda masuk lagi atau mengatur ulang Brankas.",
  "status.host.registered": "MyBot ini telah didaftarkan untuk akses WebRTC.",
  "status.host.keyRotated": "Kunci server berubah. Perangkat tidak perlu dipasangkan ulang.",
  "status.host.identityUpdated": "Identitas server diperbarui.",
  "status.host.starting": "Memulai host WebRTC…",
  "status.host.ready": "MyBot ini siap menerima koneksi WebRTC.",
  "status.host.readyEmailSubject": "Server MyBot Anda siap",
  "status.host.readyEmailTitle": "Server Anda siap",
  "status.host.readyEmailInstructions":
    "Masuk ke MyBot dengan alamat email ini. Lalu pilih {name} dari daftar server Anda.",
  "status.host.readyEmailOpen": "Buka MyBot",
  "status.host.readyEmailHelp": "Perlu bantuan? Balas email ini.",
  "status.host.readyEmailFooter": "Anda menerima email ini karena memesan server khusus.",
  "status.host.computerLinkEmailSubject": "Siapkan MyBot di komputer Anda",
  "status.host.computerLinkEmailIntro": "Buka email ini di komputer Anda. Ponsel Anda menunggunya.",
  "status.host.computerLinkEmailStepInstall": "Unduh dan instal MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Masuk dengan alamat email ini.",
  "status.host.computerLinkEmailStepPhone": "Kembali ke ponsel Anda. Ponsel terhubung sendiri.",
  "status.host.computerLinkEmailDownload": "Unduh MyBot",
  "status.host.computerLinkEmailFooter":
    "Anda menerima email ini karena Anda memintanya di aplikasi MyBot di ponsel Anda.",
  "status.host.signalLost": "Perangkat lain belum dapat menjangkau MyBot ini. MyBot sedang menghubungkan kembali.",
  "status.host.stopping": "Menjadikan MyBot ini pribadi…",
  "status.host.private": "MyBot ini bersifat pribadi.",
  "status.host.removed": "MyBot ini telah dihapus dari akun Anda. Publikasikan lagi untuk membagikannya.",
} as const satisfies PartialTranslation<typeof source>;
