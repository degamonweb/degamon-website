// home-pagination.tsx
"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export default function HomePagination() {
  return (
    <div className="home-pagination flex items-center justify-center gap-[20px]">
      <button
        disabled
        className="pagination-left-btn text-red-300 cursor-not-allowed">
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper flex items-center gap-[8px]">
        {/* Contoh: Dot pertama aktif */}
        <div className="pagination-dot w-5 h-5 rounded-full border border-red-500 flex items-center justify-center p-[5px] cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full bg-red-500 border border-red-500"></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full border border-red-300"></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full border border-red-300"></div>
        </div>
        <div className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full border border-red-300"></div>
        </div>
      </div>
      <button className="pagination-right-btn text-red-500 cursor-pointer">
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </div>
  );
}
