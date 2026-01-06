"use client";

import { Degamon, MonsterWithDetails } from "@/app/types";
import { getSolidElementProps } from "@/lib/elementUtils";
import { MonsterElementName } from "@/types";
import { CaretRightIcon } from "@phosphor-icons/react";
import Link from "next/link";

export default function Breadcrumb({
  monster,
}: {
  monster: MonsterWithDetails;
}) {
  // const color = getSolidElementProps(monster.mainElement as MonsterElementName);
  const bgColorClass = /* color ? color.bgColorClass : */ "bg-red-50";
  const bgColorClass2 = /* color ? color.bgColorClass : */ "bg-red-500";
  const textColorClass = /*  color ? color.textColorClass : */ "text-red-500";
  const textColorClass2 = "text-white";
  return (
    <div className="flex items-center gap-[10px] mb-[40px] md:mb-[50px]">
      <Link
        href="/"
        className={`px-[12px] py-[6px] ${bgColorClass} rounded-[4px] font-sans-paragraph font-medium text-xs leading-4 ${textColorClass}`}>
        Beranda
      </Link>
      <CaretRightIcon
        format="bold"
        className={`w-[12px] h-[12px] ${textColorClass}`}
      />
      <Link
        href="/degalog"
        className={`px-[12px] py-[6px] ${bgColorClass} rounded-[4px] font-sans-paragraph font-medium text-xs leading-4 ${textColorClass}`}>
        DegaLog
      </Link>
      <CaretRightIcon
        format="bold"
        className={`w-[12px] h-[12px] ${textColorClass}`}
      />
      <Link
        href="./"
        className={`px-[12px] py-[6px] ${bgColorClass2} rounded-[4px] font-sans-paragraph font-semibold text-xs leading-4 ${textColorClass2}`}>
        {monster.name}
      </Link>
    </div>
  );
}
