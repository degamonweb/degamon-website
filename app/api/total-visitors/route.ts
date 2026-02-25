import prisma from "@/lib/prisma";

// Update total visitors count
export async function POST() {
  const updated = await prisma.site_stats.update({
    where: { id: 1 },
    data: { total_visits: { increment: 1 } },
  });
  return Response.json({
    ...updated,
    total_visits: Number(updated.total_visits),
  });
}
