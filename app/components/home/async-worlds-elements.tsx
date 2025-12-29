import prisma from "@/lib/prisma";
import WorldsElements from "./worlds-elements";

export default async function AsyncWorldsElements() {
  const elements = await prisma.elements.findMany();

  return <WorldsElements elements={elements} />;
}
