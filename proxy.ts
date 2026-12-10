import { NextResponse } from "next/server";

export function proxy(request: Request) {
  const url = new URL(request.url);
  if (url.pathname === "/") {
    return NextResponse.redirect(new URL("/ar", url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
