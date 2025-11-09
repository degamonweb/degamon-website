"use client";

import {
  ListBulletsIcon,
  NoteBlankIcon,
  ShareIcon,
} from "@phosphor-icons/react";

export default function BtnsRightFixed() {
  return (
    <div className="btns-right md:hidden p-[14px] rounded-[8px] bg-red-50 border-[0.5px] border-red-500 fixed bottom-[10vh] right-[20px] z-50">
      <div className="btn-right-group flex flex-col gap-[10px]">
        <button className="btn-right">
          <NoteBlankIcon className="w-[20px] h-[20px] text-red-500" />
        </button>
        <div className="horizontal-bar w-full h-[1px] bg-red-100"></div>
        <button className="btn-right">
          <ListBulletsIcon className="w-[20px] h-[20px] text-red-500" />
        </button>
        <div className="horizontal-bar w-full h-[1px] bg-red-100"></div>
        <button className="btn-right">
          <ShareIcon className="w-[20px] h-[20px] text-red-500" />
        </button>
      </div>
    </div>
  );
}
