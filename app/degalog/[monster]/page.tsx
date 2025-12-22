import BestTeams from "@/app/components/degalog/monster/best-teams";
import Breadcrumb from "@/app/components/degalog/monster/breadcrumb";
import Btns from "@/app/components/degalog/monster/btns";
import BtnsRightFixed from "@/app/components/degalog/monster/btns-right-fixed";
import MonsterBgAbsolute from "@/app/components/degalog/monster/monster-bg-absolute";
import MonsterDetails from "@/app/components/degalog/monster/monster-details";
import MonsterGalleryCard from "@/app/components/degalog/monster/monster-gallery-card";
import MonsterProfile from "@/app/components/degalog/monster/monster-profile";
import MonsterStats from "@/app/components/degalog/monster/monster-stats";

export default async function Page({
  params,
}: {
  params: Promise<{ monsterId: string }>;
}) {
  const { monsterId } = await params;
  return (
    <div className="detail-main-container relative mt-[20px] md:mt-[50px]">
      <MonsterBgAbsolute monsterId={monsterId} />
      <BtnsRightFixed />
      <Breadcrumb />
      <MonsterProfile
        monsterId="0001"
        name="Lumery"
        tags={["0001", "Tumbuhan", "Listrik", "Penyerang Spesial"]}
      />
      <Btns />
      <MonsterDetails />
      {/* <MonsterStats /> */}
      <MonsterGalleryCard />
      {/* <BestTeams /> */}
    </div>
  );
}
