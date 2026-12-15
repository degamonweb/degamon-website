"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { Suspense, useEffect } from "react";
import useConsent from "@/hooks/useConsent";
import ContentsquareTracker from "./contentsquare-tracker";

const isProduction = process.env.NEXT_PUBLIC_APP_ENV === "production";

/**
 * Memuat Google Analytics, Amplitude, dan Contentsquare hanya jika pengunjung
 * sudah menyetujui cookie dan aplikasi berjalan di lingkungan produksi.
 */
export default function AnalyticsLoader() {
  const { status } = useConsent();
  const isAllowed = isProduction && status === "granted";

  useEffect(() => {
    if (!isAllowed) return;
    import("@/app/amplitude").then(({ initAmplitude }) => initAmplitude());
  }, [isAllowed]);

  if (!isAllowed) return null;

  return (
    <>
      <Script
        id="contentsquare-tag"
        src="https://t.contentsquare.net/uxa/71d57a9a577c0.js"
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <ContentsquareTracker />
      </Suspense>
      <GoogleAnalytics gaId="G-PF27PCPEYS" />
    </>
  );
}
