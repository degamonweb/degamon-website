"use client";

import { ListIcon } from "@phosphor-icons/react";

export default function HamburgerBtn() {
  return (
    <button className="navbar-btn p-[10px] bg-white text-red-500 rounded-[4px]">
      <ListIcon
        weight="bold"
        className="w-[14px] md:w-[16px] lg:w-[18px] h-[14px] md:h-[16px] lg:h-[18px]"
      />
    </button>
  );
}
