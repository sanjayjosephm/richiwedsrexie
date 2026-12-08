import { NextResponse, type NextRequest } from "next/server";

// rexiewedsrichie.* opens the bride's family invitation at its root
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  if (host.startsWith("rexiewedsrichie.") && req.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/bride", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/" };
