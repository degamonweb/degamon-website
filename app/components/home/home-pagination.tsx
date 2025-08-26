// home-pagination.tsx
"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export default function HomePagination({
  colorTheme = "red",
}: {
  colorTheme?: "red" | "blue";
}) {
  let textColor300 = "";
  let textColor500 = "";
  let borderColor500 = "";
  let borderColor300 = "";
  let bgColor500 = "";

  if (colorTheme === "red") {
    textColor300 = "text-red-300";
    textColor500 = "text-red-500";
    borderColor500 = "border-red-500";
    borderColor300 = "border-red-300";
    bgColor500 = "bg-red-500";
  } else if (colorTheme === "blue") {
    textColor300 = "text-blue-300";
    textColor500 = "text-blue-500";
    borderColor500 = "border-blue-500";
    borderColor300 = "border-blue-300";
    bgColor500 = "bg-blue-500";
  }

  return (
    <div className="home-pagination flex items-center justify-center gap-[20px]">
      <button
        disabled
        className={`pagination-left-btn ${textColor300} cursor-not-allowed`}>
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper flex items-center gap-[8px]">
        {/* Contoh: Dot pertama aktif */}
        <div
          className={`pagination-dot w-5 h-5 rounded-full border ${borderColor300} flex items-center justify-center p-[5px] cursor-pointer`}>
          <div
            className={`pagination-dot-core w-full h-full rounded-full ${bgColor500} border ${borderColor500}`}></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div
            className={`pagination-dot-core w-full h-full rounded-full border ${borderColor300}`}></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div
            className={`pagination-dot-core w-full h-full rounded-full border ${borderColor300}`}></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div
            className={`pagination-dot-core w-full h-full rounded-full border ${borderColor300}`}></div>
        </div>
      </div>
      <button className={`pagination-right-btn ${textColor500} cursor-pointer`}>
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </div>
  );
}
