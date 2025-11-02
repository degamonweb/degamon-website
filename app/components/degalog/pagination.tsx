"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

export default function Pagination() {
  return (
    <div className="pagination flex justify-between font-sans-paragraph text-xs leading-4">
      <div className="pagination-prev flex items-center gap-[4px] text-red-200">
        <CaretLeftIcon weight="bold" className="w-[12px] h-[12px]" />
        <div className="">Sebelumnya</div>
      </div>
      <div className="pagination-numbers-container flex gap-[5px]">
        <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-red-500 text-white">
          1
        </button>
        <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
          2
        </button>
        <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
          3
        </button>
        <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
          ...
        </button>
        <button className="pagination-number flex justify-center items-center w-[20px] h-[20px] rounded-[2px] bg-white text-red-500">
          20
        </button>
      </div>
      <div className="pagination-next flex items-center gap-[4px] text-red-500">
        <div className="">Berikutnya</div>
        <CaretRightIcon weight="bold" className="w-[12px] h-[12px]" />
      </div>
    </div>
  );
}
