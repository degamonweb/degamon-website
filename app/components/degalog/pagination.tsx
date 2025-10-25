"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

export default function Pagination() {
  return (
    <div className="pagination">
      <div className="pagination-prev text-red-200">
        <CaretLeftIcon weight="bold" className="w-[12px] h-[12px]" />
        <div className="">Sebelumnya</div>
      </div>
      <div className="pagination-numbers-container">
        <div className="pagination-number">1</div>
        <div className="pagination-number">2</div>
        <div className="pagination-number">3</div>
        <div className="pagination-number">...</div>
        <div className="pagination-number">20</div>
      </div>
      <div className="pagination-next text-red-500">
        <div className="">Berikutnya</div>
        <CaretRightIcon weight="bold" className="w-[12px] h-[12px]" />
      </div>
    </div>
  );
}
