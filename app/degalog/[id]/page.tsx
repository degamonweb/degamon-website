import { hiddenMonsterNames } from "@/lib/degamonData";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import MonsterMain from "@/app/components/degalog/monster/monster-main";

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

  return <MonsterMain monster={monsterDetail} tags={tags} />;
}
