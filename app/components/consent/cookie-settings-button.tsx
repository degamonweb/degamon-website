"use client";

import useConsent from "@/hooks/useConsent";

/**
 * Tombol di footer untuk membuka kembali banner agar pilihan cookie bisa diubah.
 */
export default function CookieSettingsButton() {
  const { openSettings } = useConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className="hover:text-white hover:font-medium transition-colors duration-300 cursor-pointer">
      Pengaturan&nbsp;Cookie
    </button>
  );
}
