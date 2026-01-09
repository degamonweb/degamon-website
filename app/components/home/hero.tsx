import HomeNavbar from "./home-navbar";
import {
  BellSimpleIcon,
  BinocularsIcon,
  CaretDoubleDownIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CompassRoseIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-section px-[20px] md:px-[40px] py-[40px] pb-0">
      <div className="top-section w-full max-w-[1536px] mx-auto relative">
        <div
          className="home-section relative w-full flex flex-col gap-[30px] lg:gap-[10px] bg-[url(/assets/home/bg-hero-transparent-mobile.webp)] md:bg-[url(/assets/home/bg-hero-transparent.webp)] bg-no-repeat rounded-xl rounded-bl-none rounded-br-none z-10"
          style={{ backgroundSize: "100% 100%" }}>
          <div className="absolute flex justify-center items-center w-full h-[40px]">
            <div
              className="w-[52px] md:w-[74px] lg:w-[90px] h-[24px] md:h-[34px] lg:h-[41px] bg-[url(/assets/degamon-logo.webp)] bg-no-repeat"
              style={{ backgroundSize: "100% 100%" }}></div>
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
              <Link
                href="https://www.instagram.com/degamonofficial.id"
                target="_blank"
                className="information-cta text-red-500 bg-red-50 flex items-center gap-[6px] md:gap-[7px] px-[30px] py-[10px] rounded-sm hover:bg-red-100 active:scale-95 transition-all duration-300">
                <BellSimpleIcon className="shrink-0 w-[15px] md:w-[18px] lg:w-[20px] h-[15px] md:h-[18px] lg:h-[20px]" />
                <span className="font-sans-paragraph font-medium text-xs md:text-sm lg:text-base leading-4 md:leading-5 lg:leading-6 text-center">
                  Dapatkan Info Resmi
                </span>
              </Link>
              <Link
                href="/degalog"
                className="degapedia-cta text-white bg-red-500 flex items-center gap-[7px] px-[30px] py-[10px] rounded-sm transition-all duration-300 hover:bg-red-700 active:scale-95">
                <BinocularsIcon className="shrink-0 w-[15px] md:w-[18px] lg:w-[20px] h-[15px] md:h-[18px] lg:h-[20px]" />
                <span className="font-sans-paragraph font-medium text-xs md:text-sm lg:text-base leading-4 md:leading-5 lg:leading-6 text-center">
                  Lihat Semua Monster
                </span>
              </Link>
            </div>
          </div>
          <div className="scroll-cta-section flex justify-center px-[10px] pt-[20px] pb-[40px]">
            <Link
              href="/#choose-monster"
              className="scroll-cta flex flex-col items-center gap-[8px] md:gap-[10px] group active:scale-95 transition-all duration-300">
              <span className="font-sans-paragraph font-semibold text-xs md:text-sm leading-4 md:leading-5 text-center text-white">
                Gulir ke Bawah
              </span>
              <CaretDoubleDownIcon
                format="stroke"
                weight="light"
                className="text-white shrink-0 w-[16px] md:w-[20px] h-[16px] md:h-[20px] transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>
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
    </section>
  );
}
