import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authed = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  const isLogin = pathname === "/admin/login";

  if (pathname.startsWith("/api/admin") && !authed)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isLogin && pathname.startsWith("/admin") && !authed)
    return NextResponse.redirect(new URL("/admin/login", request.url));
  if (isLogin && authed)
    return NextResponse.redirect(new URL("/admin", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
