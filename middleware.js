import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value; // Assuming you store auth token in cookies

  // Paths that don't need auth
  const publicPaths = ["/login", "/register"];

  // Allow public paths without redirect
  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }

  // If no token and trying to access a protected page → redirect to login
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  // Otherwise allow request
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"], // Add protected routes here
};
