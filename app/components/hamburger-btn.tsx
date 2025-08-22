"use client";

import { ListIcon } from "@phosphor-icons/react";

export default function HamburgerBtn() {
  return (
    <button className="navbar-btn p-[10px] bg-white text-red-500 rounded-[4px]">
      <ListIcon width={18} height={18} weight="bold" />
    </button>
  );
}
