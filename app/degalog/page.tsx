import DegalogMain from "../components/degalog/degalog-main";
import prisma from "@/lib/prisma";
import { MonsterWithDetails } from "../types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DegaLog - Degamon",
  description: "Halaman DegaLog Degamon",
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
