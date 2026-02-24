import { NextResponse, NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export default function middleware(request: NextRequest) {
  const visitorId = request.cookies.get("visitor_id")?.value;
  if (visitorId) return NextResponse.next();
  const newVisitorId = `V-${Math.round(Math.random() * 1000)}-${Date.now()}`;
  const response = NextResponse.next();
  response.cookies.set("visitor_id", newVisitorId);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
