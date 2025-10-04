import HomeNavbar from "./home-navbar";
import {
  BellSimpleIcon,
  BinocularsIcon,
  CaretDoubleDownIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CompassRoseIcon } from "@phosphor-icons/react/dist/ssr";

export default function Hero() {
  return (
    <section className="hero-section p-[40px] pb-0">
      <div className="top-section w-full max-w-[1536px] mx-auto relative">
        {/* <div className="hero-bg-wrapper absolute shadow-inner w-full h-full z-[-1] bg-[url(/assets/home/bg-hero.png)] bg-no-repeat bg-cover rounded-xl rounded-bl-none rounded-br-none">
          <img
            src="/assets/home/bg-hero.png"
            alt=""
            className="hero-bg w-full h-full object-cover"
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
        <div
          className="home-section relative w-full flex flex-col gap-[30px] lg:gap-[10px] bg-[url(/assets/home/bg-hero-transparent.png)] bg-no-repeat rounded-xl rounded-bl-none rounded-br-none z-10"
          style={{ backgroundSize: "100% 100%" }}>
          <div className="absolute flex justify-center w-full">
            <div
              className="w-[52px] md:w-[74px] lg:w-[90px] h-[24px] md:h-[34px] lg:h-[41px] bg-[url(/assets/degamon-logo.png)] bg-no-repeat"
              style={{ backgroundSize: "100% 100%" }}></div>
          </div>
          {/* navbarSection */}
          <HomeNavbar />
          <div className="content-section gap-[40px] flex flex-col items-center">
            <div className="title-container flex flex-col gap-[20px]">
              <div className="label-section-wrapper flex justify-center">
                <div className="font-sans-paragraph font-medium text-[8px] lg:text-[10px] leading-4 text-center text-neutral-500 w-[153px] lg:w-[160px] h-[24px] bg-neutral-200 border-[1px] border-neutral-300 flex justify-center items-center gap-[4px] rounded-[999px]">
                  <CompassRoseIcon
                    width={10}
                    height={10}
                    className="lg:hidden"
                  />
                  <CompassRoseIcon
                    width={12}
                    height={12}
                    className="hidden lg:block"
                  />
                  Petualangan Dimulai
                </div>
              </div>
              <div className="title-text-wrapper flex flex-col gap-0 lg:gap-[10px]">
                <div className="flex justify-center">
                  <h1 className="w-full max-w-[350px] md:max-w-[1020px] text-center font-sans-headline text-[42px] md:text-[56px] lg:text-[72px] leading-16 text-red-500 drop-shadow-lg">
                    DEGAMON TELAH RILIS!
                  </h1>
                </div>
                <div className="flex justify-center">
                  <h2 className="hidden md:block w-full max-w-[1020px] text-center font-sans-headline text-[56px] lg:text-[72px] leading-16 text-white drop-shadow-xs">
                    SAATNYA BERKENALAN SAMA PARA MONSTER
                  </h2>
                </div>
                <div className="flex justify-center">
                  <h3 className="w-full max-w-[640px] lg:max-w-[840px] text-center font-sans-paragraph font-semibold text-[14px] lg:text-[16px] leading-5 lg:leading-6 text-white drop-shadow-lg">
                    Degamon Kini Resmi Diluncurkan! Temui Berbagai Monster Unik
                    dan Mulai Koleksi Monster Pertamamu Di Fitur Degalog. Cari
                    Tahu Kekuatan, Elemen, dan Kisah di Balik Tiap Karakter.
                    Semua Menunggumu Untuk Dijelajahi!
                  </h3>
                </div>
              </div>
            </div>
            <div className="home-cta-section flex gap-[40px]">
              <button className="information-cta text-red-500 bg-red-50 flex items-center gap-[7px] px-[30px] py-[10px] rounded-sm">
                <BellSimpleIcon width={18} height={18} className="lg:hidden" />
                <BellSimpleIcon
                  width={20}
                  height={20}
                  className="hidden lg:block"
                />
                <span className="font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-center">
                  Dapatkan Info Resmi
                </span>
              </button>
              <button className="degapedia-cta text-white bg-red-500 flex items-center gap-[7px] px-[30px] py-[10px] rounded-sm">
                <BinocularsIcon width={18} height={18} className="lg:hidden" />
                <BinocularsIcon
                  width={20}
                  height={20}
                  className="hidden lg:block"
                />
                <span className="font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-center">
                  Lihat Semua Monster
                </span>
              </button>
            </div>
          </div>
          <div className="scroll-cta-section flex justify-center px-[10px] pt-[20px] pb-[40px]">
            <div className="scroll-cta flex flex-col items-center gap-[10px]">
              <span className="font-sans-paragraph font-semibold text-sm leading-5 text-center text-white">
                Gulir ke Bawah
              </span>
              <CaretDoubleDownIcon
                width={20}
                height={20}
                format="stroke"
                weight="light"
                className="text-white"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="realtime-stats-section container mx-auto flex justify-center items-center h-[140px]">
        <div className="data-overview flex items-center gap-[40px] lg:gap-[50px]">
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              200+
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Pengunjung
            </div>
          </div>
          <div className="vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              200
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Ilustrator
            </div>
          </div>
          <div className="vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              200
            </div>
            <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
              Monster
            </div>
          </div>
          <div className="vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
          <div className="stats-item flex flex-col items-center gap-[2px]">
            <div className="font-sans-headline font-bold text-[42px] lg:text-5xl leading-9 text-center text-red-500">
              200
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
