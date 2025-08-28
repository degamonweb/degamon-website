import { RocketLaunchIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import PopularCollectionsCards from "./popular-collections-cards";
import HomePagination from "./home-pagination";

export default function PopularSeasonCollections() {
  return (
    <div className="popular-season-collections flex flex-col gap-[40px] p-[30px] bg-white rounded-[12px] border border-neutral-300">
      {/* Baris Judul */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[10px]">
          <div className="bg-blue-500 text-white rounded-[4px] flex items-center justify-center w-[30px] h-[30px]">
            <RocketLaunchIcon width={18} height={18} weight="fill" />
          </div>
          <div className="font-sans-paragraph text-[20px] font-semibold leading-7 text-blue-500">
            Koleksi terpopuler musim ini
          </div>
        </div>
        <div className="font-sans-paragraph text-sm font-semibold text-blue-400">
          Lihat selengkapnya
        </div>
      </div>

      {/* Baris Konten */}
      <PopularCollectionsCards />
      <div className="pagination-wrapper flex justify-center">
        <HomePagination colorTheme="blue" />
      </div>
    </div>
  );
}
