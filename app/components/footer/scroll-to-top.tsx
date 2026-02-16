"use client";

import { useLenisScroll } from "@/hooks/useLenisScroll";
import { CaretDoubleUpIcon } from "@phosphor-icons/react";
import React from "react";

export default function ScrollToTop() {
  const { smoothScroll } = useLenisScroll();

  return (
    <button
      onClick={() => smoothScroll("#")}
      className="on-top-btn static flex flex-col items-center cursor-pointer active:scale-95 transition-all duration-300 group shrink-0 md:h-fit md:translate-y-[-100%]">
      <CaretDoubleUpIcon
        width={14}
        height={14}
        className="text-black transition-all duration-300 group-hover:-translate-y-1 shrink-0"
      />
      <div className="hidden lg:block font-sans-paragraph font-medium text-xs leading-4 text-black">
        Tap Untuk Kembali
      </div>
      <div className="lg:hidden font-sans-paragraph font-medium text-xs leading-4 text-black">
        Kembali
      </div>
    </button>
  );
}
