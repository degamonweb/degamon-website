"use client";

import { MonsterWithDetails } from "@/app/types";
import Breadcrumb from "./breadcrumb";
import Btns from "./btns";
import MonsterBgAbsolute from "./monster-bg-absolute";
import MonsterDetails from "./monster-details";
import MonsterProfile from "./monster-profile";
import { useEffect } from "react";
import { sendViewMonsterDetailEvent } from "@/lib/ga";

export default function MonsterMain({
  monster,
  tags,
}: {
  monster: MonsterWithDetails;
  tags: string[];
}) {
  useEffect(() => {
    // Google Analytics
    sendViewMonsterDetailEvent({
      monster_number: monster.number,
      monster_name: monster.name,
    });
  }, []);

  return (
    <main className="detail-main-container relative mt-[20px] md:mt-[50px]">
      <MonsterBgAbsolute monster={monster} />
      {/* <BtnsRightFixed monster={monster} /> */}
      {/* FIXME: Kode di dalam komponen-komponen sulit dibaca */}
      <Breadcrumb monster={monster} />
      <MonsterProfile tags={tags} monster={monster} />
      <Btns monster={monster} />
      <MonsterDetails monster={monster} />
      {/* <MonsterStats /> */}
      {/* <MonsterGalleryCard monster={monster} /> */}
      {/* <BestTeams /> */}
    </main>
  );
}
