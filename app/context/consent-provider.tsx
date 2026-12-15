"use client";

import {
  CONSENT_COOKIE_DAYS,
  CONSENT_COOKIE_NAME,
} from "@/constants/cookies";
import {
  clearTrackingData,
  ConsentStatus,
  getConsentStatus,
} from "@/lib/consent";
import { setCookie } from "@/lib/cookies";
import { createContext, ReactNode, useCallback, useEffect, useState } from "react";

export type ConsentContextValue = {
  /** Pilihan pengunjung saat ini. */
  status: ConsentStatus;
  /** false sampai cookie consent selesai dibaca di browser (menghindari flash banner). */
  isReady: boolean;
  /** Apakah banner sedang ditampilkan. */
  isBannerOpen: boolean;
  accept: () => void;
  reject: () => void;
  /** Membuka kembali banner agar pengunjung bisa mengubah pilihan. */
  openSettings: () => void;
};

export const ConsentContext = createContext<ConsentContextValue | undefined>(
  undefined,
);

type ConsentProviderProps = {
  children: ReactNode;
};

export default function ConsentProvider({ children }: ConsentProviderProps) {
  const [status, setStatus] = useState<ConsentStatus>("unknown");
  const [isReady, setIsReady] = useState(false);
  const [isBannerOpen, setIsBannerOpen] = useState(false);

  // Cookie hanya bisa dibaca di browser, sehingga pembacaan dilakukan setelah mount.
  useEffect(() => {
    const saved = getConsentStatus();
    setStatus(saved);
    setIsBannerOpen(saved === "unknown");
    setIsReady(true);

    // Skrip analitik bisa menulis ulang datanya saat halaman di-unload setelah
    // persetujuan dicabut, jadi sisa data dibersihkan lagi pada pemuatan berikutnya.
    if (saved === "denied") {
      void clearTrackingData();
    }
  }, []);

  const accept = useCallback(() => {
    setCookie(CONSENT_COOKIE_NAME, "granted", CONSENT_COOKIE_DAYS);
    setStatus("granted");
    setIsBannerOpen(false);
  }, []);

  const reject = useCallback(() => {
    const wasGranted = getConsentStatus() === "granted";
    setCookie(CONSENT_COOKIE_NAME, "denied", CONSENT_COOKIE_DAYS);
    setStatus("denied");
    setIsBannerOpen(false);

    // Skrip analitik yang sudah berjalan hanya bisa dihentikan dengan memuat ulang halaman.
    if (wasGranted) {
      clearTrackingData().finally(() => window.location.reload());
    }
  }, []);

  const openSettings = useCallback(() => setIsBannerOpen(true), []);

  return (
    <ConsentContext.Provider
      value={{ status, isReady, isBannerOpen, accept, reject, openSettings }}>
      {children}
    </ConsentContext.Provider>
  );
}
