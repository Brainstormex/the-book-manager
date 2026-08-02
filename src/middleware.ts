import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const AUTH_COOKIE = "token";
const protectedPaths = ["/dashboard"];
const authPaths = ["/login", "/signup"];

async function isValidToken(token: string | undefined) {
  if (!token) return false;
  const secret = process.env.JWT_SECRET;
  if (!secret) return false;

  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

function clearToken(response: NextResponse) {
  response.cookies.set(AUTH_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(AUTH_COOKIE)?.value;
  const authenticated = await isValidToken(token);

  const isProtected = protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  const isAuthPage = authPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  if (isProtected && !authenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("from", pathname);
    const response = NextResponse.redirect(loginUrl);
    if (token) clearToken(response);
    return response;
  }

  if (isAuthPage && authenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (isAuthPage && token && !authenticated) {
    const response = NextResponse.next();
    clearToken(response);
    return response;
  }

  if (pathname === "/") {
    const response = NextResponse.redirect(
      new URL(authenticated ? "/dashboard" : "/login", req.url)
    );
    if (token && !authenticated) clearToken(response);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/login", "/signup"],
};
