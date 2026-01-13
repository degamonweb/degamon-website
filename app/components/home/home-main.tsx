"use client";

import { MonsterWithDetails } from "@/app/types";
import { elements as Element } from "@/generated/prisma/client";
import Hero from "./hero";
import Overview from "./overview";
import ChoseMonster from "./chose-monster";
import FindDegamonWorld from "./find-degamon-world";
import CTACards from "./cta-cards";
import Footer from "../footer";
import { useViewSection } from "@/hooks/useViewSection";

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
  monsters,
  elements,
}: {
  monsters: MonsterWithDetails[];
  elements: Element[];
}) {
  const heroRef = useViewSection({ section: "hero" });
  const overviewRef = useViewSection({ section: "overview" });
  const monsterListRef = useViewSection({ section: "monster_list" });
  const worldRef = useViewSection({ section: "degamon_world" });
  const ctaRef = useViewSection({ section: "cta" });

  return (
    <div className="home-main-container">
      <section ref={heroRef} className="hero-view">
        <Hero />
      </section>
      <section ref={overviewRef} className="overview-view">
        <Overview monsters={monsters} elements={elements} />
      </section>
      <section ref={monsterListRef} className="monster-list-view">
        <ChoseMonster monsters={monsters} elements={elements} />
      </section>
      {/* <PopularDegamon /> */}
      {/* <PopularIllustrators /> */}
      {/* <PopularCollections /> */}
      <section ref={worldRef} className="degamon-world-view">
        <FindDegamonWorld />
      </section>
      {/* <News /> */}
      <section ref={ctaRef} className="cta-view">
        <CTACards />
      </section>
      <Footer />
    </div>
  );
}
