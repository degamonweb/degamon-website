import Footer from "../components/footer";
import Hero from "../components/home/hero";
import Overview from "../components/home/overview";
import ChoseMonster from "../components/home/chose-monster";
// import PopularDegamon from "../components/home/popular-degamon";
// import PopularIllustrators from "../components/home/popular-illustrators";
// import PopularCollections from "../components/home/popular-collections";
import FindDegamonWorld from "../components/home/find-degamon-world";
import News from "../components/home/news";
import CTACards from "../components/home/cta-cards";
import prisma from "@/lib/prisma";
import { MonsterWithDetails } from "../types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beranda - Degamon",
  description: "Halaman beranda Degamon",
};

export default async function Home() {
  const monsters = await prisma.monsters.findMany({
    include: {
      element: true,
      additionalElement: true,
      weaknesses: true,
      creator: true,
      illustrator: true,
    },
  });
  // const monsters: MonsterWithDetails[] = [];
  // console.log("monsters", monsters);
  const elements = await prisma.elements.findMany();

  return (
    <div className="home-main-container">
      <Hero />
      <Overview monsters={monsters} />
      <ChoseMonster monsters={monsters} elements={elements} />
      {/* <PopularDegamon /> */}
      {/* <PopularIllustrators /> */}
      {/* <PopularCollections /> */}
      <FindDegamonWorld />
      {/* <News /> */}
      <CTACards />
      <Footer />
    </div>
  );
}
