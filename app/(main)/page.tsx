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
  const monsters = await prisma.monsters.findMany({
    include: {
      element: true,
      additionalElement: true,
      weaknesses: true,
      creator: { select: { name: true } },
      illustrator: { select: { name: true } },
    },
  });
  const elements = await prisma.elements.findMany();

  return <HomeMain monsters={monsters} elements={elements} />;
}
