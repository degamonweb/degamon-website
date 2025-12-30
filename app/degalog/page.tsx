import DegalogMain from "../components/degalog/degalog-main";
import prisma from "@/lib/prisma";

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
    },
  });
  // console.log("monsters", monsters);
  const elements = await prisma.elements.findMany();

  return <DegalogMain monsters={monsters} elements={elements} />;
}
