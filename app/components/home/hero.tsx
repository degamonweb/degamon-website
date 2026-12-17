import HomeNavbar from "./home-navbar";
import { CompassRoseIcon } from "@phosphor-icons/react/dist/ssr";
import ScrollToDownLink from "./scroll-to-down-link";
import HomeCTALinks from "./home-cta-links";
import Image from "next/image";
import RealtimeStats from "./realtime-stats";
import { DegamonBadge } from "../ui/degamon-badge";
import HeroBg from "./hero-bg";

// type HeroProps = {
//   totalVisitors: number;
// };

export default function Hero() {
  return (
    <>
      <div
        data-variant="default"
        className="top-section group/hero w-full relative">
        <div className="home-section relative w-full flex flex-col gap-[30px] lg:gap-[10px] pt-[16px] md:pt-[40px] md:min-h-[692px] justify-between z-10">
          <HeroBg />
          {/* Logo: hanya tampil di variant berbingkai (di dalam lekukan atas) */}
          <div className="hero-logo pointer-events-none absolute top-[16px] md:top-[40px] flex justify-center items-center w-full h-[40px] invisible opacity-0 -translate-y-2 transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:visible group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-y-0">
            <div className="relative w-[52px] md:w-[74px] lg:w-[90px] h-[24px] md:h-[34px] lg:h-[41px]">
              <Image
                src="/assets/home/hero-logo.svg"
                alt="Logo Degamon"
                fill
                unoptimized
              />
            </div>
          </div>
          {/* navbarSection */}
          <HomeNavbar />
          <div className="content-section gap-[40px] flex flex-col items-center">
            <div className="title-container flex flex-col gap-[20px] px-[24px]">
              <div className="label-section-wrapper flex justify-center">
                <DegamonBadge icon={<CompassRoseIcon size={12} />}>
                  Petualangan Dimulai
                </DegamonBadge>
              </div>
              <div className="title-text-wrapper flex flex-col items-center gap-[10px]">
                <h1 className="w-full max-w-[350px] md:max-w-[1020px] text-center font-pixel-headline text-[48px] md:text-[72px] lg:text-[90px] leading-[40px] md:leading-[56px] lg:leading-[70px] text-white [text-shadow:0_0_6px_#f8f9fa]">
                  BAB 1: KEHADIRAN WILAYAH NUSA
                </h1>
                <p className="w-full max-w-[350px] md:max-w-[720px] lg:max-w-[960px] text-center font-sans-paragraph font-semibold text-[12px] md:text-[16px] lg:text-[20px] leading-[18px] md:leading-6 lg:leading-[30px] text-white [text-shadow:0_0_4px_#00000033]">
                  Degamon saat ini masuk Babak Pertama, ingin mengenalkan wilayah
                  Nusa sekaligus meriliskan monster dari wilayah Nusa. Wilayah
                  Nusa terdapat pada bagian timur yang strategis dengan alam
                  khususnya hutan tropis.
                </p>
              </div>
            </div>
            <div className="home-cta-section flex flex-col md:flex-row gap-[16px] md:gap-[40px]">
              <HomeCTALinks />
            </div>
          </div>
          <div className="scroll-cta-section flex justify-center px-[10px] pt-[20px] pb-[40px] invisible opacity-0 translate-y-2 transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:visible group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-y-0">
            <ScrollToDownLink />
          </div>
        </div>
      </div>
      <RealtimeStats />
    </>
  );
}
