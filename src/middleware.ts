import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import path from "@/constants/path";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const pathname: string = req.nextUrl.pathname;

  const publicPaths: string[] = [path.login, path.signUp];

  if (!token && !publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL(path.login, req.url));
  }

  if (token && publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api).*)"],
};
