import BestTeams from "@/app/components/degalog/monster/best-teams";
import Breadcrumb from "@/app/components/degalog/monster/breadcrumb";
import Btns from "@/app/components/degalog/monster/btns";
import BtnsRightFixed from "@/app/components/degalog/monster/btns-right-fixed";
import MonsterBgAbsolute from "@/app/components/degalog/monster/monster-bg-absolute";
import MonsterDetails from "@/app/components/degalog/monster/monster-details";
import MonsterGalleryCard from "@/app/components/degalog/monster/monster-gallery-card";
import MonsterProfile from "@/app/components/degalog/monster/monster-profile";
import MonsterStats from "@/app/components/degalog/monster/monster-stats";
import { Degamon } from "@/app/types";
import { degamonData, hiddenMonsterNames } from "@/lib/degamonData";
import prisma from "@/lib/prisma";
import { MonsterWithDetails } from "@/app/types";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Monster - Degamon",
  description: "Halaman Detail Monster Degamon",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // const monster

  // const getMonsterDetail = (id: string): Degamon | undefined => {
  //   const monsterNumber = parseInt(id);
  //   const monster = degamonData.find(
  //     (monster) => monster.number === monsterNumber
  //   );
  //   return monster;
  // };

  const { id } = await params;
  const monsterDetail = await prisma.monsters.findFirst({
    where: { number: id },
    include: {
      element: true,
      additionalElement: true,
      weaknesses: true,
      creator: true,
      illustrator: true,
    },
  });

  if (!monsterDetail) {
    notFound();
  }

  const isHiddenMonster = hiddenMonsterNames.includes(monsterDetail.name);

  if (isHiddenMonster) {
    notFound();
  }

  const tags = [id, monsterDetail.element.indonesian_name];

  if (monsterDetail.additionalElement) {
    tags.push(monsterDetail.additionalElement.indonesian_name);
  }

  return (
    <div className="detail-main-container relative mt-[20px] md:mt-[50px]">
      <MonsterBgAbsolute monster={monsterDetail} />
      {/* <BtnsRightFixed monster={monsterDetail} /> */}
      {/* FIXME: Kode di dalam komponen-komponen sulit dibaca */}
      <Breadcrumb monster={monsterDetail} />
      <MonsterProfile tags={tags} monster={monsterDetail} />
      <Btns monster={monsterDetail} />
      <MonsterDetails monster={monsterDetail} />
      {/* <MonsterStats /> */}
      {/* <MonsterGalleryCard monster={monsterDetail} /> */}
      {/* <BestTeams /> */}
    </div>
  );
}
