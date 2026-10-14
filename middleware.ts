import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/jwt";
import { NextResponse as ServerResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const sessionCookie = request.cookies.get("session")?.value;
  const { pathname } = request.nextUrl;

  const protectedRoutes = ["/dashboard", "/users"];
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

  if (isProtectedRoute) {
    const session = await decrypt(sessionCookie);
    if (!session) {
      return ServerResponse.redirect(new URL("/login", request.url));
    }
  }

  return ServerResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/users/:path*"],
};