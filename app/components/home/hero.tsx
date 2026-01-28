import HomeNavbar from "./home-navbar";
import { CompassRoseIcon } from "@phosphor-icons/react/dist/ssr";
import ScrollToDownLink from "./scroll-to-down-link";
import HomeCTALinks from "./home-cta-links";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <div className="top-section w-full max-w-[1536px] mx-auto relative">
        <div className="home-section relative w-full flex flex-col gap-[30px] lg:gap-[10px] rounded-xl rounded-bl-none rounded-br-none z-10">
          <div className="hero-bg-container absolute w-full h-full -z-1">
            {/* Mobile */}
            <Image
              src="/assets/home/bg-hero-transparent-mobile.webp"
              alt="Gambar Latar Belakang Hero Degamon"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 0px"
              className="md:hidden"
            />
            {/* Desktop */}
            <Image
              src="/assets/home/bg-hero-transparent.webp"
              alt="Gambar Latar Belakang Hero Degamon"
              fill
              priority
              sizes="(min-width: 768px) 100vw, 0px"
              className="hidden md:block"
            />
          </div>
          <div className="absolute flex justify-center items-center w-full h-[40px]">
            <div className="relative w-[52px] md:w-[74px] lg:w-[90px] h-[24px] md:h-[34px] lg:h-[41px]">
              <Image
                src="/assets/degamon-logo.webp"
                alt="Logo Degamon"
                fill
                sizes="(max-width: 767px) 52px, (max-width: 1023px) 74px, 90px"
              />
            </div>
          </div>
          {/* navbarSection */}
          <HomeNavbar />
          <div className="content-section gap-[40px] flex flex-col items-center">
            <div className="title-container flex flex-col gap-[20px] px-[24px]">
              <div className="label-section-wrapper flex justify-center">
                <div className="font-sans-paragraph font-medium text-[8px] lg:text-[10px] leading-4 text-center text-neutral-500 w-[153px] lg:w-[160px] h-[24px] bg-neutral-200 border-[1px] border-neutral-300 flex justify-center items-center gap-[4px] rounded-[999px]">
                  <CompassRoseIcon className="shrink-0 w-[10px] lg:w-[10px] h-[10px] lg:h-[10px]" />
                  Petualangan Dimulai
                </div>
              </div>
              <div className="title-text-wrapper flex flex-col gap-0 lg:gap-[10px]">
                <div className="flex justify-center">
                  <h1 className="w-full max-w-[350px] md:max-w-[1020px] text-center font-sans-headline text-[42px] md:text-[56px] lg:text-[72px] leading-10.5 md:leading-16 text-red-500 drop-shadow-lg">
                    DEGAMON TELAH RILIS!
                  </h1>
                </div>
                <div className="flex justify-center">
                  <h2 className="hidden md:block w-full max-w-[1020px] text-center font-sans-headline text-[56px] lg:text-[72px] leading-16 text-white drop-shadow-xs">
                    SAATNYA BERKENALAN SAMA PARA MONSTER
                  </h2>
                </div>
                <div className="flex justify-center">
                  <h3 className="w-full max-w-[350px] md:max-w-[640px] lg:max-w-[840px] text-center font-sans-paragraph font-semibold text-[10px] md:text-[14px] lg:text-[16px] leading-3.5 md:leading-5 lg:leading-6 text-white drop-shadow-lg">
                    Degamon Kini Resmi Diluncurkan! Temui Berbagai Monster Unik
                    dan Mulai Koleksi Monster Pertamamu Di Fitur Degalog. Cari
                    Tahu Kekuatan, Elemen, dan Kisah di Balik Tiap Karakter.
                    Semua Menunggumu Untuk Dijelajahi!
                  </h3>
                </div>
              </div>
            </div>
            <div className="home-cta-section flex flex-col md:flex-row gap-[16px] md:gap-[40px]">
              <HomeCTALinks />
            </div>
          </div>
          <div className="scroll-cta-section flex justify-center px-[10px] pt-[20px] pb-[40px]">
            <ScrollToDownLink />
          </div>
        </div>
      </div>
      <div className="realtime-stats-section max-w-[1536px] mx-auto flex justify-center py-[40px]">
        <div className="data-overview grid md:flex grid-cols-2 md:grid-cols-none md:items-center gap-[26px] md:gap-[40px] lg:gap-[50px]">
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-8 md:leading-9 text-center text-red-500">
              50+
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Pengunjung
            </div>
          </div>
          <div className="hidden md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              6
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Ilustrator
            </div>
          </div>
          <div className="hidden md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              20
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Monster
            </div>
          </div>
          <div className="hidden md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              0
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Koleksi
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
