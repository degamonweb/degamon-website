"use client";

import { MonsterWithDetails } from "@/app/types";
import {
  elements as Element,
  site_stats as SiteStats,
} from "@/generated/prisma/client";
import Hero from "./hero";
import { useViewSection } from "@/hooks/useViewSection";
import dynamic from "next/dynamic";
import useCountVisitors from "@/hooks/useCountVisitors";

const Overview = dynamic(() => import("./overview"));
const ChoseMonster = dynamic(() => import("./chose-monster"));
const FindDegamonWorld = dynamic(() => import("./find-degamon-world"));
const CTACards = dynamic(() => import("./cta-cards"));
const Footer = dynamic(() => import("../footer"));

/**
 * Komponen kontainer utama untuk halaman Beranda (Home).
 * Mengelola referensi section dan mengkoordinasikan tata letak berbagai bagian di halaman beranda.
 *
 * @param {Object} props - Properti komponen.
 * @param {MonsterWithDetails[]} props.monsters - Daftar monster beserta detail lengkapnya.
 * @param {Element[]} props.elements - Daftar elemen monster yang tersedia.
 * @returns {JSX.Element} Render tata letak halaman beranda.
 */
export default function HomeMain({
  siteStats,
  monsters,
  elements,
}: {
  siteStats: SiteStats | null;
  monsters: MonsterWithDetails[];
  elements: Element[];
}) {
  const { count: totalVisitors } = useCountVisitors(
    Number(siteStats?.total_visits ?? 0),
  );
  const heroRef = useViewSection({ section: "hero" });
  const overviewRef = useViewSection({ section: "overview" });
  const monsterListRef = useViewSection({ section: "monster_list" });
  const worldRef = useViewSection({ section: "degamon_world" });
  const ctaRef = useViewSection({ section: "cta" });

  console.log("totalVisitors", totalVisitors);

  return (
    <main className="home-main-container">
      <section
        ref={heroRef}
        className="hero-section px-[20px] md:px-[40px] py-[40px] pb-0">
        <Hero totalVisitors={totalVisitors ?? 0} siteStats={siteStats} />
      </section>
      <section
        ref={overviewRef}
        id="overview"
        className="overview-section px-[20px] md:px-[40px]">
        <h2 className="sr-only">Jelajahi Dunia Degamon</h2>
        <Overview monsters={monsters} elements={elements} />
      </section>
      <section
        ref={monsterListRef}
        id="choose-monster"
        className="choose-monster-section pt-[50px] flex flex-col gap-[50px]">
        <ChoseMonster monsters={monsters} elements={elements} />
      </section>
      {/* <PopularDegamon /> */}
      {/* <PopularIllustrators /> */}
      {/* <PopularCollections /> */}
      <section
        ref={worldRef}
        className="find-degamon-world-section pt-[50px] flex flex-col gap-[50px]">
        <FindDegamonWorld />
      </section>
      {/* <News /> */}
      <section ref={ctaRef} className="cta-cards-section pt-[50px]">
        <CTACards />
      </section>
      <Footer />
    </main>
  );
}
