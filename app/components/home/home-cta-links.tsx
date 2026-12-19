"use client";

import { sendClickCTAEvent } from "@/lib/ga";
import { ArrowUpRightIcon, BellSimpleIcon } from "@phosphor-icons/react";
import Link from "next/link";
import React from "react";
import { DegamonButton, DegamonSplitContent } from "../ui/degamon-button";

export default function HomeCTALinks() {
  const handleGetInfo = () => {
    sendClickCTAEvent({ cta_type: "get_info", source: "home" });
  };

  const handleExploreMonster = () => {
    sendClickCTAEvent({ cta_type: "explore_monster", source: "home" });
  };

  return (
    <>
      <DegamonButton
        asChild
        hierarchy="secondary-color"
        size="hero"
        className="information-cta active:scale-95">
        <Link
          href="https://www.instagram.com/degamonofficial.id"
          target="_blank"
          onClick={handleGetInfo}>
          <BellSimpleIcon size={20} />
          Dapatkan Pengumuman
        </Link>
      </DegamonButton>
      <DegamonButton
        asChild
        hierarchy="primary"
        size="hero"
        split
        glow
        className="degapedia-cta active:scale-95">
        <Link href="/degalog" onClick={handleExploreMonster}>
          <DegamonSplitContent size="hero" icon={<ArrowUpRightIcon size={20} />}>
            Lihat Semua Monster
          </DegamonSplitContent>
        </Link>
      </DegamonButton>
    </>
  );
}
