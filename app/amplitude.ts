"use client";

let isInitialized = false;

/**
 * Menginisialisasi Amplitude (autocapture + session replay).
 * Hanya boleh dipanggil setelah pengunjung menyetujui cookie. SDK dimuat lewat
 * dynamic import agar tidak diunduh sebelum ada persetujuan.
 */
export async function initAmplitude() {
  if (typeof window === "undefined" || isInitialized) return;
  isInitialized = true;

  const amplitude = await import("@amplitude/unified");
  amplitude.initAll("77ffa29de5c75f77fd7c90c8a7c3e8e1", {
    analytics: { autocapture: true },
    sessionReplay: { sampleRate: 1 },
  });
}
