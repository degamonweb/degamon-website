import { CONSENT_COOKIE_NAME, VISITOR_ID_NAME } from "@/constants/cookies";
import { deleteCookie, getCookie, getCookieNames } from "@/lib/cookies";

export type ConsentStatus = "unknown" | "granted" | "denied";

/**
 * Membaca pilihan consent dari cookie. Hanya boleh dipanggil di browser.
 * @returns {ConsentStatus} "unknown" jika pengunjung belum memilih.
 */
export const getConsentStatus = (): ConsentStatus => {
  if (typeof document === "undefined") return "unknown";
  const value = getCookie(CONSENT_COOKIE_NAME);
  return value === "granted" || value === "denied" ? value : "unknown";
};

/**
 * Cek apakah pengunjung sudah menyetujui cookie analitik.
 * Dipakai sebagai penjaga sebelum mengirim event ke layanan analitik.
 */
export const hasAnalyticsConsent = (): boolean =>
  getConsentStatus() === "granted";

// Awalan cookie milik Google Analytics, Amplitude, dan Contentsquare.
const TRACKING_COOKIE_PREFIXES = ["_ga", "_gid", "_gat", "_cs_", "AMP_"];
const TRACKING_STORAGE_PREFIXES = [
  "AMP_",
  "EXP_",
  "amplitude.",
  "_cs",
  "_uxa",
];
const TRACKING_IDB_PATTERNS = ["amp_session_replay_events", "AMP_diagnostics"];

/**
 * Menghapus data yang dibuat oleh layanan analitik dan penghitung pengunjung:
 * cookie, localStorage, dan IndexedDB (buffer session replay Amplitude).
 * Dipanggil ketika pengunjung menolak atau mencabut persetujuan.
 */
export const clearTrackingData = async () => {
  if (typeof window === "undefined") return;

  getCookieNames()
    .filter((name) =>
      TRACKING_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix)),
    )
    .forEach(deleteCookie);
  deleteCookie(VISITOR_ID_NAME);

  try {
    Object.keys(window.localStorage)
      .filter((key) =>
        TRACKING_STORAGE_PREFIXES.some((prefix) => key.startsWith(prefix)),
      )
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // localStorage bisa diblokir oleh pengaturan browser; abaikan.
  }

  try {
    const databases = (await window.indexedDB.databases?.()) ?? [];
    databases
      .map((db) => db.name)
      .filter((name): name is string => !!name)
      .filter((name) =>
        TRACKING_IDB_PATTERNS.some((pattern) => name.includes(pattern)),
      )
      .forEach((name) => window.indexedDB.deleteDatabase(name));
  } catch {
    // indexedDB.databases() belum didukung di semua browser; abaikan.
  }
};
