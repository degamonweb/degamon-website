"use client";

import { Degamon } from "@/app/types";
import { getSolidElementProps } from "@/lib/elementUtils";
import { MonsterElementName } from "@/types";
import {
  ListBulletsIcon,
  NoteBlankIcon,
  ShareIcon,
} from "@phosphor-icons/react";

export default function BtnsRightFixed({ monster }: { monster: Degamon }) {
  const color = getSolidElementProps(monster.mainElement as MonsterElementName);
  const textColorClass = color ? color.textColorClass : "text-red-500";
  const bgColorClass = color ? color.bgColorClass : "bg-red-50";
  const bgColorClass2 = color ? color.bgColorClass : "bg-red-100";
  const borderColorClass = color ? color.borderColorClass : "border-red-500";

  return (
    <div
      className={`btns-right md:hidden p-[14px] rounded-[8px] ${bgColorClass} border-[0.5px] ${borderColorClass} fixed bottom-[10vh] right-[20px] z-50`}>
      <div className="btn-right-group flex flex-col gap-[10px]">
        <button className="btn-right">
          <NoteBlankIcon className={`w-[20px] h-[20px] ${textColorClass}`} />
        </button>
        <div className={`horizontal-bar w-full h-[1px] ${bgColorClass2}`}></div>
        <button className="btn-right">
          <ListBulletsIcon className={`w-[20px] h-[20px] ${textColorClass}`} />
        </button>
        <div className={`horizontal-bar w-full h-[1px] ${bgColorClass2}`}></div>
        <button className="btn-right">
          <ShareIcon className={`w-[20px] h-[20px] ${textColorClass}`} />
        </button>
      </div>
    </div>
  );
}
