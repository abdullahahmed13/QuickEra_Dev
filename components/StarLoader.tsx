"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function StarLoader() {
  const pathname = usePathname();
  const timers = useRef<number[]>([]);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const show = () => {
    clearTimers();
    setVisible(true);
    setFading(false);
  };

  useEffect(() => {
    show();
    const fade = window.setTimeout(() => setFading(true), 480);
    const hide = window.setTimeout(() => setVisible(false), 780);
    timers.current = [fade, hide];
    return clearTimers;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a");
      if (!link) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      show();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#1f1e1e] transition-opacity duration-300 ${fading ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <img
        src="/images/brand/star-roots.svg"
        alt=""
        width={148}
        height={148}
        className="h-20 w-20 animate-spin"
        style={{
          animationDuration: "2.4s",
          filter: "invert(1) drop-shadow(0 0 10px rgba(255,255,255,0.6))",
        }}
      />
    </div>
  );
}
