"use client";

import {
  ListBulletsIcon,
  LockIcon,
  NoteBlankIcon,
  ShareIcon,
} from "@phosphor-icons/react";

export default function Btns() {
  return (
    <div className="">
      <div className="btns-left grid grid-cols-2 gap-[10px] mb-[40px]">
        <button className="flex justify-center items-center px-[20px] py-[10px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs leading-4 text-red-500">
          Deskripsi
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] py-[10px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs leading-4 text-red-500 opacity-50">
          <span>Kisah Monster</span>
          <LockIcon className="w-[16px] h-[16px]" />
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] py-[10px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs leading-4 text-red-500 opacity-50">
          <span>Buku Konsep</span>
          <LockIcon className="w-[16px] h-[16px]" />
        </button>
        <button className="flex justify-center items-center gap-[8px] px-[20px] py-[10px] rounded-[8px] bg-red-50 border border-red-500 font-sans-paragraph font-medium text-xs leading-4 text-red-500 opacity-50">
          <span>Unduh Aset</span>
          <LockIcon className="w-[16px] h-[16px]" />
        </button>
      </div>
      <div className="btns-right hidden">
        <div className="btn-right-group">
          <button className="btn-right">
            <NoteBlankIcon className="w-[26px] h-[26px]" />
          </button>
          <div className="vertical-bar"></div>
          <button className="btn-right">
            <ListBulletsIcon className="w-[26px] h-[26px]" />
          </button>
          <div className="vertical-bar"></div>
          <button className="btn-right">
            <ShareIcon className="w-[26px] h-[26px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
