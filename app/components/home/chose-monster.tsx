// chose-monster.tsx
import ChoseYourMonster from "./chose-your-monster";
import ChoseYourMonsterSwiper from "./chose-your-monster-swiper";
import HomePagination from "./home-pagination";
import MonsterCardsWrapper from "./monster-cards-wrapper";
import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";

export default function ChoseMonster() {
  return (
    <>
      <section className="chose-monster-section pt-[50px] flex flex-col gap-[50px]">
        {/* Bagian Running Text Merah di Atas */}
        <div className="running-text-section bg-red-500 text-white overflow-hidden whitespace-nowrap relative py-[20px]">
          <div className="animate-marquee flex items-center gap-[30px]">
            {/* Mengulang konten agar animasi berjalan mulus */}
            {Array(10)
              .fill(null)
              .map((_, i) => (
                <div key={i} className="flex items-center gap-[30px]">
                  <StarFourIcon width={32} height={32} weight="fill" />
                  <span className="font-sans-paragraph text-[20px] leading-7 font-semibold">
                    Berburu Monster, Mulai Sekarang!
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Konten Utama */}
        <div className="content-section px-[40px]">
          <div className="content-subsection container mx-auto flex flex-col gap-[40px]">
            <ChoseYourMonster />
            {/* TODO: Buat swiper 2 baris */}
            {/* <MonsterCardsWrapper />
            <div className="pagination-wrapper flex justify-center">
              <HomePagination />
            </div> */}
            <ChoseYourMonsterSwiper />
          </div>
        </div>
      </section>
    </>
  );
}
