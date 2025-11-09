"use client";

import { CaretRightIcon } from "@phosphor-icons/react";
import Link from "next/link";

export default function Breadcrumb() {
  return (
    <div className="flex items-center gap-[10px] mb-[40px] md:mb-[50px]">
      <Link
        href="/"
        className="px-[12px] py-[6px] bg-red-50 rounded-[4px] font-sans-paragraph font-medium text-xs leading-4 text-red-300">
        Beranda
      </Link>
      <CaretRightIcon
        format="bold"
        className="w-[12px] h-[12px] text-red-300"
      />
      <Link
        href="/degalog"
        className="px-[12px] py-[6px] bg-red-50 rounded-[4px] font-sans-paragraph font-medium text-xs leading-4 text-red-300">
        DegaLog
      </Link>
      <CaretRightIcon
        format="bold"
        className="w-[12px] h-[12px] text-red-300"
      />
      <Link
        href="./"
        className="px-[12px] py-[6px] bg-red-500 rounded-[4px] font-sans-paragraph font-semibold text-xs leading-4 text-white">
        Lumery
      </Link>
    </div>
  );
}
