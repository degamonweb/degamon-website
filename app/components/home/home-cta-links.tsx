"use client";

import { sendClickCTAEvent } from "@/lib/ga";
import { BellSimpleIcon, BinocularsIcon } from "@phosphor-icons/react";
import Link from "next/link";
import React from "react";

export default function HomeCTALinks() {
  const handleGetInfo = () => {
    sendClickCTAEvent({ cta_type: "get_info", source: "home" });
  };

  const handleExploreMonster = () => {
    sendClickCTAEvent({ cta_type: "explore_monster", source: "home" });
  };

  return (
    <>
      <Link
        href="https://www.instagram.com/degamonofficial.id"
        target="_blank"
        className="information-cta text-red-500 bg-red-50 flex items-center gap-[6px] md:gap-[7px] px-[30px] py-[10px] rounded-sm hover:bg-red-100 active:scale-95 transition-all duration-300"
        onClick={handleGetInfo}>
        <BellSimpleIcon className="shrink-0 w-[15px] md:w-[18px] lg:w-[20px] h-[15px] md:h-[18px] lg:h-[20px]" />
        <span className="font-sans-paragraph font-medium text-xs md:text-sm lg:text-base leading-4 md:leading-5 lg:leading-6 text-center">
          Dapatkan Info Resmi
        </span>
      </Link>
      <Link
        href="/degalog"
        className="degapedia-cta text-white bg-red-500 flex items-center gap-[7px] px-[30px] py-[10px] rounded-sm transition-all duration-300 hover:bg-red-700 active:scale-95"
        onClick={handleExploreMonster}>
        <BinocularsIcon className="shrink-0 w-[15px] md:w-[18px] lg:w-[20px] h-[15px] md:h-[18px] lg:h-[20px]" />
        <span className="font-sans-paragraph font-medium text-xs md:text-sm lg:text-base leading-4 md:leading-5 lg:leading-6 text-center">
          Lihat Semua Monster
        </span>
      </Link>
    </>
  );
}
