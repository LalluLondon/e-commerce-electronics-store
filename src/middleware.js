import { NextResponse } from "next/server";
import { decrypt } from "@/lib/jwt";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect admin routes (except login)
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const sessionCookie = request.cookies.get("session")?.value;
    const adminSessionCookie = request.cookies.get("admin_session")?.value;

    const token = sessionCookie || adminSessionCookie;
    
    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      let data;
      if (sessionCookie) {
        data = await decrypt(token);
      } else {
        // legacy parsing
        data = JSON.parse(atob(token));
      }

      if (!data || data.role !== "ADMIN" || (data.exp && data.exp < Date.now())) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Protect account routes (except auth pages like login, register, forgot-password, verify-otp)
  const isAuthRoute = pathname.startsWith("/account/login") || 
                      pathname.startsWith("/account/register") || 
                      pathname.startsWith("/account/forgot-password") || 
                      pathname.startsWith("/account/verify-otp");

  if (pathname.startsWith("/account") && !isAuthRoute) {
    const sessionCookie = request.cookies.get("session")?.value;
    
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/account/login", request.url));
    }

    try {
      const data = await decrypt(sessionCookie);
      if (!data) {
        return NextResponse.redirect(new URL("/account/login", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/account/login", request.url));
    }
  }

  // If logged in, prevent accessing login pages
  if (isAuthRoute) {
    const sessionCookie = request.cookies.get("session")?.value;
    if (sessionCookie) {
      try {
        const data = await decrypt(sessionCookie);
        if (data) {
          return NextResponse.redirect(new URL("/account/dashboard", request.url));
        }
      } catch (err) {}
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
