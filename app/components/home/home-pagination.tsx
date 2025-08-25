// home-pagination.tsx
"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export default function HomePagination() {
  return (
    <div className="home-pagination flex items-center justify-center gap-spacing-4">
      <button className="pagination-left-btn w-10 h-10 rounded-full border-2 border-red-500 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        <ArrowLeftIcon width={24} height={24} weight="bold" />
      </button>
      <div className="pagination-dots-wrapper flex items-center gap-spacing-2">
        {/* Contoh: Dot pertama aktif */}
        <div className="pagination-dot w-4 h-4 rounded-full border-2 border-red-500 flex items-center justify-center p-spacing-0-5 cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full bg-red-500"></div>
        </div>
        <div className="pagination-dot w-4 h-4 rounded-full border-2 border-red-500 flex items-center justify-center p-spacing-0-5 cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full"></div>
        </div>
        <div className="pagination-dot w-4 h-4 rounded-full border-2 border-red-500 flex items-center justify-center p-spacing-0-5 cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full"></div>
        </div>
        <div className="pagination-dot w-4 h-4 rounded-full border-2 border-red-500 flex items-center justify-center p-spacing-0-5 cursor-pointer">
          <div className="pagination-dot-core w-full h-full rounded-full"></div>
        </div>
      </div>
      <button className="pagination-right-btn w-10 h-10 rounded-full border-2 border-red-500 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors">
        <ArrowRightIcon width={24} height={24} weight="bold" />
      </button>
    </div>
  );
}
