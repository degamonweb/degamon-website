"use client";

import { CaretRightIcon } from "@phosphor-icons/react";
import Link from "next/link";

export default function Breadcrumb() {
  return (
    <div className="">
      <Link href="/">Beranda</Link>
      <CaretRightIcon format="bold" className="w-[12px] h-[12px]" />
      <Link href="/degalog">DegaLog</Link>
      <CaretRightIcon format="bold" className="w-[12px] h-[12px]" />
      <Link href="./">Lumery</Link>
    </div>
  );
}
