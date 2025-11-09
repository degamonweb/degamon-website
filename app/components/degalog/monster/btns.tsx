"use client";

import {
  ListBulletsIcon,
  LockIcon,
  NoteBlankIcon,
  ShareIcon,
} from "@phosphor-icons/react";

export default function Btns() {
  return (
    <div className="btns md:flex md:flex-wrap md:justify-between gap-[10px] mb-[40px] md:mb-[50px]">
      <div className="btns-left grid grid-cols-2 md:grid-cols-4 gap-[10px]">
        <button className="flex justify-center items-center px-[20px] lg:px-[30px] py-[10px] lg:py-[15px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs lg:text-base leading-4 lg:leading-6 text-red-500">
          Deskripsi
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] lg:px-[30px] py-[10px] lg:py-[15px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs lg:text-base leading-4 lg:leading-6 text-red-500 opacity-50">
          <span>Kisah Monster</span>
          <LockIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] lg:px-[30px] py-[10px] lg:py-[15px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs lg:text-base leading-4 lg:leading-6 text-red-500 opacity-50">
          <span>Buku Konsep</span>
          <LockIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] lg:px-[30px] py-[10px] lg:py-[15px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs lg:text-base leading-4 lg:leading-6 text-red-500 opacity-50">
          <span>Unduh Aset</span>
          <LockIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
        </button>
      </div>
      <div className="btns-right hidden md:flex items-center p-[14px] md:px-[20px] md:py-[10px] rounded-[8px] bg-red-50 border-[0.5px] border-red-500">
        <div className="btn-right-group flex items-center gap-[20px]">
          <button className="btn-right">
            <NoteBlankIcon className="w-[20px] lg:w-[26px] h-[20px] lg:h-[26px] text-red-500" />
          </button>
          <div className="vertical-bar w-[1px] h-[20px] lg:h-[34px] bg-red-100"></div>
          <button className="btn-right">
            <ListBulletsIcon className="w-[20px] lg:w-[26px] h-[20px] lg:h-[26px] text-red-500" />
          </button>
          <div className="vertical-bar w-[1px] h-[20px] lg:h-[34px] bg-red-100"></div>
          <button className="btn-right">
            <ShareIcon className="w-[20px] lg:w-[26px] h-[20px] lg:h-[26px] text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
