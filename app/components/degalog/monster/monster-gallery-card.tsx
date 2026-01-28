import { MonsterWithDetails } from "@/app/types";
import {
  getDefaultElementProps,
  getElementProps,
  getSolidElementProps,
} from "@/lib/elementUtils";
import { MonsterElementName } from "@/types";
import Image from "next/image";

export default function MonsterGalleryCard({
  monster,
}: {
  monster: MonsterWithDetails;
}) {
  const mainElementTheme = getSolidElementProps(
    monster.element.name as MonsterElementName
  );

  const transparentTheme = getElementProps(
    monster.element.name as MonsterElementName
  );

  const mainTheme = getDefaultElementProps(
    monster.element.name as MonsterElementName
  );
  const bgColorClass = mainElementTheme?.bgColorClass || "bg-gray-200";
  const bgColorTransparentClass =
    transparentTheme?.bgColorClass || "bg-gray-200/50";
  const bgColorThemeClass = mainTheme?.bgColorClass || "bg-gray-200";
  return (
    <div
      className={`monster-gallery-card rounded-[24px] p-[40px] ${bgColorThemeClass} text-white mb-[40px]`}>
      <div className="w-full overflow-x-scroll md:overflow-hidden">
        <div className="flex flex-col gap-[20px] w-fit md:w-full min-w-[750px] md:min-w-[initial]">
          <div className="monster-gallery-card-top flex flex-col gap-[20px]">
            <div className="monster-gallery-card-top-title grid grid-cols-2 font-sans-paragraph font-bold text-2xl leading-8">
              <div className="">Galeri</div>
              <div className="">Kartu</div>
            </div>
            <div className="horizontal-bar w-full h-[1px] bg-white"></div>
          </div>
          <div className="monster-gallery-card-content grid grid-cols-[auto_1px_auto] gap-[20px]">
            <div className="gallery-contents flex flex-col gap-[10px]">
              <div className="btns flex gap-[10px] font-sans-paragraph font-medium text-xs leading-4">
                <button
                  className={
                    "shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border border-white text-white"
                  }>
                  Avatar
                </button>
                <button className="shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border border-white/20 text-white">
                  Evolusi 1
                </button>
                <button className="shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border border-white/20 text-white">
                  Evolusi 2
                </button>
              </div>
              <div className="monster-gallery-container relative w-full aspect-[380/305]">
                {/* <Image
                  src="/assets/degalog/monster/monster-gallery.png"
                  alt=""
                  fill
                  className="monster-gallery opacity-0"
                  style={{ objectFit: "contain" }}
                /> */}
              </div>
            </div>
            <div className="vertical-bar bg-white"></div>
            <div className="card-contents flex flex-col gap-[50px]">
              <div className="btns flex gap-[10px] font-sans-paragraph font-medium text-xs leading-4">
                <button
                  className={`shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border border-white text-white`}>
                  Portrait
                </button>
                <button className="shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border  border-white/20">
                  Landscape
                </button>
                {/* <button className="shrink-0 px-[20px] py-[10px] bg-white/20 rounded-[8px] border border-red-300 text-red-100">
                  Fanart
                </button> */}
              </div>
              <div className="monster-card-container relative w-full aspect-[380/264]">
                <Image
                  src={monster.cardImage || ""}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 375px, 50vw"
                  className="monster-card"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
