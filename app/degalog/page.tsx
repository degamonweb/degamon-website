import DegalogMain from "../components/degalog/degalog-main";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import { BASE_URL } from "../../lib/env";

export const metadata: Metadata = {
  title: "Degalog",
  description:
    "Selamat datang di Degamon. Mulai petualanganmu, cari monster favoritmu di Degalog, dan temukan berbagai ilustrasi menarik dari komunitas.",
  alternates: {
    canonical: `${BASE_URL}/degalog`,
  },
};

export default async function Degalog(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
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

  return <DegalogMain monsters={monsters} elements={elements} />;
}
