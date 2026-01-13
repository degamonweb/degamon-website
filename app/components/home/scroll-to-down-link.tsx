import { CaretDoubleDownIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import React from "react";

export default function ScrollToDownLink() {
  return (
    <Link
      href="/#choose-monster"
      className="scroll-cta flex flex-col items-center gap-[8px] md:gap-[10px] group active:scale-95 transition-all duration-300">
      <span className="font-sans-paragraph font-semibold text-xs md:text-sm leading-4 md:leading-5 text-center text-white">
        Gulir ke Bawah
      </span>
      <CaretDoubleDownIcon
        format="stroke"
        weight="light"
        className="text-white shrink-0 w-[16px] md:w-[20px] h-[16px] md:h-[20px] transition-transform duration-300 group-hover:translate-y-1"
      />
    </Link>
  );
}
