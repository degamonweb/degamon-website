import { PawPrintIcon, PuzzlePieceIcon } from "@phosphor-icons/react/dist/ssr";
import { MonsterWithDetails } from "@/app/types";
import WorldsElements from "./worlds-elements";
import { elements as Element } from "@/generated/prisma/client";
import dynamic from "next/dynamic";

const OverviewCardsSwiper = dynamic(
  () => import("./overview-cards-swiper"),
  {
    loading: () => <div className="w-full h-[450px] bg-neutral-200 animate-pulse rounded-lg"></div>,
  }
);

export default function Overview({
  monsters,
  elements,
}: {
  monsters: MonsterWithDetails[];
  elements: Element[];
}) {
  return (
    <>
      <div
        className="overview-subsection max-w-[1536px] mx-auto relative bg-[url(/assets/home/bg-overview-mobile.webp)] md:bg-[url(/assets/home/bg-overview.webp)] bg-no-repeat"
        style={{ backgroundSize: "100% 100%" }}>
        <div className="overview-shape-bg hidden absolute z-[-1]"></div>
        <div className="overview-microsection flex flex-col gap-[60px] px-[30px] md:px-[50px] py-[50px] pb-[100px]">
          <div className="overview-monster-section flex flex-col gap-[40px]">
            <div className="title-container flex flex-col gap-[20px]">
              <div className="label-section-wrapper flex justify-center">
                <div className="font-sans-paragraph font-medium text-[8px] lg:text-[10px] leading-4 text-center text-neutral-500 w-[153px] lg:w-[160px] h-[24px] bg-neutral-200 border-[1px] border-neutral-300 flex justify-center items-center gap-[4px] rounded-[999px]">
                  <PawPrintIcon className="shrink-0 w-[10px] lg:w-[10px] h-[10px] lg:h-[10px]" />
                  Mari Berkenalan
                </div>
              </div>
              <div className="title-text-wrapper flex flex-col gap-[10px]">
                <div className="flex justify-center">
                  <h3 className="w-full max-w-[752px] text-center font-sans-headline text-[38px] md:text-[70px] lg:text-[80px] leading-9.5 md:leading-17.5 lg:leading-20 text-black">
                    <span className="text-red-500">Waspada!</span> Monster
                    Degamon Baru Telah Lepas ke Arena
                  </h3>
                </div>
              </div>
            </div>
            <OverviewCardsSwiper monsters={monsters} />
          </div>
          <div className="overview-element-section flex flex-col items-center gap-[40px]">
            <div className="title-container flex flex-col gap-[20px]">
              <div className="label-section-wrapper flex justify-center">
                <div className="font-sans-paragraph font-medium text-[8px] lg:text-[10px] leading-4 text-center text-neutral-500 w-[153px] lg:w-[160px] h-[24px] bg-neutral-200 border-[1px] border-neutral-300 flex justify-center items-center gap-[4px] rounded-[999px]">
                  <PuzzlePieceIcon
                    width={10}
                    height={10}
                    className="lg:hidden"
                  />
                  <PuzzlePieceIcon
                    width={12}
                    height={12}
                    className="hidden lg:block"
                  />
                  Klasifikasi Elemen
                </div>
              </div>
              <div className="title-text-wrapper flex flex-col gap-[10px]">
                <div className="flex justify-center">
                  <h3 className="w-full max-w-[752px] text-center font-sans-headline text-[38px] md:text-[70px] lg:text-[80px] leading-9.5 md:leading-17.5 lg:leading-20 text-black">
                    Jenis <span className="text-red-500">Elemen</span> yang
                    Membentuk Dunia
                  </h3>
                </div>
              </div>
            </div>
            {/* <Suspense fallback={<WorldsElementsSkeleton />}>
              <AsyncWorldsElements />
            </Suspense> */}
            <WorldsElements elements={elements} />
          </div>
        </div>
      </div>
    </>
  );
}
