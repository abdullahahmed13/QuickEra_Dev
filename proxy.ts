import { NextResponse } from "next/server";
import { config as siteConfig } from "@/lib/config";

export function proxy(request: Request) {
  const url = new URL(request.url);

  if (url.pathname === "/") {
    return NextResponse.redirect(new URL(siteConfig.homeEnabled ? "/ar" : "/ar/our-story", url));
  }

  const isEnglish = url.pathname === "/en" || url.pathname.startsWith("/en/");
  if (isEnglish && !siteConfig.englishEnabled) {
    const target = new URL(url);
    target.pathname = url.pathname.replace(/^\/en/, "/ar");
    return NextResponse.redirect(target);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/en/:path*"],
};
