import {
  StarFourIcon,
  FireIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react/dist/ssr";
import PopularSeasonCollections from "./popular-season-collections";
import PopularMonthCollections from "./popular-month-collections";
import PopularDegamonCards from "./popular-degamon-cards";
import HomePagination from "./home-pagination";
import PopularCollectionsCards from "./popular-collections-cards";

export default function PopularCollections() {
  return (
    <section className="popular-collections-section bg-neutral-50 pt-[50px] flex flex-col gap-[50px]">
      {/* Bagian Running Text di Atas */}
      <div className="running-text-section bg-blue-500 text-white overflow-hidden whitespace-nowrap relative py-[20px]">
        <div className="animate-marquee flex items-center gap-[30px]">
          {/* Mengulang konten agar animasi berjalan mulus */}
          {Array(10)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="flex items-center gap-[30px]">
                <StarFourIcon width={32} height={32} weight="fill" />
                <span className="font-sans-paragraph text-[20px] leading-7 font-semibold">
                  Koleksi Terpopuler Saat Ini!
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Konten Utama */}
      <div className="content-section flex flex-col gap-[40px]">
        {/* Section: Musim Ini */}
        <div className="content-wrapper container mx-auto bg-white flex flex-col gap-[40px]">
          <div className="content-top-section flex justify-between items-center p-[30px] rounded-[12px] bg-white border border-neutral-300">
            <div className="content-title-wrapper flex items-center gap-[10px]">
              <div className="icon-wrapper bg-blue-500 text-white rounded-[4px] p-[6px] w-[30px] h-[30px] flex justify-center items-center">
                <RocketLaunchIcon width={18} height={18} weight="fill" />
              </div>
              <div className="content-title font-sans-paragraph text-[20px] leading-7 font-semibold text-blue-500">
                Koleksi terpopuler musim ini
              </div>
            </div>
            <div className="view-more font-sans-paragraph text-[16px] leading-6 font-medium text-blue-400">
              Lihat selengkapnya
            </div>
          </div>
          {/* TODO: Buat swiper */}
          <PopularCollectionsCards />
          <div className="pagination-wrapper flex justify-center">
            <HomePagination colorTheme="blue" />
          </div>
        </div>

        {/* Section: Bulan Ini */}
        <div className="content-wrapper container mx-auto bg-white rounded-[16px] flex flex-col gap-[40px]">
          <div className="content-top-section flex justify-between items-center p-[30px] rounded-[12px] bg-white border border-neutral-300">
            <div className="content-title-wrapper flex items-center gap-[10px]">
              <div className="icon-wrapper bg-blue-500 text-white rounded-[4px] p-[6px] w-[30px] h-[30px] flex justify-center items-center">
                <FireIcon width={18} height={18} weight="fill" />
              </div>
              <div className="content-title font-sans-paragraph text-[20px] leading-7 font-semibold text-blue-500">
                Koleksi terpopuler bulan ini
              </div>
            </div>
            <div className="view-more font-sans-paragraph text-[16px] leading-6 font-medium text-blue-400">
              Lihat selengkapnya
            </div>
          </div>
          {/* TODO: Buat swiper */}
          <PopularCollectionsCards />
          <div className="pagination-wrapper flex justify-center">
            <HomePagination colorTheme="blue" />
          </div>
        </div>
      </div>
    </section>
  );
}
