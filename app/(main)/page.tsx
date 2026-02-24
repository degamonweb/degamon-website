import prisma from "@/lib/prisma";
import { Metadata } from "next";
import HomeMain from "../components/home/home-main";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Selamat datang di Degamon. Mulai petualanganmu, cari monster favoritmu di Degalog, dan temukan berbagai ilustrasi menarik dari komunitas.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const siteStats = await prisma.site_stats.findFirst({ where: { id: 1 } });
  const monsters = await prisma.monsters.findMany({
    include: {
      element: true,
      additionalElement: true,
      weaknesses: true,
      creator: true,
      illustrator: true,
    },
  });
  const elements = await prisma.elements.findMany();

  return (
    <HomeMain siteStats={siteStats} monsters={monsters} elements={elements} />
  );
}
