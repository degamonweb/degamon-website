import { PawPrintIcon, PuzzlePieceIcon } from "@phosphor-icons/react/dist/ssr";
import { MonsterWithDetails } from "@/app/types";
import WorldsElements from "./worlds-elements";
import { elements as Element } from "@/generated/prisma/client";
import dynamic from "next/dynamic";
import { DegamonBadge } from "../ui/degamon-badge";
import OverviewShell from "./overview-shell";

const StackedCardCarousel = dynamic(() => import("./stacked-card-carousel"), {
  loading: () => (
    <div className="w-full h-[480px] bg-neutral-200 animate-pulse rounded-lg"></div>
  ),
});

const headingClass =
  "w-full max-w-[752px] text-center font-pixel-headline text-[44px] md:text-[64px] lg:text-[80px] leading-[44px] md:leading-[64px] lg:leading-[80px] text-black";

// Figma overviewMonsterSection: Jersey 10 60/54 (-2%) on sm, 80/70 from md.
const monsterHeadingClass =
  "w-full max-w-[752px] text-center font-pixel-headline text-[60px] leading-[54px] tracking-[-0.02em] md:text-[80px] md:leading-[70px] md:tracking-normal text-[#2e2e2e]";

export default function Overview({
  monsters,
  elements,
}: {
  monsters: MonsterWithDetails[];
  elements: Element[];
}) {
  return (
    <div className="overview-subsection max-w-[1536px] mx-auto relative">
      <OverviewShell
        top={
          <div className="overview-monster-section flex flex-col items-center gap-[40px] px-[clamp(16px,7.6vw,32px)] md:px-[clamp(24px,4.8vw,50px)] py-[10px] md:py-[20px]">
            <div className="title-container flex flex-col items-center gap-[20px] w-full">
              <DegamonBadge icon={<PawPrintIcon size={12} />}>
                Mari Berkenalan
              </DegamonBadge>
              <h3 className={monsterHeadingClass}>
                <span className="text-red-500">Waspada!</span> Monster Degamon
                Baru Telah Lepas ke Arena!
              </h3>
            </div>
            <StackedCardCarousel monsters={monsters} />
          </div>
        }
        bottom={
          <div className="overview-element-section flex flex-col items-center gap-[40px] px-[20px] md:px-[50px] py-[10px] md:py-[20px]">
            <div className="title-container flex flex-col items-center gap-[20px] w-full">
              <DegamonBadge icon={<PuzzlePieceIcon size={12} />}>
                Klasifikasi Elemen
              </DegamonBadge>
              <h3 className={headingClass}>
                Jenis <span className="text-red-500">Elemen</span> yang
                Membentuk Dunia
              </h3>
            </div>
            <WorldsElements elements={elements} />
          </div>
        }
      />
    </div>
  );
}
