"use client";

import { Button } from "./ui/button";
import { ListIcon } from "@phosphor-icons/react";

export default function HamburgerBtn() {
  return (
    <Button className="navbar-btn p-[10px] bg-white text-red-500 rounded-[4px]">
      <ListIcon width={18} height={18} />
    </Button>
  );
}
