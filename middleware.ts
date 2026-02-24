import { NextResponse, NextRequest } from "next/server";
// import prisma from "./lib/prisma";

export default function middleware(request: NextRequest) {
  const visitorId = request.cookies.get("visitor_id")?.value;
  if (visitorId) return NextResponse.next();

  // const updated = await prisma.site_stats.update({
  //   where: { id: 1 },
  //   data: { total_visits: { increment: 1 } },
  // });

  // console.log("updated", updated);

  const newVisitorId = `V-${Math.round(Math.random() * 1000)}-${Date.now()}`;
  const response = NextResponse.next();
  response.cookies.set("visitor_id", newVisitorId);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
