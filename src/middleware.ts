import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Basic request logging
  console.log(`[${request.method}] ${pathname}`);

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
