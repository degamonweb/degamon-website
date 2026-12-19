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
        <div className="home-section relative w-full flex flex-col justify-between z-10 gap-0 md:gap-[30px] lg:gap-[10px] pt-[16px] md:pt-[40px] min-h-[calc(100svh-150px)] md:min-h-[545px] lg:min-h-[692px] transition-[padding,gap] duration-500 ease-out motion-reduce:transition-none max-md:group-data-[variant=scrolled]/hero:gap-[85px] max-lg:group-data-[variant=scrolled]/hero:px-[16px] md:max-lg:group-data-[variant=scrolled]/hero:px-[32px]">
          <HeroBg />
          {/* Logo: hanya tampil di variant berbingkai (di dalam lekukan atas) */}
          <div className="hero-logo pointer-events-none absolute left-0 top-[16px] md:top-[40px] flex justify-center items-start lg:items-center w-full h-[40px] invisible opacity-0 -translate-y-2 transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:visible group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-y-0">
            <div className="relative w-[60px] h-[27px] lg:w-[90px] lg:h-[41px]">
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
          <div className="content-section gap-[40px] flex flex-col items-center px-[32px] md:px-[clamp(32px,10.4vw,100px)] lg:px-0">
            <div className="title-container flex flex-col gap-[20px] px-0 lg:px-[24px]">
              <div className="label-section-wrapper flex justify-center">
                <DegamonBadge icon={<CompassRoseIcon size={12} />}>
                  Petualangan Dimulai
                </DegamonBadge>
              </div>
              <div className="title-text-wrapper flex flex-col items-center gap-[10px]">
                <h1 className="w-full lg:max-w-[1020px] text-center font-pixel-headline text-[clamp(48px,17vw,72px)] leading-[0.97] md:text-[clamp(44px,7.8vw,72px)] md:whitespace-nowrap lg:text-[90px] lg:leading-[70px] lg:whitespace-normal text-white [text-shadow:0_0_6px_#f8f9fa]">
                  BAB 1: <br aria-hidden className="md:hidden" />
                  KEHADIRAN WILAYAH NUSA
                </h1>
                <p className="w-full md:max-w-[760px] lg:max-w-[960px] text-center font-sans-paragraph font-semibold text-[14px] leading-5 md:text-[16px] md:leading-6 lg:text-[20px] lg:leading-[30px] text-white [text-shadow:0_0_4px_#00000033]">
                  Degamon saat ini masuk Babak Pertama, ingin mengenalkan wilayah
                  Nusa sekaligus meriliskan monster dari wilayah Nusa. Wilayah
                  Nusa terdapat pada bagian timur yang strategis dengan alam
                  khususnya hutan tropis.
                </p>
              </div>
            </div>
            <div className="home-cta-section flex flex-col items-center md:flex-row gap-[18px] md:gap-[32px] lg:gap-[40px]">
              <HomeCTALinks />
            </div>
          </div>
          <div className="scroll-cta-section flex justify-center px-[10px] pt-[20px] pb-[40px] lg:invisible lg:opacity-0 lg:translate-y-2 transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none lg:group-data-[variant=scrolled]/hero:visible lg:group-data-[variant=scrolled]/hero:opacity-100 lg:group-data-[variant=scrolled]/hero:translate-y-0">
            <ScrollToDownLink />
          </div>
        </div>
      </div>
      <RealtimeStats />
    </>
  );
}
