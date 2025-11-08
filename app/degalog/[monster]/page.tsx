import BestTeams from "@/app/components/degalog/monster/best-teams";
import Breadcrumb from "@/app/components/degalog/monster/breadcrumb";
import Btns from "@/app/components/degalog/monster/btns";
import BtnsRightFixed from "@/app/components/degalog/monster/btns-right-fixed";
import MonsterDetails from "@/app/components/degalog/monster/monster-details";
import MonsterGalleryCard from "@/app/components/degalog/monster/monster-gallery-card";
import MonsterProfile from "@/app/components/degalog/monster/monster-profile";
import MonsterStats from "@/app/components/degalog/monster/monster-stats";
import Navbar from "@/app/components/degalog/navbar";
import Footer from "@/app/components/footer";

export default async function Page({
  params,
}: {
  params: Promise<{ monster: string }>;
}) {
  // const { monster } = await params;
  return (
    <div className="detail-main-container relative">
      <BtnsRightFixed />
      <div className="detail-top-container px-[20px] md:px-[40px] py-[50px] md:py-[40px]">
        <Navbar />
        <Breadcrumb />
        <MonsterProfile
          monsterId="0001"
          name="Lumery"
          tags={["0001", "Tumbuhan", "Listrik", "Penyerang Spesial"]}
        />
        <Btns />
        <MonsterDetails />
        <MonsterStats />
        <MonsterGalleryCard />
        <BestTeams />
      </div>
      <Footer />
    </div>
  );
}
