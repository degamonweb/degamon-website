"use client";

import { CookieIcon } from "@phosphor-icons/react";
import Link from "next/link";
import useConsent from "@/hooks/useConsent";

/**
 * Banner persetujuan cookie. Tombol "Terima" dan "Tolak" dibuat setara
 * agar pengunjung bebas memilih. Situs tetap dapat dipakai jika ditolak.
 */
export default function CookieBanner() {
  const { isReady, isBannerOpen, status, accept, reject } = useConsent();

  if (!isReady || !isBannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      className="cookie-banner fixed z-[100] bottom-[16px] left-[16px] right-[16px] md:left-[40px] md:right-auto md:bottom-[24px] md:max-w-[440px] flex flex-col gap-[14px] p-[18px] rounded-[16px] border border-neutral-200 bg-white shadow-xl">
      <div className="flex items-center gap-[10px]">
        <CookieIcon size={24} weight="duotone" className="text-red-500" />
        <h2
          id="cookie-banner-title"
          className="font-sans-headline font-bold text-lg leading-6 text-black">
          Kami menggunakan cookie
        </h2>
      </div>
      <p
        id="cookie-banner-desc"
        className="font-sans-paragraph font-normal text-sm leading-5 text-neutral-600">
        Izinkan kami memakai Google Analytics, Amplitude (termasuk rekaman
        sesi), dan Contentsquare untuk memahami cara situs ini digunakan.
        Situs tetap bisa dipakai penuh jika kamu menolak. Pelajari selengkapnya
        di{" "}
        <Link
          href="/kebijakan-privasi"
          className="underline text-red-500 hover:text-red-700">
          Kebijakan Privasi
        </Link>
        .
      </p>
      {status !== "unknown" && (
        <p className="font-sans-paragraph font-medium text-xs leading-4 text-neutral-500">
          Pilihan saat ini: {status === "granted" ? "diterima" : "ditolak"}.
        </p>
      )}
      <div className="grid grid-cols-2 gap-[10px]">
        <button
          type="button"
          onClick={reject}
          className="py-[10px] rounded-full border border-neutral-300 bg-white font-sans-paragraph font-semibold text-sm leading-5 text-black cursor-pointer hover:bg-neutral-100 active:bg-neutral-200 transition-colors duration-300">
          Tolak
        </button>
        <button
          type="button"
          onClick={accept}
          className="py-[10px] rounded-full border border-red-500 bg-red-500 font-sans-paragraph font-semibold text-sm leading-5 text-white cursor-pointer hover:bg-red-600 active:bg-red-700 transition-colors duration-300">
          Terima
        </button>
      </div>
    </div>
  );
}
