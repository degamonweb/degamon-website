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
import { degamonData } from "@/lib/degamonData";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const getMonsterDetail = (id: string): Degamon | undefined => {
    const monsterNumber = parseInt(id);
    const monster = degamonData.find(
      (monster) => monster.number === monsterNumber
    );
    return monster;
  };

  const { id } = await params;
  const monsterDetail = getMonsterDetail(id);

  if (!monsterDetail) {
    return <div>Monster tidak ditemukan</div>;
  }

  const tags = [id, monsterDetail.mainElement];

  if (monsterDetail.additionalElement) {
    tags.push(monsterDetail.additionalElement);
  }

  return (
    <div className="detail-main-container relative mt-[20px] md:mt-[50px]">
      <MonsterBgAbsolute monster={monsterDetail} />
      {/* <BtnsRightFixed monster={monsterDetail} /> */}
      <Breadcrumb monster={monsterDetail} />
      <MonsterProfile tags={tags} monster={monsterDetail} />
      <Btns monster={monsterDetail} />
      <MonsterDetails monster={monsterDetail} />
      {/* <MonsterStats /> */}
      <MonsterGalleryCard monster={monsterDetail} />
      {/* <BestTeams /> */}
    </div>
  );
}
