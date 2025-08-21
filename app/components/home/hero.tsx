import Image from "next/image";
import HomeNavbar from "./home-navbar";
import { Button } from "../ui/button";
import {
  BellSimpleIcon,
  BinocularsIcon,
  CaretDoubleDownIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CompassRoseIcon } from "@phosphor-icons/react/dist/ssr";

export default function Hero() {
  return (
    <section className="hero-section p-spacing-10 pb-0">
      <div className="top-section">
        <div className="home-section w-full h-[652px] flex flex-col gap-[85px]">
          {/* navbarSection */}
          <HomeNavbar />
          <div className="content-section bg-slate-600">
            <div className="title-container">
              <div className="label-section-wrapper">
                <div className="font-sans-paragraph font-medium text-[10px] leading-4 text-center text-neutral-500 w-[160px] h-[24px] bg-neutral-200 border-[1px] border-neutral-300 flex justify-center items-center gap-[4px] rounded-[999px]">
                  <CompassRoseIcon width={12} height={12} />
                  Petualangan Dimulai
                </div>
              </div>
              <div className="title-text-wrapper">
                <div className="flex justify-center">
                  <h1 className="w-full max-w-[1020px] text-center font-sans-headline text-[72px] leading-16 text-red-500 drop-shadow-lg">
                    DEGAMON TELAH RILIS!
                  </h1>
                </div>
                <div className="flex justify-center">
                  <h2 className="w-full max-w-[1020px] text-center font-sans-headline text-[72px] leading-16 text-white shadow-xs">
                    SAATNYA BERKENALAN SAMA PARA MONSTER
                  </h2>
                </div>
                <div className="flex justify-center">
                  <h3 className="w-full max-w-[840px] text-center font-sans-paragraph font-semibold text-[16px] leading-6 text-white drop-shadow-lg">
                    Degamon Kini Resmi Diluncurkan! Temui Berbagai Monster Unik
                    dan Mulai Koleksi Monster Pertamamu Di Fitur Degalog. Cari
                    Tahu Kekuatan, Elemen, dan Kisah Di Balik Tiap Karakter.
                    Semua Menunggumu Untuk Dijelajahi!
                  </h3>
                </div>
              </div>
            </div>
            <div className="home-cta-section">
              <Button className="information-cta text-red-500 bg-red-50">
                <BellSimpleIcon width={20} height={20} />
                <span>Dapatkan Info Resmi</span>
              </Button>
              <Button className="degapedia-cta text-white bg-red-500">
                <BinocularsIcon />
                <span>Lihat Semua Monster</span>
              </Button>
            </div>
          </div>
          <div className="scroll-cta-section">
            <div className="scroll-cta">
              <span>Gulir ke Bawah</span>
              <CaretDoubleDownIcon />
            </div>
          </div>
        </div>
        {/* <div className="hero-bg-wrapper hidden absolute inset-0 z-0">
          <Image
            src="/assets/home/bg-hero.png"
            alt=""
            width={100}
            height={100}
            className="hero-bg hidden"
          />
          <div className="shape-bg">
            <div className="shape-1 bg-white/60"></div>
            <div className="grouped-shape-2">
              <div className="shape-2"></div>
              <Image
                src="/assets/degamon-logo.png"
                alt=""
                width={5}
                height={5}
                className="hidden"
              />
            </div>
            <div className="shape-3"></div>
            <div className="shape-4"></div>
          </div>
        </div> */}
      </div>
      <div className="realtime-stats-section"></div>
    </section>
  );
}
